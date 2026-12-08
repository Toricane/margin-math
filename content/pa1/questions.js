'use strict';

// Pre-Algebra Foundations · Unit 1 Dynamic Question Bank (15 Templates: Core, Applied/Word & Challenge)
(function (MM) {
  // ── 1.1 Adding & Subtracting Negatives (5 templates) ──────────────────────

  MM.defineQuestionTemplate({
    id: 'pa1-add-cross-zero',
    courseId: 'prealg',
    unit: 'pa1',
    lesson: 'pa1-negatives',
    section: '1.1',
    skill: 'pa1.add-sub',
    skillLabel: 'Adding signed integers',
    tier: 'core',
    generate(rng) {
      const a = -rng.int(3, 14);
      const b = rng.int(4, 18);
      const ans = a + b;
      return {
        prompt: 'Evaluate the sum (picture walking on a number line):',
        given: `${a} + ${b}`,
        label: 'Answer',
        placeholder: 'e.g. 4',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: [`Start at ${a} and move ${b} steps to the right.`],
        solution: `Moving ${b} steps right from ${a} lands at ${ans}.`,
        solutionMath: `${a} + ${b} = ${ans}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa1-double-negative',
    courseId: 'prealg',
    unit: 'pa1',
    lesson: 'pa1-negatives',
    section: '1.1',
    skill: 'pa1.add-sub',
    skillLabel: 'Subtracting a negative',
    tier: 'core',
    generate(rng) {
      const a = rng.int(-12, 12);
      const b = rng.int(2, 14);
      const ans = a + b;
      return {
        prompt: 'Evaluate carefully — remember what happens when you subtract a negative:',
        given: `${a} - (-${b})`,
        label: 'Answer',
        placeholder: 'e.g. 9',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: [`Rewrite −(−${b}) as +${b}, then compute ${a} + ${b}.`],
        solution: `Subtracting −${b} is the same as adding ${b}.`,
        solutionMath: `${a} - (-${b}) = ${a} + ${b} = ${ans}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa1-add-two-negatives',
    courseId: 'prealg',
    unit: 'pa1',
    lesson: 'pa1-negatives',
    section: '1.1',
    skill: 'pa1.add-sub',
    skillLabel: 'Adding two negative numbers',
    tier: 'core',
    generate(rng) {
      const a = rng.int(3, 15);
      const b = rng.int(3, 15);
      const ans = -(a + b);
      return {
        prompt: 'Evaluate the sum of two negative integers:',
        given: `(-${a}) + (-${b})`,
        label: 'Answer',
        placeholder: 'e.g. -11',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: ['Both numbers are negative, so you move further left and stay negative.'],
        solution: `Add the distances (${a} + ${b} = ${a + b}) and keep the negative sign.`,
        solutionMath: `(-${a}) + (-${b}) = ${ans}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa1-applied-elevator',
    courseId: 'prealg',
    unit: 'pa1',
    lesson: 'pa1-negatives',
    section: '1.1',
    skill: 'pa1.add-sub',
    skillLabel: 'Integer word problems',
    tier: 'applied',
    generate(rng) {
      const start = -rng.int(2, 6);
      const up = rng.int(7, 15);
      const down = rng.int(4, 12);
      const ans = start + up - down;
      return {
        prompt: `An elevator starts in underground parking on floor ${start}. It rides UP ${up} floors, then goes DOWN ${down} floors. What floor is it on now?`,
        given: `${start} + ${up} - ${down}`,
        label: 'Final floor',
        placeholder: 'e.g. 2',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: [`First add ${start} + ${up} = ${start + up}, then subtract ${down}.`],
        solution: `Track each move from left to right.`,
        solutionMath: `${start} + ${up} - ${down} = ${start + up} - ${down} = ${ans}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa1-challenge-chain',
    courseId: 'prealg',
    unit: 'pa1',
    lesson: 'pa1-negatives',
    section: '1.1',
    skill: 'pa1.add-sub',
    skillLabel: 'Multi-step integer chains',
    tier: 'challenge',
    generate(rng) {
      const a = -rng.int(4, 12);
      const b = rng.int(3, 11);
      const c = rng.int(4, 12);
      const d = rng.int(2, 9);
      const ans = a + b - c + d;
      return {
        prompt: 'Simplify this 4-term integer chain carefully:',
        given: `${a} - (-${b}) - ${c} - (-${d})`,
        label: 'Final value',
        placeholder: 'e.g. -2',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: [`First rewrite both double negatives: ${a} + ${b} - ${c} + ${d}.`],
        solution: 'Turn every −(−) into +, then work left to right.',
        solutionMath: `${a} + ${b} - ${c} + ${d} = ${a + b} - ${c} + ${d} = ${ans}`,
      };
    },
  });

  // ── 1.2 Multiplying & Dividing Negatives (5 templates) ────────────────────

  MM.defineQuestionTemplate({
    id: 'pa1-mult-basic',
    courseId: 'prealg',
    unit: 'pa1',
    lesson: 'pa1-mult-div',
    section: '1.2',
    skill: 'pa1.mult-div',
    skillLabel: 'Multiplying signed integers',
    tier: 'core',
    generate(rng) {
      const a = rng.pick([-1, 1]) * rng.int(3, 12);
      const b = -rng.int(2, 9);
      const ans = a * b;
      return {
        prompt: 'Multiply the integers:',
        given: `(${a})(${b})`,
        label: 'Product',
        placeholder: 'e.g. 24',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: ['Same signs → positive; different signs → negative.'],
        solution: `Multiply magnitudes (${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(ans)}) and apply the sign rule.`,
        solutionMath: `(${a})(${b}) = ${ans}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa1-div-basic',
    courseId: 'prealg',
    unit: 'pa1',
    lesson: 'pa1-mult-div',
    section: '1.2',
    skill: 'pa1.mult-div',
    skillLabel: 'Dividing signed integers',
    tier: 'core',
    generate(rng) {
      const q = rng.pick([-1, 1]) * rng.int(3, 12);
      const d = -rng.int(2, 9);
      const num = q * d;
      return {
        prompt: 'Divide the integers:',
        given: `\\frac{${num}}{${d}}`,
        label: 'Quotient',
        placeholder: 'e.g. -7',
        grader: { type: 'numeric', expected: q, tolerance: 0.01 },
        hints: ['Division uses the exact same sign rule as multiplication!'],
        solution: `Divide ${Math.abs(num)} by ${Math.abs(d)} = ${Math.abs(q)}, then apply the sign rule.`,
        solutionMath: `\\frac{${num}}{${d}} = ${q}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa1-mult-three',
    courseId: 'prealg',
    unit: 'pa1',
    lesson: 'pa1-mult-div',
    section: '1.2',
    skill: 'pa1.mult-div',
    skillLabel: 'Multiplying 3+ signed factors',
    tier: 'core',
    generate(rng) {
      const a = -rng.int(2, 5);
      const b = -rng.int(2, 5);
      const c = rng.pick([-1, 1]) * rng.int(2, 6);
      const ans = a * b * c;
      return {
        prompt: 'Evaluate the product of all three factors:',
        given: `(${a})(${b})(${c})`,
        label: 'Product',
        placeholder: 'e.g. -24',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: [`First (${a})(${b}) = ${a * b}, then multiply by ${c}.`],
        solution: 'Multiply two at a time (or count negative signs: even → +, odd → −).',
        solutionMath: `(${a})(${b})(${c}) = (${a * b})(${c}) = ${ans}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa1-applied-temp-drop',
    courseId: 'prealg',
    unit: 'pa1',
    lesson: 'pa1-mult-div',
    section: '1.2',
    skill: 'pa1.mult-div',
    skillLabel: 'Signed rate word problems',
    tier: 'applied',
    generate(rng) {
      const start = rng.int(4, 14);
      const drop = rng.int(2, 4);
      const hours = rng.int(4, 7);
      const ans = start - drop * hours;
      return {
        prompt: `A mountain trail starts at ${start}°C and the temperature changes by −${drop}°C every hour for ${hours} hours. What is the temperature after ${hours} hours?`,
        given: `${start} + ${hours}(- ${drop})`,
        label: 'Temperature (°C)',
        placeholder: 'e.g. -6',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: [`Total change is ${hours} × (−${drop}) = ${-drop * hours}°C. Add that to ${start}°C.`],
        solution: `Multiply the hourly change by ${hours}, then add to the starting temperature.`,
        solutionMath: `${start} + (${hours})(-${drop}) = ${start} - ${drop * hours} = ${ans}^\\circ\\text{C}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa1-challenge-op-contrast',
    courseId: 'prealg',
    unit: 'pa1',
    lesson: 'pa1-mult-div',
    section: '1.2',
    skill: 'pa1.mult-div',
    skillLabel: 'Combining signed products & sums',
    tier: 'challenge',
    generate(rng) {
      const a = rng.int(2, 6);
      const b = rng.int(2, 6);
      const c = rng.int(2, 5);
      const d = rng.int(2, 5);
      const ans = a * b - c * d;
      return {
        prompt: 'Watch every sign carefully and evaluate:',
        given: `(-${a})(-${b}) + (-${c})(${d})`,
        label: 'Value',
        placeholder: 'e.g. 10',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: [`Compute (−${a})(−${b}) = +${a * b} and (−${c})(${d}) = −${c * d} first.`],
        solution: 'Multiply each pair first, then add the two results.',
        solutionMath: `(-${a})(-${b}) + (-${c})(${d}) = ${a * b} + (-${c * d}) = ${ans}`,
      };
    },
  });

  // ── 1.3 BEDMAS with Negatives (5 templates) ───────────────────────────────

  MM.defineQuestionTemplate({
    id: 'pa1-bedmas-bracket-power',
    courseId: 'prealg',
    unit: 'pa1',
    lesson: 'pa1-bedmas',
    section: '1.3',
    skill: 'pa1.bedmas',
    skillLabel: 'Brackets & negative powers',
    tier: 'core',
    generate(rng) {
      const a = rng.int(2, 6);
      const b = rng.int(2, 5);
      const withBr = rng.pick([true, false]);
      const ans = withBr ? a * a - b : -(a * a) - b;
      const expr = withBr ? `(-${a})^2 - ${b}` : `-${a}^2 - ${b}`;
      return {
        prompt: 'Evaluate carefully — watch whether the minus sign is inside brackets:',
        given: expr,
        label: 'Answer',
        placeholder: 'e.g. 12',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: [withBr ? `(−${a})² = (−${a})(−${a}) = +${a * a}.` : `−${a}² means −(${a}·${a}) = −${a * a} (exponent hits ${a} only!).`],
        solution: withBr ? `Square −${a} to get +${a * a}, then subtract ${b}.` : `Square ${a} first to get −${a * a}, then subtract ${b}.`,
        solutionMath: `${expr} = ${withBr ? a * a : -a * a} - ${b} = ${ans}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa1-bedmas-dist-sub',
    courseId: 'prealg',
    unit: 'pa1',
    lesson: 'pa1-bedmas',
    section: '1.3',
    skill: 'pa1.bedmas',
    skillLabel: 'BEDMAS with brackets',
    tier: 'core',
    generate(rng) {
      const a = rng.int(4, 15);
      const b = rng.int(2, 5);
      const c = rng.int(1, 5);
      const d = c + rng.int(2, 6);
      const inner = c - d; // negative!
      const ans = a - b * inner;
      return {
        prompt: 'Evaluate using BEDMAS (do brackets, then multiply, then add/subtract):',
        given: `${a} - ${b}(${c} - ${d})`,
        label: 'Answer',
        placeholder: 'e.g. 19',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: [`First ${c} − ${d} = ${inner}. Then (−${b})(${inner}) = +${-b * inner}.`],
        solution: `Simplify inside brackets first, then multiply −${b} by ${inner}.`,
        solutionMath: `${a} - ${b}(${c} - ${d}) = ${a} - ${b}(${inner}) = ${a} + ${-b * inner} = ${ans}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa1-bedmas-div-mult-lr',
    courseId: 'prealg',
    unit: 'pa1',
    lesson: 'pa1-bedmas',
    section: '1.3',
    skill: 'pa1.bedmas',
    skillLabel: 'Left-to-right division & multiplication',
    tier: 'core',
    generate(rng) {
      const k = rng.int(2, 6);
      const div = rng.int(2, 5);
      const top = k * div;
      const mult = rng.int(2, 5);
      const add = rng.int(3, 12);
      const ans = add - k * mult;
      return {
        prompt: 'Evaluate carefully — remember Division and Multiplication are tied left to right:',
        given: `${add} - ${top} \\div ${div} \\times ${mult}`,
        label: 'Answer',
        placeholder: 'e.g. -2',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: [`Do ${top} ÷ ${div} = ${k} first, then multiply ${k} × ${mult} = ${k * mult}.`],
        solution: 'Divide first, multiply second, and subtract from the front last.',
        solutionMath: `${add} - ${top} \\div ${div} \\times ${mult} = ${add} - ${k} \\times ${mult} = ${add} - ${k * mult} = ${ans}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa1-applied-game-score',
    courseId: 'prealg',
    unit: 'pa1',
    lesson: 'pa1-bedmas',
    section: '1.3',
    skill: 'pa1.bedmas',
    skillLabel: 'Applied BEDMAS scoring story',
    tier: 'applied',
    generate(rng) {
      const bonus = rng.int(10, 25);
      const wins = rng.int(3, 6);
      const traps = rng.int(2, 5);
      const ans = bonus + wins * 4 - traps * 6;
      return {
        prompt: `In a video game, you start with ${bonus} points, collect ${wins} gems worth +4 points each, and hit ${traps} traps worth −6 points each. What is your final score?`,
        given: `${bonus} + ${wins}(4) + ${traps}(-6)`,
        label: 'Final score',
        placeholder: 'e.g. 14',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: [`Multiply first: ${wins}(4) = ${wins * 4} and ${traps}(−6) = ${-traps * 6}.`],
        solution: 'Multiply each group before combining with your starting score.',
        solutionMath: `${bonus} + ${wins * 4} - ${traps * 6} = ${ans}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa1-challenge-fraction-bedmas',
    courseId: 'prealg',
    unit: 'pa1',
    lesson: 'pa1-bedmas',
    section: '1.3',
    skill: 'pa1.bedmas',
    skillLabel: 'Fraction-bar BEDMAS challenge',
    tier: 'challenge',
    generate(rng) {
      const q = rng.pick([-4, -3, -2, 2, 3, 4]);
      const den = rng.pick([-5, -4, -3, -2]);
      const a = rng.int(2, 5);
      const aSq = a * a;
      const topTarget = q * den;
      const b = topTarget - aSq;
      const bStr = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
      const d1 = -rng.int(1, 3);
      const d2 = d1 - den; // so d1 - d2 = den
      const denExpr = d2 >= 0 ? `${d1} - ${d2}` : `${d1} + ${Math.abs(d2)}`;
      return {
        prompt: 'Simplify the top and bottom separately first, then divide:',
        given: `\\frac{(-${a})^2 ${bStr}}{${denExpr}}`,
        label: 'Exact value',
        placeholder: 'e.g. -3',
        grader: { type: 'numeric', expected: q, tolerance: 0.01 },
        hints: [`Top: (−${a})² = ${aSq}, so ${aSq} ${bStr} = ${topTarget}. Bottom: ${denExpr} = ${den}.`],
        solution: 'Treat the numerator and denominator as separate groups, then divide.',
        solutionMath: `\\frac{${aSq} ${bStr}}{${den}} = \\frac{${topTarget}}{${den}} = ${q}`,
      };
    },
  });
})(window.MM);
