/* extras2.js — bookmarks, personal notes, learning streak, Dashboard and Glossary (saved with progress to the account). */
(function () {
  const KEY = "genai_syllabus137_v1", $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rd = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } };
  const wr = f => { const o = rd(); f(o); o.ts = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} if (window.cloudSave) window.cloudSave(); };
  const PRE = { genai: "t", agentic: "lg", python: "py" }, LBL = { genai: "GenAI", agentic: "Agentic AI", python: "Python" };
  const cur = () => { const m = location.hash.match(/^#(genai|agentic|python)\/t(\d+)$/); return m ? { k: m[1], n: +m[2], id: PRE[m[1]] + m[2] } : null; };
  const topic = (k, n) => window.TRACKS[k] && window.TRACKS[k].topics[n - 1];
  const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const plain = h => { const d = document.createElement("div"); d.innerHTML = h || ""; return d.textContent.replace(/\s+/g, " ").trim(); };

  /* ---------- streak: remember each day a lesson is opened ---------- */
  function markDay() { const t = today(); const o = rd(); if ((o.days || []).includes(t)) return; wr(o2 => { o2.days = [...new Set([...(o2.days || []), t])].sort().slice(-400); }); }
  function streak(days) {
    const set = new Set(days || []); let n = 0; const d = new Date();
    if (!set.has(today())) d.setDate(d.getDate() - 1);           // a streak stays alive until the end of today
    for (;;) { const s = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); if (!set.has(s)) break; n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  /* ---------- bookmark star (next to Listen) + notes box under each lesson ---------- */
  function decorate() {
    const c = cur(), head = $("#topicHead .hero"); if (!c || !head) return;
    if (!head.querySelector(".bm-btn")) {
      const b = document.createElement("button"); b.type = "button"; b.className = "bm-btn";
      const paint = () => { const on = !!(rd().bm || {})[c.id]; b.classList.toggle("on", on); b.title = on ? "Remove bookmark" : "Bookmark this lesson";
        b.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="${on ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/></svg><span>${on ? "Saved" : "Save"}</span>`; };
      b.onclick = () => { wr(o => { o.bm = o.bm || {}; if (o.bm[c.id]) delete o.bm[c.id]; else o.bm[c.id] = Date.now(); }); paint(); };
      paint(); head.appendChild(b);
    }
    let box = $("#myNotes");
    if (!box) { box = document.createElement("div"); box.id = "myNotes"; box.className = "card mynotes"; $("#doneSlot").before(box); }
    if (box.dataset.id !== c.id) {
      box.dataset.id = c.id;
      box.innerHTML = '<div class="ch"><span class="ic"><svg class="icon" viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/></svg></span>My notes <small>saved to your account</small></div><textarea placeholder="Write your own notes for this lesson…"></textarea><div class="mn-st"></div>';
      const ta = box.querySelector("textarea"), st = box.querySelector(".mn-st"); ta.value = (rd().notes || {})[c.id] || "";
      let t = null; ta.oninput = () => { st.textContent = "Saving…"; clearTimeout(t); t = setTimeout(() => { wr(o => { o.notes = o.notes || {}; const v = ta.value.trim(); if (v) o.notes[c.id] = ta.value; else delete o.notes[c.id]; }); st.textContent = "Saved ✓"; }, 500); };
    }
    markDay();
  }
  new MutationObserver(decorate).observe($("#topicHead"), { childList: true });
  setTimeout(decorate, 0);

  /* ---------- panels (Dashboard, Glossary) ---------- */
  const panel = document.createElement("div"); panel.className = "xpanel"; panel.hidden = true; document.body.appendChild(panel);
  const open = html => { panel.innerHTML = `<div class="xp-in"><button class="xp-x" title="Close (Esc)">✕</button>${html}</div>`; panel.hidden = false; panel.querySelector(".xp-x").onclick = close; panel.scrollTop = 0; };
  const close = () => { panel.hidden = true; };
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden) close(); });
  panel.addEventListener("click", e => { const a = e.target.closest("[data-go]"); if (!a) return; e.preventDefault(); close(); location.hash = a.dataset.go; });

  function dashboard() {
    const o = rd(), done = o.done || {}, bm = o.bm || {}, notes = o.notes || {};
    const rows = Object.keys(LBL).map(k => { const T = window.TRACKS[k]; if (!T) return ""; const tot = T.topics.length, d = T.topics.filter((_, i) => done[PRE[k] + (i + 1)]).length;
      let last = 1; try { last = JSON.parse(localStorage.getItem("ai_last_" + k)) || 1; } catch (e) {}
      const lt = T.topics[last - 1];
      return `<div class="db-c"><div class="db-h"><b>${LBL[k]}</b><span>${d} / ${tot}</span></div><div class="db-bar"><i style="width:${(d / tot * 100).toFixed(1)}%"></i></div>
        <a href="#" class="db-go" data-go="${k}/t${last}">Continue: ${esc(lt ? (lt.badge ? lt.badge + " " : "") + lt.title : "start")} →</a></div>`; }).join("");
    const total = Object.keys(LBL).reduce((a, k) => a + (window.TRACKS[k] ? window.TRACKS[k].topics.length : 0), 0), dn = Object.keys(done).length;
    const list = (ids, extra) => ids.map(id => { const m = id.match(/^(lg|py|t)(\d+)$/); if (!m) return ""; const k = { t: "genai", lg: "agentic", py: "python" }[m[1]], t = topic(k, +m[2]); if (!t) return "";
      return `<a href="#" class="db-li" data-go="${k}/t${m[2]}"><i class="gs-${k}">${LBL[k]}</i><span>${esc((t.badge ? t.badge + " " : "") + t.title)}${extra ? `<small>${esc(extra(id).slice(0, 90))}</small>` : ""}</span></a>`; }).join("");
    const bmIds = Object.keys(bm).sort((a, b) => bm[b] - bm[a]), nIds = Object.keys(notes);
    open(`<h2>Your dashboard</h2>
      <div class="db-top"><div><b>${dn}</b><span>of ${total} lessons done</span></div><div><b>${streak(o.days)}🔥</b><span>day streak</span></div><div><b>${(o.days || []).length}</b><span>days learning</span></div><div><b>${bmIds.length}</b><span>bookmarks</span></div></div>
      <div class="db-grid">${rows}</div>
      <h3>Bookmarked lessons</h3>${bmIds.length ? `<div class="db-list">${list(bmIds)}</div>` : '<p class="db-empty">Use the ☆ Save button on any lesson to bookmark it.</p>'}
      <h3>Lessons with your notes</h3>${nIds.length ? `<div class="db-list">${list(nIds, id => notes[id])}</div>` : '<p class="db-empty">Write in "My notes" at the bottom of any lesson.</p>'}`);
  }

  let GL = null;
  function buildGlossary() {
    const m = new Map();
    const add = (term, text, k, n) => { term = plain(term).replace(/:$/, ""); text = plain(text); if (!term || term.length > 60 || !text) return; const key = term.toLowerCase(); if (!m.has(key)) m.set(key, { term, text, k, n }); };
    ["genai", "agentic"].forEach(k => (window.TRACKS[k] ? window.TRACKS[k].topics : []).forEach((t, i) => {
      (t.definition || []).forEach(d => add(d.term, d.text, k, i + 1)); (t.terms || []).forEach(d => add(d.term, d.text, k, i + 1)); }));
    (window.TRACKS.python ? window.TRACKS.python.topics : []).forEach((t, i) => {
      const d = document.createElement("div"); d.innerHTML = t.html;
      d.querySelectorAll(".pa-def li").forEach(li => { const b = li.querySelector("b"); if (!b) return; add(b.textContent, li.textContent.slice(b.textContent.length).replace(/^\s*:\s*/, ""), "python", i + 1); });
    });
    GL = [...m.values()].sort((a, b) => a.term.localeCompare(b.term, "en", { sensitivity: "base" }));
  }
  function glossary() {
    if (!GL) buildGlossary();
    open(`<h2>Glossary <small>${GL.length} terms from all three courses</small></h2><input class="gl-q" type="search" placeholder="Filter terms…"><div class="gl-az"></div><div class="gl-list"></div>`);
    const q = panel.querySelector(".gl-q"), list = panel.querySelector(".gl-list"), az = panel.querySelector(".gl-az");
    const draw = () => { const s = q.value.trim().toLowerCase(); const items = GL.filter(g => !s || g.term.toLowerCase().includes(s) || g.text.toLowerCase().includes(s));
      let L = "", h = "", letters = [];
      items.forEach(g => { const c = /[a-z]/i.test(g.term[0]) ? g.term[0].toUpperCase() : "#"; if (c !== L) { L = c; letters.push(c); h += `<div class="gl-l" id="gl-${c}">${c}</div>`; }
        h += `<a href="#" class="gl-i" data-go="${g.k}/t${g.n}"><b>${esc(g.term)}</b><span>${esc(g.text)}</span><i class="gs-${g.k}">${LBL[g.k]}</i></a>`; });
      list.innerHTML = h || '<p class="db-empty">No matching terms.</p>';
      az.innerHTML = letters.map(c => `<button type="button" data-l="${c}">${c}</button>`).join(""); };
    az.onclick = e => { const b = e.target.closest("button"); if (b) { const el = panel.querySelector("#gl-" + CSS.escape(b.dataset.l)); if (el) el.scrollIntoView({ behavior: "smooth" }); } };
    q.oninput = draw; draw(); q.focus();
  }

  /* buttons in the sidebar, under the progress box */
  const prog = $(".prog");
  if (prog) { const bar = document.createElement("div"); bar.className = "xbtns";
    bar.innerHTML = '<button type="button" data-x="d">📊 Dashboard</button><button type="button" data-x="g">📖 Glossary</button>';
    bar.onclick = e => { const b = e.target.closest("button"); if (!b) return; if (typeof window.closeMenuX === "function") window.closeMenuX(); b.dataset.x === "d" ? dashboard() : glossary(); };
    prog.after(bar); }
})();
