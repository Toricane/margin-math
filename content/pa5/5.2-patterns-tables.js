'use strict';

// Pre-Algebra Foundations · Unit 5 · Lecture 2 — Growing Patterns, Input–Output Tables & Rules
MM.defineLesson({
  id: 'pa5-patterns-tables',
  courseId: 'prealg',
  unit: 'pa5',
  chapter: 5,
  lectureNum: 2,
  section: '5.2',
  chapterLabel: 'Unit 5 · Coordinate Plane, Patterns & Lines',
  title: 'Growing Patterns, Tables & Rules',
  shortTitle: 'Patterns, Tables & Rules',
  tagline: 'Spot constant-hop patterns, turn input–output tables into algebra rules like y = 3x + 2, and predict the 50th term in seconds!',
  blocks: [
    {
      type: 'beat',
      heading: 'Constant hops: spotting linear patterns',
      roadmapLabel: 'Constant-hop sequences & rules',
      spoken: 'Patterns are where algebra comes alive! Look at the sequence on the board: five, eight, eleven, fourteen, seventeen. Notice that every single hop adds the EXACT same number: plus three! That steady hop of plus three tells us our algebra rule starts with three times n! Now test it on step one: three times one is three — how do we adjust three to land on our first term five? Add two! So our formula is t sub n equals three n plus two! Check step four: three times four is twelve, plus two equals fourteen — exact match! Now you can jump straight to the twentieth term without listing all twenty numbers: three times twenty plus two equals sixty-two!',
      visuals: [
        {
          id: 'pa5-hops-1',
          type: 'sequence-hops',
          layout: 'pair',
          title: 'Constant +3 hops → rule: 3n + 2',
          terms: [5, 8, 11, 14, 17],
          diff: '+3',
          badge: 'tₙ = 3n + 2',
          cues: [
            ['five, eight, eleven, fourteen, seventeen', 1],
            ['adds the EXACT same number: plus three', 2],
            ['three n plus two', 3],
            ['equals sixty-two', 4],
          ],
        },
      ],
      breaths: [['exact match!', 1100]],
      notes: [
        {
          phrase: 'three times n',
          attachTo: 'pa5-hops-1',
          kind: 'working',
          label: 'Example 1 · Build the rule from hop size + start check',
          steps: [
            { phrase: 'three times n', math: '\\text{Hop} = +3 \\implies \\text{starts with } 3n', tag: 'hop = coefficient' },
            { phrase: 'Add two', math: '3(1) + \\square = 5 \\implies t_n = 3n + 2', indent: true, tag: 'adjust to hit term 1' },
            { phrase: 'equals sixty-two', math: 't_{20} = 3(20) + 2 = 62', indent: true, highlight: true, tag: 'instant 20th term!' },
          ],
        },
        {
          phrase: 'equals sixty-two',
          afterClip: true,
          youTry: {
            label: 'You Try · Pattern rule & 15th term',
            prompt: 'Look at the pattern: 4, 9, 14, 19, 24…  What is the constant hop, the rule for term n, and the 15th term?',
            tip: 'Hop is +5, so start with 5n. At n = 1, 5(1) = 5 — subtract 1 to hit 4!',
            answer: 'Hop is +5, rule is 5n − 1, and the 15th term is 5(15) − 1 = 74.',
            answerMath: 't_n = 5n - 1,\\qquad t_{15} = 5(15) - 1 = 74',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Input–output machines: plugging in x vs. solving for x',
      roadmapLabel: 'Input x → Output y machines',
      spoken: 'Think of an equation like y equals four x minus three as a math machine! Drop an input x into the top, multiply by four, subtract three, and out pops y! Watch Example two with three inputs: drop in x equals zero and out pops negative three. Drop in x equals two: four times two minus three pops out five. Drop in x equals negative one: four times negative one is negative four, minus three pops out negative seven! Now run the machine BACKWARD in Example three: what input x makes the machine spit out twenty-one? Set twenty-one equal to four x minus three, add three to get twenty-four equals four x, and divide by four: x equals six!',
      breaths: [['pops out negative seven!', 1100]],
      notes: [
        {
          phrase: 'drop in x equals zero',
          kind: 'working',
          label: 'Example 2 · Forward: Input x → Output y = 4x − 3',
          steps: [
            { phrase: 'drop in x equals zero', math: 'x = 0 \\implies y = 4(0) - 3 = -3', tag: 'point (0, −3)' },
            { phrase: 'Drop in x equals two', math: 'x = 2 \\implies y = 4(2) - 3 = 5', tag: 'point (2, 5)' },
            { phrase: 'Drop in x equals negative one', math: 'x = -1 \\implies y = 4(-1) - 3 = -7', highlight: true, tag: 'point (−1, −7)' },
          ],
        },
        {
          phrase: 'run the machine BACKWARD',
          kind: 'working',
          label: 'Example 3 · Backward: Given y = 21, solve for x',
          steps: [
            { phrase: 'Set twenty-one equal to four x minus three', math: '21 = 4x - 3', tag: 'replace y with 21' },
            { phrase: 'add three to get twenty-four', math: '24 = 4x', indent: true, tag: '+ 3 both sides' },
            { phrase: 'x equals six', math: 'x = 6', indent: true, highlight: true, tag: '÷ 4 both sides' },
          ],
        },
        {
          phrase: 'x equals six',
          afterClip: true,
          youTry: {
            label: 'You Try · Forward & backward machine',
            prompt: 'For the rule y = 3x + 5:  (a) Find y when x = −2.   (b) Find x when y = 26.',
            tip: 'For (a) substitute x = −2. For (b) solve 26 = 3x + 5!',
            answer: '(a) y = 3(−2) + 5 = −1;   (b) 3x = 21 → x = 7.',
            answerMath: '\\text{(a) }y = -1,\\qquad \\text{(b) }3x = 21 \\implies x = 7',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Real-world linear rules: starting value + steady rate',
      roadmapLabel: 'Turning stories into y = mx + b',
      spoken: 'Every steady real-world story has just TWO ingredients: a STARTING VALUE when x is zero, and a STEADY RATE per unit! Watch Example four: you open a piggy bank with twelve dollars already inside, and you add five dollars every week. After w weeks, your total savings S equals five w plus twelve! Five is the steady weekly rate, and twelve is the starting value! After eight weeks you have five times eight plus twelve, which equals fifty-two dollars! What if something goes DOWN steadily, like a tank starting with fifty litres of water that drains three litres per minute? Then the rate is NEGATIVE three: V equals fifty minus three m — or negative three m plus fifty!',
      breaths: [['fifty-two dollars!', 1100]],
      notes: [
        {
          phrase: 'piggy bank with twelve dollars',
          kind: 'working',
          label: 'Example 4 · Growing story (positive rate)',
          steps: [
            { phrase: 'total savings S equals five w plus twelve', math: 'S = 5w + 12', tag: '+$5/week, start $12' },
            { phrase: 'fifty-two dollars', math: 'w = 8 \\implies S = 5(8) + 12 = \\$52', indent: true, highlight: true, tag: 'after 8 weeks' },
          ],
        },
        {
          phrase: 'drains three litres per minute',
          kind: 'working',
          label: 'Example 5 · Draining story (negative rate)',
          steps: [
            { phrase: 'drains three litres per minute', math: 'V = -3m + 50', tag: '−3 L/min, start 50 L' },
          ],
        },
        {
          phrase: 'negative three m plus fifty',
          afterClip: true,
          youTry: {
            label: 'You Try · Write & use a story rule',
            prompt: 'A streaming bundle costs a $10 setup fee plus $7 per month. How much will it cost in total for 6 months?',
            tip: 'Rule is C = 7m + 10. Plug in m = 6!',
            answer: 'C = 7(6) + 10 = 42 + 10 = $52.',
            answerMath: 'C = 7(6) + 10 = \\$52',
          },
        },
      ],
    },
    {
      type: 'practice',
      heading: 'Quick Check · Predict a Far Term in a Pattern',
      roadmapLabel: 'Practice · 12th term of 7, 11, 15, 19…',
      prompt: 'Look at the pattern 7, 11, 15, 19, … (hop = +4, rule = 4n + 3). What is the 12th term?',
      practice: {
        skill: 'pa5.patterns',
        given: '7,\\; 11,\\; 15,\\; 19,\\; \\dots \\quad (t_n = 4n + 3),\\quad t_{12} = \\,?',
        label: '12th term',
        placeholder: 'e.g. 51',
        grader: {
          type: 'numeric',
          expected: 51,
          tolerance: 0.01,
          correctMsg: 'Spot on! t₁₂ = 4(12) + 3 = 48 + 3 = 51.',
        },
        hints: [
          'Plug n = 12 into the rule tₙ = 4n + 3.',
          '4 × 12 = 48, and 48 + 3 = 51!',
        ],
        solution: 'Substitute n = 12 into tₙ = 4n + 3.',
        solutionMath: 't_{12} = 4(12) + 3 = 48 + 3 = 51',
      },
    },
  ],
});
