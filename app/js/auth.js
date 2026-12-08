/* auth.js: Google sign-in, owner approval and per-user progress in Firestore.
   Every page loads this file. Until the user is signed in AND approved, a full-screen gate covers the page. */
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signInWithRedirect, signOut }
  from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, updateDoc, onSnapshot, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBbigNcz7JPnn3JOEiLDdx9shHDyn-eHmo",
  authDomain: "ai-visual-learning.firebaseapp.com",
  projectId: "ai-visual-learning",
  storageBucket: "ai-visual-learning.firebasestorage.app",
  messagingSenderId: "933415290187",
  appId: "1:933415290187:web:b47916c2f64f15f07cd4ce"
};
const ADMIN = "vrushabhmagdum108@gmail.com";
const SITE = "GenAI Atlas";
const PKEY = "genai_syllabus137_v1";          // same key the tracker and topic pages use
const UKEY = "genai_atlas_uid";               // which user the local copy belongs to
const OKEY = "genai_atlas_ok", GKEY = "atlas_guest";
/* ---------- one device per account: the newest sign-in wins, the older device is signed out ---------- */
const DEV = (() => { try { let d = localStorage.getItem("atlas_dev"); if (!d) { d = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem("atlas_dev", d); } return d; } catch (e) { return "x" + Math.random(); } })();
const TOP = (() => { try { return window.top === window; } catch (e) { return false; } })();
const STALE = 15 * 60 * 1000, BEAT = 5 * 60 * 1000;
const devName = () => { const u = navigator.userAgent; const b = /Edg\//.test(u) ? "Edge" : /OPR\//.test(u) ? "Opera" : /Chrome\//.test(u) ? "Chrome" : /Firefox\//.test(u) ? "Firefox" : /Safari\//.test(u) ? "Safari" : "Browser";
  const o = /Android/.test(u) ? "Android" : /iPhone|iPad/.test(u) ? "iPhone/iPad" : /Windows/.test(u) ? "Windows" : /Mac OS/.test(u) ? "Mac" : /Linux/.test(u) ? "Linux" : "device"; return b + " · " + o; };
let sessRef = null, hadSess = false, beatT = null;
const ago = t => { const m = Math.max(0, Math.round((Date.now() - t) / 60000)); return m < 1 ? "just now" : m < 60 ? m + " min ago" : Math.round(m / 60) + " h ago"; };
function claimSess() { if (!TOP || !sessRef) return; updateDoc(sessRef, { sess: { dev: DEV, at: Date.now(), ua: devName() } }).catch(() => {}); }
function startBeat() { if (!TOP || beatT) return; beatT = setInterval(claimSess, BEAT); }
function stopBeat() { clearInterval(beatT); beatT = null; }
async function releaseSess() { stopBeat(); if (TOP && sessRef && hadSess) { hadSess = false; try { await updateDoc(sessRef, { sess: null }); } catch (e) {} } }
async function outNow() { await releaseSess(); return signOut(auth); }
window.addEventListener("pagehide", () => { if (TOP && sessRef && hadSess) updateDoc(sessRef, { sess: null }).catch(() => {}); });
function setAcc(v) { if (document.documentElement.dataset.acc === v) return; document.documentElement.dataset.acc = v; window.dispatchEvent(new Event("atlas-access")); }
function guestChip() {
  if (!document.body) return document.addEventListener("DOMContentLoaded", guestChip);
  document.querySelectorAll(".uchip").forEach(c => c.remove()); document.body.classList.add("has-uchip");
  const c = document.createElement("div"); c.className = "uchip guest";
  c.innerHTML = `<button class="u-row g-sign" type="button"><span class="ua">G</span><div class="ut"><b>Guest</b><span class="role">Sign in</span></div></button>`;
  if (window.themeButton) c.prepend(window.themeButton());
  c.querySelector(".g-sign").onclick = () => login();
  document.body.appendChild(c);
}
let unsubAnn = null;
function listenAnnounce() { if (unsubAnn) return; try { unsubAnn = onSnapshot(doc(db, "config", "announce"), s => { window.__announce = s.exists() ? s.data() : null; window.dispatchEvent(new Event("atlas-announce")); }, () => {}); } catch (e) {} }
window.atlasDb = () => db;
function asGuest() { try { localStorage.setItem(GKEY, "1"); } catch (e) {} setAcc("guest"); open(); guestChip(); }
const LKEY = "genai_atlas_last";              // last activity time, shared by all tabs
const IDLE_MS = 60 * 60 * 1000, WARN_MS = 55 * 60 * 1000;   // sign out after 60 minutes with no activity                // uid last seen as approved: lets the page open at once on return visits
const IN_PAGES = /\/pages\//.test(location.pathname);
const ROOT = IN_PAGES ? "../" : "";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- gate UI ---------- */
const gate = document.getElementById("gate");
const logo = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle cx="5" cy="6" r="2.4"/><circle cx="19" cy="6" r="2.4"/><circle cx="12" cy="18" r="2.4"/><path d="M7.2 7.2 10.6 16M16.8 7.2 13.4 16M7.4 6h9.2"/></svg>';
const gIcon = '<svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
function show(state, extra = {}) {
  if (!gate) return;
  document.documentElement.classList.add("gated");
  gate.hidden = false;
  const u = extra.user;
  const who = u ? `<div class="g-user">${u.photoURL ? `<img src="${esc(u.photoURL)}" alt="" referrerpolicy="no-referrer">` : ""}<div><b>${esc(u.displayName || "")}</b><span>${esc(u.email)}</span></div></div>` : "";
  const out = `<button class="g-link" id="gOut">Use a different account</button>`;
  const V = {
    loading: { ic: "spin", t: "Checking your account…", p: "One moment." },
    login: { ic: "logo", t: "Sign in to continue", p: "Use your Google account. New accounts are reviewed by the owner before they can enter.",
      b: `<ul class="g-inc"><li><i class="a">385</i><span><b>Topics</b> · Python, GenAI and Agentic AI, step by step</span></li><li><i class="b">8</i><span><b>Live agent projects</b> · LangGraph + RAG + human approval</span></li><li><i class="c">Py</i><span><b>Run Python</b> right inside every lesson</span></li></ul><button class="g-btn" id="gIn">${gIcon}<span>Sign in with Google</span></button><button class="g-link g-guest" id="gGuest">Continue without sign-in →</button>${extra.err ? `<p class="g-err">${esc(extra.err)}</p>` : ""}<div class="g-trust"><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>Secure Google sign-in</span><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M20 6 9 17l-5-5"/></svg>Owner approval</span><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>Progress synced</span></div>` },
    pending: { ic: "wait", t: "Awaiting approval", p: "Your request has been sent to the owner. This page opens automatically as soon as you are approved, so you can keep it open or come back later.", b: who + out },
    inuse: { ic: "no", t: "Already signed in on another device", p: `This account is already active on another device${extra.dev ? ` (<b>${esc(extra.dev)}</b>, active ${esc(ago(extra.at))})` : ""}. Only one device can use an account at a time. Sign out on that device first, or try again 15 minutes after it is closed.`, b: who + `<button class="g-btn" onclick="location.reload()">Try again</button>` + out },
    kicked: { ic: "no", t: "Signed out on this device", p: `This account is now being used on another device${extra.dev ? ` (<b>${esc(extra.dev)}</b>)` : ""}, so this device was signed out. Only one device can use an account at a time. To use it here again, press the button below; the other device will then be signed out.`, b: who + `<button class="g-btn" onclick="location.reload()">Use on this device</button>` + out },
    blocked: { ic: "no", t: "This account is blocked", p: "The owner has blocked this account from GenAI Atlas. If you think this is a mistake, contact the owner.", b: who + out },
    revoked: { ic: "no", t: "Access revoked", p: "The owner has removed your access to this site. If you think this is a mistake, contact the owner.", b: who + out },
    rejected: { ic: "no", t: "Approval failed", p: "The owner did not approve access for this account. If you think this is a mistake, contact the owner or sign in with a different Google account.", b: who + out },
    error: { ic: "no", t: "Something went wrong", p: extra.msg || "Please refresh the page and try again.", b: `<button class="g-btn" onclick="location.reload()">Refresh</button>` + (u ? out : "") }
  }[state];
  const icon = { logo: `<div class="g-logo">${logo}</div>`, spin: `<div class="g-spin"></div>`,
    wait: `<div class="g-ic wait"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></div>`,
    no: `<div class="g-ic no"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M15 9l-6 6M9 9l6 6"/></svg></div>` }[V.ic];
  buildShell();
  gate.querySelector(".g-card").innerHTML = `${icon}<h1>${V.t}</h1><p>${V.p}</p>${V.b || ""}`;
  const bi = document.getElementById("gIn"); if (bi) bi.onclick = login;
  const bg = document.getElementById("gGuest"); if (bg) bg.onclick = asGuest;
  const bo = document.getElementById("gOut"); if (bo) bo.onclick = () => outNow();
}
let opening = false;
function open() {
  const animate = window.gsap && gate && !gate.hidden && gate.querySelector(".g-card") && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.remove("gated");
  const done = () => { opening = false; if (window.NL) NL.stop(); if (gate) { gate.hidden = true; gate.innerHTML = ""; gate.className = ""; window.gsap && gsap.set(gate, { clearProps: "all" }); } stopBg(); if (heroTl) { heroTl.kill(); heroTl = null; } };
  if (gate && gate.classList.contains("nl") && !gate.hidden && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    if (opening) return; opening = true; gate.classList.add("nl-out"); setTimeout(done, 560); return; }
  if (!animate) { if (!opening) done(); return; }
  if (opening) return; opening = true;
  const page = [...document.body.children].filter(e => e !== gate && !/^(SCRIPT|STYLE|LINK)$/.test(e.tagName));
  gsap.to(gate, { opacity: 0, scale: 1.06, filter: "blur(10px)", duration: .75, ease: "power2.in", onComplete: done });
  gsap.fromTo(page, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .7, delay: .35, ease: "power3.out", clearProps: "opacity,transform" });
}

