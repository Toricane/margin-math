'use strict';

// Chapter 4 · Lecture 3 · Section 4.6 · Applying the Exponent Laws
MM.defineLesson({
  id: 'ch4-exponent-laws',
  unit: 'ch4',
  lectureNum: 3,
  section: '4.6',
  chapterLabel: 'Chapter 4 · Section 4.6',
  title: 'Applying the Exponent Laws',
  shortTitle: 'Exponent Laws',
  tagline: 'Combine all six exponent laws cleanly across integers, variables, negatives, and rational exponents — finishing every answer with positive exponents.',
  blocks: [
    {
      type: 'beat',
      heading: 'Section 4.6 · All six exponent laws & Example 1',
      roadmapLabel: '4.6 Intro & Ex 1 · Product, Quotient & Power rules',
      spoken: 'Every single exponent law works identically whether exponents are positive integers, negatives, or fractions! Review all six: when multiplying matching bases, ADD exponents; when dividing matching bases, SUBTRACT exponents; for a power of a power, MULTIPLY exponents; powers distribute across multiplication and division — NEVER across addition or subtraction! — and any non-zero base to the zero equals one. Let us apply them in Example one. In part A, zero point three to the negative three times zero point three to the five adds exponents to give zero point three squared. In part B, multiply exponents inside each bracket first to get negative three halves to the negative eight times negative three halves to the six, add to get negative three halves to the negative two, then flip to make the exponent positive: negative two thirds squared! In part C, add in the numerator first to get one point four to the seven over one point four to the negative two — now watch the double negative when subtracting: seven minus negative two equals seven plus two, giving one point four to the ninth!',
      breaths: [
        ['NEVER across addition or subtraction!', 1300],
        ['negative two thirds squared!', 1400],
      ],
      notes: [
        {
          phrase: 'NEVER across addition or subtraction',
          label: 'The 6 Exponent Laws (+ Key Warning!)',
          math: '\\begin{aligned}a^m \\cdot a^n &= a^{m+n}, \\quad \\frac{a^m}{a^n} = a^{m-n}, \\quad (a^m)^n = a^{mn} \\\\ (ab)^m &= a^m b^m, \\quad \\left(\\tfrac{a}{b}\\right)^m = \\tfrac{a^m}{b^m}, \\quad a^0 = 1 \\\\ \\textcolor{#d1435b}{(a+b)^m} &\\textcolor{#d1435b}{\\neq a^m + b^m}\\;\\text{ (multiplication/division ONLY!)}\\end{aligned}',
        },
        {
          phrase: 'one point four to the ninth',
          label: '4.6 Ex 1 · Single-Base Simplification',
          math: '\\begin{aligned}\\text{(a) } &(0.3)^{-3}(0.3)^5 = 0.3^{-3+5} = 0.3^2 \\\\ \\text{(b) } &\\left[(-\\tfrac{3}{2})^{-4}\\right]^2 \\!\\cdot \\left[(-\\tfrac{3}{2})^2\\right]^3 = (-\\tfrac{3}{2})^{-8+6} = (-\\tfrac{2}{3})^2 \\\\ \\text{(c) } &\\frac{1.4^3 \\cdot 1.4^4}{1.4^{-2}} = \\frac{1.4^7}{1.4^{-2}} = 1.4^{7-(-2)} = 1.4^9\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'giving one point four to the ninth!',
          afterClip: true,
          youTry: {
            label: '4.6 You Try 1 · Simplify each expression as a single power with a positive exponent',
            prompt: 'Apply the Product, Quotient, and Power of a Power laws carefully — watch double negatives when subtracting negative exponents!',
            math: '\\begin{aligned}\\text{(a) } &0.8^2 \\cdot 0.8^{-7} \\qquad\\quad \\text{(b) } \\left[(-\\tfrac{4}{5})^2\\right]^{-3} \\div \\left[(-\\tfrac{4}{5})^4\\right]^{-5} \\\\ \\text{(c) } &\\frac{(1.5^{-3})^{-5}}{1.5^{-5}} \\qquad\\quad \\text{(d) } \\frac{9^{\\frac{5}{4}} \\cdot 9^{-\\frac{1}{4}}}{9^{\\frac{3}{4}}}\\end{aligned}',
            tip: 'In (b), −6 − (−20) = +14. In (c), 15 − (−5) = +20. In (d), 5/4 + (−1/4) = 4/4 = 1, then 1 − 3/4 = 1/4.',
            answer: '(a) 1 / 0.8⁵ (or (5/4)⁵), (b) (−4/5)¹⁴, (c) 1.5²⁰, and (d) 9^(1/4).',
            answerMath: '\\begin{aligned}\\text{(a) } &0.8^{-5} = \\frac{1}{0.8^5} = \\left(\\frac{5}{4}\\right)^5 \\qquad \\text{(b) } \\left(-\\frac{4}{5}\\right)^{-6-(-20)} = \\left(-\\frac{4}{5}\\right)^{14} \\\\ \\text{(c) } &1.5^{15-(-5)} = 1.5^{20} \\qquad\\qquad \\text{(d) } 9^{\\frac{4}{4}-\\frac{3}{4}} = 9^{\\frac{1}{4}}\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 4.6 · Example 2: simplifying multi-variable expressions',
      roadmapLabel: '4.6 Ex 2 · Group matching bases & finish with positive exponents',
      spoken: 'When an expression mixes numbers, x, and y, group each matching base into its own little column! Look at Example two part A: x cubed y squared times x squared y to the negative four. Pair the x terms to get x to the three plus two equals x to the fifth, and pair the y terms to get y to the two plus negative four equals y to the negative two. One final polish: never leave a negative exponent in your final answer — move y to the negative two downstairs as y squared, giving x to the fifth over y squared! Now look at part B: ten a to the fifth b cubed divided by two a squared b to the negative two. Split into three mini-fractions: ten over two is five, a to the five minus two is a cubed, and b to the three minus negative two is b to the fifth — giving five a cubed b to the fifth!',
      breaths: [
        ['giving x to the fifth over y squared!', 1400],
      ],
      notes: [
        {
          phrase: 'x to the fifth over y squared',
          label: '4.6 Ex 2(a) · Group x’s & y’s, Move Negative Exponent Down',
          math: '(x^3 y^2)(x^2 y^{-4}) = x^{3+2} y^{2+(-4)} = x^5 y^{-2} = \\frac{x^5}{y^2}',
        },
        {
          phrase: 'five a cubed b to the fifth',
          label: '4.6 Ex 2(b) · Split Numbers, a’s, and b’s',
          math: '\\begin{aligned}\\frac{10 a^5 b^3}{2 a^2 b^{-2}} &= \\left(\\frac{10}{2}\\right)\\!\\left(\\frac{a^5}{a^2}\\right)\\!\\left(\\frac{b^3}{b^{-2}}\\right) \\\\ &= 5 a^{5-2} b^{3-(-2)} = 5 a^3 b^5\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'giving five a cubed b to the fifth!',
          afterClip: true,
          youTry: {
            label: '4.6 You Try 2 · Simplify using positive exponents only',
            prompt: 'Group matching bases, reduce coefficients in (b), and rewrite any negative exponent in the denominator.',
            math: '\\text{(a) } m^4 n^{-2} \\cdot m^2 n^3 \\qquad\\qquad \\text{(b) } \\frac{6x^4 y^{-3}}{14 x y^2}',
            tip: 'In (b), 6/14 reduces to 3/7, and y^(−3 − 2) = y^(−5) moves to the denominator as y⁵.',
            answer: '(a) m⁶n, and (b) 3x³ / (7y⁵).',
            answerMath: '\\begin{aligned}\\text{(a) } &m^{4+2} n^{-2+3} = m^6 n \\\\ \\text{(b) } &\\left(\\frac{6}{14}\\right) x^{4-1} y^{-3-2} = \\frac{3}{7} x^3 y^{-5} = \\frac{3x^3}{7y^5}\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 4.6 · Example 3: fractional & negative exponents together',
      roadmapLabel: '4.6 Ex 3 · Simplify inside brackets BEFORE applying outer powers',
      spoken: 'Now let us tackle the toughest-looking questions in Section four point six — they become super calm when you follow one rule: simplify INSIDE the brackets first before distributing an outside exponent! In part A, eight a cubed b to the sixth all to the one third distributes one third to EVERY factor — including the coefficient eight! Eight to the one third is cube root of eight, which is two — NOT eight divided by three! — giving two a b squared. In part B, add fractional exponents on x: three halves plus one half equals four halves, or x squared, times y to the one, giving x squared y. In part D, look at one hundred a over twenty five a to the fifth b to the negative one half, all to the one half. Clean the inside FIRST: one hundred over twenty five is four, a over a to the fifth leaves a to the fourth on bottom, and b to the negative one half flips upstairs as b to the positive one half! NOW apply the outer one half power: square root of four is two, one half times one half is one fourth on b, and four times one half is two on a — leaving two b to the one fourth over a squared!',
      breaths: [
        ['before distributing an outside exponent!', 1300],
        ['giving two a b squared.', 1350],
        ['Clean the inside FIRST', 1200],
      ],
      notes: [
        {
          phrase: 'giving two a b squared',
          label: '4.6 Ex 3(a) & (b) · Distribute Exponent to Coefficients Too!',
          math: '\\begin{aligned}(8a^3 b^6)^{\\frac{1}{3}} &= 8^{\\frac{1}{3}} a^{3\\cdot\\frac{1}{3}} b^{6\\cdot\\frac{1}{3}} = 2ab^2 \\\\ (x^{\\frac{3}{2}} y^2)(x^{\\frac{1}{2}} y^{-1}) &= x^{\\frac{3}{2}+\\frac{1}{2}} y^{2-1} = x^2 y\\end{aligned}',
        },
        {
          phrase: 'two b to the one fourth over a squared',
          label: '4.6 Ex 3(d) · Simplify Inside First, Then Apply Outer 1/2',
          math: '\\begin{aligned}\\left(\\frac{100a}{25a^5 b^{-\\frac{1}{2}}}\\right)^{\\frac{1}{2}} &= \\left(\\frac{4 b^{\\frac{1}{2}}}{a^4}\\right)^{\\frac{1}{2}} \\\\ &= \\frac{4^{\\frac{1}{2}} b^{\\frac{1}{2}\\cdot\\frac{1}{2}}}{a^{4\\cdot\\frac{1}{2}}} = \\frac{2 b^{\\frac{1}{4}}}{a^2}\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'leaving two b to the one fourth over a squared!',
          afterClip: true,
          youTry: {
            label: '4.6 You Try 3 · Simplify with positive exponents only',
            prompt: 'Simplify each rational-exponent expression completely. In (b), simplify inside the brackets BEFORE applying the outer 1/2 power!',
            math: '\\text{(a) } \\frac{12 x^{-5} y^{\\frac{5}{2}}}{3 x^{\\frac{1}{2}} y^{-\\frac{1}{2}}} \\qquad\\qquad \\text{(b) } \\left(\\frac{50 x^2 y^4}{2 x^4 y^7}\\right)^{\\frac{1}{2}}',
            tip: 'In (a), −5 − 1/2 = −11/2 (moves to bottom) and 5/2 − (−1/2) = 6/2 = 3. In (b), inside simplifies to 25 / (x²y³)!',
            answer: '(a) 4y³ / x^(11/2), and (b) 5 / (x y^(3/2)).',
            answerMath: '\\begin{aligned}\\text{(a) } &4 x^{-5-\\frac{1}{2}} y^{\\frac{5}{2}-(-\\frac{1}{2})} = 4 x^{-\\frac{11}{2}} y^3 = \\frac{4 y^3}{x^{\\frac{11}{2}}} \\\\ \\text{(b) } &\\left(\\frac{25}{x^2 y^3}\\right)^{\\frac{1}{2}} = \\frac{\\sqrt{25}}{x^1 y^{\\frac{3}{2}}} = \\frac{5}{x y^{\\frac{3}{2}}}\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'practice',
      heading: 'Try one yourself · Apply the exponent laws',
      roadmapLabel: 'Practice · Simplify (8a³b⁶)^(1/3) style problem',
      prompt: 'Simplify (2x³)² / x⁴ and write your answer with a positive exponent.',
      practice: {
        skill: 'ch4.exp.laws',
        given: '\\frac{(2x^3)^2}{x^4}',
        label: 'Simplified expression',
        placeholder: 'e.g. 4x^2',
        chips: ['x', '^'],
        grader: {
          type: 'power-expr',
          expected: '4x^2',
          correctMsg: 'Spot on! (2x³)² = 2²·x⁶ = 4x⁶, and 4x⁶ / x⁴ = 4x².',
        },
        hints: [
          'Remember to square BOTH the coefficient 2 AND x³: (2x³)² = 2² · x^(3·2) = 4x⁶.',
          'Now subtract exponents: 4x^(6 − 4) = 4x².',
        ],
        solution: 'Apply Power of a Product to the numerator, then apply the Quotient Rule.',
        solutionMath: '\\frac{(2x^3)^2}{x^4} = \\frac{2^2 x^6}{x^4} = 4x^{6-4} = 4x^2',
      },
    },
  ],
});
