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

/* Guest nudge: after ~6 minutes of active browsing without signing in, ask the visitor to sign in.
   "Maybe later" brings it back after another 5 minutes. Runs only in the top window, never inside the embedded pages. */
(function () {
  if (window.top !== window) return;
  const G = 'atlas_gtime', FIRST = 5 * 60e3, AGAIN = 10 * 60e3;
  const isGuest = () => { try { return !!localStorage.getItem('atlas_guest') && !localStorage.getItem('genai_atlas_ok'); } catch (e) { return false; } };
  const get = k => { try { return +localStorage.getItem(k) || 0; } catch (e) { return 0; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  let open = false;
  function signIn() {
    try { if (window.atlasSignIn) return window.atlasSignIn(); } catch (e) {}
    location.href = (location.pathname.indexOf('/pages/') >= 0 ? '../' : '') + 'index.html';
  }
  function show() {
    if (open || document.getElementById('gNudge')) return; open = true;
    const d = document.createElement('div'); d.id = 'gNudge';
    d.innerHTML = '<div class="gn-card" role="dialog" aria-modal="true" aria-labelledby="gnT"><div class="gn-ic">👋</div><h3 id="gnT">Enjoying GenAI Atlas?</h3>'
      + '<p>Sign in with Google to unlock every lesson, all 8 live projects and 110 coding problems — and to save your progress, bookmarks and notes.</p>'
      + '<button type="button" class="gn-go">Sign in with Google</button><button type="button" class="gn-later">Maybe later</button></div>';
    const st = document.createElement('style');
    st.textContent = '#gNudge{position:fixed;inset:0;z-index:99990;display:grid;place-items:center;background:rgba(10,12,28,.55);backdrop-filter:blur(4px);padding:16px;animation:gnf .25s ease}@keyframes gnf{from{opacity:0}}'
      + '.gn-card{max-width:420px;width:100%;text-align:center;padding:28px 24px 20px;border-radius:20px;background:var(--panel,#fff);color:var(--text,#111);border:1px solid var(--line2,#ddd);box-shadow:0 24px 70px rgba(0,0,0,.35);font-family:var(--sans,system-ui,sans-serif)}'
      + '.gn-ic{font-size:36px}.gn-card h3{margin:8px 0 6px;font-size:21px}.gn-card p{margin:0 0 18px;color:var(--muted,#666);font-size:14.5px;line-height:1.6}'
      + '.gn-go{display:block;width:100%;padding:12px;border:0;border-radius:12px;background:var(--grad,linear-gradient(90deg,#7c3aed,#2563eb));color:#fff;font:700 15px inherit;font-family:inherit;cursor:pointer}'
      + '.gn-later{margin-top:8px;padding:8px 14px;border:0;background:none;color:var(--muted,#666);font:600 13.5px inherit;font-family:inherit;cursor:pointer}';
    d.appendChild(st); document.body.appendChild(d);
    const close = () => { d.remove(); open = false; set(G, 0); set('atlas_gnext', AGAIN); };
    d.querySelector('.gn-go').onclick = () => { d.remove(); open = false; set(G, 0); set('atlas_gnext', AGAIN); signIn(); };
    d.querySelector('.gn-later').onclick = close;
    d.addEventListener('click', e => { if (e.target === d) close(); });
    document.addEventListener('keydown', function k(e) { if (e.key === 'Escape' && document.getElementById('gNudge')) { close(); document.removeEventListener('keydown', k); } });
  }
  setInterval(() => {
    if (!isGuest()) { const n = document.getElementById('gNudge'); if (n) { n.remove(); open = false; } return; }
    if (document.hidden || open) return;
    const t = get(G) + 15e3; set(G, t);
    if (t >= (get('atlas_gnext') || FIRST)) show();
  }, 15e3);
})();