const PI = p => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const PROJ = [["AML Investigation & SAR Copilot", "Banking · Financial crime compliance", PI('<path d="M3 21h18M5 21V10M19 21V10M9 21v-6h6v6M12 3 3 8h18z"/>')],
  ["Cyber Threat Intelligence", "Cybersecurity · Vulnerability prioritisation", PI('<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>')],
  ["M&A Due Diligence Assistant", "Finance · Legal · Mergers & acquisitions", PI('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>')],
  ["IT Helpdesk Resolution Agent", "IT operations · Service desk", PI('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>')]];
const ROW1 = [["Tokenization", "c1"], ["Word2Vec", "c1"], ["TF-IDF", "c1"], ["LSTM", "c1"], ["Attention", "c2"], ["Transformers", "c2"], ["BERT vs GPT", "c2"], ["Prompt engineering", "c2"], ["Embeddings", "c3"], ["Vector databases", "c3"], ["RAG pipeline", "c3"], ["Re-ranking", "c3"], ["LoRA & QLoRA", "c2"], ["RLHF & DPO", "c2"], ["Quantization", "c1"], ["Structured output", "c1"]];
const ROW2 = [["LangGraph", "c2"], ["StateGraph", "c2"], ["Tool calling", "c3"], ["ReAct agents", "c3"], ["Multi-agent systems", "c1"], ["Supervisor pattern", "c1"], ["MCP", "c3"], ["A2A protocol", "c3"], ["Human-in-the-loop", "c2"], ["Agent memory", "c2"], ["AML Investigation Copilot", "ok"], ["Cyber Threat Intelligence", "ok"], ["M&A Due Diligence", "ok"], ["IT Helpdesk Agent", "ok"], ["FastAPI + Docker", "c1"], ["LangSmith tracing", "c1"]];
/* ---------- landing layout: aurora + agent network canvas + live agent console (GSAP) + sign-in card ---------- */
function buildShell() {
  if (gate.querySelector(".g-card")) return;
  if (window.NL) { stopBg(); NL.build(gate); return; }   // new animated sign-in page (js/landing.js)
  const N = [["user", "User", 28, 95, "c1"], ["plan", "Planner", 98, 95, "c2"], ["rag", "RAG", 168, 38, "c3"], ["tool", "Tool", 168, 152, "c3"], ["llm", "LLM", 238, 95, "c2"], ["critic", "Critic", 300, 95, "c1"]];
  const E = [["user", "plan"], ["plan", "rag"], ["plan", "tool"], ["rag", "llm"], ["tool", "llm"], ["llm", "critic"]];
  const P = Object.fromEntries(N.map(n => [n[0], n]));
  const svg = `<svg class="gc-graph" viewBox="0 0 330 190" aria-hidden="true">
    <defs><filter id="gGlow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
    ${E.map(([f, t]) => `<line class="ge" data-e="${f}-${t}" x1="${P[f][2]}" y1="${P[f][3]}" x2="${P[t][2]}" y2="${P[t][3]}"/>`).join("")}
    <path class="ge loop" d="M300 80 C 290 30, 250 30, 240 78"/>
    ${N.map(([id, l, x, y, c]) => `<g class="gn ${c}" data-n="${id}" transform="translate(${x} ${y})"><circle class="gh" r="17"/><circle class="gb" r="12"/><text y="31">${l}</text></g>`).join("")}
    <g class="gpk"></g></svg>`;
  gate.innerHTML = `<div class="g-aurora" aria-hidden="true"><b></b><b></b><b></b></div><canvas class="g-bg" aria-hidden="true"></canvas>
  <div class="g-wrap">
    <section class="g-hero">
      <div class="g-brand"><div class="g-logo sm">${logo}</div><span>${SITE}</span></div>
      <h2><span class="w">From</span> <span class="w">tokens</span> <span class="w">to</span> <em><span class="w">autonomous</span> <span class="w">agents.</span></em></h2>
      <p class="g-lead">A visual, hands-on path through Generative AI and Agentic AI: NLP, transformers and LLMs, RAG, fine-tuning, LangGraph agents and real projects.</p>
      <div class="g-pred" aria-hidden="true"><div class="gp-top"><span class="gp-tag">next token</span><span class="gp-prompt"></span><span class="gp-caret"></span></div><div class="gp-cands"></div></div>
      <div class="g-console" aria-hidden="true">
        <div class="gc-top"><span class="d"></span><span class="d"></span><span class="d"></span><b>agent_run.py</b><span class="gc-st"><i></i>running</span></div>
        <div class="gc-body">${svg}<div class="gc-log"></div></div>
      </div>
      <div class="g-stats"><div><b data-n="385">385</b><span>topics</span></div><div><b data-n="3">3</b><span>courses</span></div><div><b data-n="8">8</b><span>live projects</span></div><div><b data-n="220">220</b><span>Python examples</span></div></div>
    </section>
    <div class="g-side"><div class="g-card" role="dialog" aria-live="polite"></div>
      <div class="g-proj" aria-label="Projects you will build"><div class="gpj-head"><span>Projects you will build</span><span class="gpj-dots">${PROJ.map((_, i) => `<i data-i="${i}"></i>`).join("")}</span></div><div class="gpj-stage">${PROJ.map(([n, d, ic], i) => `<div class="gpj" data-i="${i}"><span class="gpj-ic">${ic}</span><div><b>${n}</b><span>${d}</span><em>4 agents · human approval · LangGraph</em></div></div>`).join("")}</div></div>
    </div>
  </div>
  <div class="g-marquee" aria-hidden="true">${[ROW1, ROW2].map((r, i) => `<div class="gm-row ${i ? "rev" : ""}"><div class="gm-track">${[...r, ...r].map(([t, c]) => `<span class="${c}"><i></i>${t}</span>`).join("")}</div></div>`).join("")}</div>
  <div class="g-spot" aria-hidden="true"></div>
  <div class="g-foot">${SITE} · Generative AI &amp; Agentic AI</div>`;
  startBg(gate.querySelector(".g-bg"));
  startHero(P);
  const spot = gate.querySelector(".g-spot");
  gate.addEventListener("pointermove", e => { spot.style.setProperty("--x", e.clientX + "px"); spot.style.setProperty("--y", e.clientY + "px"); spot.style.opacity = 1; });
}
const loadGsap = () => window.gsap ? Promise.resolve(window.gsap) : new Promise(res => {
  const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js";
  s.onload = () => res(window.gsap); s.onerror = () => res(null); document.head.appendChild(s); });
