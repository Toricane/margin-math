'use strict';

// Chapter 4 · Lecture 2 · Sections 4.4–4.5 · Fractional & Negative Exponents
MM.defineLesson({
  id: 'ch4-exponents',
  unit: 'ch4',
  lectureNum: 2,
  section: '4.4–4.5',
  chapterLabel: 'Chapter 4 · Sections 4.4–4.5',
  title: 'Fractional & Negative Exponents',
  shortTitle: 'Fractional & Negative Exponents',
  tagline: 'Understand why unit-fraction exponents are roots, decode m/n as Power over Root, and flip negative exponents cleanly into reciprocals.',
  blocks: [
    {
      type: 'beat',
      heading: 'Section 4.4 · Example 1: why x^(1/n) means the n-th root',
      roadmapLabel: '4.4 Intro & Ex 1 · Unit-fraction exponents without a calculator',
      spoken: 'Why does an exponent of one half mean square root? Use the product law you already know: five to the one half times five to the one half adds exponents to give five to the one, which is five! And what number multiplied by itself gives five? The square root of five! In general, x to the one over n ALWAYS means the n-th root of x. Let us evaluate Example one without a calculator: twenty seven to the one third is cube root of twenty seven, which is three. Zero point four nine to the one half is square root of zero point four nine, which is zero point seven since zero point seven times zero point seven is zero point four nine. Negative sixty four to the one third is cube root of negative sixty four, which is negative four. And four ninths to the one half takes the square root of top and bottom to give two thirds!',
      breaths: [
        ['the n-th root of x.', 1350],
        ['which is zero point seven', 1200],
      ],
      notes: [
        {
          phrase: 'the n-th root of x',
          label: 'Why x^(1/n) = ⁿ√x',
          math: '\\begin{aligned}5^{\\frac{1}{2}} \\cdot 5^{\\frac{1}{2}} &= 5^{\\frac{1}{2}+\\frac{1}{2}} = 5^1 \\implies 5^{\\frac{1}{2}} = \\sqrt{5} \\\\ x^{\\frac{1}{n}} &= \\sqrt[n]{x}\\end{aligned}',
        },
        {
          phrase: 'give two thirds',
          label: '4.4 Ex 1 · Evaluate Without a Calculator',
          math: '\\begin{aligned}27^{\\frac{1}{3}} &= \\sqrt[3]{27} = 3, \\qquad 0.49^{\\frac{1}{2}} = \\sqrt{0.49} = 0.7 \\\\ (-64)^{\\frac{1}{3}} &= \\sqrt[3]{-64} = -4, \\qquad \\left(\\tfrac{4}{9}\\right)^{\\frac{1}{2}} = \\tfrac{\\sqrt{4}}{\\sqrt{9}} = \\tfrac{2}{3}\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'to give two thirds!',
          afterClip: true,
          youTry: {
            label: '4.4 You Try 1 · Evaluate each power without a calculator',
            prompt: 'Rewrite each unit-fraction exponent as a radical and evaluate mentally.',
            math: '\\text{(a) } 1000^{\\frac{1}{3}} \\quad \\text{(b) } 0.25^{\\frac{1}{2}} \\quad \\text{(c) } (-8)^{\\frac{1}{3}} \\quad \\text{(d) } \\left(\\frac{16}{81}\\right)^{\\frac{1}{4}}',
            tip: 'Remember: 0.5 × 0.5 = 0.25, (−2)³ = −8, 2⁴ = 16, and 3⁴ = 81.',
            answer: '(a) 10, (b) 0.5, (c) −2, and (d) 2/3.',
            answerMath: '\\begin{aligned}\\text{(a) } \\sqrt[3]{1000} &= 10, \\qquad \\text{(b) } \\sqrt{0.25} = 0.5 \\\\ \\text{(c) } \\sqrt[3]{-8} &= -2, \\qquad \\text{(d) } \\frac{\\sqrt[4]{16}}{\\sqrt[4]{81}} = \\frac{2}{3}\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 4.4 · Examples 2 & 3: rational exponents (Power / Root)',
      roadmapLabel: '4.4 Ex 2 & 3 · Tree rule: Power on top, Root on bottom',
      spoken: 'Now what if the numerator is bigger than one, like x to the m over n? Picture a tree: the POWER sits up top in the branches, and the ROOT sits down at the bottom underground! So x to the m over n can be written two equivalent ways: the n-th root of x to the m, OR the n-th root of x all raised to the m. In Example two, forty to the two thirds becomes cube root of forty squared OR cube root of forty all squared; backwards, square root of three to the five has an invisible root index of two, so it equals three to the five halves! When evaluating WITHOUT a calculator in Example three, ALWAYS take the root FIRST to shrink the number before raising to the power! Zero point zero four to the three halves: square root of zero point zero four is zero point two, cubed gives zero point zero zero eight. Twenty seven to the four thirds: cube root of twenty seven is three, to the fourth gives eighty one. And for a decimal exponent like negative thirty two to the zero point four, convert zero point four into two fifths first: fifth root of negative thirty two is negative two, squared gives positive four!',
      breaths: [
        ['down at the bottom underground!', 1300],
        ['three to the five halves!', 1400],
        ['shrink the number before raising to the power!', 1300],
      ],
      notes: [
        {
          phrase: 'three to the five halves',
          label: '4.4 Ex 2 · Power (top) / Root (bottom)',
          math: '\\begin{aligned}x^{\\frac{\\textcolor{#d1435b}{m}}{\\textcolor{#2356d4}{n}}} &= \\sqrt[\\textcolor{#2356d4}{n}]{x^{\\textcolor{#d1435b}{m}}} = \\left(\\sqrt[\\textcolor{#2356d4}{n}]{x}\\right)^{\\textcolor{#d1435b}{m}} \\\\ 40^{\\frac{2}{3}} &= \\sqrt[3]{40^2} = (\\sqrt[3]{40})^2, \\qquad \\sqrt{3^5} = 3^{\\frac{5}{2}}\\end{aligned}',
        },
        {
          phrase: 'squared gives positive four',
          label: '4.4 Ex 3 · Take the Root FIRST!',
          math: '\\begin{aligned}(0.04)^{\\frac{3}{2}} &= (\\sqrt{0.04})^3 = (0.2)^3 = 0.008 \\\\ 27^{\\frac{4}{3}} &= (\\sqrt[3]{27})^4 = 3^4 = 81 \\\\ (-32)^{0.4} &= (-32)^{\\frac{2}{5}} = (\\sqrt[5]{-32})^2 = (-2)^2 = 4\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'gives positive four!',
          afterClip: true,
          youTry: {
            label: '4.4 You Try 2 · Convert between radical form and exponent form',
            prompt: '(a) Write 26^(2/5) in radical form in 2 ways. (b) Write √(6⁵) and (∜19)³ in exponent form.',
            math: '\\text{(a) } 26^{\\frac{2}{5}} \\qquad\\qquad \\text{(b) } \\sqrt{6^5}, \\quad (\\sqrt[4]{19})^3',
            tip: 'Remember: a square root with no printed number has an invisible index of 2!',
            answer: '(a) ⁵√(26²) or (⁵√26)²; (b) 6^(5/2) and 19^(3/4).',
            answerMath: '\\begin{aligned}\\text{(a) } 26^{\\frac{2}{5}} &= \\sqrt[5]{26^2} \\;\\text{ or }\\; (\\sqrt[5]{26})^2 \\\\ \\text{(b) } \\sqrt{6^5} &= 6^{\\frac{5}{2}}, \\qquad (\\sqrt[4]{19})^3 = 19^{\\frac{3}{4}}\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 4.5 · Examples 1 & 2: negative exponents mean reciprocal',
      roadmapLabel: '4.5 Ex 1 & 2 · Flip FIRST, Root SECOND, Power THIRD',
      spoken: 'Here is the biggest trap in Chapter four: a negative exponent does NOT make the answer negative! A negative exponent simply means take the RECIPROCAL — flip the base across the fraction bar — and then the exponent turns positive! Look at Example one: three to the negative two flips to one over three squared, which is positive one ninth. Negative three fourths to the negative three flips the fraction to negative four thirds — keeping the minus sign on the base! — cubed gives negative sixty four twenty sevenths. And zero point three to the negative four first rewrites zero point three as three tenths, flips to ten thirds to the fourth, giving ten thousand over eighty one. In Example two, combine negative and fractional exponents in three calm steps: Flip FIRST, Root SECOND, Power THIRD! Eight to the negative two thirds flips to one over eight to the two thirds; cube root of eight is two, squared gives one fourth. Nine sixteenths to the negative three halves flips to sixteen ninths to the three halves; square root gives four thirds, cubed gives sixty four twenty sevenths!',
      breaths: [
        ['turns positive!', 1300],
        ['ten thousand over eighty one.', 1400],
        ['Flip FIRST, Root SECOND, Power THIRD!', 1300],
      ],
      notes: [
        {
          phrase: 'ten thousand over eighty one',
          label: '4.5 Ex 1 · Flip Base & Make Exponent Positive',
          math: '\\begin{aligned}3^{-2} &= \\frac{1}{3^2} = \\frac{1}{9}, \\qquad \\left(-\\frac{3}{4}\\right)^{-3} = \\left(-\\frac{4}{3}\\right)^3 = -\\frac{64}{27} \\\\ 0.3^{-4} &= \\left(\\frac{3}{10}\\right)^{-4} = \\left(\\frac{10}{3}\\right)^4 = \\frac{10\\,000}{81}\\end{aligned}',
        },
        {
          phrase: 'sixty four twenty sevenths',
          label: '4.5 Ex 2 · Flip → Root → Power',
          math: '\\begin{aligned}8^{-\\frac{2}{3}} &= \\frac{1}{(\\sqrt[3]{8})^2} = \\frac{1}{2^2} = \\frac{1}{4} \\\\ \\left(\\frac{9}{16}\\right)^{-\\frac{3}{2}} &= \\left(\\frac{16}{9}\\right)^{\\frac{3}{2}} = \\left(\\frac{4}{3}\\right)^3 = \\frac{64}{27}\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'sixty four twenty sevenths!',
          afterClip: true,
          youTry: {
            label: '4.5 You Try 1 · Evaluate each negative-exponent power',
            prompt: 'Flip each base to make the exponent positive, then evaluate as an exact fraction.',
            math: '\\text{(a) } 7^{-2} \\qquad \\text{(b) } \\left(\\frac{10}{3}\\right)^{-3} \\qquad \\text{(c) } (-15)^{-3}',
            tip: 'Keep the negative sign inside the base for (c): (−1/15)³ stays negative because 3 is odd.',
            answer: '(a) 1/49, (b) 27/1000, and (c) −1/3375.',
            answerMath: '\\begin{aligned}\\text{(a) } \\frac{1}{7^2} &= \\frac{1}{49}, \\qquad \\text{(b) } \\left(\\frac{3}{10}\\right)^3 = \\frac{27}{1000} \\\\ \\text{(c) } \\left(-\\frac{1}{15}\\right)^3 &= -\\frac{1}{3375}\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'pauseLab',
      heading: 'Pause & think · Order of moves on (4/25)^(−3/2)',
      roadmapLabel: 'Pause & Think · Flip → Root → Power',
      prompt: 'Predict the exact value of (4/25)^(−3/2), then step through all three moves.',
      spec: {
        prediction: {
          question: 'What is the exact value of (4/25)^(−3/2) without a calculator?',
          options: [
            { id: '125_8', label: '125 / 8', correct: true },
            { id: 'neg', label: '−125 / 8' },
            { id: '8_125', label: '8 / 125' },
          ],
          explanation: 'The negative exponent flips 4/25 into 25/4 (staying positive!), square root gives 5/2, and cubing gives 125/8.',
        },
        visual: {
          type: 'algebra-steps',
          steps: [
            { label: '1. Flip the base (negative exponent)', math: '\\left(\\frac{4}{25}\\right)^{-\\frac{3}{2}} = \\left(\\frac{25}{4}\\right)^{\\frac{3}{2}}', note: 'The answer stays positive — negative exponent only flips.' },
            { label: '2. Take the square root (denominator = 2)', math: '= \\left(\\sqrt{\\frac{25}{4}}\\right)^3 = \\left(\\frac{5}{2}\\right)^3', note: 'Root first keeps numbers tiny!' },
            { label: '3. Cube numerator & denominator', math: '= \\frac{5^3}{2^3} = \\frac{125}{8}', note: 'Exact fraction in lowest terms.' },
          ],
        },
      },
    },

    {
      type: 'practice',
      heading: 'Try one yourself · Negative rational exponent (4.5 You Try 2)',
      roadmapLabel: 'Practice · Evaluate 16^(−5/4)',
      prompt: 'Evaluate 16^(−5/4) without a calculator and enter your answer as an exact fraction.',
      practice: {
        skill: 'ch4.exp.negfrac',
        given: '16^{-\\frac{5}{4}}',
        label: 'Exact value',
        placeholder: 'e.g. 1/32',
        chips: ['/'],
        grader: {
          type: 'numeric',
          expected: 1 / 32,
          tol: 0.0001,
          correctMsg: 'Spot on! Flip → 1 / 16^(5/4), fourth root of 16 is 2, and 2⁵ = 32 → 1/32.',
        },
        hints: [
          'Step 1 (Flip): 16^(−5/4) = 1 / 16^(5/4).',
          'Step 2 (Root): ∜16 = 2. Step 3 (Power): 2⁵ = 32 → 1/32.',
        ],
        solution: 'Flip the base, take the fourth root of 16, then raise to the 5th power.',
        solutionMath: '16^{-\\frac{5}{4}} = \\frac{1}{(\\sqrt[4]{16})^5} = \\frac{1}{2^5} = \\frac{1}{32}',
      },
    },
  ],
});
