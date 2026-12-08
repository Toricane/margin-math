'use strict';

// Pre-Algebra Foundations · Unit 3 · Lecture 3 — Equations with Fractions, Both Sides & Proportions
MM.defineLesson({
  id: 'pa3-proportions-x',
  courseId: 'prealg',
  unit: 'pa3',
  chapter: 3,
  lectureNum: 3,
  section: '3.3',
  chapterLabel: 'Unit 3 · Variables & Solving Equations',
  title: 'Variables on Both Sides, Fractions & Proportions',
  shortTitle: 'Multi-Step Equations & Proportions',
  tagline: 'Gather x boxes onto one pan, zap fractions with the LCD, and master x-on-top vs. x-on-bottom proportions for Grade 10 trig!',
  unlocksPrereqs: ['prereq.eq-solving'],
  blocks: [
    {
      type: 'beat',
      heading: 'Variables on both sides of the balance scale',
      roadmapLabel: 'Gathering x to one side',
      spoken: 'What if mystery x boxes appear on BOTH pans of the balance scale? Look at Example one: five x plus two equals two x plus fourteen! Just take the smaller group of x boxes off BOTH pans! Subtract two x from the left and subtract two x from the right. Five x minus two x leaves three x on the left, and the right pan has only fourteen left: three x plus two equals fourteen! Now it is a regular two-step equation! Subtract two from both sides to get three x equals twelve, then divide by three to get x equals four! Check it: left side is five times four plus two equals twenty-two; right side is two times four plus fourteen equals twenty-two!',
      visuals: [
        {
          id: 'pa3-scale-both',
          type: 'balance-scale',
          layout: 'pair',
          title: '5x + 2 = 2x + 14 · Take 2x off both pans!',
          stages: [
            { leftX: 5, leftOnes: 2, rightX: 2, rightOnes: 14, caption: '5x + 2 = 2x + 14', action: 'x boxes on both sides' },
            { leftX: 3, leftOnes: 2, rightX: 0, rightOnes: 14, caption: '3x + 2 = 14', action: '−2x from BOTH pans' },
            { leftX: 3, leftOnes: 0, rightX: 0, rightOnes: 12, caption: '3x = 12', action: '−2 from BOTH pans' },
            { leftX: 1, leftOnes: 0, rightX: 0, rightOnes: 4, caption: 'x = 4', action: '÷ 3 → x = 4!', solved: true },
          ],
          cues: [
            ['five x plus two equals two x plus fourteen', 1],
            ['Subtract two x from the left', 2],
            ['Subtract two from both sides', 3],
            ['divide by three to get x equals four', 4],
          ],
        },
      ],
      breaths: [['three x plus two equals fourteen!', 1100]],
      notes: [
        {
          phrase: 'five x plus two equals two x plus fourteen',
          attachTo: 'pa3-scale-both',
          kind: 'working',
          label: 'Example 1 · Collect x on one side first',
          steps: [
            { phrase: 'five x plus two equals two x plus fourteen', math: '5x + 2 = 2x + 14', tag: 'x on both sides' },
            { phrase: 'Subtract two x from the left', math: '3x + 2 = 14', indent: true, tag: '− 2x both sides' },
            { phrase: 'Subtract two from both sides', math: '3x = 12', indent: true, tag: '− 2 both sides' },
            { phrase: 'divide by three to get x equals four', math: 'x = 4', indent: true, highlight: true, tag: '÷ 3 both sides' },
          ],
        },
        {
          phrase: 'equals twenty-two',
          afterClip: true,
          youTry: {
            label: 'You Try · Variables on both sides',
            prompt: 'Solve for x:  6x − 5 = 2x + 11',
            tip: 'Subtract 2x from both sides first to get 4x − 5 = 11, then solve!',
            answer: '4x − 5 = 11 → 4x = 16 → x = 4.',
            answerMath: '4x - 5 = 11 \\implies 4x = 16 \\implies x = 4',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Zapping fractions cleanly with the LCD',
      roadmapLabel: 'Clearing fraction denominators',
      spoken: 'Do fractions inside an equation look intimidating? Here is a trick that makes them vanish in ONE second! Look at Example two: x over two plus x over three equals ten. Find the lowest common denominator of two and three, which is six. Now multiply EVERY SINGLE TERM on both sides by six — including the ten on the right! Six times x over two simplifies to three x. Six times x over three simplifies to two x. And six times ten equals sixty! Suddenly you have three x plus two x equals sixty, which is five x equals sixty, so x equals twelve! Check: twelve over two is six, plus twelve over three is four, and six plus four equals ten!',
      breaths: [['which is six.', 1050]],
      notes: [
        {
          phrase: 'x over two plus x over three equals ten',
          kind: 'working',
          label: 'Example 2 · Multiply every term by the LCD (6)',
          steps: [
            { phrase: 'x over two plus x over three equals ten', math: '\\frac{x}{2} + \\frac{x}{3} = 10', tag: 'LCD of 2 & 3 is 6' },
            { phrase: 'multiply EVERY SINGLE TERM on both sides by six', math: '6\\left(\\frac{x}{2}\\right) + 6\\left(\\frac{x}{3}\\right) = 6(10)', indent: true, tag: '× 6 every term!' },
            { phrase: 'three x plus two x equals sixty', math: '3x + 2x = 60 \\implies 5x = 60', indent: true, tag: 'fractions vanished!' },
            { phrase: 'x equals twelve', math: 'x = 12', indent: true, highlight: true, tag: '÷ 5 both sides' },
          ],
        },
        {
          phrase: 'six plus four equals ten',
          afterClip: true,
          youTry: {
            label: 'You Try · Zap the fractions!',
            prompt: 'Solve for x by multiplying every term by the LCD:  x/3 + 2 = x/2',
            tip: 'Multiply ALL three terms by 6: 2x + 12 = 3x.',
            answer: '2x + 12 = 3x → subtract 2x from both sides → x = 12.',
            answerMath: '2x + 12 = 3x \\implies x = 12',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Proportions: x on top vs. x on bottom (your Trig superpower!)',
      roadmapLabel: 'Proportions (x on top vs. bottom)',
      spoken: 'This last skill will make Grade 10 Trigonometry feel like a breeze! A proportion sets two ratios equal. Watch the two possible spots for x. In Example three, x is on TOP: three fifths equals x over twenty. Just multiply both sides by twenty: twenty times three fifths equals twelve! Now watch Example four, where x is on the BOTTOM: zero point four equals eight over x. Never multiply eight by zero point four! Multiply both sides by x to get zero point four x equals eight, then divide by zero point four — which simply SWAPS x and zero point four! Eight divided by zero point four equals twenty. Remember: x on top → multiply; x on bottom → swap and divide!',
      breaths: [['equals twelve!', 1100]],
      notes: [
        {
          phrase: 'Example three, x is on TOP',
          kind: 'working',
          label: 'Example 3 · x in the numerator → multiply',
          steps: [
            { phrase: 'three fifths equals x over twenty', math: '\\frac{3}{5} = \\frac{x}{20}', tag: 'x on top' },
            { phrase: 'multiply both sides by twenty', math: 'x = 20 \\times \\frac{3}{5} = 12', indent: true, highlight: true, tag: '× 20 both sides' },
          ],
        },
        {
          phrase: 'Example four, where x is on the BOTTOM',
          kind: 'working',
          label: 'Example 4 · x in the denominator → swap & divide',
          steps: [
            { phrase: 'zero point four equals eight over x', math: '0.4 = \\frac{8}{x}', tag: 'x on bottom' },
            { phrase: 'Multiply both sides by x', math: '0.4x = 8', indent: true, tag: 'clear denominator' },
            { phrase: 'Eight divided by zero point four equals twenty', math: 'x = \\frac{8}{0.4} = 20', indent: true, highlight: true, tag: 'swap & divide!' },
          ],
        },
        {
          phrase: 'swap and divide',
          afterClip: true,
          youTry: {
            label: 'You Try · Both proportion cases',
            prompt: 'Solve both proportions:  (a) 0.8 = x / 25    and    (b) 0.8 = 20 / x',
            tip: 'Check where x lives: on top means multiply; on bottom means swap and divide!',
            answer: '(a) x = 25 × 0.8 = 20,  and  (b) x = 20 ÷ 0.8 = 25.',
            answerMath: '\\text{(a) }x = 25(0.8) = 20,\\qquad \\text{(b) }x = \\frac{20}{0.8} = 25',
          },
        },
      ],
    },
    {
      type: 'practice',
      heading: 'Quick Check · Solve a Proportion with x on Bottom',
      roadmapLabel: 'Practice · Solve 0.5 = 14 / x',
      prompt: 'Solve for x carefully (watch where x is located!):',
      practice: {
        skill: 'pa3.proportions',
        given: '0.5 = \\frac{14}{x}',
        label: 'x =',
        placeholder: 'e.g. 28',
        grader: {
          type: 'numeric',
          expected: 28,
          tolerance: 0.01,
          correctMsg: 'Spot on! Since x is on the bottom, swap & divide: x = 14 ÷ 0.5 = 28.',
        },
        hints: [
          'x is in the denominator, so do NOT multiply 14 × 0.5!',
          'Multiply both sides by x to get 0.5x = 14, then divide 14 by 0.5.',
        ],
        solution: 'Swap x and 0.5, then divide 14 by 0.5.',
        solutionMath: '0.5x = 14 \\implies x = \\frac{14}{0.5} = 28',
      },
    },
  ],
});