let heroTl = null;
async function startHero(P) {
  const LOG = [["user", "c1", "Which policy covers flood damage?"], ["planner", "c2", "plan: retrieve → check → answer"], ["rag", "c3", "4 chunks from vector DB · score 0.91"],
    ["tool", "c3", "tool_call(policy) → HOME-PLUS"], ["llm", "c2", "drafting a grounded answer…"], ["critic", "c1", "cited ✓ · no hallucination ✓"], ["done", "ok", "answer ready in 1.8s"]];
  const log = gate.querySelector(".gc-log"), pk = gate.querySelector(".gpk");
  const lines = LOG.map(([who, c, t]) => { const d = document.createElement("div"); d.className = "gl"; d.innerHTML = `<span class="${c}">${who === "done" ? "✔" : "▸"} ${who}</span> <em></em>`; d._t = t; log.appendChild(d); return d; });
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gsap = await loadGsap();
  if (!gate.querySelector(".gc-log") || gate.hidden) return;   // the user was let in while GSAP loaded
  if (!gsap || still || !gate.isConnected) { lines.forEach(l => { l.style.opacity = 1; l.querySelector("em").textContent = l._t; });
    gate.querySelector(".gp-prompt").innerHTML = "From tokens to autonomous <b>agents</b>"; gate.querySelector(".gp-cands").innerHTML = [["agents", .88], ["models", .08], ["systems", .04]].map(([w, p], k) => `<div class="gp-c ${k ? "" : "win"}"><span class="gp-w">${w}</span><span class="gp-bar"><i style="width:${p * 100}%"></i></span><span class="gp-p">${p.toFixed(2)}</span></div>`).join("");
    const s0 = gate.querySelector(".gpj"); if (s0) s0.style.opacity = 1; return; }
  const node = id => gate.querySelector(`.gn[data-n="${id}"]`);
  const type = (l) => { const em = l.querySelector("em"), o = { n: 0 }; return gsap.timeline().set(l, { opacity: 1, y: 0 })
    .to(o, { n: l._t.length, duration: Math.min(0.9, l._t.length * 0.028), ease: "none", onUpdate: () => { em.textContent = l._t.slice(0, Math.round(o.n)); } }); };
  const svgEl = gate.querySelector(".gc-graph");
  const hit = id => { const g = node(id), rp = document.createElementNS("http://www.w3.org/2000/svg", "circle"); rp.setAttribute("class", "grip"); rp.setAttribute("r", 12); rp.style.opacity = 0; g.appendChild(rp);
    return gsap.timeline().to(g.querySelector(".gh"), { attr: { r: 22 }, opacity: 1, duration: .25, ease: "power2.out" })
      .fromTo(rp, { attr: { r: 12 }, opacity: .9 }, { attr: { r: 30 }, opacity: 0, duration: .9, ease: "power2.out" }, 0)
      .to(g.querySelector(".gh"), { attr: { r: 17 }, opacity: .35, duration: .6 }, .25); };
  const edge = (f, t) => svgEl.querySelector(`line[data-e="${f}-${t}"]`);
  const send = (f, t, col) => { const c = document.createElementNS("http://www.w3.org/2000/svg", "circle"); c.setAttribute("r", 4); c.setAttribute("class", "pk " + col); c.setAttribute("filter", "url(#gGlow)"); c.setAttribute("cx", P[f][2]); c.setAttribute("cy", P[f][3]); c.style.opacity = 0; pk.appendChild(c);
    const ln = edge(f, t);
    return gsap.timeline().set(c, { opacity: 1 }).add(ln ? gsap.to(ln, { stroke: col === "c3" ? "#34d399" : col === "c2" ? "#9b6bff" : "#5b8cff", strokeWidth: 2.4, strokeOpacity: 1, duration: .25 }) : gsap.timeline(), 0).fromTo(c, { attr: { cx: P[f][2], cy: P[f][3] } }, { attr: { cx: P[t][2], cy: P[t][3] }, duration: .6, ease: "power1.inOut", immediateRender: false }, 0).to(c, { opacity: 0, duration: .15 }).add(ln ? gsap.to(ln, { stroke: "#2b3a68", strokeWidth: 1.4, duration: 1.6, delay: .4 }) : gsap.timeline()); };
  gsap.set(lines, { opacity: 0, y: 4 });
  heroTl = gsap.timeline({ repeat: -1, repeatDelay: .4, onRepeat: () => { gsap.set(lines, { opacity: 0 }); lines.forEach(l => l.querySelector("em").textContent = ""); } });
  heroTl.add(hit("user")).add(type(lines[0]), "<").add(send("user", "plan", "c1"), ">-.3")
    .add(hit("plan")).add(type(lines[1]), "<").add(send("plan", "rag", "c2"), ">-.2").add(send("plan", "tool", "c2"), "<")
    .add(hit("rag")).add(type(lines[2]), "<").add(hit("tool"), ">-.4").add(type(lines[3]), "<")
    .add(send("rag", "llm", "c3")).add(send("tool", "llm", "c3"), "<")
    .add(hit("llm")).add(type(lines[4]), "<").add(send("llm", "critic", "c2"), ">-.2")
    .add(hit("critic")).add(type(lines[5]), "<")
    .add(gsap.to(gate.querySelectorAll(".gn .gb"), { stroke: "#34d399", duration: .3, stagger: .05, yoyo: true, repeat: 1 }))
    .add(gsap.to(gate.querySelectorAll(".ge"), { stroke: "#34d399", strokeWidth: 2, duration: .35, stagger: .04, yoyo: true, repeat: 1, repeatDelay: .8 }), "<")
    .add(type(lines[6]), "<").to({}, { duration: 2.4 });
  // entrance
  const ent = gsap.timeline({ defaults: { ease: "power3.out" } });
  ent.from(".g-brand", { y: 16, opacity: 0, duration: .6 })
     .from(".g-hero h2 .w", { y: 40, opacity: 0, rotateX: -50, transformOrigin: "50% 100%", stagger: .08, duration: .8 }, "-=.3")
     .from(".g-lead", { y: 14, opacity: 0, duration: .6 }, "-=.45")
     .from(".g-console", { y: 30, opacity: 0, scale: .97, duration: .8 }, "-=.35")
     .from(".g-stats > div", { y: 16, opacity: 0, stagger: .08, duration: .5 }, "-=.5")
     .from(".g-card", { x: 40, opacity: 0, duration: .9 }, .3);
  gate.querySelectorAll(".g-stats b[data-n]").forEach(b => { const o = { v: 0 }; gsap.to(o, { v: +b.dataset.n, duration: 1.6, delay: .9, ease: "power2.out", onUpdate: () => b.textContent = Math.round(o.v) }); });
  // next-token prediction: shows how an LLM picks the next word
  const PRED = [["Agents can plan, use tools and", [["remember", .71], ["reason", .18], ["code", .11]]],
    ["RAG grounds every answer in your", [["documents", .84], ["data", .10], ["prompt", .06]]],
    ["From tokens to autonomous", [["agents", .88], ["models", .08], ["systems", .04]]]];
  const pp = gate.querySelector(".gp-prompt"), pc = gate.querySelector(".gp-cands");
  const predTl = gsap.timeline({ repeat: -1, delay: 1.2 });
  PRED.forEach(([txt, cands]) => {
    predTl.call(() => { pp.textContent = txt; pc.innerHTML = cands.map(([w, p]) => `<div class="gp-c"><span class="gp-w">${w}</span><span class="gp-bar"><i style="width:0"></i></span><span class="gp-p">0.00</span></div>`).join(""); })
      .add(() => { pc.querySelectorAll(".gp-c").forEach((el, k) => { const o = { v: 0 }, pv = cands[k][1];
        gsap.to(el.querySelector("i"), { width: pv * 100 + "%", duration: .9, ease: "power2.out", delay: k * .08 });
        gsap.to(o, { v: pv, duration: .9, delay: k * .08, ease: "power2.out", onUpdate: () => el.querySelector(".gp-p").textContent = o.v.toFixed(2) }); }); })
      .to({}, { duration: 1.2 })
      .call(() => { const win = pc.querySelector(".gp-c"); win.classList.add("win"); })
      .to({}, { duration: .5 })
      .call(() => { const w = cands[0][0]; const span = document.createElement("b"); span.textContent = " " + w; pp.appendChild(span); gsap.from(span, { opacity: 0, y: 6, duration: .4 }); })
      .to({}, { duration: 1.8 });
  });
  // project carousel
  const slides = [...gate.querySelectorAll(".gpj")], dots = [...gate.querySelectorAll(".gpj-dots i")]; let cur = 0;
  const showP = i => { slides.forEach((s, k) => { if (k === i) gsap.fromTo(s, { autoAlpha: 0, x: 24 }, { autoAlpha: 1, x: 0, duration: .55, ease: "power2.out" }); else if (k === cur) gsap.to(s, { autoAlpha: 0, x: -24, duration: .4 }); else gsap.set(s, { autoAlpha: 0 }); });
    dots.forEach((d, k) => d.classList.toggle("on", k === i)); cur = i; };
  gsap.set(slides, { autoAlpha: 0 }); showP(0);
  let pTimer = setInterval(() => { if (!gate.isConnected || gate.hidden) return clearInterval(pTimer); showP((cur + 1) % slides.length); }, 3600);
  dots.forEach((d, k) => d.onclick = () => { if (k !== cur) showP(k); });
  // magnetic sign-in button
  gate.addEventListener("pointermove", e => { const b = gate.querySelector(".g-btn"); if (!b) return; const r = b.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), d = Math.hypot(dx, dy);
    gsap.to(b, d < 140 ? { x: dx * .14, y: dy * .25, duration: .4, ease: "power3.out", overwrite: "auto" } : { x: 0, y: 0, duration: .6, ease: "elastic.out(1,.5)", overwrite: "auto" }); });
  // depth: layers drift at different speeds with the mouse
  const layers = [[".g-aurora", 28], [".g-bg", 12], [".g-console", -8], [".g-pred", -5], [".g-marquee", 6]].map(([s, k]) => { const el = gate.querySelector(s); return el && [gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" }), gsap.quickTo(el, "y", { duration: 1.2, ease: "power3.out" }), k]; }).filter(Boolean);
  gate.addEventListener("pointermove", e => { const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5; layers.forEach(([qx, qy, k]) => { qx(nx * k); qy(ny * k); }); });
  // gentle 3D tilt of the card with the mouse
  const card = gate.querySelector(".g-card"), rx = gsap.quickTo(card, "rotationX", { duration: .6 }), ry = gsap.quickTo(card, "rotationY", { duration: .6 });
  gsap.set(card, { transformPerspective: 900 });
  gate.addEventListener("pointermove", e => { ry((e.clientX / innerWidth - .5) * 6); rx(-(e.clientY / innerHeight - .5) * 6); });
}
let bgRaf = 0, bgStop = null;
function stopBg() { if (bgStop) bgStop(); bgStop = null; }
function startBg(cv) {
  stopBg();
  const ctx = cv.getContext("2d"); if (!ctx) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const words = ["tokens", "embedding", "attention", "LLM", "RAG", "vector DB", "tool_call()", "plan", "reflect", "MCP", "LangGraph", "agent", "memory", "prompt", "RLHF", "LoRA", "state", "handoff"];
  const COL = ["91,140,255", "155,107,255", "52,211,153"];
  let W = 0, H = 0, dpr = 1, nodes = [], pulses = [], labels = [], mouse = null, last = 0, spawn = 0;
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.max(26, Math.min(70, Math.round(W * H / 26000)));
    nodes = Array.from({ length: n }, (_, i) => { const hub = i < Math.round(n * 0.12);
      return { x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: hub ? 3.4 : 1.2 + Math.random() * 1.3, hub, f: 0, c: COL[i % 3] }; });
    labels = words.map((w, i) => ({ w, x: Math.random() * W, y: Math.random() * H, v: .06 + Math.random() * .08, a: .04 + Math.random() * .05 }));
    pulses = [];
  }
  const R = () => Math.min(170, Math.max(110, W / 9));
  function near(a) { const out = []; const r = R(); for (const b of nodes) { if (b === a) continue; const d = Math.hypot(a.x - b.x, a.y - b.y); if (d < r) out.push(b); } return out; }
  function addPulse(a) { const nb = near(a); if (!nb.length) return; const b = nb[Math.floor(Math.random() * nb.length)];
    pulses.push({ a, b, t: 0, s: .006 + Math.random() * .008, c: Math.random() < .25 ? COL[2] : a.c, hop: 0 }); }
  function frame(ts) {
    const dt = Math.min(50, ts - (last || ts)); last = ts;
    ctx.clearRect(0, 0, W, H);
    ctx.font = '12px "JetBrains Mono",Consolas,monospace';
    if (false) for (const l of labels) { l.y -= l.v * dt * .06; if (l.y < -20) { l.y = H + 20; l.x = Math.random() * W; } ctx.fillStyle = `rgba(160,175,230,${l.a})`; ctx.fillText(l.w, l.x, l.y); }
    const r = R();
    for (const n of nodes) { n.x += n.vx * dt * .06; n.y += n.vy * dt * .06;
      if (n.x < -20) n.x = W + 20; if (n.x > W + 20) n.x = -20; if (n.y < -20) n.y = H + 20; if (n.y > H + 20) n.y = -20; n.f *= .95; }
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < r) { ctx.strokeStyle = `rgba(120,140,255,${(1 - d / r) * .11})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); } }
    if (mouse) for (const n of nodes) { const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
      if (d < r * 1.3) { ctx.strokeStyle = `rgba(155,107,255,${(1 - d / (r * 1.3)) * .35})`; ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); } }
    spawn += dt; if (spawn > 260 && pulses.length < 40) { spawn = 0; const hubs = nodes.filter(n => n.hub); addPulse(hubs[Math.floor(Math.random() * hubs.length)] || nodes[0]); }
    pulses = pulses.filter(p => { p.t += p.s * dt * .06;
      if (p.t >= 1) { p.b.f = 1; if (p.hop < 3 && Math.random() < .6) { const nb = near(p.b); if (nb.length) { const c = nb[Math.floor(Math.random() * nb.length)]; pulses.push({ a: p.b, b: c, t: 0, s: p.s, c: p.c, hop: p.hop + 1 }); } } return false; }
      const x = p.a.x + (p.b.x - p.a.x) * p.t, y = p.a.y + (p.b.y - p.a.y) * p.t;
      ctx.strokeStyle = `rgba(${p.c},.5)`; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(p.a.x + (p.b.x - p.a.x) * Math.max(0, p.t - .18), p.a.y + (p.b.y - p.a.y) * Math.max(0, p.t - .18)); ctx.lineTo(x, y); ctx.stroke();
      const g = ctx.createRadialGradient(x, y, 0, x, y, 9); g.addColorStop(0, `rgba(${p.c},.95)`); g.addColorStop(1, `rgba(${p.c},0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 9, 0, 6.283); ctx.fill(); return true; });
    for (const n of nodes) {
      if (n.hub || n.f > .05) { const rr = n.r * (3 + n.f * 4); const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, rr);
        g.addColorStop(0, `rgba(${n.c},${.35 + n.f * .5})`); g.addColorStop(1, `rgba(${n.c},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(n.x, n.y, rr, 0, 6.283); ctx.fill(); }
      ctx.fillStyle = n.hub ? `rgba(${n.c},.95)` : `rgba(200,210,255,${.45 + n.f * .5})`; ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, 6.283); ctx.fill();
      if (n.hub) { ctx.strokeStyle = `rgba(${n.c},.45)`; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(n.x, n.y, n.r + 4 + Math.sin(ts / 600 + n.x) * 1.5, 0, 6.283); ctx.stroke(); }
    }
    if (!still) bgRaf = requestAnimationFrame(frame);
  }
  const onMove = e => { const b = cv.getBoundingClientRect(); mouse = { x: e.clientX - b.left, y: e.clientY - b.top }; };
  const onLeave = () => { mouse = null; };
  const onResize = () => size();
  const onVis = () => { cancelAnimationFrame(bgRaf); if (!document.hidden && !still) { last = 0; bgRaf = requestAnimationFrame(frame); } };
  size(); window.addEventListener("resize", onResize); window.addEventListener("pointermove", onMove); document.addEventListener("pointerleave", onLeave); document.addEventListener("visibilitychange", onVis);
  if (still) { for (let i = 0; i < 6; i++) addPulse(nodes[i]); pulses.forEach(p => p.t = Math.random() * .8); frame(16); } else bgRaf = requestAnimationFrame(frame);
  bgStop = () => { cancelAnimationFrame(bgRaf); window.removeEventListener("resize", onResize); window.removeEventListener("pointermove", onMove); document.removeEventListener("pointerleave", onLeave); document.removeEventListener("visibilitychange", onVis); };
}
async function login() {
  const p = new GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account" });
  try { await signInWithPopup(auth, p); }
  catch (e) {
    if (e && /popup-blocked|operation-not-supported/.test(e.code || "")) return signInWithRedirect(auth, p);
    if (e && /popup-closed|cancelled-popup/.test(e.code || "")) return;
    show("login", { err: "Sign-in did not finish. Please try again." });
  }
}

/* ---------- owner notification (free, no account: FormSubmit sends to the owner's Gmail) ---------- */
function notifyOwner(u) {
  const admin = location.origin + location.pathname.replace(/[^/]*$/, "") + (IN_PAGES ? "" : "pages/") + "admin.html";
  fetch("https://formsubmit.co/ajax/" + ADMIN, {
    method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ _subject: `${SITE}: access request from ${u.displayName || u.email}`, _template: "table", _captcha: "false",
      Name: u.displayName || "", Email: u.email, Requested: new Date().toLocaleString(),
      Approve: admin + "#approve=" + u.uid, Reject: admin + "#reject=" + u.uid, All_requests: admin })
  }).catch(() => {});
}

/* ---------- progress sync: localStorage <-> Firestore progress/{uid} ---------- */
let progRef = null, pushT = null, lastPushed = "", unsubProg = null;
function readLocal() { try { return JSON.parse(localStorage.getItem(PKEY) || "{}"); } catch (e) { return {}; } }
const PF = o => ({ done: o.done || {}, undone: o.undone || {}, bm: o.bm || {}, unbm: o.unbm || {}, notes: o.notes || {}, days: o.days || [], fb: o.fb || {}, last: o.last || {} });   // everything that is saved to the account
function writeLocal(done, ts, extra) {
  const o = readLocal(); o.done = done || {}; o.ts = ts || Date.now();
  if (extra) { o.undone = extra.undone || {}; o.unbm = extra.unbm || {}; o.bm = extra.bm || {}; o.notes = extra.notes || {}; o.days = extra.days || []; o.fb = extra.fb || {}; o.last = extra.last || {}; }
  try { localStorage.setItem(PKEY, JSON.stringify(o)); } catch (e) {}
  window.dispatchEvent(new CustomEvent("progress-remote"));
}
function pushNow() {
  if (!progRef) return; const o = readLocal(), f = PF(o); const key = JSON.stringify(f);
  if (key === lastPushed) return; lastPushed = key;
  setDoc(progRef, { ...f, ts: o.ts || Date.now(), updatedAt: serverTimestamp(), count: Object.keys(f.done).length }).catch(() => { lastPushed = ""; });
}
window.cloudSave = () => { clearTimeout(pushT); pushT = setTimeout(pushNow, 400); };
window.addEventListener("pagehide", () => { if (pushT || lazyT) { clearTimeout(pushT); clearTimeout(lazyT); pushT = lazyT = null; pushNow(); } });
let lazyT = null; window.cloudSaveLazy = () => { if (lazyT) return; lazyT = setTimeout(() => { lazyT = null; pushNow(); }, 30000); };
async function startSync(uid) {
  progRef = doc(db, "progress", uid);
  const sameUser = localStorage.getItem(UKEY) === uid;
  const snap = await getDoc(progRef);
  const remote = snap.exists() ? snap.data() : null, local = readLocal();
  if (remote && !sameUser) { lastPushed = JSON.stringify(PF(remote)); writeLocal(remote.done, remote.ts, remote); }
  else if (remote && sameUser) {
    // same account on this device: merge both copies so nothing marked on another device is lost
    const r = PF(remote), l = PF(local), newer = (remote.ts || 0) >= (local.ts || 0);
    const mergeT = (on1, on2, off1, off2) => {         // the latest action (on / off) wins for each key
      const on = {}, off = {};
      for (const k of new Set([...Object.keys(on1), ...Object.keys(on2), ...Object.keys(off1), ...Object.keys(off2)])) {
        const d = Math.max(+on1[k] || 0, +on2[k] || 0), u = Math.max(+off1[k] || 0, +off2[k] || 0);
        if (d && d > u) on[k] = d; else if (u) off[k] = u;
      }
      return [on, off];
    };
    const [done, undone] = mergeT(r.done, l.done, r.undone, l.undone), [bm, unbm] = mergeT(r.bm, l.bm, r.unbm, l.unbm);
    const m = { done, undone, bm, unbm, notes: newer ? { ...l.notes, ...r.notes } : { ...r.notes, ...l.notes },
      days: Array.from(new Set([].concat(r.days, l.days))).sort(), fb: { ...r.fb, ...l.fb }, last: newer ? { ...l.last, ...r.last } : { ...r.last, ...l.last } };
    writeLocal(m.done, Date.now(), m);
    if (JSON.stringify(PF(m)) !== JSON.stringify(r)) pushNow(); else lastPushed = JSON.stringify(r);
  }
  else if (!sameUser) { writeLocal({}, Date.now()); pushNow(); }
  else pushNow();
  localStorage.setItem(UKEY, uid);
  if (unsubProg) unsubProg();
  const myRef = progRef;
  unsubProg = onSnapshot(myRef, s => {
    if (progRef !== myRef) return;
    if (!s.exists() || s.metadata.hasPendingWrites) return;
    const d = s.data(), key = JSON.stringify(PF(d));
    if (key !== JSON.stringify(PF(readLocal()))) { lastPushed = key; writeLocal(d.done, d.ts, d); }
  });
}

/* ---------- profile card, pinned to the bottom of the sidebar on every page ---------- */
let profUser = null, profAdmin = false, profSince = null;
function doneCount() { return Object.keys(readLocal().done || {}).length; }
function chip(u, isAdmin, since) {
  profUser = u; profAdmin = isAdmin; profSince = since;
  const host = document.body; document.body.classList.add("has-uchip");
  document.querySelectorAll(".uchip").forEach(c => c.remove());
  const av = u.photoURL ? `<img src="${esc(u.photoURL)}" alt="" referrerpolicy="no-referrer">` : `<span class="ua">${esc((u.displayName || u.email)[0].toUpperCase())}</span>`;
  const c = document.createElement("div"); c.className = "uchip";
  c.innerHTML = `<button class="u-row" aria-expanded="false" aria-label="Open profile" title="${esc(u.displayName || u.email)}">${av}<div class="ut"><b>${esc(u.displayName || "Signed in")}</b><span class="role ${isAdmin ? "adm" : ""}">${isAdmin ? "Admin" : "User"}</span></div><svg class="u-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg></button>
  <div class="u-pop" hidden><div class="u-head">${av}<div><b>${esc(u.displayName || "")}</b><span>${esc(u.email)}</span></div></div>
   <dl><dt>Role</dt><dd><span class="role ${isAdmin ? "adm" : ""}">${isAdmin ? "Admin (owner)" : "User"}</span></dd>
   <dt>Access</dt><dd class="u-ok">${document.documentElement.dataset.acc === "pending" ? "Waiting for approval" : "Approved"}</dd><dt>Member since</dt><dd>${since ? esc(since) : "—"}</dd>
   <dt>Topics completed</dt><dd><b class="u-done">${doneCount()}</b> / 389</dd><dt>Auto sign-out</dt><dd>After 60 min of inactivity</dd></dl>
   <div class="u-acts">${isAdmin ? `<a class="ub" href="${ROOT}pages/admin.html">Admin page</a>` : ""}<a class="ub" href="${ROOT}pages/syllabus.html">My progress</a><button class="ub out" id="uOut">Sign out</button></div></div>`;
  if (window.themeButton) c.prepend(window.themeButton());
  const bl = document.createElement("button"); bl.type = "button"; bl.className = "nbell"; bl.setAttribute("aria-label", "Notifications"); bl.title = "Notifications";
  bl.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg><i class="nb-dot"></i>`;
  const np = document.createElement("div"); np.className = "nb-pop"; np.hidden = true;
  c.appendChild(bl); c.appendChild(np);
  bl.onclick = e => { e.stopPropagation(); np.hidden = !np.hidden; c.querySelectorAll(".u-pop,.th-pop").forEach(p => p.hidden = true); if (!np.hidden) { const a = window.__announce; if (a && a.on && a.ts) try { localStorage.setItem("atlas_bell_seen", String(a.ts)); } catch (x) {} paintBell(); } };
  document.addEventListener("click", e => { if (!c.contains(e.target)) np.hidden = true; });
  paintBell();
  host.appendChild(c);
  const row = c.querySelector(".u-row"), pop = c.querySelector(".u-pop");
  row.onclick = e => { e.stopPropagation(); const o = pop.hidden; pop.hidden = !o; c.querySelectorAll(".th-pop").forEach(p => p.hidden = true); row.setAttribute("aria-expanded", o); if (o) c.querySelector(".u-done").textContent = doneCount(); };
  document.addEventListener("click", e => { if (!c.contains(e.target)) { pop.hidden = true; row.setAttribute("aria-expanded", false); } });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { pop.hidden = true; row.setAttribute("aria-expanded", false); } });
  c.querySelector("#uOut").onclick = () => outNow();
}
window.addEventListener("progress-remote", () => { const d = document.querySelector(".uchip .u-done"); if (d) d.textContent = doneCount(); });
/* notification bell: rings when the owner publishes an announcement the user has not opened yet */
function paintBell() {
  const bl = document.querySelector(".uchip .nbell"), np = document.querySelector(".uchip .nb-pop"); if (!bl || !np) return;
  const a = window.__announce, live = !!(a && a.on && a.text); let seen = "";
  try { seen = localStorage.getItem("atlas_bell_seen") || ""; } catch (e) {}
  bl.classList.toggle("new", live && String(a.ts) !== seen);
  np.innerHTML = `<div class="nb-h">Notifications</div>` + (live ? `<div class="nb-i"><span>📢</span><div><p>${esc(a.text)}</p><small>${new Date(a.ts).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}</small></div></div>` : `<div class="nb-e">You're all caught up. New announcements will appear here.</div>`);
}
window.addEventListener("atlas-announce", paintBell);
// the Projects Lab redraws its sidebar: put the card back when that happens
new MutationObserver(() => { if (profUser && !document.querySelector(".uchip")) chip(profUser, profAdmin, profSince); }).observe(document.body, { childList: true, subtree: true });

