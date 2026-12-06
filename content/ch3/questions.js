'use strict';

// Dynamic backwards-constructed question templates for Chapter 3 · Factors and Products (9 skills).
(function (MM) {
  const signTerm = (c, v = '') => (c === 0 ? '' : (c > 0 ? `+ ${c === 1 && v ? '' : c}${v}` : `- ${Math.abs(c) === 1 && v ? '' : Math.abs(c)}${v}`));

  // ── 3.1–3.3 · Prime Factorization, GCF, LCM & Common Factors ───────────────

  MM.defineQuestionTemplate({
    id: 'ch3.gcf.numbers',
    unit: 'ch3',
    lesson: 'ch3-gcf-common',
    section: '3.1',
    skill: 'ch3.gcf.numbers',
    skillLabel: 'Find GCF of two whole numbers',
    generate(rng) {
      const g = rng.pick([4, 6, 8, 9, 12, 14, 15, 18]);
      const p1 = rng.pick([2, 3, 5]);
      const p2 = rng.pick([4, 5, 7].filter((x) => MM.gcd(x, p1) === 1));
      const a = g * p1;
      const b = g * p2;
      return {
        prompt: `Find the Greatest Common Factor (GCF) of ${a} and ${b}.`,
        label: 'GCF',
        placeholder: 'e.g. 12',
        chips: [],
        grader: { type: 'numeric', expected: g, correctMsg: `Spot on! Both ${a} = ${g}×${p1} and ${b} = ${g}×${p2} share ${g}.` },
        hints: [`Break ${a} and ${b} into prime factors.`, `Multiply the shared prime factors with the lowest exponent.`],
        solution: 'Find the highest integer dividing both numbers evenly.',
        solutionMath: `\\text{GCF}(${a}, ${b}) = ${g}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch3.lcm.numbers',
    unit: 'ch3',
    lesson: 'ch3-gcf-common',
    section: '3.1',
    skill: 'ch3.lcm.numbers',
    skillLabel: 'Find LCM of two whole numbers',
    generate(rng) {
      const g = rng.pick([2, 3, 4, 6]);
      const p1 = rng.pick([2, 3, 5]);
      const p2 = rng.pick([3, 4, 5, 7].filter((x) => MM.gcd(x, p1) === 1));
      const a = g * p1;
      const b = g * p2;
      const lcm = g * p1 * p2;
      return {
        prompt: `Find the Least Common Multiple (LCM) of ${a} and ${b}.`,
        label: 'LCM',
        placeholder: 'e.g. 72',
        chips: [],
        grader: { type: 'numeric', expected: lcm, correctMsg: `Exact! LCM(${a}, ${b}) = ${lcm}.` },
        hints: [`Use prime factorization (or LCM = (a × b) / GCF).`, `GCF is ${g}, so compute (${a} × ${b}) / ${g}.`],
        solution: 'Multiply the highest power of every prime factor.',
        solutionMath: `\\text{LCM}(${a}, ${b}) = \\frac{${a} \\cdot ${b}}{${g}} = ${lcm}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch3.gcf.poly',
    unit: 'ch3',
    lesson: 'ch3-gcf-common',
    section: '3.3',
    skill: 'ch3.gcf.poly',
    skillLabel: 'Factor GCF from a polynomial',
    generate(rng) {
      const g = rng.pick([2, 3, 4, 5, 6]);
      const a = rng.pick([2, 3, 5]);
      const b = rng.pick([-5, -3, -2, 2, 3, 5].filter((x) => MM.gcd(Math.abs(x), a) === 1));
      const c1 = g * a;
      const c2 = g * b;
      return {
        prompt: 'Factor out the greatest common factor completely.',
        given: `${c1}x^2 ${signTerm(c2, 'x')}`,
        label: 'Factored form',
        placeholder: 'e.g. 4x(2x + 3)',
        chips: ['x', '(', ')', '+', '−'],
        grader: {
          type: 'factored-poly',
          expected: `${g}*x*(${a}*x + (${b}))`,
          minParens: 1,
          requireGcfOut: g,
          correctMsg: `Great job! GCF is ${g}x, giving ${g}x(${a}x ${signTerm(b)}).`,
        },
        hints: [`What is the GCF of ${c1} and ${Math.abs(c2)}?`, `Factor out ${g}x from both terms.`],
        solution: `Pull out ${g}x from each term.`,
        solutionMath: `${c1}x^2 ${signTerm(c2, 'x')} = ${g}x(${a}x ${signTerm(b)})`,
      };
    },
  });

  // ── 3.5–3.6 · Factoring Trinomials ─────────────────────────────────────────

  MM.defineQuestionTemplate({
    id: 'ch3.tri.monic',
    unit: 'ch3',
    lesson: 'ch3-trinomials',
    section: '3.5',
    skill: 'ch3.tri.monic',
    skillLabel: 'Factor x² + bx + c',
    generate(rng) {
      const r = rng.pick([-7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]);
      const s = rng.pick([-7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7].filter((v) => v !== -r));
      const b = r + s;
      const c = r * s;
      const tex = `x^2 ${signTerm(b, 'x')} ${signTerm(c)}`;
      return {
        prompt: 'Factor the trinomial completely.',
        given: tex,
        label: 'Factored form',
        placeholder: 'e.g. (x + 3)(x - 5)',
        chips: ['(', ')', 'x', '+', '−'],
        grader: {
          type: 'factored-poly',
          expected: `(x + (${r}))*(x + (${s}))`,
          minParens: 2,
          correctMsg: `Spot on! (${r})(${s}) = ${c} and ${r} + ${s} = ${b}.`,
        },
        hints: [
          `Find two integers that multiply to ${c} and add to ${b}.`,
          `Try ${r} and ${s}.`,
        ],
        solution: `Use r = ${r} and s = ${s} since their product is ${c} and sum is ${b}.`,
        solutionMath: `${tex} = (x ${signTerm(r)})(x ${signTerm(s)})`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch3.tri.decomp',
    unit: 'ch3',
    lesson: 'ch3-trinomials',
    section: '3.6',
    skill: 'ch3.tri.decomp',
    skillLabel: 'Factor ax² + bx + c (decomposition)',
    generate(rng) {
      const a = rng.pick([2, 3, 5]);
      const d = rng.pick([-4, -3, -2, -1, 1, 2, 3, 4].filter((v) => MM.gcd(Math.abs(v), a) === 1));
      const e = rng.pick([-5, -3, -2, -1, 1, 2, 3, 5]);
      // (a x + d)(x + e) = a x^2 + (a*e + d)x + d*e
      const b = a * e + d;
      const c = d * e;
      const tex = `${a}x^2 ${signTerm(b, 'x')} ${signTerm(c)}`;
      return {
        prompt: 'Factor the trinomial completely by decomposition.',
        given: tex,
        label: 'Factored form',
        placeholder: 'e.g. (2x + 1)(x + 3)',
        chips: ['(', ')', 'x', '+', '−'],
        grader: {
          type: 'factored-poly',
          expected: `(${a}*x + (${d}))*(x + (${e}))`,
          minParens: 2,
          correctMsg: `Nailed it! (${a}x ${signTerm(d)})(x ${signTerm(e)}).`,
        },
        hints: [
          `Compute a · c = ${a} × (${c}) = ${a * c}. Find two numbers multiplying to ${a * c} and adding to ${b}.`,
          `Split ${b}x into ${a * e}x ${signTerm(d, 'x')} and factor by grouping.`,
        ],
        solution: `Split the middle term into ${a * e}x ${signTerm(d, 'x')}, then group.`,
        solutionMath: `${tex} = (${a}x ${signTerm(d)})(x ${signTerm(e)})`,
      };
    },
  });

  // ── 3.7–3.8 · Special Factoring & Polynomial Products ──────────────────────

  MM.defineQuestionTemplate({
    id: 'ch3.special.diff-sq',
    unit: 'ch3',
    lesson: 'ch3-special-factoring',
    section: '3.8',
    skill: 'ch3.special.diff-sq',
    skillLabel: 'Factor Difference of Squares',
    generate(rng) {
      const p = rng.pick([1, 2, 3, 4, 5]);
      const q = rng.pick([2, 3, 4, 5, 6, 7, 9].filter((v) => MM.gcd(p, v) === 1));
      const a2 = p * p;
      const b2 = q * q;
      const tex = `${a2 === 1 ? '' : a2}x^2 - ${b2}`;
      const pStr = p === 1 ? '' : String(p);
      return {
        prompt: 'Factor this Difference of Squares completely.',
        given: tex,
        label: 'Factored form',
        placeholder: 'e.g. (3x - 5)(3x + 5)',
        chips: ['(', ')', 'x', '+', '−'],
        grader: {
          type: 'factored-poly',
          expected: `(${p}*x - ${q})*(${p}*x + ${q})`,
          minParens: 2,
          correctMsg: `Spot on! (${pStr}x − ${q})(${pStr}x + ${q}).`,
        },
        hints: [`Write as (${pStr}x)² − (${q})².`, `Apply a² − b² = (a − b)(a + b).`],
        solution: 'Apply a² − b² = (a − b)(a + b).',
        solutionMath: `${tex} = (${pStr}x - ${q})(${pStr}x + ${q})`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch3.special.gcf-diff',
    unit: 'ch3',
    lesson: 'ch3-special-factoring',
    section: '3.8',
    skill: 'ch3.special.gcf-diff',
    skillLabel: 'Multi-step factoring (GCF + special)',
    generate(rng) {
      const g = rng.pick([2, 3, 5]);
      const k = rng.pick([2, 3, 4, 5, 6]);
      const c = g * k * k;
      const tex = `${g}x^2 - ${c}`;
      return {
        prompt: 'Factor completely (remember to look for a GCF first!).',
        given: tex,
        label: 'Completely factored form',
        placeholder: 'e.g. 2(x - 4)(x + 4)',
        chips: ['(', ')', 'x', '+', '−'],
        grader: {
          type: 'factored-poly',
          expected: `${g}*(x - ${k})*(x + ${k})`,
          minParens: 2,
          requireGcfOut: g,
          correctMsg: `Perfect! Pull out ${g} first, then split x² − ${k * k}.`,
        },
        hints: [`First pull out the GCF of ${g}: ${g}(x² − ${k * k}).`, `Then factor x² − ${k * k} as a difference of squares.`],
        solution: `Factor out ${g}, then apply difference of squares.`,
        solutionMath: `${tex} = ${g}(x^2 - ${k * k}) = ${g}(x - ${k})(x + ${k})`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch3.special.pst',
    unit: 'ch3',
    lesson: 'ch3-special-factoring',
    section: '3.8',
    skill: 'ch3.special.pst',
    skillLabel: 'Factor Perfect Square Trinomial',
    generate(rng) {
      const k = rng.pick([-8, -7, -6, -5, -4, -3, 3, 4, 5, 6, 7, 8]);
      const b = 2 * k;
      const c = k * k;
      const tex = `x^2 ${signTerm(b, 'x')} + ${c}`;
      return {
        prompt: 'Factor this Perfect Square Trinomial completely.',
        given: tex,
        label: 'Factored form',
        placeholder: 'e.g. (x + 5)^2 or (x + 5)(x + 5)',
        chips: ['(', ')', 'x', '^2', '+', '−'],
        grader: {
          type: 'factored-poly',
          expected: `(x + (${k}))^2`,
          minParens: 2,
          correctMsg: `Spot on! (x ${signTerm(k)})².`,
        },
        hints: [`Check both ends: x² and ${c} = (${Math.abs(k)})².`, `Middle term is 2(${k})x = ${b}x.`],
        solution: 'Recognize a² ± 2ab + b² = (a ± b)².',
        solutionMath: `${tex} = (x ${signTerm(k)})^2`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch3.special.expand',
    unit: 'ch3',
    lesson: 'ch3-special-factoring',
    section: '3.7',
    skill: 'ch3.special.expand',
    skillLabel: 'Find coefficient in polynomial product',
    generate(rng) {
      const a = rng.pick([1, 2, 3]);
      const b = rng.pick([-4, -3, -2, 2, 3, 4]);
      const c = rng.pick([1, 2, 3]);
      const d = rng.pick([-5, -3, -2, 2, 3, 5]);
      // (a x + b)(c x + d) => middle x-coefficient is a*d + b*c
      const mid = a * d + b * c;
      const aS = a === 1 ? '' : String(a);
      const cS = c === 1 ? '' : String(c);
      return {
        prompt: `When you expand and simplify (${aS}x ${signTerm(b)})(${cS}x ${signTerm(d)}), what is the coefficient of the x term?`,
        label: 'Coefficient of x',
        placeholder: 'e.g. -5',
        chips: ['−'],
        grader: { type: 'numeric', expected: mid, correctMsg: `Correct! Outer (${a}×${d} = ${a * d}) + Inner (${b}×${c} = ${b * c}) = ${mid}.` },
        hints: [`Combine the Outer and Inner products from FOIL.`, `Compute (${a})(${d}) + (${b})(${c}).`],
        solution: 'Add the outer and inner x-terms.',
        solutionMath: `${a}(${d})x + (${b})(${c}x) = ${mid}x \\implies \\text{coefficient} = ${mid}`,
      };
    },
  });
})(window.MM);
