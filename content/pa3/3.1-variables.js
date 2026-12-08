'use strict';

// Pre-Algebra Foundations · Unit 3 · Lecture 1 — Mystery Numbers, Like Terms & Distributing
MM.defineLesson({
  id: 'pa3-variables',
  courseId: 'prealg',
  unit: 'pa3',
  chapter: 3,
  lectureNum: 1,
  section: '3.1',
  chapterLabel: 'Unit 3 · Variables & Solving Equations',
  title: 'Variables, Like Terms & Distributing',
  shortTitle: 'Variables & Distributive Property',
  tagline: 'Picture x as a mystery box, combine matching terms cleanly, and use the area box to expand brackets — even with minus signs.',
  unlocksPrereqs: ['prereq.distributive'],
  blocks: [
    {
      type: 'beat',
      heading: 'What is a variable? Combining like terms',
      roadmapLabel: 'Mystery boxes & like terms',
      spoken: 'Welcome to Unit 3 — real algebra! First, do not let the letter x intimidate you. A variable like x is just a mystery box holding an unknown number! So three x means three identical mystery boxes, and two x means two more of the exact same box. Putting them together gives five x! What about three x plus four? Four is just four loose unit coins, NOT mystery boxes — so three x plus four CANNOT combine into seven x! Only LIKE TERMS with the exact same letter and exponent can combine. Watch Example one: five x plus three minus two x plus six. Group the x boxes together: five x minus two x equals three x. Group the plain numbers together: plus three plus six equals plus nine. Clean answer: three x plus nine!',
      breaths: [['CANNOT combine into seven x!', 1100]],
      notes: [
        {
          phrase: 'three x plus four CANNOT combine',
          kind: 'callout',
          eyebrow: 'Like Terms Rule',
          body: 'Combine <strong>x boxes with x boxes</strong> and <strong>plain numbers with plain numbers</strong>. Never glue <code>3x + 4</code> into <code>7x</code>!',
        },
        {
          phrase: 'Watch Example one: five x plus three',
          kind: 'working',
          label: 'Example 1 · Grouping like terms',
          steps: [
            { phrase: 'Watch Example one: five x plus three', math: '5x + 3 - 2x + 6', tag: 'spot matching terms' },
            { phrase: 'Group the x boxes together', math: '= (5x - 2x) + (3 + 6)', indent: true, tag: 'x with x, numbers with numbers' },
            { phrase: 'three x plus nine', math: '= 3x + 9', indent: true, highlight: true, tag: 'simplified!' },
          ],
        },
        {
          phrase: 'three x plus nine',
          afterClip: true,
          youTry: {
            label: 'You Try · Combine like terms',
            prompt: 'Simplify both expressions:  (a) 7x + 2 + 3x − 5    and    (b) 4a − 6 + 2a + 11',
            tip: 'Combine the variable terms together, then combine the constant numbers together.',
            answer: '(a) 10x − 3  and  (b) 6a + 5.',
            answerMath: '\\text{(a) }10x - 3,\\qquad \\text{(b) }6a + 5',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'The distributive property with an area model',
      roadmapLabel: 'Area model & distributing brackets',
      spoken: 'Now what does four times bracket x plus three close bracket mean? It means four identical bags, and EVERY bag holds one x box plus three coins! Look at the area rectangle on the board: height four along the left side, split across the top into x and plus three. Four times x fills the first room with four x, and four times three fills the second room with plus twelve! Putting both rooms together gives four x plus twelve. Notice that four multiplied BOTH terms inside the brackets — never forget the second term! Example two: five times two x minus three multiplies five by two x to get ten x, and five by negative three to get negative fifteen: ten x minus fifteen!',
      visuals: [
        {
          id: 'pa3-area-dist',
          type: 'area-model',
          layout: 'pair',
          title: 'Area box · 4(x + 3) = 4x + 12',
          top: ['x', '+3'],
          left: ['4'],
          cells: [['4x', '+12']],
          result: '4x + 12',
          cues: [
            ['area rectangle on the board', 1],
            ['Four times x fills the first room', 2],
            ['four times three fills the second room', 3],
            ['gives four x plus twelve', 4],
          ],
        },
      ],
      breaths: [['never forget the second term!', 1100]],
      notes: [
        {
          phrase: 'five times two x minus three',
          attachTo: 'pa3-area-dist',
          kind: 'working',
          label: 'Example 2 · Distribute into BOTH terms',
          steps: [
            { phrase: 'five times two x minus three', math: '5(2x - 3)', tag: 'multiply 5 into both' },
            { phrase: 'five by two x to get ten x', math: '= 5(2x) + 5(-3)', indent: true, tag: '5·2x and 5·(−3)' },
            { phrase: 'ten x minus fifteen', math: '= 10x - 15', indent: true, highlight: true, tag: 'expanded!' },
          ],
        },
        {
          phrase: 'ten x minus fifteen',
          afterClip: true,
          youTry: {
            label: 'You Try · Expand brackets',
            prompt: 'Expand using the distributive property:  (a) 6(x + 5)    and    (b) 3(4x − 7)',
            tip: 'Multiply the outside number by EVERY term inside the brackets.',
            answer: '(a) 6x + 30  and  (b) 12x − 21.',
            answerMath: '\\text{(a) }6x + 30,\\qquad \\text{(b) }12x - 21',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Distributing a negative sign & simplifying expressions',
      roadmapLabel: 'Distributing negatives & simplifying',
      spoken: 'Here is the move that makes Grade 10 algebra feel super easy: distributing a NEGATIVE number! Watch Example three: negative three times bracket x minus four close bracket. Multiply negative three by x to get negative three x. Then multiply negative three by NEGATIVE four — remember Unit 1: two negatives multiply to a POSITIVE, giving plus twelve! So negative three times x minus four equals negative three x plus twelve! Now try a full two-bracket expression in Example four: two times x plus five, minus three times x minus two. Expand the first bracket to get two x plus ten. Expand the second bracket carefully to get negative three x PLUS six. Combine like terms: two x minus three x is negative x, and ten plus six is sixteen — final answer negative x plus sixteen!',
      breaths: [
        ['negative three x plus twelve!', 1150],
      ],
      notes: [
        {
          phrase: 'Example three: negative three times',
          kind: 'working',
          label: 'Example 3 · Distributing a negative number',
          steps: [
            { phrase: 'Example three: negative three times', math: '-3(x - 4)', tag: 'multiply −3 into both' },
            { phrase: 'negative three by x to get negative three x', math: '= (-3)(x) + (-3)(-4)', indent: true, tag: '(−3)(−4) = +12!' },
            { phrase: 'negative three x plus twelve', math: '= -3x + 12', indent: true, highlight: true, tag: 'both signs flipped' },
          ],
        },
        {
          phrase: 'Example four: two times x plus five',
          kind: 'working',
          label: 'Example 4 · Expand both brackets, then combine like terms',
          steps: [
            { phrase: 'Example four: two times x plus five', math: '2(x + 5) - 3(x - 2)', tag: 'expand each bracket' },
            { phrase: 'Expand the first bracket', math: '= 2x + 10 - 3x + 6', indent: true, tag: '(−3)(−2) = +6' },
            { phrase: 'final answer negative x plus sixteen', math: '= -x + 16', indent: true, highlight: true, tag: 'combine x & constants' },
          ],
        },
        {
          phrase: 'negative x plus sixteen',
          afterClip: true,
          youTry: {
            label: 'You Try · Expand & simplify',
            prompt: 'Expand and simplify completely:  3(x + 4) − 2(x − 5)',
            tip: 'Watch (−2)(−5) = +10 when expanding the second bracket!',
            answer: '3x + 12 − 2x + 10 = x + 22.',
            answerMath: '3x + 12 - 2x + 10 = x + 22',
          },
        },
      ],
    },
    {
      type: 'practice',
      heading: 'Quick Check · Evaluate After Simplifying',
      roadmapLabel: 'Practice · Value of 2(x + 6) − (x − 4) at x = 3',
      prompt: 'Expand & simplify 2(x + 6) − (x − 4), then find its value when x = 3:',
      practice: {
        skill: 'pa3.distributive',
        given: '2(x + 6) - (x - 4) \\quad \\text{when } x = 3',
        label: 'Value at x = 3',
        placeholder: 'e.g. 19',
        grader: {
          type: 'numeric',
          expected: 19,
          tolerance: 0.01,
          correctMsg: 'Awesome! 2x + 12 − x + 4 = x + 16, and at x = 3 that equals 19.',
        },
        hints: [
          'Distribute the minus sign: −(x − 4) = −x + 4.',
          'Combine like terms: 2x + 12 − x + 4 = x + 16. Plug in x = 3!',
        ],
        solution: 'Simplify to x + 16, then substitute x = 3.',
        solutionMath: '2x + 12 - x + 4 = x + 16 \\xrightarrow{x=3} 3 + 16 = 19',
      },
    },
  ],
});
