'use strict';

MM.defineLesson({
  id: 'general-form',
  unit: 'ch6',
  chapter: 6,
  lectureNum: 4,
  section: '6.6',
  title: '6.6 · General form',
  shortTitle: 'General form',
  tagline: 'Clear fractions into Ax + By + C = 0, isolate y smoothly, graph straight from both intercepts, and write parallel/perpendicular lines.',

  blocks: [
    {
      type: 'beat',
      heading: '6.6: general form',
      roadmapLabel: '6.6 · General form conventions',
      spoken:
        'In the guided notes, general form is A x plus B y plus C equals zero. A, B and C are integers, and A is positive for the examples here. Move the terms to one side and clear fractions.',
      notes: [
        { phrase: 'general form is', at: 'start', label: 'General form of a linear equation', math: 'Ax + By + C = 0', highlight: true },
        { phrase: 'A, B and C are integers', at: 'start', math: 'A, B, C \\in \\mathbb{Z}, \\qquad A > 0', marginNote: 'No fractions allowed, and keep the leading coefficient A positive!' },
      ],
    },
    {
      type: 'beat',
      heading: 'Example 1: convert to general form',
      roadmapLabel: 'Example 1 · Convert to general form',
      spoken:
        'First convert y equals negative two thirds x plus four. Multiply by three, then move the terms to get two x plus three y minus twelve equals zero. Next, expand y minus one equals three fifths times x plus two. Multiply by five and collect the terms. This gives three x minus five y plus eleven equals zero.',
      breaths: [['minus twelve equals zero.', 1650]],
      notes: [
        { phrase: 'First convert', at: 'start', label: 'Example 1(a) · From slope-intercept form', math: 'y = -\\frac{2}{3}x + 4' },
        { phrase: 'Multiply by three', at: 'start', math: '3y = -2x + 12 \\implies \\mathbf{2x + 3y - 12 = 0}', highlight: true },
        { phrase: 'Next, expand', at: 'start', label: 'Example 1(b) · From slope-point form', math: 'y - 1 = \\frac{3}{5}(x + 2)' },
        { phrase: 'Multiply by five', at: 'start', math: '5y - 5 = 3x + 6 \\implies \\mathbf{3x - 5y + 11 = 0}', highlight: true },
        {
          phrase: 'eleven equals zero',
          at: 'end',
          afterClip: true,
          youTry: {
            label: 'You Try · Convert each to general form',
            math: 'y = -\\frac{1}{4}x + 3 \\qquad\\text{and}\\qquad y + 2 = \\frac{3}{2}(x - 4)',
            answerMath: 'x + 4y - 12 = 0 \\qquad\\text{and}\\qquad 3x - 2y - 16 = 0',
            tip: 'Multiply the whole equation by the denominator first to clear fractions cleanly.',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Example 2: convert to slope-intercept form',
      roadmapLabel: 'Example 2 · Convert to slope-intercept form',
      spoken:
        'Start with three x plus four y minus eight equals zero. Move three x and negative eight to the other side. Divide each term by four. The result is y equals negative three quarters x plus two. For your turn, use two x minus four y plus twelve equals zero. Pause and try rearranging it yourself.',
      breaths: [['x plus two.', 1650]],
      notes: [
        { phrase: 'Start with three x', at: 'start', label: 'Example 2 · Isolate y', math: '3x + 4y - 8 = 0' },
        { phrase: 'Move three x', at: 'start', math: '4y = -3x + 8' },
        { phrase: 'result is y equals', at: 'start', math: 'y = \\textcolor{#d1435b}{-\\frac{3}{4}}x + \\textcolor{#2356d4}{2}', highlight: true },
        {
          phrase: 'For your turn',
          at: 'start',
          youTry: {
            label: 'You Try · Rearrange to slope-intercept form',
            math: '2x - 4y + 12 = 0',
            answerMath: '-4y = -2x - 12 \\implies y = \\frac{1}{2}x + 3',
            tip: 'Divide every term by −4 — watch the signs flip!',
          },
        },
      ],
    },
    {
      type: 'pause-lab',
      roadmapLabel: 'Pause & step · Isolate y interactively',
      heading: 'Step through isolating y',
      prompt: 'Walk through each algebraic move that turns general form into slope-intercept form before we graph with intercepts.',
      lab: {
        prediction: {
          question: 'Quick prediction: To isolate y in 3x + 4y − 8 = 0, what should move to the right side first?',
          options: [
            { id: 'divide', label: 'Divide only the −8 by 4' },
            { id: 'move-terms', label: 'Move 3x and −8 across the equals sign (changing their signs)', correct: true },
            { id: 'multiply', label: 'Multiply everything by 0' },
          ],
          explanation: 'Isolate the 4y term first: subtracting 3x and adding 8 gives 4y = −3x + 8. Then divide every single term by 4.',
        },
        visual: {
          type: 'algebra-steps',
          steps: [
            { label: 'Start in general form', math: '3x + 4y - 8 = 0', note: 'Goal: get y all by itself on the left.' },
            { label: 'Move 3x and −8 to the right', math: '4y = \\textcolor{#d1435b}{-3x} \\textcolor{#2356d4}{+ 8}', note: 'Subtract 3x and add 8 on both sides.' },
            { label: 'Divide every term by 4', math: '\\frac{4y}{4} = \\frac{-3x}{4} + \\frac{8}{4}', note: 'Don’t forget to divide the constant 8 as well!' },
            { label: 'Simplify to slope-intercept form', math: 'y = \\textcolor{#d1435b}{-\\frac{3}{4}}x + \\textcolor{#2356d4}{2}', note: 'Now you can immediately read m = −3/4 and b = 2.' },
          ],
        },
      },
    },
    {
      type: 'beat',
      heading: 'Example 3: find intercepts and graph the line',
      roadmapLabel: 'Example 3 · Find intercepts & graph',
      spoken:
        'Use four x plus three y plus twelve equals zero. On the vertical axis x is zero, so three y plus twelve is zero. The y intercept is zero, negative four. On the horizontal axis y is zero, so four x plus twelve is zero. The x intercept is negative three, zero. Draw the line through the two intercepts. For your turn, use fifteen x minus five y plus ten equals zero.',
      breaths: [['two intercepts.', 1750]],
      visuals: [
        {
          id: 'gf-ex3',
          type: 'cartesian',
          title: 'Example 3 · Graph 4x + 3y + 12 = 0 via intercepts',
          a: [0, -4],
          b: [-3, 0],
          cues: [['y intercept is zero', 1], ['x intercept is negative three', 2], ['Draw the line', 3]],
          kind: 'general',
          coefficients: [4, 3],
          slider: { label: 'Slide constant C in 4x + 3y + C = 0', min: -12, max: 12, start: 12 },
          layout: 'pair',
        },
      ],
      notes: [
        { phrase: 'Use four x', at: 'start', attachTo: 'gf-ex3', label: 'Example 3 · Find both intercepts', math: '4x + 3y + 12 = 0' },
        { phrase: 'On the vertical axis', at: 'start', attachTo: 'gf-ex3', label: 'y-intercept (set x = 0)', math: '3y + 12 = 0 \\implies \\textcolor{#2356d4}{(0, -4)}' },
        { phrase: 'On the horizontal axis', at: 'start', attachTo: 'gf-ex3', label: 'x-intercept (set y = 0)', math: '4x + 12 = 0 \\implies \\textcolor{#d1435b}{(-3, 0)}', highlight: true },
      ],
    },
    {
      type: 'practice',
      roadmapLabel: 'You Try · Find both intercepts',
      heading: 'Try one from the notes',
      prompt: 'Find the x-intercept value and y-intercept value of the You Try line, then inspect the sketch through both intercepts.',
      practice: {
        skill: 'ch6.gf.intercepts',
        given: '15x - 5y + 10 = 0',
        label: 'x-intercept, y-intercept (separated by a comma)',
        placeholder: 'e.g. -2/3, 2',
        chips: ['−', '/', ','],
        grader: {
          type: 'point-set',
          values: [-2 / 3, 2],
          correctMsg: 'Exactly right! The x-intercept is (−2/3, 0) and the y-intercept is (0, 2).',
          retryMsg: 'Set y = 0 to solve 15x + 10 = 0 for the x-intercept, then set x = 0 to solve −5y + 10 = 0 for the y-intercept.',
        },
        hints: [
          'For the x-intercept, let y = 0: 15x + 10 = 0 → 15x = −10 → x = −10/15 = −2/3.',
          'For the y-intercept, let x = 0: −5y + 10 = 0 → −5y = −10 → y = 2.',
        ],
        solution: 'Plot both intercepts on the axes and connect them with a straight line.',
        solutionMath: '\\text{x-int: }\\left(\\textcolor{#d1435b}{-\\frac{2}{3}}, 0\\right) \\qquad \\text{y-int: }\\left(0, \\textcolor{#2356d4}{2}\\right)',
        visual: { a: [0, 2], b: [-2 / 3, 0], isGeneral: true, title: '15x − 5y + 10 = 0' },
      },
    },
    {
      type: 'beat',
      heading: 'Other problems: parallel and perpendicular equations',
      roadmapLabel: 'Other problems · Parallel & perpendicular',
      spoken:
        'Write a line through one, negative one, parallel to y equals two thirds x minus five. Keep the same slope. The answer is y plus one equals two thirds times x minus one. Next, write a line through the same point perpendicular to y minus two equals one third times x plus four. Use the negative reciprocal, negative three. The answer is y plus one equals negative three times x minus one.',
      breaths: [['x minus one.', 1650]],
      notes: [
        { phrase: 'Keep the same slope', at: 'start', label: 'Parallel through (1, −1) to y = ⅔x − 5', math: 'm_{\\parallel} = \\frac{2}{3} \\implies y + 1 = \\frac{2}{3}(x - 1)', highlight: true },
        { phrase: 'Use the negative reciprocal', at: 'start', label: 'Perpendicular through (1, −1) to y − 2 = ⅓(x + 4)', math: 'm_{\\perp} = -3 \\implies y + 1 = -3(x - 1)', highlight: true },
        {
          phrase: 'negative three times x minus one',
          at: 'end',
          afterClip: true,
          youTry: {
            label: 'You Try · Write equations through R(−2, −4) parallel to (a) and perpendicular to (b)',
            math: '\\begin{aligned}\\text{a) Parallel to } &y - 3 = \\frac{3}{2}(x + 2) \\\\ \\text{b) Perpendicular to } &y = -2x - 1\\end{aligned}',
            answerMath: '\\begin{aligned}\\text{a) } &y + 4 = \\frac{3}{2}(x + 2) \\\\ \\text{b) } &y + 4 = \\frac{1}{2}(x + 2)\\end{aligned}',
            tip: 'Read m = 3/2 directly from part (a); for part (b), take the negative reciprocal of −2, which is +1/2.',
          },
        },
      ],
    },
  ],
});
