'use strict';

// Dynamic backwards-constructed question templates for Chapter 4 · Roots and Powers (9 skills).
(function (MM) {
  // ── 4.2–4.3 · Radicals ─────────────────────────────────────────────────────

  MM.defineQuestionTemplate({
    id: 'ch4.rad.classify',
    unit: 'ch4',
    lesson: 'ch4-radicals',
    section: '4.2',
    skill: 'ch4.rad.classify',
    skillLabel: 'Classify rational vs. irrational',
    generate(rng) {
      const items = [
        { expr: '\\sqrt{49}', ans: 'rat', why: '√49 = 7, which is an integer (rational).' },
        { expr: '\\sqrt{18}', ans: 'irr', why: '18 is not a perfect square, so √18 is non-terminating and non-repeating (irrational).' },
        { expr: '\\sqrt[3]{27}', ans: 'rat', why: '∛27 = 3, an exact integer (rational).' },
        { expr: '\\sqrt[3]{12}', ans: 'irr', why: '12 is not a perfect cube, so ∛12 is irrational.' },
        { expr: '\\frac{-7}{4}', ans: 'rat', why: 'It is a ratio of two integers, so it is rational.' },
        { expr: '0.\\overline{36}', ans: 'rat', why: 'Every repeating decimal can be written as a fraction (36/99 = 4/11), so it is rational.' },
      ];
      const pick = rng.pick(items);
      return {
        prompt: 'Classify this real number as rational or irrational.',
        given: pick.expr,
        options: [
          { id: 'rat', label: 'Rational number (ℚ)' },
          { id: 'irr', label: 'Irrational number (ℚ̄)' },
        ],
        grader: { type: 'multiple-choice', expected: pick.ans, correctMsg: `Correct! ${pick.why}` },
        hints: ['Can it be simplified to an integer, fraction, or terminating/repeating decimal?'],
        solution: pick.why,
        solutionMath: pick.expr,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch4.rad.to-mixed',
    unit: 'ch4',
    lesson: 'ch4-radicals',
    section: '4.3',
    skill: 'ch4.rad.to-mixed',
    skillLabel: 'Simplify entire radical to mixed',
    generate(rng) {
      const k = rng.pick([2, 3, 4, 5, 6, 7]);
      const r = rng.pick([2, 3, 5, 6, 7]);
      const n = k * k * r;
      return {
        prompt: `Write √${n} in simplest mixed radical form (type e.g. ${k}sqrt(${r})).`,
        given: `\\sqrt{${n}}`,
        label: 'Simplest mixed radical',
        placeholder: 'e.g. 6sqrt(2)',
        chips: ['sqrt(', ')'],
        grader: {
          type: 'radical',
          expected: `${k}*sqrt(${r})`,
          requireMixed: true,
          maxRadicand: r,
          correctMsg: `Spot on! √${n} = √(${k * k} · ${r}) = ${k}√${r}.`,
        },
        hints: [`Look for the largest perfect square dividing ${n}.`, `${n} = ${k * k} × ${r}, and √${k * k} = ${k}.`],
        solution: `Factor out the perfect square ${k * k}.`,
        solutionMath: `\\sqrt{${n}} = \\sqrt{${k * k} \\cdot ${r}} = ${k}\\sqrt{${r}}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch4.rad.to-entire',
    unit: 'ch4',
    lesson: 'ch4-radicals',
    section: '4.3',
    skill: 'ch4.rad.to-entire',
    skillLabel: 'Convert mixed radical to entire',
    generate(rng) {
      const k = rng.pick([2, 3, 4, 5, 6]);
      const r = rng.pick([2, 3, 5, 6, 7]);
      const n = k * k * r;
      return {
        prompt: `Write ${k}√${r} as an entire radical (type e.g. sqrt(${n})).`,
        given: `${k}\\sqrt{${r}}`,
        label: 'Entire radical',
        placeholder: 'e.g. sqrt(45)',
        chips: ['sqrt(', ')'],
        grader: {
          type: 'radical',
          expected: `sqrt(${n})`,
          requireEntire: true,
          correctMsg: `Correct! ${k}√${r} = √(${k}² · ${r}) = √${n}.`,
        },
        hints: [`Square the outside number ${k} to bring it inside the square root.`, `${k}² × ${r} = ${k * k} × ${r} = ${n}.`],
        solution: 'Square the coefficient and multiply by the radicand.',
        solutionMath: `${k}\\sqrt{${r}} = \\sqrt{${k}^2 \\cdot ${r}} = \\sqrt{${n}}`,
      };
    },
  });

  // ── 4.4–4.5 · Fractional & Negative Exponents ──────────────────────────────

  MM.defineQuestionTemplate({
    id: 'ch4.exp.frac-eval',
    unit: 'ch4',
    lesson: 'ch4-exponents',
    section: '4.4',
    skill: 'ch4.exp.frac-eval',
    skillLabel: 'Evaluate fractional exponent mentally',
    generate(rng) {
      const bank = [
        { base: 8, num: 2, den: 3, root: 2, ans: 4 },
        { base: 27, num: 2, den: 3, root: 3, ans: 9 },
        { base: 16, num: 3, den: 4, root: 2, ans: 8 },
        { base: 16, num: 3, den: 2, root: 4, ans: 64 },
        { base: 25, num: 3, den: 2, root: 5, ans: 125 },
        { base: 64, num: 2, den: 3, root: 4, ans: 16 },
        { base: 32, num: 2, den: 5, root: 2, ans: 4 },
        { base: 81, num: 3, den: 4, root: 3, ans: 27 },
      ];
      const p = rng.pick(bank);
      return {
        prompt: 'Evaluate without a calculator.',
        given: `${p.base}^{${p.num}/${p.den}}`,
        label: 'Exact value',
        placeholder: 'e.g. 9',
        chips: [],
        grader: { type: 'numeric', expected: p.ans, correctMsg: `Spot on! Root first gives ${p.root}, then ${p.root}^${p.num} = ${p.ans}.` },
        hints: [`Denominator ${p.den} is the root: ${p.den}th root of ${p.base} is ${p.root}.`, `Raise ${p.root} to the power ${p.num}.`],
        solution: 'Take the root first, then apply the numerator exponent.',
        solutionMath: `${p.base}^{${p.num}/${p.den}} = (\\sqrt[${p.den}]{${p.base}})^{${p.num}} = ${p.root}^{${p.num}} = ${p.ans}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch4.exp.neg-frac',
    unit: 'ch4',
    lesson: 'ch4-exponents',
    section: '4.5',
    skill: 'ch4.exp.neg-frac',
    skillLabel: 'Evaluate negative exponent',
    generate(rng) {
      const a = rng.pick([2, 3, 4, 5]);
      const b = rng.pick([2, 3, 4, 5].filter((v) => MM.gcd(a, v) === 1));
      const n = rng.pick([2, 3]);
      const num = Math.pow(b, n);
      const den = Math.pow(a, n);
      return {
        prompt: 'Evaluate as an exact simplified fraction.',
        given: `\\left(\\frac{${a}}{${b}}\\right)^{-${n}}`,
        label: 'Exact fraction',
        placeholder: 'e.g. 27/8',
        chips: ['/'],
        grader: { type: 'fraction', numerator: num, denominator: den, requireSimplified: true, correctMsg: `Exact! Flip to (${b}/${a})^${n} = ${num}/${den}.` },
        hints: [`A negative exponent flips the fraction: (${b}/${a})^${n}.`, `Raise both ${b} and ${a} to the power ${n}.`],
        solution: 'Take the reciprocal of the base and make the exponent positive.',
        solutionMath: `\\left(\\frac{${a}}{${b}}\\right)^{-${n}} = \\left(\\frac{${b}}{${a}}\\right)^{${n}} = \\frac{${num}}{${den}}`,
      };
    },
  });

  // ── 4.6 · Exponent Laws ────────────────────────────────────────────────────

  MM.defineQuestionTemplate({
    id: 'ch4.laws.combine',
    unit: 'ch4',
    lesson: 'ch4-exponent-laws',
    section: '4.6',
    skill: 'ch4.laws.combine',
    skillLabel: 'Combine exponents (product & quotient)',
    generate(rng) {
      const e1 = rng.int(2, 6);
      const e2 = rng.int(-6, -2);
      const e3 = rng.int(-4, 3);
      const net = e1 + e2 - e3;
      const expStr = net === 0 ? '1' : net > 0 ? (net === 1 ? 'x' : `x^${net}`) : (net === -1 ? '1/x' : `1/x^${Math.abs(net)}`);
      const texAns = net === 0 ? '1' : net > 0 ? (net === 1 ? 'x' : `x^{${net}}`) : (net === -1 ? '\\frac{1}{x}' : `\\frac{1}{x^{${Math.abs(net)}}}`);
      return {
        prompt: 'Simplify and write your answer using positive exponents only.',
        given: `\\frac{x^{${e1}} \\cdot x^{${e2}}}{x^{${e3}}}`,
        label: 'Simplified form',
        placeholder: 'e.g. x^3 or 1/x^2',
        chips: ['x', '^', '/'],
        grader: {
          type: 'power-expr',
          expected: expStr,
          requirePositiveExponents: true,
          correctMsg: `Spot on! ${e1} + (${e2}) − (${e3}) = ${net}.`,
        },
        hints: [`Numerator exponent: ${e1} + (${e2}) = ${e1 + e2}.`, `Subtract bottom exponent: ${e1 + e2} − (${e3}) = ${net}.`],
        solution: 'Apply product law on top, quotient law for the fraction, and rewrite any negative exponent.',
        solutionMath: `x^{${e1} + (${e2}) - (${e3})} = x^{${net}} = ${texAns}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch4.laws.power-of-prod',
    unit: 'ch4',
    lesson: 'ch4-exponent-laws',
    section: '4.6',
    skill: 'ch4.laws.power-of-prod',
    skillLabel: 'Power of a product with fractional exponent',
    generate(rng) {
      const coeffBase = rng.pick([2, 3, 4, 5]);
      const c = coeffBase * coeffBase;
      const p1 = rng.pick([2, 4, 6, 8]);
      const p2 = rng.pick([-6, -4, -2]);
      const half1 = p1 / 2;
      const half2 = Math.abs(p2) / 2;
      const expStr = `${coeffBase}*x^${half1}/y^${half2}`;
      const yTex = half2 === 1 ? 'y' : `y^{${half2}}`;
      const xTex = half1 === 1 ? 'x' : `x^{${half1}}`;
      return {
        prompt: 'Simplify and express with positive exponents only.',
        given: `\\left(${c}x^{${p1}}y^{${p2}}\\right)^{1/2}`,
        label: 'Simplified form',
        placeholder: 'e.g. 3x^2/y',
        chips: ['x', 'y', '^', '/'],
        grader: {
          type: 'power-expr',
          expected: expStr,
          requirePositiveExponents: true,
          correctMsg: `Awesome! √${c} = ${coeffBase}, x^(${p1}/2) = x^${half1}, y^(${p2}/2) = 1/${yTex}.`,
        },
        hints: [`Apply the 1/2 exponent to ${c}, x^${p1}, and y^${p2}.`, `√${c} = ${coeffBase}, and move the negative y-exponent to the denominator.`],
        solution: 'Distribute 1/2 to each factor and rewrite negative exponents in the denominator.',
        solutionMath: `${c}^{1/2} x^{${half1}} y^{-${half2}} = \\frac{${coeffBase}${xTex}}{${yTex}}`,
      };
    },
  });
})(window.MM);
