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
    tier: 'challenge',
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
    tier: 'challenge',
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

  // ── Applied Word Problems & Multi-Step Challenges (Ch 3) ──────────────────

  MM.defineQuestionTemplate({
    id: 'ch3.gcf.word',
    unit: 'ch3',
    lesson: 'ch3-gcf-common',
    section: '3.1',
    tier: 'applied',
    skill: 'ch3.gcf.word',
    skillLabel: 'GCF & LCM real-world word problem',
    generate(rng) {
      if (rng.int(0, 1) === 0) {
        // GCF packing word problem
        const g = rng.pick([6, 8, 9, 12, 14, 15, 18]);
        const [p, q] = rng.pick([[2, 3], [3, 4], [3, 5], [4, 5], [2, 5], [5, 7]]);
        const n1 = g * p;
        const n2 = g * q;
        return {
          prompt: `A school club has ${n1} granola bars and ${n2} juice boxes to pack into identical snack bags with nothing left over. What is the greatest number of identical snack bags they can make?`,
          label: 'Greatest number of bags',
          placeholder: 'e.g. 12',
          chips: [],
          grader: {
            type: 'numeric',
            expected: g,
            correctMsg: `Spot on! GCF(${n1}, ${n2}) = ${g} bags (each gets ${p} granola bars and ${q} juice boxes).`,
          },
          hints: [
            `“Greatest number of identical bags dividing evenly” calls for the Greatest Common Factor (GCF) of ${n1} and ${n2}.`,
            `Prime factorize ${n1} and ${n2} and multiply only the prime factors they share!`,
          ],
          solution: 'Compute the GCF of both item counts.',
          solutionMath: `\\text{GCF}(${n1}, ${n2}) = ${g}\\text{ bags}\\;(${p}\\text{ bars} + ${q}\\text{ juices each})`,
        };
      }
      // LCM repeating-cycle word problem
      const [a, b, lcm] = rng.pick([
        [12, 18, 36],
        [15, 20, 60],
        [14, 21, 42],
        [16, 24, 48],
        [18, 30, 90],
        [20, 25, 100],
      ]);
      return {
        prompt: `Two express transit buses leave a downtown terminal together at noon. Route A departs every ${a} minutes and Route B departs every ${b} minutes. After how many minutes will both routes next depart together at the exact same time?`,
        label: 'Minutes until next match',
        placeholder: 'e.g. 60',
        chips: [],
        grader: {
          type: 'numeric',
          expected: lcm,
          correctMsg: `Spot on! LCM(${a}, ${b}) = ${lcm} minutes.`,
        },
        hints: [
          `“Next time two repeating cycles line up” calls for the Least Common Multiple (LCM) of ${a} and ${b}.`,
          `Prime factorize ${a} and ${b} and take the highest power of every prime!`,
        ],
        solution: 'Find the Least Common Multiple (LCM) of both cycle lengths.',
        solutionMath: `\\text{LCM}(${a}, ${b}) = ${lcm}\\text{ minutes}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch3.tri.area-word',
    unit: 'ch3',
    lesson: 'ch3-trinomials',
    section: '3.5',
    tier: 'applied',
    skill: 'ch3.tri.area-word',
    skillLabel: 'Applied geometry · Rectangle area & perimeter',
    generate(rng) {
      const p = rng.int(2, 7);
      const q = rng.int(2, 8);
      const b = p + q;
      const c = p * q;
      const xVal = rng.int(3, 8);
      const L = xVal + p;
      const W = xVal + q;
      const perim = 2 * (L + W);
      return {
        prompt: `A rectangular community garden has area A = x² + ${b}x + ${c} m². Factor the trinomial to determine expressions for its length and width, then calculate the garden’s total perimeter (in metres) when x = ${xVal}.`,
        given: `A = x^2 + ${b}x + ${c}, \\qquad x = ${xVal}\\text{ m}`,
        label: 'Perimeter (m)',
        placeholder: 'e.g. 38',
        chips: [],
        grader: {
          type: 'numeric',
          expected: perim,
          correctMsg: `Spot on! Factors are (x + ${p})(x + ${q}) → at x = ${xVal}, sides are ${L} m and ${W} m → P = ${perim} m.`,
        },
        hints: [
          `Factor x² + ${b}x + ${c} by finding two numbers that multiply to ${c} and add to ${b} (${p} and ${q}).`,
          `Plug x = ${xVal} into (x + ${p}) and (x + ${q}) to get the sides, then compute P = 2L + 2W.`,
        ],
        solution: 'Factor the area polynomial into length × width, evaluate at x, and compute 2L + 2W.',
        solutionMath: `\\begin{aligned}x^2 + ${b}x + ${c} &= (x + ${p})(x + ${q}) \\\\ L &= ${xVal} + ${p} = ${L},\\quad W = ${xVal} + ${q} = ${W} \\\\ P &= 2(${L}) + 2(${W}) = ${perim}\\text{ m}\\end{aligned}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch3.tri.neg-gcf',
    unit: 'ch3',
    lesson: 'ch3-trinomials',
    section: '3.5',
    tier: 'challenge',
    skill: 'ch3.tri.neg-gcf',
    skillLabel: 'Factor trinomial with negative GCF',
    generate(rng) {
      const g = rng.pick([2, 3, 4, 5]);
      const p = rng.pick([-6, -5, -4, -3, 2, 3, 4, 5]);
      let q = rng.pick([-6, -4, -3, -2, 2, 3, 5, 6]);
      if (p + q === 0) q = p > 0 ? p + 1 : p - 1;
      const b = -g * (p + q);
      const c = -g * (p * q);
      const bStr = b > 0 ? `+ ${b}x` : `- ${Math.abs(b)}x`;
      const cStr = c > 0 ? `+ ${c}` : `- ${Math.abs(c)}`;
      const tex = `-${g}x^2 ${bStr} ${cStr}`;
      return {
        prompt: 'Factor out the negative greatest common factor FIRST, then factor completely.',
        given: tex,
        label: 'Completely factored form',
        placeholder: `e.g. -${g}(x + 4)(x - 2)`,
        chips: ['(', ')', 'x', '+', '−'],
        grader: {
          type: 'factored-poly',
          expected: `-${g}*(x + (${p}))*(x + (${q}))`,
          minParens: 2,
          requireGcfOut: g,
          correctMsg: `Awesome! −${g}(x ${signTerm(p)})(x ${signTerm(q)}).`,
        },
        hints: [
          `Factor out −${g} from every term first (remember to flip every sign inside!).`,
          `Inside the brackets you get x² ${signTerm(p + q)}x ${signTerm(p * q)} — now find two numbers multiplying to ${p * q} and adding to ${p + q}.`,
        ],
        solution: 'Pull out the negative GCF first, keep it in front, then factor the monic trinomial inside.',
        solutionMath: `\\begin{aligned}${tex} &= -${g}(x^2 ${signTerm(p + q)}x ${signTerm(p * q)}) \\\\ &= -${g}(x ${signTerm(p)})(x ${signTerm(q)})\\end{aligned}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch3.special.bedmas',
    unit: 'ch3',
    lesson: 'ch3-special-factoring',
    section: '3.7',
    tier: 'challenge',
    skill: 'ch3.special.bedmas',
    skillLabel: 'Multi-step polynomial expansion (BEDMAS)',
    generate(rng) {
      // Exact Ch 2-4 Review p. 5 pattern: p(x + q) - k(ax + b)(x + c)
      const p = rng.pick([2, 3, 4]);
      const q = rng.pick([-3, -2, 2, 3, 4]);
      const k = rng.pick([2, 3]);
      const a = rng.pick([1, 2]);
      const b = rng.pick([-3, -1, 1, 2, 3]);
      const c = rng.pick([-4, -2, -1, 2, 3]);
      // Result = p*x + p*q - k*(a*x^2 + (a*c + b)*x + b*c)
      const A = -k * a;
      const B = p - k * (a * c + b);
      const C = p * q - k * b * c;
      const aS = a === 1 ? '' : String(a);
      const bStr = B === 0 ? '' : (B > 0 ? `+ ${B}x` : `- ${Math.abs(B)}x`);
      const cStr = C === 0 ? '' : (C > 0 ? `+ ${C}` : `- ${Math.abs(C)}`);
      const ansTex = `${A}x^2 ${bStr} ${cStr}`.trim();
      return {
        prompt: 'Expand and simplify completely using BEDMAS (multiply the binomials and distribute the negative coefficient BEFORE adding the first term).',
        given: `${p}(x ${signTerm(q)}) - ${k}(${aS}x ${signTerm(b)})(x ${signTerm(c)})`,
        label: 'Simplified polynomial',
        placeholder: 'e.g. -6x^2 + 23x + 20',
        chips: ['x', '^2', '+', '−'],
        grader: {
          type: 'factored-poly',
          expected: ansTex,
          minParens: 0,
          requireExpanded: true,
          correctMsg: `Spot on! Respecting BEDMAS gives ${ansTex}.`,
        },
        hints: [
          `Multiply (${aS}x ${signTerm(b)})(x ${signTerm(c)}) = ${a === 1 ? '' : a}x² ${signTerm(a * c + b)}x ${signTerm(b * c)} first!`,
          `Next multiply every term in that bracket by −${k}, then combine like terms with ${p}x ${signTerm(p * q)}.`,
        ],
        solution: 'Follow BEDMAS: expand the product of binomials, distribute −k, then combine like terms.',
        solutionMath: `\\begin{aligned}&${p}x ${signTerm(p * q)} - ${k}(${a === 1 ? '' : a}x^2 ${signTerm(a * c + b)}x ${signTerm(b * c)}) \\\\ &= ${ansTex}\\end{aligned}`,
      };
    },
  });
})(window.MM);
