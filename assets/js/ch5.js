/* =========================================================
   Chapter 5: Thinking and Reasoning
   Source: ATM00201 Chapter 5 lecture deck (Semester A 2026-27)
   ========================================================= */
(function () {
  const I = Deck.icon;
  const SHOT = /[?&]shot/.test(location.search);
  const css = document.createElement('style');
  css.textContent = `
  /* tints follow the local accent (the root tokens resolve to blue) */
  .chapter-ch5, .chapter-ch5 * { --accent-soft:color-mix(in srgb, var(--accent) 16%, transparent); --accent-line:color-mix(in srgb, var(--accent) 45%, transparent); }
  .c5-opener { justify-content:center; }
  .c5-opener .c5-bignum { font-size:420px; font-weight:800; letter-spacing:-.06em; line-height:.8; color:transparent; -webkit-text-stroke:3px var(--accent); position:absolute; right:110px; top:150px; opacity:.9; }
  .c5-opener h1 { font-size:128px; max-width:1200px; }
  .c5-topics { display:flex; flex-wrap:wrap; gap:14px; margin-top:54px; max-width:1300px; }
  .c5-ico { width:56px; height:56px; color:var(--accent); flex:none; display:inline-block; vertical-align:middle; }
  .c5-ico.sm { width:36px; height:36px; }
  .c5-ico.lg { width:76px; height:76px; }
  .c5-lab { font-size:22px; font-weight:700; letter-spacing:.1em; text-transform:uppercase; color:var(--accent); }
  .chapter-ch5 svg { overflow:visible; }
  .c5-t { font-size:24px; font-weight:650; fill:var(--text); }
  .c5-s { font-size:22px; fill:var(--muted); }

  /* stage flow (chevrons) */
  .c5-flow { display:grid; grid-auto-flow:column; grid-auto-columns:1fr; gap:10px; }
  .c5-flow .st b { display:block; font-size:27px; font-weight:700; text-align:center; padding:15px 34px; background:var(--surface-2); color:var(--muted); clip-path:polygon(0 0, calc(100% - 26px) 0, 100% 50%, calc(100% - 26px) 100%, 0 100%, 26px 50%); transition:background .5s var(--ease), color .5s var(--ease); white-space:nowrap; }
  .c5-flow .st p { font-size:25px; line-height:1.3; color:var(--muted); text-align:center; margin-top:12px; padding:0 18px; opacity:.45; transition:opacity .5s, color .5s; }
  .c5-flow .st.done b { background:color-mix(in srgb, var(--accent) 26%, var(--surface)); color:var(--text); }
  .c5-flow .st.done p { opacity:1; }
  .c5-flow .st.lit b { background:var(--accent); color:#fff; }
  .c5-flow .st.lit p { opacity:1; color:var(--text); }

  /* thinking */
  .c5-think .card { padding:26px 30px 30px; }
  .c5-think svg { width:100%; height:236px; display:block; border-radius:18px; background:var(--bg-2); }
  .c5-think h3 { margin:24px 0 8px; }
  .c5-think .ln { animation:c5scan 5s infinite; }
  @keyframes c5scan { 0%, 12% { opacity:1; } 18%, 100% { opacity:.28; } }
  .c5-think .bug { fill:var(--green); animation:c5bug 5s infinite; }
  @keyframes c5bug { 0%, 42% { fill:var(--red); } 56%, 100% { fill:var(--green); } }
  .c5-think .bar { animation:c5bar 5s var(--ease-io) infinite; }
  @keyframes c5bar { 0% { transform:translateY(0); } 18% { transform:translateY(38px); } 36%, 52% { transform:translateY(76px); } 70% { transform:translateY(114px); } 88%, 100% { transform:translateY(152px); } }
  .c5-think .tile { animation:c5tile 5s var(--ease) infinite; transform-box:fill-box; transform-origin:center; }
  @keyframes c5tile { 0%, 8% { transform:translate(var(--x), var(--y)) rotate(var(--r)); opacity:.5; } 45%, 88% { transform:none; opacity:1; } 100% { transform:translate(var(--x), var(--y)) rotate(var(--r)); opacity:.5; } }
  .c5-think .newt { animation:c5new 5s var(--ease) infinite; transform-box:fill-box; transform-origin:center; }
  @keyframes c5new { 0%, 48% { transform:scale(0); } 60%, 92% { transform:scale(1); } 100% { transform:scale(0); } }
  .c5-think .lens { animation:c5lens 6s var(--ease-io) infinite; }
  @keyframes c5lens { 0%, 10% { transform:translate(0, 0); } 30%, 40% { transform:translate(120px, 46px); } 60%, 72% { transform:translate(10px, 92px); } 100% { transform:translate(0, 0); } }
  .c5-think .vd { animation:c5vd 6s infinite; }
  @keyframes c5vd { 0%, 20% { opacity:0; } 28%, 92% { opacity:1; } 100% { opacity:0; } }
  .c5-chips { display:grid; grid-template-columns:auto 1fr; gap:14px 26px; align-items:center; margin-top:30px; }
  .c5-chips .set { display:flex; gap:12px; flex-wrap:wrap; }
  .c5-chips .set span { padding:10px 22px; border-radius:999px; background:var(--surface-2); font-size:26px; font-weight:600; }

  /* problem space */
  .c5-space { display:grid; grid-template-columns:290px 1fr 290px; gap:30px; align-items:center; margin-top:26px; }
  .c5-space .end { padding:24px 12px; text-align:center; }
  .c5-space .end h3 { font-size:36px; margin-bottom:6px; }
  .c5-space .end p { font-size:26px; }
  .c5-space .goal { --accent:var(--yellow); }
  .c5-space .mid { position:relative; }
  .c5-space .mid svg { width:100%; height:230px; display:block; }
  .c5-space .ops { text-align:center; font-size:26px; color:var(--muted); }
  .c5-space .ops b { color:var(--text); font-size:30px; }

  /* Hanoi */
  .c5-board { width:100%; display:block; }
  .c5-board .peg { fill:var(--line-2); transition:fill .3s; }
  .c5-board .hit { fill:transparent; cursor:pointer; }
  .c5-board .hit:hover { fill:color-mix(in srgb, var(--accent) 7%, transparent); }
  .c5-board .hit.sel { fill:color-mix(in srgb, var(--accent) 14%, transparent); }
  .c5-board .disc { transition:transform .3s var(--ease-io); pointer-events:none; }
  .c5-board .pl { font-size:34px; font-weight:750; fill:var(--muted); }
  .c5-board.no { animation:shake .45s; }
  .c5-hrow { display:grid; grid-template-columns:980px 1fr; gap:44px; flex:1; min-height:0; margin-top:32px; }
  .c5-hstat { display:flex; align-items:center; gap:20px; min-height:60px; margin-top:12px; }
  .c5-hstat .msg { font-size:27px; color:var(--muted); flex:1; }
  .c5-hstat .msg b { color:var(--text); }
  .c5-rules { list-style:none; margin:12px 0 0; padding:0; font-size:28px; line-height:1.5; }
  .c5-rules li { display:flex; gap:14px; align-items:center; }
  .c5-map { width:100%; height:270px; display:block; }
  .c5-map line { stroke:var(--line-2); stroke-width:2.5; transition:stroke .4s, stroke-width .4s; }
  .c5-map line.tr { stroke:var(--accent); stroke-width:6; }
  .c5-map circle.st { fill:var(--faint); transition:fill .4s; }
  .c5-map circle.vis { fill:var(--accent); }
  .c5-map .me { fill:var(--text); stroke:var(--accent); stroke-width:6; transition:cx .5s var(--ease), cy .5s var(--ease); }
  .c5-moves { list-style:none; margin:14px 0 0; padding:0; display:flex; flex-direction:column; gap:7px; }
  .c5-moves li { display:flex; gap:18px; align-items:center; padding:10px 20px; border-radius:14px; font-size:29px; color:var(--muted); transition:background .4s var(--ease), color .4s, opacity .4s; opacity:.55; }
  .c5-moves li i { font-style:normal; font-weight:750; width:28px; color:var(--accent); }
  .c5-moves li.done { opacity:1; color:var(--text); }
  .c5-moves li.lit { opacity:1; background:var(--accent); color:#fff; font-weight:650; }
  .c5-moves li.lit i { color:#fff; }
  .c5-phase { display:grid; grid-template-columns:3fr 2fr 3fr; gap:12px; margin-top:18px; }
  .c5-phase div { border-radius:16px; padding:22px 22px; font-size:28px; line-height:1.3; background:var(--surface-2); color:var(--muted); transition:background .5s var(--ease), color .5s; }
  .c5-phase div b { display:block; font-size:21px; letter-spacing:.06em; text-transform:uppercase; margin-bottom:4px; }
  .c5-phase div.done { color:var(--text); }
  .c5-phase div.lit { background:var(--accent-soft); color:var(--text); box-shadow:inset 0 0 0 2px var(--accent); }
  .c5-form { font-size:92px; font-weight:800; letter-spacing:-.035em; line-height:1; }

  /* Gestalt */
  .c5-ges { display:grid; grid-template-columns:780px 1fr; gap:44px; flex:1; margin-top:34px; min-height:0; }
  .c5-gi { display:grid; grid-template-columns:200px 1fr; gap:30px; align-items:center; padding:12px 28px; flex:1; }
  .c5-gi svg { width:200px; height:112px; display:block; }
  .c5-gi h3 { font-size:38px; margin-bottom:6px; }
  .c5-gi p { font-size:27px; line-height:1.3; }
  .c5-gi .q { transition:none; animation:c5q 4.8s var(--ease-io) infinite; }
  @keyframes c5q { 0%, 30% { transform:translate(0, 0); } 50%, 85% { transform:translate(var(--x), var(--y)); } 100% { transform:translate(0, 0); } }
  .c5-gi .jump { stroke-dasharray:1; stroke-dashoffset:0; animation:c5jump 4.2s linear infinite; }
  @keyframes c5jump { 0% { stroke-dashoffset:1; } 60% { stroke-dashoffset:.42; } 66%, 94% { stroke-dashoffset:0; } 100% { stroke-dashoffset:0; opacity:0; } }
  .c5-gi .glow { animation:c5glow 5s var(--ease) infinite; }
  @keyframes c5glow { 0%, 62% { opacity:.12; } 70%, 94% { opacity:1; } 100% { opacity:.12; } }
  .c5-gi .rest { animation:c5rest 5s linear infinite; transform-box:fill-box; transform-origin:left; }
  @keyframes c5rest { 0% { transform:scaleX(0); } 62%, 100% { transform:scaleX(1); } }
  .c5-nd { padding:24px 30px; display:flex; flex-direction:column; min-height:0; }
  .c5-nd svg { flex:1; min-height:0; width:100%; cursor:crosshair; touch-action:none; }
  .c5-nd .dot, .c5-sol .dot { fill:var(--text); transition:fill .3s; }
  .c5-nd .dot.on, .c5-sol .dot.on { fill:var(--accent); }
  .c5-nd .ln, .c5-sol .ln { stroke:var(--yellow); stroke-width:9; stroke-linecap:round; fill:none; }
  .c5-nd .gh { stroke:var(--yellow); stroke-width:5; stroke-dasharray:4 14; stroke-linecap:round; }

  /* nine-dot solution */
  .c5-sol { display:grid; grid-template-columns:960px 1fr; gap:56px; flex:1; margin-top:30px; min-height:0; }
  .c5-sol .stage { padding:16px; display:flex; }
  .c5-sol .stage svg { width:100%; height:100%; }
  .c5-sol .ln { stroke-dasharray:1; stroke-dashoffset:1; transition:stroke-dashoffset .9s var(--ease-io); }
  .c5-sol .ln.in { stroke-dashoffset:0; }
  .c5-sol .box { fill:color-mix(in srgb, var(--red) 8%, transparent); stroke:var(--red); stroke-width:4; stroke-dasharray:14 12; transition:opacity .8s, transform 1s var(--ease); transform-box:fill-box; transform-origin:center; }
  .c5-sol .box.gone { opacity:0; transform:scale(1.35); }
  `;
  document.head.appendChild(css);

  /* ---------- helpers ---------- */
  const ic = (n, cls) => `<span class="c5-ico ${cls || ''}">${I(n, 'ic')}</span>`;
  const NS = 'http://www.w3.org/2000/svg';
  const mk = (tag, attrs, parent) => { const n = document.createElementNS(NS, tag); Object.entries(attrs || {}).forEach(([k, v]) => n.setAttribute(k, v)); if (parent) parent.appendChild(n); return n; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  // stage flow: n stages done, the nth one lit
  const flow = (items, cls) => `<div class="c5-flow ${cls || ''}">${items.map(s => `<div class="st"><b>${s[0]}</b><p>${s[1]}</p></div>`).join('')}</div>`;
  const lightFlow = (c, n) => c.$$('.c5-flow .st').forEach((s, i) => { s.classList.toggle('lit', i === n - 1); s.classList.toggle('done', i < n); });

  const slides = [];

  /* 1: opener */
  slides.push({
    title: 'Chapter 5 opener', cls: 'c5-opener',
    html: `
      <div class="c5-bignum rise">05</div>
      <div class="eyebrow rise">Chapter 5</div>
      <h1 class="rise d1">Thinking and <span class="grad">reasoning</span></h1>
      <p class="lead rise d2" style="max-width:1150px">How we search for solutions, why some answers arrive suddenly, and how to test what we believe.</p>
      <div class="c5-topics rise d3">${['Problem space', 'Insight', 'Experience', 'Strategies', 'Analogy', 'Expertise', 'Reasoning', 'Hypothesis testing'].map(t => `<span class="pill">${t}</span>`).join('')}</div>`,
  });

  /* 2: what is thinking */
  const codeW = [210, 160, 240, 130, 190];
  slides.push({
    title: 'What is thinking?',
    html: `
      <div class="eyebrow">Definition</div>
      <h2>What is thinking?</h2>
      <p class="lead" style="max-width:1680px">The mental process of <b>working with information</b> to form concepts, solve problems, make decisions and reflect.</p>
      <div class="grid-3 c5-think stagger" style="margin-top:34px">
        <div class="card" style="--accent:var(--teal)">
          <svg viewBox="0 0 480 250" aria-hidden="true">
            <rect class="bar" x="30" y="22" width="420" height="34" rx="9" fill="var(--accent)" opacity=".2"/>
            ${codeW.map((w, i) => `<g><text x="52" y="${48 + i * 38}" font-size="22" style="font-family:var(--mono)" fill="var(--faint)">${i + 1}</text><rect x="${92 + (i % 3) * 22}" y="${33 + i * 38}" width="${w}" height="13" rx="6" ${i === 2 ? 'class="bug"' : 'fill="var(--muted)"'}/></g>`).join('')}
          </svg>
          <h3>Logical thinking</h3><p>Based on facts, rules and reasoning</p><div class="ex">Debugging code line by line</div>
        </div>
        <div class="card" style="--accent:var(--yellow)">
          <svg viewBox="0 0 480 250" aria-hidden="true">
            <rect x="172" y="16" width="136" height="218" rx="22" fill="none" stroke="var(--line-2)" stroke-width="4"/>
            ${[[188, 38, -130, 10, -24], [246, 38, 120, -8, 18], [188, 96, -110, 70, 30], [188, 154, 130, 30, -16]].map((t, i) => `<rect class="tile" x="${t[0]}" y="${t[1]}" width="46" height="46" rx="11" fill="${['var(--teal)', 'var(--purple)', 'var(--green)', 'var(--orange)'][i]}" style="--x:${t[2]}px;--y:${t[3]}px;--r:${t[4]}deg"/>`).join('')}
            <g class="newt"><rect x="246" y="96" width="46" height="104" rx="11" fill="var(--accent)"/><path d="M269 132v32M253 148h32" stroke="#000" stroke-width="5" stroke-linecap="round"/></g>
          </svg>
          <h3>Creative thinking</h3><p>Producing new and original ideas</p><div class="ex">Designing a new app feature</div>
        </div>
        <div class="card">
          <svg viewBox="0 0 480 250" aria-hidden="true">
            <rect x="70" y="24" width="290" height="202" rx="20" fill="var(--surface-2)"/>
            ${[0, 1, 2].map(i => `<g><rect x="96" y="${56 + i * 56}" width="${[176, 206, 150][i]}" height="14" rx="7" fill="var(--muted)"/><g class="vd" style="animation-delay:${i * 1.5}s" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none">${i === 1 ? `<path d="M396 ${52 + i * 56}l22 22m0-22l-22 22" stroke="var(--red)"/>` : `<path d="M394 ${64 + i * 56}l10 10 20-22" stroke="var(--green)"/>`}</g></g>`).join('')}
            <g class="lens"><circle cx="130" cy="64" r="34" fill="color-mix(in srgb, var(--accent) 22%, transparent)" stroke="var(--accent)" stroke-width="6"/><path d="M155 89l26 26" stroke="var(--accent)" stroke-width="9" stroke-linecap="round"/></g>
          </svg>
          <h3>Critical thinking</h3><p>Analysing and judging ideas and evidence</p><div class="ex">Checking if a news post is true</div>
        </div>
      </div>
      <div class="c5-chips" data-step="1"><span class="c5-lab">It includes</span><div class="set">${['reasoning', 'imagining', 'remembering', 'judging'].map(t => `<span>${t}</span>`).join('')}</div></div>`,
    src: 'Ch5 · What is thinking?',
  });

  /* 3: problem space */
  const LAY = [[115], [40, 115, 190], [20, 68, 115, 162, 210], [20, 68, 115, 162, 210], [40, 115, 190], [115]];
  const LX = i => 40 + i * 184;
  const SE = []; // [layer, from, to]
  for (let l = 0; l < 5; l++) LAY[l].forEach((ya, a) => LAY[l + 1].forEach((yb, b) => { if (l === 0 || l === 4 || Math.abs(ya - yb) < 60) SE.push([l, a, b]); }));
  const SPATH = [0, 2, 3, 2, 1, 0];
  slides.push({
    title: 'Problem-solving and the problem space', steps: 6,
    html: `
      <div class="eyebrow">Definition</div>
      <h2>Problem-solving and the problem space</h2>
      <p class="lead" style="max-width:1680px">The process of <b>identifying</b> a problem, <b>generating</b> solutions, <b>evaluating</b> options and <b>carrying out</b> an answer.</p>
      <div class="c5-space">
        <div class="card end"><h3>Initial state</h3><p>where you are now</p></div>
        <div class="mid">
          <div class="ops"><b>Operators</b> &nbsp;allowed moves or actions</div>
          <svg viewBox="0 0 1000 230" aria-hidden="true">
            ${SE.map((e, i) => `<line data-e="${i}" x1="${LX(e[0])}" y1="${LAY[e[0]][e[1]]}" x2="${LX(e[0] + 1)}" y2="${LAY[e[0] + 1][e[2]]}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" stroke="var(--accent)" stroke-width="3"/>`).join('')}
            ${LAY.map((ys, l) => ys.map((y, k) => `<circle data-n="${l}-${k}" cx="${LX(l)}" cy="${y}" r="${l === 0 || l === 5 ? 18 : 10}" fill="var(--surface-2)" stroke="var(--line-2)" stroke-width="3"/>`).join('')).join('')}
          </svg>
        </div>
        <div class="card end goal"><h3>Goal state</h3><p>where you want to be</p></div>
      </div>
      <div class="c5-lab" style="margin:30px 0 14px">Example: planning a trip on a small budget</div>
      ${flow([['Identify', 'Money and time are limited'], ['Understand', 'List the constraints and causes'], ['Generate', 'Bus, shared car, cheap hotels'], ['Select', 'Choose the best option'], ['Implement and evaluate', 'Travel, then review']])}
      <div class="callout" data-step="6" style="margin-top:22px"><b>AI link:</b> search algorithms explore a problem space in exactly this way, from initial state to goal state.</div>`,
    src: 'Ch5 · Problem-solving and the problem space',
    enter(c) {
      const es = c.$$('[data-e]'), ns = {};
      c.$$('[data-n]').forEach(n => { ns[n.dataset.n] = n; });
      c.loop(t => {
        const k = SHOT ? 8 : (t % 8200) / 800; // layers reached
        es.forEach((l, i) => {
          const e = SE[i], on = SPATH[e[0]] === e[1] && SPATH[e[0] + 1] === e[2], found = k > 5.4;
          l.setAttribute('stroke-dashoffset', 1 - clamp(k - e[0], 0, 1));
          l.setAttribute('stroke', found && on ? 'var(--yellow)' : 'var(--accent)');
          l.setAttribute('stroke-width', found && on ? 8 : 3);
          l.setAttribute('opacity', found && !on ? .22 : on ? 1 : .6);
        });
        Object.keys(ns).forEach(id => {
          const [l, n] = id.split('-').map(Number), on = SPATH[l] === n && k > 5.4;
          ns[id].setAttribute('fill', on ? 'var(--yellow)' : k >= l ? 'var(--accent)' : 'var(--surface-2)');
        });
      });
    },
    step(c, n) { lightFlow(c, Math.min(n, 5)); },
  });

  /* ---------- Tower of Hanoi kit ---------- */
  const PX = [180, 500, 820], DW = [130, 200, 270], DC = ['var(--accent)', 'var(--teal)', 'var(--yellow)'], DN = ['Small disc', 'Medium disc', 'Large disc'], PN = 'ABC';
  const board = hits => `<svg class="c5-board" viewBox="0 24 1000 410" role="img" aria-label="Tower of Hanoi with pegs A, B and C">
      ${PX.map((x, i) => `${hits ? `<rect class="hit" data-peg="${i}" x="${x - 155}" y="20" width="310" height="410" rx="24"/>` : ''}<rect class="peg" x="${x - 7}" y="90" width="14" height="280" rx="7" pointer-events="none"/><text class="pl" x="${x}" y="424" text-anchor="middle" pointer-events="none">${PN[i]}</text>`).join('')}
      <rect class="peg" x="20" y="366" width="960" height="14" rx="7" pointer-events="none"/>
      ${DW.map((w, d) => `<g class="disc" data-d="${d}"><rect x="${-w / 2}" y="-25" width="${w}" height="50" rx="16" fill="${DC[d]}"/></g>`).join('')}
    </svg>`;
  const discAt = (root, d, peg, y) => { root.querySelector('[data-d="' + d + '"]').style.transform = `translate(${PX[peg]}px, ${y}px)`; };
  const levelY = (s, d) => 340 - 54 * s.filter((p, j) => j > d && p === s[d]).length;
  const setBoard = (root, s, lifted) => s.forEach((p, d) => discAt(root, d, p, d === lifted ? 50 : levelY(s, d)));
  const topOf = (s, p) => s.indexOf(p); // smallest disc on peg p (index 0 = small), or -1
  // every legal arrangement, laid out so that neighbouring points are one legal move apart
  const HPOS = {};
  (function lay(n, pos, st) {
    if (!n) { HPOS[st] = [(pos[0][0] + pos[1][0] + pos[2][0]) / 3, (pos[0][1] + pos[1][1] + pos[2][1]) / 3]; return; }
    const f = (Math.pow(2, n - 1) - 1) / (Math.pow(2, n) - 1);
    [0, 1, 2].forEach(p => {
      const [q, r] = [0, 1, 2].filter(x => x !== p), to = x => [pos[p][0] + (pos[x][0] - pos[p][0]) * f, pos[p][1] + (pos[x][1] - pos[p][1]) * f], np = [];
      np[p] = pos[p]; np[r] = to(q); np[q] = to(r);
      lay(n - 1, np, p + st);
    });
  })(3, [[60, 290], [300, 22], [540, 290]], '');
  const HEDGE = [];
  Object.keys(HPOS).forEach(a => Object.keys(HPOS).forEach(b => {
    if (a >= b) return;
    const s = [...a].map(Number), u = [...b].map(Number), diff = [0, 1, 2].filter(i => s[i] !== u[i]);
    if (diff.length === 1 && topOf(s, s[diff[0]]) === diff[0] && topOf(u, u[diff[0]]) === diff[0]) HEDGE.push([a, b]);
  }));
  const SOL = [[0, 2], [1, 1], [0, 1], [2, 2], [0, 0], [1, 2], [0, 2]]; // [disc, to peg], exactly as printed on the slide
  const SOLS = [[0, 0, 0]]; SOL.forEach(m => { const s = SOLS[SOLS.length - 1].slice(); s[m[0]] = m[1]; SOLS.push(s); });

  /* 4: Hanoi, play it */
  slides.push({
    title: 'Try it: Tower of Hanoi',
    html: `
      <div class="eyebrow">Problem space in action <span class="pill neutral">Tap a peg to lift, tap another to drop</span></div>
      <h2>The Tower of Hanoi</h2>
      <div class="c5-hrow">
        <div>
          <div class="card" style="padding:18px 26px">${board(true)}</div>
          <div class="c5-hstat"><span class="pill c5-cnt">Moves: 0</span><span class="msg"></span><button class="btn sm c5-re">Restart</button></div>
          <div class="callout" data-step="1" style="margin-top:16px"><b>Strategy used: means-end analysis.</b> The main goal (move the big disc to C) needs a subgoal first (clear the two small discs onto B).</div>
        </div>
        <div class="col" style="gap:22px">
          <div><p style="font-size:29px;white-space:nowrap"><b class="accent">Goal:</b> move all three discs from peg A to peg C.</p>
            <ul class="c5-rules"><li style="color:var(--muted)">Rules (operators)</li>${['Move one disc at a time', 'Only the top disc can move', 'Never put a larger disc on a smaller one'].map(r => `<li>${ic('check', 'sm')}${r}</li>`).join('')}</ul></div>
          <div class="card" style="padding:20px 24px;flex:1">
            <span class="c5-lab">You, inside the problem space</span>
            <svg class="c5-map" viewBox="0 0 600 340" aria-hidden="true" style="margin-top:10px">
              ${HEDGE.map(e => `<line data-h="${e[0]}-${e[1]}" x1="${HPOS[e[0]][0]}" y1="${HPOS[e[0]][1]}" x2="${HPOS[e[1]][0]}" y2="${HPOS[e[1]][1]}"/>`).join('')}
              ${Object.keys(HPOS).map(k => `<circle class="st" data-s="${k}" cx="${HPOS[k][0]}" cy="${HPOS[k][1]}" r="8"/>`).join('')}
              <circle cx="540" cy="290" r="18" fill="none" stroke="var(--yellow)" stroke-width="5"/>
              <circle class="me" r="13" cx="60" cy="290"/>
              <text class="c5-t" x="60" y="336" text-anchor="middle">Initial state</text><text class="c5-t" x="540" y="336" text-anchor="middle" style="fill:var(--yellow)">Goal state</text>
            </svg>
            <p style="font-size:25px;margin-top:12px">Each dot is one legal arrangement. Each line is one legal move.</p>
          </div>
        </div>
      </div>`,
    src: 'Ch5 · Problem space in action: the Tower of Hanoi',
    enter(c) {
      const root = c.$('.c5-board'), msg = c.$('.msg'), cnt = c.$('.c5-cnt'), me = c.$('.me'), hits = c.$$('.hit');
      let s, sel, n;
      const say = h => { msg.innerHTML = h; };
      const reset = () => {
        s = [0, 0, 0]; sel = -1; n = 0; cnt.textContent = 'Moves: 0';
        say('What is the fewest number of moves?');
        setBoard(root, s); hits.forEach(h => h.classList.remove('sel'));
        c.$$('.c5-map .tr').forEach(l => l.classList.remove('tr')); c.$$('.c5-map .vis').forEach(l => l.classList.remove('vis'));
        me.setAttribute('cx', HPOS['000'][0]); me.setAttribute('cy', HPOS['000'][1]);
      };
      const bad = h => { say(h); root.classList.remove('no'); void root.getBoundingClientRect(); root.classList.add('no'); };
      const tap = p => {
        if (s.every(x => x === 2)) return;
        if (sel < 0) {
          const d = topOf(s, p); if (d < 0) { bad('That peg is empty.'); return; }
          sel = p; hits[p].classList.add('sel'); setBoard(root, s, d); say(`<b>${DN[d]}</b> lifted. Where should it go?`); return;
        }
        const d = topOf(s, sel), t = topOf(s, p); hits[sel].classList.remove('sel');
        if (p === sel) { sel = -1; setBoard(root, s); say('Put back.'); return; }
        if (t >= 0 && t < d) { setBoard(root, s); sel = -1; bad('<b>Not allowed:</b> never put a larger disc on a smaller one.'); return; }
        const from = s.join(''); discAt(root, d, p, 50);
        s = s.slice(); s[d] = p; sel = -1; n++;
        const now = s.slice(); c.timeout(() => { if (now.join('') === s.join('') && sel < 0) setBoard(root, s); }, 300);
        const to = s.join(''), key = from < to ? from + '-' + to : to + '-' + from;
        c.$('[data-h="' + key + '"]').classList.add('tr'); [from, to].forEach(k => c.$('[data-s="' + k + '"]').classList.add('vis'));
        me.setAttribute('cx', HPOS[to][0]); me.setAttribute('cy', HPOS[to][1]);
        cnt.textContent = 'Moves: ' + n;
        if (to === '222') say(n === 7 ? '<b>Solved in 7 moves.</b> That is the minimum.' : `<b>Solved in ${n} moves.</b> It can be done in fewer.`);
        else say(`${DN[d]} to ${PN[p]}.`);
      };
      hits.forEach(h => c.on(h, 'click', () => tap(+h.dataset.peg)));
      c.on(c.$('.c5-re'), 'click', reset);
      reset();
    },
  });

  /* 5: Hanoi, solution */
  slides.push({
    title: 'Tower of Hanoi: 7 moves', steps: 7,
    html: `
      <div class="eyebrow">Solution <span class="pill neutral">Press → for each move</span></div>
      <h2>Tower of Hanoi: solution in 7 moves</h2>
      <div class="c5-hrow">
        <div>
          <div class="card" style="padding:18px 26px">${board(false)}</div>
          <div class="c5-lab" style="margin-top:24px">Means-end analysis</div>
          <div class="c5-phase"><div><b>Subgoal</b>Clear the two small discs onto B</div><div><b>Main goal</b>Move the large disc to C</div><div><b>Finally</b>Move the two small discs from B onto C</div></div>
        </div>
        <div>
          <div class="c5-mcard"><div class="c5-lab">Minimum moves</div>
          <div class="c5-form" style="margin-top:10px">2³ − 1 = <span class="accent">7</span></div></div>
          <ol class="c5-moves" style="margin-top:26px">${['Small disc: A to C', 'Medium disc: A to B', 'Small disc: C to B', 'Large disc: A to C', 'Small disc: B to A', 'Medium disc: B to C', 'Small disc: A to C'].map((m, i) => `<li><i>${i + 1}</i>${m}</li>`).join('')}</ol>
          <div class="callout" data-step="7" style="margin-top:18px"><b>Result:</b> all three discs on peg C</div>
        </div>
      </div>`,
    src: 'Ch5 · Tower of Hanoi: solution in 7 moves',
    enter(c) { c.data.at = -1; c.data.tok = 0; },
    step(c, n) {
      const root = c.$('.c5-board'), tok = ++c.data.tok, prev = c.data.at; c.data.at = n;
      if (n === prev + 1 && n > 0 && !SHOT) {
        const [d, p] = SOL[n - 1], old = SOLS[n - 1];
        setBoard(root, old, d);
        c.timeout(() => { if (tok === c.data.tok) discAt(root, d, p, 50); }, 280);
        c.timeout(() => { if (tok === c.data.tok) setBoard(root, SOLS[n]); }, 580);
      } else setBoard(root, SOLS[n]);
      c.$$('.c5-moves li').forEach((l, i) => { l.classList.toggle('lit', i === n - 1); l.classList.toggle('done', i < n); });
      const ph = n === 0 ? -1 : n <= 3 ? 0 : n === 4 ? 1 : 2;
      c.$$('.c5-phase div').forEach((b, i) => { b.classList.toggle('lit', i === ph); b.classList.toggle('done', i < ph); });
    },
  });

  /* ---------- nine-dot kit ---------- */
  const DOTS = []; [90, 220, 350].forEach(y => [190, 320, 450].forEach(x => DOTS.push([x, y])));
  const NINE = [[190, 90], [580, 90], [190, 480], [190, 90], [450, 350]];
  const segDist = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], k = clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(p[0] - a[0] - dx * k, p[1] - a[1] - dy * k); };
  const joined = pts => DOTS.map(d => pts.some((p, i) => i && segDist(d, pts[i - 1], p) < 16));
  Deck.c5check = { joined, NINE, SOLS, HEDGE, HPOS }; // used by the content check

  /* 6: Gestalt and insight, with the nine-dot problem to try */
  slides.push({
    title: 'The Gestalt approach: insight',
    html: `
      <div class="eyebrow">Gestalt psychology</div>
      <h2>The Gestalt approach: insight</h2>
      <p class="lead" style="max-width:1680px">Problem-solving is not only slow trial and error. It often needs a <b>new way of seeing the whole problem</b>, which produces a sudden "aha!" moment called <b>insight</b>.</p>
      <div class="c5-ges">
        <div class="col stagger" style="gap:14px">
          <div class="card c5-gi"><svg viewBox="0 0 200 126" aria-hidden="true">${[0, 1, 2, 3].map(i => `<rect class="q" x="${8 + i * 48}" y="43" width="40" height="40" rx="9" fill="${i % 2 ? 'var(--teal)' : 'var(--accent)'}" style="--x:${[48, 48, -48, -48][i]}px;--y:${[-24, -24, 24, 24][i]}px"/>`).join('')}</svg><div><h3>Restructuring</h3><p>Change how the problem is represented in the mind</p></div></div>
          <div class="card c5-gi"><svg viewBox="0 0 200 126" aria-hidden="true"><path d="M8 116H194" stroke="var(--line-2)" stroke-width="3"/><path class="jump" pathLength="1" d="M8 106 L110 102 L122 18 L192 16" fill="none" stroke="var(--yellow)" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/></svg><div><h3>Insight</h3><p>The solution appears suddenly and all at once</p></div></div>
          <div class="card c5-gi"><svg viewBox="0 0 200 126" aria-hidden="true"><g transform="translate(64 2) scale(3)" fill="none" stroke="var(--line-2)" stroke-width="1.7" stroke-linecap="round"><path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"/></g><g class="glow" transform="translate(64 2) scale(3)"><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z" fill="var(--yellow)"/></g><rect x="20" y="104" width="160" height="10" rx="5" fill="var(--surface-2)"/><rect class="rest" x="20" y="104" width="160" height="10" rx="5" fill="var(--accent)"/></svg><div><h3>Incubation</h3><p>A break from the problem can help the answer appear</p></div></div>
        </div>
        <div class="card c5-nd">
          <div class="row" style="justify-content:space-between;gap:16px"><div><h3 style="font-size:36px;margin:0">Try it: the nine-dot problem</h3><p style="font-size:25px;margin-top:6px">Join all 9 dots with 4 straight lines, without lifting your pen or retracing.</p></div><button class="btn sm c5-re">Restart</button></div>
          <svg viewBox="60 20 640 500" aria-label="Nine dots. Click to place each end of a line."><rect x="60" y="20" width="640" height="500" fill="transparent"/><g class="lines"></g><line class="gh" opacity="0"/>${DOTS.map(d => `<circle class="dot" cx="${d[0]}" cy="${d[1]}" r="16" pointer-events="none"/>`).join('')}</svg>
          <div class="row" style="justify-content:space-between;min-height:44px"><span class="pill c5-cnt">Lines: 0 of 4</span><span class="msg" style="font-size:26px;color:var(--muted)"></span></div>
        </div>
      </div>
      <div class="callout" data-step="1" style="margin-top:20px">Most people fail until they <b>restructure the problem</b>. Hint: who said you must stay inside?</div>`,
    src: 'Ch5 · The Gestalt approach: insight',
    enter(c) {
      const svg = c.$('.c5-nd svg'), g = c.$('.lines'), gh = c.$('.gh'), dots = c.$$('.c5-nd .dot'), msg = c.$('.msg'), cnt = c.$('.c5-cnt');
      let pts = [];
      const at = e => {
        const m = svg.getScreenCTM().inverse(), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m);
        const gx = 190 + Math.round((p.x - 190) / 130) * 130, gy = 90 + Math.round((p.y - 90) / 130) * 130; // gentle snap to the dot grid, inside or outside the square
        return Math.hypot(gx - p.x, gy - p.y) < 40 ? [gx, gy] : [p.x, p.y];
      };
      const paint = () => {
        g.innerHTML = pts.slice(1).map((p, i) => `<line class="ln" x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${p[0]}" y2="${p[1]}"/>`).join('');
        const hit = joined(pts), n = Math.max(0, pts.length - 1), k = hit.filter(Boolean).length;
        dots.forEach((d, i) => d.classList.toggle('on', hit[i] || (pts.length === 1 && segDist(DOTS[i], pts[0], pts[0]) < 16)));
        cnt.textContent = 'Lines: ' + n + ' of 4';
        msg.innerHTML = !pts.length ? 'Tap a dot to start.' : k === 9 ? '<b style="color:var(--green)">All 9 dots joined. That is insight.</b>' : n === 4 ? `${k} of 9 joined. Restart and see it differently.` : n ? `${k} of 9 joined` : 'Tap where the line should end.';
      };
      const reset = () => { pts = []; gh.setAttribute('opacity', 0); paint(); };
      c.on(svg, 'click', e => { if (pts.length > 4) return; const p = at(e), l = pts[pts.length - 1]; if (l && Math.hypot(l[0] - p[0], l[1] - p[1]) < 20) return; pts.push(p); gh.setAttribute('opacity', 0); paint(); });
      c.on(svg, 'pointermove', e => {
        if (!pts.length || pts.length > 4) return; const p = at(e), l = pts[pts.length - 1];
        Object.entries({ x1: l[0], y1: l[1], x2: p[0], y2: p[1], opacity: .7 }).forEach(([k, v]) => gh.setAttribute(k, v));
      });
      c.on(c.$('.c5-re'), 'click', reset);
      reset();
    },
  });

  /* 7: nine-dot solution */
  slides.push({
    title: 'Nine-dot problem: solution', steps: 4,
    html: `
      <div class="eyebrow">Solution <span class="pill neutral">Press → for each line</span></div>
      <h2>Nine-dot problem: the four-line solution</h2>
      <div class="c5-sol">
        <div class="card stage"><svg viewBox="60 30 640 480" aria-hidden="true">
          <rect class="box" x="150" y="50" width="340" height="340" rx="26"/><text class="box-t c5-s" x="510" y="376" style="fill:var(--red);transition:opacity .5s">assumed boundary</text>
          ${NINE.slice(1).map((p, i) => `<line class="ln" pathLength="1" x1="${NINE[i][0]}" y1="${NINE[i][1]}" x2="${p[0]}" y2="${p[1]}"/>`).join('')}
          ${DOTS.map(d => `<circle class="dot" cx="${d[0]}" cy="${d[1]}" r="15"/>`).join('')}
          <text class="c5-t" x="172" y="66" text-anchor="end">Start</text>
          ${[[540, 72], [536, 182], [164, 440], [366, 250]].map((p, i) => `<text class="nl c5-t" x="${p[0]}" y="${p[1]}" text-anchor="middle" style="fill:var(--yellow);font-size:28px;font-weight:800;transition:opacity .5s .5s">${i + 1}</text>`).join('')}
        </svg></div>
        <div>
          <h3>The key insight</h3>
          <p style="font-size:33px;margin-top:10px">The lines can extend <b class="accent">beyond the square</b> formed by the dots.</p>
          <ol class="c5-moves" style="margin-top:26px;gap:10px">${['Right across the top, then beyond.', 'Diagonally down-left, then outside.', 'Straight up to the starting dot.', 'Diagonally down-right to finish.'].map((m, i) => `<li><i>${i + 1}</i>${m}</li>`).join('')}</ol>
          <div data-step="4" style="margin-top:26px"><h3 style="color:var(--yellow)">All 9 dots joined with 4 continuous lines</h3>
          <div class="callout" style="margin-top:22px"><b>Restructuring:</b> remove the assumed boundary to see a new solution.</div></div>
        </div>
      </div>`,
    src: 'Ch5 · Nine-dot problem: the four-line solution',
    step(c, n) {
      const hit = joined(NINE.slice(0, n + 1));
      c.$$('.c5-sol .ln').forEach((l, i) => l.classList.toggle('in', i < n));
      c.$$('.nl').forEach((l, i) => { l.style.opacity = i < n ? 1 : 0; });
      c.$$('.c5-sol .dot').forEach((d, i) => d.classList.toggle('on', n === 0 ? i === 0 : hit[i]));
      c.$('.box').classList.toggle('gone', n > 0); c.$('.box-t').style.opacity = n > 0 ? 0 : 1;
      c.$$('.c5-moves li').forEach((l, i) => { l.classList.toggle('lit', i === n - 1); l.classList.toggle('done', i < n); });
    },
  });

  const css2 = document.createElement('style');
  css2.textContent = `
  /* experience */
  .c5-exp { display:grid; grid-template-columns:560px 1fr 1fr; gap:28px; flex:1; margin-top:44px; min-height:0; }
  .c5-exp .card { display:flex; flex-direction:column; padding:30px 32px; }
  .c5-exp svg { width:100%; flex:1; min-height:0; display:block; margin-bottom:22px; }
  .c5-exp .card p { font-size:30px; }
  .c5-exp .help { --accent:var(--green); }
  .c5-exp .hind { --accent:var(--red); }

  /* strategies */
  .c5-str { table-layout:fixed; font-size:26px; }
  .c5-str td { padding:10px 20px; line-height:1.28; }
  .c5-str th:nth-child(1) { width:15%; } .c5-str th:nth-child(2) { width:25%; }
  .c5-demo { display:grid; grid-template-columns:1fr 480px; gap:30px; margin-top:26px; flex:1; min-height:0; }
  .c5-demo .card { padding:0; }
  .c5-demo canvas { width:100%; height:100%; display:block; }

  /* analogy */
  .c5-ana { margin-top:24px; padding:16px 30px; flex:none; }
  .c5-ana svg { width:100%; height:256px; display:block; }
  .c5-ana .ed { stroke:var(--line); stroke-width:4; transition:stroke .6s, stroke-width .6s; }
  .c5-ana.s1 .ed { stroke:var(--text); stroke-width:6; }
  .c5-ana .mp { fill:none; stroke:var(--yellow); stroke-width:3.5; stroke-dasharray:1; stroke-dashoffset:1; transition:stroke-dashoffset .9s var(--ease-io), opacity .6s; }
  .c5-ana.s2 .mp { stroke-dashoffset:0; }
  .c5-ana.s3 .mp { opacity:.18; }
  .c5-ana .so { stroke:var(--green); stroke-width:13; stroke-linecap:round; stroke-dasharray:1; stroke-dashoffset:0; }
  .c5-ana .tg { stroke-dashoffset:1; transition:stroke-dashoffset .5s var(--ease-io); }
  .c5-ana.s3 .tg { stroke-dashoffset:0; }
  .c5-ana .nt { opacity:0; transition:opacity .5s; }
  .c5-ana.s1 .nt { opacity:1; }
  .c5-3 { display:grid; grid-template-columns:repeat(3,1fr); gap:22px; margin-top:22px; }
  .c5-3 .card { padding:12px 30px; opacity:.5; }
  .c5-3 .card h3 { font-size:36px; margin-bottom:6px; }
  .c5-3 .card.lit { opacity:1; border-color:var(--accent); background:var(--accent-soft); }
  .c5-3 .card.done { opacity:1; }

  /* expertise */
  .c5-ext { margin-top:40px; flex:1; min-height:0; }
  .c5-ext .card { padding:24px 26px 30px; display:flex; flex-direction:column; }
  .c5-ext svg { width:100%; height:322px; flex:none; display:block; border-radius:18px; background:var(--bg-2); margin-bottom:24px; }
  .c5-ext .card h3 { font-size:36px; }
  .c5-ext .mv { animation:c5mv 6s var(--ease-io) infinite; }
  @keyframes c5mv { 0%, 22% { transform:translate(var(--x), var(--y)); } 48%, 90% { transform:none; } 100% { transform:translate(var(--x), var(--y)); } }
  .c5-ext .ap { animation:c5ap 6s infinite; }
  @keyframes c5ap { 0%, 44% { opacity:0; } 54%, 90% { opacity:1; } 100% { opacity:0; } }
  .c5-ext .da { animation:c5da 6s infinite; }
  @keyframes c5da { 0%, 40% { opacity:1; } 54%, 90% { opacity:.16; } 100% { opacity:1; } }
  .c5-ext .ld { animation:c5ld 6s var(--ease-io) infinite; transform-box:fill-box; transform-origin:left; }
  @keyframes c5ld { 0%, 20% { transform:scaleX(1); } 55%, 90% { transform:scaleX(.18); } 100% { transform:scaleX(1); } }
  .c5-ext .gr { animation:c5gr 6s var(--ease) infinite; transform-box:fill-box; transform-origin:bottom; }
  @keyframes c5gr { 0%, 8% { transform:scaleY(.28); } 40%, 92% { transform:scaleY(1); } 100% { transform:scaleY(.28); } }

  /* novice and expert */
  .c5-ne { margin-top:34px; }
  .c5-ne td { padding:11px 22px; vertical-align:middle; font-size:28px; }
  .c5-ne td:first-child { width:260px; font-size:28px; }
  .c5-ne td > div { display:flex; align-items:center; gap:28px; }
  .c5-ne svg { width:210px; height:84px; flex:none; }
  .c5-ne th.ex { color:var(--green); }
  .c5-ne td.ex { color:var(--text); }
  .c5-ne .r { opacity:0; transform:translateY(14px); transition:opacity .6s, transform .7s var(--ease); }
  .slide.active .c5-ne .r { opacity:1; transform:none; }
  .c5-ne tr:nth-child(2) .r { transition-delay:.1s } .c5-ne tr:nth-child(3) .r { transition-delay:.2s } .c5-ne tr:nth-child(4) .r { transition-delay:.3s } .c5-ne tr:nth-child(5) .r { transition-delay:.4s }
  `;
  document.head.appendChild(css2);

  /* 8: experience */
  slides.push({
    title: 'Experience: help or hindrance?',
    html: `
      <div class="eyebrow">The role of experience</div>
      <h2>Experience: help or hindrance?</h2>
      <div class="c5-exp">
        <div class="card help">
          <svg viewBox="0 0 500 360" aria-hidden="true">
            ${[0, 1, 2].map(i => `<g transform="translate(330 ${30 + i * 108})"><rect width="150" height="88" rx="18" fill="var(--surface-2)" stroke="${i === 1 ? 'var(--green)' : 'var(--line-2)'}" stroke-width="${i === 1 ? 5 : 2}"/>${['<circle cx="75" cy="44" r="22" fill="var(--muted)"/>', '<path d="M75 18l28 50H47z" fill="var(--green)"/>', '<rect x="54" y="23" width="42" height="42" rx="6" fill="var(--muted)"/>'][i]}</g>`).join('')}
            <path d="M70 138l34 62H36z" fill="var(--green)"><animateTransform attributeName="transform" type="scale" values="1;1.06;1" dur="2.4s" repeatCount="indefinite" additive="sum"/></path>
            <path d="M128 174H318" stroke="var(--green)" stroke-width="6" class="flow-dash"/>
            <text class="c5-s" x="70" y="240" text-anchor="middle">new problem</text><text class="c5-s" x="405" y="18" text-anchor="middle">prior knowledge</text>
          </svg>
          <h3>Experience helps</h3><p>Prior knowledge lets us solve <b style="color:var(--text)">familiar problems fast</b> and spot <b style="color:var(--text)">useful analogies</b>. Experts rely on this.</p>
        </div>
        <div class="card hind" data-step="1">
          <svg viewBox="0 0 500 360" aria-hidden="true">
            <path id="c5old" d="M50 290 C 50 60, 190 40, 200 170 S 330 330, 350 180 S 420 60, 450 90" fill="none" stroke="var(--surface-2)" stroke-width="44" stroke-linecap="round"/>
            <path d="M50 290 C 50 60, 190 40, 200 170 S 330 330, 350 180 S 420 60, 450 90" fill="none" stroke="var(--red)" stroke-width="3" opacity=".6"/>
            <path d="M50 290 L450 90" stroke="var(--green)" stroke-width="5" stroke-dasharray="6 16" stroke-linecap="round"/>
            <circle cx="50" cy="290" r="16" fill="var(--text)"/><circle cx="450" cy="90" r="16" fill="none" stroke="var(--text)" stroke-width="6"/>
            ${[0, 1.5, 3].map(b => `<circle r="14" fill="var(--red)"><animateMotion dur="4.5s" begin="${-b}s" repeatCount="indefinite" path="M50 290 C 50 60, 190 40, 200 170 S 330 330, 350 180 S 420 60, 450 90"/></circle>`).join('')}
            <text class="c5-s" x="120" y="40" text-anchor="middle" style="fill:var(--red)">old method</text><text class="c5-s" x="130" y="330" style="fill:var(--green)">another route</text>
          </svg>
          <h3>Trap 1: mental set</h3><p>Repeating an <b style="color:var(--text)">old method</b> even when it is unsuitable.</p>
        </div>
        <div class="card hind" data-step="2">
          <svg viewBox="0 0 500 360" aria-hidden="true">
            ${[0, 1, 2, 3, 4, 5].map(i => { const a = -Math.PI / 2 + i * Math.PI / 3, x = 250 + Math.cos(a) * 138, y = 184 + Math.sin(a) * 138; return `<g><line x1="${250 + Math.cos(a) * 56}" y1="${184 + Math.sin(a) * 56}" x2="${250 + Math.cos(a) * 108}" y2="${184 + Math.sin(a) * 108}" stroke="${i ? 'var(--line-2)' : 'var(--red)'}" stroke-width="${i ? 3 : 8}" ${i ? 'stroke-dasharray="5 10"' : ''} stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="26" fill="${i ? 'transparent' : 'var(--red)'}" stroke="${i ? 'var(--line-2)' : 'var(--red)'}" stroke-width="3" ${i ? 'stroke-dasharray="5 8"' : 'class="pulse"'}/></g>`; }).join('')}
            <g transform="translate(206 140) scale(3.7)" fill="var(--surface-2)" stroke="var(--text)" stroke-width="1.5" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7z"/><path d="M3.3 7L12 12l8.7-5M12 22V12"/></g>
            <text class="c5-s" x="290" y="38" style="fill:var(--red)">usual function</text><text class="c5-s" x="250" y="372" text-anchor="middle">other uses go unseen</text>
          </svg>
          <h3>Trap 2: functional fixedness</h3><p>Seeing an object <b style="color:var(--text)">only in its usual function</b>.</p>
        </div>
      </div>
      <div class="callout" data-step="2" style="margin-top:24px;--accent:var(--red)"><b>Experience hinders</b> when old habits narrow our thinking.</div>`,
    src: 'Ch5 · The role of experience: help or hindrance? (trap definitions from Ch3)',
  });

  /* 9: strategies, each with a live demo */
  const STR = [
    ['Trial and error', 'Try options until one works', 'Simple when options are few', 'Slow for complex problems', 'Trying keys in a lock'],
    ['Algorithm', 'Step-by-step procedure that guarantees a solution', 'Accurate and logical', 'Slow for large problems', 'A formula; sorting a list'],
    ['Heuristic', 'Rule of thumb or mental shortcut', 'Fast and practical', 'Can lead to errors or bias', 'Means-end analysis, working backward'],
    ['Insight', 'Sudden restructuring of the problem', 'Solves "stuck" problems', 'Cannot be forced', 'The nine-dot solution'],
  ];
  const SORT = (() => { const a = [5, 2, 7, 1, 6, 3, 4], out = [[a.slice(), -1]]; for (let i = 0; i < a.length; i++) for (let j = 0; j < a.length - 1 - i; j++) { if (a[j] > a[j + 1]) [a[j], a[j + 1]] = [a[j + 1], a[j]]; out.push([a.slice(), j]); } return out; })();
  const HPATH = [[0, 2], [1, 2], [2, 2], [3, 1], [4, 1], [5, 2], [6, 2], [7, 1], [8, 2], [9, 2], [10, 2]];
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const DEMO = [
    // keys tried one at a time
    (g, t, C) => {
      const N = 6, good = 4, T = 900, k = Math.min(good, Math.floor((t % (T * 7.5)) / T)), f = clamp(((t % (T * 7.5)) - k * T) / T, 0, 1), open = k === good && f > .55;
      const go = Math.sin(clamp(f, 0, 1) * Math.PI), inn = k === good ? clamp(f * 2, 0, 1) : go;
      for (let i = 0; i < N; i++) {
        const y0 = 46 + i * 46, x0 = 130, x = i === k ? x0 + (640 - x0) * inn : x0, y = i === k ? y0 + (160 - y0) * inn : y0, tried = i < k;
        g.strokeStyle = i === k ? (open ? C.green : C.accent) : tried ? C.red : C.muted; g.globalAlpha = tried ? .35 : 1; g.lineWidth = 8; g.lineCap = 'round';
        g.beginPath(); g.arc(x, y, 14, 0, 7); g.moveTo(x + 14, y); g.lineTo(x + 92, y); g.moveTo(x + 72, y); g.lineTo(x + 72, y + 10 + (i % 3) * 4); g.moveTo(x + 88, y); g.lineTo(x + 88, y + 9 + (i % 2) * 7); g.stroke(); g.globalAlpha = 1;
      }
      const L = 850; g.lineWidth = 16; g.strokeStyle = open ? C.green : C.muted; g.beginPath(); g.arc(L + (open ? 60 : 0), 112 - (open ? 10 : 0), 46, Math.PI, 0); g.lineTo(L + 46 + (open ? 60 : 0), 150); g.stroke();
      g.fillStyle = open ? C.green : C.surface2; rr(g, L - 78, 146, 156, 116, 22); g.fill(); g.fillStyle = C.bg; g.beginPath(); g.arc(L, 196, 13, 0, 7); g.fill(); g.fillRect(L - 5, 196, 10, 34);
      return open ? 'Key ' + (good + 1) + ' works' : 'Trying key ' + (k + 1);
    },
    // sorting a list, one fixed step after another
    (g, t, C) => {
      const T = 330, i = Math.min(SORT.length - 1, Math.floor((t % (T * (SORT.length + 7))) / T)), [a, j] = SORT[i], done = i === SORT.length - 1;
      a.forEach((v, k) => { g.fillStyle = done ? C.green : k === j || k === j + 1 ? C.accent : C.surface3; rr(g, 120 + k * 136, 290 - v * 34, 104, v * 34, 12); g.fill(); g.fillStyle = done || k === j || k === j + 1 ? '#fff' : C.text; g.font = '700 26px InterVar, sans-serif'; g.textAlign = 'center'; g.fillText(v, 172 + k * 136, 280); });
      return done ? 'Sorted, guaranteed' : 'Step ' + i + ': compare, swap if needed';
    },
    // shortcut: straight for the goal, most of the space unexplored
    (g, t, C) => {
      const P = (c, r) => [130 + c * 92, 46 + r * 62], k = clamp((t % 6200) / 420, 0, HPATH.length - 1), i = Math.floor(k), f = k - i;
      for (let c = 0; c < 11; c++) for (let r = 0; r < 5; r++) { const p = P(c, r); g.fillStyle = C.surface3; g.beginPath(); g.arc(p[0], p[1], 7, 0, 7); g.fill(); }
      const pts = HPATH.slice(0, i + 1).map(p => P(p[0], p[1])); if (i < HPATH.length - 1) { const a = P(...HPATH[i]), b = P(...HPATH[i + 1]); pts.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); }
      g.strokeStyle = C.accent; g.lineWidth = 9; g.lineCap = g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, n) => n ? g.lineTo(...p) : g.moveTo(...p)); g.stroke();
      const z = P(10, 2); g.strokeStyle = C.yellow; g.lineWidth = 6; g.beginPath(); g.arc(z[0], z[1], 24, 0, 7); g.stroke();
      const e = pts[pts.length - 1]; g.fillStyle = C.text; g.beginPath(); g.arc(e[0], e[1], 14, 0, 7); g.fill();
      return i === HPATH.length - 1 ? 'Fast and practical, but can lead to errors' : 'Rule of thumb: a mental shortcut';
    },
    // stuck, then everything at once
    (g, t, C) => {
      const k = (t % 6000) / 6000, on = k > .55, q = p => [p[0] * .56 + 360, p[1] * .56 + 14];
      if (on) { g.strokeStyle = C.yellow; g.lineWidth = 8; g.lineCap = g.lineJoin = 'round'; g.globalAlpha = clamp((k - .55) * 22, 0, 1); g.beginPath(); NINE.forEach((p, i) => i ? g.lineTo(...q(p)) : g.moveTo(...q(p))); g.stroke(); g.globalAlpha = 1; }
      else { const j = Math.floor(k * 24) % 4, a = [[0, 8], [2, 6], [1, 7], [3, 5]][j]; g.strokeStyle = C.red; g.globalAlpha = .55; g.lineWidth = 5; g.setLineDash([8, 12]); g.beginPath(); g.moveTo(...q(DOTS[a[0]])); g.lineTo(...q(DOTS[a[1]])); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
      DOTS.forEach(d => { const p = q(d); g.fillStyle = on ? C.accent : C.text; g.beginPath(); g.arc(p[0], p[1], 11, 0, 7); g.fill(); });
      return on ? 'Aha! All at once' : 'Stuck…';
    },
  ];
  slides.push({
    title: 'Problem-solving strategies', steps: 3,
    html: `
      <div class="eyebrow">Four ways to solve <span class="pill neutral">Tap a row to watch it work</span></div>
      <h2>Problem-solving strategies</h2>
      <table class="tbl clickrows c5-str" style="margin-top:28px"><thead><tr><th>Strategy</th><th>What it is</th><th>Strength</th><th>Weakness</th><th>Example</th></tr></thead>
        <tbody>${STR.map((r, i) => `<tr data-r="${i}">${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>
      <div class="c5-demo">
        <div class="card"><canvas width="1180" height="320" aria-hidden="true"></canvas></div>
        <div class="col" style="justify-content:center;gap:18px"><span class="c5-lab c5-dn"></span><div class="c5-dc" style="font-size:40px;font-weight:700;letter-spacing:-.02em;line-height:1.15;min-height:94px"></div>
          <p style="font-size:26px;color:var(--muted)"><b class="accent">Algorithms</b> suit computers; <b class="accent">heuristics</b> suit people and many AI systems facing huge problem spaces.</p></div>
      </div>`,
    src: 'Ch5 · Problem-solving strategies',
    enter(c) {
      const cv = c.$('canvas'), g = cv.getContext('2d'), cap = c.$('.c5-dc'); let last = '';
      c.data.t0 = 0; c.data.k = 0;
      c.data.show = k => { c.data.k = k; c.data.t0 = null; c.$$('[data-r]').forEach((r, i) => r.classList.toggle('hot', i === k)); c.$('.c5-dn').textContent = STR[k][0]; };
      c.$$('[data-r]').forEach(r => c.on(r, 'click', () => c.data.show(+r.dataset.r)));
      c.loop(t => {
        if (c.data.t0 == null) c.data.t0 = t;
        const s = getComputedStyle(c.el), v = n => s.getPropertyValue(n).trim(), light = document.documentElement.dataset.theme === 'light';
        const C = { accent: v('--rose'), green: v('--green'), red: v('--red'), yellow: v('--yellow'), text: v('--text'), muted: v('--muted'), surface2: v('--surface-2'), surface3: light ? '#c9c9d1' : '#3a3a42', bg: v('--surface') };
        g.clearRect(0, 0, 1180, 320);
        const txt = DEMO[c.data.k](g, SHOT ? 4400 : t - c.data.t0, C);
        if (txt !== last) cap.textContent = last = txt;
      });
    },
    step(c, n) { c.data.show(n); },
  });

  /* 10: analogy */
  const GA = [[70, 180], [230, 70], [250, 290], [430, 110], [420, 300], [570, 200]];
  const GB = [[1580, 60], [1390, 80], [1520, 220], [1230, 130], [1370, 310], [1110, 280]]; // same structure, different look
  const GE = [[0, 1], [0, 2], [1, 3], [2, 4], [2, 3], [3, 5], [4, 5]], GS = [[0, 2], [2, 3], [3, 5]];
  slides.push({
    title: 'Analogical problem solving', steps: 3,
    html: `
      <div class="eyebrow">Learning from a past solution</div>
      <h2>Analogical problem solving</h2>
      <p class="lead" style="max-width:1680px">Solves a <b>new problem (the target)</b> by using the solution to a <b>similar past problem (the source)</b>. The two share a <b>deep structure</b>, even if they look different.</p>
      <div class="card c5-ana">
        <svg viewBox="0 0 1640 384" aria-hidden="true">
          ${GE.map(e => `<line class="ed" x1="${GA[e[0]][0]}" y1="${GA[e[0]][1]}" x2="${GA[e[1]][0]}" y2="${GA[e[1]][1]}"/><line class="ed" x1="${GB[e[0]][0]}" y1="${GB[e[0]][1]}" x2="${GB[e[1]][0]}" y2="${GB[e[1]][1]}"/>`).join('')}
          ${GS.map((e, i) => `<line class="so" pathLength="1" x1="${GA[e[0]][0]}" y1="${GA[e[0]][1]}" x2="${GA[e[1]][0]}" y2="${GA[e[1]][1]}"/><line class="so tg" style="transition-delay:${.3 + i * .5}s" pathLength="1" x1="${GB[e[0]][0]}" y1="${GB[e[0]][1]}" x2="${GB[e[1]][0]}" y2="${GB[e[1]][1]}"/>`).join('')}
          ${GA.map((p, i) => `<path class="mp" pathLength="1" style="transition-delay:${i * .14}s" d="M${p[0]} ${p[1]} C ${p[0] + 260} ${p[1] - 130}, ${GB[i][0] - 260} ${GB[i][1] - 130}, ${GB[i][0]} ${GB[i][1]}"/>`).join('')}
          ${GA.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="27" fill="var(--accent)"/>`).join('')}
          ${GB.map((p, i) => `<rect x="${p[0] - 25}" y="${p[1] - 25}" width="50" height="50" rx="8" fill="var(--teal)" transform="rotate(${i * 17} ${p[0]} ${p[1]})"/>`).join('')}
          <text class="c5-t" x="320" y="376" text-anchor="middle" style="font-size:28px">Source problem: solved before</text><text class="c5-t" x="1360" y="376" text-anchor="middle" style="font-size:28px">Target problem: new, unsolved</text>
          <text class="c5-t nt" x="836" y="196" text-anchor="middle" style="font-size:30px;fill:var(--yellow)">same structure!</text>
        </svg>
      </div>
      <div class="c5-3">${[['1. Noticing', 'Realise that an earlier problem is related'], ['2. Mapping', 'Match parts of the source to parts of the target'], ['3. Applying', 'Use the source solution to solve the target']].map(x => `<div class="card"><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div>
      <div class="callout" data-step="1" style="margin-top:20px"><b>The hard part is noticing.</b> People focus on surface features (what it looks like) rather than structural features (how it works).</div>`,
    src: 'Ch5 · Analogical problem solving',
    step(c, n) {
      const a = c.$('.c5-ana'); [1, 2, 3].forEach(k => a.classList.toggle('s' + k, n >= k));
      c.$$('.c5-3 .card').forEach((k, i) => { k.classList.toggle('lit', i === n - 1); k.classList.toggle('done', i < n); });
    },
  });

  /* 11: expertise */
  const cl = [[75, 66], [215, 110], [100, 196]];
  slides.push({
    title: 'Expertise in problem-solving',
    html: `
      <div class="eyebrow">Definition</div>
      <h2>Expertise in problem-solving</h2>
      <p class="lead" style="max-width:1680px">A <b>high level of knowledge and skill</b> that lets a person solve problems in <b>one area</b> faster and more accurately than a novice.</p>
      <div class="grid-4 c5-ext stagger">
        <div class="card"><svg viewBox="0 0 300 270" aria-hidden="true">
            <g class="da">${[[60, 70, 'var(--accent)'], [150, 50, 'var(--teal)'], [235, 90, 'var(--yellow)'], [80, 190, 'var(--green)'], [170, 150, 'var(--orange)'], [235, 205, 'var(--purple)']].map((p, i) => i % 2 ? `<rect x="${p[0] - 24}" y="${p[1] - 24}" width="48" height="48" rx="10" fill="${p[2]}" transform="rotate(${i * 13} ${p[0]} ${p[1]})"/>` : `<circle cx="${p[0]}" cy="${p[1]}" r="26" fill="${p[2]}"/>`).join('')}</g>
            <g class="ap"><path d="M60 70L150 50L235 90L235 205L170 150L80 190Z" fill="none" stroke="var(--text)" stroke-width="7" stroke-linejoin="round"/><path d="M60 70L170 150M150 50L170 150M235 90L170 150" stroke="var(--text)" stroke-width="7"/></g></svg>
          <h3>Better representation</h3><p>See deep principles, not surface features</p></div>
        <div class="card"><svg viewBox="0 0 300 270" aria-hidden="true">
            ${cl.map((p, k) => `<circle class="ap" cx="${p[0]}" cy="${p[1]}" r="52" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="4"/>${[[-18, -16], [18, -14], [-14, 18], [20, 18]].map((d, i) => { const n = k * 4 + i, gx = 45 + (n % 4) * 70, gy = 60 + Math.floor(n / 4) * 75; return `<circle class="mv" cx="${p[0] + d[0]}" cy="${p[1] + d[1]}" r="12" fill="${['var(--yellow)', 'var(--teal)', 'var(--green)'][k]}" style="--x:${gx - p[0] - d[0]}px;--y:${gy - p[1] - d[1]}px"/>`; }).join('')}`).join('')}</svg>
          <h3>Chunking</h3><p>Group information into large meaningful chunks</p></div>
        <div class="card"><svg viewBox="0 0 300 270" aria-hidden="true">
            <g fill="none" stroke="var(--teal)" stroke-width="12"><circle cx="110" cy="92" r="42" stroke-dasharray="22 11"><animateTransform attributeName="transform" type="rotate" from="0 110 92" to="360 110 92" dur="5s" repeatCount="indefinite"/></circle><circle cx="196" cy="126" r="30" stroke-dasharray="15.7 7.85"><animateTransform attributeName="transform" type="rotate" from="360 196 126" to="0 196 126" dur="3.6s" repeatCount="indefinite"/></circle></g>
            <text class="c5-s" x="30" y="204" style="font-size:20px">working memory load</text><rect x="30" y="216" width="240" height="22" rx="11" fill="var(--surface-2)"/><rect class="ld" x="30" y="216" width="240" height="22" rx="11" fill="var(--accent)"/></svg>
          <h3>Automaticity</h3><p>Routine steps run without effort, freeing working memory</p></div>
        <div class="card"><svg viewBox="0 0 300 270" aria-hidden="true">
            ${[58, 66, 200, 52, 62].map((h, i) => `<rect ${i === 2 ? 'class="gr"' : ''} x="${32 + i * 50}" y="${236 - h}" width="36" height="${h}" rx="9" fill="${i === 2 ? 'var(--accent)' : 'var(--line-2)'}"/>`).join('')}<path d="M22 238H278" stroke="var(--line-2)" stroke-width="3"/></svg>
          <h3>Domain-specific</h3><p>Excellent in one area, ordinary in others</p></div>
      </div>`,
    src: 'Ch5 · Expertise in problem-solving',
  });

  /* 12: novice and expert */
  const A = 'var(--accent)', G = 'var(--green)', M = 'var(--muted)';
  const ticks = (xs, y) => xs.map(x => `<path d="M${x - 9} ${y}l7 8 13-16" fill="none" stroke="${G}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  const NE = [
    ['Sorting problems', 'By surface: "these both have a slope"', 'By principle: "these both use conservation of energy"',
      `<path d="M14 70L84 70L84 24Z" fill="${A}"/><path d="M118 70L196 70L196 34Z" fill="${A}" opacity=".6"/>`,
      `<circle cx="50" cy="42" r="26" fill="none" stroke="${G}" stroke-width="5"/><rect x="136" y="16" width="52" height="52" rx="8" fill="none" stroke="${G}" stroke-width="5"/><path d="M76 42H136" stroke="${G}" stroke-width="6" class="flow-dash"/>`],
    ['Time spent', 'Rushes into solving', 'Spends longer understanding the problem first',
      `<rect x="6" y="28" width="26" height="28" rx="8" fill="var(--teal)"/><rect x="36" y="28" width="168" height="28" rx="8" fill="${A}"/><text x="120" y="49" text-anchor="middle" font-size="19" font-weight="750" fill="#111">solve</text>`,
      `<rect x="6" y="28" width="120" height="28" rx="8" fill="var(--teal)"/><rect x="130" y="28" width="56" height="28" rx="8" fill="${G}"/><text x="66" y="49" text-anchor="middle" font-size="19" font-weight="750" fill="#111">understand</text><text x="158" y="49" text-anchor="middle" font-size="19" font-weight="750" fill="#111">solve</text>`],
    ['Direction', 'Works backward from the question', 'Works forward from known principles',
      `<circle cx="188" cy="42" r="13" fill="var(--yellow)"/><path d="M166 42H30" stroke="${A}" stroke-width="7" class="flow-dash"/><path d="M42 24L22 42l20 18" fill="none" stroke="${A}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
      `<circle cx="20" cy="42" r="13" fill="${G}"/><path d="M42 42H172" stroke="${G}" stroke-width="7" class="flow-dash"/><path d="M166 24l20 18-20 18" fill="none" stroke="${G}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`],
    ['Memory use', 'Holds many separate details', 'Holds a few large chunks',
      Array.from({ length: 21 }, (_, i) => `<circle cx="${18 + (i % 7) * 29}" cy="${18 + Math.floor(i / 7) * 25}" r="7" fill="${A}"/>`).join(''),
      [34, 105, 176].map(x => `<circle cx="${x}" cy="42" r="29" fill="color-mix(in srgb, ${G} 18%, transparent)" stroke="${G}" stroke-width="4"/>${[[-9, -9], [9, -9], [-9, 9], [9, 9]].map(d => `<circle cx="${x + d[0]}" cy="${42 + d[1]}" r="6" fill="${G}"/>`).join('')}`).join('')],
    ['Self-monitoring', 'Rarely checks own progress', 'Checks and corrects along the way',
      `<path d="M8 58C60 58 70 20 120 26S170 66 202 60" fill="none" stroke="${A}" stroke-width="6" stroke-linecap="round"/>`,
      `<path d="M8 62H202" stroke="${G}" stroke-width="6" stroke-linecap="round"/>${ticks([44, 106, 168], 32)}`],
  ];
  slides.push({
    title: 'How experts and novices differ',
    html: `
      <div class="eyebrow">Side by side</div>
      <h2>How experts and novices differ</h2>
      <table class="tbl c5-ne"><thead><tr><th></th><th>Novice</th><th class="ex">Expert</th></tr></thead><tbody>
        ${NE.map(r => `<tr><td>${r[0]}</td><td><div class="r"><svg viewBox="0 0 210 84" aria-hidden="true">${r[3]}</svg><span>${r[1]}</span></div></td><td class="ex"><div class="r"><svg viewBox="0 0 210 84" aria-hidden="true">${r[4]}</svg><span>${r[2]}</span></div></td></tr>`).join('')}
      </tbody></table>
      <div class="callout" data-step="1" style="margin-top:22px"><b>How do you become an expert?</b> Years of deliberate practice with feedback, not just time spent (Ericsson, 1993).</div>`,
    src: 'Ch5 · How experts and novices differ',
  });

  const css3 = document.createElement('style');
  css3.textContent = `
  /* reasoning */
  .c5-rea { margin-top:26px; }
  .c5-rea .card { padding:20px 28px 22px; }
  .c5-rea .card p { line-height:1.35; }
  .c5-rea svg { width:100%; height:190px; display:block; border-radius:18px; background:var(--bg-2); margin-bottom:16px; }
  .c5-rea .card p b { color:var(--text); display:block; margin-bottom:6px; }
  .c5-syl { display:grid; grid-template-columns:auto 1fr 44px 1fr 44px 1fr; gap:16px; align-items:center; margin-top:18px; }
  .c5-syl div { padding:12px 20px; border-radius:16px; background:var(--surface); border:1px solid var(--line); font-size:25px; line-height:1.3; }
  .c5-syl div b { display:block; font-size:21px; letter-spacing:.08em; text-transform:uppercase; color:var(--teal); margin-bottom:4px; }
  .c5-syl div.end { background:var(--accent-soft); border-color:var(--accent); }
  .c5-syl div.end b { color:var(--accent); }
  .c5-syl svg { width:40px; height:40px; color:var(--teal); }

  /* informal */
  .c5-inf li { display:flex; gap:18px; align-items:center; font-size:29px; padding:5px 0; }
  .c5-inf ul { list-style:none; margin:10px 0 0; padding:0; }
  .c5-arg { display:grid; grid-template-columns:1fr 440px; gap:40px; align-items:center; margin-top:20px; padding:14px 36px; flex:1; }
  .c5-arg .quote { font-size:36px; font-weight:650; line-height:1.25; letter-spacing:-.015em; color:var(--text); }
  .c5-arg .asks { display:flex; flex-direction:column; gap:10px; margin-top:22px; }
  .c5-arg .asks div { display:flex; gap:16px; align-items:center; font-size:29px; color:var(--text); }
  .c5-gauge { width:100%; height:230px; display:block; }
  .c5-gauge .nee { transform-origin:200px 200px; transition:transform 1.1s cubic-bezier(.3, 1.3, .5, 1); }

  /* hypothesis testing */
  .c5-chart { width:100%; height:100%; display:block; }
  .c5-chart .pt { transition:opacity .5s, transform .5s; }
  .c5-chart .av { transition:opacity .7s; }
  .c5-lens { display:grid; grid-template-columns:560px 1fr; gap:32px; flex:1; margin-top:36px; min-height:0; }
  .c5-lens .card.err { --accent:var(--red); padding:26px 30px; cursor:pointer; flex:1; display:flex; flex-direction:column; justify-content:center; }
  .c5-lens .card.err h3 { font-size:38px; }
  .c5-lens .card.err.lit { background:var(--accent-soft); border-color:var(--accent); }
  .c5-verd { font-size:34px; font-weight:700; letter-spacing:-.015em; text-align:center; min-height:46px; }

  /* Popper */
  .c5-pop { display:grid; grid-template-columns:1fr 520px; gap:48px; flex:1; margin-top:40px; min-height:0; align-items:center; }
  .c5-pop svg { width:100%; display:block; }
  .c5-pop .tk { opacity:.1; transition:opacity .3s, transform .9s var(--ease), stroke .3s; stroke:var(--green); fill:none; stroke-width:6; stroke-linecap:round; stroke-linejoin:round; }
  .c5-pop .tk.on { opacity:1; }
  .c5-pop.broke .tk { opacity:.12; stroke:var(--muted); }
  .c5-pop .bad { opacity:0; transition:opacity .15s; }
  .c5-pop.broke .bad { opacity:1; }
  .c5-pop .state { font-size:76px; font-weight:800; letter-spacing:-.035em; line-height:1.02; }

  /* formal */
  .c5-hyp { display:grid; grid-template-columns:1fr 1fr; gap:24px; margin-top:20px; }
  .c5-hyp .card { padding:14px 30px; transition:opacity .5s, border-color .4s, background .4s; }
  .c5-hyp .card h3 { font-size:34px; margin-bottom:4px; }
  .c5-hyp .card p { font-size:28px; color:var(--text); }
  .c5-for { display:grid; grid-template-columns:1fr 640px; gap:30px; margin-top:18px; flex:1; min-height:0; }
  .c5-for .plot { padding:16px 26px; display:flex; flex-direction:column; }
  .c5-for .plot svg { width:100%; flex:1; min-height:0; }
  .c5-for input { width:100%; accent-color:var(--accent); height:30px; }
  .c5-for .stp { display:flex; flex-direction:column; gap:12px; justify-content:space-between; }
  .c5-for .stp div { flex:1; display:flex; flex-direction:column; justify-content:center; padding:6px 24px; border-radius:18px; background:var(--surface); border:1px solid var(--line); font-size:26px; line-height:1.3; color:var(--muted); transition:background .4s, border-color .4s; }
  .c5-for .stp div b { font-size:30px; color:var(--text); }

  /* summary */
  .c5-sum .card { padding:44px 40px; }
  .c5-sum .card h3 { margin:20px 0 14px; }
  .c5-sum .card p { font-size:31px; line-height:1.45; }

  /* true or false */
  .c5-tf-list { display:flex; flex-direction:column; gap:12px; }
  .c5-tf { display:grid; grid-template-columns:1fr 480px; gap:24px; align-items:center; padding:17px 30px; border-radius:var(--r); background:var(--surface); border:1px solid var(--line); cursor:pointer; transition:border-color .45s var(--ease); }
  .c5-tf p { font-size:31px; }
  .c5-tf .ans { font-size:30px; font-weight:750; text-align:right; opacity:0; transform:translateX(20px); transition:opacity .5s var(--ease), transform .5s var(--ease); }
  .c5-tf .ans div { font-size:23px; font-weight:500; color:var(--muted); margin-top:4px; }
  .c5-tf.show .ans { opacity:1; transform:none; }
  .c5-tf.show.t { border-color:var(--green); } .c5-tf.show.t .ans { color:var(--green); }
  .c5-tf.show.f { border-color:var(--red); } .c5-tf.show.f .ans { color:var(--red); }

  /* review */
  .c5-rev { display:grid; grid-template-columns:1040px 1fr; gap:34px; flex:1; margin-top:34px; min-height:0; }
  .c5-qs { display:grid; grid-template-columns:1fr 1fr; grid-auto-flow:column; grid-template-rows:repeat(6, 1fr); gap:12px 16px; }
  .c5-qs button { appearance:none; font-family:inherit; text-align:left; display:flex; gap:16px; align-items:center; padding:6px 18px; border-radius:18px; border:1.5px solid var(--line); background:var(--surface); color:var(--text); font-size:24px; line-height:1.2; font-weight:520; cursor:pointer; transition:background .35s, border-color .35s; }
  .c5-qs button:hover { border-color:var(--line-2); }
  .c5-qs button i { font-style:normal; font-weight:800; color:var(--accent); width:34px; flex:none; font-variant-numeric:tabular-nums; }
  .c5-qs button.seen i { color:var(--green); }
  .c5-qs button.sel { background:var(--accent-soft); border-color:var(--accent); }
  .c5-ansp { padding:40px 42px; display:flex; flex-direction:column; justify-content:center; gap:22px; }
  .c5-ansp .q { font-size:38px; font-weight:700; line-height:1.18; letter-spacing:-.02em; color:var(--text); }
  .c5-ansp .a { font-size:32px; line-height:1.42; color:var(--text); }
  .c5-ansp .a b { color:var(--accent); }
  `;
  document.head.appendChild(css3);

  /* 13: reasoning */
  slides.push({
    title: 'What is reasoning?',
    html: `
      <div class="eyebrow">Definition</div>
      <h2>What is reasoning?</h2>
      <p class="lead" style="max-width:1680px">The cognitive process of <b>drawing conclusions</b> and <b>making inferences</b> from available information.</p>
      <div class="grid-3 c5-rea stagger">
        <div class="card" style="--accent:var(--teal)">
          <svg viewBox="0 0 480 240" aria-hidden="true"><rect x="60" y="24" width="360" height="56" rx="16" fill="var(--accent)"/><text x="240" y="60" text-anchor="middle" font-size="24" font-weight="750" fill="#06202b">general rule</text>
            <path d="M80 88L222 178M400 88L258 178" stroke="var(--accent)" stroke-width="4" opacity=".5"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle r="8" fill="var(--accent)"><animateMotion dur="2.4s" begin="${-i * .4}s" repeatCount="indefinite" path="M${110 + i * 52} 90L240 186"/></circle>`).join('')}
            <circle cx="240" cy="196" r="20" fill="var(--text)"/><text class="c5-s" x="276" y="204">specific conclusion</text></svg>
          <h3>Deductive reasoning</h3><p><b>From general rules to a specific conclusion</b>If the premises are true, the conclusion must be true</p>
        </div>
        <div class="card" style="--accent:var(--yellow)">
          <svg viewBox="0 0 480 240" aria-hidden="true">${[0, 1, 2, 3, 4].map(i => `<circle cx="${80 + i * 80}" cy="176" r="15" fill="var(--text)"/><circle r="8" fill="var(--accent)"><animateMotion dur="2.6s" begin="${-i * .52}s" repeatCount="indefinite" path="M${80 + i * 80} 158L${150 + i * 45} 86"/></circle>`).join('')}
            <rect x="60" y="24" width="360" height="56" rx="16" fill="none" stroke="var(--accent)" stroke-width="4" stroke-dasharray="12 10" class="flow-dash"/><text x="240" y="60" text-anchor="middle" font-size="24" font-weight="750" fill="var(--accent)">general rule, probably</text><text class="c5-s" x="240" y="224" text-anchor="middle">specific cases</text></svg>
          <h3>Inductive reasoning</h3><p><b>From specific cases to a general rule</b>The conclusion is probable, not certain</p>
        </div>
        <div class="card">
          <svg viewBox="0 0 480 240" aria-hidden="true"><path d="M240 60V206M190 208H290" stroke="var(--line-2)" stroke-width="8" stroke-linecap="round"/>
            <g><animateTransform attributeName="transform" type="rotate" values="-9 240 62;7 240 62;-4 240 62;10 240 62;-9 240 62" dur="6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.25;.5;.75;1" keySplines=".4 0 .6 1;.4 0 .6 1;.4 0 .6 1;.4 0 .6 1"/><path d="M96 62H384" stroke="var(--text)" stroke-width="7" stroke-linecap="round"/><path d="M96 62l-44 70h88zM384 62l-44 70h88z" fill="none" stroke="var(--line-2)" stroke-width="3"/><path d="M50 132h92a46 34 0 0 1-92 0z" fill="var(--teal)"/><path d="M338 132h92a46 34 0 0 1-92 0z" fill="var(--accent)"/></g>
            <text class="c5-s" x="96" y="204" text-anchor="middle">evidence</text><text class="c5-s" x="384" y="204" text-anchor="middle">emotion, bias</text></svg>
          <h3>Informal reasoning</h3><p><b>Everyday reasoning with beliefs and experience</b>Open to emotion, bias and uncertainty</p>
        </div>
      </div>
      <div class="c5-syl" data-step="1"><span class="c5-lab" style="color:var(--teal)">Deductive<br>example</span><div><b>Rule</b>If a patient has condition X, then test Y should be considered.</div>${I('arrowR', 'x')}<div><b>Fact</b>The patient has condition X.</div>${I('arrowR', 'x')}<div class="end"><b>Conclusion</b>Test Y should be considered.</div></div>`,
    src: 'Ch5 · What is reasoning? (worked example from Ch2)',
  });

  /* 14: informal reasoning */
  const ASKS = ['Is the evidence enough (one case)?', 'Is there another explanation?', 'What evidence would change my mind?'];
  slides.push({
    title: 'Informal reasoning', steps: 3,
    html: `
      <div class="eyebrow">Everyday reasoning</div>
      <h2>Informal reasoning</h2>
      <p class="lead" style="max-width:1680px">The everyday reasoning we use to <b>judge arguments, make choices and form beliefs</b>. It rarely has certain answers, so we judge how <b>strong or weak</b> an argument is.</p>
      <div class="grid-2 c5-inf" style="margin-top:32px">
        <div class="card" style="--accent:var(--teal);padding:26px 34px"><h3>Where we use it</h3><ul><li>${ic('compass', 'sm')}Choosing a career or university major</li><li>${ic('scale', 'sm')}Deciding which phone to buy</li><li>${ic('search', 'sm')}Judging whether a social media claim is true</li></ul></div>
        <div class="card" style="--accent:var(--red);padding:26px 34px"><h3>Common weaknesses</h3><ul><li>${ic('eye', 'sm')}Belief bias and confirmation bias</li><li>${ic('layers', 'sm')}Overgeneralising from one or two cases</li><li>${ic('heart', 'sm')}Emotion and "everyone says so"</li></ul></div>
      </div>
      <div class="card c5-arg">
        <div><span class="c5-lab">Checking an argument</span><div class="quote" style="margin-top:12px">"My cousin got a great job after studying AI, so AI graduates always find jobs."</div>
          <div class="asks">${ASKS.map((a, i) => `<div data-step="${i + 1}">${ic('search', 'sm')}${a}</div>`).join('')}</div></div>
        <div><svg class="c5-gauge" viewBox="0 0 400 250" aria-hidden="true">
          ${[['var(--red)', 180, 238], ['var(--yellow)', 242, 298], ['var(--green)', 302, 360]].map(a => { const p = d => [200 + 160 * Math.cos(d * Math.PI / 180), 200 + 160 * Math.sin(d * Math.PI / 180)], s = p(a[1]), e = p(a[2]); return `<path d="M${s[0]} ${s[1]}A160 160 0 0 1 ${e[0]} ${e[1]}" fill="none" stroke="${a[0]}" stroke-width="26"/>`; }).join('')}
          <g class="nee"><path d="M200 200V68" stroke="var(--text)" stroke-width="9" stroke-linecap="round"/></g><circle cx="200" cy="200" r="17" fill="var(--text)"/>
          <text class="c5-s" x="40" y="240" text-anchor="middle">weak</text><text class="c5-s" x="360" y="240" text-anchor="middle">strong</text></svg></div>
      </div>`,
    src: 'Ch5 · Informal reasoning',
    step(c, n) { c.$('.nee').style.transform = 'rotate(' + [58, 4, -34, -66][n] + 'deg)'; },
  });

  /* ---------- hypothesis chart (illustrative numbers) ---------- */
  const HT = [68, 60, 59, 69, 74, 57, 66, 66, 61, 72, 73, 58, 64, 64]; // day 1..14; odd days with tea, even days without
  const hy = v => 320 - (v - 54) * 13;
  const isTea = i => i % 2 === 0, backs = i => isTea(i) ? HT[i] > 65 : HT[i] < 65;
  const avg = t => HT.filter((_, i) => isTea(i) === t).reduce((a, b) => a + b, 0) / 7;
  const chart = (dx = 108, H = 380) => { const hx = i => 130 + i * dx, R = hx(13) + 26, hy = v => H - 60 - (v - 54) * (H - 120) / 20; return `<svg class="c5-chart" viewBox="0 0 ${R + 104} ${H}" role="img" aria-label="Focus score on fourteen days, with and without tea">
      <path d="M80 30V${H - 40}H${R + 40}" fill="none" stroke="var(--line-2)" stroke-width="3"/>
      <text class="c5-s" x="46" y="${H / 2}" text-anchor="middle" transform="rotate(-90 46 ${H / 2})">focus score</text>
      ${HT.map((v, i) => `<text class="c5-s" x="${hx(i)}" y="${H - 8}" text-anchor="middle" style="font-size:20px">${i + 1}</text>`).join('')}<text class="c5-s" x="${R + 52}" y="${H - 8}" style="font-size:20px">day</text>
      <g class="av"><path d="M100 ${hy(avg(true))}H${R}" stroke="var(--green)" stroke-width="4"/><path d="M100 ${hy(avg(false))}H${R}" stroke="var(--teal)" stroke-width="4" stroke-dasharray="12 10"/><text class="c5-t" x="${R + 12}" y="${hy(avg(true)) - 2}" style="fill:var(--green)">tea</text><text class="c5-t" x="${R + 12}" y="${hy(avg(false)) + 20}" style="fill:var(--teal)">no tea</text></g>
      ${HT.map((v, i) => `<g class="pt" data-p="${i}">${isTea(i) ? `<circle cx="${hx(i)}" cy="${hy(v)}" r="17" fill="var(--green)"/>` : `<rect x="${hx(i) - 14}" y="${hy(v) - 14}" width="28" height="28" rx="5" fill="var(--bg)" stroke="var(--teal)" stroke-width="6"/>`}<path class="cr" d="M${hx(i) - 25} ${hy(v) - 25}l50 50m0-50l-50 50" stroke="var(--red)" stroke-width="7" stroke-linecap="round" opacity="0"/></g>`).join('')}
    </svg>`; };
  const key = `<div class="row" style="gap:34px;font-size:24px;color:var(--muted)"><span class="row" style="gap:12px"><svg width="26" height="26"><circle cx="13" cy="13" r="12" fill="var(--green)"/></svg>tea day</span><span class="row" style="gap:12px"><svg width="26" height="26"><rect x="3" y="3" width="20" height="20" rx="4" fill="none" stroke="var(--teal)" stroke-width="5"/></svg>no-tea day</span><span class="faint">illustrative scores</span></div>`;

  /* 15: hypothesis testing */
  slides.push({
    title: 'Hypothesis testing', steps: 4,
    html: `
      <div class="eyebrow">Putting a belief to the test</div>
      <h2>Hypothesis testing</h2>
      <p class="lead" style="max-width:1680px"><b>Making a prediction, collecting data</b> and <b>deciding</b> whether the evidence supports or contradicts the prediction.</p>
      <div style="margin-top:32px">${flow([['Hypothesis', 'Green tea improves my concentration'], ['Predict', 'Focus scores will be higher on tea days'], ['Collect', 'Track focus for two weeks, tea and no-tea days'], ['Evaluate', 'Is it really better, or just belief?']])}</div>
      <div class="card" style="flex:1;min-height:0;margin-top:26px;padding:20px 30px;display:flex;flex-direction:column;gap:6px">${key}<div style="flex:1;min-height:0">${chart()}</div></div>`,
    src: 'Ch5 · Hypothesis testing',
    enter(c) { c.data.n = 0; },
    step(c, n) {
      lightFlow(c, n);
      const pts = c.$$('.pt'), from = c.data.n; c.data.n = n;
      // prediction first: points sit exactly where the hypothesis says they should
      pts.forEach((p, i) => {
        const ideal = hy(isTea(i) ? 74 : 60) - hy(HT[i]);
        p.style.transitionDelay = n === 3 && from === 2 ? i * 90 + 'ms' : '0ms';
        p.style.opacity = n < 2 ? 0 : n === 2 ? .28 : 1;
        p.style.transform = n <= 2 ? `translateY(${ideal}px)` : 'none';
      });
      c.$('.av').style.opacity = n >= 4 ? 1 : 0;
    },
  });

  /* 16: three errors as three ways of looking at the same data */
  const ERR = [['Confirmation bias', 'Searching only for evidence that supports your belief'], ['Falsification neglect', 'Ignoring or explaining away evidence against it'], ['Overgeneralisation', 'Big conclusions from a small sample']];
  const VERD = ['All the evidence: it points both ways', 'Only the supporting days are left', 'The days against it are crossed out', 'Two days, one very big conclusion'];
  slides.push({
    title: 'Common errors in hypothesis testing', steps: 3,
    html: `
      <div class="eyebrow">Hypothesis testing: common errors <span class="pill neutral">Tap an error to see through it</span></div>
      <h2>Same data, three ways to get it wrong</h2>
      <div class="c5-lens">
        <div class="col" style="gap:18px">${ERR.map((e, i) => `<div class="card err" data-x="${i}"><h3>${e[0]}</h3><p>${e[1]}</p></div>`).join('')}</div>
        <div class="card" style="padding:26px 32px;display:flex;flex-direction:column;gap:14px">
          <div class="c5-verd"></div><div style="flex:1;min-height:0">${chart(62, 500)}</div>${key}
        </div>
      </div>`,
    src: 'Ch5 · Hypothesis testing',
    enter(c) {
      c.$('.av').style.opacity = 0;
      c.data.view = n => {
        c.$$('.err').forEach((k, i) => k.classList.toggle('lit', i === n - 1));
        c.$('.c5-verd').textContent = VERD[n]; c.$('.c5-verd').style.color = n ? 'var(--red)' : 'var(--text)';
        c.$$('.pt').forEach((p, i) => {
          const b = backs(i);
          p.style.opacity = n === 1 ? (b ? 1 : .05) : n === 2 ? (b ? 1 : .55) : n === 3 ? (i < 2 ? 1 : .05) : 1;
          p.querySelector('.cr').setAttribute('opacity', n === 2 && !b ? 1 : 0);
        });
      };
      c.$$('.err').forEach((k, i) => c.on(k, 'click', () => c.data.view(i + 1)));
    },
    step(c, n) { c.data.view(n); },
  });

  /* 17: Popper */
  const PN2 = 84, BAD = 45;
  slides.push({
    title: 'Popper: try to prove it wrong', steps: 2,
    html: `
      <div class="eyebrow">Hypothesis testing: Karl Popper's advice</div>
      <h2 style="font-size:70px">A good test tries to prove your hypothesis wrong</h2>
      <div class="c5-pop">
        <svg viewBox="0 0 1080 560" aria-hidden="true">
          ${Array.from({ length: PN2 }, (_, i) => `<g transform="translate(${45 + (i % 12) * 90} ${45 + Math.floor(i / 12) * 78})">${i === BAD ? '<g class="bad"><circle r="54" fill="var(--red)" class="ring" opacity=".5"/><circle r="46" fill="var(--red)"/><path d="M-17-17L17 17M17-17L-17 17" stroke="#fff" stroke-width="10" stroke-linecap="round"/></g>' : ''}<path class="tk" data-t="${i}" d="M-18 2L-5 15L20-14"/></g>`).join('')}
        </svg>
        <div>
          <span class="c5-lab">Is the rule proven?</span>
          <div class="state" style="margin-top:14px"></div>
          <p style="font-size:34px;margin-top:34px" data-step="1"><b>Many confirmations</b> <span class="muted">cannot prove a rule.</span></p>
          <p style="font-size:33px;margin-top:18px;white-space:nowrap" data-step="2"><b style="color:var(--red)">One clear failure</b> <span class="muted">can disprove it.</span></p>
        </div>
      </div>`,
    src: 'Ch5 · Hypothesis testing',
    enter(c) { c.data.tok = 0; },
    step(c, n) {
      const tk = c.$$('.tk'), box = c.$('.c5-pop'), st = c.$('.state'), tok = ++c.data.tok;
      box.classList.toggle('broke', n === 2);
      st.textContent = ['Start testing', 'Not yet. Not ever.', 'Disproved'][n]; st.style.color = n === 2 ? 'var(--red)' : 'var(--text)';
      const bx = BAD % 12, by = Math.floor(BAD / 12);
      tk.forEach((t, i) => {
        const dx = i % 12 - bx, dy = Math.floor(i / 12) - by, d = Math.hypot(dx, dy) || 1;
        t.style.transform = n === 2 ? (i === BAD ? 'scale(0)' : `translate(${dx / d * 70 / d}px, ${dy / d * 70 / d}px) rotate(${dx * 9}deg)`) : 'none';
        if (n !== 1 || SHOT) t.classList.toggle('on', n > 0);
        else { t.classList.remove('on'); c.timeout(() => { if (tok === c.data.tok) t.classList.add('on'); }, 60 + i * 34); }
      });
    },
  });

  /* 18: formal hypothesis testing */
  const NOISE = [-13, 7, -4, 11, -8, 2, 14, -11, 5, -2, 9, -10], NOISE2 = [6, -12, 10, -5, 13, -9, 1, -14, 8, 4, -7, 5];
  const CH = 7; // half-width of what chance alone could produce (illustrative)
  const fx = v => 60 + (v - 30) * 15.5;
  slides.push({
    title: 'Formal hypothesis testing', steps: 2,
    html: `
      <div class="eyebrow">Research and data science</div>
      <h2>From everyday to formal hypothesis testing</h2>
      <p class="lead" style="max-width:1680px;font-size:34px;margin-top:20px">A formal procedure. Reasoning is used at <b>every stage</b>: forming the hypotheses, choosing a test and interpreting the result.</p>
      <div class="c5-hyp">
        <div class="card h0" style="--accent:var(--teal)"><h3>Null hypothesis (H0)</h3><p>"The new study app makes no difference to quiz scores."</p></div>
        <div class="card h1" style="--accent:var(--green)"><h3>Alternative hypothesis (H1)</h3><p>"Students using the app score higher."</p></div>
      </div>
      <div class="c5-for">
        <div class="card plot">
          <svg viewBox="0 0 1000 270" aria-hidden="true">
            <rect class="band" y="6" height="236" rx="14" fill="color-mix(in srgb, var(--teal) 18%, transparent)"/><text class="c5-s bt" y="266" text-anchor="middle" style="fill:var(--teal)">what chance could produce</text>
            <text class="c5-s" x="0" y="40">non-users</text><text class="c5-s" x="0" y="160">app users</text>
            ${NOISE.map((v, i) => `<circle cx="${fx(50 + v)}" cy="${80 + (i % 3 - 1) * 20}" r="10" fill="var(--teal)" opacity=".75"/>`).join('')}
            ${NOISE2.map((v, i) => `<circle class="au" cy="${196 + (i % 3 - 1) * 20}" r="10" fill="var(--green)" opacity=".75"/>`).join('')}
            <path d="M${fx(50)} 48V112" stroke="var(--teal)" stroke-width="8" stroke-linecap="round"/><path class="am" stroke="var(--green)" stroke-width="8" stroke-linecap="round"/>
          </svg>
          <label class="row" style="font-size:24px;color:var(--muted);gap:20px;white-space:nowrap">Difference in scores <input type="range" min="0" max="20" step="0.5" value="3"></label>
        </div>
        <div class="stp"><div><b>Collect sample data</b>Scores from app users and non-users</div><div><b>Test</b>Is the difference bigger than chance would produce?</div><div class="dec"><b>Decide</b><span>Reject H0 or fail to reject it</span></div></div>
      </div>
      <div class="callout" data-step="2" style="margin-top:18px;font-size:26px;padding:14px 26px"><b>Notice the logic:</b> we try to reject "no difference" rather than prove our idea. That is Popper's falsification in formal form. AI models are evaluated the same way on test data.</div>`,
    src: 'Ch5 · From everyday to formal hypothesis testing (scores are illustrative)',
    enter(c) {
      const inp = c.$('input'), au = c.$$('.au'), am = c.$('.am'), band = c.$('.band'), dec = c.$('.dec');
      band.setAttribute('x', fx(50 - CH)); band.setAttribute('width', fx(50 + CH) - fx(50 - CH)); c.$('.bt').setAttribute('x', fx(50));
      const mean = NOISE2.reduce((a, b) => a + b, 0) / 12;
      const show = d => {
        inp.value = d; au.forEach((p, i) => p.setAttribute('cx', fx(50 + d + NOISE2[i] - mean)));
        am.setAttribute('d', `M${fx(50 + d)} 164V228`);
        const r = d > CH;
        dec.querySelector('b').textContent = r ? 'Decide: reject H0' : 'Decide: fail to reject H0';
        dec.querySelector('span').textContent = r ? 'The difference is bigger than chance would produce' : 'Chance alone could produce this difference';
        dec.style.background = r ? 'color-mix(in srgb, var(--green) 16%, transparent)' : 'color-mix(in srgb, var(--teal) 14%, transparent)'; dec.style.borderColor = r ? 'var(--green)' : 'var(--teal)';
        c.$('.h0').style.opacity = r ? .4 : 1; c.$('.h1').classList.toggle('glow', r);
      };
      let stop = null;
      c.data.to = (d, jump) => {
        if (stop) stop(); const a = +inp.value;
        if (jump) { show(d); return; }
        stop = c.loop(t => { const k = clamp(t / 1300, 0, 1), e = 1 - Math.pow(1 - k, 3); show(a + (d - a) * e); if (k >= 1 && stop) { stop(); stop = null; } });
      };
      c.on(inp, 'input', () => { if (stop) { stop(); stop = null; } show(+inp.value); });
      c.on(inp, 'change', () => inp.blur()); // hand the arrow keys back to the deck
      show(3);
    },
    step(c, n) { c.data.to(n ? 13 : 3, SHOT); },
  });

  /* 19: summary */
  slides.push({
    title: 'Chapter 5 summary',
    html: `
      <div class="eyebrow">Chapter 5 · Summary</div>
      <h2>Search, restructure, reason, test</h2>
      <div class="grid-3 c5-sum" style="margin-top:56px;flex:1">
        <div class="card" data-step="1">${ic('bulb', 'lg')}<h3>Thinking and problem-solving</h3><p>Thinking can be logical, creative or critical, divergent or convergent. Problem-solving searches from an initial state to a goal. Gestalt insight comes from restructuring; experience can help or cause functional fixedness and mental set.</p></div>
        <div class="card" data-step="2" style="--accent:var(--teal)">${ic('route', 'lg')}<h3>Strategies, analogy, expertise</h3><p>Trial and error, algorithms, heuristics such as means-end analysis, and insight. Analogy maps a source solution onto a target; noticing is the hard step. Experts see deep structure, chunk patterns and practise deliberately.</p></div>
        <div class="card" data-step="3" style="--accent:var(--green)">${ic('scale', 'lg')}<h3>Reasoning and hypotheses</h3><p>Deduction gives certain conclusions if valid; watch for affirming the consequent and belief bias. Informal reasoning weighs evidence. Good hypothesis tests try to falsify, avoiding confirmation bias.</p></div>
      </div>`,
    src: 'Ch5 · Chapter 5 summary',
  });

  /* 20 to 23: quick checks */
  const qcs = [
    ['Which strategy <span class="accent">guarantees</span> a solution?', ['Heuristic', 'Insight', 'Algorithm', 'Trial and error'], 2, '<b>Algorithm:</b> a step-by-step procedure that guarantees a solution, but slow for large problems.'],
    ['In analogical problem solving, which step is <span class="accent">the hard part</span>?', ['Noticing', 'Mapping', 'Applying', 'Evaluating'], 0, '<b>Noticing:</b> people focus on surface features rather than structural features.'],
    ['How do <span class="accent">experts</span> typically sort problems?', ['By surface features', 'By length', 'By the order they appear', 'By underlying principle'], 3, '<b>By principle:</b> "these both use conservation of energy". Novices sort by surface.'],
    ['Maha believes a claim and searches only for posts that support it. This is…', ['Overgeneralisation', 'Confirmation bias', 'Falsification neglect', 'Functional fixedness'], 1, '<b>Confirmation bias:</b> searching only for evidence that supports your belief.'],
  ];
  qcs.forEach((q, i) => slides.push({
    title: 'Quick check ' + (i + 1),
    html: `<div class="eyebrow">Quick check · ${i + 1} of ${qcs.length} <span class="pill neutral">Tap an answer</span></div><div class="qc-wrap">${Deck.qc(q[0], q[1], q[2], q[3])}</div>`,
    src: 'Ch5 · Review',
  }));

  /* 24: true or false */
  const tfs = [
    ['Inductive reasoning gives certain conclusions.', false, 'They are probable, not certain.'],
    ['A break from a problem can help the answer appear.', true, 'This is incubation.'],
    ['An expert in one area is an expert in every area.', false, 'Expertise is domain-specific.'],
    ['Novices often rush into solving.', true, 'Experts spend longer understanding first.'],
    ['Enough confirmations will prove a rule.', false, 'One clear failure can still disprove it.'],
    ['The null hypothesis in the app study says the app makes no difference.', true, 'That is H0. We try to reject it.'],
  ];
  slides.push({
    title: 'True or false',
    html: `
      <div class="eyebrow">Quick check · True or false <span class="pill neutral">Tap each statement</span></div>
      <h2>True or false?</h2>
      <div class="c5-tf-list mt">${tfs.map(t => `<div class="c5-tf ${t[1] ? 't' : 'f'}"><p>${t[0]}</p><div class="ans">${t[1] ? 'True' : 'False'}<div>${t[2]}</div></div></div>`).join('')}</div>`,
    src: 'Ch5 · Review',
    enter(c) {
      const all = c.$$('.c5-tf');
      all.forEach(t => { t.classList.toggle('show', SHOT); c.on(t, 'click', () => t.classList.add('show')); });
    },
  });

  /* 25: the lecturer's own review questions, answered */
  const REV = [
    ['Define thinking and list any two types of thinking.', 'The mental process of <b>working with information</b> to form concepts, solve problems, make decisions and reflect. Types: <b>logical</b> and <b>creative</b> (also critical).'],
    ['What is problem-solving? Name its first two stages.', 'The process of identifying a problem, generating solutions, evaluating options and carrying out an answer. First two stages: <b>identify</b>, then <b>understand</b>.'],
    ['What is insight in the Gestalt approach to problem-solving?', 'A sudden "aha!" moment: after <b>restructuring</b> the problem, the solution appears <b>suddenly and all at once</b>.'],
    ['Define heuristics with one example.', 'A <b>rule of thumb or mental shortcut</b>: fast and practical, but it can lead to errors or bias. Example: <b>means-end analysis</b>.'],
    ['What is analogical problem solving?', 'Solving a new problem (the <b>target</b>) by using the solution to a similar past problem (the <b>source</b>). The two share a deep structure.'],
    ['Mention any two characteristics of expert problem solvers.', '<b>Better representation</b>: they see deep principles, not surface features. <b>Chunking</b>: they group information into large meaningful chunks.'],
    ['Differentiate between trial and error and algorithm.', '<b>Trial and error</b> tries options until one works; simple when options are few. An <b>algorithm</b> is a step-by-step procedure that guarantees a solution, but is slow for large problems.'],
    ['What is functional fixedness in problem-solving?', 'A trap of experience: seeing an object <b>only in its usual function</b>.'],
    ['Define deductive reasoning with an example.', 'Reasoning from <b>general rules to a specific conclusion</b>. Rule: if a patient has condition X, test Y should be considered. Fact: the patient has X. Conclusion: <b>consider test Y</b>.'],
    ['What is confirmation bias in hypothesis testing?', 'Searching <b>only for evidence that supports your belief</b>.'],
    ['Give an example of a real-life informal reasoning situation.', '<b>Deciding which phone to buy</b>, choosing a university major, or judging whether a social media claim is true.'],
    ['Explain the term "overgeneralization" with an example.', '<b>Big conclusions from a small sample.</b> Example: "My cousin got a great job after studying AI, so AI graduates always find jobs."'],
  ];
  slides.push({
    title: 'Review questions: Part A',
    html: `
      <div class="eyebrow">Short answer, 2 to 5 marks <span class="pill neutral">Answer aloud, then tap</span></div>
      <h2>Review questions</h2>
      <div class="c5-rev">
        <div class="c5-qs">${REV.map((r, i) => `<button data-q="${i}"><i>${i + 1}</i><span>${r[0]}</span></button>`).join('')}</div>
        <div class="card c5-ansp"><div class="q"></div><div class="a"></div></div>
      </div>`,
    src: 'Ch5 · Review questions: Part A, short answer',
    enter(c) {
      const bs = c.$$('.c5-qs button'), q = c.$('.c5-ansp .q'), a = c.$('.c5-ansp .a');
      bs.forEach(b => b.classList.remove('sel', 'seen'));
      q.textContent = 'Pick a question.'; a.textContent = 'Say your answer first. An answer built from the lecture notes appears here.';
      const pick = i => {
        bs.forEach((b, j) => b.classList.toggle('sel', j === i)); bs[i].classList.add('seen');
        q.textContent = REV[i][0]; a.innerHTML = REV[i][1];
        if (!SHOT && a.animate) a.animate([{ opacity: 0, filter: 'blur(10px)' }, { opacity: 1, filter: 'blur(0)' }], { duration: 500, easing: 'cubic-bezier(.22,.8,.2,1)' });
      };
      bs.forEach((b, i) => c.on(b, 'click', () => pick(i)));
      if (SHOT) pick(8);
    },
  });

  Deck.chapter({ id: 'ch5', label: 'Chapter 5', title: 'Thinking and Reasoning', slides });
})();
