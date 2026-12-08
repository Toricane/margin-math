'use strict';

// Pre-Algebra Foundations · Unit 2 · Lecture 2 — Multiplying, Dividing & Reciprocals
MM.defineLesson({
  id: 'pa2-frac-ops',
  courseId: 'prealg',
  unit: 'pa2',
  chapter: 2,
  lectureNum: 2,
  section: '2.2',
  chapterLabel: 'Unit 2 · Fractions, Ratios & Percents',
  title: 'Multiplying, Dividing & Reciprocals',
  shortTitle: 'Multiplying, Dividing & Reciprocals',
  tagline: 'Multiply straight across, cancel before you multiply, flip reciprocals cleanly, and master Keep-Change-Flip division.',
  unlocksPrereqs: ['prereq.fractions'],
  blocks: [
    {
      type: 'beat',
      heading: 'Multiplying fractions & the cross-cancel shortcut',
      roadmapLabel: 'Multiplying & cross-canceling',
      spoken: 'Multiplying fractions is actually easier than adding them — you NEVER need a common denominator! Just multiply top times top and bottom times bottom. Look at Example one: two fifths times three sevenths. Top gives two times three equals six; bottom gives five times seven equals thirty-five. Now watch the pro shortcut in Example two: three fourths times eight ninths! Before multiplying big numbers, look diagonally: three and nine both divide by three, becoming one and three! And four and eight both divide by four, becoming one and two! Now multiply tiny numbers: one times two is two, over one times three is three — two thirds in one clean step!',
      breaths: [['equals thirty-five.', 1100]],
      notes: [
        {
          phrase: 'Example one: two fifths times three sevenths',
          kind: 'working',
          label: 'Example 1 · Straight across (top × top, bottom × bottom)',
          steps: [
            { phrase: 'Example one: two fifths times three sevenths', math: '\\frac{2}{5} \\times \\frac{3}{7} = \\frac{2 \\times 3}{5 \\times 7}', tag: 'no common denominator needed' },
            { phrase: 'equals thirty-five', math: '= \\frac{6}{35}', indent: true, highlight: true, tag: 'multiply across' },
          ],
        },
        {
          phrase: 'Example two: three fourths times eight ninths',
          kind: 'working',
          label: 'Example 2 · Cross-cancel first to keep numbers tiny!',
          steps: [
            { phrase: 'Example two: three fourths times eight ninths', math: '\\frac{3}{4} \\times \\frac{8}{9}', tag: 'check diagonals' },
            { phrase: 'three and nine both divide by three', math: '= \\frac{1}{1} \\times \\frac{2}{3}', indent: true, tag: '3/9 → 1/3, 8/4 → 2/1' },
            { phrase: 'two thirds in one clean step', math: '= \\frac{2}{3}', indent: true, highlight: true, tag: 'already simplified!' },
          ],
        },
        {
          phrase: 'one clean step',
          afterClip: true,
          youTry: {
            label: 'You Try · Multiply & simplify',
            prompt: 'Multiply and simplify:  (a) (2/3) × (5/7)    and    (b) (4/5) × (15/8)',
            tip: 'In (b), cross-cancel 4 with 8 (÷4) and 15 with 5 (÷5) before multiplying!',
            answer: '(a) 10/21  and  (b) (1/1) × (3/2) = 3/2.',
            answerMath: '\\text{(a) }\\frac{10}{21},\\qquad \\text{(b) }\\frac{4}{5}\\times\\frac{15}{8} = \\frac{3}{2}',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'What is a reciprocal & how to divide fractions',
      roadmapLabel: 'Reciprocals & Keep-Change-Flip',
      spoken: 'A reciprocal is simply a fraction flipped upside down — its special partner that multiplies with it to equal one! For example, the reciprocal of three fifths is five thirds, because three fifths times five thirds equals fifteen over fifteen, which equals one. And the reciprocal of a whole number like four is one fourth, because four is really four over one! Why do reciprocals matter? Because dividing by any number is the EXACT same thing as multiplying by its reciprocal! Think about it: dividing by two is the same as multiplying by one half! So to divide two thirds by four fifths in Example three, use Keep-Change-Flip: KEEP two thirds, CHANGE divide to multiply, and FLIP four fifths into five fourths. Cross-cancel two with four, and you get five sixths!',
      breaths: [
        ['four is really four over one!', 1100],
      ],
      notes: [
        {
          phrase: 'reciprocal of three fifths is five thirds',
          kind: 'working',
          label: 'Reciprocal = the flip partner that multiplies to 1',
          steps: [
            { phrase: 'reciprocal of three fifths is five thirds', math: '\\frac{3}{5} \\times \\frac{5}{3} = \\frac{15}{15} = 1', tag: 'flip top & bottom' },
            { phrase: 'reciprocal of a whole number like four', math: '4 = \\frac{4}{1} \\longrightarrow \\frac{1}{4}', highlight: true, tag: 'whole number → over 1' },
          ],
        },
        {
          phrase: 'divide two thirds by four fifths',
          kind: 'working',
          label: 'Example 3 · Keep – Change – Flip',
          steps: [
            { phrase: 'divide two thirds by four fifths', math: '\\frac{2}{3} \\div \\frac{4}{5}', tag: 'original division' },
            { phrase: 'KEEP two thirds', math: '= \\frac{2}{3} \\times \\frac{5}{4}', indent: true, tag: 'Keep · Change · Flip' },
            { phrase: 'get five sixths', math: '= \\frac{1}{3} \\times \\frac{5}{2} = \\frac{5}{6}', indent: true, highlight: true, tag: 'cancel 2 & 4 → 5/6' },
          ],
        },
        {
          phrase: 'get five sixths',
          afterClip: true,
          youTry: {
            label: 'You Try · Dividing fractions',
            prompt: 'Divide and simplify:  (a) (3/4) ÷ (9/8)    and    (b) (5/6) ÷ 5',
            tip: 'Flip the SECOND fraction only! Remember 5 is 5/1, so its reciprocal is 1/5.',
            answer: '(a) (3/4) × (8/9) = 2/3,  and  (b) (5/6) × (1/5) = 1/6.',
            answerMath: '\\text{(a) }\\frac{3}{4}\\times\\frac{8}{9} = \\frac{2}{3},\\qquad \\text{(b) }\\frac{5}{6}\\times\\frac{1}{5} = \\frac{1}{6}',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Adding/subtracting fractions & negative reciprocals',
      roadmapLabel: 'Adding fractions & negative reciprocals',
      spoken: 'Let us also review adding fractions and a special Grade 10 superpower called the negative reciprocal! First, to add or subtract fractions, the slices MUST be the same size — a common denominator. In Example four, add one third plus one fourth. The lowest common denominator of three and four is twelve! Turn one third into four twelfths and one fourth into three twelfths, then add the tops only: four plus three is seven twelfths! Second, in Pre-Calculus 10 you will meet perpendicular lines that use a negative reciprocal: flip the fraction AND switch its sign! So three halves becomes negative two thirds, and negative five becomes positive one fifth!',
      breaths: [['seven twelfths!', 1100]],
      notes: [
        {
          phrase: 'Example four, add one third plus one fourth',
          kind: 'working',
          label: 'Example 4 · Adding with a common denominator',
          steps: [
            { phrase: 'Example four, add one third plus one fourth', math: '\\frac{1}{3} + \\frac{1}{4}', tag: 'LCD of 3 & 4 is 12' },
            { phrase: 'Turn one third into four twelfths', math: '= \\frac{4}{12} + \\frac{3}{12}', indent: true, tag: 'match slice sizes' },
            { phrase: 'seven twelfths', math: '= \\frac{7}{12}', indent: true, highlight: true, tag: 'add numerators only' },
          ],
        },
        {
          phrase: 'flip the fraction AND switch its sign',
          kind: 'working',
          label: 'Pre-Calc preview · Negative reciprocals',
          steps: [
            { phrase: 'three halves becomes negative two thirds', math: '\\frac{3}{2} \\longrightarrow -\\frac{2}{3}', tag: 'flip + switch sign' },
            { phrase: 'negative five becomes positive one fifth', math: '-5 = -\\frac{5}{1} \\longrightarrow +\\frac{1}{5}', highlight: true, tag: '− flips to +' },
          ],
        },
        {
          phrase: 'positive one fifth',
          afterClip: true,
          youTry: {
            label: 'You Try · Common denominators & negative reciprocals',
            prompt: '(a) Compute 5/6 − 1/4    and    (b) Write the negative reciprocal of −3/7.',
            tip: 'For (a), LCD of 6 and 4 is 12. For (b), flip 3/7 to 7/3 AND change − to +.',
            answer: '(a) 10/12 − 3/12 = 7/12,  and  (b) +7/3.',
            answerMath: '\\text{(a) }\\frac{10}{12} - \\frac{3}{12} = \\frac{7}{12},\\qquad \\text{(b) }+\\frac{7}{3}',
          },
        },
      ],
    },
    {
      type: 'practice',
      heading: 'Quick Check · Divide Fractions',
      roadmapLabel: 'Practice · (4/5) ÷ (6/15)',
      prompt: 'Divide and write your answer as a simplified fraction or whole number:',
      practice: {
        skill: 'pa2.frac-ops',
        given: '\\frac{4}{5} \\div \\frac{6}{15}',
        label: 'Simplified result',
        placeholder: 'e.g. 2',
        grader: {
          type: 'fraction',
          numerator: 2,
          denominator: 1,
          correctMsg: 'Awesome! (4/5) × (15/6) = 60/30 = 2.',
        },
        hints: [
          'Keep 4/5, change ÷ to ×, flip 6/15 to 15/6.',
          'Cross-cancel 15 with 5 (→ 3) and 4 with 6 (→ 2/3): (2/1) × (3/3) = 2!',
        ],
        solution: 'Use Keep-Change-Flip and cross-cancel before multiplying.',
        solutionMath: '\\frac{4}{5} \\div \\frac{6}{15} = \\frac{4}{5} \\times \\frac{15}{6} = \\frac{60}{30} = 2',
      },
    },
  ],
});
