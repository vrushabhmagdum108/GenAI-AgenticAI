/* guard.js — blocks casual saving: right-click menu, Ctrl/Cmd+S, Ctrl/Cmd+U, Ctrl/Cmd+P. Typing fields keep their normal menu. */
(function () {
  let tm;
  const toast = () => {
    let t = document.getElementById("guardToast");
    if (!t) { t = document.createElement("div"); t.id = "guardToast"; t.textContent = "Saving is disabled on GenAI Atlas"; document.body.appendChild(t);
      const s = document.createElement("style"); s.textContent = "#guardToast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%) translateY(20px);z-index:99999;padding:10px 18px;border-radius:999px;background:#1e1b4b;color:#fff;font:600 13.5px system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.25);opacity:0;pointer-events:none;transition:.25s}#guardToast.on{opacity:1;transform:translateX(-50%) translateY(0)}@media print{body{display:none!important}}"; document.head.appendChild(s); }
    t.classList.add("on"); clearTimeout(tm); tm = setTimeout(() => t.classList.remove("on"), 1800);
  };
  const editable = el => el && el.closest && el.closest("input,textarea,[contenteditable=''],[contenteditable=true],.cm-editor");
  document.addEventListener("contextmenu", e => { if (!editable(e.target)) { e.preventDefault(); toast(); } }, true);
  document.addEventListener("keydown", e => {
    const k = (e.key || "").toLowerCase();
    if ((e.ctrlKey || e.metaKey) && !e.altKey && (k === "s" || k === "u" || k === "p")) { e.preventDefault(); e.stopPropagation(); toast(); }
  }, true);
  window.addEventListener("beforeprint", toast);
  const ps = document.createElement("style"); ps.textContent = "@media print{body{display:none!important}}"; (document.head || document.documentElement).appendChild(ps);
})();
