'use strict';

// Chapter 7 · Lecture 2 · Sections 7.4–7.5 · Solving Systems by Substitution & Elimination
MM.defineLesson({
  id: 'ch7-algebraic-systems',
  unit: 'ch7',
  lectureNum: 2,
  section: '7.4–7.5',
  chapterLabel: 'Chapter 7 · Sections 7.4–7.5',
  title: 'Substitution & Elimination',
  shortTitle: 'Substitution & Elimination',
  tagline: 'Solve linear systems with exact fractional precision using the five-step substitution method and column-aligned elimination.',
  blocks: [
    {
      type: 'beat',
      heading: 'Section 7.4 · Example 1: five-step substitution',
      roadmapLabel: '7.4 Ex 1 · Isolate y, substitute, back-sub & verify',
      spoken: 'Substitution works best whenever one variable has coefficient one so it isolates without fractions! Follow all five steps on equation A, two x minus four y equals seven, and equation B, four x plus y equals five. Step one: pick equation B because y is already alone, and subtract four x to get y equals five minus four x. Step two: plug five minus four x into the OTHER equation, equation A, in place of y — notice you now have only ONE variable, x! Distribute negative four carefully: two x minus twenty plus sixteen x equals seven. Combine like terms to get eighteen x equals twenty seven, which reduces by nine to x equals three halves. Step three: substitute x equals three halves into equation A: two times three halves is three, so three minus four y equals seven, giving y equals negative one. Step four: write your solution three halves, negative one. Step five: ALWAYS check in the equation you did NOT use in step three — equation B — so you prove BOTH lines are satisfied: four times three halves plus negative one is six minus one equals five, check!',
      breaths: [
        ['y equals five minus four x.', 1300],
        ['x equals three halves.', 1350],
        ['giving y equals negative one.', 1300],
      ],
      notes: [
        {
          phrase: 'y equals five minus four x',
          label: 'Step 1 · Isolate y in Eq (B)',
          math: '\\begin{cases} 2x - 4y = 7 & \\text{(A)} \\\\ 4x + y = 5 \\implies \\textcolor{#2356d4}{y = 5 - 4x} & \\text{(B)} \\end{cases}',
        },
        {
          phrase: 'x equals three halves',
          label: 'Step 2 · Plug into Eq (A) & Solve for x',
          math: '\\begin{aligned}2x - 4(\\textcolor{#2356d4}{5 - 4x}) &= 7 \\\\ 2x - 20 + 16x &= 7 \\\\ 18x = 27 &\\implies x = \\frac{27}{18} = \\frac{3}{2}\\end{aligned}',
        },
        {
          phrase: 'six minus one equals five, check',
          label: 'Steps 3–5 · Back-Sub in (A) & Check in (B)!',
          math: '\\begin{aligned}2\\!\\left(\\tfrac{3}{2}\\right) - 4y &= 7 \\implies -4y = 4 \\implies y = -1 \\\\ \\text{Check (B): } &4\\!\\left(\\tfrac{3}{2}\\right) + (-1) = 6 - 1 = 5\\;\\checkmark\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'equals five, check!',
          afterClip: true,
          youTry: {
            label: '7.4 You Try · Solve using substitution',
            prompt: 'Solve the linear system (A) 5x − 3y = 18 and (B) 4x − 6y = 18 by substitution, then check your solution in the equation not used in Step 3.',
            math: '\\begin{cases} 5x - 3y = 18 & \\text{(A)} \\\\ 4x - 6y = 18 & \\text{(B)} \\end{cases}',
            tip: 'From (B), divide by 4 to get x = 9/2 + (3/2)y, plug into (A), combine halves, and solve for y first!',
            answer: 'Solution: (3, −1). Check in (B): 4(3) − 6(−1) = 12 + 6 = 18 ✓.',
            answerMath: '\\begin{aligned}x &= \\tfrac{9}{2} + \\tfrac{3}{2}y \\implies 5\\!\\left(\\tfrac{9}{2} + \\tfrac{3}{2}y\\right) - 3y = 18 \\\\ \\tfrac{45}{2} + \\tfrac{9}{2}y &= \\tfrac{36}{2} \\implies \\tfrac{9}{2}y = -\\tfrac{9}{2} \\implies y = -1 \\\\ 5x - 3(-1) &= 18 \\implies x = 3 \\implies (3, -1)\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 7.5 · Example 1: solving by elimination (scale & add)',
      roadmapLabel: '7.5 Ex 1 · Match opposite x-coefficients & add columns',
      spoken: 'When no variable has coefficient one, elimination is cleaner and avoids substitution fractions! Look at three x minus four y equals seven and five x minus six y equals eight. Neither the x column nor the y column cancels yet — so we scale BOTH equations to create opposite x-coefficients! Multiply EVERY term of equation A by five to get fifteen x minus twenty y equals thirty five, and multiply EVERY term of equation B by negative three to get negative fifteen x plus eighteen y equals negative twenty four. Now add straight down column by column: fifteen x plus negative fifteen x vanishes, leaving negative two y equals eleven, so y equals negative eleven halves. Plug y equals negative eleven halves back into equation A: three x plus twenty two equals seven, so three x equals negative fifteen and x equals negative five. Check negative five, negative eleven halves in equation B: negative twenty five plus thirty three equals eight, check!',
      breaths: [
        ['negative twenty four.', 1400],
        ['y equals negative eleven halves.', 1350],
      ],
      notes: [
        {
          phrase: 'negative twenty four',
          label: 'Step 1 · Scale Both Equations to Match x with Opposite Signs',
          math: '\\begin{aligned}5[3x - 4y = 7] &\\implies \\textcolor{#d1435b}{15x} - 20y = 35 \\\\ -3[5x - 6y = 8] &\\implies \\textcolor{#d1435b}{-15x} + 18y = -24\\end{aligned}',
        },
        {
          phrase: 'leaving negative two y equals eleven',
          label: 'Step 2 · Add Columns to Eliminate x',
          math: '0x - 2y = 11 \\implies y = -\\frac{11}{2}',
        },
        {
          phrase: 'thirty three equals eight, check',
          label: 'Step 3 · Back-Sub in (A) & Check in (B)',
          math: '\\begin{aligned}3x - 4\\!\\left(-\\tfrac{11}{2}\\right) &= 7 \\implies 3x + 22 = 7 \\implies x = -5 \\\\ \\text{Check (B): } &5(-5) - 6\\!\\left(-\\tfrac{11}{2}\\right) = -25 + 33 = 8\\;\\checkmark\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'equals eight, check!',
          afterClip: true,
          youTry: {
            label: '7.5 You Try 1 · Solve by elimination',
            prompt: 'Scale both equations to match the x-coefficients, then subtract to eliminate x and solve for (x, y).',
            math: '\\begin{cases} 2x + 7y = 24 & \\text{(A)} \\\\ 3x - 2y = -4 & \\text{(B)} \\end{cases}',
            tip: 'Multiply (A) by 3 (6x + 21y = 72) and (B) by 2 (6x − 4y = −8). When subtracting, watch double negatives: 21y − (−4y) = 25y and 72 − (−8) = 80!',
            answer: 'Solution: x = 4/5, y = 16/5 — or (4/5, 16/5).',
            answerMath: '\\begin{aligned}(6x + 21y = 72) &- (6x - 4y = -8) \\implies 25y = 80 \\implies y = \\frac{16}{5} \\\\ 2x + 7\\!\\left(\\frac{16}{5}\\right) &= 24 \\implies 2x = \\frac{8}{5} \\implies x = \\frac{4}{5}\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 7.5 · Example 2: reordering & clearing fractions in elimination',
      roadmapLabel: '7.5 Ex 2 · Align columns first, then clear denominators',
      spoken: 'What if the equations are scrambled and packed with fractions? Look at one half y equals two thirds x minus four, and one half x plus one fourth y equals five halves. Rule one of elimination: ALWAYS reorder so x sits over x, y sits over y, and constants sit on the right! Subtract two thirds x in equation A to get negative two thirds x plus one half y equals negative four. Now kill the x-fractions while matching opposite coefficients: multiply equation A by three to get negative two x plus three halves y equals negative twelve, and multiply equation B by four to get positive two x plus y equals ten. Add columns: negative two x and two x cancel, leaving five halves y equals negative two! Multiply both sides by the reciprocal two fifths to get y equals negative four fifths, then back-substitute into equation A to get x equals twenty seven fifths.',
      breaths: [
        ['constants sit on the right!', 1300],
        ['y equals negative four fifths', 1300],
      ],
      notes: [
        {
          phrase: 'positive two x plus y equals ten',
          label: 'Step 1 · Reorder (A) & Scale Both to Match ±2x',
          math: '\\begin{aligned}3\\!\\left[-\\tfrac{2}{3}x + \\tfrac{1}{2}y = -4\\right] &\\implies -2x + \\tfrac{3}{2}y = -12 \\\\ 4\\!\\left[\\tfrac{1}{2}x + \\tfrac{1}{4}y = \\tfrac{5}{2}\\right] &\\implies 2x + y = 10\\end{aligned}',
        },
        {
          phrase: 'x equals twenty seven fifths',
          label: 'Step 2 · Add Columns & Back-Substitute',
          math: '\\begin{aligned}\\frac{5}{2}y = -2 &\\implies y = (-2)\\!\\left(\\frac{2}{5}\\right) = -\\frac{4}{5} \\\\ \\frac{1}{2}\\!\\left(-\\frac{4}{5}\\right) = \\frac{2}{3}x - 4 &\\implies \\frac{2}{3}x = \\frac{18}{5} \\implies x = \\frac{27}{5}\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'to get x equals twenty seven fifths.',
          afterClip: true,
          youTry: {
            label: '7.5 You Try 2 · Reorder and solve this fractional system by elimination',
            prompt: 'Reorder Equation (B) so x and y line up with Equation (A), scale both equations to clear fractions and match x, then solve for (x, y).',
            math: '\\begin{cases} \\frac{3}{4}x - y = 2 & \\text{(A)} \\\\ \\frac{1}{8}x = 2 - \\frac{1}{4}y & \\text{(B)} \\end{cases}',
            tip: 'Reorder (B) to (1/8)x + (1/4)y = 2. Multiply (A) by 4 → 3x − 4y = 8 and (B) by 24 → 3x + 6y = 48, then subtract!',
            answer: 'Solution: x = 8, y = 4 — or (8, 4).',
            answerMath: '\\begin{aligned}(3x - 4y = 8) &- (3x + 6y = 48) \\implies -10y = -40 \\implies y = 4 \\\\ \\frac{3}{4}x - 4 &= 2 \\implies \\frac{3}{4}x = 6 \\implies x = 8\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'pauseLab',
      heading: 'Pause & think · Scaling one equation before eliminating',
      roadmapLabel: 'Pause & Think · Chapter 7 Review dual-method system',
      prompt: 'Predict the cleanest single move for 2x − 4y = 13 and 4x − 5y = 8, then step through the elimination.',
      spec: {
        prediction: {
          question: 'Given (A) 2x − 4y = 13 and (B) 4x − 5y = 8, what is the cleanest single move to eliminate x without fractions?',
          options: [
            { id: 'm2', label: 'Multiply Equation (A) by 2 (to get 4x − 8y = 26) and SUBTRACT (B)', correct: true },
            { id: 'm4', label: 'Multiply Equation (B) by 4 and add' },
            { id: 'add', label: 'Add both equations right away without scaling' },
          ],
          explanation: 'Doubling Equation (A) gives 4x − 8y = 26, which matches the 4x in Equation (B) immediately without touching fractions!',
        },
        visual: {
          type: 'algebra-steps',
          steps: [
            { label: 'Scale Equation (A) by 2', math: '2[2x - 4y = 13] \\implies 4x - 8y = 26', note: 'Multiply every term on both sides by 2.' },
            { label: 'Subtract Equation (B)', math: '(4x - 8y = 26) - (4x - 5y = 8) \\implies -3y = 18 \\implies y = -6', note: 'Watch the double negative: −8y − (−5y) = −3y.' },
            { label: 'Back-substitute into (A)', math: '2x - 4(-6) = 13 \\implies 2x = -11 \\implies x = -\\frac{11}{2}', note: 'Check in (B): 4(−11/2) − 5(−6) = −22 + 30 = 8 ✓.' },
          ],
        },
      },
    },

    {
      type: 'practice',
      heading: 'Try one yourself · Solve by substitution (Chapter 7 Review)',
      roadmapLabel: 'Practice · Solve 7x + y = 10 and 3x − 2y = −3',
      prompt: 'Solve the linear system 7x + y = 10 and 3x − 2y = −3 for (x, y).',
      practice: {
        skill: 'ch7.sys.algebra',
        given: '\\begin{cases} 7x + y = 10 \\\\ 3x - 2y = -3 \\end{cases}',
        label: 'Solution (x, y)',
        placeholder: 'e.g. (1, 3)',
        chips: ['(', ')', ',', '−'],
        grader: {
          type: 'ordered-pair',
          expected: [1, 3],
          correctMsg: 'Spot on! Substituting y = 10 − 7x gives 17x = 17 → x = 1, and y = 10 − 7(1) = 3.',
        },
        hints: [
          'Notice y has coefficient 1 in Equation 1 — isolate y = 10 − 7x!',
          'Plug into Equation 2: 3x − 2(10 − 7x) = −3 → 3x − 20 + 14x = −3 → 17x = 17.',
        ],
        solution: 'Isolate y = 10 − 7x, plug into 3x − 2y = −3, and solve.',
        solutionMath: '\\begin{aligned}3x - 2(10 - 7x) &= -3 \\implies 17x = 17 \\implies x = 1 \\\\ y &= 10 - 7(1) = 3 \\implies (1, 3)\\end{aligned}',
      },
    },
  ],
});
