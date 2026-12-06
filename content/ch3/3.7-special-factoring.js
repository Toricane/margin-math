'use strict';

// Chapter 3 · Lecture 3 · Sections 3.7–3.8 · Multiplying Polynomials & Special Factoring
MM.defineLesson({
  id: 'ch3-special-factoring',
  unit: 'ch3',
  lectureNum: 3,
  section: '3.7–3.8',
  chapterLabel: 'Chapter 3 · Sections 3.7–3.8',
  title: 'Polynomial Multiplication & Special Patterns',
  shortTitle: 'Special Factoring',
  tagline: 'Expand larger polynomials with BEDMAS, recognize perfect square trinomials and differences of squares, and follow the complete factoring flowchart.',
  blocks: [
    {
      type: 'beat',
      heading: 'Section 3.7 · Example 1: multiplying polynomials & BEDMAS traps',
      roadmapLabel: '3.7 Ex 1 · Larger expansions, squares & BEDMAS',
      spoken: 'Section three point seven scales up binomial multiplication to bigger polynomials — and highlights two traps to never fall for! First, in part A, two h plus five times h squared plus three h minus four multiplies two terms by three terms, so you MUST get six products before combining like terms: distribute two h across all three terms, then distribute five across all three terms, and combine to get two h cubed plus eleven h squared plus seven h minus twenty. Second, in part B, look at two r plus five t all squared. Trap one: NEVER just square each piece individually! Always write the bracket twice — two r plus five t times two r plus five t — so you capture BOTH middle terms ten r t plus ten r t, giving four r squared plus twenty r t plus twenty five t squared! Third, in part C, look at two c minus three plus three times c minus three times two c plus one. Trap two: follow BEDMAS! Multiply three times c minus three times two c plus one FIRST before adding two c minus three, giving six c squared minus thirteen c minus twelve.',
      breaths: [
        ['plus seven h minus twenty.', 1350],
        ['plus twenty five t squared!', 1400],
      ],
      visuals: [
        {
          id: 'area-37-sq',
          type: 'area-model',
          layout: 'pair',
          title: '3.7 Ex 1(b) · Why (2r + 5t)² Has a 20rt Middle Term',
          topLabels: ['2r', '+5t'],
          leftLabels: ['2r', '+5t'],
          cells: ['4r²', '+10rt', '+10rt', '+25t²'],
          badge: '4r² + 20rt + 25t²',
          cues: [
            ['write the bracket twice', 1],
            ['ten r t plus ten r t', 2],
            ['twenty five t squared', 4],
          ],
        },
      ],
      notes: [
        {
          attachTo: 'area-37-sq',
          phrase: 'six products before combining like terms',
          label: '3.7 Ex 1(a) · 2 terms × 3 terms = 6 products',
          math: '\\begin{aligned}&(2h + 5)(h^2 + 3h - 4) \\\\ &= 2h^3 + 6h^2 - 8h + 5h^2 + 15h - 20 \\\\ &= 2h^3 + 11h^2 + 7h - 20\\end{aligned}',
        },
        {
          attachTo: 'area-37-sq',
          phrase: 'six c squared minus thirteen c minus twelve',
          label: '3.7 Ex 1(b) & (c) · Binomial Square & BEDMAS',
          math: '\\begin{aligned}(2r + 5t)^2 &= 4r^2 + 20rt + 25t^2 \\\\ (2c - 3) + 3(c - 3)(2c + 1) &= 2c - 3 + (3c - 9)(2c + 1) \\\\ &= 2c - 3 + 6c^2 - 15c - 9 \\\\ &= 6c^2 - 13c - 12\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'giving six c squared minus thirteen c minus twelve',
          afterClip: true,
          youTry: {
            label: '3.7 You Try · Expand and simplify all three expressions',
            prompt: 'Expand and collect like terms. Watch for 6 initial products in (a), the middle term in (b), and distributing −2 in (c)!',
            math: '\\begin{aligned}\\text{(a) } &(3x^2 - 2x + 1)(4x + 3) \\\\ \\text{(b) } &(10x^2 + 3)^2 \\qquad \\text{(c) } 3(2x + 7) - 2(6x + 1)\\end{aligned}',
            tip: 'In (b), write (10x² + 3)(10x² + 3) so you get 30x² + 30x² = 60x². In (c), distribute −2 to BOTH 6x and +1.',
            answer: '(a) 12x³ + x² − 2x + 3, (b) 100x⁴ + 60x² + 9, (c) −6x + 19.',
            answerMath: '\\begin{aligned}\\text{(a) } &12x^3 + 9x^2 - 8x^2 - 6x + 4x + 3 = 12x^3 + x^2 - 2x + 3 \\\\ \\text{(b) } &100x^4 + 30x^2 + 30x^2 + 9 = 100x^4 + 60x^2 + 9 \\\\ \\text{(c) } &6x + 21 - 12x - 2 = -6x + 19\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 3.8 · Example 1: Perfect Square Trinomials',
      roadmapLabel: '3.8 Ex 1 · Testing a² ± 2ab + b²',
      spoken: 'When you square a plus b, you always get a squared plus two a b plus b squared — and a minus b squared gives a squared minus two a b plus b squared. So before running decomposition on a big trinomial, run our quick three-part Perfect Square Test! Look at Example one part A: four x squared plus twelve x plus nine. One: take the square root of the first term to get a equals two x. Two: take the square root of the last term to get b equals three. Three — NEVER skip this check — multiply two times a times b: two times two x times three equals twelve x, which matches our middle term! Because the middle sign is plus, it factors instantly to two x plus three all squared. Now look at part B: four minus twenty x plus twenty five x squared. Reorder descending to twenty five x squared minus twenty x plus four: a is five x, b is two, two a b equals twenty x — matches! Because the middle sign is minus, we get five x minus two all squared.',
      breaths: [
        ['quick three-part Perfect Square Test!', 1300],
        ['two x plus three all squared.', 1400],
      ],
      notes: [
        {
          phrase: 'two x plus three all squared',
          label: '3.8 Ex 1(a) · 4x² + 12x + 9 (Check 2ab!)',
          math: '\\begin{aligned}a &= \\sqrt{4x^2} = 2x, \\quad b = \\sqrt{9} = 3 \\\\ 2ab &= 2(2x)(3) = 12x\\;\\checkmark \\implies (2x + 3)^2\\end{aligned}',
        },
        {
          phrase: 'five x minus two all squared',
          label: '3.8 Ex 1(b) · Reorder 4 − 20x + 25x² First',
          math: '\\begin{aligned}25x^2 - 20x + 4 &: \\; a = 5x,\\; b = 2,\\; 2ab = 20x\\;\\checkmark \\\\ &= (5x - 2)^2\\end{aligned}',
          highlight: true,
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 3.8 · Example 2: Difference of Squares & Factoring Flowchart',
      roadmapLabel: '3.8 Ex 2 · a² − b² and the master factoring strategy',
      spoken: 'Our second special pattern is a Difference of Squares. When you multiply a minus b times a plus b, the middle terms plus a b and minus a b cancel completely, leaving ONLY a squared minus b squared! Two conditions must hold: BOTH terms are perfect squares, AND there is a MINUS sign between them — a sum of squares like x squared plus nine does NOT factor! In Example two, factor twenty five minus thirty six x squared: square root of twenty five is five, square root of thirty six x squared is six x, and keep them in that exact order to write five minus six x times five plus six x. Now put the entire chapter together in one Master Factoring Flowchart: step one, ALWAYS check for a GCF first; step two, count the terms — if two terms, check Difference of Squares; if three terms, reorder descending, check Perfect Square Trinomial, then use sum-product if a equals one or Criss-Cross / Decomposition if a is not one!',
      breaths: [
        ['does NOT factor!', 1300],
        ['five minus six x times five plus six x.', 1400],
      ],
      visuals: [
        {
          id: 'area-38-dos',
          type: 'area-model',
          layout: 'pair',
          title: '3.8 Ex 2 · Middle Terms Cancel: 25 − 36x²',
          topLabels: ['5', '+6x'],
          leftLabels: ['5', '−6x'],
          cells: ['25', '+30x', '−30x', '−36x²'],
          badge: '+30x − 30x = 0 → (5 − 6x)(5 + 6x)',
          cues: [
            ['cancel completely', 1],
            ['twenty five minus thirty six x squared', 2],
            ['five minus six x times five plus six x', 4],
          ],
        },
      ],
      notes: [
        {
          attachTo: 'area-38-dos',
          phrase: 'five minus six x times five plus six x',
          label: '3.8 Ex 2 · Difference of Squares (Keep the Order!)',
          math: '\\begin{aligned}a &= \\sqrt{25} = 5, \\quad b = \\sqrt{36x^2} = 6x \\\\ 25 - 36x^2 &= (5 - 6x)(5 + 6x)\\end{aligned}',
        },
        {
          attachTo: 'area-38-dos',
          phrase: 'Master Factoring Flowchart',
          label: 'Master Factoring Checklist (Always Follow in Order!)',
          math: '\\begin{aligned}1.\\;&\\text{GCF first!} \\\\ 2.\\;&\\text{2 terms} \\to a^2 - b^2 = (a - b)(a + b) \\\\ 3.\\;&\\text{3 terms (reorder)} \\to \\text{PST? } \\to \\text{Sum/Prod or Decomp.}\\end{aligned}',
          highlight: true,
        },
      ],
    },

    {
      type: 'practice',
      heading: 'Try one yourself · Factor a difference of squares (3.8 You Try)',
      roadmapLabel: 'Practice · Factor 81x² − 49',
      prompt: 'Factor the binomial 81x² − 49 completely using the Difference of Squares pattern.',
      practice: {
        skill: 'ch3.spec.diffsq',
        given: '81x^2 - 49',
        label: 'Factored form',
        placeholder: 'e.g. (9x - 7)(9x + 7)',
        chips: ['x', '(', ')', '+', '−'],
        grader: {
          type: 'factored-poly',
          expected: '(9x - 7)(9x + 7)',
          correctMsg: 'Spot on! √(81x²) = 9x and √49 = 7, giving (9x − 7)(9x + 7).',
        },
        hints: [
          'Check: 81x² = (9x)² and 49 = 7², separated by a minus sign!',
          'Apply a² − b² = (a − b)(a + b) with a = 9x and b = 7.',
        ],
        solution: 'Take the square root of each term and apply a² − b² = (a − b)(a + b).',
        solutionMath: '81x^2 - 49 = (9x)^2 - 7^2 = (9x - 7)(9x + 7)',
      },
    },
  ],
});
