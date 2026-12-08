'use strict';

// Pre-Algebra Foundations · Unit 4 Dynamic Question Bank (15 Templates: Core, Applied/Word & Challenge)
(function (MM) {
  // ── 4.1 Exponents & Power Laws (5 templates) ──────────────────────────────

  MM.defineQuestionTemplate({
    id: 'pa4-eval-power',
    courseId: 'prealg',
    unit: 'pa4',
    lesson: 'pa4-exponents',
    section: '4.1',
    skill: 'pa4.exponents',
    skillLabel: 'Evaluating whole-number powers',
    tier: 'core',
    generate(rng) {
      const pairs = [[2, 4], [2, 5], [2, 6], [3, 3], [3, 4], [4, 3], [5, 3], [6, 2], [7, 2]];
      const [b, e] = rng.pick(pairs);
      const ans = Math.pow(b, e);
      return {
        prompt: 'Evaluate the power (remember: repeated multiplication!):',
        given: `${b}^{${e}}`,
        label: 'Value',
        placeholder: 'e.g. 32',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: [`Multiply ${e} copies of ${b} together (${Array(e).fill(b).join(' × ')}).`],
        solution: `Multiply ${e} copies of ${b}.`,
        solutionMath: `${b}^{${e}} = ${Array(e).fill(b).join('\\cdot ')} = ${ans}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa4-prod-quot-exp',
    courseId: 'prealg',
    unit: 'pa4',
    lesson: 'pa4-exponents',
    section: '4.1',
    skill: 'pa4.exponents',
    skillLabel: 'Product & quotient exponent laws',
    tier: 'core',
    generate(rng) {
      const isProd = rng.pick([true, false]);
      const a = rng.int(4, 9);
      const b = rng.int(2, isProd ? 7 : a - 1);
      const exp = isProd ? a + b : a - b;
      const expr = isProd ? `x^{${a}} \\cdot x^{${b}}` : `\\frac{x^{${a}}}{x^{${b}}}`;
      return {
        prompt: 'Simplify to a single power of x (enter e.g. x^7):',
        given: expr,
        label: 'Simplified power',
        placeholder: 'e.g. x^7',
        chips: ['^'],
        grader: { type: 'power-expr', expected: `x^${exp}` },
        hints: [isProd ? `Keep the base x and ADD the exponents: ${a} + ${b}.` : `Keep the base x and SUBTRACT the exponents: ${a} − ${b}.`],
        solution: isProd ? `Add exponents ${a} + ${b} = ${exp}.` : `Subtract exponents ${a} − ${b} = ${exp}.`,
        solutionMath: `${expr} = x^{${exp}}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa4-zero-exp',
    courseId: 'prealg',
    unit: 'pa4',
    lesson: 'pa4-exponents',
    section: '4.1',
    skill: 'pa4.exponents',
    skillLabel: 'Zero exponent rule',
    tier: 'core',
    generate(rng) {
      const a = rng.int(3, 12);
      const b = rng.int(2, 9);
      const k = rng.int(2, 6);
      const ans = k + 1;
      return {
        prompt: 'Evaluate carefully using the zero exponent rule:',
        given: `${k} \\cdot ${a}^0 + ${b}^0`,
        label: 'Value',
        placeholder: 'e.g. 5',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: [`Both ${a}⁰ = 1 and ${b}⁰ = 1, so you get ${k}(1) + 1.`],
        solution: 'Any nonzero base raised to the 0 power equals 1.',
        solutionMath: `${k}(1) + 1 = ${ans}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa4-applied-doubling',
    courseId: 'prealg',
    unit: 'pa4',
    lesson: 'pa4-exponents',
    section: '4.1',
    skill: 'pa4.exponents',
    skillLabel: 'Applied doubling growth story',
    tier: 'applied',
    generate(rng) {
      const start = rng.pick([3, 5, 10]);
      const hours = rng.int(3, 5);
      const ans = start * Math.pow(2, hours);
      return {
        prompt: `A colony starts with ${start} friendly glowing algae cells and DOUBLES every hour. How many cells are there after ${hours} hours? (Compute ${start} × 2^${hours}.)`,
        given: `${start} \\times 2^{${hours}}`,
        label: 'Cells',
        placeholder: 'e.g. 80',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: [`First compute 2^${hours} = ${Math.pow(2, hours)}, then multiply by ${start}.`],
        solution: `Evaluate 2^${hours} = ${Math.pow(2, hours)} and multiply by ${start}.`,
        solutionMath: `${start} \\times 2^{${hours}} = ${start} \\times ${Math.pow(2, hours)} = ${ans}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa4-challenge-multi-law',
    courseId: 'prealg',
    unit: 'pa4',
    lesson: 'pa4-exponents',
    section: '4.1',
    skill: 'pa4.exponents',
    skillLabel: 'Combining all three exponent laws',
    tier: 'challenge',
    generate(rng) {
      const base = rng.pick([2, 3]);
      const a = rng.int(2, 3);
      const b = rng.int(2, 3);
      const c = rng.int(1, 3);
      const top = a * b + c;
      const d = top - rng.int(2, 3);
      const diff = top - d;
      const ans = Math.pow(base, diff);
      return {
        prompt: 'Use the exponent laws to simplify first, then calculate the final whole number:',
        given: `\\frac{(${base}^{${a}})^{${b}} \\cdot ${base}^{${c}}}{${base}^{${d}}}`,
        label: 'Final value',
        placeholder: 'e.g. 9',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: [`Top becomes ${base}^(${a}×${b}+${c}) = ${base}^${top}. Subtract ${d} to get ${base}^${diff}.`],
        solution: `Simplify exponents to ${base}^${diff}, then evaluate.`,
        solutionMath: `\\frac{${base}^{${a * b}} \\cdot ${base}^{${c}}}{${base}^{${d}}} = \\frac{${base}^{${top}}}{${base}^{${d}}} = ${base}^{${diff}} = ${ans}`,
      };
    },
  });

  // ── 4.2 Perfect Squares, Cubes & Roots (5 templates) ──────────────────────

  MM.defineQuestionTemplate({
    id: 'pa4-sqrt-basic',
    courseId: 'prealg',
    unit: 'pa4',
    lesson: 'pa4-roots',
    section: '4.2',
    skill: 'pa4.roots',
    skillLabel: 'Evaluating square roots',
    tier: 'core',
    generate(rng) {
      const a = rng.int(3, 12);
      const b = rng.int(2, 10);
      const isAdd = rng.pick([true, false]);
      const ans = isAdd ? a + b : a - b;
      return {
        prompt: 'Evaluate each square root, then combine:',
        given: `\\sqrt{${a * a}} ${isAdd ? '+' : '-'} \\sqrt{${b * b}}`,
        label: 'Value',
        placeholder: 'e.g. 11',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: [`√${a * a} = ${a} and √${b * b} = ${b}.`],
        solution: `Replace each square root with its whole number.`,
        solutionMath: `${a} ${isAdd ? '+' : '-'} ${b} = ${ans}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa4-cbrt-signed',
    courseId: 'prealg',
    unit: 'pa4',
    lesson: 'pa4-roots',
    section: '4.2',
    skill: 'pa4.roots',
    skillLabel: 'Cube roots (positive & negative)',
    tier: 'core',
    generate(rng) {
      const r = rng.pick([-5, -4, -3, -2, 2, 3, 4, 5]);
      const val = r * r * r;
      return {
        prompt: 'Evaluate the cube root (remember: cube roots keep negative signs!):',
        given: `\\sqrt[3]{${val}}`,
        label: 'Cube root',
        placeholder: 'e.g. -3',
        grader: { type: 'numeric', expected: r, tolerance: 0.01 },
        hints: [`Ask: what number multiplied by itself 3 times equals ${val}?`],
        solution: `Since (${r})³ = ${val}, the cube root is ${r}.`,
        solutionMath: `\\sqrt[3]{${val}} = ${r}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa4-estimate-root-mc',
    courseId: 'prealg',
    unit: 'pa4',
    lesson: 'pa4-roots',
    section: '4.2',
    skill: 'pa4.roots',
    skillLabel: 'Estimating non-perfect square roots',
    tier: 'core',
    generate(rng) {
      const k = rng.int(3, 10);
      const n = rng.int(k * k + 2, (k + 1) * (k + 1) - 2);
      const opts = rng.shuffle([
        { id: 'right', label: `Between ${k} and ${k + 1}` },
        { id: 'w1', label: `Between ${k - 1} and ${k}` },
        { id: 'w2', label: `Between ${k + 1} and ${k + 2}` },
        { id: 'w3', label: `Between ${Math.floor(n / 2)} and ${Math.floor(n / 2) + 1}` },
      ]);
      return {
        prompt: `Which two consecutive whole numbers does √${n} lie between?`,
        given: `\\sqrt{${n}}`,
        options: opts,
        grader: { type: 'multiple-choice', expected: 'right' },
        hints: [`Compare ${n} to neighbouring perfect squares: ${k}² = ${k * k} and ${k + 1}² = ${(k + 1) * (k + 1)}.`],
        solution: `Since ${k * k} < ${n} < ${(k + 1) * (k + 1)}, √${n} lies between ${k} and ${k + 1}.`,
        solutionMath: `\\sqrt{${k * k}} < \\sqrt{${n}} < \\sqrt{${(k + 1) * (k + 1)}} \\implies ${k} < \\sqrt{${n}} < ${k + 1}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa4-applied-square-garden',
    courseId: 'prealg',
    unit: 'pa4',
    lesson: 'pa4-roots',
    section: '4.2',
    skill: 'pa4.roots',
    skillLabel: 'Square garden perimeter from area',
    tier: 'applied',
    generate(rng) {
      const side = rng.int(6, 13);
      const area = side * side;
      const perim = 4 * side;
      return {
        prompt: `A square patio has an area of ${area} m². How many metres of edging are needed to go ALL the way around its perimeter?`,
        given: `\\text{Area} = ${area}\\text{ m}^2`,
        label: 'Perimeter (m)',
        placeholder: 'e.g. 36',
        grader: { type: 'numeric', expected: perim, tolerance: 0.01 },
        hints: [`First find one side: s = √${area} = ${side} m. Then multiply by 4 for the perimeter!`],
        solution: `Take the square root to get the side (${side} m), then multiply by 4.`,
        solutionMath: `s = \\sqrt{${area}} = ${side}\\text{ m} \\implies P = 4(${side}) = ${perim}\\text{ m}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa4-challenge-root-combo',
    courseId: 'prealg',
    unit: 'pa4',
    lesson: 'pa4-roots',
    section: '4.2',
    skill: 'pa4.roots',
    skillLabel: 'Combining square roots, cube roots & powers',
    tier: 'challenge',
    generate(rng) {
      const s = rng.int(4, 11);
      const c = rng.pick([-4, -3, -2]);
      const k = rng.int(2, 4);
      const ans = s - k * c;
      return {
        prompt: 'Evaluate carefully (watch the double negative!):',
        given: `\\sqrt{${s * s}} - ${k}\\sqrt[3]{${c * c * c}}`,
        label: 'Value',
        placeholder: 'e.g. 14',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: [`√${s * s} = ${s} and ∛(${c * c * c}) = ${c}, so you have ${s} − ${k}(${c}).`],
        solution: 'Evaluate both roots first, then multiply and subtract.',
        solutionMath: `${s} - ${k}(${c}) = ${s} + ${-k * c} = ${ans}`,
      };
    },
  });

  // ── 4.3 Right Triangles, 180° Sum & Pythagoras (5 templates) ──────────────

  MM.defineQuestionTemplate({
    id: 'pa4-tri-angle-sum',
    courseId: 'prealg',
    unit: 'pa4',
    lesson: 'pa4-pythagoras',
    section: '4.3',
    skill: 'pa4.pythagoras',
    skillLabel: 'Right triangle angle sum',
    tier: 'core',
    generate(rng) {
      const a = rng.int(18, 72);
      const b = 90 - a;
      return {
        prompt: `In a right triangle, one corner is 90° and another angle measures ${a}°. What is the measure of the third angle (in degrees)?`,
        given: `A = ${a}^\\circ,\\quad C = 90^\\circ,\\quad B = \\,?`,
        label: 'Angle B (°)',
        placeholder: 'e.g. 52',
        grader: { type: 'numeric', expected: b, tolerance: 0.05 },
        hints: ['The two acute angles in any right triangle always add to 90°.'],
        solution: `Subtract ${a}° from 90°.`,
        solutionMath: `B = 90^\\circ - ${a}^\\circ = ${b}^\\circ`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa4-pyth-hyp',
    courseId: 'prealg',
    unit: 'pa4',
    lesson: 'pa4-pythagoras',
    section: '4.3',
    skill: 'pa4.pythagoras',
    skillLabel: 'Pythagoras: finding the hypotenuse',
    tier: 'core',
    generate(rng) {
      const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]];
      const [a, b, c] = rng.pick(triples);
      return {
        prompt: `A right triangle has legs a = ${a} cm and b = ${b} cm. Find the length of the hypotenuse c:`,
        given: `a = ${a}\\text{ cm},\\quad b = ${b}\\text{ cm},\\quad c = \\,?`,
        label: 'Hypotenuse c (cm)',
        placeholder: 'e.g. 10',
        grader: { type: 'numeric', expected: c, tolerance: 0.05 },
        hints: [`Use a² + b² = c²: ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}, then take √.`],
        solution: 'Add the squares of both legs, then take the square root.',
        solutionMath: `c = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${a * a} + ${b * b}} = \\sqrt{${c * c}} = ${c}\\text{ cm}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa4-pyth-leg',
    courseId: 'prealg',
    unit: 'pa4',
    lesson: 'pa4-pythagoras',
    section: '4.3',
    skill: 'pa4.pythagoras',
    skillLabel: 'Pythagoras: finding a missing leg',
    tier: 'core',
    generate(rng) {
      const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [7, 24, 25]];
      const [a, b, c] = rng.pick(triples);
      return {
        prompt: `A right triangle has hypotenuse c = ${c} m and one leg a = ${a} m. Find the missing leg b:`,
        given: `a = ${a}\\text{ m},\\quad c = ${c}\\text{ m},\\quad b = \\,?`,
        label: 'Missing leg b (m)',
        placeholder: 'e.g. 12',
        grader: { type: 'numeric', expected: b, tolerance: 0.05 },
        hints: [`Since ${c} is the hypotenuse, subtract: b² = ${c}² − ${a}² = ${c * c} − ${a * a} = ${b * b}.`],
        solution: `Subtract ${a}² from ${c}², then take the square root.`,
        solutionMath: `b = \\sqrt{${c}^2 - ${a}^2} = \\sqrt{${c * c} - ${a * a}} = \\sqrt{${b * b}} = ${b}\\text{ m}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa4-applied-ladder',
    courseId: 'prealg',
    unit: 'pa4',
    lesson: 'pa4-pythagoras',
    section: '4.3',
    skill: 'pa4.pythagoras',
    skillLabel: 'Ladder & park shortcut word problems',
    tier: 'applied',
    generate(rng) {
      const triples = [[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]];
      const [base, height, ladder] = rng.pick(triples);
      return {
        prompt: `A ${ladder}-metre ladder leans against a treehouse wall with its base ${base} m away from the wall. How high up the wall does the top of the ladder reach?`,
        given: `\\text{Ladder (hypotenuse)} = ${ladder}\\text{ m},\\quad \\text{Base} = ${base}\\text{ m}`,
        label: 'Height (m)',
        placeholder: 'e.g. 12',
        grader: { type: 'numeric', expected: height, tolerance: 0.05 },
        hints: [`The slanted ladder (${ladder} m) is the hypotenuse c! Compute √(${ladder}² − ${base}²).`],
        solution: `Solve ${base}² + h² = ${ladder}² by subtracting ${base * base} from ${ladder * ladder}.`,
        solutionMath: `h = \\sqrt{${ladder}^2 - ${base}^2} = \\sqrt{${ladder * ladder - base * base}} = ${height}\\text{ m}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa4-challenge-shortcut-saved',
    courseId: 'prealg',
    unit: 'pa4',
    lesson: 'pa4-pythagoras',
    section: '4.3',
    skill: 'pa4.pythagoras',
    skillLabel: 'Distance saved by diagonal shortcut',
    tier: 'challenge',
    generate(rng) {
      const triples = [[6, 8, 10], [9, 12, 15], [12, 16, 20], [5, 12, 13], [8, 15, 17]];
      const [a, b, c] = rng.pick(triples);
      const saved = a + b - c;
      return {
        prompt: `To walk around a rectangular soccer field you walk ${a} m east and then ${b} m north. Instead, you walk straight diagonally across the field. How many metres SHORTER is the diagonal shortcut than walking around the two sides?`,
        given: `\\text{Around} = ${a} + ${b},\\qquad \\text{Diagonal} = \\sqrt{${a}^2 + ${b}^2}`,
        label: 'Metres saved',
        placeholder: 'e.g. 4',
        grader: { type: 'numeric', expected: saved, tolerance: 0.05 },
        hints: [`First find the diagonal: c = √(${a}² + ${b}²) = ${c} m. Compare to walking ${a} + ${b} = ${a + b} m!`],
        solution: `Find the hypotenuse (${c} m) and subtract it from the around-the-edge distance (${a + b} m).`,
        solutionMath: `c = ${c}\\text{ m} \\implies \\text{Saved} = (${a} + ${b}) - ${c} = ${saved}\\text{ m}`,
      };
    },
  });
})(window.MM);
