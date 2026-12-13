/* interview.js — "Interview prep" at the end of every GenAI / Agentic AI lesson.
   Built only from the lesson's own content, so every answer matches what the page teaches. */
(function () {
  const strip = s => String(s || '').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
  const ul = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const arr = x => Array.isArray(x) ? x : x ? [x] : [];
  const low = s => strip(s).toLowerCase();

  function questions(t) {
    const T = t.title, Q = [];
    const add = (q, a, tag) => { if (a && a.length !== 0) Q.push({ q, a, tag }); };
    const d0 = (t.definition || [])[0];
    add(`What is ${T}? Explain it in simple words.`, (d0 ? `<p>${d0.text}</p>` : '') + (arr(t.explain).length ? ul(arr(t.explain)) : ''), 'Basics');
    (t.definition || []).slice(1).forEach(d => add(`What is meant by "${strip(d.term)}"?`, `<p>${d.text}</p>`, 'Definition'));
    add(`Why is ${T} used? What problem does it solve?`, arr(t.why).length ? ul(arr(t.why)) : '', 'Purpose');
    (t.traits || []).forEach(g => {
      const name = strip(g.group || '');
      if (!g.items || !g.items.length) return;
      if (!name || /more to know/i.test(name)) add(`What practical points and common mistakes should you know about ${T}?`, ul(g.items), 'Practical');
      else if (low(name) === low(T)) add(`What are the key characteristics of ${T}?`, ul(g.items), 'Concepts');
      else add(`Explain ${name}. What are its key points?`, ul(g.items), 'Concepts');
    });
    if (t.pros) add(`What are the advantages and disadvantages of ${T}?`, `<div class="iv-2"><div><b>Advantages</b>${ul(t.pros.adv || [])}</div><div><b>Disadvantages</b>${ul(t.pros.dis || [])}</div></div>`, 'Trade-offs');
    if (t.types && t.types.rows) {
      add(`What are the different types / approaches of ${T}, and which one would you choose?`,
        `<ul>${t.types.rows.map(r => `<li><b>${r[0]}</b> — ${r[1]}${r[3] ? ` <i>Best for: ${r[3]}</i>` : ''}</li>`).join('')}</ul>${t.types.best ? `<p class="iv-best"><b>Which is best:</b> ${t.types.best}</p>` : ''}`, 'Comparison');
    }
    if (t.deep) add(`Walk me through it in detail: ${strip(t.deep.title)}.`, (t.deep.intro ? `<p>${t.deep.intro}</p>` : '') + `<ol>${t.deep.steps.map(x => `<li>${x}</li>`).join('')}</ol>` + (t.deep.note ? `<p class="iv-best">${t.deep.note}</p>` : ''), 'Deep dive');
    (t.terms || []).forEach(x => add(`What does "${strip(x.term)}" mean?`, `<p>${x.text}</p>`, 'Terms'));
    if (t.example) add(`How would you use ${T} in a real project? Give an example.`, `<ol>${t.example.map(x => `<li>${x}</li>`).join('')}</ol>` + (t.exp ? `<p><b>What this shows:</b></p>${ul(t.exp)}` : ''), 'Scenario');
    if (t.takeaway) add(`Summarise ${T} in one or two lines.`, `<p>${t.takeaway}</p>`, 'Quick recap');
    return Q;
  }

  const G = x => { const m = window.SUMGEN || {}; return typeof x === 'string' && m[x] ? m[x] : x; };
  const gl = a => a.map(G);
  const WK = t => t.walk ? `<div class="iv-walk"><h4>Explanation: how an LLM selects the next word</h4>${t.walk}</div>` : '';
  function summaryN(t, n) {
    return summaryN0(t, n) + WK(t);
  }
  function summaryN0(t, n) {
    const d0 = t.definition && t.definition[0] && t.definition[0].text;
    if (n.p && d0) n = Object.assign({}, n, { p: [[d0].concat(n.p[0].slice(1))].concat(n.p.slice(1)) });
    if (n.p) return `<ol class="iv-3">${n.p.map(x => `<li><b>${x[0]}</b>${x.length > 1 ? `<ul class="iv-sub">${x.slice(1).map(y => `<li>${y}</li>`).join('')}</ul>` : ''}</li>`).join('')}</ol>` + (n.ex ? `<p class="iv-exl"><b>Examples:</b> ${n.ex}</p>` : '');
    if (n.pts) return `<ol class="iv-3">${n.pts.map(x => `<li>${x}</li>`).join('')}</ol>`;
    const li = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
    const row = (h, body) => `<div class="iv-s iv-c"><h4>${h}</h4>${body}</div>`;
    return row('Definition', `<p>${n.def}</p>`)
      + row('How it works', li(n.how))
      + row('Example', `<p>${n.ex.join(' &nbsp;·&nbsp; ')}</p>`)
      + (n.cmp ? row('Key difference', li(n.cmp)) : '')
      + row('Key terms', li(n.terms.map(x => `<b>${x[0]}:</b> ${x[1]}`)))
      + (n.use ? row('Tools', `<p>${n.use}</p>`) : '')
      + `<p class="iv-take"><b>Key takeaway:</b> ${n.take}</p>`;
  }
  function summary(t) {
    const N = (window.SUMQ || {})[t.title]; if (N) return summaryN(t, N);
    const S = [], sec = (h, body) => { if (body) S.push(`<div class="iv-s"><h4>${h}</h4>${body}</div>`); };
    const defs = [...(t.definition || []), ...(t.terms || [])];
    sec('Definitions to remember', defs.length ? `<dl>${defs.map(d => `<dt>${d.term}</dt><dd>${G(d.text)}</dd>`).join('')}</dl>` : '');
    sec('In simple words', arr(t.explain).length ? ul(gl(arr(t.explain))) : '');
    sec('Why it is used', arr(t.why).length ? ul(gl(arr(t.why))) : '');
    (t.traits || []).forEach(g => g.items && g.items.length && sec(g.group ? strip(g.group) : 'Key characteristics', ul(gl(g.items))));
    if (t.types && t.types.rows) sec('Types / approaches', `<ul>${t.types.rows.map(r => `<li><b>${r[0]}</b> — ${G(r[1])}${r[3] ? ` <i>(best for: ${G(r[3])})</i>` : ''}</li>`).join('')}</ul>${t.types.best ? `<p class="iv-best"><b>Best choice:</b> ${G(t.types.best)}</p>` : ''}`);
    if (t.pros) sec('Advantages vs disadvantages', `<div class="iv-2"><div><b>✓ Advantages</b>${ul(gl(t.pros.adv || []))}</div><div><b>✗ Disadvantages</b>${ul(gl(t.pros.dis || []))}</div></div>`);
    if (t.deep) sec('How it works step by step — ' + strip(t.deep.title), (t.deep.intro ? `<p>${G(t.deep.intro)}</p>` : '') + `<ol>${t.deep.steps.map(x => `<li>${G(x)}</li>`).join('')}</ol>` + (t.deep.note ? `<p class="iv-best">${G(t.deep.note)}</p>` : ''));
    if (t.example) sec('Worked example (from the course project)', `<ol>${t.example.map(x => `<li>${x}</li>`).join('')}</ol>` + (t.exp ? ul(t.exp) : ''));
    if (t.takeaway) sec('Key takeaway', `<p class="iv-take">${G(t.takeaway)}</p>`);
    return S.join('') + WK(t);
  }

  window.IVPrep = function (t) {
    const el = document.getElementById('ivSlot'); if (!el) return;
    if (!t || !t.definition) { el.innerHTML = ''; return; }
    const cur = (window.IVQ || {})[t.title];
    const Q = cur ? cur.map(x => ({ q: x[0], a: Array.isArray(x[1]) ? `<ol class="iv-pts">${x[1].map(p => `<li>${p}</li>`).join('')}</ol>` : `<p>${x[1]}</p>`, tag: 'Interview' })) : questions(t);
    el.innerHTML = `<div class="sec-title"><i>05</i> Summary &amp; interview prep</div>
      <div class="card iv"><div class="iv-tabs"><button data-v="s" class="on">📝 Summary notes</button><button data-v="q">🎯 Interview questions <small>${Q.length}</small></button><span></span><button class="iv-all" data-a="1" hidden>Show all answers</button></div>
        <div class="iv-q" hidden>${Q.map((x, i) => `<details class="iv-item"><summary><span class="iv-n">Q${i + 1}</span><span class="iv-qt">${x.q}</span><span class="iv-tag">${x.tag}</span></summary><div class="iv-a">${x.a}</div></details>`).join('')}
          <p class="iv-tip">These are the questions most commonly asked on this topic in GenAI / AI engineer interviews (collected from popular interview-question lists). Tip: say your answer out loud first, then open it to compare.</p></div>
        <div class="iv-sum">${summary(t)}</div></div>`;
    const card = el.querySelector('.iv'), all = card.querySelector('.iv-all');
    card.querySelector('.iv-tabs').onclick = e => {
      const b = e.target.closest('[data-v]');
      if (b) { card.querySelectorAll('[data-v]').forEach(x => x.classList.toggle('on', x === b)); card.querySelector('.iv-q').hidden = b.dataset.v !== 'q'; card.querySelector('.iv-sum').hidden = b.dataset.v !== 's'; all.hidden = b.dataset.v !== 'q'; return; }
      if (e.target.closest('.iv-all')) { const open = all.dataset.a === '1'; card.querySelectorAll('.iv-item').forEach(d => d.open = open); all.dataset.a = open ? '0' : '1'; all.textContent = open ? 'Hide all answers' : 'Show all answers'; }
    };
  };
})();
