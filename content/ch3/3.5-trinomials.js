'use strict';

// Chapter 3 · Lecture 2 · Sections 3.5–3.6 · Factoring Trinomials (x² + bx + c and ax² + bx + c)
MM.defineLesson({
  id: 'ch3-trinomials',
  unit: 'ch3',
  lectureNum: 2,
  section: '3.5–3.6',
  chapterLabel: 'Chapter 3 · Sections 3.5–3.6',
  title: 'Factoring Quadratic Trinomials',
  shortTitle: 'Factoring Trinomials',
  tagline: 'Connect binomial expansion to sum-product factoring, handle reordered or negative-GCF quadratics, and master Criss-Cross and Decomposition.',
  blocks: [
    {
      type: 'beat',
      heading: 'Section 3.5 · Examples 1 & 2: why sum-and-product works',
      roadmapLabel: '3.5 Ex 1 & 2 · Expand (x − 4)(x + 2) & reverse it',
      spoken: 'To understand how to factor a trinomial like x squared minus two x minus eight, first watch what happens when we expand x minus four times x plus two! Multiply every term in the first bracket by every term in the second: x squared, plus two x, minus four x, minus eight. Notice where each piece comes from: the last term negative eight is the PRODUCT of negative four and positive two, while the middle coefficient negative two is the SUM of negative four plus two! So to factor any x squared plus b x plus c backwards, make a two-column chart: start on the MULTIPLY column to list pairs whose product is c, then check which pair ADDS to b. For z squared minus twelve z plus thirty five, positive thirty five with a negative middle term means both numbers must be negative: negative five and negative seven multiply to positive thirty five and add to negative twelve, giving z minus five times z minus seven.',
      breaths: [
        ['minus four x, minus eight.', 1250],
        ['the SUM of negative four plus two!', 1400],
        ['check which pair ADDS to b.', 1300],
      ],
      visuals: [
        {
          id: 'area-35',
          type: 'area-model',
          layout: 'pair',
          title: '3.5 Ex 1 & 2 · Area Model for (x − 4)(x + 2)',
          topLabels: ['x', '+2'],
          leftLabels: ['x', '−4'],
          cells: ['x²', '+2x', '−4x', '−8'],
          badge: 'x² − 2x − 8 = (x − 4)(x + 2)',
          cues: [
            ['expand x minus four times x plus two', 1],
            ['plus two x, minus four x', 2],
            ['PRODUCT of negative four and positive two', 3],
            ['SUM of negative four plus two', 4],
          ],
        },
      ],
      notes: [
        {
          attachTo: 'area-35',
          phrase: 'check which pair ADDS to b',
          label: '3.5 Ex 2(a) · + | × Chart (Start with ×!)',
          math: '\\begin{aligned}\\text{Need: } \\times &= -8,\\quad + = -2 \\\\ (2)(-4) &= -8,\\; 2 + (-4) = -2\\;\\checkmark \\\\ x^2 - 2x - 8 &= (x + 2)(x - 4)\\end{aligned}',
        },
        {
          attachTo: 'area-35',
          phrase: 'z minus five times z minus seven',
          label: '3.5 Ex 2(b) · Both Signs Negative',
          math: '\\begin{aligned}\\text{Need: } \\times &= +35,\\quad + = -12 \\\\ z^2 - 12z + 35 &= (z - 5)(z - 7)\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'giving z minus five times z minus seven',
          afterClip: true,
          youTry: {
            label: '3.5 You Try 2 · Factor using a + | × chart',
            prompt: 'Find two integers with the right product and sum to factor each trinomial. Check by expanding!',
            math: '\\text{(a) } x^2 - 8x + 7 \\qquad\\qquad \\text{(b) } a^2 + 7a - 18',
            tip: 'For (a), product is +7 and sum is −8 (both negative). For (b), product is −18 and sum is +7 (larger factor is positive).',
            answer: '(a) (x − 1)(x − 7) and (b) (a − 2)(a + 9).',
            answerMath: '\\begin{aligned}\\text{(a) } (-1)(-7)=7,\\; -1-7=-8 &\\implies (x - 1)(x - 7) \\\\ \\text{(b) } (-2)(9)=-18,\\; -2+9=7 &\\implies (a - 2)(a + 9)\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 3.5 · Examples 3 & 4: reorder first & pull out a negative GCF',
      roadmapLabel: '3.5 Ex 3 & 4 · Watch order & negative leading terms',
      spoken: 'Two classic traps trip students up before factoring even begins! Trap one — scrambled order. In Example three, negative twenty four minus five d plus d squared is written backwards. Always rewrite it in descending powers first: d squared minus five d minus twenty four. Now it is obvious that b is negative five and c is negative twenty four! Three and negative eight multiply to negative twenty four and add to negative five, giving d plus three times d minus eight. Trap two — a negative leading coefficient or common factor. Look at Example four: negative four t squared minus sixteen t plus one hundred twenty eight. ALWAYS factor out the GCF negative four FIRST — dividing every term by negative four flips every sign inside to give negative four times t squared plus four t minus thirty two. Now factor inside using eight and negative four, and keep the negative four in front of your final answer: negative four times t plus eight times t minus four.',
      breaths: [
        ['d squared minus five d minus twenty four.', 1300],
        ['d plus three times d minus eight.', 1400],
        ['t squared plus four t minus thirty two.', 1350],
      ],
      notes: [
        {
          phrase: 'd squared minus five d minus twenty four',
          label: '3.5 Ex 3 · Reorder into x² + bx + c First',
          math: '\\begin{aligned}-24 - 5d + d^2 &= d^2 - 5d - 24 \\\\ &= (d + 3)(d - 8)\\end{aligned}',
        },
        {
          phrase: 'keep the negative four in front',
          label: '3.5 Ex 4 · Pull Out Negative GCF First (Don’t Drop It!)',
          math: '\\begin{aligned}-4t^2 - 16t + 128 &= \\textcolor{#d1435b}{-4}(t^2 + 4t - 32) \\\\ &= \\textcolor{#d1435b}{-4}(t + 8)(t - 4)\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'times t minus four',
          afterClip: true,
          youTry: {
            label: '3.5 You Try 3 & 4 · Reorder & factor out a negative GCF',
            prompt: 'Factor each trinomial completely. Remember: reorder descending first, and always factor out a negative GCF before looking for sum/product pairs!',
            math: '\\text{(a) } -30 + 7m + m^2 \\qquad\\qquad \\text{(b) } -5h^2 - 20h + 60',
            tip: 'For (a), rewrite as m² + 7m − 30. For (b), pull out −5 first to get −5(h² + 4h − 12).',
            answer: '(a) (m − 3)(m + 10), and (b) −5(h − 2)(h + 6).',
            answerMath: '\\begin{aligned}\\text{(a) } m^2 + 7m - 30 &= (m - 3)(m + 10) \\\\ \\text{(b) } -5(h^2 + 4h - 12) &= -5(h - 2)(h + 6)\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 3.6 · Example 3: Criss-Cross method for ax² + bx + c',
      roadmapLabel: '3.6 Ex 3 · Criss-Cross on 4x² + 20x + 9',
      spoken: 'Now what when the number in front of x squared is NOT one — and cannot be factored out as a GCF? Look at four x squared plus twenty x plus nine. Here is Method one: the Criss-Cross method. First, list factor pairs of the first term four x squared — either four x and x, or two x and two x — and factor pairs of the last term nine — either one and nine, or three and three. Stack one pair on the left and one pair on the right, multiply along the diagonal X, and add to see if you hit the middle term twenty x! Try four x and x with three and three: four x times three is twelve x, plus x times three is three x — that gives fifteen x, NOT twenty x! Now try two x and two x with one and nine: two x times nine is eighteen x, plus two x times one is two x — eighteen x plus two x equals twenty x, exact match! Read straight across the rows to write the factors: two x plus one times two x plus nine.',
      breaths: [
        ['hit the middle term twenty x!', 1300],
        ['fifteen x, NOT twenty x!', 1350],
        ['equals twenty x, exact match!', 1300],
      ],
      visuals: [
        {
          id: 'area-36-cc',
          type: 'area-model',
          layout: 'pair',
          title: '3.6 Ex 3 · Area Check of (2x + 1)(2x + 9)',
          topLabels: ['2x', '+9'],
          leftLabels: ['2x', '+1'],
          cells: ['4x²', '+18x', '+2x', '+9'],
          badge: '18x + 2x = 20x ✓',
          cues: [
            ['four x squared plus twenty x plus nine', 1],
            ['eighteen x', 2],
            ['two x times one is two x', 3],
            ['two x plus one times two x plus nine', 4],
          ],
        },
      ],
      notes: [
        {
          attachTo: 'area-36-cc',
          phrase: 'fifteen x, NOT twenty x',
          label: 'Attempt 1 · Cross-products fail',
          math: '\\begin{aligned}4x \\times 3 &= 12x, \\quad x \\times 3 = 3x \\\\ 12x + 3x &= 15x \\neq 20x\\;\\text{ (try again)}\\end{aligned}',
        },
        {
          attachTo: 'area-36-cc',
          phrase: 'two x plus one times two x plus nine',
          label: 'Attempt 2 · Cross-products match 20x!',
          math: '\\begin{aligned}2x \\times 9 &= 18x, \\quad 2x \\times 1 = 2x \\\\ 18x + 2x &= 20x\\;\\checkmark \\implies (2x + 1)(2x + 9)\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'Read straight across the rows to write the factors: two x plus one times two x plus nine',
          afterClip: true,
          youTry: {
            label: '3.6 You Try (Criss-Cross) · Factor 6x² − 7x − 10',
            prompt: 'Factor 6x² − 7x − 10 using the Criss-Cross method. Test factor pairs of 6x² (6x·x or 2x·3x) against factor pairs of −10 until the cross-products add to −7x.',
            math: '6x^2 - 7x - 10',
            tip: 'Try 6x and x on the left with +5 and −2 on the right: 6x(−2) + x(5) = −12x + 5x = −7x!',
            answer: 'Reading straight across gives (6x + 5)(x − 2).',
            answerMath: '\\begin{aligned}6x \\cdot (-2) + x \\cdot (5) &= -12x + 5x = -7x\\;\\checkmark \\\\ 6x^2 - 7x - 10 &= (6x + 5)(x - 2)\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 3.6 · Decomposition method (3x² − 13x − 10)',
      roadmapLabel: '3.6 Decomposition Ex 1 · Split the middle term',
      spoken: 'If you prefer a step-by-step method with zero guessing, use Decomposition! Look at three x squared minus thirteen x minus ten. Step one: multiply a times c — three times negative ten equals negative thirty. Step two: find two integers that multiply to negative thirty and add to the middle coefficient negative thirteen. Testing factors of negative thirty gives positive two and negative fifteen, because two plus negative fifteen equals negative thirteen! Step three: split — decompose — the middle term negative thirteen x into plus two x minus fifteen x. Step four: group the first two terms and factor out their GCF, x, giving x times three x plus two. Group the last two terms and factor out negative five, giving negative five times three x plus two. Notice our golden checkpoint: BOTH brackets MUST match identically! Factor out the shared bracket three x plus two, leaving three x plus two times x minus five.',
      breaths: [
        ['three times negative ten equals negative thirty.', 1250],
        ['plus two x minus fifteen x.', 1350],
        ['BOTH brackets MUST match identically!', 1300],
      ],
      notes: [
        {
          phrase: 'two plus negative fifteen equals negative thirteen',
          label: 'Step 1 & 2 · Multiply a·c and find pair',
          math: '\\begin{aligned}a \\cdot c &= (3)(-10) = -30, \\quad b = -13 \\\\ 2 \\cdot (-15) &= -30, \\quad 2 + (-15) = -13\\;\\checkmark\\end{aligned}',
        },
        {
          phrase: 'three x plus two times x minus five',
          label: 'Step 3 & 4 · Split middle term & factor by grouping',
          math: '\\begin{aligned}3x^2 - 13x - 10 &= \\underbrace{3x^2 + 2x}_{} \\underbrace{- 15x - 10}_{} \\\\ &= x\\textcolor{#2356d4}{(3x + 2)} - 5\\textcolor{#2356d4}{(3x + 2)} \\\\ &= \\textcolor{#2356d4}{(3x + 2)}(x - 5)\\end{aligned}',
          highlight: true,
        },
      ],
    },

    {
      type: 'pauseLab',
      heading: 'Pause & think · GCF before Decomposition (3.6 Ex 2)',
      roadmapLabel: 'Pause & Think · Factor 6x² − 21x + 9',
      prompt: 'Predict the mandatory first move on 6x² − 21x + 9, then step through the decomposition.',
      spec: {
        prediction: {
          question: 'Before computing a·c on 6x² − 21x + 9, what MUST you do first?',
          options: [
            { id: 'gcf', label: 'Factor out the GCF of 3 first → 3(2x² − 7x + 3)', correct: true },
            { id: 'ac', label: 'Jump straight into a·c = 6 × 9 = 54' },
            { id: 'diff', label: 'Treat it as a difference of squares' },
          ],
          explanation: 'Always pull out the GCF first! Keeping 3 out front shrinks the numbers from 6·9 = 54 down to 2·3 = 6 — and ensures your answer is completely factored.',
        },
        visual: {
          type: 'algebra-steps',
          steps: [
            { label: 'Pull out the GCF 3 (keep it!)', math: '6x^2 - 21x + 9 = 3(2x^2 - 7x + 3)', note: 'Never forget to carry the 3 down into your final answer.' },
            { label: 'Find pair for a·c = 6, sum = −7', math: '(-1)(-6) = 6,\\; -1 + (-6) = -7 \\implies 3(2x^2 - x - 6x + 3)', note: 'Split −7x into −x − 6x.' },
            { label: 'Group pairs & factor matching bracket', math: '3[x(2x - 1) - 3(2x - 1)] = 3(2x - 1)(x - 3)', note: 'Both brackets match (2x − 1) ✓.' },
          ],
        },
      },
    },

    {
      type: 'practice',
      heading: 'Try one yourself · Factor ax² + bx + c (3.6 You Try a)',
      roadmapLabel: 'Practice · Factor 8x² − 18x − 5',
      prompt: 'Factor 8x² − 18x − 5 completely using either Criss-Cross or Decomposition.',
      practice: {
        skill: 'ch3.tri.decomp',
        given: '8x^2 - 18x - 5',
        label: 'Factored form',
        placeholder: 'e.g. (4x + 1)(2x - 5)',
        chips: ['x', '(', ')', '+', '−'],
        grader: {
          type: 'factored-poly',
          expected: '(4x + 1)(2x - 5)',
          correctMsg: 'Spot on! a·c = −40 splits into +2 and −20, giving (4x + 1)(2x − 5).',
        },
        hints: [
          'Multiply a·c = 8 × (−5) = −40. Which two factors of −40 add to −18? (+2 and −20!)',
          'Split: 8x² + 2x − 20x − 5 = 2x(4x + 1) − 5(4x + 1).',
        ],
        solution: 'Split −18x into +2x − 20x and group pairs.',
        solutionMath: '\\begin{aligned}8x^2 + 2x - 20x - 5 &= 2x(4x + 1) - 5(4x + 1) \\\\ &= (4x + 1)(2x - 5)\\end{aligned}',
      },
    },
  ],
});
