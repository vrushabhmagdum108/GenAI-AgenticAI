/* theme.js: theme switcher. The choice is saved in this browser and in the user's account, and stays until the user picks another. */
(function () {
  const KEY = "genai_theme";
  const THEMES = [
    ["midnight", "Midnight", "Classic dark blue", "linear-gradient(135deg,#060a17 45%,#5b8cff 45% 72%,#9b6bff 72%)"],
    ["aurora", "Aurora Night", "Colourful dark", "linear-gradient(135deg,#070b1d 45%,#43e97b 45% 64%,#38f9d7 64% 82%,#c471f5 82%)"],
    ["mint", "Mint Fresh", "Colourful fresh light", "linear-gradient(135deg,#f3fbf8 45%,#10b981 45% 64%,#06b6d4 64% 82%,#8b5cf6 82%)"],
    ["breeze", "Ocean Breeze", "Warm cream light", "linear-gradient(135deg,#fbf3e6 45%,#06b6d4 45% 64%,#3b82f6 64% 82%,#8b5cf6 82%)"],
    ["cream", "Warm Cream", "Soft cream, peach & violet", "linear-gradient(135deg,#fbf8f3 45%,#0f766e 45% 64%,#1d4ed8 64% 82%,#6d28d9 82%)"],
    ["lavender", "Soft Lavender", "Light lilac, violet & pink", "linear-gradient(135deg,#f7f5ff 45%,#6d28d9 45% 64%,#a21caf 64% 82%,#0369a1 82%)"],
    ["neon", "Neon Night", "Black + neon", "linear-gradient(135deg,#050505 45%,#a3ff12 45% 72%,#22f0ff 72%)"]
  ];
  const get = () => { try { return localStorage.getItem(KEY) || "midnight"; } catch (e) { return "midnight"; } };
  function apply(t, fromCloud) {
    if (!THEMES.some(x => x[0] === t)) t = "midnight";
    if (!fromCloud) {                       // the user picked a theme: remember when and for whom
      const at = Date.now();
      try { localStorage.setItem(KEY + "_at", at); localStorage.setItem(KEY + "_uid", window.__themeUid || ""); } catch (e) {}
      if (window.saveThemeCloud) window.saveThemeCloud(t, at);
    }
    if (t === "midnight") delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t;
    try { localStorage.setItem(KEY, t); } catch (e) {}
    document.querySelectorAll(".th-opt").forEach(b => b.classList.toggle("on", b.dataset.t === t));
  }
  apply(get(), true);
  window.setTheme = apply;
  window.addEventListener("storage", e => { if (e.key === KEY) apply(e.newValue || "midnight", true); });

  window.themeButton = function () {
    const wrap = document.createElement("div"); wrap.className = "th-wrap";
    wrap.innerHTML = `<button class="th-btn" aria-label="Change theme" aria-expanded="false" title="Change theme"><i></i></button>
      <div class="th-pop" hidden><h6>Theme</h6>${THEMES.map(t => `<button class="th-opt" data-t="${t[0]}"><span class="th-sw" style="background:${t[3]}"></span><span><b>${t[1]}</b><small>${t[2]}</small></span><svg class="th-ok" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 12l5 5L20 7"/></svg></button>`).join("")}</div>`;
    const btn = wrap.querySelector(".th-btn"), pop = wrap.querySelector(".th-pop");
    const close = () => { pop.hidden = true; btn.setAttribute("aria-expanded", "false"); };
    btn.onclick = e => {
      e.stopPropagation(); const open = pop.hidden;
      document.querySelectorAll(".u-pop").forEach(p => p.hidden = true);
      pop.hidden = !open; btn.setAttribute("aria-expanded", open);
    };
    pop.onclick = e => { const o = e.target.closest(".th-opt"); if (o) { apply(o.dataset.t); close(); } e.stopPropagation(); };
    document.addEventListener("click", e => { if (!wrap.contains(e.target)) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
    pop.querySelectorAll(".th-opt").forEach(b => b.classList.toggle("on", b.dataset.t === get()));
    return wrap;
  };
})();
