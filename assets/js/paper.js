/* =========================================================
   Paper: cuts outlines the way scissors do (short facets, slight wobble)
   and draws the deck's cut-paper art. Same seed, same cut, every time.
   ========================================================= */
(function () {
  "use strict";
  const NS = 'http://www.w3.org/2000/svg';
  function rng(seed) { let s = seed * 2654435761 >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  const probe = document.createElementNS(NS, 'path');
  /* re-cut any path: sample it, nudge the samples, join them with straight snips */
  function cut(d, seed, step, amp) {
    probe.setAttribute('d', d);
    const L = probe.getTotalLength(), n = Math.max(8, Math.round(L / (step || 26))), r = rng(seed || 7), a = amp == null ? 3 : amp;
    let o = '';
    for (let i = 0; i < n; i++) {
      const p = probe.getPointAtLength(i / n * L);
      o += (i ? 'L' : 'M') + (p.x + (r() - .5) * a * 2).toFixed(1) + ' ' + (p.y + (r() - .5) * a * 2).toFixed(1);
    }
    return o + 'Z';
  }
  /* polygons keep their corners and get one snip in the middle of each side */
  function poly(pts, seed, amp) {
    const r = rng(seed || 3), a = amp == null ? 4 : amp, j = () => (r() - .5) * a * 2;
    return 'M' + pts.map((p, i) => {
      const q = pts[(i + 1) % pts.length], t = .35 + r() * .3;
      return (p[0] + j()).toFixed(1) + ' ' + (p[1] + j()).toFixed(1) + 'L' + (p[0] + (q[0] - p[0]) * t + j()).toFixed(1) + ' ' + (p[1] + (q[1] - p[1]) * t + j()).toFixed(1);
    }).join('L') + 'Z';
  }
  const disc = (x, y, r, seed) => cut('M' + (x - r) + ' ' + y + 'a' + r + ' ' + r + ' 0 1 1 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 1 ' + -2 * r + ' 0z', seed, Math.max(12, r * .2), Math.min(3, r * .02 + .6));
  const half = (x, y, r, seed) => cut('M' + (x - r) + ' ' + y + 'a' + r + ' ' + r + ' 0 0 1 ' + 2 * r + ' 0z', seed, Math.max(10, r * .14), 2);
  const box = (x, y, w, h, seed, amp) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], seed, amp);
  const bar = (x, y, w, h, seed) => cut('M' + (x + h / 2) + ' ' + y + 'h' + (w - h) + 'a' + h / 2 + ' ' + h / 2 + ' 0 0 1 0 ' + h + 'h' + -(w - h) + 'a' + h / 2 + ' ' + h / 2 + ' 0 0 1 0 ' + -h + 'z', seed, 13, 1.4);
  const pc = (d, fill, delay, extra) => '<path class="pp" d="' + d + '" fill="var(--' + fill + ')"' + (delay == null ? '' : ' style="animation-delay:' + delay + 's"') + (extra || '') + '/>';

  const HEAD = 'M640 60C450 40 320 140 306 300C303 332 296 352 280 382L236 462C228 478 238 488 256 492L282 498C278 514 268 524 269 534C270 545 284 547 284 556C283 566 273 570 276 583C280 600 291 607 289 627C285 668 316 686 364 682L424 674L436 1100L1010 1100L1010 300C950 130 790 74 640 60Z';

  /* the corner of every content slide: three loose pieces, six arrangements */
  function corner(i, own) {
    const k = i % 6, s = i * 7 + 3;
    const g = [
      () => pc(disc(1806, 6, 176, s), own) + pc(half(1700, 92, 78, s + 1), 'p-yellow', .06),
      () => pc(poly([[1640, -60], [1640, 34], [1726, 34], [1726, 116], [1812, 116], [1812, 198], [2020, 198], [2020, -60]], s), own) + pc(disc(1866, 92, 52, s + 1), 'p-orange', .06),
      () => pc(poly([[1650, -70], [2020, -70], [2020, 212]], s), own) + pc(bar(1716, 58, 210, 50, s + 1), 'p-pink', .06) + pc(bar(1790, 118, 160, 50, s + 2), 'p-yellow', .1),
      () => pc(disc(1880, -8, 208, s), own) + pc(disc(1880, -8, 122, s + 1), 'p-mint', .05) + pc(disc(1880, -8, 52, s + 2), 'ink', .1),
      () => pc(box(1716, -60, 104, 236, s), own) + pc(box(1650, 6, 330, 92, s + 1), 'p-sky', .06),
      () => pc(cut('M1660 -30C1660 110 1770 200 1912 200C1912 60 1800 -30 1660 -30z', s, 24, 2), own) + pc(cut('M1812 -40C1812 60 1890 130 1990 130C1990 30 1910 -40 1812 -40z', s + 1, 22, 2), 'p-orange', .06),
    ][k]();
    return '<svg class="corner" viewBox="0 0 1920 260" aria-hidden="true">' + g + '</svg>';
  }

  /* one large picture per chapter opener */
  const OPEN = {
    1() { // a mind and a chip, holding the same pieces
      const pins = [0, 1, 2, 3].map(i => pc(box(208 + i * 116, 118, 52, 110, 20 + i), 'p-sky', .1 + i * .03) + pc(box(66, 262 + i * 116, 110, 52, 30 + i), 'p-sky', .1 + i * .03)).join('');
      return pins + pc(box(150, 200, 560, 560, 4, 7), 'ink', .06) + pc(box(212, 262, 436, 436, 5, 5), 'p-blue', .12) +
        '<g transform="translate(150,330) scale(.78)">' + pc(cut(HEAD, 11, 24, 3), 'p-yellow', .2) + '</g>' +
        pc(half(560, 636, 92, 6), 'p-pink', .3) + pc(disc(560, 636, 34, 7), 'ink', .34) + pc(poly([[640, 700], [640, 640], [700, 640], [700, 580], [764, 580], [764, 700]], 8), 'p-violet', .38) + pc(bar(520, 760, 230, 44, 9), 'p-green', .42);
    },
    2() { // eight petals for eight forms of intelligence
      const c = ['p-yellow', 'p-sky', 'p-mint', 'p-lilac', 'p-orange', 'p-rose', 'p-aqua', 'p-green'];
      return c.map((f, i) => '<g transform="rotate(' + (i * 45 + 8) + ' 470 540)">' + pc(cut('M470 480C330 400 330 200 470 120C610 200 610 400 470 480z', 40 + i, 24, 3), f, .05 * i) + '</g>').join('') +
        pc(disc(470, 540, 104, 50), 'sheet-w', .42) + pc(disc(470, 540, 48, 51), 'ink', .46);
    },
    3() { // a brain in four lobes
      return pc(cut('M470 700C480 790 540 850 560 940L680 940C660 840 650 770 640 700z', 60, 24, 3), 'ink', .02) +
        pc(cut('M150 520C110 360 210 210 400 200C450 300 460 420 430 560C330 620 190 620 150 520z', 61, 26, 3), 'p-yellow', .08) +
        pc(cut('M410 204C560 150 700 190 768 300C720 380 600 430 452 440C462 350 448 270 410 204z', 62, 26, 3), 'p-pink', .14) +
        pc(cut('M776 312C860 400 860 540 780 620C710 590 670 520 640 436C700 410 750 372 776 312z', 63, 24, 3), 'p-sky', .2) +
        pc(cut('M300 612C400 610 520 540 628 452C660 540 690 600 740 640C640 740 380 760 300 612z', 64, 26, 3), 'p-orange', .26) +
        pc(cut('M620 700C700 690 790 660 822 640C850 740 760 820 660 800C630 780 616 740 620 700z', 65, 22, 3), 'p-mint', .32) +
        pc(bar(214, 372, 150, 34, 66), 'ink', .4) + pc(bar(530, 300, 130, 34, 67), 'ink', .42) + pc(bar(430, 610, 150, 34, 68), 'ink', .44);
    },
    4() { // three stores, and the sheets that slip away
      return pc(box(80, 600, 210, 260, 70), 'p-sky', .04) + pc(box(66, 566, 238, 58, 71), 'ink', .08) +
        pc(box(330, 470, 230, 390, 72), 'p-pink', .12) + pc(box(316, 432, 258, 62, 73), 'ink', .16) +
        pc(box(600, 270, 270, 590, 74), 'p-yellow', .2) + pc(box(584, 228, 302, 68, 75), 'ink', .24) +
        [0, 1, 2].map(i => pc(box(676, 390 + i * 150, 118, 40, 76 + i), 'sheet-w', .3 + i * .04)).join('') +
        pc(box(418, 560, 60, 34, 80), 'sheet-w', .34) + pc(box(154, 680, 60, 34, 81), 'sheet-w', .34) +
        '<g transform="rotate(-18 180 420)">' + pc(box(120, 370, 120, 92, 82), 'sheet-w', .44) + '</g><g transform="rotate(14 330 280)">' + pc(box(270, 240, 110, 84, 83), 'p-mint', .5) + '</g><g transform="rotate(-9 500 180)">' + pc(box(452, 140, 96, 74, 84), 'sheet-w', .56) + '</g>';
    },
    5() { // the Tower of Hanoi, half solved
      return pc(box(40, 800, 860, 70, 90, 6), 'ink', .02) +
        [170, 470, 770].map((x, i) => pc(box(x - 17, 330, 34, 490, 91 + i), 'ink', .05 + i * .04)).join('') +
        pc(bar(30, 716, 280, 84, 95), 'p-yellow', .18) + pc(bar(376, 716, 190, 84, 96), 'p-sky', .26) +
        '<g transform="rotate(-10 700 250)">' + pc(bar(640, 210, 130, 84, 97), 'p-orange', .36) + '</g>' +
        pc(cut('M520 640C520 470 560 330 640 270L618 246L700 226L696 312L672 290C600 350 566 470 566 640z', 98, 20, 2), 'sheet-w', .46);
    },
  };
  function opener(n) { return '<svg class="op-art" viewBox="0 0 920 1080" aria-hidden="true">' + OPEN[n]() + '</svg>'; }

  /* the head on the title and closing slides; its pieces keep rearranging */
  function head() {
    const m = (id, d, f, dl) => '<g class="mv ' + id + '">' + pc(d, f, dl) + '</g>';
    return '<svg class="head" viewBox="0 0 1000 1000" aria-hidden="true">' + pc(disc(720, 250, 372, 5), 'p-yellow', 0) + pc(cut(HEAD, 11, 20, 3), 'head', .08) +
      m('m1', half(520, 340, 122, 21), 'p-blue', .2) + m('m2', disc(520, 340, 46, 22), 'eye', .26) +
      m('m3', poly([[650, 336], [650, 266], [722, 266], [722, 200], [796, 200], [796, 440], [650, 440]], 23), 'p-orange', .3) +
      m('m4', poly([[646, 112], [752, 112], [699, 204]], 24, 3), 'p-violet', .36) +
      m('m5', bar(470, 602, 300, 48, 25), 'p-pink', .42) + m('m6', bar(514, 548, 212, 48, 26), 'p-yellow', .48) + m('m7', bar(558, 494, 124, 48, 27), 'p-green', .54) + '</svg>';
  }
  window.Paper = { cut, poly, disc, half, box, bar, corner, opener, head };
})();
