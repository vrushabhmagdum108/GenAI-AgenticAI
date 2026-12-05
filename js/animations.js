/* =====================================================================
   animations.js — SVG workflow renderer + step player
   ===================================================================== */
(function(){
const NS='http://www.w3.org/2000/svg';
const $=s=>document.querySelector(s);
const COLORS={start:'#34d399',end:'#f87171',agent:'#4f8cff',llm:'#a78bfa',tool:'#fbbf24',human:'#f472b6',data:'#22d3ee',ui:'#2dd4bf',super:'#e879f9',trace:'#a3e635',err:'#fb7185',step:'#4f8cff',input:'#22d3ee',lib:'#fbbf24',model:'#a78bfa',output:'#2dd4bf',check:'#f472b6',good:'#34d399',bad:'#fb7185',verb:'#a78bfa',noun:'#4f8cff',adj:'#fbbf24',det:'#94a3b8',prep:'#22d3ee',pron:'#f472b6'};
const TAGS={agent:'AGENT',llm:'LLM',tool:'TOOL',human:'HUMAN',data:'MEMORY',ui:'UI',super:'SUPERVISOR',trace:'TRACE',err:'ERROR',step:'STEP',input:'INPUT',lib:'LIBRARY',model:'MODEL',output:'OUTPUT',check:'CHECK',good:'RESULT',bad:'RESULT',verb:'VERB',noun:'NOUN',adj:'ADJECTIVE',det:'DETERMINER',prep:'PREPOSITION',pron:'PRONOUN'};
const TYPE_NAMES={start:'START',end:'END',agent:'Agent / node',llm:'LLM node',tool:'Tool',human:'Human',data:'Memory / state',ui:'UI',super:'Supervisor',trace:'Tracing',err:'Error',step:'Processing step',input:'Input text',lib:'NLP library',model:'Trained model',output:'Output',check:'Decision',good:'Positive result',bad:'Negative result',verb:'Verb',noun:'Noun',adj:'Adjective',det:'Determiner',prep:'Preposition',pron:'Pronoun'};
const BASE_MS=1700;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function S(tag,attrs,parent){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e;}
function tint(h){const r=parseInt(h.slice(1,3),16),g=parseInt(h.slice(3,5),16),b=parseInt(h.slice(5,7),16),k=.24;return `rgb(${Math.round(17+(r-17)*k)},${Math.round(26+(g-26)*k)},${Math.round(53+(b-53)*k)})`;}
const fmtVal=(c,v)=>c.fmt==='inr'?'₹'+Number(v).toLocaleString('en-IN'):v+(c.unit||'');

/* ---------- Python highlighter ---------- */
/* VS Code (Dark+) style Python highlighter */
const HL_CTRL=new Set('if elif else for while return import from as try except finally raise with break continue yield pass await in assert del global nonlocal'.split(' '));
const HL_KW=new Set('def class lambda and or not is None True False async'.split(' '));
const HL_TYPE=new Set('int float str bool list dict set tuple bytes object type range Exception ValueError KeyError TypeError IndexError RuntimeError StopIteration'.split(' '));
const HL_BI=new Set('print len enumerate zip sum min max sorted reversed abs round open isinstance map filter any all iter next getattr setattr hasattr super input format repr hash id vars dir callable chr ord divmod pow'.split(' '));
function highlight(code){
  const re=/(#[^\n]*)|((?:[rRbBfFuU]{1,2})?(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?))|(@[\w.]+)|(\b\d[\d_]*(?:\.\d*)?(?:[eE][+-]?\d+)?j?\b|\.\d+\b)|([A-Za-z_]\w*)|(\*\*|\/\/|->|:=|[+\-*/%=<>!&|^~]=?)|(\n)/g;
  let out='',last=0,m,prev='',lineMode='';
  const span=(c,t)=>`<span class="${c}">${esc(t)}</span>`;
  while((m=re.exec(code))){
    out+=esc(code.slice(last,m.index)); last=re.lastIndex;
    const t=m[0];
    if(m[1]) out+=span('tc',t);
    else if(m[2]) out+=fstr(t);
    else if(m[3]) out+=span('tf',t);
    else if(m[4]) out+=span('tn',t);
    else if(m[5]){
      const after=code.slice(last).match(/^[ \t]*(\S)/), call=after&&after[1]==='(';
      const dot=code[m.index-1]==='.';
      let c;
      if(!dot&&HL_CTRL.has(t)) c='tk';
      else if(!dot&&HL_KW.has(t)) c='tb';
      else if(t==='self'||t==='cls') c='tb';
      else if(prev==='def') c='tf';
      else if(prev==='class') c='tt';
      else if(lineMode&&!dot) c='tt';
      else if(!dot&&HL_TYPE.has(t)) c='tt';
      else if(call) c=/^[A-Z]/.test(t)?'tt':'tf';
      else if(!dot&&HL_BI.has(t)) c='tf';
      else if(/^[A-Z][A-Z0-9_]+$/.test(t)) c='tq';
      else if(/^[A-Z]/.test(t)&&!dot) c='tt';
      else c='tv';
      if(t==='import'||t==='from') lineMode=t;
      out+=span(c,t); prev=t; continue;
    }
    else if(m[6]) out+=span('to',t);
    else { lineMode=''; out+='\n'; }
    prev='';
  }
  return out+esc(code.slice(last));
}
function fstr(t){
  const pm=t.match(/^[A-Za-z]*/)[0];
  if(!/f/i.test(pm)) return `<span class="ts">${esc(t)}</span>`;
  let o=`<span class="tb">${esc(pm)}</span>`,s=t.slice(pm.length),i=0,buf='';
  const flush=()=>{if(buf){o+=`<span class="ts">${esc(buf)}</span>`;buf='';}};
  while(i<s.length){
    if((s[i]==='{'&&s[i+1]==='{')||(s[i]==='}'&&s[i+1]==='}')){buf+=s.slice(i,i+2);i+=2;continue;}
    if(s[i]==='{'){
      let d=1,j=i+1;while(j<s.length){if(s[j]==='{')d++;else if(s[j]==='}'){d--;if(!d)break;}j++;}
      flush();let inner=s.slice(i+1,j),spec='';
      const k=inner.search(/(?<![=!<>:\[]):(?![=\]])/);if(k>=0){spec=inner.slice(k);inner=inner.slice(0,k);}
      o+='<span class="tb">{</span>'+highlight(inner)+(spec?`<span class="tn">${esc(spec)}</span>`:'')+(j<s.length?'<span class="tb">}</span>':'');
      i=j+1;continue;
    }
    buf+=s[i++];
  }
  flush();return o;
}

const Player={
  topic:null,params:{},g:null,steps:[],idx:-1,playing:false,timer:null,autoTimer:null,speed:1,rafs:[],layers:null,nodeMap:{},edgeMap:{},

  load(t){
    this.pause(); this.topic=t; this.params={};
    (t.controls||[]).forEach(c=>this.params[c.id]=c.value);
    this.renderControls(); this.reset(true);
  },
  build(){ this.g=this.topic.anim(this.params); this.steps=this.g.steps; this.draw(); },
  reset(auto){
    this.pause(); clearTimeout(this.autoTimer);
    (this.topic.choiceKeys||[]).forEach(k=>delete this.params[k]);
    this.build(); this.idx=-1; this.render(false);
    if(auto) this.autoTimer=setTimeout(()=>this.play(),650);       // auto-start
  },

  /* ---- interactive inputs ---- */
  renderControls(){
    const box=$('#inputs'); box.innerHTML='';
    const cs=this.topic.controls||[]; if(!cs.length) return;
    box.insertAdjacentHTML('beforeend','<span class="try-tag">Try it</span>');
    let deb;
    cs.forEach(c=>{
      const f=document.createElement('label'); f.className='fld';
      if(c.type==='range'){
        f.innerHTML=`<span class="lv">${esc(c.label)} <b>${esc(fmtVal(c,c.value))}</b></span><input type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}">`;
        const inp=f.querySelector('input'), lv=f.querySelector('b');
        inp.oninput=()=>{lv.textContent=fmtVal(c,inp.value); this.params[c.id]=inp.value; clearTimeout(deb); deb=setTimeout(()=>this.reset(true),250);};
      } else if(c.type==='select'){
        f.innerHTML=`<span>${esc(c.label)}</span><select>${c.options.map(o=>`<option value="${esc(o[0])}" ${o[0]===c.value?'selected':''}>${esc(o[1])}</option>`).join('')}</select>`;
        const sel=f.querySelector('select'); sel.onchange=()=>{this.params[c.id]=sel.value; this.reset(true);};
      } else {
        f.innerHTML=`<span>${esc(c.label)}</span><input type="text" value="${esc(c.value)}" maxlength="60">`;
        const inp=f.querySelector('input');
        inp.oninput=()=>{clearTimeout(deb); deb=setTimeout(()=>{this.params[c.id]=inp.value; this.reset(true);},450);};
        inp.onkeydown=e=>{ e.stopPropagation(); if(e.key==='Enter'){clearTimeout(deb); this.params[c.id]=inp.value; this.reset(true);} };
      }
      box.appendChild(f);
    });
    if(this.topic.hint) box.insertAdjacentHTML('beforeend',`<span class="hint">${esc(this.topic.hint)}</span>`);
  },

  /* ---- SVG drawing ---- */
  size(n){
    if(n.type==='start'||n.type==='end') return {w:Math.max(80,n.label.length*7.2+36),h:36};
    return {w:Math.max(126,n.label.length*7.4+46),h:52};
  },
  boxPt(n,tx,ty){
    const s=n._s, dx=tx-n.x, dy=ty-n.y;
    if(!dx&&!dy) return {x:n.x,y:n.y};
    const t=Math.min((s.w/2+5)/Math.abs(dx||1e-9),(s.h/2+5)/Math.abs(dy||1e-9));
    return {x:n.x+dx*t,y:n.y+dy*t};
  },
  draw(){
    const svg=$('#stage'); svg.innerHTML='';
    const vb=this.g.vb||this.topic.vb||[860,380];
    svg.setAttribute('viewBox',`0 0 ${vb[0]} ${vb[1]}`);
    svg.style.minWidth=(vb[0]>900&&window.innerWidth<900)?'860px':'';
    const defs=S('defs',{},svg);
    defs.innerHTML=`<filter id="glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <filter id="glow2" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      ${[['idle','#2a3863'],['done','#4a6fd1'],['active','#b49cff']].map(([k,c])=>`<marker id="ar-${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`).join('')}`;
    const L={groups:S('g',{},svg),edges:S('g',{},svg),labels:S('g',{},svg),nodes:S('g',{},svg),packets:S('g',{},svg)};
    this.layers=L; this.nodeMap={}; this.edgeMap={};
    const g=this.g;
    g.nodes.forEach(n=>{n._s=this.size(n); this.nodeMap[n.id]=n;});
    (g.groups||this.topic.groups||[]).forEach(gr=>{
      const G=S('g',{class:'group'},L.groups);
      S('rect',{x:gr.x,y:gr.y,width:gr.w,height:gr.h,rx:14},G);
      const t=S('text',{x:gr.x+12,y:gr.y-8},G); t.textContent=gr.label;
    });
    g.edges.forEach(e=>{
      const a=this.nodeMap[e.from], b=this.nodeMap[e.to];
      if(!a||!b) throw new Error('Bad edge '+e.id);
      let d,mid;
      if(e.curve){
        const mx=(a.x+b.x)/2,my=(a.y+b.y)/2,dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1;
        const cx=mx+(-dy/len)*e.curve*2, cy=my+(dx/len)*e.curve*2;
        const p1=this.boxPt(a,cx,cy), p2=this.boxPt(b,cx,cy);
        d=`M${p1.x} ${p1.y} Q${cx} ${cy} ${p2.x} ${p2.y}`;
        mid={x:.25*p1.x+.5*cx+.25*p2.x,y:.25*p1.y+.5*cy+.25*p2.y};
      } else {
        const p1=this.boxPt(a,b.x,b.y), p2=this.boxPt(b,a.x,a.y);
        d=`M${p1.x} ${p1.y} L${p2.x} ${p2.y}`; mid={x:(p1.x+p2.x)/2,y:(p1.y+p2.y)/2};
      }
      e._path=S('path',{d,class:'edge','marker-end':'url(#ar-idle)'},L.edges); this.edgeMap[e.id]=e;
      if(e.label){
        const w=e.label.length*6.4+10;
        S('rect',{x:mid.x-w/2,y:mid.y-9,width:w,height:17,rx:5,class:'elabel-bg'},L.labels);
        const t=S('text',{x:mid.x,y:mid.y+4,'text-anchor':'middle',class:'elabel'},L.labels); t.textContent=e.label;
      }
    });
    g.nodes.forEach(n=>{
      const c=COLORS[n.type]||COLORS.agent, s=n._s, pill=n.type==='start'||n.type==='end';
      const G=S('g',{class:'node',transform:`translate(${n.x},${n.y})`},L.nodes);
      G.style.setProperty('--c',c); G.style.setProperty('--cbg',tint(c));
      const r=pill?s.h/2:12;
      S('rect',{class:'ring',x:-s.w/2,y:-s.h/2,width:s.w,height:s.h,rx:r},G);
      S('rect',{class:'box',x:-s.w/2,y:-s.h/2,width:s.w,height:s.h,rx:r},G);
      S('circle',{cx:-s.w/2+15,cy:0,r:4.5,fill:c},G);
      if(pill){ const t=S('text',{class:'lbl',x:7,y:4.5,'text-anchor':'middle'},G); t.textContent=n.label; }
      else {
        const tg=S('text',{class:'tag',x:7,y:-6,'text-anchor':'middle'},G); tg.textContent=TAGS[n.type]||'NODE';
        const t=S('text',{class:'lbl',x:7,y:12,'text-anchor':'middle'},G); t.textContent=n.label;
      }
      const ck=S('g',{class:'check',transform:`translate(${s.w/2-2},${-s.h/2+2})`},G);
      S('circle',{r:7.5,fill:'#34d399'},ck); S('path',{d:'M-3.4 0.2 L-1 2.6 L3.6 -2.2',stroke:'#06281d','stroke-width':2,fill:'none','stroke-linecap':'round'},ck);
      n._g=G;
    });
    const types=[...new Set(g.nodes.map(n=>n.type))];
    $('#legend').innerHTML=types.map(t=>`<span><i style="background:${COLORS[t]}"></i>${TYPE_NAMES[t]}</span>`).join('')+'<span><i style="background:#d8ccff;border-radius:50%"></i>Data moving</span>';
  },

  /* ---- step rendering ---- */
  clearPackets(){ this.rafs.forEach(cancelAnimationFrame); this.rafs=[]; if(this.layers) this.layers.packets.innerHTML=''; },
  packet(e,label,dur){
    const path=e._path, L=path.getTotalLength(), G=S('g',{class:'packet'},this.layers.packets);
    S('circle',{r:6.5},G);
    if(label){const t=S('text',{y:-13,'text-anchor':'middle'},G); t.textContent=label;}
    const t0=performance.now();
    const f=now=>{
      const k=Math.min(1,(now-t0)/dur), kk=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
      const p=path.getPointAtLength(L*kk); G.setAttribute('transform',`translate(${p.x},${p.y})`);
      if(k<1) this.rafs.push(requestAnimationFrame(f)); else setTimeout(()=>G.remove(),220);
    };
    const p0=path.getPointAtLength(0); G.setAttribute('transform',`translate(${p0.x},${p0.y})`);
    this.rafs.push(requestAnimationFrame(f));
  },
  pendingChoice(){ const s=this.steps[this.idx]; return s&&s.choice&&this.params[s.choice.key]==null?s.choice:null; },
  render(animate){
    this.clearPackets();
    const steps=this.steps, i=this.idx, cur=steps[i];
    const doneN=new Set(), doneE=new Set();
    for(let k=0;k<i;k++){ steps[k].n.forEach(x=>doneN.add(x)); steps[k].e.forEach(x=>doneE.add(x)); }
    const actN=new Set(cur?cur.n:[]), actE=new Set(cur?cur.e:[]);
    this.g.nodes.forEach(n=>{ n._g.classList.toggle('active',actN.has(n.id)); n._g.classList.toggle('done',!actN.has(n.id)&&doneN.has(n.id)); });
    this.g.edges.forEach(e=>{
      const st=actE.has(e.id)?'active':doneE.has(e.id)?'done':'idle';
      e._path.setAttribute('class','edge'+(st==='idle'?'':' '+st)); e._path.setAttribute('marker-end',`url(#ar-${st})`);
    });
    if(animate&&cur){
      const dur=BASE_MS*0.62/this.speed;
      cur.e.forEach((id,j)=>{ const e=this.edgeMap[id]; if(e) this.packet(e, j===0?cur.pk:null, dur); });
    }
    /* log */
    const log=$('#log');
    if(i<0) log.innerHTML='<li class="empty">Starting… (or press Play / Next)</li>';
    else log.innerHTML=steps.slice(0,i+1).map((s,k)=>`<li class="${k===i?'cur':''}"><span class="k">${k+1}</span><span>${s.log}</span></li>`).join('');
    log.scrollTop=log.scrollHeight;
    $('#stepc').textContent=`${Math.max(0,i+1)} / ${steps.length}`;
    $('#pbar').style.width=(steps.length?(i+1)/steps.length*100:0)+'%';
    /* state */
    const stNow=cur?cur.st:(steps[0]?steps[0].st:{}), stPrev=i>0?steps[i-1].st:(i===0?{}:null);
    $('#stateLbl').textContent=i<0?'initial':`after step ${i+1}`;
    $('#state').innerHTML=this.fmtState(stNow,stPrev);
    /* checkpoints */
    const cps=steps.map((s,k)=>s.cp?{k,cp:s.cp}:null).filter(Boolean), bar=$('#cpbar');
    if(!cps.length) bar.innerHTML='';
    else{
      bar.innerHTML='<span class="lbl">Checkpoints:</span>'+cps.map(c=>`<button class="cp ${c.k<=i?'reached':''} ${c.k===i?'cur':''}" data-k="${c.k}" ${c.k>i?'disabled':''} title="Restore this checkpoint">${esc(c.cp)}</button>`).join('');
      bar.querySelectorAll('.cp').forEach(b=>b.onclick=()=>{this.pause(); this.restore(+b.dataset.k);});
    }
    /* human choice */
    const ch=this.pendingChoice(), cbox=$('#choice');
    if(ch){
      cbox.innerHTML=`<div class="q">⏸ ${ch.prompt}</div>`+ch.options.map(o=>`<button class="${o.cls||''}" data-v="${esc(o.value)}">${esc(o.label)}</button>`).join('');
      cbox.classList.add('show');
      cbox.querySelectorAll('button').forEach(b=>b.onclick=()=>this.choose(ch.key,b.dataset.v));
    } else { cbox.classList.remove('show'); cbox.innerHTML=''; }
    $('#bPrev').disabled=i<0; $('#bNext').disabled=i>=steps.length-1||!!ch; $('#bPlay').disabled=!!ch;
    this.status();
  },
  status(){
    const i=this.idx, cur=this.steps[i], n=this.steps.length;
    $('#sStep').textContent=`${Math.max(0,i+1)} / ${n}`;
    $('#sAgent').textContent=cur&&cur.n.length?cur.n.map(id=>this.nodeMap[id].label).join(' + '):'—';
    $('#sData').textContent=cur&&cur.pk?cur.pk:'—';
    let txt='Ready',cls='st-ready';
    if(this.pendingChoice()){txt='Waiting for human';cls='st-waiting';}
    else if(this.playing){txt='Running';cls='st-running';}
    else if(i>=n-1&&n){txt='Completed';cls='st-done';}
    else if(i>=0){txt='Paused';cls='st-paused';}
    const s=$('#sStatus'); s.textContent=txt; s.className='stat '+cls;
    $('#live').classList.toggle('on',this.playing);
  },
  restore(k){
    this.idx=k; this.render(false);
    const li=document.createElement('li'); li.className='cur';
    li.innerHTML=`<span class="k">↺</span><span>Restored <b>${esc(this.steps[k].cp)}</b> — state is exactly as it was then</span>`;
    $('#log').appendChild(li); $('#log').scrollTop=1e6;
  },
  fmtState(st,prev){
    const keys=Object.keys(st||{});
    if(!keys.length) return '<div class="sempty">Empty state — nothing stored yet</div>';
    const v=x=>{
      if(x===null||x===undefined||x==='') return '<span class="nul">'+(x===''?'"" (empty)':'null')+'</span>';
      if(typeof x==='number'||typeof x==='boolean') return `<span class="num">${x}</span>`;
      if(typeof x==='string') return `<span class="s">"${esc(x.length>90?x.slice(0,88)+'…':x)}"</span>`;
      if(Array.isArray(x)) return x.length?x.map(y=>`<span class="chip">${esc(typeof y==='string'?y:JSON.stringify(y))}</span>`).join(''):'<span class="nul">[ ] empty list</span>';
      const ks=Object.keys(x); return ks.length?ks.map(k=>`<span class="chip">${esc(k)}: ${esc(JSON.stringify(x[k]))}</span>`).join(''):'<span class="nul">{ } empty</span>';
    };
    return keys.map(k=>{
      const chg=prev&&JSON.stringify(prev[k])!==JSON.stringify(st[k]);
      return `<div class="srow ${chg?'chg':''}"><span class="sk">${esc(k)}</span><span class="sv">${v(st[k])}</span></div>`;
    }).join('');
  },

  /* ---- playback ---- */
  next(){ if(this.pendingChoice()||this.idx>=this.steps.length-1) return false; this.idx++; this.render(true); return true; },
  prev(){ if(this.idx<0) return; this.pause(); this.idx--; this.render(false); },
  play(){
    clearTimeout(this.autoTimer);
    if(this.playing||this.pendingChoice()) return;
    if(this.idx>=this.steps.length-1) this.reset(false);
    this.playing=true; this.ui();
    const tick=()=>{
      if(!this.playing) return;
      if(!this.next()||this.pendingChoice()){ this.pause(); return; }
      if(this.idx>=this.steps.length-1){ this.timer=setTimeout(()=>this.pause(),BASE_MS*0.7/this.speed); return; }
      this.timer=setTimeout(tick,BASE_MS/this.speed);
    };
    tick();
  },
  pause(){ this.playing=false; clearTimeout(this.timer); this.ui(); },
  toggle(){ this.playing?this.pause():this.play(); },
  choose(key,val){ const keep=this.idx; this.params[key]=val; this.build(); this.idx=keep; this.render(false); this.play(); },
  ui(){
    const b=$('#bPlay'); if(!b) return;
    b.querySelector('span').textContent=this.playing?'Pause':'Play';
    b.querySelector('.icon').innerHTML=this.playing?'<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>':'<polygon points="6 4 20 12 6 20 6 4"/>';
    if(this.steps.length) this.status();
  }
};

window.Player=Player; window.highlightPython=highlight;
})();
