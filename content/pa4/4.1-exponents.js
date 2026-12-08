'use strict';

// Pre-Algebra Foundations · Unit 4 · Lecture 1 — Exponents & The Three Power Laws
MM.defineLesson({
  id: 'pa4-exponents',
  courseId: 'prealg',
  unit: 'pa4',
  chapter: 4,
  lectureNum: 1,
  section: '4.1',
  chapterLabel: 'Unit 4 · Powers, Roots & Right Triangles',
  title: 'Exponents & The Three Power Laws',
  shortTitle: 'Exponents & Power Laws',
  tagline: 'See exponents as fast repeated multiplication — then count factors to discover all three exponent laws and why a⁰ = 1!',
  unlocksPrereqs: ['prereq.exponents-basics'],
  blocks: [
    {
      type: 'beat',
      heading: 'What an exponent really means (and what it does NOT mean!)',
      roadmapLabel: 'Base, exponent & repeated multiplication',
      spoken: 'Welcome to Unit 4! An exponent is simply a fast shorthand for multiplying the SAME number over and over. Look at two to the power of four: two is the BASE, and four is the EXPONENT telling you how many copies of two to multiply together! Watch carefully: two to the fourth is NOT two times four equals eight — it is two times two times two times two, which equals sixteen! Let us try another one in Example one: three cubed means three copies of three multiplied together — three times three is nine, times three is twenty-seven! And five to the first power is just one copy of five, which is five.',
      breaths: [['equals sixteen!', 1100]],
      notes: [
        {
          phrase: 'two to the power of four',
          kind: 'working',
          label: 'Example 1 · Repeated multiplication (never base × exponent!)',
          steps: [
            { phrase: 'two to the fourth is NOT', math: '2^4 = 2 \\times 2 \\times 2 \\times 2 = 16', tag: '4 copies of 2 (≠ 8!)' },
            { phrase: 'three cubed means three copies', math: '3^3 = 3 \\times 3 \\times 3 = 27', highlight: true, tag: '3 copies of 3' },
            { phrase: 'five to the first power', math: '5^1 = 5', tag: 'exponent 1 = itself' },
          ],
        },
        {
          phrase: 'which is five',
          afterClip: true,
          youTry: {
            label: 'You Try · Evaluate powers',
            prompt: 'Compute without a calculator:  (a) 2⁵    (b) 4³    (c) 10⁴',
            tip: 'Multiply the base by itself as many times as the exponent says: 2⁵ = 2·2·2·2·2.',
            answer: '(a) 32,  (b) 4 × 4 × 4 = 64,  and  (c) 10,000.',
            answerMath: '\\text{(a) }2^5 = 32,\\qquad \\text{(b) }4^3 = 64,\\qquad \\text{(c) }10^4 = 10\\,000',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Discovering the Product & Quotient Laws by counting copies',
      roadmapLabel: 'Product law (add) & Quotient law (subtract)',
      spoken: 'You never need to memorize exponent laws blindly — just count the copies! Look at Example two: x squared times x cubed. That is two copies of x multiplied by three MORE copies of x! Count them all: five copies of x in total, so x to the fifth! When multiplying MATCHING bases, keep the base and ADD the exponents! Now look at Example three: dividing x to the sixth by x squared. Write six copies of x on top and two copies on the bottom — two copies cancel top and bottom, leaving four copies! So when dividing MATCHING bases, keep the base and SUBTRACT the exponents: six minus two equals four! Remember: the base NEVER changes — two cubed times two squared is two to the fifth, NOT four to the fifth!',
      breaths: [['keep the base and ADD the exponents!', 1100]],
      notes: [
        {
          phrase: 'Example two: x squared times x cubed',
          kind: 'working',
          label: 'Example 2 · Product Law (keep base, ADD exponents)',
          steps: [
            { phrase: 'Example two: x squared times x cubed', math: 'x^2 \\cdot x^3 = (x \\cdot x)(x \\cdot x \\cdot x)', tag: '2 copies + 3 copies' },
            { phrase: 'so x to the fifth', math: '= x^{2+3} = x^5', indent: true, highlight: true, tag: 'aᵐ · aⁿ = aᵐ⁺ⁿ' },
          ],
        },
        {
          phrase: 'Example three: dividing x to the sixth',
          kind: 'working',
          label: 'Example 3 · Quotient Law (keep base, SUBTRACT exponents)',
          steps: [
            { phrase: 'Example three: dividing x to the sixth', math: '\\frac{x^6}{x^2} = x^{6-2} = x^4', tag: 'cancel 2 copies → aᵐ⁻ⁿ' },
            { phrase: 'two cubed times two squared', math: '2^3 \\cdot 2^2 = 2^5 = 32 \\quad (\\neq 4^5!)', highlight: true, tag: 'base stays 2!' },
          ],
        },
        {
          phrase: 'NOT four to the fifth',
          afterClip: true,
          youTry: {
            label: 'You Try · Product & Quotient laws',
            prompt: 'Write as a single power:  (a) m⁴ · m⁵    (b) y⁹ ÷ y³    (c) 3² · 3⁴',
            tip: 'Keep the base unchanged! Add exponents when multiplying; subtract when dividing.',
            answer: '(a) m⁹,  (b) y⁶,  and  (c) 3⁶ (= 729).',
            answerMath: '\\text{(a) }m^9,\\qquad \\text{(b) }y^6,\\qquad \\text{(c) }3^6',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Power of a Power & why anything to the 0 power equals 1!',
      roadmapLabel: 'Power of a power & zero exponent',
      spoken: 'Two more super-clean laws! Example four: what is x cubed, ALL raised to the fourth power? That means four copies of x cubed multiplied together: three plus three plus three plus three equals twelve copies of x — x to the twelfth! So raising a power to another power MULTIPLIES the exponents! Finally, why does ANY nonzero number to the power of ZERO equal ONE, like seven to the zero equals one? Look at the pattern: divide by two each step! Two cubed is eight, two squared is four, two to the first is two — divide two by two one more time and two to the zero MUST equal one! Every nonzero base to the zero power equals one!',
      breaths: [['MULTIPLIES the exponents!', 1100]],
      notes: [
        {
          phrase: 'Example four: what is x cubed',
          kind: 'working',
          label: 'Example 4 · Power of a Power (MULTIPLY exponents)',
          steps: [
            { phrase: 'four copies of x cubed', math: '(x^3)^4 = x^3 \\cdot x^3 \\cdot x^3 \\cdot x^3', tag: '4 groups of 3' },
            { phrase: 'x to the twelfth', math: '= x^{3 \\times 4} = x^{12}', indent: true, highlight: true, tag: '(aᵐ)ⁿ = aᵐⁿ' },
          ],
        },
        {
          phrase: 'divide by two each step',
          kind: 'working',
          label: 'Why 2⁰ = 1 (divide by 2 each step!)',
          steps: [
            { phrase: 'Two cubed is eight', math: '2^3 = 8,\\quad 2^2 = 4,\\quad 2^1 = 2', tag: '÷ 2 each step' },
            { phrase: 'two to the zero MUST equal one', math: '2^0 = \\frac{2}{2} = 1,\\qquad a^0 = 1\\;(a\\neq 0)', highlight: true, tag: 'zero exponent = 1!' },
          ],
        },
        {
          phrase: 'equals one',
          afterClip: true,
          youTry: {
            label: 'You Try · Power of a power & zero exponent',
            prompt: 'Simplify:  (a) (k⁵)³    (b) 9⁰ + 4⁰    (c) (x²)⁴ · x³',
            tip: 'In (b), BOTH 9⁰ and 4⁰ equal 1! In (c), multiply exponents first (2×4 = 8), then add 3.',
            answer: '(a) k¹⁵,  (b) 1 + 1 = 2,  and  (c) x⁸ · x³ = x¹¹.',
            answerMath: '\\text{(a) }k^{15},\\qquad \\text{(b) }1 + 1 = 2,\\qquad \\text{(c) }x^8 \\cdot x^3 = x^{11}',
          },
        },
      ],
    },
    {
      type: 'practice',
      heading: 'Quick Check · Combine Exponent Laws',
      roadmapLabel: 'Practice · Value of (2³)² ÷ 2⁴',
      prompt: 'Simplify using the exponent laws and enter the final whole number value:',
      practice: {
        skill: 'pa4.exponents',
        given: '\\frac{(2^3)^2}{2^4}',
        label: 'Value',
        placeholder: 'e.g. 4',
        grader: {
          type: 'numeric',
          expected: 4,
          tolerance: 0.01,
          correctMsg: 'Awesome! (2³)² = 2⁶, and 2⁶ ÷ 2⁴ = 2² = 4.',
        },
        hints: [
          'First use Power of a Power on top: (2³)² = 2^(3×2) = 2⁶.',
          'Now use Quotient Law: 2⁶ ÷ 2⁴ = 2^(6−4) = 2² = 4.',
        ],
        solution: 'Multiply exponents on top, then subtract the bottom exponent.',
        solutionMath: '\\frac{2^{3\\times 2}}{2^4} = \\frac{2^6}{2^4} = 2^{6-4} = 2^2 = 4',
      },
    },
  ],
});
