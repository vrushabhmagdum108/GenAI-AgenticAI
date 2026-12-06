/* guard.js — blocks casual saving: right-click menu, Ctrl/Cmd+S, Ctrl/Cmd+U, Ctrl/Cmd+P. Typing fields keep their normal menu. */
(function () {
  /* A saved copy ("Save page as…") opened from disk or another site shows only a notice, not the page. */
  const h = location.hostname, ok = /(^|\.)vrushabhmagdum108\.github\.io$/.test(h) || h === "localhost" || h === "127.0.0.1";
  if (!ok) {
    const kill = () => { document.documentElement.innerHTML = '<head><meta charset="utf-8"><title>GenAI Atlas</title></head><body style="margin:0;min-height:100vh;display:grid;place-items:center;font:16px system-ui,sans-serif;background:#f5f3ff;color:#1e1b4b;text-align:center"><div><h2>This saved copy does not work.</h2><p>Please open GenAI Atlas online:<br><a href="https://vrushabhmagdum108.github.io/GenAI-AgenticAI/">vrushabhmagdum108.github.io/GenAI-AgenticAI</a></p></div></body>'; };
    kill(); document.addEventListener("DOMContentLoaded", kill); window.addEventListener("load", kill); return;
  }
  try { document.documentElement.dataset.acc = localStorage.getItem("genai_atlas_ok") ? "full" : "guest"; } catch (e) {}
  let tm;
  const toast = () => {
    let t = document.getElementById("guardToast");
    if (!t) { t = document.createElement("div"); t.id = "guardToast"; t.textContent = "Saving is disabled on GenAI Atlas"; document.body.appendChild(t);
      const s = document.createElement("style"); s.textContent = "#guardToast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%) translateY(20px);z-index:99999;padding:10px 18px;border-radius:999px;background:#1e1b4b;color:#fff;font:600 13.5px system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.25);opacity:0;pointer-events:none;transition:.25s}#guardToast.on{opacity:1;transform:translateX(-50%) translateY(0)}@media print{html:not(.atlas-adm) body{display:none!important}}"; document.head.appendChild(s); }
    t.classList.add("on"); clearTimeout(tm); tm = setTimeout(() => t.classList.remove("on"), 1800);
  };
  const adm = () => window.__atlasAdmin === true;
  const editable = el => el && el.closest && el.closest("input,textarea,[contenteditable=''],[contenteditable=true],.cm-editor");
  document.addEventListener("contextmenu", e => { if (!adm() && !editable(e.target)) { e.preventDefault(); toast(); } }, true);
  document.addEventListener("keydown", e => {
    const k = (e.key || "").toLowerCase();
    if (!adm() && (e.ctrlKey || e.metaKey) && !e.altKey && (k === "s" || k === "u" || k === "p")) { e.preventDefault(); e.stopPropagation(); toast(); }
  }, true);
  window.addEventListener("beforeprint", () => { if (!adm()) toast(); });
  const ps = document.createElement("style"); ps.textContent = "@media print{html:not(.atlas-adm) body{display:none!important}}"; (document.head || document.documentElement).appendChild(ps);
})();
