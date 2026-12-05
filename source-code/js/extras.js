/* extras.js — Listen (read aloud) button on every lesson and a search box across all three courses. */
(function () {
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const plain = h => { const d = document.createElement("div"); d.innerHTML = h; d.querySelectorAll(".code-card,pre,script,style,.rn-note,.pr-in").forEach(e => e.remove()); return d.textContent.replace(/\s+/g, " ").trim(); };

  /* ---------- Listen ---------- */
  const synth = window.speechSynthesis;
  function lessonText() {
    const parts = [];
    const h = $("#topicHead h1"); if (h) parts.push(h.textContent + ".");
    const box = document.body.classList.contains("notes") ? $("#pyNotes") : $("#cards");
    if (box) parts.push(plain(box.innerHTML));
    if (!document.body.classList.contains("notes")) { const ex = $("#example"); if (ex) parts.push(plain(ex.innerHTML)); const tk = $("#takeaway"); if (tk) parts.push("Key takeaway. " + tk.textContent); }
    return parts.join(" ").replace(/\s*([→↓↳])\s*/g, ", then ");
  }
  function stop() { if (synth) synth.cancel(); document.querySelectorAll(".listen-btn").forEach(b => { b.classList.remove("on"); b.querySelector("span").textContent = "Listen"; }); }
  function addListen() {
    const head = $("#topicHead .hero"); if (!head || !synth || head.querySelector(".listen-btn")) return;
    const b = document.createElement("button"); b.className = "listen-btn"; b.type = "button"; b.title = "Read this lesson aloud";
    b.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg><span>Listen</span>';
    b.onclick = () => {
      if (synth.speaking) { stop(); return; }
      const text = lessonText(), chunks = text.match(/[^.!?]+[.!?]*\s*/g) || [text];
      const voice = synth.getVoices().find(v => /en-IN/i.test(v.lang)) || synth.getVoices().find(v => /^en/i.test(v.lang));
      chunks.forEach((c, i) => { const u = new SpeechSynthesisUtterance(c); if (voice) u.voice = voice; u.rate = 1; if (i === chunks.length - 1) u.onend = stop; synth.speak(u); });
      b.classList.add("on"); b.querySelector("span").textContent = "Stop";
    };
    head.appendChild(b);
  }
  new MutationObserver(() => { stop(); addListen(); }).observe($("#topicHead"), { childList: true });
  addListen();

  /* ---------- Search ---------- */
  const nav = $("#nav"); if (!nav) return;
  const wrap = document.createElement("div"); wrap.className = "gsearch";
  wrap.innerHTML = '<input type="search" placeholder="Search all lessons…" aria-label="Search all lessons"><div class="gs-res" hidden></div>';
  nav.parentNode.insertBefore(wrap, nav);
  const inp = wrap.querySelector("input"), res = wrap.querySelector(".gs-res");
  let IDX = null;
  const LBL = { genai: "GenAI", agentic: "Agentic AI", python: "Python" };
  function build() {
    IDX = [];
    Object.entries(window.TRACKS || {}).forEach(([k, T]) => T.topics.forEach((t, i) => {
      const terms = (t.definition || []).map(d => d.term).join(" ") + " " + (t.terms || []).map(d => d.term).join(" ");
      const body = t.html ? plain(t.html) : [t.explain, (t.definition || []).map(d => d.text)].flat(2).join(" ");
      const code = t.code || (t.codes || []).map(c => c.code).join("\n");
      IDX.push({ k, n: i + 1, title: t.title, badge: t.badge || String(i + 1), terms: plain(terms).toLowerCase(), body: plain(String(body)).toLowerCase(), code: (code || "").toLowerCase() });
    }));
  }
  function search(q) {
    if (!IDX) build();
    q = q.trim().toLowerCase(); if (q.length < 2) return [];
    const out = [];
    IDX.forEach(e => {
      const s = (e.title.toLowerCase().includes(q) ? 100 : 0) + (e.terms.includes(q) ? 40 : 0) + (e.body.includes(q) ? 10 : 0) + (e.code.includes(q) ? 5 : 0);
      if (s) out.push([s, e]);
    });
    return out.sort((a, b) => b[0] - a[0]).slice(0, 40).map(x => x[1]);
  }
  let t = null;
  inp.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => {
    const r = search(inp.value);
    res.hidden = !inp.value.trim();
    res.innerHTML = r.length ? r.map(e => `<button type="button" data-k="${e.k}" data-n="${e.n}"><i class="gs-${e.k}">${LBL[e.k]}</i><span>${esc(e.title)}</span><b>${esc(e.badge)}</b></button>`).join("")
      : '<div class="gs-none">No lessons found</div>';
  }, 120); });
  res.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
    location.hash = b.dataset.k + "/t" + b.dataset.n; res.hidden = true; inp.value = ""; });
  inp.addEventListener("keydown", e => { if (e.key === "Escape") { inp.value = ""; res.hidden = true; } if (e.key === "Enter") { const f = res.querySelector("button"); if (f) f.click(); } });
  document.addEventListener("click", e => { if (!wrap.contains(e.target)) res.hidden = true; });
})();