/* ---------- sign out after 60 minutes of inactivity (any tab's activity counts) ---------- */
let idleUser = null, warnEl = null, lastWrite = 0;
const lastActive = () => +(localStorage.getItem(LKEY) || 0);
function touch() { const now = Date.now(); if (now - lastWrite > 15000) { lastWrite = now; localStorage.setItem(LKEY, String(now)); } if (warnEl) { warnEl.remove(); warnEl = null; } }
["click", "keydown", "scroll", "mousemove", "touchstart", "wheel"].forEach(ev => window.addEventListener(ev, touch, { passive: true, capture: true }));
document.addEventListener("visibilitychange", () => { if (!document.hidden) checkIdle(); });
let idleSignedOut = false;
function checkIdle() {
  if (!idleUser) return; const gap = Date.now() - lastActive();
  if (gap >= IDLE_MS) { idleSignedOut = true; localStorage.removeItem(OKEY); outNow(); return; }
  if (gap >= WARN_MS && !warnEl) {
    warnEl = document.createElement("div"); warnEl.className = "idle-warn";
    warnEl.innerHTML = `<b>Still there?</b><span>You will be signed out in ${Math.max(1, Math.ceil((IDLE_MS - gap) / 60000))} minutes because of inactivity.</span><button>Stay signed in</button>`;
    warnEl.querySelector("button").onclick = () => { lastWrite = 0; touch(); };
    document.body.appendChild(warnEl);
  }
}
setInterval(checkIdle, 20000);

