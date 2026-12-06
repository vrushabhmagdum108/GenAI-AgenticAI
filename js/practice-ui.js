/* practice-ui.js — Coding Practice page: problem list, editor, run / check in Python, Java and C#, hints,
   solutions and browser-AI explanations. Python = Pyodide (worker), Java = javac+TeaVM (WASM), C# = Roslyn (WASM). */
(function () {
  const C = window.PracticeCore, ALL = window.PRACTICE || [];
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function md(src) {
    const parts = String(src).split(/```[a-zA-Z#+]*\n?/); let h = '';
    const inl = t => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<i>$2</i>');
    parts.forEach((part, i) => {
      if (i % 2) { h += `<pre class="cp-code">${esc(part.replace(/\n$/, ''))}</pre>`; return; }
      let list = '';
      const close = () => { if (list) { h += `</${list}>`; list = ''; } };
      part.split('\n').forEach(line => {
        const l = line.trim(); let m;
        if (!l) { close(); return; }
        if ((m = l.match(/^#{1,6}\s+(.*)/))) { close(); h += `<h4>${inl(m[1].replace(/\*\*/g, ''))}</h4>`; }
        else if ((m = l.match(/^\*\*([^*]+)\*\*:?$/))) { close(); h += `<h4>${inl(m[1])}</h4>`; }
        else if ((m = l.match(/^[-*•]\s+(.*)/))) { if (list !== 'ul') { close(); h += '<ul>'; list = 'ul'; } h += `<li>${inl(m[1])}</li>`; }
        else if ((m = l.match(/^\d+[.)]\s+(.*)/))) { if (list !== 'ol') { close(); h += '<ol>'; list = 'ol'; } h += `<li>${inl(m[1])}</li>`; }
        else { close(); h += `<p>${inl(l)}</p>`; }
      });
      close();
    });
    return h;
  }
  const LV = { E: 'Easy', M: 'Medium', H: 'Hard' };
  const LANGS = [['py', 'Python'], ['java', 'Java'], ['cs', 'C#']];
  const KEY = 'genai_syllabus137_v1', CATS = [...new Set(ALL.map(p => p.cat))];
  const rd = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };
  const solved = id => !!(rd().done || {})['cp' + id];
  function setDone(id, on) {
    const o = rd(); o.done = o.done || {}; if (!!o.done['cp' + id] === on) return;
    if (on) o.done['cp' + id] = Date.now(); else delete o.done['cp' + id]; o.ts = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
    try { (window.parent && window.parent !== window && window.parent.cloudSave ? window.parent.cloudSave : window.cloudSave || (() => {}))(); } catch (e) {}
    paintSide();
  }
  const markSolved = id => setDone(id, true);
  function paintSide() { document.querySelectorAll('.xs-item[data-id]').forEach(a => a.classList.toggle('cp-done', a.dataset.id !== 'all' && solved(a.dataset.id))); }
  setTimeout(paintSide, 300); window.addEventListener('storage', paintSide);
  let lang = (() => { try { return localStorage.getItem('cp_lang') || 'py'; } catch (e) { return 'py'; } })();
  const codeKey = (id, l) => 'cp_code_' + id + '_' + l;
  const getCode = (p, l) => { try { return localStorage.getItem(codeKey(p.id, l)) || C.starter(l, p); } catch (e) { return C.starter(l, p); } };
  const setCode = (p, l, v) => { try { localStorage.setItem(codeKey(p.id, l), v); } catch (e) {} };

  /* ---------------- runners ---------------- */
  const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
  const PYW = `importScripts("${PYODIDE}pyodide.js");let py=null;
self.onmessage=async e=>{const send=(t,v)=>self.postMessage({t,v});
 try{if(!py){send("st","Loading Python (first run takes a few seconds)…");py=await loadPyodide({indexURL:"${PYODIDE}"});}
  let out="";py.setStdout({batched:s=>{out+=s+"\\n";}});py.setStderr({batched:s=>{out+=s+"\\n";}});
  send("st","Running…");await py.runPythonAsync(e.data.code);send("done",{out,err:""});
 }catch(err){let m=String(err.message||err);const i=m.indexOf('  File "<exec>"');if(i>=0)m="Traceback (most recent call last):\\n"+m.slice(i);send("done",{out:"",err:m.trim()});}};`;
  let pyW = null;
  function runPy(code, onSt) {
    return new Promise(res => {
      if (!pyW) pyW = new Worker(URL.createObjectURL(new Blob([PYW], { type: 'text/javascript' })));
      const t = setTimeout(() => { pyW.terminate(); pyW = null; res({ out: '', err: 'Stopped: the code ran for more than 20 seconds (infinite loop?).' }); }, 20000);
      pyW.onmessage = e => { if (e.data.t === 'st') onSt(e.data.v); else { clearTimeout(t); res(e.data.v); } };
      pyW.postMessage({ code });
    });
  }
  let jRT = null;
  const loadScript = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('Could not load ' + src)); document.head.appendChild(s); });
  async function runJava(code, onSt) {
    if (!window.JavaWasm) { onSt('Getting Java ready (first time only)…'); await loadScript('../vendor/java/java-wasm.iife.js'); }
    if (!jRT) { onSt('Getting Java ready (first time only)…'); jRT = await window.JavaWasm.createRuntime({ baseUrl: new URL('../vendor/java/', location.href).href }); }
    onSt('Compiling and running Java…');
    const r = await jRT.run(code, { mainClass: 'Main' });
    return { out: r.stdout || '', err: r.ok ? (r.stderr || '') : (r.error || r.stderr || 'Compile error') };
  }
  let csMod = null;
  async function runCs(code, onSt) {
    if (!csMod) { onSt('Getting C# ready (first time only, about 30 MB)…'); await new Promise(r => setTimeout(r, 30)); const { WasmSharpModule } = await import(new URL('../vendor/csharp/wasmsharp.js', location.href).href); csMod = await WasmSharpModule.initializeAsync({ disableWebWorker: true }); }
    onSt('Compiling and running C#…'); await new Promise(r => setTimeout(r, 30));
    const comp = await csMod.createCompilationAsync(code); const r = await comp.run();
    if (!r.success) {
      const lines = code.split('\n'); const lineOf = pos => code.slice(0, pos).split('\n').length;
      const errs = (r.diagnostics || []).filter(d => d.severity === 'Error').map(d => `Line ${lineOf((d.location || {}).start || 0)}: ${d.id} ${d.message}`);
      return { out: r.stdOut || '', err: errs.join('\n') || r.stdErr || 'Compile error' };
    }
    return { out: r.stdOut || '', err: r.stdErr || '' };
  }
  const RUN = { py: runPy, java: runJava, cs: runCs };

  /* ---------------- highlighting ---------------- */
  const KW = {
    py: 'def return if elif else for while in not and or is None True False import from as class try except finally with lambda pass break continue yield global',
    java: 'public private protected static final void int long double float boolean char byte short class new return if else for while do switch case break continue import try catch finally throw throws this null true false String var extends implements interface',
    cs: 'public private protected static readonly void int long double float bool char byte short class new return if else for foreach in while do switch case break continue using try catch finally throw this null true false string var out ref is as'
  };
  function hl(code, l) {
    const kw = new Set(KW[l].split(' ')); const cm = l === 'py' ? '#' : '//';
    return code.split('\n').map(line => {
      let out = '', i = 0;
      while (i < line.length) {
        const ch = line[i];
        if (line.startsWith(cm, i)) { out += `<span class="tk-c">${esc(line.slice(i))}</span>`; break; }
        if (ch === '"' || ch === "'") { let j = i + 1; while (j < line.length && line[j] !== ch) { if (line[j] === '\\') j++; j++; } out += `<span class="tk-s">${esc(line.slice(i, j + 1))}</span>`; i = j + 1; continue; }
        if (/[A-Za-z_]/.test(ch)) { let j = i; while (j < line.length && /\w/.test(line[j])) j++; const w = line.slice(i, j); out += kw.has(w) ? `<span class="tk-k">${w}</span>` : /^[A-Z]/.test(w) ? `<span class="tk-t">${w}</span>` : line[j] === '(' ? `<span class="tk-f">${w}</span>` : esc(w); i = j; continue; }
        if (/\d/.test(ch)) { let j = i; while (j < line.length && /[\d.]/.test(line[j])) j++; out += `<span class="tk-n">${line.slice(i, j)}</span>`; i = j; continue; }
        out += esc(ch); i++;
      }
      return out;
    }).join('\n');
  }

  /* ---------------- browser AI (Chrome / Edge built-in model) ---------------- */
  let AIok = null;
  async function aiAvail() { if (AIok !== null) return AIok; try { AIok = !!(self.LanguageModel && (await LanguageModel.availability()) !== 'unavailable'); } catch (e) { AIok = false; } return AIok; }
  async function aiAsk(prompt, onText) {
    const s = await LanguageModel.create({ initialPrompts: [{ role: 'system', content: 'You are a patient programming teacher for beginners. Use simple English, short sentences and small examples. Never invent facts about the problem; use only the problem and the code you are given.' }] });
    try {
      if (s.promptStreaming) { let acc = ''; for await (const ch of s.promptStreaming(prompt)) { acc = ch.startsWith(acc) ? ch : acc + ch; onText(acc); } return acc; }
      const r = await s.prompt(prompt); onText(r); return r;
    } finally { s.destroy && s.destroy(); }
  }

  /* ---------------- views ---------------- */
  function listView() {
    const n = ALL.filter(p => solved(p.id)).length;
    document.getElementById('crumbT').textContent = 'All problems';
    $('#pv').innerHTML = `<section class="cp-hero"><div class="kick">GenAI Atlas · Coding Practice</div><h1>Coding practice</h1>
      <p>Classic interview problems. Write your answer in <b>Python</b>, <b>Java</b> or <b>C#</b>, run it in the browser, and press <b>Check</b> to test it against hidden test cases.</p>
      <div class="cp-sum"><span><b>${n}</b> of <b>${ALL.length}</b> solved</span><span>${['E','M','H'].map(k => `${LV[k]} ${ALL.filter(p => p.lvl === k && solved(p.id)).length}/${ALL.filter(p => p.lvl === k).length}`).join(' · ')}</span><span class="cp-bar"><i style="width:${(n / ALL.length * 100).toFixed(1)}%"></i></span></div>
      <div class="cp-filt" id="cpF"><button data-c="" class="on">All</button>${CATS.map(c => `<button data-c="${esc(c)}">${esc(c)}</button>`).join('')}<span></span><button data-l="E">Easy</button><button data-l="M">Medium</button><button data-l="H">Hard</button></div></section>
      <div class="cp-list" id="cpL"></div>`;
    let fc = '', fl = '';
    const draw = () => { $('#cpL').innerHTML = CATS.filter(c => !fc || c === fc).map(c => { const ps = ALL.filter(p => p.cat === c && (!fl || p.lvl === fl)); if (!ps.length) return '';
      return `<div class="cp-cat"><h3>${esc(c)} <small>${ps.filter(p => solved(p.id)).length}/${ps.length} solved</small></h3><div class="cp-grid">${ps.map(p => `<a class="cp-item${solved(p.id) ? ' done' : ''}" href="#${p.id}"><span class="cp-st"></span><span class="cp-t">${esc(p.t)}</span><span class="lv ${p.lvl}">${LV[p.lvl]}</span></a>`).join('')}</div></div>`; }).join(''); };
    $('#cpF').onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('c' in b.dataset) { fc = b.dataset.c; $('#cpF').querySelectorAll('[data-c]').forEach(x => x.classList.toggle('on', x === b)); } else { fl = fl === b.dataset.l ? '' : b.dataset.l; $('#cpF').querySelectorAll('[data-l]').forEach(x => x.classList.toggle('on', x.dataset.l === fl)); } draw(); };
    draw(); window.scrollTo({ top: 0 });
  }

  function probView(p) {
    const i = ALL.indexOf(p), prev = ALL[i - 1], next = ALL[i + 1];
    document.getElementById('crumbT').textContent = p.cat + ' › ' + p.t;
    $('#pv').innerHTML = `<div class="cp-nav"><a href="#" class="tb">← All problems</a><span></span>${prev ? `<a class="tb" href="#${prev.id}">← Prev</a>` : ''}${next ? `<a class="tb" href="#${next.id}">Next →</a>` : ''}</div>
    <div class="cp-wrap"><section class="cp-q card">
      <div class="cp-qh"><span class="lv ${p.lvl}">${LV[p.lvl]}</span><span class="cp-cat-t">${esc(p.cat)}</span><span style="flex:1"></span><button class="cp-mark${solved(p.id) ? ' on' : ''}" id="cpMark">${solved(p.id) ? '✓ Done' : '○ Mark as done'}</button></div>
      <h1>${esc(p.t)}</h1><p class="cp-desc">${esc(p.q)}</p>
      ${p.ex.map((e, k) => `<div class="cp-ex"><b>Example ${k + 1}</b><div><span>Input:</span> <code>${esc(e[0])}</code></div><div><span>Output:</span> <code>${esc(e[1])}</code></div></div>`).join('')}
      <div class="cp-hints">${p.hints.map((h, k) => `<details><summary>💡 Hint ${k + 1}</summary><p>${esc(h)}</p></details>`).join('')}</div>
      <div class="cp-solbox" id="cpSol" hidden></div>
    </section>
    <section class="cp-ed card">
      <div class="cp-tabs">${LANGS.map(([k, n]) => `<button data-l="${k}" class="${k === lang ? 'on' : ''}">${n}</button>`).join('')}<span></span><button id="cpReset" title="Reset to the starting template">↺ Reset</button><button class="cp-sbtn" id="cpShow">Show solution</button></div>
      <div class="cp-edw" id="cpEd"></div>
      <div class="cp-act"><span class="cp-ai" id="cpAI" hidden><button data-m="explain">✨ Explain</button><button data-m="steps">✨ Step by step</button><button data-m="alt">✨ Another way</button></span><span></span><button class="cp-run" id="cpRun" title="Ctrl + Enter">▶ Run</button><button class="cp-chk" id="cpChk">✓ Submit</button></div>
      <div class="cp-con">
      <div class="cp-out" id="cpOut" hidden><div class="cp-oh"><b id="cpOT">Output</b><span id="cpSt"></span></div><pre id="cpPre"></pre><div id="cpRes"></div></div>
      <div class="cp-aibox" id="cpAIB" hidden><div class="cp-oh"><b>✨ AI explanation</b><small>made by your browser's built-in AI</small><button class="cp-x" id="cpAIX">✕</button></div><div id="cpAIT"></div></div>
      </div>
      <p class="cp-note">Suggestions appear as you type (Ctrl + Space to open them). Ctrl + Enter runs. Your code is saved in this browser. First Java / C# run downloads the compiler once.</p>
    </section></div>`;
    const paintMark = () => { const b = $('#cpMark'), d = solved(p.id); b.classList.toggle('on', d); b.textContent = d ? '✓ Done' : '○ Mark as done'; b.title = d ? 'Click to mark as not done' : 'Mark this problem as done'; };
    $('#cpMark').onclick = () => { setDone(p.id, !solved(p.id)); paintMark(); }; paintMark(); paintSide();
    const out = $('#cpOut'), pre = $('#cpPre'), st = $('#cpSt'), res = $('#cpRes');
    const ed = window.CM.create($('#cpEd'), { doc: getCode(p, lang), lang, onChange: v => setCode(p, lang, v), onRun: () => go(false) });
    const ta = { get value() { return ed.value; }, set value(v) { ed.value = v; }, dispatchEvent() {} };
    const load = () => { ed.setLang(lang); ed.value = getCode(p, lang); $('#cpSol').hidden = true; };
    $('.cp-tabs').onclick = e => { const b = e.target.closest('[data-l]'); if (!b) return; lang = b.dataset.l; try { localStorage.setItem('cp_lang', lang); } catch (x) {} $('.cp-tabs').querySelectorAll('[data-l]').forEach(x => x.classList.toggle('on', x === b)); load(); out.hidden = true; };
    $('#cpReset').onclick = () => { if (!confirm('Reset your code to the starting template?')) return; try { localStorage.removeItem(codeKey(p.id, lang)); } catch (e) {} load(); };
    $('#cpShow').onclick = () => {
      const box = $('#cpSol'); if (!box.hidden) { box.hidden = true; return; }
      const code = C.solution(lang, p);
      const altCode = p.alt && p.alt[lang] && p.alt[lang] !== p.sol[lang] ? C.solution(lang, Object.assign({}, p, { sol: p.alt })) : '';
      box.innerHTML = `<div class="cp-sh"><b>Solution · ${LANGS.find(x => x[0] === lang)[1]}</b><span>${esc(p.big)}</span></div><p>${esc(p.why)}</p><pre class="cp-code">${hl(code, lang)}</pre><div class="cp-sb"><button id="cpCopy">Copy</button><button id="cpUse">Load into editor</button></div>${altCode ? `<details class="cp-alt"><summary>Short version (uses built-in functions)</summary><pre class="cp-code">${hl(altCode, lang)}</pre></details>` : ''}`;
      box.hidden = false; box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      $('#cpCopy').onclick = e => { navigator.clipboard && navigator.clipboard.writeText(code); e.target.textContent = 'Copied ✓'; };
      $('#cpUse').onclick = () => { if (ta.value !== C.starter(lang, p) && !confirm('Replace your code with the solution?')) return; ta.value = code; ta.dispatchEvent(new Event('input')); };
    };
    let busy = false;
    async function go(check) {
      if (busy) return; busy = true; out.hidden = false; res.innerHTML = ''; pre.textContent = ''; pre.className = '';
      $('#cpOT').textContent = check ? 'Checking against hidden tests' : 'Output'; st.innerHTML = '<span class="cp-spin"></span> Starting…';
      const btns = [$('#cpRun'), $('#cpChk')]; btns.forEach(b => b.disabled = true);
      const code = check ? C.driver(lang, p, ta.value) : ta.value;
      try {
        const r = await RUN[lang](code, m => { st.innerHTML = '<span class="cp-spin"></span> ' + esc(m); });
        const clean = r.out.split('\n').filter(l => !l.startsWith('@@R')).join('\n').replace(/\n+$/, '');
        if (!check) { pre.textContent = (clean || (r.err ? '' : '(no output — use print to show a value)')) + (r.err ? (clean ? '\n' : '') + r.err : ''); pre.className = r.err ? 'err' : ''; st.textContent = r.err ? 'Finished with an error' : 'Done'; }
        else {
          if (r.err && !r.out.includes('@@R')) { pre.textContent = r.err; pre.className = 'err'; st.textContent = 'Your code has an error — fix it and check again'; }
          else {
            const g = C.grade(p, r.out);
            if (g.error) { pre.textContent = g.error + (r.err ? '\n' + r.err : ''); pre.className = 'err'; st.textContent = 'Could not check'; }
            else {
              const pass = g.results.filter(x => x.ok).length; pre.textContent = clean ? 'Your prints:\n' + clean : ''; if (!clean) pre.hidden = true;
              st.innerHTML = g.ok ? `<b class="cp-pass">✓ All ${pass} tests passed — solved!</b>` : `<b class="cp-fail">${pass} of ${g.results.length} tests passed</b>`;
              res.innerHTML = `<table class="cp-tt"><tr><th></th><th>Input</th><th>Expected</th><th>Your result</th></tr>${g.results.map(x => `<tr class="${x.ok ? 'ok' : 'bad'}"><td>${x.ok ? '✓' : '✕'}</td><td>${esc(x.input)}</td><td><code>${esc(x.exp)}</code></td><td><code>${esc(x.got)}</code></td></tr>`).join('')}</table>`;
              if (g.ok) { markSolved(p.id); paintMark(); }
            }
          }
        }
      } catch (e) { pre.textContent = 'Could not run: ' + (e.message || e); pre.className = 'err'; st.textContent = 'Error'; }
      pre.hidden = !pre.textContent; btns.forEach(b => b.disabled = false); busy = false;
    }
    $('#cpRun').onclick = () => go(false); $('#cpChk').onclick = () => go(true);
    aiAvail().then(ok => {
      if (!ok || !$('#cpAI')) return; $('#cpAI').hidden = false;
      $('#cpAI').onclick = async e => {
        const b = e.target.closest('[data-m]'); if (!b) return; const box = $('#cpAIB'), t = $('#cpAIT'); box.hidden = false; t.className = 'busy'; t.innerHTML = '<span class="cp-spin"></span> Thinking…';
        const L = LANGS.find(x => x[0] === lang)[1], code = ta.value, ex = p.ex[0];
        const prompt = { explain: `Problem: ${p.q}\n\nHere is a ${L} solution:\n${code}\n\nExplain what this code does, part by part, in simple words for a beginner. If the code is still the empty template, explain the approach in plain words instead (no full code). Format: use short headings starting with ### , bullet points with - , **bold** for key words, and put code in \`\`\` blocks. Keep it short.`,
          steps: `Problem: ${p.q}\nExample input: ${ex[0]} (expected output ${ex[1]}).\n\nHere is a ${L} solution:\n${code}\n\nWalk through the code step by step with the example input. Show how the important variables change at each step in a short list. If the code is the empty template, walk through the idea instead. Format: use short headings starting with ### , bullet points with - , **bold** for key words, and put code in \`\`\` blocks. Keep it short.`,
          alt: `Problem: ${p.q}\n\nShow a different, simple way to solve it in ${L} (different from this one):\n${C.solution(lang, p)}\n\nGive the code first, then explain it in 3-5 short bullet points and say which approach is better and why. Format: use short headings starting with ### , bullet points with - , **bold** for key words, and put code in \`\`\` blocks. Keep it short.` }[b.dataset.m];
        try { await aiAsk(prompt, txt => { t.className = ''; t.innerHTML = md(txt); }); }
        catch (err) { t.className = 'err'; t.textContent = 'Your browser\'s AI assistant is still getting ready. Please try again in a minute.'; }
      };
      $('#cpAIX').onclick = () => { $('#cpAIB').hidden = true; };
    });
    window.scrollTo({ top: 0 });
  }

  function route() {
    const id = location.hash.slice(1); const p = ALL.find(x => x.id === id);
    p ? probView(p) : listView();
    document.querySelectorAll('.xs-item').forEach(a => a.classList.toggle('on', (a.getAttribute('href') || '') === '#' + (p ? p.id : '')));
    const xs = document.querySelector('.xs'); if (xs) xs.classList.remove('open');
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('storage', () => { if (!location.hash.slice(1)) listView(); });
  route();
})();
