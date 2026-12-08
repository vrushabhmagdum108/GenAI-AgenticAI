/* =====================================================================
   app.js — navigation, topic rendering, progress, keyboard shortcuts
   ===================================================================== */
(function(){
const TRACKS=window.TRACKS, Player=window.Player;
let track='genai', TOPICS=[], MODULES=[];
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ICON={   // Lucide-style outline icons (inline, no network needed)
  help:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  bank:'<path d="M3 21h18"/><path d="M5 21V10"/><path d="M19 21V10"/><path d="M9 21V10"/><path d="M15 21V10"/><path d="M12 3 3 8h18z"/>',
  book:'<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>',
  list:'<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/>',
  layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/>',
  scale:'<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>'
};
const ic=n=>`<svg class="icon" viewBox="0 0 24 24">${ICON[n]}</svg>`;

const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
let visited=new Set();
/* done marks: shared with the Syllabus tracker page (same localStorage key and topic ids) */
const DKEY='genai_syllabus137_v1';
const did=n=>(track==='genai'?'t':track==='python'?'py':'lg')+n;
function doneMap(){try{return (JSON.parse(localStorage.getItem(DKEY)||'{}').done)||{};}catch(e){return {};}}
function isDone(n){return !!doneMap()[did(n)];}
function setDone(n,v){try{const o=JSON.parse(localStorage.getItem(DKEY)||'{}');o.done=o.done||{};const k=did(n);o.undone=o.undone||{};if(v){o.done[k]=Date.now();delete o.undone[k];}else{delete o.done[k];o.undone[k]=Date.now();}o.ts=Date.now();localStorage.setItem(DKEY,JSON.stringify(o));}catch(e){} if(window.cloudSave)window.cloudSave(); updateNav(current); paintDone();}
function paintDone(){const d=isDone(current),b=$('#doneBtn'),c=$('#doneCard');
  if(b){b.classList.toggle('on',d);b.querySelector('.lbl').textContent=d?'Completed':'Mark as done';b.setAttribute('aria-pressed',d);}
  if(c){c.classList.toggle('on',d);c.querySelector('b').textContent=d?'Topic completed':'Finished this topic?';c.querySelector('p').textContent=d?'It is ticked in your Syllabus tracker. Click again to undo.':'Mark it as done. It is saved here and in your Syllabus tracker.';c.querySelector('button span').textContent=d?'Completed':'Mark as done';}}
window.addEventListener('storage',e=>{if(e.key===DKEY){updateNav(current);paintDone();}});
window.addEventListener('progress-remote',()=>{updateNav(current);paintDone();});
let current=1;
function setTrack(k){
  if(!TRACKS[k]) k='genai';
  track=k; const t=TRACKS[k]; TOPICS=t.topics; MODULES=t.modules;
  document.body.classList.toggle('notes',!!t.notes);
  visited=new Set(store.get(t.store,[])); store.set('ai_last_track',k);
  document.querySelectorAll('#tracks button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
  $('#course').innerHTML='Course: <b>'+esc(t.course)+'</b> · '+TOPICS.length+' topics';
  $('#stepLbl').textContent=t.stepLabel;
  buildNav();
  const sb=$('#sidebar'); if(sb) sb.scrollTop=store.get('ai_sbscroll_'+k,0);
}
(function(){ const sb=document.getElementById('sidebar'); if(!sb) return; let t=null;
  sb.addEventListener('scroll',()=>{ clearTimeout(t); t=setTimeout(()=>store.set('ai_sbscroll_'+track,Math.round(sb.scrollTop)),120); },{passive:true});
  window.addEventListener('pagehide',()=>store.set('ai_sbscroll_'+track,Math.round(sb.scrollTop)));
})();
/* Projects and Syllabus open inside the app (kept loaded), so switching tabs never reloads the page */
const PV='&v='+(window.ATLAS_BUILD||'1');const PAGES={projects:'pages/projects.html?embed=1'+PV,syllabus:'pages/syllabus.html?embed=1'+PV,roadmap:'pages/roadmap.html?embed=1'+PV,practice:'pages/practice.html?embed=1'+PV}, frames={};
let page=null;
function showPage(p){
  if(!frames[p]){ const f=document.createElement('iframe'); f.className='pageframe'; f.title=p; f.allow='fullscreen'; f.allowFullscreen=true; f.src=PAGES[p]; document.body.appendChild(f); frames[p]=f; }
  Object.entries(frames).forEach(([k,f])=>f.classList.toggle('on',k===p));
  page=p; document.body.classList.add('pagemode');
  if(location.hash!=='#'+p){ try{history.replaceState(null,'','#'+p);}catch(e){} }
}
function hidePage(){ page=null; document.body.classList.remove('pagemode'); Object.values(frames).forEach(f=>f.classList.remove('on')); }
window.atlasNav=dest=>{
  closeMenu();
  if(PAGES[dest]){ showPage(dest); return; }
  if(!TRACKS[dest]) return;
  const was=page; hidePage();
  if(dest!==track){ store.set('ai_sbscroll_'+track,Math.round($('#sidebar').scrollTop)); setTrack(dest); go(store.get('ai_last_'+dest,1)); window.scrollTo({top:0}); }
  else if(was) go(current);
};
document.querySelectorAll('#tracks button').forEach(b=>b.onclick=()=>window.atlasNav(b.dataset.k||b.dataset.p));

/* ---------- sidebar ---------- */

/* ---------- access: full (approved) / guest / pending — some lessons stay free ---------- */
const ACC=()=>{const h=document.documentElement; if(!h.dataset.acc){let ok=null; try{ok=localStorage.getItem('genai_atlas_ok');}catch(e){} h.dataset.acc=ok?'full':'guest';} return h.dataset.acc;};
function ORD(){const o=MODULES.flatMap(m=>m.topics);return o.length===TOPICS.length?o:TOPICS.map((_,i)=>i+1);}
function pos(n){const i=ORD().indexOf(n);return i<0?n:i+1;}
function stepN(n,d){const o=ORD(),i=o.indexOf(n);const j=i<0?n-1+d:i+d;return j>=0&&j<o.length?(i<0?j+1:o[j]):null;}
window.__pos=n=>pos(n);
function isFree(n){const t=TOPICS[n-1]; if(!t||t.capstone) return false; const m=MODULES[t.module]; const i=m.topics.indexOf(n), L=m.topics.length; return i<2||(L>=5&&i===Math.floor(L/2));}
function isLocked(n){return ACC()!=='full'&&!isFree(n);}
function nextFree(n){for(let k=n+1;k<=TOPICS.length;k++) if(isFree(k)) return k; for(let k=1;k<n;k++) if(isFree(k)) return k; return 1;}
function paintAccess(){
  const a=ACC(); let bar=$('#accBar');
  if(a==='full'){ if(bar) bar.remove(); return; }
  if(!bar){ bar=document.createElement('div'); bar.id='accBar'; $('#content').prepend(bar); }
  bar.className='accbar '+a;
  bar.innerHTML=a==='pending'
    ?'<span class="ab-ic">⏳</span><span><b>Waiting for admin approval.</b> Free lessons are open now — locked lessons unlock automatically once you are approved.</span>'
    :'<span class="ab-ic">🔓</span><span><b>Free preview.</b> Some lessons are open — sign in to unlock all 389 lessons, your dashboard and notes.</span><button type="button" class="ab-btn">Sign in with Google</button>';
  const b=bar.querySelector('.ab-btn'); if(b) b.onclick=()=>window.atlasSignIn&&window.atlasSignIn();
}
function paintLock(n){
  const L=isLocked(n); document.body.classList.toggle('lockv',L);
  let w=$('#lockWall'); if(!L){ if(w) w.remove(); return; }
  if(!w){ w=document.createElement('div'); w.id='lockWall'; $('#cards').after(w); }
  const p=ACC()==='pending', nf=nextFree(n), t=TOPICS[nf-1];
  w.innerHTML=`<div class="lw-sk" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="lw-box"><div class="lw-ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></div>
    <h3>${p?'Unlocks after approval':'Sign in to unlock this lesson'}</h3>
    <p>${p?'Your account is waiting for the admin to approve it. This lesson opens automatically as soon as you are approved.':'This lesson is part of the full course. Sign in with Google to unlock all 389 lessons, the Python runner, your dashboard, bookmarks and notes.'}</p>
    ${p?'':'<button type="button" class="lw-btn">Sign in with Google</button>'}
    <a href="#${track}/t${nf}" class="lw-free">Open a free lesson: ${esc((t.badge?t.badge+' ':'')+t.title)} →</a></div>`;
  const b=w.querySelector('.lw-btn'); if(b) b.onclick=()=>window.atlasSignIn&&window.atlasSignIn();
}
window.atlasState=()=>({track,TOPICS,MODULES,current,isLocked,isDone,go});
window.addEventListener('atlas-access',()=>{ if(!TOPICS) return; buildNav(); go(current); });
function buildNav(){
  const nav=$('#nav'); nav.innerHTML='';
  const col=new Set();               // every module starts expanded on each visit
  const saveCol=()=>{};
  const bar=document.createElement('div'); bar.className='mod-ctl';
  bar.innerHTML='<button type="button" data-a="c">Collapse all</button><button type="button" data-a="e">Expand all</button>';
  bar.onclick=e=>{const a=e.target.closest('button');if(!a)return;nav.querySelectorAll('.mod').forEach((d,i)=>{d.classList.toggle('collapsed',a.dataset.a==='c');d.querySelector('.mod-h').setAttribute('aria-expanded',a.dataset.a!=='c');if(a.dataset.a==='c')col.add(i);else col.delete(i);});saveCol();};
  nav.appendChild(bar);
  MODULES.forEach((m,mi)=>{
    const d=document.createElement('div'); d.className='mod'+(m.advanced?' adv':'')+(col.has(mi)?' collapsed':'');
    d.innerHTML=`<div class="mod-h" role="button" tabindex="0" aria-expanded="${!col.has(mi)}" title="Show or hide topics"><span>${m.tag||'M'+(mi+1)}</span>${esc(m.name)}${m.advanced?'<i class="adv-tag">ADVANCED</i>':''}<button type="button" class="mod-map" title="Open module map" aria-label="Open module map"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/></svg></button><svg class="mod-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></div>`;
    const hd=d.querySelector('.mod-h'), tog=()=>{const c=d.classList.toggle('collapsed');hd.setAttribute('aria-expanded',!c);if(c)col.add(mi);else col.delete(mi);saveCol();};
    hd.onclick=e=>{if(e.target.closest('.mod-map')){e.stopPropagation();if(window.openMap)window.openMap(mi);return;}tog();}; hd.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tog();}};
    m.topics.forEach(n=>{
      const t=TOPICS[n-1], b=document.createElement('button');
      b.className='nav-item'+(isLocked(n)?' locked':(ACC()!=='full'&&isFree(n)?' free':'')); b.dataset.n=n;
      b.innerHTML=`<span class="n${t.badge?' nb':''}">${t.badge||String(pos(n)).padStart(2,'0')}</span><span class="tt">${esc(t.title)}${t.capstone?'<i class="cap-tag">FINAL</i>':''}</span>${isLocked(n)?'<span class="lk" title="Locked"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></span>':''}<span class="dk" role="checkbox" tabindex="0" title="Mark as done" aria-label="Mark ${esc(t.title)} as done"></span>`;
      b.onclick=e=>{if(e.target.closest('.dk')){e.stopPropagation();setDone(n,!isDone(n));return;}go(n);closeMenu();window.scrollTo({top:0});};
      b.querySelector('.dk').onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();e.stopPropagation();setDone(n,!isDone(n));}};
      d.appendChild(b);
    });
    nav.appendChild(d);
  });
}
(function(){ // "Back to top" button for the long sidebar list
  const sb=document.getElementById('sidebar'); if(!sb) return;
  const b=document.createElement('button'); b.type='button'; b.className='sb-top'; b.title='Back to top'; b.setAttribute('aria-label','Back to top');
  b.innerHTML='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg><span>Back to top</span>';
  b.onclick=()=>sb.scrollTo({top:0,behavior:'smooth'});
  sb.appendChild(b);
  const upd=()=>b.classList.toggle('show',sb.scrollTop>400); sb.addEventListener('scroll',upd,{passive:true}); upd();
})();
function updateNav(cur){
  const dm=doneMap();let dn=0;
  document.querySelectorAll('.nav-item').forEach(b=>{const n=+b.dataset.n,d=!!dm[did(n)];if(d)dn++; b.classList.toggle('active',n===cur); b.classList.toggle('visited',visited.has(n)); b.classList.toggle('done',d); const k=b.querySelector('.dk'); if(k){k.setAttribute('aria-checked',d);k.title=d?'Completed (click to undo)':'Mark as done';}});
  $('#progTxt').textContent=`${dn} / ${TOPICS.length}`;
  $('#progBar').style.width=(dn/TOPICS.length*100)+'%';
  const a=document.querySelector('.nav-item.active'), sb=$('#sidebar');
  if(a){const md=a.closest('.mod');if(md&&md.classList.contains('collapsed')){md.classList.remove('collapsed');md.querySelector('.mod-h').setAttribute('aria-expanded','true');}}
  // the sidebar keeps the user's own scroll position (no automatic jumping to the selected topic)
}
window.closeMenuX=()=>closeMenu();
function closeMenu(){ $('#sidebar').classList.remove('open'); $('#scrim').classList.remove('show'); }
const DESK=()=>matchMedia('(min-width:901px)').matches;
function setSb(off){ document.querySelector('.app').classList.toggle('sb-off',off); try{localStorage.setItem('genai_sb_off',off?'1':'')}catch(e){} }
try{ if(localStorage.getItem('genai_sb_off')) setSb(true); }catch(e){}
$('#sbCol').onclick=()=>setSb(true);
$('#menuBtn').onclick=()=>{ if(DESK()){ setSb(false); return; } $('#sidebar').classList.add('open'); $('#scrim').classList.add('show'); };
$('#scrim').onclick=closeMenu;