/* ---------- main flow ---------- */
let unsubUser = null, settled = false;
const okUid = localStorage.getItem(OKEY);
window.atlasSignIn = () => login();
if (okUid) { setAcc("full"); open(); } else if (localStorage.getItem(GKEY)) { setAcc("guest"); open(); guestChip(); } else show("loading");
setTimeout(() => { if (!settled && !okUid) show("error", { msg: "This is taking longer than usual. Check your internet connection, then refresh the page." }); }, 15000);
onAuthStateChanged(auth, async user => {
  if (unsubUser) { unsubUser(); unsubUser = null; }
  document.querySelectorAll(".uchip").forEach(c => c.remove()); document.body.classList.remove("has-uchip");
  if (unsubProg) { unsubProg(); unsubProg = null; } clearTimeout(pushT);
  settled = true;
  if (user && lastActive() && Date.now() - lastActive() >= IDLE_MS) { idleSignedOut = true; localStorage.removeItem(OKEY); idleUser = null; await signOut(auth); return; }
  if (!user) { window.__atlasEmail = ""; window.__atlasAdmin = false; document.documentElement.classList.remove("atlas-adm"); window.saveThemeCloud = null; window.__themeUid = ''; progRef = null; idleUser = null; localStorage.removeItem(OKEY); idleSignedOut = false; if (localStorage.getItem(GKEY)) { setAcc("guest"); open(); guestChip(); return; } setAcc("guest"); show("login", {}); return; }
  idleUser = user; lastWrite = 0; touch(); try { localStorage.removeItem(GKEY); } catch (e) {}
  if (localStorage.getItem(OKEY) === user.uid) { open(); }
  const isAdmin = (user.email || "").toLowerCase() === ADMIN && user.emailVerified;
  window.__atlasAdmin = isAdmin; document.documentElement.classList.toggle("atlas-adm", isAdmin);
  window.__atlasEmail = user.email || "";
  const uref = doc(db, "users", user.uid);
  try {
    const s = await getDoc(uref);
    if (!s.exists()) {
      await setDoc(uref, { email: user.email, name: user.displayName || "", photo: user.photoURL || "", status: "pending", requestedAt: serverTimestamp() });
      if (!isAdmin) notifyOwner(user);
    }
    if (isAdmin && (!s.exists() || s.data().status !== "approved")) await updateDoc(uref, { status: "approved", decidedAt: serverTimestamp() });
    else if (s.exists()) updateDoc(uref, { name: user.displayName || "", photo: user.photoURL || "", lastSeen: serverTimestamp() }).catch(() => {});
  } catch (e) { if (localStorage.getItem(OKEY) === user.uid) return; show("error", { user, msg: "Could not reach the database. Check your internet connection and refresh." }); return; }
  let started = false;
  // theme is saved per user, so it follows them on every device
  window.__themeUid = user.uid;
  window.saveThemeCloud = (t, at) => updateDoc(uref, { theme: t, themeAt: at || Date.now() }).catch(() => {});
  const syncTheme = d => {                 // the newest choice wins, so a pick is never undone by an older saved value
    let lt = "", la = 0, lu = "";
    try { lt = localStorage.getItem("genai_theme") || ""; la = +localStorage.getItem("genai_theme_at") || 0; lu = localStorage.getItem("genai_theme_uid") || ""; } catch (e) {}
    const ct = d && d.theme, ca = (d && d.themeAt) || 0, mine = !lu || lu === user.uid;
    if (lt && la && mine && la > ca) { if (lt !== ct) window.saveThemeCloud(lt, la); return; }
    if (ct && window.setTheme) { window.setTheme(ct, true); try { localStorage.setItem("genai_theme_at", ca); localStorage.setItem("genai_theme_uid", user.uid); } catch (e) {} }
  };
  sessRef = uref; hadSess = false;
  unsubUser = onSnapshot(uref, async s => {
    const st = s.exists() ? s.data().status : "pending";
    if (s.exists() && !isAdmin && st !== "blocked" && st !== "rejected") {
      const ss = s.data().sess, other = ss && ss.dev && ss.dev !== DEV;
      // newest sign-in wins: a fresh page or sign-in takes over; a device that was already active is signed out
      if (TOP && other && hadSess) {
        const was = hadSess; hadSess = false; stopBeat(); started = false; progRef = null; localStorage.removeItem(OKEY);
        if (unsubProg) { unsubProg(); unsubProg = null; } document.querySelectorAll(".uchip").forEach(c => c.remove());
        setAcc("guest"); show(was ? "kicked" : "inuse", { user, dev: ss.ua, at: ss.at }); return;
      }
      if (TOP) { if (!ss || other || Date.now() - (ss.at || 0) > BEAT) claimSess(); hadSess = true; startBeat(); }
    }
    syncTheme(s.exists() ? s.data() : null);
    if (st === "approved") {
      localStorage.setItem(OKEY, user.uid); setAcc("full"); open();
      if (!started) { started = true; const ra = s.data() && s.data().requestedAt; chip(user, isAdmin, ra && ra.toDate ? ra.toDate().toLocaleDateString([], { day: "numeric", month: "short", year: "numeric" }) : null); try { await startSync(user.uid); } catch (e) {} }
      if (window.onAuthReady) window.onAuthReady({ user, isAdmin, db });
      listenAnnounce();
    } else { started = false; progRef = null; localStorage.removeItem(OKEY); if (unsubProg) { unsubProg(); unsubProg = null; } if (st === "rejected" || st === "blocked") { setAcc("guest"); show(st === "blocked" ? "blocked" : s.data().revoked ? "revoked" : "rejected", { user }); } else { setAcc("pending"); open(); listenAnnounce(); if (!document.querySelector(".uchip")) chip(user, false, null); } }
  }, () => show("error", { user }));
});
export { auth, db };
