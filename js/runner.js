/* runner.js: edit and run each topic's Python code in the browser (Pyodide, in a Web Worker). */
(function () {
  const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
  // modules that work in the browser (Pyodide ships numpy, pandas, scikit-learn, pyyaml)
  const OK = new Set(["numpy", "sklearn", "pandas", "yaml", "re", "collections", "math", "random", "json", "itertools", "string",
    "difflib", "statistics", "functools", "time", "datetime", "textwrap", "heapq", "bisect", "operator", "typing", "dataclasses", "hashlib", "sqlite3",
    "asyncio", "pydantic", "requests", "uuid", "copy", "os", "sys", "io", "enum", "abc", "pprint", "contextlib", "logging", "warnings", "typing_extensions", "urllib",
    "langgraph", "langchain_core", "langchain_text_splitters"]);   // LangGraph + LangChain core run in the browser from vendor/pywheels
  const WHEELS = ["anyio-4.16.0-py3-none-any.whl", "h11-0.16.0-py3-none-any.whl", "httpcore-1.0.9-py3-none-any.whl", "httpx-0.29.0-py3-none-any.whl", "jsonpatch-1.48-py3-none-any.whl", "jsonpointer-3.12-py3-none-any.whl", "langchain_core-0.3.79-py3-none-any.whl", "langchain_text_splitters-0.3.11-py3-none-any.whl", "langgraph-0.6.11-py3-none-any.whl", "langgraph_checkpoint-2.1.2-py3-none-any.whl", "langgraph_prebuilt-0.6.5-py3-none-any.whl", "langgraph_sdk-0.2.9-py3-none-any.whl", "langsmith-0.4.37-py3-none-any.whl", "requests_toolbelt-1.0.0-py2.py3-none-any.whl", "sniffio-1.3.1-py3-none-any.whl", "tenacity-9.2.1-py3-none-any.whl"].map(f => new URL("vendor/pywheels/" + f, document.baseURI).href);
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
    if (!miss.length && /\bbuilder\b/.test(original) && !/\bbuilder\s*=/.test(original)) miss.push("the graph built in the previous lesson");
    runBtn.disabled = miss.length > 0;
    runBtn.title = miss.length ? "Needs " + miss.join(", ") + " (not available in the browser)" : "Run this code in your browser";
    note.hidden = !miss.length;
    note.innerHTML = miss.length && miss[0].startsWith("the graph") ? `<b>This code continues the example from the previous lesson</b>, so it cannot run on its own here. The expected output below is from a real run.` : miss.length ? `<b>Run in browser is not available for this topic.</b> It needs <code>${miss.join("</code>, <code>")}</code>, which cannot run inside a browser. Copy the code and run it on your computer — the expected output below is from a real run.` : "";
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
  const SETUP = "\nimport sys, types, pickle, time as _t, os as _os, uuid as _uuid\n# ormsgpack and uuid_utils are compiled libraries with no browser build: small pure-Python stand-ins\nm = types.ModuleType(\"ormsgpack\")\nclass Ext:\n    def __init__(self, code, data): self.code, self.data = code, data\nm.Ext = Ext; m.MsgpackEncodeError = Exception; m.MsgpackDecodeError = Exception\nfor n in [\"OPT_NON_STR_KEYS\",\"OPT_PASSTHROUGH_DATACLASS\",\"OPT_PASSTHROUGH_DATETIME\",\"OPT_PASSTHROUGH_ENUM\",\"OPT_PASSTHROUGH_UUID\",\"OPT_REPLACE_SURROGATES\",\"OPT_SERIALIZE_NUMPY\",\"OPT_SERIALIZE_PYDANTIC\",\"OPT_PASSTHROUGH_TUPLE\",\"OPT_DATETIME_AS_TIMESTAMP_EXT\",\"OPT_UTC_Z\",\"OPT_NAIVE_UTC\",\"OPT_OMIT_MICROSECONDS\",\"OPT_PASSTHROUGH_SUBCLASS\",\"OPT_PASSTHROUGH_BIG_INT\"]:\n    setattr(m, n, 0)\nm.packb = lambda obj, default=None, option=None: pickle.dumps(obj)\nm.unpackb = lambda data, ext_hook=None, option=None: pickle.loads(data)\nsys.modules[\"ormsgpack\"] = m\nuu = types.ModuleType(\"uuid_utils\"); uc = types.ModuleType(\"uuid_utils.compat\"); _last = [0, 0]\ndef uuid7(timestamp=None, nanos=None):\n    ms = int(timestamp * 1000 + (nanos or 0) // 1_000_000) if timestamp is not None else _t.time_ns() // 1_000_000\n    if ms <= _last[0]: ms = _last[0]; _last[1] += 1\n    else: _last[0] = ms; _last[1] = int.from_bytes(_os.urandom(2), \"big\") & 0x3FF\n    v = (ms & ((1 << 48) - 1)) << 80 | 0x7 << 76 | (_last[1] & 0xFFF) << 64 | 0b10 << 62 | int.from_bytes(_os.urandom(8), \"big\") & ((1 << 62) - 1)\n    return _uuid.UUID(int=v)\nuc.uuid7 = uu.uuid7 = uuid7; uu.compat = uc; uu.UUID = uc.UUID = _uuid.UUID\nsys.modules[\"uuid_utils\"] = uu; sys.modules[\"uuid_utils.compat\"] = uc\n# the browser cannot start threads: run \"parallel\" work one task at a time\nimport concurrent.futures as _cf, concurrent.futures.thread as _cft\nclass _SyncExecutor(_cf.Executor):\n    def __init__(self, *a, **k): pass\n    def submit(self, fn, /, *args, **kwargs):\n        f = _cf.Future()\n        try: f.set_result(fn(*args, **kwargs))\n        except BaseException as e: f.set_exception(e)\n        return f\n    def shutdown(self, wait=True, *, cancel_futures=False): pass\n_cf.ThreadPoolExecutor = _cft.ThreadPoolExecutor = _SyncExecutor\n# the browser event loop does not accept context= in create_task\ntry:\n    from pyodide.webloop import WebLoop as _WL\n    _ct = _WL.create_task\n    def _create_task(self, coro, *, name=None, context=None):\n        if context is None: return _ct(self, coro, name=name)\n        async def _run(): return await coro\n        return context.run(_ct, self, _run(), name=name)\n    _WL.create_task = _create_task\nexcept Exception: pass\nimport micropip\nawait micropip.install(list(WHEELS), deps=False)\nimport langgraph.graph.state as _gs\n_add = _gs.StateGraph.add_node\ndef _add_node(self, *a, **k):\n    if \"retry_policy\" in k: k[\"retry\"] = k.pop(\"retry_policy\")\n    return _add(self, *a, **k)\n_gs.StateGraph.add_node = _add_node\n";
  let worker = null, busy = false, timer = null;
  const WORKER = `importScripts("${PYODIDE}pyodide.js");
let py=null;
const SETUP=${JSON.stringify(SETUP)};
self.onmessage=async e=>{
  const send=(t,v)=>self.postMessage({t,v});
  try{
    if(!py){send("st","Loading Python (first run takes a few seconds)…");py=await loadPyodide({indexURL:"${PYODIDE}"});}
    py.setStdout({batched:s=>send("out",s)});py.setStderr({batched:s=>send("err",s)});
    let code=e.data.code;
    if(/^\\s*(from|import)\\s+(langgraph|langchain_core|langchain_text_splitters)\\b/m.test(code)){
      if(!self.lgReady){send("st","Loading LangGraph (first run takes about 20 s)…");
        await py.loadPackage(["micropip","pydantic","xxhash","orjson","pyyaml","packaging","typing-extensions","requests","zstandard"]);
        py.globals.set("WHEELS",py.toPy(e.data.wheels));await py.runPythonAsync(SETUP);self.lgReady=true;}
      if(/cosine|embedding|vectorstore|VectorStore|numpy/.test(code))await py.loadPackage("numpy");
      code=code.replace(/^(\\s*)asyncio\\.run\\((.*)\\)\\s*$/gm,"$1await $2");
    }
    send("st","Loading packages…");await py.loadPackagesFromImports(code);
    send("st","Running…");await py.runPythonAsync(code);send("done","");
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
    w.postMessage({ code: src, wheels: WHEELS });
  }
  runBtn.onclick = run;
})();
