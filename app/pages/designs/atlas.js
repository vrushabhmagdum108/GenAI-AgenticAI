/* GenAI Atlas — shared components for the design gallery (vanilla JS, no build step).
   Usage: <div data-c="NAME"></div>  →  filled by the matching component below. */
(function () {
  const G = '<svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
  const LOGO = '<svg viewBox="0 0 32 32" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><circle cx="9" cy="10" r="2.8"/><circle cx="23" cy="10" r="2.8"/><circle cx="16" cy="22.5" r="2.8"/><path d="M11.5 11.6 14.6 20M20.5 11.6 17.4 20M11.8 10h8.4"/></svg>';
  const I = { // simple line icons
    book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>', layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    rocket:'<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2"/><path d="M9 15l-3-3c2-6 8-9 14-9 0 6-3 12-9 14z"/><circle cx="15" cy="9" r="1.6"/>',
    code:'<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>', bank:'<path d="M3 10 12 4l9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
    lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', check:'<path d="M20 6 9 17l-5-5"/>', sync:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    graph:'<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8 7.5 11 16M16 7.5 13 16M8.5 6h7"/>',
    db:'<ellipse cx="12" cy="5.5" rx="7" ry="2.8"/><path d="M5 5.5v13c0 1.5 3 2.8 7 2.8s7-1.3 7-2.8v-13M5 12c0 1.5 3 2.8 7 2.8s7-1.3 7-2.8"/>',
    tool:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-2.4z"/>', cloud:'<path d="M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1 0 8z"/>',
    users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.2c2.8.2 5 2.6 5 5.8"/>',
    tune:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>', chat:'<path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.1-4.6A8 8 0 1 1 21 12z"/>',
    sparkle:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>'
  };
  const ic = (n, c, s) => `<svg viewBox="0 0 24 24" fill="none" stroke="${c || "currentColor"}" stroke-width="${s || 1.9}" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;
  window.AtlasIcon = ic;
  const C = {};
  C.brand = () => `<div class="logo">${LOGO}</div><span>GenAI Atlas</span>`;
  C.logo = () => LOGO;
  C.nexttoken = el => {
    el.classList.add("gl", "nt");
    el.innerHTML = `<div class="nt-top"><span class="pill">Next token</span><span>Agents can plan, use tools and <span class="nt-w">remember</span><span class="cur"></span></span></div>
      <div class="nt-c">${[["remember", .71, "#10B981"], ["reason", .18, "#2563EB"], ["code", .11, "#7C3AED"]].map((c, i) => `<div class="cand ${i ? "" : "on"}"><div class="row"><span>${c[0]}</span><span>${c[1].toFixed(2)}</span></div><div class="bar"><i data-w="${c[1] * 100}" style="background:${c[2]}"></i></div></div>`).join("")}</div>`;
    const go = () => el.querySelectorAll(".bar i").forEach(b => { b.style.width = "0"; requestAnimationFrame(() => setTimeout(() => b.style.width = b.dataset.w + "%", 60)); });
    go(); setInterval(go, 7000);
  };
  const LOG = [["user", "#2563EB", "Which policy covers flood damage?"], ["planner", "#7C3AED", "plan: retrieve → check → answer"], ["rag", "#0D9488", "4 chunks from vector DB · score 0.91"],
    ["tool", "#D97706", "tool_call(policy) → HOME-PLUS"], ["llm", "#4F46E5", "drafting a grounded answer…"], ["critic", "#DB2777", "cited ✓ · no hallucination ✓"], ["done", "#059669", "answer ready in 1.8s"]];
  C.workflow = el => {
    el.classList.add("gl", "aw");
    const N = { user: [28, 70, "#2563EB", "User"], planner: [86, 70, "#7C3AED", "Planner"], rag: [148, 26, "#0D9488", "RAG"], tool: [148, 114, "#D97706", "Tool"], llm: [210, 70, "#4F46E5", "LLM"], critic: [268, 70, "#DB2777", "Critic"] };
    const E = [["user", "planner"], ["planner", "rag"], ["planner", "tool"], ["rag", "llm"], ["tool", "llm"], ["llm", "critic"]];
    el.innerHTML = `<div class="aw-h"><span class="dots"><i></i><i></i><i></i></span>agent_run.py<span class="run">running</span></div>
      <div class="aw-b"><svg viewBox="0 0 296 144" role="img" aria-label="Agent workflow: User, Planner, RAG and Tool, LLM, Critic">
      ${E.map(([a, b]) => `<path class="ed" data-e="${a}-${b}" d="M${N[a][0]} ${N[a][1]} L${N[b][0]} ${N[b][1]}"/>`).join("")}
      ${Object.entries(N).map(([k, [x, y, c, l]]) => `<g class="nd" data-n="${k}" style="color:${c}"><circle cx="${x}" cy="${y}" r="13" stroke="${c}"/><circle cx="${x}" cy="${y}" r="4" fill="${c}" stroke="none"/><text x="${x}" y="${y + 27}">${l}</text></g>`).join("")}
      </svg><ol class="log">${LOG.map(([k, c, t]) => `<li><b style="color:${c}">${k === "done" ? "✓ done" : "▸ " + k}</b>${t}</li>`).join("")}</ol></div>`;
    const order = ["user", "planner", "rag", "tool", "llm", "critic", null], lis = el.querySelectorAll(".log li");
    let i = 0;
    const step = () => {
      el.querySelectorAll(".nd,.ed").forEach(n => n.classList.remove("on"));
      if (i === 0) lis.forEach(l => l.classList.remove("in"));
      const k = order[i]; if (k) { el.querySelector(`[data-n="${k}"]`).classList.add("on"); E.filter(e => e[1] === k).forEach(e => el.querySelector(`[data-e="${e[0]}-${e[1]}"]`).classList.add("on")); }
      lis[i].classList.add("in"); i = (i + 1) % order.length;
      setTimeout(step, i === 0 ? 2600 : 900);
    };
    step();
  };
  const STATS = [["164", "topics", "book", "#7C3AED", "#EDE9FE"], ["12", "modules", "layers", "#0EA5E9", "#E0F2FE"], ["4", "live projects", "rocket", "#DB2777", "#FCE7F3"], ["Python", "real code", "code", "#EA580C", "#FFEDD5"]];
  C.stats = el => { el.classList.add("stats"); el.innerHTML = STATS.map(([b, s, n, c, bg]) => `<div class="gl st hov"><i style="background:${bg}">${ic(n, c)}</i><div><b>${b}</b><span>${s}</span></div></div>`).join(""); };
  C.signin = el => {
    el.classList.add("gl", "si");
    el.innerHTML = `<div class="logo">${LOGO}</div><h2>Sign in to continue</h2><p>Use your Google account. New accounts are reviewed by the owner before they can enter.</p>
      <ul class="fr"><li><em class="a">164</em><span><b>Topics</b> · GenAI and Agentic AI, step by step</span></li><li><em class="b">4</em><span><b>Live agent projects</b> · LangGraph + RAG + human approval</span></li><li><em class="c">Py</em><span><b>Run Python</b> right inside every lesson</span></li></ul>
      <button class="gbtn" type="button">${G}<span>Sign in with Google</span></button>
      <div class="trust"><span>${ic("lock")}Secure Google sign-in</span><span>${ic("check")}Owner approval</span><span>${ic("sync")}Progress synced</span></div>
      <div class="demo-note" hidden>Design preview — sign-in is connected when this design goes live.</div>`;
    el.querySelector(".gbtn").onclick = () => { el.querySelector(".demo-note").hidden = false; };
  };
  const PROJ = [["AML Investigation &amp; SAR Copilot", "Banking · Financial crime compliance", "bank"], ["Cyber Threat Intelligence", "Cybersecurity · Vulnerability prioritisation", "lock"],
    ["M&amp;A Due Diligence Assistant", "Finance · Legal", "brief"], ["IT Helpdesk Resolution Agent", "IT operations · Service desk", "chat"]];
  C.projects = el => {
    el.classList.add("gl", "pj");
    el.innerHTML = `<div class="pj-h"><span>Projects you will build</span><span class="pdots">${PROJ.map(() => "<i></i>").join("")}</span></div><div class="pj-s">${PROJ.map(([n, d, i]) => `<div class="pjc"><span class="ic">${ic(i, "#fff")}</span><div><b>${n}</b><span>${d}</span><small>4 agents · human approval · LangGraph</small></div></div>`).join("")}</div>`;
    const cs = el.querySelectorAll(".pjc"), ds = el.querySelectorAll(".pdots i"); let k = 0;
    const show = () => { cs.forEach((c, j) => c.classList.toggle("on", j === k)); ds.forEach((d, j) => d.classList.toggle("on", j === k)); k = (k + 1) % cs.length; };
    show(); setInterval(show, 3200);
  };
  const TOP = ["Word2Vec", "TF-IDF", "Attention", "Transformers", "BERT vs GPT", "Prompt engineering", "Embeddings", "Vector databases", "RAG pipeline", "LangGraph", "Tool calling", "ReAct agents", "Multi-agent systems", "MCP"];
  const COL = ["#F59E0B", "#0EA5E9", "#7C3AED", "#EC4899", "#10B981", "#2563EB", "#FB923C"];
  C.marquee = el => { el.classList.add("mq"); const p = TOP.map((t, i) => `<span class="tp"><i style="background:${COL[i % COL.length]}"></i>${t}</span>`).join(""); el.innerHTML = `<div class="mq-t">${p}${p}</div>`; };
  C.foot = el => { el.classList.add("foot"); el.textContent = "GenAI Atlas · Generative AI & Agentic AI"; };
  function hydrate(root) {
    root.querySelectorAll("[data-c]").forEach(el => { if (el.dataset.done) return; el.dataset.done = 1; const f = C[el.dataset.c]; if (f) { const r = f(el); if (typeof r === "string") el.innerHTML = r; } });
    root.querySelectorAll("[data-i]").forEach(el => el.innerHTML = ic(el.dataset.i, el.dataset.col));
  }
  window.AtlasHydrate = hydrate;
  hydrate(document);
})();
/* developer workspace: typed terminal */
(function(){const t=document.getElementById("tt");if(!t)return;const L=['<span class="ok">✓</span> graph compiled · 4 nodes','<span class="ok">✓</span> rag: 4 chunks · score 0.91','<span class="ok">✓</span> critic: cited · no hallucination','<span class="ok">✓</span> done in 1.8s'];let i=0;const go=()=>{t.innerHTML=L.slice(0,i+1).join("<br>");i=(i+1)%L.length;setTimeout(go,i?900:2600)};go();})();