/* ---------- topic page ---------- */
function go(n){
  n=Math.max(1,Math.min(TOPICS.length,n)); current=n;
  const t=TOPICS[n-1], mod=MODULES[t.module];
  visited.add(n); store.set(TRACKS[track].store,[...visited]); store.set('ai_last_'+track,n);
  const hh='#'+track+'/t'+n; if(location.hash!==hh){ try{ history.replaceState(null,'',hh); }catch(e){ location.hash=hh.slice(1); } }
  document.body.classList.toggle('cap',!!t.capstone);
  $('#crumb').innerHTML=`${esc(TRACKS[track].name)} &nbsp;›&nbsp; ${esc(TRACKS[track].course)} &nbsp;›&nbsp; <b>Topic ${pos(n)} of ${TOPICS.length}</b>`;
  const flag=t.capstone?'<span class="flag cap">Final project</span>':mod.advanced?'<span class="flag adv">Advanced</span>':'';
  const NOTES=!!TRACKS[track].notes;
  $('#topicHead').innerHTML=`<div class="hero fade"><div class="badge${NOTES?' nb':''}">${t.badge||String(pos(n)).padStart(2,'0')}</div><div><div class="kicker">${NOTES?esc(mod.tag.replace('T','Topic ')):'Module '+(t.module+1)} · ${esc(mod.name)}${flag}</div><h1>${esc(t.title)}</h1></div></div>`;
  if(NOTES){ const pn=$('#pyNotes'); pn.innerHTML=t.html; pn.querySelectorAll('[data-ic]').forEach(e=>e.innerHTML=ic(e.dataset.ic)); if(window.PyRun) window.PyRun.mount(pn,t.codes); }
  else {
  const li=a=>a.map(x=>`<li>${x}</li>`).join('');
  const nli=a=>a.map(x=>{const n=(t.notes||[]).find(k=>x.startsWith(k[0]));return `<li>${x}${n?`<span class="pnote">${n[1]}</span>`:''}</li>`;}).join('');
  $('#cards').innerHTML=(t.bigpic?`<div class="card bigpic wide"><div class="ch"><span class="ic">${ic('target')}</span>${t.bigpic.k||'Big picture'} <small>${t.bigpic.title}</small></div><ul>${t.bigpic.pts.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:'')+
    `<div class="card what wide"><div class="ch"><span class="ic">${ic('help')}</span>What is it?</div>`+
      `<div class="defs-wrap"><span class="lab">Definition${t.definition.length>1?'s':''}</span>${t.definition.map(d=>`<div class="defn"><b class="term">${d.term}</b><p>${d.text}</p>${Array.isArray(d.pts)&&d.pts.length?`<ul class="dpts">${d.pts.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}</div>`).join('')}</div>`+
      `<div class="simple"><span>In simple words</span>${Array.isArray(t.explain)?`<ul class="spts">${li(t.explain)}</ul>`:`<p>${t.explain}</p>`}</div></div>`+
    `<div class="card traits"><div class="ch"><span class="ic">${ic('list')}</span>Key characteristics</div>${t.traits.map(g=>(g.group?`<div class="tgroup">${g.group}</div>`:'')+`<ul>${nli(g.items)}</ul>`).join('')}</div>`+
    `<div class="card why"><div class="ch"><span class="ic">${ic('target')}</span>Why is it used?</div><ul>${nli(t.why)}</ul></div>`+
    (t.pros?`<div class="card pros wide"><div class="ch"><span class="ic">${ic('scale')}</span>Advantages &amp; Disadvantages</div><div class="pc"><div class="pcol adv"><div class="ph2">Advantages</div><ul>${li(t.pros.adv)}</ul></div><div class="pcol dis"><div class="ph2">Disadvantages</div><ul>${li(t.pros.dis)}</ul></div></div></div>`:'')+
    (t.types?`<div class="card types wide"><div class="ch"><span class="ic">${ic('layers')}</span>Types &amp; which one is best</div><p class="tintro">${t.types.intro}</p><div class="tscroll"><table class="ttable"><thead><tr><th>Type</th><th>How it works</th><th>Result on our example</th><th>Best for</th></tr></thead><tbody>${t.types.rows.map(r=>`<tr class="${r[4]?'best':''}"><td><b>${r[0]}</b>${r[4]?'<span class="bestb">★ BEST</span>':''}</td><td>${r[1]}</td><td class="res">${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</tbody></table></div><div class="rec"><span>Recommendation</span><p>${t.types.best}</p></div></div>`:'');
  $('#example').innerHTML=`<div class="card ex"><div class="ch"><span class="ic">${ic('bank')}</span>Practical example <small>Smart Loan Approval System</small></div><ol>${t.example.map(x=>`<li>${x}</li>`).join('')}</ol>${t.exp?`<div class="exshow"><span class="lab2">What this example shows</span><ul>${li(t.exp)}</ul></div>`:''}</div>`;
  if(t.terms) $('#example').insertAdjacentHTML('beforeend',`<div class="card terms"><div class="ch"><span class="ic">${ic('help')}</span>Key terms in simple words</div><div class="tgrid">${t.terms.map(x=>`<div class="tm"><b>${x.term}</b><p>${x.text}</p></div>`).join('')}</div></div>`);
  if(t.deep) $('#example').insertAdjacentHTML('beforeend',`<div class="card deep"><div class="ch"><span class="ic">${ic('book')}</span>Deeper explanation <small>${t.deep.title}</small></div>${t.deep.intro?`<p class="dintro">${t.deep.intro}</p>`:''}<ol class="dsteps">${t.deep.steps.map(x=>`<li>${x}</li>`).join('')}</ol>${t.deep.note?`<div class="dnote">${t.deep.note}</div>`:''}</div>`);
  $('#code').innerHTML=window.highlightPython(t.code);
  $('#output').textContent=t.output||'';
  $('#outBox').style.display=t.output?'':'none';
  $('#fname').textContent=t.capstone?'loan_approval_system.py':'example.py';
  $('#takeaway').textContent=t.takeaway;
  }
  if(window.IVPrep) window.IVPrep(NOTES?null:t);
  const pN=stepN(n,-1), nN=stepN(n,1), prev=pN?TOPICS[pN-1]:null, next=nN?TOPICS[nN-1]:null;
  $('#doneSlot').innerHTML=`<div class="donecard" id="doneCard"><span class="dci"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span><div><b></b><p></p></div><button class="dcb"><span></span></button></div>`;
  $('#doneCard').querySelector('.dcb').onclick=()=>setDone(current,!isDone(current));
  $('#pager').innerHTML=(prev?`<button class="pg" data-go="${pN}"><small>← Previous topic</small><span>${esc(prev.title)}</span></button>`:'')+
                        (next?`<button class="pg next" data-go="${nN}"><small>Next topic →</small><span>${esc(next.title)}</span></button>`:'');
  document.querySelectorAll('.pg').forEach(b=>b.onclick=()=>{go(+b.dataset.go);window.scrollTo({top:0,behavior:'smooth'});});
  $('#tbPrev').disabled=!prev; $('#tbNext').disabled=!next;
  updateNav(n);
  paintDone(); paintAccess(); paintLock(n);
  if(!NOTES) Player.load(t); else if(Player.pause) Player.pause();
}
$('#doneBtn').onclick=()=>setDone(current,!isDone(current));
$('#tbPrev').onclick=()=>{const x=stepN(current,-1);if(x)go(x);window.scrollTo({top:0});};
$('#tbNext').onclick=()=>{const x=stepN(current,1);if(x)go(x);window.scrollTo({top:0});};
$('#copyBtn').onclick=()=>{
  const txt=TOPICS[current-1].code, b=$('#copyBtn');
  const done=()=>{b.textContent='Copied ✓';setTimeout(()=>b.textContent='Copy',1400);};
  const fallback=()=>{const ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done();}catch(e){}ta.remove();};
  if(navigator.clipboard&&window.isSecureContext) navigator.clipboard.writeText(txt).then(done,fallback); else fallback();
};

/* ---------- controls ---------- */
$('#bPlay').onclick=()=>Player.toggle();
$('#bNext').onclick=()=>{Player.pause();Player.next();};
$('#bPrev').onclick=()=>Player.prev();
$('#bReset').onclick=()=>Player.reset(false);
$('#speed').onchange=e=>{Player.speed=+e.target.value;};
document.addEventListener('keydown',e=>{
  if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  if(TRACKS[track].notes && e.key!==']' && e.key!=='[') return;
  if(e.code==='Space'){e.preventDefault();Player.toggle();}
  else if(e.key==='ArrowRight'){Player.pause();Player.next();}
  else if(e.key==='ArrowLeft') Player.prev();
  else if(e.key==='r'||e.key==='R') Player.reset(false);
  else if(e.key===']'){const x=stepN(current,1);if(x)go(x);window.scrollTo({top:0});}
  else if(e.key==='['){const x=stepN(current,-1);if(x)go(x);window.scrollTo({top:0});}
});
function parseHash(){ let m=location.hash.match(/^#(genai|agentic|python)\/t(\d+)$/); if(m) return [m[1],+m[2]]; m=location.hash.match(/^#(genai|agentic|python)$/); if(m) return [m[1],store.get('ai_last_'+m[1],1)]; m=location.hash.match(/^#t(\d+)$/); return m?['agentic',+m[1]]:null; }
window.addEventListener('hashchange',()=>{const pg=location.hash.slice(1); if(PAGES[pg]){showPage(pg);return;} if(page) hidePage(); const h=parseHash(); if(!h) return; if(h[0]!==track) setTrack(h[0]); if(h[1]!==current||h[0]!==track) go(h[1]); else go(h[1]);});

const h0=parseHash();
setTrack(h0?h0[0]:store.get('ai_last_track','genai'));
const p0=location.hash.slice(1);
go(h0?h0[1]:store.get('ai_last_'+track,1));
if(PAGES[p0]) showPage(p0);
})();
