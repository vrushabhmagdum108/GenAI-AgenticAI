/* fullscreen.js: watch the animated workflow full screen (like a video player). Esc or the button exits. */
(function () {
  const btn = document.getElementById("bFull"), card = btn && btn.closest(".anim-card");
  if (!card) return;
  const ICON_IN = '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', ICON_OUT = '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>';
  const native = () => document.fullscreenElement || document.webkitFullscreenElement;
  function setUI(on) {
    card.classList.toggle("is-full", on);
    document.body.classList.toggle("anim-full-open", on);
    btn.querySelector("svg").innerHTML = on ? ICON_OUT : ICON_IN;
    btn.querySelector("span").textContent = on ? "Exit full screen" : "Full screen";
    btn.title = on ? "Exit full screen (Esc)" : "Full screen (F)";
    btn.setAttribute("aria-label", btn.title);
  }
  function enter() {
    const rq = card.requestFullscreen || card.webkitRequestFullscreen;
    if (rq) { try { const r = rq.call(card); if (r && r.catch) r.catch(() => { card.classList.add("anim-max"); setUI(true); }); return; } catch (e) {} }
    card.classList.add("anim-max"); setUI(true);   // fallback (e.g. iPhone): fill the window
  }
  function exit() {
    if (native()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
    card.classList.remove("anim-max"); setUI(false);
  }
  const toggle = () => (card.classList.contains("is-full") ? exit() : enter());
  btn.addEventListener("click", toggle);
  ["fullscreenchange", "webkitfullscreenchange"].forEach(ev => document.addEventListener(ev, () => {
    const on = native() === card; card.classList.remove("anim-max"); setUI(on);
  }));
  document.addEventListener("keydown", e => {
    if (e.target.closest && e.target.closest("input,textarea,select,[contenteditable]")) return;
    if (e.key === "Escape" && card.classList.contains("anim-max")) exit();
    if ((e.key === "f" || e.key === "F") && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); toggle(); }
  });
})();
