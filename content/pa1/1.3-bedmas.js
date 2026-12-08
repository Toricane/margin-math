'use strict';

// Pre-Algebra Foundations · Unit 1 · Lecture 3 — Order of Operations (BEDMAS) with Negatives
MM.defineLesson({
  id: 'pa1-bedmas',
  courseId: 'prealg',
  unit: 'pa1',
  chapter: 1,
  lectureNum: 3,
  section: '1.3',
  chapterLabel: 'Unit 1 · Negative Numbers & BEDMAS',
  title: 'Order of Operations (BEDMAS)',
  shortTitle: 'BEDMAS with Negatives',
  tagline: 'Follow BEDMAS step by step, conquer the (−3)² vs. −3² bracket trap, and simplify multi-step expressions cleanly.',
  unlocksPrereqs: ['prereq.integers-bedmas'],
  blocks: [
    {
      type: 'beat',
      heading: 'Why order matters & the BEDMAS roadmap',
      roadmapLabel: 'BEDMAS order & left-to-right rule',
      spoken: 'If I write three plus two times five, should you add three plus two first to get twenty-five, or multiply two times five first to get thirteen? Math only works if everyone follows the exact same order, called BEDMAS! B is for Brackets first. E is for Exponents second. D and M are Division and Multiplication — they are TIED, so do whichever comes first going left to right! A and S are Addition and Subtraction — also TIED left to right! Watch Example one: twenty minus twelve divided by four times two. Do NOT subtract twenty minus twelve! Divide twelve by four first to get three, then multiply three times two to get six, and ONLY at the very end subtract twenty minus six to get fourteen!',
      breaths: [
        ['whichever comes first going left to right!', 1100],
      ],
      notes: [
        {
          phrase: 'B is for Brackets first',
          kind: 'callout',
          eyebrow: 'BEDMAS Order',
          body: '<strong>B</strong>rackets → <strong>E</strong>xponents → <strong>D/M</strong> (left to right) → <strong>A/S</strong> (left to right).',
        },
        {
          phrase: 'Example one: twenty minus twelve',
          kind: 'working',
          label: 'Example 1 · Division & Multiplication are tied left-to-right',
          steps: [
            { phrase: 'Example one: twenty minus twelve', math: '20 - 12 \\div 4 \\times 2', tag: 'divide before multiply (L→R)' },
            { phrase: 'Divide twelve by four first', math: '= 20 - 3 \\times 2', indent: true, tag: '12 ÷ 4 = 3' },
            { phrase: 'multiply three times two', math: '= 20 - 6', indent: true, tag: '3 × 2 = 6' },
            { phrase: 'subtract twenty minus six to get fourteen', math: '= 14', indent: true, highlight: true, tag: 'subtract last!' },
          ],
        },
        {
          phrase: 'get fourteen',
          afterClip: true,
          youTry: {
            label: 'You Try · BEDMAS left-to-right',
            prompt: 'Evaluate carefully:  (a) 4 + 3 × 6    and    (b) 18 ÷ 3 × 2 − 5',
            tip: 'In (b), division comes before multiplication from left to right: do 18 ÷ 3 first!',
            answer: '(a) 4 + 18 = 22,  and  (b) 6 × 2 − 5 = 12 − 5 = 7.',
            answerMath: '\\text{(a) }4 + 18 = 22,\\qquad \\text{(b) }6 \\times 2 - 5 = 7',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'The famous bracket trap: (−3)² vs. −3²',
      roadmapLabel: 'Brackets & negative exponents trap',
      spoken: 'Now let us master the single trickiest BEDMAS trap in algebra: exponents next to a minus sign! Look at negative three inside brackets, all squared. Because the brackets wrap BOTH the minus sign and the three, the exponent two copies the whole bracket: negative three times negative three, which is positive nine! Now take the brackets away and write negative three squared. By BEDMAS, Exponents happen BEFORE the minus sign! So the exponent two ONLY touches the three: three times three is nine, and then the minus sign in front makes it negative nine! What about negative two inside brackets, cubed? Three copies of negative two multiply to negative eight!',
      breaths: [['which is positive nine!', 1100]],
      notes: [
        {
          phrase: 'negative three inside brackets, all squared',
          kind: 'working',
          label: 'Example 2 · With brackets vs. without brackets',
          steps: [
            { phrase: 'negative three inside brackets, all squared', math: '(-3)^2 = (-3)(-3) = +9', tag: 'brackets wrap the −' },
            { phrase: 'take the brackets away', math: '-3^2 = -(3 \\cdot 3) = -9', highlight: true, tag: 'square 3 first, then −' },
            { phrase: 'negative two inside brackets, cubed', math: '(-2)^3 = (-2)(-2)(-2) = -8', tag: 'odd power stays −' },
          ],
        },
        {
          phrase: 'multiply to negative eight',
          afterClip: true,
          youTry: {
            label: 'You Try · Bracket power check',
            prompt: 'Evaluate all three:  (a) (−5)²    (b) −5²    (c) (−3)³',
            tip: 'Ask: is the minus sign inside the brackets or outside waiting in front?',
            answer: '(a) +25,  (b) −25,  and  (c) (−3)(−3)(−3) = −27.',
            answerMath: '\\text{(a) }25,\\qquad \\text{(b) }-25,\\qquad \\text{(c) }-27',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Putting it all together: full BEDMAS with negatives',
      roadmapLabel: 'Full BEDMAS expressions',
      spoken: 'Let us walk through two full BEDMAS workouts, one crisp line at a time! Example three: five minus three times bracket two minus six close bracket. Start inside the brackets: two minus six is negative four. Now we have five minus three times negative four. Remember: multiply before subtracting! Negative three times negative four is positive twelve! So five plus twelve equals seventeen. Example four uses a big fraction bar: top is negative four squared plus two, bottom is negative three minus four. A fraction bar acts like invisible brackets around the whole top and whole bottom! On top, negative four in brackets squared is sixteen, plus two is eighteen. On bottom, negative three minus four is negative seven — wait, let us check negative two minus four, which is negative six! Eighteen divided by negative six equals negative three!',
      breaths: [
        ['five plus twelve equals seventeen.', 1150],
      ],
      notes: [
        {
          phrase: 'Example three: five minus three',
          kind: 'working',
          label: 'Example 3 · Brackets + negative multiplication',
          steps: [
            { phrase: 'Example three: five minus three', math: '5 - 3(2 - 6)', tag: 'B: inside brackets first' },
            { phrase: 'two minus six is negative four', math: '= 5 - 3(-4)', indent: true, tag: '2 − 6 = −4' },
            { phrase: 'Negative three times negative four is positive twelve', math: '= 5 + 12', indent: true, tag: '(−3)(−4) = +12' },
            { phrase: 'five plus twelve equals seventeen', math: '= 17', indent: true, highlight: true, tag: 'final answer' },
          ],
        },
        {
          phrase: 'Example four uses a big fraction bar',
          kind: 'working',
          label: 'Example 4 · Fraction bar = invisible brackets',
          steps: [
            { phrase: 'Example four uses a big fraction bar', math: '\\frac{(-4)^2 + 2}{-2 - 4}', tag: 'simplify top & bottom separately' },
            { phrase: 'negative four in brackets squared is sixteen', math: '= \\frac{16 + 2}{-6}', indent: true, tag: '(−4)² = 16; −2 − 4 = −6' },
            { phrase: 'Eighteen divided by negative six equals negative three', math: '= \\frac{18}{-6} = -3', indent: true, highlight: true, tag: 'divide last!' },
          ],
        },
        {
          phrase: 'equals negative three',
          afterClip: true,
          youTry: {
            label: 'You Try · Full BEDMAS workout',
            prompt: 'Evaluate step by step:  10 − 2(3 − 8)',
            tip: 'Compute inside brackets (3 − 8 = −5) first, then multiply (−2)(−5) = +10.',
            answer: '10 − 2(−5) = 10 + 10 = 20.',
            answerMath: '10 - 2(3 - 8) = 10 - 2(-5) = 10 + 10 = 20',
          },
        },
      ],
    },
    {
      type: 'practice',
      heading: 'Quick Check · BEDMAS & Negative Powers',
      roadmapLabel: 'Practice · (−2)³ + 4(5 − 8)',
      prompt: 'Evaluate step by step using BEDMAS (watch the signs!):',
      practice: {
        skill: 'pa1.bedmas',
        given: '(-2)^3 + 4(5 - 8)',
        label: 'Your answer',
        placeholder: 'e.g. -20',
        grader: {
          type: 'numeric',
          expected: -20,
          tolerance: 0.01,
          correctMsg: 'Super clean! (−2)³ = −8, 4(−3) = −12, and −8 + (−12) = −20.',
        },
        hints: [
          'Brackets first: 5 − 8 = −3. Exponents next: (−2)³ = (−2)(−2)(−2) = −8.',
          'Multiply 4(−3) = −12, then add −8 + (−12) = −20.',
        ],
        solution: 'Evaluate the bracket and exponent, multiply, then add.',
        solutionMath: '(-2)^3 + 4(5 - 8) = -8 + 4(-3) = -8 - 12 = -20',
      },
    },
  ],
});
