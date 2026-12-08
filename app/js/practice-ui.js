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
    o.undone = o.undone || {}; if (on) { o.done['cp' + id] = Date.now(); delete o.undone['cp' + id]; } else { delete o.done['cp' + id]; o.undone['cp' + id] = Date.now(); } o.ts = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
    try { (window.parent && window.parent !== window && window.parent.cloudSave ? window.parent.cloudSave : window.cloudSave || (() => {}))(); } catch (e) {}
    paintSide();
  }
  const markSolved = id => setDone(id, true);
  const canSave = () => !!(window.ATLAS_FULL && window.ATLAS_FULL());
  function paintSide() {
    document.querySelectorAll('.xs-item[data-id]').forEach(a => {
      if (a.dataset.id === 'all') return; const d = solved(a.dataset.id);
      const pr = ALL.find(x => x.id === a.dataset.id), lk = !!pr && lockedP(pr);
      a.classList.toggle('is-lk', lk); let L = a.querySelector('.xs-lk');
      if (lk && !L) { L = document.createElement('span'); L.className = 'xs-lk'; L.title = 'Sign in to unlock'; L.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>'; a.appendChild(L); }
      if (!lk && L) L.remove();
      a.classList.toggle('cp-done', d);
      let k = a.querySelector('.cp-dk');
      if (!k && canSave()) { k = document.createElement('span'); k.className = 'cp-dk'; k.setAttribute('role', 'checkbox'); k.tabIndex = 0; a.appendChild(k); }
      if (k) { k.classList.toggle('on', d); k.setAttribute('aria-checked', d); k.title = d ? 'Done — click to mark as not done' : 'Mark as done'; k.innerHTML = d ? '✓' : ''; }
    });
  }
  const toggleFromList = id => { setDone(id, !solved(id)); if (!location.hash.slice(1)) listView(); else { const b = document.getElementById('cpMark'); if (b && location.hash.slice(1) === id) { const d = solved(id); b.classList.toggle('on', d); b.textContent = d ? '✓ Done' : '○ Mark as done'; } } };
  document.addEventListener('click', e => {
    const k = e.target.closest('.cp-dk'); if (k) { e.preventDefault(); e.stopPropagation(); const a = k.closest('.xs-item'); toggleFromList(a.dataset.id); return; }
    const c = e.target.closest('.cp-item .cp-st'); if (c && canSave()) { e.preventDefault(); e.stopPropagation(); toggleFromList(c.closest('.cp-item').getAttribute('href').slice(1)); }
  }, true);
  document.addEventListener('keydown', e => { const k = e.target.closest && e.target.closest('.cp-dk'); if (k && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); toggleFromList(k.closest('.xs-item').dataset.id); } });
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
  let AIok = null, AIkind = '';
  const has = async n => { try { return !!(self[n] && (await self[n].availability()) !== 'unavailable'); } catch (e) { return false; } };
  async function aiAvail() {
    if (AIok !== null) return AIok;
    AIkind = (await has('LanguageModel')) ? 'lm' : (await has('Writer')) ? 'wr' : (await has('Summarizer')) ? 'sum' : '';
    return (AIok = !!AIkind);
  }
  const TEACH = 'You are a patient programming teacher for beginners. Use simple English, short sentences and small examples. Never invent facts about the problem; use only the problem and code given.';
  async function stream(it, onText) { let acc = ''; for await (const ch of it) { acc = ch.startsWith(acc) ? ch : acc + ch; onText(acc); } return acc; }
  async function aiAsk(prompt, onText, raw) {
    if (AIkind === 'lm') {
      const s = await LanguageModel.create({ initialPrompts: [{ role: 'system', content: TEACH }] });
      try { if (s.promptStreaming) return await stream(s.promptStreaming(prompt), onText); const r = await s.prompt(prompt); onText(r); return r; } finally { s.destroy && s.destroy(); }
    }
    if (AIkind === 'wr') {
      const w = await Writer.create({ tone: 'neutral', format: 'markdown', length: 'medium', sharedContext: TEACH });
      try { if (w.writeStreaming) return await stream(w.writeStreaming(prompt), onText); const r = await w.write(prompt); onText(r); return r; } finally { w.destroy && w.destroy(); }
    }
    // Summarizer only (e.g. some Edge versions): summarise the problem + code as key points
    const sm = await Summarizer.create({ type: 'key-points', format: 'markdown', length: 'long', sharedContext: 'A beginner wants to understand this programming problem and code. Explain what the code does, step by step, in simple words.' });
    try { const txt = raw || prompt; if (sm.summarizeStreaming) return await stream(sm.summarizeStreaming(txt), onText); const r = await sm.summarize(txt); onText(r); return r; } finally { sm.destroy && sm.destroy(); }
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
      return `<div class="cp-cat"><h3>${esc(c)} <small>${ps.filter(p => solved(p.id)).length}/${ps.length} solved</small></h3><div class="cp-grid">${ps.map(p => `<a class="cp-item${solved(p.id) ? ' done' : ''}" href="#${p.id}"><span class="cp-st"></span><span class="cp-t">${esc(p.t)}</span>${lockedP(p) ? '<span title="Sign in to unlock">🔒</span>' : ''}<span class="lv ${p.lvl}">${LV[p.lvl]}</span></a>`).join('')}</div></div>`; }).join(''); };
    $('#cpF').onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('c' in b.dataset) { fc = b.dataset.c; $('#cpF').querySelectorAll('[data-c]').forEach(x => x.classList.toggle('on', x === b)); } else { fl = fl === b.dataset.l ? '' : b.dataset.l; $('#cpF').querySelectorAll('[data-l]').forEach(x => x.classList.toggle('on', x.dataset.l === fl)); } draw(); };
    draw(); window.scrollTo({ top: 0 });
  }

  const hsh = t => { let h = 2166136261; for (const c of t) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15; return h >>> 0; };
  /* guests can read and Run the free problems; Submit, Solution and the AI tutor ask for sign-in */
  function needSignIn(what) {
    if (canSave()) return false;
    let m = document.getElementById('cpGate'); if (m) m.remove();
    m = document.createElement('div'); m.id = 'cpGate';
    m.innerHTML = '<div class="cpg-card">' + window.lockBox('Sign in to ' + what, 'Running code is free. Sign in with Google to submit against hidden tests, see solutions, use the AI tutor and save your progress.') + '<button type="button" class="cpg-x">Not now</button></div>';
    document.body.appendChild(m);
    const close = () => m.remove();
    m.querySelector('.cpg-x').onclick = close; m.addEventListener('click', e => { if (e.target === m) close(); });
    return true;
  }
  const freeP = p => { const i = ALL.filter(x => x.cat === p.cat).indexOf(p); return i === 0 || (hsh('gx' + p.id) % 100) < 36; };
  const lockedP = p => !(window.ATLAS_FULL && window.ATLAS_FULL()) && !freeP(p);
  function probView(p) {
    if (lockedP(p)) { document.getElementById('crumbT').textContent = p.cat + ' › ' + p.t; $('#pv').innerHTML = '<div class="cp-nav"><a href="#" class="tb">← All problems</a></div>' + window.lockBox('Sign in to open this problem', 'Several problems in every category are free (look for the ones without a 🔒). Sign in with Google to unlock all ' + ALL.length + ' problems with the runnable editor, hidden tests and solutions.'); window.scrollTo({ top: 0 }); return; }
    const i = ALL.indexOf(p), prev = ALL[i - 1], next = ALL[i + 1];
    document.getElementById('crumbT').textContent = p.cat + ' › ' + p.t;
    const MX = '<button class="lc-ib lc-mx" title="Maximize (Esc to restore)">⛶</button>';
    $('#pv').innerHTML = `<div class="lc">
    <div class="lc-top"><a href="#" class="lc-b" title="All problems">☰ Problems</a><a class="lc-b${prev ? '' : ' off'}" href="${prev ? '#' + prev.id : '#'}" title="Previous">‹</a><a class="lc-b${next ? '' : ' off'}" href="${next ? '#' + next.id : '#'}" title="Next">›</a>
      <span class="lc-sp"></span><button class="lc-b cp-run" id="cpRun" title="Run (Ctrl + Enter)">▶ Run</button><button class="lc-b cp-chk" id="cpChk" title="Check against hidden tests">✓ Submit</button><span class="lc-sp"></span>
      <button class="lc-b lc-aib" id="cpAIo" title="Open the AI tutor">✨ AI tutor</button><button class="cp-mark" id="cpMark"></button></div>
    <div class="lc-body" id="lcB">
      <section class="lc-p" id="pD"><div class="lc-h"><div class="lc-tabs" id="dTabs"><button data-t="d" class="on">📄 Description</button><button data-t="s">💡 Solution</button></div><span class="lc-sp"></span>${MX}</div>
        <div class="lc-c" id="dC"><div id="dDesc">
          <h1 class="lc-t">${i + 1}. ${esc(p.t)}</h1><div class="cp-qh"><span class="lv ${p.lvl}">${LV[p.lvl]}</span><span class="lc-tag">${esc(p.cat)}</span></div>
          <p class="cp-desc">${esc(p.q)}</p>
          ${p.ex.map((e, k) => `<div class="lc-exh">Example ${k + 1}:</div><div class="cp-ex"><div><b>Input:</b> <code>${esc(e[0])}</code></div><div><b>Output:</b> <code>${esc(e[1])}</code></div></div>`).join('')}
          <div class="cp-hints">${p.hints.map((h, k) => `<details><summary>💡 Hint ${k + 1}</summary><p>${esc(h)}</p></details>`).join('')}</div></div>
          <div id="cpSol" hidden></div></div></section>
      <div class="lc-g v" data-g="l"></div>
      <div class="lc-col" id="lcCol">
        <section class="lc-p" id="pC"><div class="lc-h"><b class="lc-ttl">&lt;/&gt; Code</b><select id="cpLang" class="lc-sel">${LANGS.map(([k, n]) => `<option value="${k}"${k === lang ? ' selected' : ''}>${n}</option>`).join('')}</select><span class="lc-sp"></span><button class="lc-ib" id="cpReset" title="Reset to the starting template">↺</button>${MX}</div>
          <div class="cp-edw" id="cpEd"></div><div class="lc-ft"><span id="cpSaved">Saved</span><span class="lc-sp"></span><span>Ctrl + Space: suggestions · Ctrl + Enter: run</span></div></section>
        <div class="lc-g h" data-g="c"></div>
        <section class="lc-p" id="pT"><div class="lc-h"><div class="lc-tabs" id="tTabs"><button data-t="c" class="on">☑ Testcase</button><button data-t="r">&gt;_ Test Result</button></div><span class="lc-sp"></span>${MX}</div>
          <div class="lc-c"><div id="tCase">${p.ex.map((e, k) => `<div class="lc-case"><small>Case ${k + 1}</small><code>${esc(e[0])}</code><small>Expected</small><code>${esc(e[1])}</code></div>`).join('')}</div>
          <div id="cpOut" hidden><div class="cp-oh"><b id="cpOT">Output</b><span id="cpSt"></span></div><pre id="cpPre"></pre><div id="cpRes"></div></div>
          <p class="lc-empty" id="tEmpty" hidden>Press <b>▶ Run</b> or <b>✓ Submit</b> to see the result here.</p></div></section>
      </div>
      <div class="lc-g v" data-g="a"></div>
      <section class="lc-p" id="pA"><div class="lc-h"><b class="lc-ttl">✨ AI tutor</b><span class="lc-sp"></span>${MX}<button class="lc-ib" id="cpAIX" title="Close">✕</button></div>
        <div class="lc-c"><div class="cp-ai" id="cpAI"><button data-m="explain">Explain my code</button><button data-m="steps">Step by step</button><button data-m="alt">Another way</button></div>
          <div id="cpAIT" class="lc-aiempty">Pick an option above. Your browser's built-in AI reads this problem and your code, then explains it in simple words.</div></div></section>
    </div></div>`;
    const B = $('#lcB'), full = pn => { const on = !pn.classList.contains('full'); document.querySelectorAll('.lc-p.full').forEach(x => x.classList.remove('full')); pn.classList.toggle('full', on); document.body.classList.toggle('lc-fs', on); document.querySelectorAll('.lc-mx').forEach(x => x.textContent = x.closest('.lc-p.full') ? '🗗' : '⛶'); };
    B.addEventListener('click', e => { const m = e.target.closest('.lc-mx'); if (m) full(m.closest('.lc-p')); });
    if (!window.__lcEsc) { window.__lcEsc = 1; document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.lc-p.full').forEach(x => { x.classList.remove('full'); x.querySelector('.lc-mx').textContent = '⛶'; }); document.body.classList.remove('lc-fs'); }); }
    // resizable splitters
    const lsGet = (k, d) => { try { return +localStorage.getItem('lc_' + k) || d; } catch (e) { return d; } };
    const setV = (k, v) => { B.style.setProperty('--' + k, v + (k === 'ch' ? '%' : 'px')); try { localStorage.setItem('lc_' + k, v); } catch (e) {} };
    setV('lw', lsGet('lw', Math.round(B.clientWidth * 0.4))); setV('ch', lsGet('ch', 62)); setV('aw', lsGet('aw', 360));
    B.querySelectorAll('.lc-g').forEach(g => g.addEventListener('pointerdown', e => {
      e.preventDefault(); g.setPointerCapture(e.pointerId); g.classList.add('drag'); const r = B.getBoundingClientRect(), cr = $('#lcCol').getBoundingClientRect();
      const mv = ev => { const k = g.dataset.g;
        if (k === 'l') setV('lw', Math.max(260, Math.min(ev.clientX - r.left, r.width - 380)));
        else if (k === 'a') setV('aw', Math.max(260, Math.min(r.right - ev.clientX, r.width - 600)));
        else setV('ch', Math.max(20, Math.min(88, (ev.clientY - cr.top) / cr.height * 100))); };
      const up = () => { g.classList.remove('drag'); g.removeEventListener('pointermove', mv); g.removeEventListener('pointerup', up); };
      g.addEventListener('pointermove', mv); g.addEventListener('pointerup', up);
    }));
    const tab = (box, t) => box.querySelectorAll('button').forEach(x => x.classList.toggle('on', x.dataset.t === t));
    const showT = t => { tab($('#tTabs'), t); $('#tCase').hidden = t !== 'c'; const ran = !!B.dataset.ran; $('#cpOut').hidden = t !== 'r' || !ran; $('#tEmpty').hidden = t !== 'r' || ran; };
    $('#tTabs').onclick = e => { const b = e.target.closest('[data-t]'); if (b) showT(b.dataset.t); };
    const paintMark = () => { const b = $('#cpMark'), d = solved(p.id); b.classList.toggle('on', d); b.textContent = d ? '✓ Done' : '○ Mark as done'; b.title = d ? 'Click to mark as not done' : 'Mark this problem as done'; };
    $('#cpMark').onclick = () => { if (needSignIn('save your progress')) return; setDone(p.id, !solved(p.id)); paintMark(); }; paintMark(); paintSide();
    const out = $('#cpOut'), pre = $('#cpPre'), st = $('#cpSt'), res = $('#cpRes');
    let svT; const ed = window.CM.create($('#cpEd'), { doc: getCode(p, lang), lang, onChange: v => { setCode(p, lang, v); $('#cpSaved').textContent = 'Saving…'; clearTimeout(svT); svT = setTimeout(() => { const el = $('#cpSaved'); if (el) el.textContent = 'Saved'; }, 400); }, onRun: () => go(false) });
    const ta = { get value() { return ed.value; }, set value(v) { ed.value = v; }, dispatchEvent() {} };
    const solHTML = () => { const code = C.solution(lang, p), altCode = p.alt && p.alt[lang] && p.alt[lang] !== p.sol[lang] ? C.solution(lang, Object.assign({}, p, { sol: p.alt })) : '';
      return `<div class="cp-sh"><b>Solution · ${LANGS.find(x => x[0] === lang)[1]}</b><span>${esc(p.big)}</span></div><p>${esc(p.why)}</p><pre class="cp-code">${hl(code, lang)}</pre><div class="cp-sb"><button id="cpCopy">Copy</button><button id="cpUse">Load into editor</button></div>${altCode ? `<details class="cp-alt"><summary>Short version (uses built-in functions)</summary><pre class="cp-code">${hl(altCode, lang)}</pre></details>` : ''}`; };
    const showD = t => { tab($('#dTabs'), t); $('#dDesc').hidden = t !== 'd'; const box = $('#cpSol'); box.hidden = t !== 's'; if (t !== 's') return;
      const code = C.solution(lang, p); box.innerHTML = solHTML();
      $('#cpCopy').onclick = e => { navigator.clipboard && navigator.clipboard.writeText(code); e.target.textContent = 'Copied ✓'; };
      $('#cpUse').onclick = () => { if (ta.value !== C.starter(lang, p) && !confirm('Replace your code with the solution?')) return; ta.value = code; }; };
    $('#dTabs').onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; if (b.dataset.t === 's' && needSignIn('see the solution')) return; showD(b.dataset.t); };
    const load = () => { ed.setLang(lang); ed.value = getCode(p, lang); if (!$('#cpSol').hidden) showD('s'); };
    $('#cpLang').onchange = e => { lang = e.target.value; try { localStorage.setItem('cp_lang', lang); } catch (x) {} load(); };
    $('#cpReset').onclick = () => { if (!confirm('Reset your code to the starting template?')) return; try { localStorage.removeItem(codeKey(p.id, lang)); } catch (e) {} load(); };
    const openAI = on => { B.classList.toggle('ai', on); $('#cpAIo').classList.toggle('on', on); if (!on) { $('#pA').classList.remove('full'); document.body.classList.toggle('lc-fs', !!document.querySelector('.lc-p.full')); } };
    $('#cpAIo').onclick = () => { if (!B.classList.contains('ai') && needSignIn('use the AI tutor')) return; openAI(!B.classList.contains('ai')); };
    $('#cpAIX').onclick = () => openAI(false);
    let busy = false;
    async function go(check) {
      if (busy) return; busy = true; res.innerHTML = ''; st.innerHTML = '<span class="cp-spin"></span>'; B.dataset.ran = 1; showT('r'); pre.textContent = ''; pre.className = '';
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
    $('#cpRun').onclick = () => go(false); $('#cpChk').onclick = () => { if (!needSignIn('submit your answer')) go(true); };
    aiAvail().then(ok => {
      if (!$('#cpAI')) return; if (!ok) { $('#cpAI').hidden = true; $('#cpAIT').innerHTML = 'Your browser\'s built-in AI is not available here. It works in recent <b>Google Chrome</b> or <b>Microsoft Edge</b> on a computer. In Edge, open <code>edge://flags</code>, turn on <b>Prompt API for Phi mini</b>, restart Edge and come back.'; return; }
      $('#cpAI').onclick = async e => {
        const b = e.target.closest('[data-m]'); if (!b) return; const t = $('#cpAIT'); $('#cpAI').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); t.className = 'busy'; t.innerHTML = '<span class="cp-spin"></span> Thinking…';
        const L = LANGS.find(x => x[0] === lang)[1], code = ta.value, ex = p.ex[0];
        const prompt = { explain: `Problem: ${p.q}\n\nHere is a ${L} solution:\n${code}\n\nExplain what this code does, part by part, in simple words for a beginner. If the code is still the empty template, explain the approach in plain words instead (no full code). Format: use short headings starting with ### , bullet points with - , **bold** for key words, and put code in \`\`\` blocks. Keep it short.`,
          steps: `Problem: ${p.q}\nExample input: ${ex[0]} (expected output ${ex[1]}).\n\nHere is a ${L} solution:\n${code}\n\nWalk through the code step by step with the example input. Show how the important variables change at each step in a short list. If the code is the empty template, walk through the idea instead. Format: use short headings starting with ### , bullet points with - , **bold** for key words, and put code in \`\`\` blocks. Keep it short.`,
          alt: `Problem: ${p.q}\n\nShow a different, simple way to solve it in ${L} (different from this one):\n${C.solution(lang, p)}\n\nGive the code first, then explain it in 3-5 short bullet points and say which approach is better and why. Format: use short headings starting with ### , bullet points with - , **bold** for key words, and put code in \`\`\` blocks. Keep it short.` }[b.dataset.m];
        try { await aiAsk(prompt, txt => { t.className = ''; t.innerHTML = md(txt); }, `Problem: ${p.q}\n\n${L} code:\n${code}`); }
        catch (err) { t.className = 'err'; t.textContent = 'Your browser\'s AI assistant is still getting ready. Please try again in a minute.'; }
      };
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
