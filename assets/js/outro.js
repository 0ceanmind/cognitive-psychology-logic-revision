/* Closing */
(function () {
  Deck.chapter({
    id: 'outro', label: 'Finish', title: 'Ready for the exam',
    slides: [{
      title: 'Mock exam', cls: 'cover',
      html: `${Paper.head()}
        <h1>Ready for the mock exam?</h1>
        <p class="lead">10 multiple-choice questions and 5 short definitions, drawn at random from a bank built on Chapters 1 to 5.</p>
        <div class="go"><a class="btn" href="exam.html">Start the mock exam</a><button class="btn ghost" data-top>Back to start</button></div>
        <p class="credit">Developed by <b>Faisal Albusaidi</b></p>
        ${Deck.cover.strips}`,
      enter(c) { Deck.cover.think(c); Deck.cover.jumps(c); c.on(c.$('[data-top]'), 'click', () => Deck.go(0)); },
    }]
  });
})();
