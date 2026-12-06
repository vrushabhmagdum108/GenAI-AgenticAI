/* extras3.js — announcements, lesson feedback, highlight-to-notes, module mind map, browser-AI summaries */
(function () {
  const KEY = "genai_syllabus137_v1", PRE = { genai: "t", agentic: "lg", python: "py" };
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rd = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } };
  const wr = (f, lazy) => { const o = rd(); f(o); o.ts = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} if (lazy) { if (window.cloudSaveLazy) window.cloudSaveLazy(); } else if (window.cloudSave) window.cloudSave(); };
  const cur = () => { const m = location.hash.match(/^#(genai|agentic|python)\/t(\d+)$/); return m ? { k: m[1], n: +m[2], id: PRE[m[1]] + m[2] } : null; };
  const full = () => document.documentElement.dataset.acc === "full";
  const locked = () => document.body.classList.contains("lockv");
  if (!$("#content")) return;

  /* ---------- announcement banner (written by the admin) ---------- */
  function paintAnn() {
    const a = window.__announce; let el = $("#annBar");
    const seen = (() => { try { return localStorage.getItem("atlas_ann_seen"); } catch (e) { return ""; } })();
    if (!a || !a.on || !a.text || String(a.ts) === seen) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement("div"); el.id = "annBar"; $("#content").prepend(el); }
    el.innerHTML = `<span class="an-ic">📢</span><span class="an-t">${esc(a.text)}</span><button type="button" class="an-x" title="Dismiss" aria-label="Dismiss">✕</button>`;
    el.querySelector(".an-x").onclick = () => { try { localStorage.setItem("atlas_ann_seen", String(a.ts)); } catch (e) {} el.remove(); };
  }
  window.addEventListener("atlas-announce", paintAnn);

  /* ---------- browser AI (Chrome / Edge built-in model) ---------- */
  let AI = null; const AIC = {};   /* summaries cached per lesson + mode */
  async function aiCheck() {
    if (AI) return AI;
    AI = { sum: false, lm: false };
    try { if (self.Summarizer && (await Summarizer.availability()) !== "unavailable") AI.sum = true; } catch (e) {}
    try { if (self.LanguageModel && (await LanguageModel.availability()) !== "unavailable") AI.lm = true; } catch (e) {}
    return AI;
  }
  const ONLY = "Use ONLY the text given below. Do not add facts, examples or opinions that are not in it. If something is not in the text, leave it out.";
  const monitor = on => ({ monitor(m) { m.addEventListener("downloadprogress", e => on && on("dl", Math.round((e.loaded || 0) * 100))); } });
  async function drain(stream, on) { let acc = ""; for await (const ch of stream) { acc = ch.startsWith(acc) ? ch : acc + ch; on && on("text", acc); } return acc; }
  /* split long lessons so they always fit the browser model's input limit */
  const chunksOf = (t, n) => { const out = []; let cur = ""; t.split(/\n+/).forEach(p => { if ((cur + "\n" + p).length > n && cur) { out.push(cur); cur = ""; } cur += (cur ? "\n" : "") + p.slice(0, n); }); if (cur) out.push(cur); return out; };
  async function fits(s, t) { try { if (s.measureInputUsage && s.inputQuota) return (await s.measureInputUsage(t)) <= s.inputQuota * 0.9; } catch (e) {} return t.length <= 3500; }
  async function sumText(s, t, on) { return s.summarizeStreaming ? await drain(s.summarizeStreaming(t), on) : await s.summarize(t); }
  async function aiRun(mode, text, on) {
    const a = await aiCheck(); text = text.slice(0, 24000);
    if ((mode === "points" || mode === "line") && a.sum) {
      try {
        const s = await Summarizer.create({ type: mode === "line" ? "tldr" : "key-points", length: mode === "line" ? "short" : "medium", format: "plain-text", sharedContext: "A lesson from an AI course. " + ONLY, ...monitor(on) });
        on && on("think");
        try {
          if (await fits(s, text)) return await sumText(s, text, on);
          /* long page: summarise each part, then summarise the parts together */
          const parts = chunksOf(text, 3000), notes = [];
          const k = await Summarizer.create({ type: "key-points", length: "short", format: "plain-text", sharedContext: "Part of a lesson from an AI course. " + ONLY });
          try { for (let i = 0; i < parts.length; i++) { on && on("part " + (i + 1) + " of " + parts.length); notes.push(await k.summarize(parts[i])); } } finally { k.destroy && k.destroy(); }
          let joined = notes.join("\n"); if (!(await fits(s, joined))) joined = joined.slice(0, 3500);
          return await sumText(s, joined, on);
        } finally { s.destroy && s.destroy(); }
      } catch (e) { if (!a.lm) throw e; /* fall through to the Prompt API */ }
    }
    if (!a.lm) throw new Error("no-ai");
    const task = { points: "Summarise the text as 4-7 short bullet points starting with '• '.", line: "Summarise the text in ONE short sentence.",
      simple: "Explain the text in very simple words for a complete beginner, in 4-6 short sentences.", clear: "Rewrite these personal notes so they are clear and well organised as short bullet points starting with '• '. Keep every point, fix grammar, add nothing new." }[mode];
    const s = await LanguageModel.create({ initialPrompts: [{ role: "system", content: "You help learners. " + ONLY }], ...monitor(on) });
    on && on("think");
    try { let t = text; if (s.measureInputUsage && s.inputQuota) { try { while (t.length > 2000 && (await s.measureInputUsage(task + t)) > s.inputQuota * 0.85) t = t.slice(0, Math.floor(t.length * 0.75)); } catch (e) { t = t.slice(0, 6000); } } else t = t.slice(0, 6000);
      const q = task + "\n\nTEXT:\n" + t; return s.promptStreaming ? await drain(s.promptStreaming(q), on) : await s.prompt(q); } finally { s.destroy && s.destroy(); }
  }
  /* live status while the browser AI works: spinner, phase, seconds, streamed text */
  function runUI(out, label) {
    const t0 = Date.now(); let phase = label, got = false;
    out.className = "ai-out busy"; out.innerHTML = `<span class="ai-spin"></span><span class="ai-ph"></span>`;
    const ph = out.querySelector(".ai-ph");
    const tick = () => { if (got) return; const sec = Math.round((Date.now() - t0) / 1000); ph.textContent = phase + (sec > 1 ? ` · ${sec}s` : "") + (sec > 25 ? " — almost there, the first time takes a little longer" : ""); };
    tick(); const iv = setInterval(tick, 1000);
    return { on(k, v) { if (k === "dl") { phase = `Getting your AI assistant ready … ${v}%`; tick(); }
                       else if (k === "think") { phase = "Writing the summary"; tick(); }
                       else if (/^part /.test(k)) { phase = "Long lesson — reading " + k; tick(); }
                       else if (k === "text" && v) { got = true; out.className = "ai-out typing"; out.textContent = v; } },
             end() { clearInterval(iv); out.classList.remove("typing"); } };
  }
  const lessonText = () => { const c = $("#content").cloneNode(true); c.querySelectorAll("#accBar,#annBar,#lockWall,#myNotes,#fbBox,#aiBox,#doneSlot,#ivSlot,.anim-card,button,.ai-bar,script,style").forEach(e => e.remove()); return c.innerText.replace(/\n{3,}/g, "\n\n").trim(); };

  function aiLesson() {
    const h0 = $("#topicHead .hero"); if (!h0 || h0.querySelector(".ai-btn")) return;
    aiCheck().then(a => {
      const head = $("#topicHead .hero");
      if (!head || head.querySelector(".ai-btn:not(.sum-jump)")) return;
      if (document.querySelector("#ivSlot .iv") && !head.querySelector(".sum-jump")) { /* always offer a jump to the ready-made summary notes */
        const f = document.createElement("button"); f.type = "button"; f.className = "ai-btn sum-jump"; f.innerHTML = "📝 Summary";
        f.title = "Open the summary notes of this lesson";
        f.onclick = () => { if (locked()) return; const t = document.querySelector('#ivSlot [data-v="s"]'); if (t) t.click(); const sl = document.getElementById("ivSlot"); if (sl) { const bar = document.querySelector(".topbar"); const off = (bar ? Math.max(0, bar.getBoundingClientRect().bottom) : 0) + 16;
          let sc = sl.parentElement; while (sc && sc !== document.body && !(sc.scrollHeight > sc.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(sc).overflowY))) sc = sc.parentElement;
          if (sc && sc !== document.body) sc.scrollBy({ top: sl.getBoundingClientRect().top - off, behavior: "smooth" }); else window.scrollBy({ top: sl.getBoundingClientRect().top - off, behavior: "smooth" }); } };
        const anchor = head.querySelector(".bm-btn") || head.lastElementChild; head.insertBefore(f, anchor);
      }
      if (!(a.sum || a.lm)) return;
      const b = document.createElement("button"); b.type = "button"; b.className = "ai-btn"; b.innerHTML = "✨ Summarise";
      b.onclick = () => {
        if (locked()) return;
        let box = $("#aiBox"); if (box) { box.remove(); return; }
        box = document.createElement("div"); box.id = "aiBox"; box.className = "card ai-box"; const lid = (cur() || {}).id || ""; box.dataset.id = lid;
        const modes = [["points", "Summary"], ["line", "One line"]].concat(a.lm ? [["simple", "Explain like I'm new"]] : []);
        box.innerHTML = `<div class="ai-h"><b>✨ Lesson summary</b><small>made by your browser's built-in AI, only from this page</small><button type="button" class="ai-x" aria-label="Close">✕</button></div>
          <div class="ai-tabs">${modes.map(([k, t]) => `<button type="button" data-m="${k}">${t}</button>`).join("")}</div><div class="ai-out"></div>
          <div class="ai-acts" hidden><button type="button" class="ai-copy">Copy</button>${full() ? '<button type="button" class="ai-note">Add to My notes</button>' : ""}</div>`;
        $("#topicHead").after(box);
        const out = box.querySelector(".ai-out"), acts = box.querySelector(".ai-acts");
        let busy = false;
        const go = async m => { if (busy) return; busy = true; const tabs = box.querySelectorAll(".ai-tabs button");
          tabs.forEach(x => { x.classList.toggle("on", x.dataset.m === m); x.disabled = true; }); acts.hidden = true;
          const key = lid + "|" + m;
          if (AIC[key]) { out.className = "ai-out"; out.textContent = AIC[key]; acts.hidden = false; busy = false; tabs.forEach(x => x.disabled = false); return; }
          const ui = runUI(out, "Reading this lesson");
          try { const r = (await aiRun(m, lessonText(), ui.on)).trim(); ui.end(); if (!box.isConnected) { busy = false; return; } AIC[key] = r; out.className = "ai-out"; out.textContent = r; acts.hidden = false; }
          catch (e) { ui.end(); out.className = "ai-out err"; out.textContent = /quota|too ?large|exceed/i.test((e && (e.name + " " + e.message)) || "") ? "This page is too long for the browser AI in one go. Please try again — or open 📝 Summary notes at the end of the lesson." : "Your AI assistant is still getting ready (it may be downloading). Please try again in a minute. You can also read the 📝 Summary notes at the end of the lesson."; console.warn("AI summary failed:", e); }
          busy = false; tabs.forEach(x => x.disabled = false); };
        box.querySelectorAll(".ai-tabs button").forEach(x => x.onclick = () => go(x.dataset.m));
        box.querySelector(".ai-x").onclick = () => box.remove();
        box.querySelector(".ai-copy").onclick = e => { navigator.clipboard && navigator.clipboard.writeText(out.textContent); e.target.textContent = "Copied ✓"; };
        const an = box.querySelector(".ai-note"); if (an) an.onclick = e => { addNote(out.textContent); e.target.textContent = "Added ✓"; };
        go("points");
      };
      const anchor = head.querySelector(".bm-btn") || head.lastElementChild; head.insertBefore(b, anchor);
    });
  }

  /* ---------- notes helpers ---------- */
  function addNote(txt) {
    const c = cur(); if (!c || !txt) return;
    wr(o => { o.notes = o.notes || {}; o.notes[c.id] = ((o.notes[c.id] || "").trim() + "\n" + txt.trim()).trim(); });
    const ta = $("#myNotes textarea"); if (ta) ta.value = (rd().notes || {})[c.id] || "";
    paintSaved();
  }
  /* saved notes shown neatly under the notes box */
  function paintSaved() {
    const c = cur(), box = $("#myNotes"); if (!c || !box) return;
    let v = box.querySelector(".mn-saved");
    if (!v) { v = document.createElement("div"); v.className = "mn-saved"; const st = box.querySelector(".mn-st"); (st || box.lastChild).after(v); }
    const txt = ((rd().notes || {})[c.id] || "").trim();
    if (!txt) { v.hidden = true; v.innerHTML = ""; return; }
    const lines = txt.split(/\n+/).map(x => x.trim()).filter(Boolean);
    v.hidden = false;
    v.innerHTML = `<div class="ms-h"><b>📌 Your saved notes</b><small>${lines.length} ${lines.length === 1 ? "point" : "points"} · saved to your account</small><button type="button" class="ms-copy">Copy</button><button type="button" class="ms-edit">Edit</button></div>
      <ul>${lines.map(l => `<li>${esc(l.replace(/^[•\-*]\s*/, ""))}</li>`).join("")}</ul>`;
    v.querySelector(".ms-copy").onclick = e => { navigator.clipboard && navigator.clipboard.writeText(txt); e.target.textContent = "Copied ✓"; };
    v.querySelector(".ms-edit").onclick = () => { const ta = box.querySelector("textarea"); if (ta) { ta.focus(); ta.scrollIntoView({ block: "center", behavior: "smooth" }); } };
  }
  let psT = null;
  document.addEventListener("input", e => { if (e.target.matches && e.target.matches("#myNotes textarea")) { clearTimeout(psT); psT = setTimeout(paintSaved, 700); } });
  function aiNotes() {
    const box = $("#myNotes"); if (!box || box.querySelector(".ai-bar")) return;
    aiCheck().then(a => {
      if (!(a.sum || a.lm) || box.querySelector(".ai-bar")) return;
      const bar = document.createElement("div"); bar.className = "ai-bar";
      bar.innerHTML = `<button type="button" data-m="points">✨ Summarise my notes</button>${a.lm ? '<button type="button" data-m="clear">✨ Make it clearer</button>' : ""}<div class="ai-prev" hidden><div class="ai-out"></div><div class="ai-acts"><button type="button" class="ok">Use this</button><button type="button" class="add">Add below</button><button type="button" class="no">Cancel</button></div></div>`;
      box.appendChild(bar);
      const prev = bar.querySelector(".ai-prev"), out = prev.querySelector(".ai-out");
      bar.querySelectorAll("[data-m]").forEach(b => b.onclick = async () => {
        const ta = box.querySelector("textarea"), t = ta ? ta.value.trim() : "";
        prev.hidden = false; prev.querySelector(".ai-acts").hidden = true;
        if (t.length < 20) { out.className = "ai-out err"; out.textContent = "Write a few lines of notes first."; return; }
        const btns = bar.querySelectorAll("[data-m]"); btns.forEach(x => x.disabled = true);
        const ui = runUI(out, "Reading your notes");
        try { const r = await aiRun(b.dataset.m, t, ui.on); ui.end(); out.textContent = r.trim(); out.className = "ai-out"; prev.querySelector(".ai-acts").hidden = false; }
        catch (e) { ui.end(); out.className = "ai-out err"; out.textContent = "Your browser's AI could not finish. Try again in a minute."; }
        btns.forEach(x => x.disabled = false);
      });
      const set = v => { const ta = box.querySelector("textarea"); ta.value = v; ta.dispatchEvent(new Event("input")); prev.hidden = true; };
      prev.querySelector(".ok").onclick = () => set(out.textContent);
      prev.querySelector(".add").onclick = () => { const ta = box.querySelector("textarea"); set((ta.value.trim() + "\n\n" + out.textContent).trim()); };
      prev.querySelector(".no").onclick = () => { prev.hidden = true; };
    });
  }

  /* ---------- feedback per lesson ---------- */
  function feedback() {
    const c = cur(), notes = $("#myNotes"); if (!c || !notes) return;
    let box = $("#fbBox");
    if (!box) { box = document.createElement("div"); box.id = "fbBox"; box.className = "fb-box"; notes.after(box); }
    if (box.dataset.id === c.id) return; box.dataset.id = c.id;
    const f = (rd().fb || {})[c.id] || {};
    box.innerHTML = `<span class="fb-q">Was this lesson helpful?</span><button type="button" data-v="1" class="${f.v === 1 ? "on" : ""}">👍 Yes</button><button type="button" data-v="-1" class="${f.v === -1 ? "on" : ""}">👎 No</button><button type="button" class="fb-rep">⚑ Report a mistake</button>
      <div class="fb-form" hidden><textarea rows="3" maxlength="600" placeholder="What is wrong or unclear? (e.g. a typo, a wrong output, a confusing line)"></textarea><div><button type="button" class="fb-send">Send to admin</button><span class="fb-st"></span></div></div>`;
    const save = (v, m) => wr(o => { o.fb = o.fb || {}; const x = o.fb[c.id] || {}; if (v !== undefined) x.v = v; if (m !== undefined) x.m = m; x.ts = Date.now(); o.fb[c.id] = x; });
    box.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { const v = +b.dataset.v, now = ((rd().fb || {})[c.id] || {}).v === v ? 0 : v; save(now); box.querySelectorAll("[data-v]").forEach(x => x.classList.toggle("on", +x.dataset.v === now)); if (now === -1) box.querySelector(".fb-form").hidden = false; });
    const form = box.querySelector(".fb-form"), ta = form.querySelector("textarea"); ta.value = f.m || "";
    box.querySelector(".fb-rep").onclick = () => { form.hidden = !form.hidden; if (!form.hidden) ta.focus(); };
    form.querySelector(".fb-send").onclick = () => { const m = ta.value.trim(); if (!m) { form.querySelector(".fb-st").textContent = "Write a short note first."; return; } save(undefined, m); form.querySelector(".fb-st").textContent = "Sent ✓ Thank you!"; };
  }

  /* ---------- remember the last lesson per course (admin "where people stop") ---------- */
  function last() { const c = cur(); if (!c || !full()) return; const o = rd(); if ((o.last || {})[c.k] === c.n) return; wr(x => { x.last = x.last || {}; x.last[c.k] = c.n; }, true); }

  function decorate() { if (!cur()) return; const ab = $("#aiBox"); if (ab && ab.dataset.id !== cur().id) ab.remove(); feedback(); aiNotes(); paintSaved(); aiLesson(); last(); paintAnn(); }
  new MutationObserver(() => setTimeout(decorate, 0)).observe($("#topicHead"), { childList: true });
  setTimeout(decorate, 50);

  /* ---------- highlight text -> My notes ---------- */
  const hl = document.createElement("button"); hl.type = "button"; hl.className = "hl-add"; hl.textContent = "+ Add to My notes"; hl.hidden = true; document.body.appendChild(hl);
  let picked = "";
  document.addEventListener("mouseup", e => setTimeout(() => {
    if (e.target === hl) return;
    const s = window.getSelection(), t = s ? s.toString().trim() : "";
    const inside = s && s.rangeCount && $("#content").contains(s.anchorNode) && !(e.target.closest && e.target.closest("textarea,input,#myNotes,.cm-editor,pre"));
    if (!full() || locked() || !inside || t.length < 3 || t.length > 800) { hl.hidden = true; return; }
    const r = s.getRangeAt(0).getBoundingClientRect(); picked = t;
    hl.style.left = Math.max(8, Math.min(innerWidth - 170, r.left + r.width / 2 - 75)) + "px"; hl.style.top = Math.max(8, r.top - 42) + "px"; hl.hidden = false;
  }, 0));
  document.addEventListener("scroll", () => { hl.hidden = true; }, true);
  hl.onclick = () => { addNote("• " + picked.replace(/\s+/g, " ")); hl.textContent = "Added ✓"; setTimeout(() => { hl.hidden = true; hl.textContent = "+ Add to My notes"; }, 900); window.getSelection().removeAllRanges(); };

  /* ---------- module mind map ---------- */
  window.openMap = mi => {
    const S = window.atlasState && window.atlasState(); if (!S) return;
    const m = S.MODULES[mi]; if (!m) return;
    let p = $("#mapPanel"); if (!p) { p = document.createElement("div"); p.id = "mapPanel"; p.className = "xpanel"; document.body.appendChild(p); }
    const next = S.MODULES[mi + 1];
    const box = n => { const t = S.TOPICS[n - 1], st = S.isLocked(n) ? "lock" : S.isDone(n) ? "done" : n === S.current ? "cur" : "todo";
      const lab = { lock: "🔒 Locked", done: "✓ Done", cur: "● You are here", todo: "Not started" }[st];
      return `<button type="button" class="mm-n ${st}" data-n="${n}"><span class="mm-b">${esc(t.badge || String(window.__pos ? window.__pos(n) : n).padStart(2, "0"))}</span><b>${esc(t.title)}</b><small>${lab}</small></button>`; };
    const done = m.topics.filter(n => S.isDone(n)).length;
    p.innerHTML = `<div class="xp-in"><button class="xp-x" title="Close (Esc)">✕</button>
      <div class="mm-head"><span class="mm-tag">${esc(m.tag || "M" + (mi + 1))}</span><div><h2>${esc(m.name)}</h2><p>${m.topics.length} lessons · ${done} done · follow the arrows from start to finish</p></div></div>
      <div class="mm-flow">${m.topics.map((n, i) => (i ? '<i class="mm-ar">→</i>' : "") + box(n)).join("")}${next ? `<i class="mm-ar">→</i><button type="button" class="mm-n nextm" data-mi="${mi + 1}"><span class="mm-b">${esc(next.tag || "M" + (mi + 2))}</span><b>Next: ${esc(next.name)}</b><small>Open its map</small></button>` : ""}</div>
      <div class="mm-leg"><span class="done">✓ Done</span><span class="cur">● Current</span><span class="todo">Not started</span><span class="lock">🔒 Locked</span></div></div>`;
    p.hidden = false; p.scrollTop = 0; document.body.style.overflow = "hidden";
    const close = () => { p.hidden = true; document.body.style.overflow = ""; };
    p.querySelector(".xp-x").onclick = close;
    p.onclick = e => { if (e.target === p) close(); const b = e.target.closest(".mm-n"); if (!b) return;
      if (b.dataset.mi) return window.openMap(+b.dataset.mi);
      close(); S.go(+b.dataset.n); window.scrollTo({ top: 0 }); if (window.closeMenuX) window.closeMenuX(); };
    document.addEventListener("keydown", function k(e) { if (e.key === "Escape") { close(); document.removeEventListener("keydown", k); } });
  };
})();
