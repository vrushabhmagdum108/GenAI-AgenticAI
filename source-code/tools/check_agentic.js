const fs=require('fs');
for(const f of ['js/animations.js','js/app.js']) new Function(fs.readFileSync(f,'utf8'));
global.window={};eval(fs.readFileSync('js/workflows.js','utf8'));eval(fs.readFileSync('js/agentic2.js','utf8'));window.TOPICS=window.TRACKS.agentic.topics.filter(t=>t.num>27);window.MODULES=window.TRACKS.agentic.modules;
const T=window.TOPICS;let errs=0;console.log('topics',T.length,'modules',window.MODULES.length);
for(const t of T){
  for(const k of ['title','why','definition','traits','example','explain','code','output','takeaway','anim']) if(!t[k]) {console.log('missing',k,t.num);errs++;}
  if(t.why.length>2||!Array.isArray(t.example)){console.log('too many points',t.num);errs++;}
  const combos=[{}];
  (t.controls||[]).forEach(c=>{const vals=c.type==='select'?c.options.map(o=>o[0]):c.type==='range'?[c.min,c.value,c.max]:[c.value,'','<b>x'];
    const nc=[];combos.forEach(cb=>vals.forEach(v=>nc.push({...cb,[c.id]:String(v)})));combos.splice(0,combos.length,...nc);});
  for(const p0 of combos){ for(const dec of (t.choiceKeys?[undefined,'approve','reject']:[undefined])){
    const p={...p0}; if(dec) p.decision=dec;
    const g=t.anim(p);const vb=g.vb||t.vb||[860,380];
    const ids=new Set(g.nodes.map(n=>n.id));const eids=new Set(g.edges.map(e=>e.id));
    if(ids.size!==g.nodes.length){console.log('dup node',t.num);errs++;}
    if(eids.size!==g.edges.length){console.log('dup edge',t.num);errs++;}
    g.edges.forEach(e=>{if(!ids.has(e.from)||!ids.has(e.to)){console.log('bad edge',t.num,e.id);errs++;}});
    g.steps.forEach((s,i)=>{s.n.forEach(n=>{if(!ids.has(n)){console.log('bad step node',t.num,i,n);errs++;}});s.e.forEach(e=>{if(!eids.has(e)){console.log('bad step edge',t.num,i,e,JSON.stringify(p));errs++;}});if(!s.log){console.log('nolog',t.num,i);errs++;}});
    g.nodes.forEach(n=>{const pill=n.type==='start'||n.type==='end';const w=pill?Math.max(80,n.label.length*7.2+36):Math.max(126,n.label.length*7.4+46);const h=pill?36:52;
      if(n.x-w/2<0||n.x+w/2>vb[0]||n.y-h/2<0||n.y+h/2>vb[1]){console.log('overflow',t.num,n.id,n.x,w);errs++;}});
    // overlap check
    const box=n=>{const pill=n.type==='start'||n.type==='end';const w=pill?Math.max(80,n.label.length*7.2+36):Math.max(126,n.label.length*7.4+46);const h=pill?36:52;return [n.x-w/2,n.y-h/2,n.x+w/2,n.y+h/2];};
    for(let a=0;a<g.nodes.length;a++)for(let b=a+1;b<g.nodes.length;b++){const A=box(g.nodes[a]),B=box(g.nodes[b]);if(A[0]<B[2]+6&&B[0]<A[2]+6&&A[1]<B[3]+6&&B[1]<A[3]+6){console.log('overlap',t.num,g.nodes[a].id,g.nodes[b].id);errs++;}}
  }}
}
console.log('errors',errs);
