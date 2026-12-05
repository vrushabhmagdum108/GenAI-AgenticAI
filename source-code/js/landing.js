/* landing.js — GenAI Atlas sign-in page: animated, auto-sliding showcase (built from the six gallery designs).
   auth.js calls NL.build(gate) to draw the page, and NL.stop() when the user is let in. */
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
    const go = () => el.querySelectorAll(".bar i").forEach(b => { b.style.width = "0"; requestAnimationFrame(() => T(() => b.style.width = b.dataset.w + "%", 60)); });
    go(); IV(go, 7000);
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
      T(step, i === 0 ? 2600 : 900);
    };
    step();
  };
  const STATS = [["164", "topics", "book", "#7C3AED", "#EDE9FE"], ["12", "modules", "layers", "#0EA5E9", "#E0F2FE"], ["4", "live projects", "rocket", "#DB2777", "#FCE7F3"], ["Python", "real code", "code", "#EA580C", "#FFEDD5"]];
  C.stats = el => { el.classList.add("stats"); el.innerHTML = STATS.map(([b, s, n, c, bg]) => `<div class="gl st hov"><i style="background:${bg}">${ic(n, c)}</i><div><b>${b}</b><span>${s}</span></div></div>`).join(""); };
  const PROJ = [["AML Investigation &amp; SAR Copilot", "Banking · Financial crime compliance", "bank"], ["Cyber Threat Intelligence", "Cybersecurity · Vulnerability prioritisation", "lock"],
    ["M&amp;A Due Diligence Assistant", "Finance · Legal", "brief"], ["IT Helpdesk Resolution Agent", "IT operations · Service desk", "chat"]];
  C.projects = el => {
    el.classList.add("gl", "pj");
    el.innerHTML = `<div class="pj-h"><span>Projects you will build</span><span class="pdots">${PROJ.map(() => "<i></i>").join("")}</span></div><div class="pj-s">${PROJ.map(([n, d, i]) => `<div class="pjc"><span class="ic">${ic(i, "#fff")}</span><div><b>${n}</b><span>${d}</span><small>4 agents · human approval · LangGraph</small></div></div>`).join("")}</div>`;
    const cs = el.querySelectorAll(".pjc"), ds = el.querySelectorAll(".pdots i"); let k = 0;
    const show = () => { cs.forEach((c, j) => c.classList.toggle("on", j === k)); ds.forEach((d, j) => d.classList.toggle("on", j === k)); k = (k + 1) % cs.length; };
    show(); IV(show, 3200);
  };
  const TOP = ["Word2Vec", "TF-IDF", "Attention", "Transformers", "BERT vs GPT", "Prompt engineering", "Embeddings", "Vector databases", "RAG pipeline", "LangGraph", "Tool calling", "ReAct agents", "Multi-agent systems", "MCP"];
  const COL = ["#F59E0B", "#0EA5E9", "#7C3AED", "#EC4899", "#10B981", "#2563EB", "#FB923C"];
  C.marquee = el => { el.classList.add("mq"); const p = TOP.map((t, i) => `<span class="tp"><i style="background:${COL[i % COL.length]}"></i>${t}</span>`).join(""); el.innerHTML = `<div class="mq-t">${p}${p}</div>`; };
  C.foot = el => { el.classList.add("foot"); el.textContent = "GenAI Atlas · Generative AI & Agentic AI"; };

  /* live multi-agent orbit: fills the right column with a running agent system */
  C.orbit = el => {
    el.classList.add("gl", "orb");
    const A = [["Planner", "#7C3AED", 0], ["RAG", "#0D9488", 72], ["Tools", "#D97706", 144], ["Memory", "#2563EB", 216], ["Critic", "#DB2777", 288]];
    const R = 62;
    el.innerHTML = `<div class="orb-h"><span class="orb-live"></span>Live multi-agent system<span class="orb-n"><b>5</b> agents</span></div>
      <div class="orb-b"><div class="orb-stage"><svg viewBox="-78 -78 156 156" aria-hidden="true">
        <circle r="${R}" class="orb-ring"/><circle r="38" class="orb-ring r2"/>
        <g class="orb-rot">${A.map(([n, c, d]) => { const x = Math.cos(d * Math.PI / 180) * R, y = Math.sin(d * Math.PI / 180) * R;
          return `<line class="orb-beam" x1="0" y1="0" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" style="stroke:${c}"/><circle class="orb-pk" r="2.6" style="fill:${c}"><animateMotion dur="${1.6 + d / 300}s" repeatCount="indefinite" path="M0 0 L${x.toFixed(1)} ${y.toFixed(1)}"/></circle>
          <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="orb-up"><circle r="15" class="orb-node" style="stroke:${c}"/><text y="3.5" style="fill:${c}">${n.slice(0, 1)}</text></g></g>`; }).join("")}</g>
        <circle r="20" class="orb-core"/><text class="orb-ct" y="4">LLM</text></svg></div>
      <ol class="orb-feed"></ol></div>`;
    const LINES = [["Planner", "#7C3AED", "split task into 3 steps"], ["RAG", "#0D9488", "retrieved 4 chunks · 0.91"], ["Tools", "#D97706", "tool_call(policy) ✓"], ["Memory", "#2563EB", "saved user context"], ["Critic", "#DB2777", "checked citations ✓"], ["LLM", "#4F46E5", "answer ready · 1.8s"]];
    const feed = el.querySelector(".orb-feed"); let k = 0;
    const push = () => { const [a, c, t] = LINES[k++ % LINES.length]; const li = document.createElement("li"); li.innerHTML = `<b style="color:${c}">${a}</b> ${t}`; feed.prepend(li);
      requestAnimationFrame(() => li.classList.add("in")); while (feed.children.length > 4) feed.lastChild.remove(); };
    push(); push(); IV(push, 1500);
  };
  C.term = el => { el.classList.add("term-out"); };
  function hydrate(root) {
    root.querySelectorAll("[data-c]").forEach(el => { if (el.dataset.done) return; el.dataset.done = 1; const f = C[el.dataset.c]; if (f) { const r = f(el); if (typeof r === "string") el.innerHTML = r; } });
    root.querySelectorAll("[data-i]").forEach(el => el.innerHTML = ic(el.dataset.i, el.dataset.col));
  }
  const SLIDES = [["", "Tokens to agents", "<div class=\"hero  \"><h1 class=\"h\">From tokens to<br><em>autonomous agents.</em></h1><p class=\"lead\" style=\"margin-top:14px\">A visual, hands-on path through Generative AI and Agentic AI: NLP, transformers and LLMs, RAG, fine-tuning, LangGraph agents and real projects.</p></div>\n<div class=\"m4  \" data-c=\"nexttoken\"></div><div class=\"m5  \" data-c=\"workflow\"></div><div class=\"m6  \" data-c=\"stats\"></div>"], ["mint", "Learn \u00b7 Build \u00b7 Deploy", "<div class=\"hero  \"><h1 class=\"h\">Learn. Build. Deploy.<br><em>AI Agents.</em></h1><p class=\"lead\" style=\"margin-top:14px\">Master Generative AI and Agentic AI with interactive lessons, real code and end-to-end projects.</p></div>\n<div class=\"m4 mrow  \"><div class=\"feat\">\n<div class=\"gl hov\"><i style=\"background:#D1FAE5\" data-i=\"book\" data-col=\"#059669\"></i><div><b>Learn</b><span>Concepts explained clearly, step by step</span></div></div>\n<div class=\"gl hov\"><i style=\"background:#CCFBF1\" data-i=\"tool\" data-col=\"#0D9488\"></i><div><b>Build</b><span>Hands-on projects with real code</span></div></div>\n<div class=\"gl hov\"><i style=\"background:#EDE9FE\" data-i=\"rocket\" data-col=\"#7C3AED\"></i><div><b>Run</b><span>Real AI agents with LangGraph</span></div></div></div>\n<div class=\"stack\" aria-label=\"Agent architecture layers: Agent, RAG, Tools, Memory\"><div class=\"lyr l1\"><span>Agent</span></div><div class=\"lyr l2\"><span>RAG</span></div><div class=\"lyr l3\"><span>Tools</span></div><div class=\"lyr l4\"><span>Memory</span></div></div></div>\n<div class=\"m6 gl sbar  \"><div><b>164</b><span>topics</span></div><div><b>12</b><span>modules</span></div><div><b>4</b><span>live projects</span></div><div><b>Python</b><span>real code</span></div></div>"], ["lav", "In practice", "<div class=\"hero  \"><h1 class=\"h\">Generative AI &amp;<br>Agentic AI \u2013 <em>in Practice.</em></h1><p class=\"lead\" style=\"margin-top:14px\">From core concepts to multi-agent systems: build real AI solutions with a visual, practical and project-driven approach.</p></div>\n<div class=\"m4 lrow  \"><div class=\"feat\">\n<div class=\"gl hov\"><i style=\"background:#EDE9FE\" data-i=\"chat\" data-col=\"#7C3AED\"></i><div><b>Interactive lessons</b><span>Learn by doing, not just reading</span></div></div>\n<div class=\"gl hov\"><i style=\"background:#FAE8FF\" data-i=\"graph\" data-col=\"#C026D3\"></i><div><b>Visual workflows</b><span>See how agents, RAG and tools work</span></div></div>\n<div class=\"gl hov\"><i style=\"background:#E0F2FE\" data-i=\"brief\" data-col=\"#0284C7\"></i><div><b>Real-world projects</b><span>Build production-ready GenAI solutions</span></div></div></div>\n<div class=\"cube-wrap\" aria-hidden=\"true\"><span class=\"mini a\"></span><span class=\"mini b\"></span><span class=\"mini c\"></span><span class=\"mini d\"></span><div class=\"cube\"><b>AI</b></div></div></div>\n<div class=\"m6  \" data-c=\"stats\"></div>"], ["dev", "Developer workspace", "<div class=\"m4 drow  \"><div class=\"hero\"><h1 class=\"h\">Build Real<br><em>AI Agents.</em></h1><p class=\"lead\" style=\"margin-top:14px\">Write code, connect tools, use your own data and ship GenAI applications.</p></div>\n<div class=\"editor\"><div class=\"ed-h\"><span class=\"dots\"><i></i><i></i><i></i></span><span class=\"ed-tab\">agent_run.py</span></div><div class=\"ed-b\"><div><span class=\"ln\">1</span><span class=\"k\">from</span> langgraph.graph <span class=\"k\">import</span> <span class=\"t\">StateGraph</span>, END</div>\n<div><span class=\"ln\">2</span></div>\n<div><span class=\"ln\">3</span><span class=\"v\">graph</span> = <span class=\"t\">StateGraph</span>(<span class=\"t\">AgentState</span>)</div>\n<div><span class=\"ln\">4</span><span class=\"v\">graph</span>.<span class=\"f\">add_node</span>(<span class=\"s\">\"planner\"</span>, planner)</div>\n<div><span class=\"ln\">5</span><span class=\"v\">graph</span>.<span class=\"f\">add_node</span>(<span class=\"s\">\"rag\"</span>, rag)</div>\n<div><span class=\"ln\">6</span><span class=\"v\">graph</span>.<span class=\"f\">add_node</span>(<span class=\"s\">\"llm\"</span>, llm)</div>\n<div><span class=\"ln\">7</span><span class=\"v\">graph</span>.<span class=\"f\">add_node</span>(<span class=\"s\">\"critic\"</span>, critic)</div>\n<div><span class=\"ln\">8</span><span class=\"v\">graph</span>.<span class=\"f\">add_edge</span>(<span class=\"s\">\"planner\"</span>, <span class=\"s\">\"rag\"</span>)  <span class=\"c\"># retrieve first</span></div>\n<div><span class=\"ln\">9</span><span class=\"v\">app</span> = <span class=\"v\">graph</span>.<span class=\"f\">compile</span>()</div></div>\n<div class=\"term\"><span class=\"p\">$</span> python agent_run.py<br><span data-c=\"term\"></span></div></div></div>\n<div class=\"m5 tiles4  \"><div class=\"gl tl hov\"><i style=\"background:#EDE9FE\" data-i=\"graph\" data-col=\"#7C3AED\"></i><b>LangGraph</b><span>Build agent workflows</span></div><div class=\"gl tl hov\"><i style=\"background:#FAE8FF\" data-i=\"db\" data-col=\"#C026D3\"></i><b>RAG</b><span>Use your own data</span></div><div class=\"gl tl hov\"><i style=\"background:#FFEDD5\" data-i=\"tool\" data-col=\"#EA580C\"></i><b>Tools</b><span>Connect real tools</span></div><div class=\"gl tl hov\"><i style=\"background:#D1FAE5\" data-i=\"cloud\" data-col=\"#059669\"></i><b>Deploy</b><span>Go from idea to project</span></div></div>\n"], ["jr", "Learning journey", "<div class=\"m4 jrow  \"><div class=\"hero\"><h1 class=\"h\">Your Complete<br><em>GenAI Learning Journey.</em></h1><p class=\"lead\" style=\"margin-top:14px\">A structured, hands-on roadmap from fundamentals to advanced agentic systems and real-world projects.</p></div><svg class=\"mtn\" viewBox=\"0 0 260 200\" aria-hidden=\"true\"><defs><linearGradient id=\"mg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#C4B5FD\"/><stop offset=\"1\" stop-color=\"#EDE9FE\" stop-opacity=\".2\"/></linearGradient><linearGradient id=\"mg2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#A78BFA\"/><stop offset=\"1\" stop-color=\"#60A5FA\"/></linearGradient></defs>\n<path d=\"M0 200 L70 110 L105 140 L160 40 L260 200Z\" fill=\"url(#mg)\"/><path d=\"M160 40 L182 76 L170 72 L160 86 L148 70 L138 78Z\" fill=\"#fff\" opacity=\".9\"/>\n<path class=\"route\" d=\"M20 196 C60 170 80 160 100 150 S140 120 150 100 S158 60 160 42\" fill=\"none\" stroke=\"url(#mg2)\" stroke-width=\"3\"/>\n<line x1=\"160\" y1=\"42\" x2=\"160\" y2=\"6\" stroke=\"#6D28D9\" stroke-width=\"2.5\"/><path class=\"flagw\" d=\"M160 6 L190 13 L160 22Z\" fill=\"#7C3AED\"/></svg></div>\n<div class=\"m5 gl road  \"><div class=\"ms\" style=\"color:#10B981\"><i data-i=\"book\" data-col=\"#10B981\"></i><b>Fundamentals</b><span>Tokens, embeddings, NLP basics</span></div><div class=\"ms\" style=\"color:#0EA5E9\"><i data-i=\"layers\" data-col=\"#0EA5E9\"></i><b>LLMs &amp; Transformers</b><span>How modern LLMs work</span></div><div class=\"ms\" style=\"color:#7C3AED\"><i data-i=\"db\" data-col=\"#7C3AED\"></i><b>RAG &amp; Tools</b><span>Use your data and tools</span></div><div class=\"ms\" style=\"color:#EC4899\"><i data-i=\"users\" data-col=\"#EC4899\"></i><b>Agentic AI</b><span>Multi-agent workflows</span></div><div class=\"ms\" style=\"color:#F97316\"><i data-i=\"rocket\" data-col=\"#F97316\"></i><b>Real Projects</b><span>End-to-end applications</span></div></div>\n<div class=\"m6  \" data-c=\"stats\"></div>"], ["bento", "Feature tiles", "<div class=\"hero  \"><h1 class=\"h\">Learn GenAI. Build Agents.<br><em>Solve Real Problems.</em></h1><p class=\"lead\" style=\"margin-top:14px\">Concepts, code and projects for the next generation of AI applications.</p></div>\n<div class=\"m4 bg6  \"><div class=\"gl bt hov\"><i style=\"background:#DBEAFE\" data-i=\"db\" data-col=\"#2563EB\"></i><div><b>RAG Pipeline</b><span>Answer with your own data</span><div class=\"minirag\"><em>Docs</em><u>\u2192</u><em>Chunks</em><u>\u2192</u><em>Vectors</em><u>\u2192</u><em>LLM</em></div></div></div><div class=\"gl bt hov\"><i style=\"background:#EDE9FE\" data-i=\"users\" data-col=\"#7C3AED\"></i><div><b>Multi-Agent Systems</b><span>Agents that work together</span></div></div><div class=\"gl bt hov\"><i style=\"background:#FFEDD5\" data-i=\"tool\" data-col=\"#EA580C\"></i><div><b>Tool Calling</b><span>Let agents use real tools</span></div></div><div class=\"gl bt hov\"><i style=\"background:#D1FAE5\" data-i=\"graph\" data-col=\"#059669\"></i><div><b>LangGraph</b><span>Build stateful agent workflows</span></div></div><div class=\"gl bt hov\"><i style=\"background:#FAE8FF\" data-i=\"tune\" data-col=\"#C026D3\"></i><div><b>Fine-Tuning</b><span>Adapt LLMs to your needs</span></div></div><div class=\"gl bt hov\"><i style=\"background:#E0F2FE\" data-i=\"brief\" data-col=\"#0284C7\"></i><div><b>Real Projects</b><span>Banking, documents and automation</span></div></div></div>\n<div class=\"m6  \" data-c=\"stats\"></div>"]];
  let timers = [], raf = 0, alive = false;
  const T = (f, ms) => { const t = setTimeout(f, ms); timers.push(t); return t; };
  const IV = (f, ms) => { const t = setInterval(f, ms); timers.push(t); return t; };
  /* animated neural network behind everything */
  function net(cv) {
    const ctx = cv.getContext("2d"); if (!ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const COLS = ["16,185,129", "14,165,233", "124,58,237", "236,72,153", "251,146,60"];
    let W, H, P = [], mx = -999, my = -999;
    const size = () => { const r = devicePixelRatio || 1; W = cv.clientWidth; H = cv.clientHeight; cv.width = W * r; cv.height = H * r; ctx.setTransform(r, 0, 0, r, 0, 0);
      const n = Math.round(Math.min(70, W * H / 22000)); P = Array.from({ length: n }, (_, i) => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, c: COLS[i % COLS.length], r: 1.6 + Math.random() * 1.8, p: Math.random() * 6 })); };
    size(); addEventListener("resize", size);
    cv.parentElement.addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY; });
    let pulses = [];
    const frame = t => {
      if (!alive) return;
      ctx.clearRect(0, 0, W, H);
      for (const p of P) { if (!still) { p.x += p.vx; p.y += p.vy; if (p.x < -20) p.x = W + 20; if (p.x > W + 20) p.x = -20; if (p.y < -20) p.y = H + 20; if (p.y > H + 20) p.y = -20; }
        const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy); if (d < 120 && d > 0) { p.x += dx / d * .6; p.y += dy / d * .6; } }
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const a = P[i], b = P[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 150) { ctx.strokeStyle = `rgba(${a.c},${(1 - d / 150) * .22})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          if (!still && Math.random() < .0009 && pulses.length < 14) pulses.push({ a, b, k: 0 }); } }
      pulses = pulses.filter(q => (q.k += .02) < 1);
      for (const q of pulses) { const x = q.a.x + (q.b.x - q.a.x) * q.k, y = q.a.y + (q.b.y - q.a.y) * q.k; ctx.fillStyle = `rgba(${q.a.c},.9)`; ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill(); }
      for (const p of P) { const g = .55 + .35 * Math.sin(t / 900 + p.p); ctx.fillStyle = `rgba(${p.c},${g})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  }
  /* ---------- GSAP motion layer ---------- */
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let GS = null;
  const gsapReady = () => window.gsap ? Promise.resolve(window.gsap) : REDUCED ? Promise.resolve(null) : new Promise(res => {
    const sc = document.createElement("script"); sc.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js";
    sc.onload = () => res(window.gsap); sc.onerror = () => res(null); document.head.appendChild(sc); });
  function splitWords(h) {
    if (!h || h.dataset.split) return; h.dataset.split = 1;
    const walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) f.append(t); else { const w = document.createElement("span"); w.className = "w"; w.textContent = t; f.append(w); } }); c.replaceWith(f); }
      else if (c.nodeType === 1 && c.tagName !== "BR") walk(c); });
    walk(h);
  }
  function countUp(el) {
    const m = el.textContent.trim().match(/^(\d+)$/); if (!m || !GS) return; const to = +m[1], o = { v: 0 };
    GS.to(o, { v: to, duration: 1.1, ease: "power2.out", onUpdate: () => el.textContent = Math.round(o.v) });
  }
  function animSlide(sl) {
    if (!GS || !sl) return;
    const h = sl.querySelector("h1.h");
    const tl = GS.timeline({ defaults: { ease: "power3.out" } });
    if (h) tl.fromTo(h, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .85, clearProps: "transform" }, 0);
    const blocks = [...sl.children].filter(c => !h || !c.contains(h));
    tl.fromTo(sl.querySelectorAll(".lead"), { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .6 }, .25);
    tl.fromTo(blocks, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .1, clearProps: "transform" }, .3);
    tl.fromTo(sl.querySelectorAll(".st,.feat .gl,.tl,.bt,.ms,.cand,.sbar>div"), { y: 18, scale: .94, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: .55, stagger: .05, ease: "back.out(1.6)", clearProps: "transform" }, .45);
    tl.fromTo(sl.querySelectorAll(".lyr,.cube,.mini,.mtn"), { y: 30, opacity: 0, scale: .92 }, { y: 0, opacity: 1, scale: 1, duration: .9, stagger: .08, ease: "expo.out", clearProps: "transform,opacity" }, .35);
    sl.querySelectorAll(".st b,.sbar b").forEach(countUp);
  }
  function intro(root) {
    if (!GS) return;
    const tl = GS.timeline({ defaults: { ease: "power3.out" } });
    tl.from(root.querySelector(".brand"), { y: -18, opacity: 0, duration: .6 })
      .from(root.querySelectorAll(".nl-right>*"), { x: 46, opacity: 0, filter: "blur(8px)", duration: .9, stagger: .14, clearProps: "filter,transform,opacity" }, .15)
      .from(root.querySelectorAll(".snav,.full"), { y: 20, opacity: 0, duration: .6, stagger: .1, clearProps: "transform,opacity" }, .7);
    // magnetic Google button + gentle 3D tilt of the card + depth parallax
    const card = root.querySelector(".g-card"), slides = root.querySelector(".slides"), net = root.querySelector(".nl-net");
    if (!card || matchMedia("(pointer: coarse)").matches) return;
    GS.set(card, { transformPerspective: 1000 });
    const rx = GS.quickTo(card, "rotationX", { duration: .7, ease: "power3" }), ry = GS.quickTo(card, "rotationY", { duration: .7, ease: "power3" });
    const px = GS.quickTo(slides, "x", { duration: 1.2, ease: "power3" }), py = GS.quickTo(slides, "y", { duration: 1.2, ease: "power3" });
    const nx = GS.quickTo(net, "x", { duration: 1.6, ease: "power3" }), ny = GS.quickTo(net, "y", { duration: 1.6, ease: "power3" });
    root.addEventListener("pointermove", e => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      ry(x * 7); rx(-y * 7); nx(x * 24); ny(y * 18); });
    root.addEventListener("pointerleave", () => { rx(0); ry(0); });
    root.addEventListener("pointermove", e => { const b = e.target.closest && e.target.closest(".g-btn"); root.querySelectorAll(".g-btn").forEach(btn => {
      if (btn !== b) { GS.to(btn, { x: 0, y: 0, duration: .5, ease: "elastic.out(1,.45)", overwrite: "auto" }); return; }
      const r = btn.getBoundingClientRect(); GS.to(btn, { x: (e.clientX - r.left - r.width / 2) * .12, y: (e.clientY - r.top - r.height / 2) * .3, duration: .3, ease: "power3.out", overwrite: "auto" }); }); });
  }
  /* developer slide: code types itself line by line, then the terminal prints the run */
  let typeRun = 0;
  function typeCode(sl) {
    const ed = sl.querySelector(".ed-b"), out = sl.querySelector(".term-out"); if (!ed || !out) return;
    const run = ++typeRun, lines = [...ed.children];
    lines.forEach(d => { if (!d.dataset.html) d.dataset.html = d.innerHTML; const ln = d.querySelector(".ln"); d.innerHTML = ln ? ln.outerHTML : ""; d.classList.remove("typing"); });
    out.innerHTML = "";
    const OUT = ['<span class="ok">✓</span> graph compiled · 4 nodes', '<span class="ok">✓</span> planner → rag → llm → critic', '<span class="ok">✓</span> rag: 4 chunks · score 0.91', '<span class="ok">✓</span> critic: cited · no hallucination', '<span class="ok">✓</span> done in 1.8s'];
    let li = 0;
    const nextLine = () => {
      if (run !== typeRun || !alive) return;
      if (li >= lines.length) { let k = 0; const pr = () => { if (run !== typeRun) return; if (k < OUT.length) { out.insertAdjacentHTML("beforeend", (k ? "<br>" : "") + OUT[k++]); T(pr, 380); } }; T(pr, 350); return; }
      const d = lines[li++], tmp = document.createElement("div"); tmp.innerHTML = d.dataset.html; const ln = tmp.querySelector(".ln"); if (ln) ln.remove();
      const text = tmp.textContent, lnHTML = ln ? ln.outerHTML : ""; let i = 0; d.classList.add("typing");
      const step = () => { if (run !== typeRun) return; i += 2; d.innerHTML = lnHTML + text.slice(0, i).replace(/&/g, "&amp;").replace(/</g, "&lt;") + '<i class="caret"></i>';
        if (i < text.length) T(step, 26); else { d.innerHTML = d.dataset.html; d.classList.remove("typing"); T(nextLine, 90); } };
      if (!text.trim()) { d.innerHTML = d.dataset.html; T(nextLine, 60); } else step();
    };
    T(nextLine, 350);
  }
  /* auto-sliding showcase */
  function slider(root) {
    const box = root.querySelector(".slides"), dots = root.querySelector(".sdots"), label = root.querySelector(".slabel"), DUR = 7000;
    SLIDES.forEach(([cls, lab, html], i) => {
      const s = document.createElement("section"); s.className = "slide"; s.setAttribute("role", "group"); s.setAttribute("aria-label", `Slide ${i + 1} of ${SLIDES.length}: ${lab}`); s.innerHTML = html; box.appendChild(s);
      const b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", "Show slide " + (i + 1) + ": " + lab); b.innerHTML = "<i></i>"; b.onclick = () => go(i); dots.appendChild(b);
    });
    hydrate(box);
    const slides = [...box.children], btns = [...dots.children];
    let cur = -1, tm = null, paused = false, left = DUR, started = 0;
    const page = root.querySelector(".page");
    // desktop: whole page fits the screen (no vertical scrollbar); phones scroll normally
    const fitH = () => { if (!alive || cur < 0) return; box.style.minHeight = "";
      page.style.transform = ""; page.style.marginBottom = "";
      if (matchMedia("(max-width:900px)").matches) { box.style.height = ""; return; }
      box.style.height = Math.max(...slides.map(s => s.scrollHeight)) + "px";
      const H = page.offsetHeight + 8; if (H <= innerHeight) return;
      const z = Math.max(.74, innerHeight / H);
      page.style.transform = `scale(${z.toFixed(3)})`; page.style.marginBottom = `${-(H * (1 - z)).toFixed(0)}px`;
    };
    const ro = window.ResizeObserver ? new ResizeObserver(() => fitH()) : null; if (ro) { slides.forEach(sl => ro.observe(sl)); ro.observe(root.querySelector(".nl-right")); }
    function go(i) {
      i = (i + slides.length) % slides.length; if (i === cur) return;
      if (cur >= 0) { const o = slides[cur]; o.classList.remove("on"); o.classList.add("leave"); T(() => o.classList.remove("leave"), 750); }
      cur = i; slides[i].classList.add("on"); animSlide(slides[i]); typeCode(slides[i]);
      root.className = "nl " + SLIDES[i][0];
      btns.forEach((b, j) => { b.classList.toggle("on", j === i); b.classList.toggle("done", j < i); b.setAttribute("aria-current", j === i ? "true" : "false"); const n = b.firstChild; n.style.animation = "none"; void n.offsetWidth; n.style.animation = ""; });
      label.textContent = `${i + 1} / ${slides.length} · ${SLIDES[i][1]}`;
      fitH(); sched(SLIDES[i][0] === "dev" ? 12000 : DUR);
    }
    function sched(ms) { clearTimeout(tm); left = ms; started = Date.now(); root.style.setProperty("--dur", ms + "ms"); if (!paused) tm = T(() => go(cur + 1), ms); }
    const L = root.querySelector(".nl-left");
    L.addEventListener("mouseenter", () => { paused = true; root.classList.add("paused"); clearTimeout(tm); left -= Date.now() - started; });
    L.addEventListener("mouseleave", () => { paused = false; root.classList.remove("paused"); started = Date.now(); tm = T(() => go(cur + 1), Math.max(500, left)); });
    root.querySelector(".sp").onclick = () => go(cur - 1); root.querySelector(".sn").onclick = () => go(cur + 1);
    root.addEventListener("keydown", e => { if (e.target.closest("button,input,a")) return; if (e.key === "ArrowRight") go(cur + 1); if (e.key === "ArrowLeft") go(cur - 1); });
    let x0 = null; box.addEventListener("touchstart", e => x0 = e.touches[0].clientX, { passive: true });
    box.addEventListener("touchend", e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1)); x0 = null; });
    go(0); fitH(); T(fitH, 900); addEventListener("resize", fitH);
  }
  window.NL = {
    build(gate, cardHTML) {
      alive = true;
      gate.classList.add("nl");
      gate.innerHTML = `<canvas class="nl-net" aria-hidden="true"></canvas><div class="nl-glow" aria-hidden="true"></div>
      <div class="page">
        <div class="nl-left">
          <div class="brand" data-c="brand"></div>
          <div class="slides" aria-roledescription="carousel" aria-label="What you will learn in GenAI Atlas"></div>
          <div class="snav"><button type="button" class="sarr sp" aria-label="Previous slide"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="m15 6-6 6 6 6"/></svg></button>
            <div class="sdots"></div><button type="button" class="sarr sn" aria-label="Next slide"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="m9 6 6 6-6 6"/></svg></button>
            <span class="slabel" aria-live="polite"></span><span class="sl-hint">Hover to pause · ← → keys</span></div>
        </div>
        <div class="nl-right"><div class="g-card" role="dialog" aria-live="polite"></div><div data-c="projects"></div><div data-c="orbit"></div></div>
        <div class="full" data-c="marquee"></div><div class="full" data-c="foot"></div>
      </div>`;
      // side gutters: floating tokens and data streams (wide screens only)
      const TOK = ["embedding", "attention", "tool_call()", "RAG", "LLM", "vector DB", "plan()", "memory", "MCP", "agent", "softmax", "LangGraph", "tokens", "critic ✓", "retrieve", "LoRA", "state", "handoff"];
      const COLS = ["#5EEAD4", "#A78BFA", "#F472B6", "#60A5FA", "#FBBF24", "#34D399"];
      ["l", "r"].forEach((side, si) => {
        const d = document.createElement("div"); d.className = "nl-side " + side; d.setAttribute("aria-hidden", "true");
        // a small network: pulsing spots joined by lines that carry moving signals
        const P = Array.from({ length: 9 }, (_, k) => [12 + ((k * 41 + si * 17) % 76), 6 + k * 10.5 + ((k * 13 + si * 7) % 6)]);
        const E = []; P.forEach((_, k) => { if (k) E.push([k - 1, k]); if (k > 1 && k % 2 === 0) E.push([k - 2, k]); });
        let h = `<svg viewBox="0 0 100 100" preserveAspectRatio="none">${E.map(([x, y], k) => { const a = `x1="${P[x][0]}" y1="${P[x][1]}" x2="${P[y][0]}" y2="${P[y][1]}" style="--c:${COLS[(k + si) % COLS.length]};animation-delay:${-k * .7}s"`; return `<line class="base" ${a}/><line class="sig" ${a}/>`; }).join("")}</svg>`;
        P.forEach(([x, y], k) => h += `<b class="dot" style="left:${x}%;top:${y}%;animation-delay:${-k * .6}s;--c:${COLS[(k + si * 2) % COLS.length]}"></b>`);
        d.innerHTML = h; gate.prepend(d);
      });
      hydrate(gate);
      slider(gate);
      net(gate.querySelector(".nl-net"));
      gsapReady().then(g => { if (!alive || !g) return; GS = g; intro(gate); const on = gate.querySelector(".slide.on"); if (on) animSlide(on); });
      const gl = gate.querySelector(".nl-glow");
      gate.addEventListener("pointermove", e => { gl.style.setProperty("--x", e.clientX + "px"); gl.style.setProperty("--y", e.clientY + "px"); gl.style.opacity = 1; });
    },
    stop() { alive = false; cancelAnimationFrame(raf); timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers = []; }
  };
})();
