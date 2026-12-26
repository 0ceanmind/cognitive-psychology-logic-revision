/* Opening sequence */
(function () {
  const I = Deck.icon;
  const CH = ['Cognition and AI', 'Human Intelligence', 'Cognitive Psychology', 'Memory', 'Thinking and Reasoning'];

  /* the pieces inside the head keep finding new arrangements */
  const SETS = [
    {},
    { m1: 'translate(60px,176px)', m2: 'translate(60px,176px)', m3: 'translate(40px,240px)', m4: 'translate(-150px,60px)', m5: 'translate(16px,-402px)', m6: 'translate(56px,-292px)', m7: 'translate(-60px,-182px)' },
    { m1: 'translate(170px,-70px) rotate(180deg)', m2: 'translate(170px,-40px)', m3: 'translate(-210px,150px)', m4: 'translate(-26px,266px)', m5: 'translate(-20px,60px)', m6: 'translate(140px,58px)', m7: 'translate(170px,60px)' },
  ];
  function think(c) {
    const mv = c.$$('.head .mv'); let k = 0;
    mv.forEach((g, i) => { g.style.transformBox = 'fill-box'; g.style.transformOrigin = 'center'; g.style.transitionDelay = i * .05 + 's'; g.style.transform = ''; });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    c.interval(() => { k = (k + 1) % SETS.length; mv.forEach(g => { g.style.transform = SETS[k][g.classList[1]] || ''; }); }, 3600);
  }
  const strips = '<nav class="strips" aria-label="Chapters">' + CH.map((t, i) => '<button data-jump="' + (i + 1) + '" style="--c:var(--ch' + (i + 1) + ')">' + t + '<span>Chapter ' + (i + 1) + '</span></button>').join('') + '</nav>';
  function jumps(c) {
    c.$$('[data-jump]').forEach(b => c.on(b, 'click', () => { const s = Deck.slides.find(x => x.chapter.id === 'ch' + b.dataset.jump); if (s) Deck.go(s.index, 0); }));
  }
  Deck.cover = { think, strips, jumps };

  Deck.chapter({
    id: 'intro', label: 'Welcome', title: 'Cognitive Psychology and Logic',
    slides: [
      {
        title: 'Title', cls: 'cover',
        html: `${Paper.head()}
          <h1>Cognitive Psychology and Logic</h1>
          <p class="lead">How humans think, learn, remember, decide and solve problems, and how artificial intelligence compares.</p>
          <div class="go"><button class="btn" data-begin>Begin</button><p>ATM00201, Semester A 2026-27<br>Developed by <b>Faisal Albusaidi</b></p></div>
          ${strips}`,
        enter(c) { think(c); jumps(c); c.on(c.$('[data-begin]'), 'click', () => Deck.next()); },
      },
      {
        title: 'The big idea',
        html: `
          <p class="quote-big" style="max-width:1500px">The study of how the human brain <em>processes</em>, <em>structures</em> and <em>applies</em> formal rules and models, to develop AI models and tools that solve problems and make decisions.</p>
          <div class="grid-5" style="flex:1;margin:64px 0 40px">
            ${[['eye', 'How the mind processes information'], ['book', 'How knowledge and experience influence decisions'], ['scale', 'How logical reasoning helps solve problems'], ['zap', 'Why people make biased or incorrect decisions'], ['robot', 'How human thinking can inspire AI']].map((x, i) => `<div class="card" data-step="${i + 1}" style="padding:38px 32px;display:flex;flex-direction:column;justify-content:space-between">${I(x[0], 'icon big')}<h3 style="font-size:39px;margin:0">${x[1]}</h3></div>`).join('')}
          </div>`,
        src: 'Ch1 · Cognitive Psychology and Logic',
      },
      {
        title: 'Roadmap',
        html: `
          <h2>Five chapters. One question: how do we think?</h2>
          <div class="roadmap stagger">
            ${[
            ['How humans and computers process information.', ['Perception', 'Attention', 'Memory and learning', 'Problem-solving', 'History of AI']],
            ['Forms of intelligence and four approaches to AI.', ['Gardner’s 8 intelligences', 'Emotional and social', 'Turing test', 'Rational agent']],
            ['The processes, the brain and computer models.', ['Language', 'Memory techniques', 'Decision-making', 'Neuroscience']],
            ['How memory is built, kept, and lost.', ['Multi-store model', 'Working memory', 'Levels of processing', 'Forgetting']],
            ['How we solve problems, reason and test beliefs.', ['Insight', 'Strategies', 'Analogy', 'Expertise', 'Hypothesis testing']],
          ].map((c, i) => `
              <button class="paper lane" data-jump="${i + 1}" style="--surface:var(--ch${i + 1})">
                <span class="n">${i + 1}</span>
                <span class="t">${CH[i]}</span>
                <span class="d">${c[0]}</span>
                <span class="l">${c[1].map(t => `<span>${t}</span>`).join('')}</span>
              </button>`).join('')}
          </div>`,
        enter: jumps,
      },
      {
        title: 'Learning outcomes',
        html: `
          <h2>By the end, you should be able to…</h2>
          <div class="col mix" style="margin:64px 0 40px;gap:30px;flex:1">
            ${[['Analyse', 'human psychology and thinking processes and patterns.', 'brain'], ['Describe', 'human intelligence from a computational point of view.', 'cpu'], ['Compare', 'human and computer thinking and acting models.', 'scale']].map((x, i) => `
              <div class="card" data-step="${i + 1}" style="display:flex;align-items:center;gap:52px;padding:26px 56px;flex:1">
                <div style="width:132px;height:132px;color:var(--accent);flex:none">${I(x[2], 'ic')}</div>
                <p style="font-size:44px;line-height:1.2;flex:1"><b style="font-family:var(--display);font-size:76px;font-weight:900;display:block;line-height:1">${x[0]}</b>${x[1]}</p>
                <span style="font-size:28px;font-weight:600">CLO ${i + 1}</span>
              </div>`).join('')}
          </div>`,
        src: 'Ch1 · Course learning outcomes',
      },
    ]
  });
})();
