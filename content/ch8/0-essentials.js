'use strict';

// Chapter 8 · Lecture 0 (Optional Essentials) — Arithmetic Sequences & Finance Prerequisites
MM.defineLesson({
  id: 'ch8-essentials',
  unit: 'ch8',
  chapter: 8,
  lectureNum: 0,
  section: '0',
  optional: true,
  chapterLabel: 'Chapter 8 · Optional Essentials',
  title: 'Sequences & Finance Essentials',
  shortTitle: 'Ch. 8 Essentials',
  tagline: 'Quick warm-up on percentages & overtime multipliers, distributing (n - 1)d, and solving linear equations for n.',
  blocks: [
    {
      type: 'beat',
      prereqId: 'prereq.percent-ratios',
      prereqLabel: 'Decimals, percentages & overtime multipliers',
      heading: 'Percentages, decimals & overtime multipliers',
      roadmapLabel: 'Percentages & overtime rates',
      spoken: 'Welcome to your optional Chapter 8 warm-up! Our finance lessons use percentage deductions and overtime multipliers on every single pay stub. First, to convert any percent into a decimal, divide by one hundred — move the decimal point two places left. So five point nine five percent becomes zero point zero five nine five, NOT zero point five nine five! To find a five point nine five percent deduction on one thousand dollars, multiply one thousand by zero point zero five nine five to get fifty-nine dollars and fifty cents. Second, overtime multipliers: time-and-a-half means multiplying your regular wage by one point five, and double time means multiplying by two. At twenty dollars an hour, time-and-a-half pays thirty dollars an hour.',
      breaths: [['fifty-nine dollars and fifty cents.', 1100]],
      notes: [
        {
          phrase: 'move the decimal point two places left',
          kind: 'working',
          label: 'Percent → decimal (÷ 100)',
          steps: [
            { phrase: 'five point nine five percent becomes', math: '5.95\\% = \\frac{5.95}{100} = 0.0595', tag: '÷ 100 (2 places left)' },
            { phrase: 'multiply one thousand by zero point zero five nine five', math: '0.0595 \\times \\$1000 = \\$59.50', highlight: true, tag: '5.95% deduction' },
          ],
        },
        {
          phrase: 'time-and-a-half means multiplying',
          kind: 'working',
          label: 'Overtime multipliers',
          steps: [
            { phrase: 'time-and-a-half means multiplying', math: '\\text{Time-and-a-half: } 1.5 \\times \\$20 = \\$30\\text{/h}', tag: '× 1.5' },
            { phrase: 'double time means multiplying by two', math: '\\text{Double time: } 2 \\times \\$20 = \\$40\\text{/h}', highlight: true, tag: '× 2' },
          ],
        },
        {
          phrase: 'thirty dollars an hour',
          kind: 'youTry',
          afterClip: true,
          label: 'Quick check · Percent & overtime',
          prompt: '(a) Calculate 1.66% of $1,500.   (b) Find the time-and-a-half wage for a $24/h regular rate.',
          tip: 'Convert 1.66% to 0.0166 by dividing by 100; multiply $24 by 1.5 for time-and-a-half.',
          answer: '0.0166 × 1500 = $24.90, and 24 × 1.5 = $36/h.',
          answerMath: '\\text{(a) }0.0166 \\times \\$1500 = \\$24.90,\\qquad \\text{(b) }1.5 \\times \\$24 = \\$36\\text{/h}',
        },
      ],
    },
    {
      type: 'beat',
      prereqId: 'prereq.distributive',
      prereqLabel: 'Distributing & combining like terms',
      heading: 'Distributing (n - 1)d into a clean general term',
      roadmapLabel: 'Distributing (n - 1)d',
      spoken: 'Second essential: expanding and simplifying the arithmetic sequence formula. In Lesson 1 you will build formulas that look like t sub n equals five plus n minus one times three. Even though the three sits behind the brackets, it still distributes into both terms inside! Three times n gives three n, and three times negative one gives negative three. Now combine the constants five and negative three to get the super clean simplified formula: t sub n equals three n plus two. Watch the sign if the common difference is negative, like negative four: distributing negative four into n minus one gives negative four n PLUS four!',
      breaths: [['three n plus two.', 1100]],
      notes: [
        {
          phrase: 't sub n equals five plus n minus one times three',
          kind: 'working',
          label: 'Positive difference d = +3',
          steps: [
            { phrase: 't sub n equals five plus n minus one times three', math: 't_n = 5 + (n - 1)(3)', tag: 'general term' },
            { phrase: 'Three times n gives three n', math: 't_n = 5 + 3n - 3', indent: true, tag: 'distribute 3' },
            { phrase: 'combine the constants five and negative three', math: 't_n = 3n + 2', indent: true, highlight: true, tag: 'combine constants' },
          ],
        },
        {
          phrase: 'common difference is negative',
          kind: 'working',
          label: 'Negative difference d = -4',
          steps: [
            { phrase: 'common difference is negative', math: 't_n = 20 + (n - 1)(-4)', tag: 'negative d' },
            { phrase: 'negative four n PLUS four', math: 't_n = 20 - 4n + 4 = -4n + 24', indent: true, highlight: true, tag: '(−1)(−4) = +4' },
          ],
        },
        {
          phrase: 'negative four n PLUS four',
          kind: 'youTry',
          afterClip: true,
          label: 'Quick check · Simplify general term',
          prompt: 'Expand and simplify:  tₙ = 12 + (n - 1)(-2)',
          tip: 'Multiply -2 into BOTH n and -1, watching (-1)(-2) = +2.',
          answer: '12 - 2n + 2 simplifies to -2n + 14.',
          answerMath: 't_n = 12 - 2n + 2 = -2n + 14',
        },
      ],
    },
    {
      type: 'beat',
      prereqId: 'prereq.eq-solving',
      prereqLabel: 'Solving linear equations for n',
      heading: 'Solving linear equations for the term number n',
      roadmapLabel: 'Solving for term number n',
      spoken: 'Third essential: solving backward to find which term number n produces a given value. Suppose a sequence follows t sub n equals five plus n minus one times three, and we want to know which term equals fifty-nine. Put fifty-nine on the left and undo step by step! First subtract five from both sides to get fifty-four equals n minus one times three. Second, divide both sides by three to get eighteen equals n minus one. Finally, add one to both sides to get n equals nineteen. That tells us fifty-nine is the nineteenth term — and notice that n must always be a positive whole number!',
      breaths: [['eighteen equals n minus one.', 1000]],
      notes: [
        {
          phrase: 'Put fifty-nine on the left',
          kind: 'working',
          label: 'Three clean inverse steps for n',
          steps: [
            { phrase: 'Put fifty-nine on the left', math: '59 = 5 + (n - 1)(3)', tag: 'set tₙ = 59' },
            { phrase: 'First subtract five from both sides', math: '54 = (n - 1)(3)', indent: true, tag: '− 5 both sides' },
            { phrase: 'Second, divide both sides by three', math: '18 = n - 1', indent: true, tag: '÷ 3 both sides' },
            { phrase: 'Finally, add one to both sides', math: 'n = 19', indent: true, highlight: true, tag: '+ 1 → 19th term' },
          ],
        },
        {
          phrase: 'positive whole number',
          kind: 'callout',
          eyebrow: 'Sanity check',
          body: 'Term number <strong>n</strong> counts position (1st, 2nd, 3rd…), so <strong>n must always be a positive integer</strong>.',
        },
        {
          phrase: 'positive whole number',
          kind: 'youTry',
          afterClip: true,
          label: 'Quick check · Solve for n',
          prompt: 'Solve for n:  43 = 7 + (n - 1)(4)',
          tip: 'Subtract 7 first, divide by 4 second, then add 1.',
          answer: '43 - 7 = 36, 36 ÷ 4 = 9, and 9 + 1 = 10.',
          answerMath: '36 = 4(n - 1) \\implies 9 = n - 1 \\implies n = 10',
        },
      ],
    },
  ],
});
