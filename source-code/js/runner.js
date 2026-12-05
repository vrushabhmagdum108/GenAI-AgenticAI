/* runner.js: edit and run each topic's Python code in the browser (Pyodide, in a Web Worker). */
(function () {
  const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
  // modules that work in the browser (Pyodide ships numpy, pandas, scikit-learn, pyyaml)
  const OK = new Set(["numpy", "sklearn", "pandas", "yaml", "re", "collections", "math", "random", "json", "itertools", "string",
    "difflib", "statistics", "functools", "time", "datetime", "textwrap", "heapq", "bisect", "operator", "typing", "dataclasses", "hashlib", "sqlite3"]);
  const codeEl = document.getElementById("code"), card = codeEl && codeEl.closest(".code-card");
  if (!card) return;

  // ---- UI ----
  const head = card.querySelector(".ch"), copyBtn = document.getElementById("copyBtn");
  const bar = document.createElement("span"); bar.className = "rn-bar";
  bar.innerHTML = '<button class="rn-btn" id="rnEdit" title="Edit the code">Edit</button><button class="rn-btn" id="rnReset" hidden>Reset</button><button class="rn-btn rn-run" id="rnRun"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg><span>Run</span></button>';
  copyBtn.parentNode.insertBefore(bar, copyBtn);
  bar.appendChild(copyBtn);
  const pre = codeEl.parentElement;
  const ta = document.createElement("textarea"); ta.className = "rn-ta"; ta.spellcheck = false; ta.hidden = true;
  const ed = document.createElement("div"); ed.className = "rn-ed"; ed.hidden = true;
  const hl = document.createElement("pre"); hl.className = "rn-hl"; hl.setAttribute("aria-hidden", "true");
  ed.append(hl, ta); ta.hidden = false; pre.after(ed);
  const paint = () => { hl.innerHTML = window.highlightPython(ta.value) + "\n"; hl.scrollLeft = ta.scrollLeft; };
  ta.addEventListener("scroll", () => { hl.scrollLeft = ta.scrollLeft; });
  const out = document.createElement("div"); out.className = "rn-out"; out.hidden = true;
  out.innerHTML = '<div class="rn-oh"><span class="rn-dot"></span><b>Your output</b><span class="rn-st"></span><button class="rn-btn rn-x" title="Close">✕</button></div><pre class="rn-pre"></pre>';
  ed.after(out);
  const note = document.createElement("div"); note.className = "rn-note"; note.hidden = true; ed.after(note);
  const $ = s => card.querySelector(s), runBtn = $("#rnRun"), editBtn = $("#rnEdit"), resetBtn = $("#rnReset"), oPre = out.querySelector(".rn-pre"), oSt = out.querySelector(".rn-st");
  out.querySelector(".rn-x").onclick = () => { out.hidden = true; };

  let original = "", editing = false;
  const fit = () => { ta.style.height = "auto"; ta.style.height = ta.scrollHeight + 4 + "px"; paint(); };
  const missing = src => [...new Set([...src.matchAll(/^\s*(?:from|import)\s+([A-Za-z_][\w]*)/gm)].map(m => m[1]).filter(m => !OK.has(m)))];
  function refresh() {
    original = codeEl.textContent; editing = false; ed.hidden = true; pre.hidden = false; resetBtn.hidden = true; editBtn.textContent = "Edit"; out.hidden = true;
    const miss = missing(original);
    runBtn.disabled = miss.length > 0;
    runBtn.title = miss.length ? "Needs " + miss.join(", ") + " (not available in the browser)" : "Run this code in your browser";
    note.hidden = !miss.length;
    note.innerHTML = miss.length ? `<b>Run in browser is not available for this topic.</b> It needs <code>${miss.join("</code>, <code>")}</code>, which cannot run inside a browser. Copy the code and run it on your computer — the expected output below is from a real run.` : "";
  }
  new MutationObserver(refresh).observe(codeEl, { childList: true });
  refresh();

  editBtn.onclick = () => {
    editing = !editing;
    if (editing) { if (!ta.value || resetBtn.hidden) ta.value = original; ed.hidden = false; pre.hidden = true; fit(); ta.focus(); editBtn.textContent = "View"; resetBtn.hidden = false; }
    else { ed.hidden = true; pre.hidden = false; editBtn.textContent = "Edit"; }
  };
  resetBtn.onclick = () => { ta.value = original; fit(); };
  ta.addEventListener("input", fit);
  ta.addEventListener("keydown", e => {
    if (e.key === "Tab") { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText("    ", s, ta.selectionEnd, "end"); fit(); }
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); run(); }
  });

  // ---- Python worker ----
  let worker = null, busy = false, timer = null;
  const WORKER = `importScripts("${PYODIDE}pyodide.js");
let py=null;
self.onmessage=async e=>{
  const send=(t,v)=>self.postMessage({t,v});
  try{
    if(!py){send("st","Loading Python (first run takes a few seconds)…");py=await loadPyodide({indexURL:"${PYODIDE}"});}
    py.setStdout({batched:s=>send("out",s)});py.setStderr({batched:s=>send("err",s)});
    send("st","Loading packages…");await py.loadPackagesFromImports(e.data.code);
    send("st","Running…");await py.runPythonAsync(e.data.code);send("done","");
  }catch(err){let m=String(err.message||err);const i=m.indexOf('  File "<exec>"');if(i>=0)m="Traceback (most recent call last):\\n"+m.slice(i);send("err",m.trim());send("done","error");}
};`;
  function getWorker() { if (!worker) worker = new Worker(URL.createObjectURL(new Blob([WORKER], { type: "text/javascript" }))); return worker; }
  function setRunning(on) {
    busy = on; runBtn.classList.toggle("stop", on);
    runBtn.querySelector("span").textContent = on ? "Stop" : "Run";
    out.querySelector(".rn-dot").className = "rn-dot" + (on ? " on" : "");
  }
  function run() {
    if (busy) { worker.terminate(); worker = null; setRunning(false); oSt.textContent = "Stopped"; clearTimeout(timer); return; }
    if (runBtn.disabled) return;
    const src = editing || !resetBtn.hidden ? ta.value : original;
    const miss = missing(src);
    out.hidden = false; oPre.textContent = ""; oPre.classList.remove("err");
    if (miss.length) { oPre.textContent = "This code imports " + miss.join(", ") + ", which cannot run in the browser."; oPre.classList.add("err"); oSt.textContent = ""; return; }
    setRunning(true); const t0 = performance.now(); oSt.textContent = "Starting…";
    const w = getWorker();
    w.onmessage = ({ data: { t, v } }) => {
      if (t === "st") oSt.textContent = v;
      else if (t === "out") oPre.textContent += v + "\n";
      else if (t === "err") { oPre.textContent += v + "\n"; oPre.classList.add("err"); }
      else if (t === "done") { setRunning(false); clearTimeout(timer); oSt.textContent = (v ? "Error" : "Finished") + " in " + ((performance.now() - t0) / 1000).toFixed(1) + "s"; if (!oPre.textContent.trim()) oPre.textContent = "(no output)"; }
    };
    w.onerror = () => { setRunning(false); oSt.textContent = "Could not start Python. Check your internet connection."; };
    clearTimeout(timer); timer = setTimeout(() => { if (busy) { run(); oSt.textContent = "Stopped after 60 s (possible endless loop)"; } }, 60000);
    w.postMessage({ code: src });
  }
  runBtn.onclick = run;
})();
