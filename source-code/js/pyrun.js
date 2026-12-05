/* pyrun.js: editable, runnable Python code boxes for the Python notes track (Pyodide in a Web Worker). */
(function () {
  const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
  // packages that cannot run inside a browser
  const NO = new Set(["requests", "dotenv", "httpx", "aiohttp", "fastapi", "uvicorn", "openai", "anthropic", "mypy", "psycopg2", "pymongo", "flask", "django", "seaborn", "plotly", "streamlit"]);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const WORKER = `importScripts("${PYODIDE}pyodide.js");
let py=null;
self.onmessage=async e=>{
  const send=(t,v)=>self.postMessage({t,v});
  try{
    if(!py){send("st","Loading Python (first run takes a few seconds)…");py=await loadPyodide({indexURL:"${PYODIDE}"});}
    py.setStdout({batched:s=>send("out",s)});py.setStderr({batched:s=>send("err",s)});
    send("st","Loading packages…");await py.loadPackagesFromImports(e.data.code);
    py.globals.set("__inputs",py.toPy(e.data.inputs||[]));
    py.runPython("import builtins\\ndef __inp(prompt=''):\\n    v = __inputs.pop(0) if __inputs else ''\\n    print(str(prompt) + v)\\n    return v\\nbuiltins.input = __inp");
    send("st","Running…");await py.runPythonAsync(e.data.code);send("done","");
  }catch(err){let m=String(err.message||err);const i=m.indexOf('  File "<exec>"');if(i>=0)m="Traceback (most recent call last):\\n"+m.slice(i);send("err",m.trim());send("done","error");}
};`;
  let worker = null, busyBox = null;
  const getWorker = () => worker || (worker = new Worker(URL.createObjectURL(new Blob([WORKER], { type: "text/javascript" }))));
  const missing = src => [...new Set([...src.matchAll(/^\s*(?:from|import)\s+([A-Za-z_]\w*)/gm)].map(m => m[1]).filter(m => NO.has(m)))];
  // asyncio.run(...) cannot block inside the browser, so run the coroutine with top-level await instead
  const prep = src => src.replace(/^asyncio\.run\((.*)\)(\s*#.*)?$/gm, "await $1$2");

  function box(el, item) {
    const code = item.code, sh = item.kind === "sh", hasInput = /\binput\s*\(/.test(code);
    el.innerHTML = `<div class="code-card pyrun"><div class="ch"><span style="display:flex;gap:10px;align-items:center"><span class="dots"><i></i><i></i><i></i></span><span class="fname">${sh ? "Terminal (PowerShell)" : "Code Example · Python"}</span></span>
      <span class="rn-bar">${sh ? "" : '<button class="rn-btn pr-reset" title="Restore the original code">Reset</button><button class="rn-btn rn-run pr-run" title="Run (Ctrl+Enter)"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg><span>Run</span></button>'}<button class="copy pr-copy">Copy</button></span></div>
      ${sh ? `<pre class="code"><code>${window.highlightPython ? window.highlightPython(code) : esc(code)}</code></pre><div class="rn-note">These are terminal commands. Run them in PowerShell on your computer, not in the browser.</div>`
           : `<div class="rn-ed"><pre class="rn-hl" aria-hidden="true"></pre><textarea class="rn-ta" spellcheck="false" aria-label="Python code editor"></textarea></div>
      ${hasInput ? '<div class="pr-in"><label>Input values for <code>input()</code> — one per line</label><textarea rows="2" placeholder="Type what the user would enter, one value per line"></textarea></div>' : ""}
      <div class="rn-note" hidden></div>
      <div class="rn-out" hidden><div class="rn-oh"><span class="rn-dot"></span><b>Your output</b><span class="rn-st"></span><button class="rn-btn rn-x" title="Close">✕</button></div><pre class="rn-pre"></pre></div>`}</div>`;
    const q = s => el.querySelector(s), copy = q(".pr-copy");
    copy.onclick = () => { const t = sh ? code : q(".rn-ta").value; const ok = () => { copy.textContent = "Copied ✓"; setTimeout(() => copy.textContent = "Copy", 1400); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(ok, () => {}); else { const ta = document.createElement("textarea"); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); ok(); } catch (e) {} ta.remove(); } };
    if (sh) return;
    const ta = q(".rn-ta"), hl = q(".rn-hl"), out = q(".rn-out"), pre = q(".rn-pre"), st = q(".rn-st"), run = q(".pr-run"), note = q(".rn-note");
    const paint = () => { hl.innerHTML = (window.highlightPython ? window.highlightPython(ta.value) : esc(ta.value)) + "\n"; hl.scrollLeft = ta.scrollLeft; };
    const fit = () => { ta.style.height = "auto"; ta.style.height = ta.scrollHeight + 4 + "px"; paint(); };
    ta.value = code; requestAnimationFrame(fit);
    ta.addEventListener("input", fit); ta.addEventListener("scroll", () => { hl.scrollLeft = ta.scrollLeft; });
    ta.addEventListener("keydown", e => {
      if (e.key === "Tab") { e.preventDefault(); ta.setRangeText("    ", ta.selectionStart, ta.selectionEnd, "end"); fit(); }
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); go(); }
    });
    q(".pr-reset").onclick = () => { ta.value = code; fit(); };
    q(".rn-x").onclick = () => { out.hidden = true; };
    const miss = missing(code);
    if (miss.length) { note.hidden = false; note.innerHTML = `<b>This example needs <code>${miss.join("</code>, <code>")}</code>, which cannot run inside a browser.</b> Copy it and run it on your computer after installing it with pip. You can still run other examples here.`; }
    let timer = null;
    const setRun = on => { run.classList.toggle("stop", on); run.querySelector("span").textContent = on ? "Stop" : "Run"; q(".rn-dot").className = "rn-dot" + (on ? " on" : ""); };
    function go() {
      if (busyBox === el) { worker.terminate(); worker = null; busyBox = null; setRun(false); st.textContent = "Stopped"; clearTimeout(timer); return; }
      if (busyBox) { out.hidden = false; pre.textContent = "Another example is still running. Stop it first."; return; }
      const src = ta.value, m = missing(src);
      out.hidden = false; pre.textContent = ""; pre.classList.remove("err");
      if (m.length) { pre.textContent = "This code imports " + m.join(", ") + ", which cannot run in the browser. Run it on your computer."; pre.classList.add("err"); st.textContent = ""; return; }
      const inp = q(".pr-in textarea"), inputs = inp && inp.value.trim() ? inp.value.split("\n") : [];
      busyBox = el; setRun(true); const t0 = performance.now(); st.textContent = "Starting…";
      const w = getWorker();
      w.onmessage = ({ data: { t, v } }) => {
        if (busyBox !== el) return;
        if (t === "st") st.textContent = v;
        else if (t === "out") pre.textContent += v + "\n";
        else if (t === "err") { pre.textContent += v + "\n"; pre.classList.add("err"); }
        else if (t === "done") { busyBox = null; setRun(false); clearTimeout(timer); st.textContent = (v ? "Error" : "Finished") + " in " + ((performance.now() - t0) / 1000).toFixed(1) + "s"; if (!pre.textContent.trim()) pre.textContent = "(no output)"; }
      };
      w.onerror = () => { busyBox = null; setRun(false); st.textContent = "Could not start Python. Check your internet connection."; };
      clearTimeout(timer); timer = setTimeout(() => { if (busyBox === el) { go(); st.textContent = "Stopped after 60 s (possible endless loop)"; } }, 60000);
      w.postMessage({ code: prep(src), inputs });
    }
    run.onclick = go;
  }
  window.PyRun = { mount(root, codes) { root.querySelectorAll(".pyc").forEach(el => box(el, codes[+el.dataset.i])); } };
})();
