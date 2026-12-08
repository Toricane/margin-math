'use strict';

// Pre-Algebra Foundations · Unit 1 · Lecture 1 — Negative Numbers: Adding & Subtracting
MM.defineLesson({
  id: 'pa1-negatives',
  courseId: 'prealg',
  unit: 'pa1',
  chapter: 1,
  lectureNum: 1,
  section: '1.1',
  chapterLabel: 'Unit 1 · Negative Numbers & BEDMAS',
  title: 'Negative Numbers: Adding & Subtracting',
  shortTitle: 'Adding & Subtracting Negatives',
  tagline: 'Picture negative numbers like elevator floors below ground — walk left, walk right, and see why subtracting a negative actually adds!',
  blocks: [
    {
      type: 'beat',
      heading: 'What is a negative number? Walking the number line',
      roadmapLabel: 'Elevator floors & adding negatives',
      spoken: 'Welcome to Pre-Algebra Foundations! Let us start with negative numbers. Imagine an elevator in a tall building where the lobby is floor zero. Floors one, two, and three go up into the sky, while underground parking floors negative one, negative two, and negative three go down below zero. On a number line, adding a positive number always walks to the right, and adding a negative number always walks to the left! Let us try two examples. First, negative three plus seven: start at negative three, walk seven steps right — three steps bring you back to zero, and four more steps land at positive four! Second, negative two plus negative five: start at negative two and walk five more steps left, landing deeper underground at negative seven.',
      visuals: [
        {
          id: 'pa1-nl-add',
          type: 'number-line',
          layout: 'pair',
          title: 'Number line walk · −3 + 7 = +4',
          min: -6,
          max: 6,
          points: [
            { val: -3, label: 'Start: −3', color: '#d1435b', stage: 2 },
            { val: 0, label: '0 (Lobby)', color: '#64748b', stage: 2 },
            { val: 4, label: 'Land: +4', color: '#147a56', stage: 3 },
          ],
          badge: '−3 + 7 = 4',
          cues: [
            ['On a number line', 1],
            ['start at negative three', 2],
            ['land at positive four', 3],
            ['negative seven', 4],
          ],
        },
      ],
      breaths: [['land at positive four!', 1100]],
      notes: [
        {
          phrase: 'First, negative three plus seven',
          attachTo: 'pa1-nl-add',
          kind: 'working',
          label: 'Example 1 · Crossing zero (+)',
          steps: [
            { phrase: 'start at negative three', math: '-3 + 7', tag: 'start at −3, walk 7 right' },
            { phrase: 'three steps bring you back to zero', math: '-3 + 3 + 4 = 0 + 4', indent: true, tag: '3 to lobby, 4 past' },
            { phrase: 'land at positive four', math: '= 4', indent: true, highlight: true, tag: 'answer: +4' },
          ],
        },
        {
          phrase: 'Second, negative two plus negative five',
          attachTo: 'pa1-nl-add',
          kind: 'working',
          label: 'Example 2 · Adding two negatives',
          steps: [
            { phrase: 'Second, negative two plus negative five', math: '(-2) + (-5)', tag: 'both negative → go deeper' },
            { phrase: 'landing deeper underground at negative seven', math: '= -7', indent: true, highlight: true, tag: 'stays negative!' },
          ],
        },
        {
          phrase: 'negative seven',
          afterClip: true,
          youTry: {
            label: 'You Try · Number-line walks',
            prompt: 'Calculate both without a calculator:  (a) −5 + 9    and    (b) (−4) + (−6)',
            tip: 'For (a), think: 5 steps from −5 to reach 0, then how many steps left over? For (b), both go left.',
            answer: '(a) +4 (5 steps to 0, then 4 more right) and (b) −10 (4 left, then 6 more left).',
            answerMath: '\\text{(a) }-5 + 9 = 4,\\qquad \\text{(b) }(-4) + (-6) = -10',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Subtracting larger numbers & taking away a negative',
      roadmapLabel: 'Why 5 − (−2) = 5 + 2',
      spoken: 'Now let us master subtraction with negatives! Example three: what is four minus nine? You start at floor four and go down nine floors — four floors bring you to zero, and five more floors drop you underground to negative five! Now here is the coolest trick in all of math: subtracting a negative number! Think of a negative number like a five-dollar debt, or a heavy sandbag pulling a hot-air balloon down. If someone TAKES AWAY a negative three sandbag from floor five, your balloon rises UP by three floors! So five minus negative three turns into five PLUS three, which equals eight. And negative four minus negative six turns into negative four PLUS six, which lands at positive two!',
      breaths: [
        ['underground to negative five!', 1100],
        ['which equals eight.', 1050],
      ],
      notes: [
        {
          phrase: 'Example three: what is four minus nine',
          kind: 'working',
          label: 'Example 3 · Dropping below zero',
          steps: [
            { phrase: 'Example three: what is four minus nine', math: '4 - 9', tag: 'go down 9 from +4' },
            { phrase: 'four floors bring you to zero', math: '4 - 4 - 5 = 0 - 5', indent: true, tag: '4 to lobby, 5 below' },
            { phrase: 'underground to negative five', math: '= -5', indent: true, highlight: true, tag: 'answer: −5' },
          ],
        },
        {
          phrase: 'five minus negative three turns into',
          kind: 'working',
          label: 'Example 4 · Taking away a negative (two minus signs)',
          steps: [
            { phrase: 'five minus negative three turns into', math: '5 - (-3) = 5 + 3', tag: 'minus a negative → +' },
            { phrase: 'which equals eight', math: '= 8', indent: true, highlight: true, tag: 'balloon rises!' },
            { phrase: 'negative four minus negative six', math: '-4 - (-6) = -4 + 6 = 2', highlight: true, tag: 'rewrite −(−) as +' },
          ],
        },
        {
          phrase: 'lands at positive two',
          afterClip: true,
          youTry: {
            label: 'You Try · Subtraction & double negatives',
            prompt: 'Evaluate:  (a) 3 − 11    (b) 6 − (−4)    (c) −7 − (−2)',
            tip: 'Whenever you see −(−), rewrite those two touching minus signs as a single + first!',
            answer: '(a) −8,  (b) 6 + 4 = 10,  and  (c) −7 + 2 = −5.',
            answerMath: '\\text{(a) }-8,\\qquad \\text{(b) }6 + 4 = 10,\\qquad \\text{(c) }-7 + 2 = -5',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Multi-step chains & real-world temperature drops',
      roadmapLabel: 'Multi-step chains & word stories',
      spoken: 'Let us put adding and subtracting together in real stories and longer chains! Example five: the morning temperature is negative six degrees Celsius. By noon it warms up by eleven degrees, and at midnight it drops by eight degrees. Write the chain from left to right: negative six plus eleven equals positive five, then five minus eight drops to negative three degrees! Example six: simplify negative eight minus negative five minus four. First clean up the double negative: negative eight plus five is negative three. Then subtract four more to land at negative seven. Take one clean step at a time and you will never get lost!',
      breaths: [['negative three degrees!', 1100]],
      notes: [
        {
          phrase: 'morning temperature is negative six',
          kind: 'working',
          label: 'Example 5 · Temperature story',
          steps: [
            { phrase: 'morning temperature is negative six', math: '-6 + 11 - 8', tag: 'start −6, up 11, down 8' },
            { phrase: 'negative six plus eleven equals positive five', math: '= 5 - 8', indent: true, tag: 'noon temp: +5°C' },
            { phrase: 'negative three degrees', math: '= -3^\\circ\\text{C}', indent: true, highlight: true, tag: 'midnight temp' },
          ],
        },
        {
          phrase: 'Example six: simplify negative eight',
          kind: 'working',
          label: 'Example 6 · Clean up −(−) first',
          steps: [
            { phrase: 'Example six: simplify negative eight', math: '-8 - (-5) - 4', tag: 'spot the −(−5)' },
            { phrase: 'First clean up the double negative', math: '= -8 + 5 - 4', indent: true, tag: 'turn −(−5) into +5' },
            { phrase: 'negative eight plus five is negative three', math: '= -3 - 4', indent: true, tag: 'work left to right' },
            { phrase: 'land at negative seven', math: '= -7', indent: true, highlight: true, tag: 'final answer' },
          ],
        },
        {
          phrase: 'never get lost',
          afterClip: true,
          youTry: {
            label: 'You Try · 3-step integer chain',
            prompt: 'A diver is at −12 m, swims UP 7 m, then dives DOWN 4 m. Write the expression and find her final depth.',
            tip: 'Start at −12, add 7 (up), then subtract 4 (down).',
            answer: '−12 + 7 = −5, and −5 − 4 = −9 m.',
            answerMath: '-12 + 7 - 4 = -5 - 4 = -9\\text{ m}',
          },
        },
      ],
    },
    {
      type: 'practice',
      heading: 'Quick Check · Adding & Subtracting Negatives',
      roadmapLabel: 'Practice · −7 − (−12) − 8',
      prompt: 'Evaluate step by step (clean up the double negative first):',
      practice: {
        skill: 'pa1.add-sub',
        given: '-7 - (-12) - 8',
        label: 'Your answer',
        placeholder: 'e.g. -3',
        grader: {
          type: 'numeric',
          expected: -3,
          tolerance: 0.01,
          correctMsg: 'Awesome! −7 + 12 = 5, and 5 − 8 = −3.',
        },
        hints: [
          'First rewrite −(−12) as +12: you get −7 + 12 − 8.',
          '−7 + 12 = +5, then 5 − 8 = −3.',
        ],
        solution: 'Turn −(−12) into +12, then add/subtract from left to right.',
        solutionMath: '-7 - (-12) - 8 = -7 + 12 - 8 = 5 - 8 = -3',
      },
    },
  ],
});
