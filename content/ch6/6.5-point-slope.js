'use strict';

MM.defineLesson({
  id: 'point-slope',
  unit: 'ch6',
  chapter: 6,
  lectureNum: 3,
  section: '6.5',
  title: '6.5 · Slope-point form',
  shortTitle: 'Slope-point form',
  tagline: 'Anchor a line at any known point (x₁, y₁) — no y-intercept needed — and see why two different points produce the same line.',

  blocks: [
    {
      type: 'beat',
      heading: '6.5: slope-point form',
      roadmapLabel: '6.5 · Slope-point form anatomy',
      spoken:
        'Slope point form is y minus y one equals m times the quantity x minus x one. The letter m is the slope. The pair x one, y one is a point on the line. You can use any known point on the line.',
      notes: [
        { phrase: 'Slope point form is', at: 'start', label: 'Slope-point form', math: 'y - \\textcolor{#d1435b}{y_1} = m(x - \\textcolor{#2356d4}{x_1})', highlight: true },
        { phrase: 'pair x one', at: 'start', math: 'm = \\text{slope}, \\qquad (\\textcolor{#2356d4}{x_1}, \\textcolor{#d1435b}{y_1}) = \\text{any known point on the line}', marginNote: 'Watch the signs! Subtracting a negative coordinate turns into a + sign.' },
      ],
    },
    {
      type: 'beat',
      heading: 'Example 1: write an equation from a slope and point',
      roadmapLabel: 'Example 1 · Write from slope & point',
      spoken:
        'Use slope one third and the point two, negative one. Replace y one with negative one, so subtracting it gives y plus one. Replace x one with two. The equation is y plus one equals one third times x minus two. Now try slope three quarters and the point negative three, five.',
      breaths: [['x minus two.', 1550]],
      notes: [
        { phrase: 'Use slope one third', at: 'start', label: 'Given slope and point', math: 'm = \\frac{1}{3}, \\qquad (\\textcolor{#2356d4}{x_1}, \\textcolor{#d1435b}{y_1}) = (\\textcolor{#2356d4}{2}, \\textcolor{#d1435b}{-1})' },
        { phrase: 'Replace y one', at: 'start', label: 'Subtracting −1 flips the sign to +1', math: 'y - (\\textcolor{#d1435b}{-1}) = \\frac{1}{3}(x - \\textcolor{#2356d4}{2})' },
        { phrase: 'equation is y plus one', at: 'start', math: 'y + 1 = \\frac{1}{3}(x - 2)', highlight: true },
        {
          phrase: 'Now try slope',
          at: 'start',
          youTry: {
            label: 'You Try · Write in slope-point form',
            math: 'm = \\frac{3}{4}, \\qquad (x_1, y_1) = (-3, 5)',
            answerMath: 'y - 5 = \\frac{3}{4}(x + 3)',
            tip: 'Remember: x − (−3) becomes (x + 3).',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Example 2: graph a given equation',
      roadmapLabel: 'Example 2 · Graph from slope-point form',
      spoken:
        'Graph y minus two equals one third times x plus four. The known point is negative four, two. Plot it first. Rise one and run three to reach negative one, three, and again to reach two, four. Draw the line. For your turn, use y plus one equals negative one half times x minus two. Start at two, negative one, then count down one and right two.',
      breaths: [['Draw the line.', 1750]],
      visuals: [
        {
          id: 'ps-ex2a',
          type: 'cartesian',
          title: 'Example 2 · Anchor at (−4, 2)',
          a: [-4, 2],
          b: [-1, 3],
          cues: [['known point is negative four', 1], ['Rise one', 3], ['run three', 4]],
          kind: 'point',
          draw: true,
          revealBOnRun: true,
          extra: [[2, 4]],
          layout: 'pair',
        },
        {
          id: 'ps-ex2b',
          type: 'cartesian',
          title: 'You Try · Anchor at (2, −1)',
          a: [2, -1],
          b: [4, -2],
          cues: [['Start at two, negative one', 1], ['down one', 3], ['right two', 4]],
          kind: 'point',
          draw: true,
          revealBOnRun: true,
          extra: [[6, -3]],
          layout: 'pair',
        },
      ],
      notes: [
        { phrase: 'Graph y minus two', at: 'start', attachTo: 'ps-ex2a', label: 'Read the anchor point', math: 'y - \\textcolor{#d1435b}{2} = \\frac{1}{3}(x - (\\textcolor{#2356d4}{-4})) \\implies (-4, 2)' },
        { phrase: 'again to reach two, four', at: 'start', attachTo: 'ps-ex2a', math: '(-4,2) \\xrightarrow{+1\\uparrow,\\,+3\\rightarrow} (-1,3) \\to (2,4)', highlight: true },
        { phrase: 'For your turn', at: 'start', attachTo: 'ps-ex2b', label: 'You Try · Anchor at (2, −1)', math: 'y + 1 = -\\frac{1}{2}(x - 2)', marginNote: 'Anchor is (2, −1); step down 1, right 2.' },
      ],
    },
    {
      type: 'pause-lab',
      roadmapLabel: 'Pause & predict · Anchor point lab',
      heading: 'Predict & pivot around an anchor point',
      prompt: 'Hold the anchor point (−4, 2) still and pivot the second point around the grid.',
      lab: {
        prediction: {
          question: 'Quick prediction: If (−4, 2) stays pinned and you drag the second point, which part of y − 2 = m(x + 4) changes?',
          options: [
            { id: 'only-m', label: 'Only the slope m changes', correct: true },
            { id: 'everything', label: 'The −2, +4, and m all change' },
            { id: 'signs', label: 'Only the + and − signs change' },
          ],
          explanation: 'Because the anchor (−4, 2) stays put, (y − 2) and (x + 4) stay completely locked. Dragging the second point only rotates the slope m!',
        },
        goalBanner: {
          prompt: 'Anchor (−4, 2) stays locked in the equation. Drag the coral point to see what changes!',
        },
        anchorCompare: true,
        visual: {
          type: 'cartesian',
          title: 'Pivot around anchor (−4, 2)',
          a: [-4, 2],
          b: [-1, 3],
          bounds: { left: -6, right: 5, bottom: -3, top: 6 },
          kind: 'point',
          cues: [],
        },
      },
    },
    {
      type: 'beat',
      heading: 'Examples 3 and 4: work from a graph or two points',
      roadmapLabel: 'Examples 3 & 4 · From a graph or two points',
      spoken:
        'The graph shows negative one, negative two, and three, one. Rise three and run four, so the slope is three quarters. Use either point to write a slope point equation. Now use the given points A, two, negative three, and B, one, one. The change in y is four and the change in x is negative one. The slope is negative four. Using A gives y plus three equals negative four times x minus two. Using B gives an equivalent equation.',
      breaths: [['slope point equation.', 1750]],
      visuals: [
        {
          id: 'ps-ex3',
          type: 'cartesian',
          title: 'Example 3 · Read two points from the graph',
          a: [-1, -2],
          b: [3, 1],
          cues: [['negative one, negative two', 1], ['three, one', 2], ['Rise three', 3], ['run four', 4]],
          kind: 'point',
          layout: 'pair',
        },
      ],
      notes: [
        { phrase: 'slope is three quarters', at: 'start', attachTo: 'ps-ex3', label: 'Example 3 · Either point works', math: 'm = \\frac{\\textcolor{#d1435b}{+3}}{\\textcolor{#2356d4}{+4}}' },
        { phrase: 'Use either point', at: 'start', attachTo: 'ps-ex3', math: '\\begin{aligned}y + 2 &= \\frac{3}{4}(x + 1) \\\\ \\text{or}\\quad y - 1 &= \\frac{3}{4}(x - 3)\\end{aligned}', highlight: true },
        { phrase: 'Now use the given points', at: 'start', label: 'Example 4 · From two points A(2, −3) and B(1, 1)', math: 'm = \\frac{\\textcolor{#d1435b}{1 - (-3)}}{\\textcolor{#2356d4}{1 - 2}} = \\frac{4}{-1} = -4' },
        { phrase: 'Using A gives', at: 'start', math: 'y + 3 = -4(x - 2) \\quad\\text{or}\\quad y - 1 = -4(x - 1)', marginNote: 'Different look, exact same line! Expand either one to verify.', highlight: true },
        {
          phrase: 'equivalent equation',
          at: 'end',
          afterClip: true,
          youTry: {
            label: 'You Try (6.5 Ex 3) · Write a slope-point equation from the graph y = g(x)',
            promptGraphs: [
              { a: [-2, 2], b: [1, 1], extra: [[4, 0]], bounds: { left: -4, right: 6, bottom: -2, top: 4 }, title: 'Points A(−2, 2), B(1, 1), C(4, 0)' },
            ],
            math: '\\begin{aligned}&\\text{Find slope } m \\text{ and write a slope-point} \\\\ &\\text{equation using point } A,\\; B,\\text{ or } C.\\end{aligned}',
            answerMath: '\\begin{aligned}m = -\\frac{1}{3} \\implies\\; &y - 2 = -\\frac{1}{3}(x + 2) \\\\ \\text{or } &y - 1 = -\\frac{1}{3}(x - 1), \\quad y = -\\frac{1}{3}(x - 4) \\\\ &\\text{(All expand to } y = -\\frac{1}{3}x + \\frac{4}{3}\\text{!)}\\end{aligned}',
            tip: 'All three points give different-looking equations that expand to the exact same slope-intercept line y = −⅓x + 4/3.',
          },
        },
      ],
    },
    {
      type: 'practice',
      roadmapLabel: 'You Try · Two-point equation',
      heading: 'Try one from the notes',
      prompt: 'Write an equation in slope-point form through A(−2, −3) and B(3, −4). Either point can be your anchor.',
      practice: {
        skill: 'ch6.ps.two-points',
        label: 'Slope-point equation',
        placeholder: 'e.g. y + 3 = -1/5(x + 2)',
        chips: ['y', 'x', '−', '+', '/', '(', ')'],
        grader: {
          type: 'linear-equation',
          expected: 'y + 3 = -1/5(x + 2)',
          form: 'point-slope',
          correctMsg: 'Great work! Both anchors give the exact same line with slope −1/5.',
          retryMsg: 'Find the slope first (rise −1, run 5), then watch the signs when subtracting negative coordinates.',
        },
        hints: [
          'Slope m = (−4 − (−3)) / (3 − (−2)) = −1/5.',
          'Using A(−2, −3): y − (−3) = −1/5(x − (−2)) simplifies to y + 3 = −1/5(x + 2). Or use B(3, −4)!',
        ],
        solution: 'Using either A or B gives an equivalent slope-point equation.',
        solutionMath: '\\begin{aligned}y + 3 &= -\\frac{1}{5}(x + 2) \\\\ \\text{or}\\quad y + 4 &= -\\frac{1}{5}(x - 3)\\end{aligned}',
        visual: { a: [-2, -3], b: [3, -4], title: 'Line through A(−2, −3) and B(3, −4)' },
      },
    },
    {
      type: 'beat',
      heading: 'Check the two point forms',
      roadmapLabel: 'Check both equivalent forms',
      spoken:
        'Your turn used A, negative two, negative three, and B, three, negative four. The rise is negative one and the run is five. The slope is negative one fifth. Using A gives y plus three equals negative one fifth times x plus two. Using B gives y plus four equals negative one fifth times x minus three.',
      notes: [
        { phrase: 'rise is negative one', at: 'start', label: 'Slope through A(−2, −3) and B(3, −4)', math: 'm = \\frac{\\textcolor{#d1435b}{-1}}{\\textcolor{#2356d4}{5}} = -\\frac{1}{5}' },
        { phrase: 'Using A gives', at: 'start', label: 'Both valid slope-point equations', math: '\\text{Anchor A: } y + 3 = -\\frac{1}{5}(x + 2)', highlight: true },
        { phrase: 'Using B gives', at: 'start', math: '\\text{Anchor B: } y + 4 = -\\frac{1}{5}(x - 3)', highlight: true },
      ],
    },
  ],
});
