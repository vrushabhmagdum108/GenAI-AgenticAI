/* shell.js: builds the shared sidebar. Set window.XS = {tab:'projects'|'syllabus', course:'...', nav:[{group,items:[{label,href,on}]}], into:'#id'(optional)} before this script. */
(function(){
const X=window.XS||{};const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const logo='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle cx="5" cy="6" r="2.4"/><circle cx="19" cy="6" r="2.4"/><circle cx="12" cy="18" r="2.4"/><path d="M7.2 7.2 10.6 16M16.8 7.2 13.4 16M7.4 6h9.2"/></svg>';
const tabs=[['genai','../index.html#genai','GenAI'],['agentic','../index.html#agentic','Agentic AI'],['projects','projects.html','Projects'],['syllabus','syllabus.html','Syllabus']];
let n=0;
const html=`<div class="xs-brand"><div class="xs-logo">${logo}</div><div><h2>AI Visual Learning</h2><small>Smart Loan Approval System</small></div></div>
<div class="xs-tracks">${tabs.map(([k,h,t])=>`<a href="${h}"${k===X.tab?' class="on"':''}>${t}</a>`).join('')}</div>
<div class="xs-course">${X.course||''}</div>
${(X.nav||[]).map((g,gi)=>`<div class="xs-mod"><span>${esc(g.tag||('S'+(gi+1)))}</span>${esc(g.group)}</div>`+g.items.map(it=>`<a class="xs-item${it.on?' on':''}" href="${it.href}"${it.id?` data-id="${it.id}"`:''}><span class="n">${String(++n).padStart(2,'0')}</span><span>${esc(it.label)}</span></a>`).join('')).join('')}`;
function mount(){
  if(X.into){const host=document.querySelector(X.into);if(!host)return;let b=host.querySelector(':scope>.xs');if(b)return;b=document.createElement('div');b.className='xs xs-in';b.innerHTML=html;host.prepend(b);return;}
  document.body.classList.add('xs-page');
  const a=document.createElement('aside');a.className='xs';a.innerHTML=html;document.body.prepend(a);
  const m=document.createElement('button');m.className='xs-menu';m.setAttribute('aria-label','Menu');m.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#cdd5f3" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
  const s=document.createElement('div');s.className='xs-scrim';document.body.append(m,s);
  m.onclick=()=>{a.classList.add('open');s.classList.add('show');};s.onclick=()=>{a.classList.remove('open');s.classList.remove('show');};
}
mount();
if(X.into){new MutationObserver(mount).observe(document.querySelector(X.into)||document.body,{childList:true});}
window.XS_HTML=html;
})();
