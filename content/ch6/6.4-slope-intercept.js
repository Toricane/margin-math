'use strict';

MM.defineLesson({
  id: 'slope-intercept',
  unit: 'ch6',
  chapter: 6,
  lectureNum: 2,
  section: '6.4',
  title: '6.4 · Slope-intercept form',
  shortTitle: 'Slope-intercept form',
  tagline: 'Connect parallel & perpendicular slopes, build y = mx + b from m and b, and graph straight from the y-intercept.',

  blocks: [
    {
      type: 'beat',
      heading: 'Recall: parallel and perpendicular lines',
      roadmapLabel: 'Warm-up · Parallel, perpendicular & y = mx + b',
      spoken:
        'Recall our parallel and perpendicular slopes warm up. Parallel lines have the same slope. Perpendicular lines meet at a right angle. For example, three fifths and negative five thirds are negative reciprocals. Now write y equals m x plus b. Here m is the slope, and b is the y intercept.',
      breaths: [['negative reciprocals.', 1650]],
      notes: [
        {
          phrase: 'Parallel lines',
          at: 'start',
          widget: 'parallel-perp',
          cues: [
            { phrase: 'Parallel lines', card: 'parallel' },
            { phrase: 'Perpendicular lines', card: 'perp' },
          ],
        },
        {
          phrase: 'Now write y equals',
          at: 'start',
          label: 'Slope-intercept form',
          math: 'y = \\textcolor{#d1435b}{m}x + \\textcolor{#2356d4}{b}',
          marginNote: 'm = slope (tilt)  ·  b = y-intercept where the line crosses the y-axis',
          highlight: true,
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Example 1: write an equation from m and b',
      roadmapLabel: 'Example 1 · Write an equation from m and b',
      spoken:
        'The slope is three fifths and the y intercept is negative four. Substitute both values into y equals m x plus b. The equation is y equals three fifths x minus four. For your turn, change the slope to negative seven thirds and the intercept to five.',
      breaths: [['x minus four.', 1550]],
      notes: [
        { phrase: 'slope is three fifths', at: 'start', label: 'Given values', math: '\\textcolor{#d1435b}{m = \\frac{3}{5}}, \\qquad \\textcolor{#2356d4}{b = -4}' },
        { phrase: 'equation is y equals', at: 'start', label: 'Substitute into y = mx + b', math: 'y = \\textcolor{#d1435b}{\\frac{3}{5}}x \\textcolor{#2356d4}{- 4}', highlight: true },
        {
          phrase: 'For your turn',
          at: 'start',
          youTry: {
            label: 'You Try · Write the equation',
            math: 'm = -\\frac{7}{3}, \\qquad b = 5',
            answerMath: 'y = -\\frac{7}{3}x + 5',
            tip: 'Drop m in front of x and attach + b at the end.',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Example 2: graph a given equation',
      roadmapLabel: 'Example 2 · Graph from an equation',
      spoken:
        'Graph y equals one half x plus three. Plot zero, three first. Go up one and right two to reach two, four. Repeat to reach four, five, and draw the line. For your turn, graph y equals negative three quarters x plus two. Start at zero, two. Go down three and right four to reach four, negative one.',
      breaths: [['draw the line.', 1750]],
      visuals: [
        {
          id: 'si-ex2a',
          type: 'cartesian',
          title: 'Example 2 · Graph y = ½x + 3',
          a: [0, 3],
          b: [2, 4],
          cues: [['Plot zero, three', 1], ['up one', 3], ['right two', 4]],
          kind: 'intercept',
          draw: true,
          revealBOnRun: true,
          extra: [[4, 5]],
          slider: { label: 'Slide y-intercept (b)', min: -4, max: 5, start: 3 },
          layout: 'pair',
        },
        {
          id: 'si-ex2b',
          type: 'cartesian',
          title: 'You Try · Graph y = −¾x + 2',
          a: [0, 2],
          b: [4, -1],
          cues: [['Start at zero, two', 1], ['down three', 3], ['right four', 4]],
          kind: 'intercept',
          draw: true,
          revealBOnRun: true,
          extra: [[8, -4]],
          layout: 'pair',
        },
      ],
      notes: [
        { phrase: 'Graph y equals', at: 'start', attachTo: 'si-ex2a', label: 'Identify b, then rise & run', math: 'y = \\textcolor{#d1435b}{\\frac{1}{2}}x + \\textcolor{#2356d4}{3}' },
        { phrase: 'Repeat to reach', at: 'start', attachTo: 'si-ex2a', math: '(0,3) \\xrightarrow{+1\\uparrow,\\,+2\\rightarrow} (2,4) \\to (4,5)', highlight: true },
        { phrase: 'For your turn', at: 'start', attachTo: 'si-ex2b', label: 'You Try · Graph from (0, 2)', math: 'y = \\textcolor{#d1435b}{-\\frac{3}{4}}x + \\textcolor{#2356d4}{2}', marginNote: 'Start at (0, 2), drop 3 units down, then step 4 units right.' },
      ],
    },
    {
      type: 'pause-lab',
      roadmapLabel: 'Pause & predict · Slide the y-intercept',
      heading: 'Predict & slide the y-intercept',
      prompt: 'See how changing b shifts the line vertically while keeping its slope locked at ½.',
      lab: {
        prediction: {
          question: 'Quick prediction: In y = ½x + b, if we lower b from +3 down to −2, what changes about the line?',
          options: [
            { id: 'steeper', label: 'The line tilts and becomes steeper' },
            { id: 'shifts', label: 'The line slides 5 units down, parallel to itself', correct: true },
            { id: 'flips', label: 'The line flips to a negative slope' },
          ],
          explanation: 'The slope m = ½ stays untouched, so the tilt never changes. Only the y-intercept moves — sliding every point vertically down by 5 units.',
        },
        goalBanner: {
          prompt: 'Goal: Slide b down to <strong>−2</strong> and watch the line move parallel to itself.',
          completeMsg: '✓ Reached b = −2! Notice the slope stayed ½ the entire time.',
          test: (s) => s.sliderValue === -2,
        },
        visual: {
          type: 'cartesian',
          title: 'Explore y = ½x + b',
          a: [0, 3],
          b: [2, 4],
          bounds: { left: -5, right: 6, bottom: -5, top: 6 },
          kind: 'intercept',
          slider: { label: 'y-intercept (b)', min: -4, max: 5, start: 3 },
          cues: [],
        },
      },
    },
    {
      type: 'beat',
      heading: 'Example 3: read an equation from a graph',
      roadmapLabel: 'Example 3 · Read an equation from a graph',
      spoken:
        'Read the slope and intercept from the supplied graph. Starting at negative four, two, go down three and right two. The slope is negative three halves. On the vertical axis the line crosses at negative four. So the equation is y equals negative three halves x minus four. Try the rising graph. It has a rise of two for a run of one, and an intercept of negative three.',
      breaths: [['x minus four.', 1750]],
      visuals: [
        {
          id: 'si-ex3a',
          type: 'cartesian',
          title: 'Example 3 · Read the falling graph',
          a: [-4, 2],
          b: [-2, -1],
          cues: [['Starting at negative four', 1], ['down three', 3], ['right two', 4]],
          revealBOnRun: true,
          extra: [[0, -4]],
          layout: 'pair',
        },
        {
          id: 'si-ex3b',
          type: 'cartesian',
          title: 'You Try · Read the rising graph',
          a: [0, -3],
          b: [1, -1],
          cues: [['Try the rising graph', 1], ['rise of two', 3], ['run of one', 4]],
          kind: 'intercept',
          revealBOnRun: true,
          extra: [[2, 1]],
          layout: 'pair',
        },
      ],
      notes: [
        { phrase: 'slope is negative three halves', at: 'start', attachTo: 'si-ex3a', label: 'Step 1 · Slope', math: 'm = \\frac{\\textcolor{#d1435b}{-3}}{\\textcolor{#2356d4}{+2}} = -\\frac{3}{2}' },
        { phrase: 'crosses at negative four', at: 'start', attachTo: 'si-ex3a', label: 'Step 2 · y-intercept', math: 'b = -4' },
        { phrase: 'equation is y equals', at: 'start', attachTo: 'si-ex3a', math: 'y = -\\frac{3}{2}x - 4', highlight: true },
        { phrase: 'rise of two', at: 'start', attachTo: 'si-ex3b', label: 'Rising graph clues', math: 'm = \\frac{\\textcolor{#d1435b}{+2}}{\\textcolor{#2356d4}{+1}} = 2, \\qquad b = -3', marginNote: 'Use these two values in the practice check coming up next!' },
      ],
    },
    {
      type: 'practice',
      roadmapLabel: 'You Try · Rising graph equation',
      heading: 'Try one from the notes',
      prompt: 'Write the equation of the rising You Try graph in slope-intercept form (passes through (0, −3) with rise 2, run 1).',
      practice: {
        skill: 'ch6.si.from-graph',
        label: 'Equation',
        placeholder: 'e.g. y = 2x - 3',
        chips: ['y = ', 'x', '−', '+'],
        grader: {
          type: 'linear-equation',
          expected: 'y = 2x - 3',
          form: 'slope-intercept',
          correctMsg: 'Nicely done! With slope m = 2 and y-intercept b = −3, the equation is y = 2x − 3.',
          retryMsg: 'Look for two values: how much it rises per 1 unit right (m), and where it crosses the y-axis (b).',
        },
        hints: [
          'Read where the line crosses the vertical y-axis: that point is (0, −3), so b = −3.',
          'From (0, −3) to (1, −1), the rise is +2 and the run is +1, so m = 2. Plug m and b into y = mx + b.',
        ],
        solution: 'Substitute m = 2 and b = −3 into y = mx + b.',
        solutionMath: 'y = \\textcolor{#d1435b}{2}x \\textcolor{#2356d4}{- 3}',
        visual: { a: [0, -3], b: [1, -1], extra: [[2, 1]], title: 'y = 2x − 3' },
      },
    },
    {
      type: 'beat',
      heading: 'Check the guided notes',
      spoken:
        'Check your three results. From a given slope and intercept, substitute directly. To graph an equation, plot the intercept, then count the rise and run. To write an equation from a graph, read those same two values. In the last practice graph the equation is y equals two x minus three.',
      notes: [
        { phrase: 'From a given slope', at: 'start', label: 'Three ways to work with y = mx + b', math: '\\text{Given } m, b \\implies \\text{substitute directly into } y = mx + b' },
        { phrase: 'To graph an equation', at: 'start', math: '\\text{To graph} \\implies \\text{plot } (0, b), \\text{ then count rise and run}' },
        { phrase: 'In the last practice graph', at: 'start', label: 'Final check', math: 'y = 2x - 3', highlight: true },
      ],
    },
  ],
});
