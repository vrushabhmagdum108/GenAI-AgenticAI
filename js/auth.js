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
const OKEY = "genai_atlas_ok";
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
      b: `<button class="g-btn" id="gIn">${gIcon}<span>Sign in with Google</span></button>${extra.err ? `<p class="g-err">${esc(extra.err)}</p>` : ""}<div class="g-trust"><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>Secure Google sign-in</span><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M20 6 9 17l-5-5"/></svg>Owner approval</span><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>Progress synced</span></div>` },
    pending: { ic: "wait", t: "Awaiting approval", p: "Your request has been sent to the owner. This page opens automatically as soon as you are approved, so you can keep it open or come back later.", b: who + out },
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
  const bo = document.getElementById("gOut"); if (bo) bo.onclick = () => signOut(auth);
}
function open() {
  document.documentElement.classList.remove("gated");
  if (gate) { gate.hidden = true; gate.innerHTML = ""; }
  stopBg(); cancelAnimationFrame(orbRaf);
}

/* ---------- landing layout: animated agent network + hero + card ---------- */
function buildShell() {
  if (gate.querySelector(".g-card")) return;
  const steps = ["Tokens", "Embeddings", "Attention", "LLMs", "RAG", "Tools", "Agents"];
  gate.innerHTML = `<div class="g-aurora" aria-hidden="true"><b></b><b></b><b></b></div><canvas class="g-bg" aria-hidden="true"></canvas>
  <div class="g-wrap">
    <section class="g-hero">
      <div class="g-brand"><div class="g-logo sm">${logo}</div><span>${SITE}</span></div>
      <h2>From tokens to <em>autonomous agents</em>.</h2>
      <p class="g-lead">A visual, hands-on path through Generative AI and Agentic AI: NLP foundations, transformers and LLMs, RAG, fine-tuning, LangGraph agents and real projects.</p>
      <div class="g-flow" aria-label="Learning path">${steps.map((s, i) => `<span style="--i:${i}">${s}</span>`).join('<i aria-hidden="true"></i>')}</div>
      <div class="g-stats"><div><b>164</b><span>topics</span></div><div><b>12</b><span>modules</span></div><div><b>4</b><span>live projects</span></div><div><b>Python</b><span>real code</span></div></div>
    </section>
    <div class="g-side">
      <div class="g-orbit" aria-hidden="true"><svg class="g-osvg" width="1" height="1"><defs><linearGradient id="gLn" x1="0" x2="1"><stop offset="0" stop-color="#5b8cff" stop-opacity=".0"/><stop offset="1" stop-color="#9b6bff" stop-opacity=".55"/></linearGradient></defs><ellipse class="g-ell" cx="0" cy="0" rx="300" ry="260"/><line x1="0" y1="0" x2="0" y2="0"/><line x1="0" y1="0" x2="0" y2="0"/><line x1="0" y1="0" x2="0" y2="0"/><line x1="0" y1="0" x2="0" y2="0"/><line x1="0" y1="0" x2="0" y2="0"/><line x1="0" y1="0" x2="0" y2="0"/><line x1="0" y1="0" x2="0" y2="0"/><line x1="0" y1="0" x2="0" y2="0"/></svg><span class="g-chip"><i class="c2"></i>LLM</span><span class="g-chip"><i class="c1"></i>Planner</span><span class="g-chip"><i class="c3"></i>Tools</span><span class="g-chip"><i class="c2"></i>Memory</span><span class="g-chip"><i class="c1"></i>RAG</span><span class="g-chip"><i class="c3"></i>Vector DB</span><span class="g-chip"><i class="c2"></i>MCP</span><span class="g-chip"><i class="c1"></i>Critic</span></div>
      <div class="g-card" role="dialog" aria-live="polite"></div>
    </div>
  </div>
  <div class="g-foot">${SITE} · Generative AI &amp; Agentic AI</div>`;
  startBg(gate.querySelector(".g-bg"));
  startOrbit();
}
let orbRaf = 0;
function startOrbit() {
  cancelAnimationFrame(orbRaf);
  const o = gate.querySelector(".g-orbit"); if (!o) return;
  const chips = [...o.querySelectorAll(".g-chip")], lines = [...o.querySelectorAll("line")], ell = o.querySelector(".g-ell");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let rx = 0, ry = 0, base = 0, last = 0;
  function fit() {
    const side = gate.querySelector(".g-side"), card = gate.querySelector(".g-card"); if (!side || !card) return;
    const s = side.getBoundingClientRect(), c = card.getBoundingClientRect();
    const hero = gate.querySelector(".g-hero > h2"), hr = hero ? Math.max(...[...gate.querySelectorAll(".g-hero > *")].map(e => e.getBoundingClientRect().right)) : 0;
    const cx = s.left + s.width / 2, room = Math.min(innerWidth - cx - 70, cx - hr - 70);
    // chips (about 110x32) must never touch the card: pick the smallest ry that clears its corners
    const Xt = c.width / 2 + 58, Yt = c.height / 2 + 20;
    rx = Math.min(c.width / 2 + 200, room);
    const ryNeed = rx > Xt + 10 ? Yt / Math.sqrt(1 - (Xt / rx) ** 2) + 8 : 1e9;
    ry = Math.max(ryNeed, c.height / 2 + 90);
    const ok = innerWidth >= 1200 && c.height > 200 && ry <= innerHeight / 2 - 22;
    o.style.display = ok ? "" : "none"; ell.setAttribute("rx", rx); ell.setAttribute("ry", ry);
  }
  function tick(ts) {
    const dt = Math.min(50, ts - (last || ts)); last = ts; base += dt * 0.00007;
    chips.forEach((ch, k) => { const t = base + k * Math.PI * 2 / chips.length, x = rx * Math.cos(t), y = ry * Math.sin(t);
      ch.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; lines[k].setAttribute("x2", x); lines[k].setAttribute("y2", y); });
    if (!still && gate.isConnected && !gate.hidden) orbRaf = requestAnimationFrame(tick);
  }
  fit(); addEventListener("resize", fit); const card = gate.querySelector(".g-card"); if (card && window.ResizeObserver) new ResizeObserver(fit).observe(card); orbRaf = requestAnimationFrame(tick);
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
    if (W > 920) for (const l of labels) { l.y -= l.v * dt * .06; if (l.y < -20) { l.y = H + 20; l.x = Math.random() * W; } ctx.fillStyle = `rgba(160,175,230,${l.a})`; ctx.fillText(l.w, l.x, l.y); }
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
function writeLocal(done, ts) {
  const o = readLocal(); o.done = done || {}; o.ts = ts || Date.now();
  try { localStorage.setItem(PKEY, JSON.stringify(o)); } catch (e) {}
  window.dispatchEvent(new CustomEvent("progress-remote"));
}
function pushNow() {
  if (!progRef) return; const o = readLocal(); const key = JSON.stringify(o.done || {});
  if (key === lastPushed) return; lastPushed = key;
  setDoc(progRef, { done: o.done || {}, ts: o.ts || Date.now(), updatedAt: serverTimestamp(), count: Object.keys(o.done || {}).length }).catch(() => { lastPushed = ""; });
}
window.cloudSave = () => { clearTimeout(pushT); pushT = setTimeout(pushNow, 400); };
async function startSync(uid) {
  progRef = doc(db, "progress", uid);
  const sameUser = localStorage.getItem(UKEY) === uid;
  const snap = await getDoc(progRef);
  const remote = snap.exists() ? snap.data() : null, local = readLocal();
  if (remote && (!sameUser || (remote.ts || 0) >= (local.ts || 0))) { lastPushed = JSON.stringify(remote.done || {}); writeLocal(remote.done, remote.ts); }
  else if (!sameUser) { writeLocal({}, Date.now()); pushNow(); }
  else pushNow();
  localStorage.setItem(UKEY, uid);
  if (unsubProg) unsubProg();
  const myRef = progRef;
  unsubProg = onSnapshot(myRef, s => {
    if (progRef !== myRef) return;
    if (!s.exists() || s.metadata.hasPendingWrites) return;
    const d = s.data(), key = JSON.stringify(d.done || {});
    if (key !== JSON.stringify(readLocal().done || {})) { lastPushed = key; writeLocal(d.done, d.ts); }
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
  c.innerHTML = `<button class="u-row" aria-expanded="false" aria-label="Open profile">${av}<div class="ut"><b>${esc(u.displayName || "Signed in")}</b><span class="role ${isAdmin ? "adm" : ""}">${isAdmin ? "Admin" : "User"}</span></div><svg class="u-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg></button>
  <div class="u-pop" hidden><div class="u-head">${av}<div><b>${esc(u.displayName || "")}</b><span>${esc(u.email)}</span></div></div>
   <dl><dt>Role</dt><dd><span class="role ${isAdmin ? "adm" : ""}">${isAdmin ? "Admin (owner)" : "User"}</span></dd>
   <dt>Access</dt><dd class="u-ok">Approved</dd><dt>Member since</dt><dd>${since ? esc(since) : "—"}</dd>
   <dt>Topics completed</dt><dd><b class="u-done">${doneCount()}</b> / 164</dd><dt>Auto sign-out</dt><dd>After 60 min of inactivity</dd></dl>
   <div class="u-acts">${isAdmin ? `<a class="ub" href="${ROOT}pages/admin.html">Admin page</a>` : ""}<a class="ub" href="${ROOT}pages/syllabus.html">My progress</a><button class="ub out" id="uOut">Sign out</button></div></div>`;
  host.appendChild(c);
  const row = c.querySelector(".u-row"), pop = c.querySelector(".u-pop");
  row.onclick = e => { e.stopPropagation(); const o = pop.hidden; pop.hidden = !o; row.setAttribute("aria-expanded", o); if (o) c.querySelector(".u-done").textContent = doneCount(); };
  document.addEventListener("click", e => { if (!c.contains(e.target)) { pop.hidden = true; row.setAttribute("aria-expanded", false); } });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { pop.hidden = true; row.setAttribute("aria-expanded", false); } });
  c.querySelector("#uOut").onclick = () => signOut(auth);
}
window.addEventListener("progress-remote", () => { const d = document.querySelector(".uchip .u-done"); if (d) d.textContent = doneCount(); });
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
  if (gap >= IDLE_MS) { idleSignedOut = true; localStorage.removeItem(OKEY); signOut(auth); return; }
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
if (okUid) open(); else show("loading");
setTimeout(() => { if (!settled && !okUid) show("error", { msg: "This is taking longer than usual. Check your internet connection, then refresh the page." }); }, 15000);
onAuthStateChanged(auth, async user => {
  if (unsubUser) { unsubUser(); unsubUser = null; }
  document.querySelectorAll(".uchip").forEach(c => c.remove()); document.body.classList.remove("has-uchip");
  if (unsubProg) { unsubProg(); unsubProg = null; } clearTimeout(pushT);
  settled = true;
  if (user && lastActive() && Date.now() - lastActive() >= IDLE_MS) { idleSignedOut = true; localStorage.removeItem(OKEY); idleUser = null; await signOut(auth); return; }
  if (!user) { progRef = null; idleUser = null; localStorage.removeItem(OKEY); show("login", idleSignedOut ? { err: "You were signed out after 60 minutes of inactivity. Please sign in again." } : {}); idleSignedOut = false; return; }
  idleUser = user; lastWrite = 0; touch();
  if (localStorage.getItem(OKEY) === user.uid) { open(); }
  const isAdmin = (user.email || "").toLowerCase() === ADMIN && user.emailVerified;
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
  unsubUser = onSnapshot(uref, async s => {
    const st = s.exists() ? s.data().status : "pending";
    if (st === "approved") {
      localStorage.setItem(OKEY, user.uid); open();
      if (!started) { started = true; const ra = s.data() && s.data().requestedAt; chip(user, isAdmin, ra && ra.toDate ? ra.toDate().toLocaleDateString([], { day: "numeric", month: "short", year: "numeric" }) : null); try { await startSync(user.uid); } catch (e) {} }
      if (window.onAuthReady) window.onAuthReady({ user, isAdmin, db });
    } else { started = false; progRef = null; localStorage.removeItem(OKEY); if (unsubProg) { unsubProg(); unsubProg = null; } show(st === "rejected" ? (s.data().revoked ? "revoked" : "rejected") : "pending", { user }); }
  }, () => show("error", { user }));
});
export { auth, db };
