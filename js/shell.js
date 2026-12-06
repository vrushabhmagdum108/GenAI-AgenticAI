/* shell.js: builds the shared sidebar. Set window.XS = {tab:'projects'|'syllabus', course:'...', nav:[{group,items:[{label,href,on}]}], into:'#id'(optional)} before this script. */
(function(){
const X=window.XS||{};const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const logo='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle cx="5" cy="6" r="2.4"/><circle cx="19" cy="6" r="2.4"/><circle cx="12" cy="18" r="2.4"/><path d="M7.2 7.2 10.6 16M16.8 7.2 13.4 16M7.4 6h9.2"/></svg>';
const EMB=(()=>{try{return window.top!==window&&!!window.parent.atlasNav;}catch(e){return false;}})();
if(EMB) document.documentElement.classList.add('embedded');
const tabs=[['genai','../index.html#genai','GenAI'],['agentic','../index.html#agentic','Agentic AI'],['python','../index.html#python','Python'],['projects','../index.html#projects','Projects'],['syllabus','../index.html#syllabus','Syllabus'],['roadmap','../index.html#roadmap','Roadmap'],['practice','../index.html#practice','Practice']];
document.addEventListener('click',e=>{if(!EMB)return;const a=e.target.closest('a[href]');if(!a)return;const h=a.getAttribute('href');
  if(a.closest('.xs-tracks')){e.preventDefault();const k=tabs.find(t=>t[1]===h);if(k)window.parent.atlasNav(k[0]);return;}
  if(/^(\.\.\/)?index\.html#/.test(h)){e.preventDefault();window.parent.location.hash=h.split('#')[1];}},true);
let n=0;
const html=`<div class="xs-brand"><div class="xs-logo">${logo}</div><div style="flex:1;min-width:0"><h2>GenAI Atlas</h2><small>Generative AI &amp; Agentic AI</small></div>${X.into?"":`<button class="sb-col" id="xsCol" aria-label="Collapse sidebar" title="Collapse sidebar"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16M15 10l-2 2 2 2"/></svg></button>`}</div>
<div class="xs-tracks">${tabs.map(([k,h,t])=>`<a href="${h}"${k===X.tab?' class="on"':''}>${t}</a>`).join('')}</div>
<div class="xs-course">${X.course||''}</div>
${(X.nav||[]).map((g,gi)=>`<div class="xs-mod"><span>${esc(g.tag||('S'+(gi+1)))}</span>${esc(g.group)}</div>`+g.items.map(it=>`<a class="xs-item${it.on?' on':''}" href="${it.href}"${it.id?` data-id="${it.id}"`:''}><span class="n">${String(++n).padStart(2,'0')}</span><span>${esc(it.label)}</span></a>`).join('')).join('')}`;
function mount(){
  if(X.into){const host=document.querySelector(X.into);if(!host)return;let b=host.querySelector(':scope>.xs');if(b)return;b=document.createElement('div');b.className='xs xs-in';b.innerHTML=html;host.prepend(b);return;}
  document.body.classList.add('xs-page');
  const a=document.createElement('aside');a.className='xs';a.innerHTML=html;document.body.prepend(a);
  const m=document.createElement('button');m.className='xs-menu';m.setAttribute('aria-label','Menu');m.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#cdd5f3" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
  const s=document.createElement('div');s.className='xs-scrim';document.body.append(m,s);
  const desk=()=>matchMedia('(min-width:901px)').matches;
  const setOff=o=>{document.body.classList.toggle('xs-off',o);try{localStorage.setItem('genai_sb_off',o?'1':'')}catch(e){}};
  try{if(localStorage.getItem('genai_sb_off'))setOff(true);}catch(e){}
  a.querySelector('#xsCol').onclick=()=>setOff(true);
  m.onclick=()=>{if(desk()){setOff(false);return;}a.classList.add('open');s.classList.add('show');};s.onclick=()=>{a.classList.remove('open');s.classList.remove('show');};
}
mount();
if(X.into){new MutationObserver(mount).observe(document.querySelector(X.into)||document.body,{childList:true});}
window.XS_HTML=html;
})();
/* collapsible groups in every shared sidebar (Projects, Project list, Syllabus): click a group heading to fold it,
   and use "Collapse all / Expand all" at the top. Everything starts expanded. */
(function(){
  const groupOf = h => { const out = []; let n = h.nextElementSibling; while (n && !n.classList.contains("xs-mod") && !n.classList.contains("xs-ctl") && !n.querySelector(".xs-mod")) { out.push(n); n = n.nextElementSibling; } return out; };
  const setG = (h, c) => { h.classList.toggle("collapsed", c); h.setAttribute("aria-expanded", !c); groupOf(h).forEach(e => e.classList.toggle("xs-hide", c)); };
  function enhance() {
    document.querySelectorAll(".xs, .lab-nav, .xs-sub").forEach(box => {
      const heads = [...box.querySelectorAll(":scope > .xs-mod")];
      heads.forEach(h => { if (h.dataset.cl) return; h.dataset.cl = "1"; h.setAttribute("role", "button"); h.tabIndex = 0; h.setAttribute("aria-expanded", "true");
        h.insertAdjacentHTML("beforeend", '<svg class="xs-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>');
        h.onclick = () => setG(h, !h.classList.contains("collapsed"));
        h.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); h.onclick(); } }; });
      if (heads.length && !document.querySelector(".xs-ctl")) {
        const bar = document.createElement("div"); bar.className = "xs-ctl";
        bar.innerHTML = '<button type="button" data-a="c">Collapse all</button><button type="button" data-a="e">Expand all</button>';
        bar.onclick = e => { const b = e.target.closest("button"); if (!b) return; document.querySelectorAll(".xs .xs-mod, .lab-nav .xs-mod, .xs-sub .xs-mod").forEach(h => h.dataset.cl && setG(h, b.dataset.a === "c")); };
        heads[0].before(bar);
      }
    });
  }
  enhance();
  new MutationObserver(() => enhance()).observe(document.body, { childList: true, subtree: true });
})();
