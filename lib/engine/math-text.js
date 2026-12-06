'use strict';

// Composable 3-pass spoken-to-inline-math formatter for cursor captions & transcript.
// Guarantees flat diagonal fractions, light sans-serif numbers, KaTeX_Math italic only
// on variable letters, and zero line-height shifts on subscripts/superscripts.
(function (MM) {
  const BASE_MATH_PHRASES = [
    // Equations & linear forms
    ['y minus y one equals m times the quantity x minus x one', '<i>y</i> − <i>y</i><sub>1</sub> = <i>m</i>(<i>x</i> − <i>x</i><sub>1</sub>)'],
    ['A x plus B y plus C equals zero', '<i>Ax</i> + <i>By</i> + <i>C</i> = 0'],
    ['y equals m x plus b', '<i>y</i> = <i>mx</i> + <i>b</i>'],
    ['y equals three fifths x minus four', '<i>y</i> = (3/5)<i>x</i> − 4'],
    ['y equals one half x plus three', '<i>y</i> = ½<i>x</i> + 3'],
    ['y equals negative three quarters x plus two', '<i>y</i> = −¾<i>x</i> + 2'],
    ['y equals negative three halves x minus four', '<i>y</i> = (−3/2)<i>x</i> − 4'],
    ['y equals two x minus three', '<i>y</i> = 2<i>x</i> − 3'],
    ['y equals negative two thirds x plus four', '<i>y</i> = (−2/3)<i>x</i> + 4'],
    ['y equals two thirds x minus five', '<i>y</i> = (2/3)<i>x</i> − 5'],
    ['y plus one equals one third times x minus two', '<i>y</i> + 1 = 1/3(<i>x</i> − 2)'],
    ['y minus two equals one third times x plus four', '<i>y</i> − 2 = 1/3(<i>x</i> + 4)'],
    ['y plus one equals negative one half times x minus two', '<i>y</i> + 1 = −½(<i>x</i> − 2)'],
    ['y plus three equals negative four times x minus two', '<i>y</i> + 3 = −4(<i>x</i> − 2)'],
    ['y plus three equals negative one fifth times x plus two', '<i>y</i> + 3 = −1/5(<i>x</i> + 2)'],
    ['y plus four equals negative one fifth times x minus three', '<i>y</i> + 4 = −1/5(<i>x</i> − 3)'],
    ['y minus one equals three fifths times x plus two', '<i>y</i> − 1 = 3/5(<i>x</i> + 2)'],
    ['y plus one equals two thirds times x minus one', '<i>y</i> + 1 = 2/3(<i>x</i> − 1)'],
    ['y plus one equals negative three times x minus one', '<i>y</i> + 1 = −3(<i>x</i> − 1)'],
    ['two x plus three y minus twelve equals zero', '2<i>x</i> + 3<i>y</i> − 12 = 0'],
    ['three x minus five y plus eleven equals zero', '3<i>x</i> − 5<i>y</i> + 11 = 0'],
    ['three x plus four y minus eight equals zero', '3<i>x</i> + 4<i>y</i> − 8 = 0'],
    ['two x minus four y plus twelve equals zero', '2<i>x</i> − 4<i>y</i> + 12 = 0'],
    ['four x plus three y plus twelve equals zero', '4<i>x</i> + 3<i>y</i> + 12 = 0'],
    ['fifteen x minus five y plus ten equals zero', '15<i>x</i> − 5<i>y</i> + 10 = 0'],
    ['three y plus twelve is zero', '3<i>y</i> + 12 = 0'],
    ['four x plus twelve is zero', '4<i>x</i> + 12 = 0'],
    ['three x and negative eight', '3<i>x</i> and −8'],
    ['y plus one', '<i>y</i> + 1'],

    // Named points & coordinate pairs
    ['A, negative two, negative three', '<i>A</i>(−2, −3)'],
    ['B, three, negative four', '<i>B</i>(3, −4)'],
    ['A, two, negative three', '<i>A</i>(2, −3)'],
    ['B, one, one', '<i>B</i>(1, 1)'],
    ['negative six, negative three', '(−6, −3)'],
    ['negative five, negative three', '(−5, −3)'],
    ['negative three, four', '(−3, 4)'],
    ['negative three, five', '(−3, 5)'],
    ['negative four, two', '(−4, 2)'],
    ['negative one, negative two', '(−1, −2)'],
    ['negative one, three', '(−1, 3)'],
    ['negative three, zero', '(−3, 0)'],
    ['zero, negative four', '(0, −4)'],
    ['two, negative six', '(2, −6)'],
    ['eight, negative three', '(8, −3)'],
    ['two, negative one', '(2, −1)'],
    ['four, negative one', '(4, −1)'],
    ['one, negative one', '(1, −1)'],
    ['four, three', '(4, 3)'],
    ['five, seven', '(5, 7)'],
    ['two, one', '(2, 1)'],
    ['zero, three', '(0, 3)'],
    ['two, four', '(2, 4)'],
    ['four, five', '(4, 5)'],
    ['zero, two', '(0, 2)'],
    ['three, one', '(3, 1)'],
    ['x one, y one', '(<i>x</i><sub>1</sub>, <i>y</i><sub>1</sub>)'],
    ['x two, y two', '(<i>x</i><sub>2</sub>, <i>y</i><sub>2</sub>)'],

    // Units, time & context
    ['two hours and seventeen and a half minutes', '2 h 17.5 min'],
    ['one hundred thirty seven and a half minutes', '137.5 min'],
    ['One hour and forty five minutes', '1 h 45 min'],
    ['one hour and forty five minutes', '1 h 45 min'],
    ['twenty four kilometres per hour', '24 km/h'],
    ['twenty four kilometres', '24 km'],
    ['forty eight kilometres', '48 km'],
    ['forty two kilometres', '42 km'],
    ['fifty five kilometres', '55 km'],
    ['two and a half minutes', '2.5 min'],
    ['one kilometre', '1 km'],
    ['seventy two', '72'],
    ['fifty five', '55'],
    ['one hour', '1 h'],
    ['two hours', '2 h'],
    ['three hours', '3 h'],
    ['July twenty fifth', 'July 25th'],

    // Ratios & fractions
    ['Six over ten', '6/10'],
    ['Negative ten over five', '−10/5'],
    ['negative five thirds', '−5/3'],
    ['negative seven thirds', '−7/3'],
    ['negative three eighths', '−3/8'],
    ['negative three halves', '−3/2'],
    ['negative one fifth', '−1/5'],
    ['three fifths', '3/5'],
    ['seven fifths', '7/5'],
    ['four sevenths', '4/7'],
    ['seven quarters', '7/4'],
    ['three quarters', '3/4'],
    ['one third', '1/3'],
    ['one half', '½'],

    // General math patterns across Chapters 2–8
    ['x squared', '<i>x</i><sup>2</sup>'],
    ['y squared', '<i>y</i><sup>2</sup>'],
    ['a squared', '<i>a</i><sup>2</sup>'],
    ['b squared', '<i>b</i><sup>2</sup>'],
    ['c squared', '<i>c</i><sup>2</sup>'],
    ['x cubed', '<i>x</i><sup>3</sup>'],
    ['f of x', '<i>f</i>(<i>x</i>)'],
    ['M of q', '<i>M</i>(<i>q</i>)'],
    ['C of n', '<i>C</i>(<i>n</i>)'],
    ['t sub n', '<i>t</i><sub><i>n</i></sub>'],
    ['t sub one', '<i>t</i><sub>1</sub>'],
    ['n minus one', '(<i>n</i> − 1)'],
    ['inverse tangent', 'tan<sup>−1</sup>'],
    ['inverse sine', 'sin<sup>−1</sup>'],
    ['inverse cosine', 'cos<sup>−1</sup>'],
    ['sine of theta', 'sin <i>θ</i>'],
    ['cosine of theta', 'cos <i>θ</i>'],
    ['tangent of theta', 'tan <i>θ</i>'],
    ['tan of theta', 'tan <i>θ</i>'],
    ['sin of theta', 'sin <i>θ</i>'],
    ['cos of theta', 'cos <i>θ</i>'],
    ['ninety degrees', '90°'],
    ['one hundred eighty degrees', '180°'],
    ['square root of', '√'],
    ['cube root of', '∛'],

    // Variables & subscripts
    ['y intercept', '<i>y</i>-intercept'],
    ['x intercept', '<i>x</i>-intercept'],
    ['y one', '<i>y</i><sub>1</sub>'],
    ['x one', '<i>x</i><sub>1</sub>'],
    ['The change in y', 'The change in <i>y</i>'],
    ['the change in x', 'the change in <i>x</i>'],
    ['change in y', 'Δ<i>y</i>'],
    ['change in x', 'Δ<i>x</i>'],
    ['x is zero', '<i>x</i> = 0'],
    ['y is zero', '<i>y</i> = 0'],

    // Signed & contextual numbers
    ['negative four', '−4'],
    ['negative three', '−3'],
    ['negative five', '−5'],
    ['negative two', '−2'],
    ['negative one', '−1'],
    ['ten units', '10 units'],
    ['six units', '6 units'],
    ['five units', '5 units'],
    ['Rise seven', 'Rise 7'],
    ['run five', 'run 5'],
    ['down three', 'down 3'],
    ['right eight', 'right 8'],
    ['down one', 'down 1'],
    ['right two', 'right 2'],
    ['right four', 'right 4'],
    ['up one', 'up 1'],
    ['Rise one', 'Rise 1'],
    ['run three', 'run 3'],
    ['Rise three', 'Rise 3'],
    ['run four', 'run 4'],
    ['rise of two', 'rise of 2'],
    ['run of one', 'run of 1'],
    ['rise is four', 'rise is 4'],
    ['run is seven', 'run is 7'],
    ['run is five', 'run is 5'],
    ['with two', 'with 2'],
    ['by three', 'by 3'],
    ['by four', 'by 4'],
    ['by five', 'by 5'],
    ['to five', 'to 5'],
    ['from one', 'from 1'],
    ['from two', 'from 2'],
    ['is four', 'is 4'],
    ['of zero', 'of 0'],

    // Single-letter variables
    ['Here m is', 'Here <i>m</i> is'],
    ['and b is', 'and <i>b</i> is'],
    ['letter m is', 'letter <i>m</i> is'],
    ['A, B and C', '<i>A</i>, <i>B</i>, and <i>C</i>'],
    ['and A is', 'and <i>A</i> is'],
    ['Using A gives', 'Using <i>A</i> gives'],
    ['Using B gives', 'Using <i>B</i> gives'],
  ];

  function findSpokenTime(markers, startIdx, endIdx) {
    const byStart = markers.find(([, off]) => off > startIdx);
    if (byStart) return byStart[0];
    const byEnd = markers.find(([, off]) => off >= endIdx);
    return byEnd ? byEnd[0] : 0;
  }

  function buildDisplayTokens(spokenText, markers, extraRules = []) {
    const rules = extraRules.length ? [...extraRules, ...BASE_MATH_PHRASES] : BASE_MATH_PHRASES;
    const matches = [];
    const occupied = new Uint8Array(spokenText.length);

    for (const [phrase, html] of rules) {
      let from = 0;
      while (from < spokenText.length) {
        const idx = spokenText.indexOf(phrase, from);
        if (idx < 0) break;
        const end = idx + phrase.length;
        from = idx + 1;

        const leftOk = idx === 0 || !/[A-Za-z0-9]/.test(spokenText[idx - 1]);
        const rightOk = end === spokenText.length || !/[A-Za-z0-9]/.test(spokenText[end]);
        if (!leftOk || !rightOk) continue;

        let clash = false;
        for (let k = idx; k < end; k++) {
          if (occupied[k]) { clash = true; break; }
        }
        if (clash) continue;

        for (let k = idx; k < end; k++) occupied[k] = 1;
        matches.push({ start: idx, end, html });
      }
    }
    matches.sort((a, b) => a.start - b.start);

    const tokens = [];
    let cursor = 0;

    const emitPlainSpan = (from, to) => {
      const slice = spokenText.slice(from, to);
      for (const m of slice.matchAll(/\S+/g)) {
        const s = from + m.index;
        const e = s + m[0].length;
        tokens.push({
          html: MM.escapeHtml(m[0]),
          plain: m[0],
          start: s,
          end: e,
          time: findSpokenTime(markers, s, e),
          isMath: false,
        });
      }
    };

    for (const match of matches) {
      if (match.start > cursor) emitPlainSpan(cursor, match.start);
      let end = match.end;
      let trail = '';
      while (end < spokenText.length && /[.,!?;:]/.test(spokenText[end])) {
        trail += spokenText[end];
        end++;
      }
      const plain = match.html.replace(/<[^>]+>/g, '') + trail;
      tokens.push({
        html: `<span class="m-expr">${match.html}</span>${MM.escapeHtml(trail)}`,
        plain,
        start: match.start,
        end,
        time: findSpokenTime(markers, match.start, end),
        isMath: true,
      });
      cursor = end;
    }

    if (cursor < spokenText.length) emitPlainSpan(cursor, spokenText.length);
    return tokens;
  }

  function renderMathSentenceHtml(spokenText, startIdx, endIdx, tokens) {
    const slice = tokens.filter((t) => t.start >= startIdx && t.start < endIdx);
    if (!slice.length) return MM.escapeHtml(spokenText.slice(startIdx, endIdx).trim());
    return slice.map((t) => t.html).join(' ');
  }

  MM.mathText = { buildDisplayTokens, renderMathSentenceHtml };
})(window.MM);
