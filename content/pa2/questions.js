'use strict';

// Pre-Algebra Foundations · Unit 2 Dynamic Question Bank (15 Templates: Core, Applied/Word & Challenge)
(function (MM) {
  // ── 2.1 Equivalent, Simplifying & Signed Fractions (5 templates) ──────────

  MM.defineQuestionTemplate({
    id: 'pa2-simplify-pos',
    courseId: 'prealg',
    unit: 'pa2',
    lesson: 'pa2-fractions',
    section: '2.1',
    skill: 'pa2.simplify',
    skillLabel: 'Simplifying fractions',
    tier: 'core',
    generate(rng) {
      const pairs = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7], [4, 7], [5, 8]];
      const [n, d] = rng.pick(pairs);
      const k = rng.int(3, 8);
      return {
        prompt: 'Simplify the fraction to lowest terms:',
        given: `\\frac{${n * k}}{${d * k}}`,
        label: 'Simplified fraction',
        placeholder: 'e.g. 3/4',
        grader: { type: 'fraction', numerator: n, denominator: d },
        hints: [`Both ${n * k} and ${d * k} divide cleanly by ${k}.`],
        solution: `Divide top and bottom by their GCF (${k}).`,
        solutionMath: `\\frac{${n * k} \\div ${k}}{${d * k} \\div ${k}} = \\frac{${n}}{${d}}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa2-simplify-signed',
    courseId: 'prealg',
    unit: 'pa2',
    lesson: 'pa2-fractions',
    section: '2.1',
    skill: 'pa2.simplify',
    skillLabel: 'Simplifying signed fractions',
    tier: 'core',
    generate(rng) {
      const pairs = [[2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [4, 7]];
      const [n, d] = rng.pick(pairs);
      const k = rng.int(2, 7);
      const mode = rng.pick(['bothNeg', 'topNeg', 'botNeg']);
      const top = mode === 'botNeg' ? n * k : -n * k;
      const bot = mode === 'topNeg' ? d * k : -d * k;
      const sign = mode === 'bothNeg' ? 1 : -1;
      return {
        prompt: 'Simplify the signed fraction completely (watch the negative signs!):',
        given: `\\frac{${top}}{${bot}}`,
        label: 'Simplified fraction',
        placeholder: 'e.g. -2/3',
        grader: { type: 'fraction', numerator: sign * n, denominator: d },
        hints: [mode === 'bothNeg' ? 'Two negatives cancel to positive!' : 'One negative sign means the fraction stays negative.'],
        solution: `Apply the division sign rule and divide top & bottom by ${k}.`,
        solutionMath: `\\frac{${top}}{${bot}} = ${sign < 0 ? '-' : ''}\\frac{${n}}{${d}}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa2-equiv-missing',
    courseId: 'prealg',
    unit: 'pa2',
    lesson: 'pa2-fractions',
    section: '2.1',
    skill: 'pa2.simplify',
    skillLabel: 'Finding missing equivalent numerators',
    tier: 'core',
    generate(rng) {
      const [n, d] = rng.pick([[2, 3], [3, 4], [3, 5], [4, 5], [5, 6], [2, 7], [5, 8]]);
      const k = rng.int(3, 9);
      const ans = n * k;
      return {
        prompt: 'Find the missing numerator that makes these fractions equivalent:',
        given: `\\frac{${n}}{${d}} = \\frac{\\square}{${d * k}}`,
        label: 'Missing number',
        placeholder: 'e.g. 12',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: [`The denominator multiplied by ${k} (${d} × ${k} = ${d * k}), so multiply ${n} by ${k} too.`],
        solution: `Multiply both top and bottom by ${k}.`,
        solutionMath: `\\frac{${n} \\times ${k}}{${d} \\times ${k}} = \\frac{${ans}}{${d * k}}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa2-applied-pizza-share',
    courseId: 'prealg',
    unit: 'pa2',
    lesson: 'pa2-fractions',
    section: '2.1',
    skill: 'pa2.simplify',
    skillLabel: 'Fractions in real-life stories',
    tier: 'applied',
    generate(rng) {
      const total = rng.pick([16, 20, 24, 30, 36]);
      const eaten = rng.pick([4, 6, 8, 9, 10, 12].filter((x) => x < total));
      const left = total - eaten;
      const g = MM.gcd(left, total);
      return {
        prompt: `A bakery makes ${total} muffins and sells ${eaten} of them before noon. What fraction of the muffins are LEFT (in lowest terms)?`,
        given: `\\text{Left} = ${total} - ${eaten} = ${left} \\text{ out of } ${total}`,
        label: 'Fraction left',
        placeholder: 'e.g. 3/4',
        grader: { type: 'fraction', numerator: left / g, denominator: total / g },
        hints: [`Write ${left}/${total} and divide both top and bottom by ${g}.`],
        solution: `${left} out of ${total} simplifies by dividing by ${g}.`,
        solutionMath: `\\frac{${left}}{${total}} = \\frac{${left / g}}{${total / g}}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa2-challenge-compare-frac',
    courseId: 'prealg',
    unit: 'pa2',
    lesson: 'pa2-fractions',
    section: '2.1',
    skill: 'pa2.simplify',
    skillLabel: 'Comparing fractions via common denominators',
    tier: 'challenge',
    generate(rng) {
      const sets = [
        { a: [3, 4], b: [5, 7], lcd: 28 },
        { a: [2, 3], b: [5, 8], lcd: 24 },
        { a: [4, 5], b: [7, 9], lcd: 45 },
        { a: [5, 6], b: [7, 8], lcd: 24 },
      ];
      const pick = rng.pick(sets);
      const [n1, d1] = pick.a;
      const [n2, d2] = pick.b;
      const v1 = n1 * (pick.lcd / d1);
      const v2 = n2 * (pick.lcd / d2);
      const diff = Math.abs(v1 - v2);
      const g = MM.gcd(diff, pick.lcd);
      return {
        prompt: `How much larger is the bigger of ${n1}/${d1} and ${n2}/${d2} than the smaller one? Give a simplified fraction.`,
        given: `\\left|\\frac{${n1}}{${d1}} - \\frac{${n2}}{${d2}}\\right|`,
        label: 'Difference',
        placeholder: 'e.g. 1/28',
        grader: { type: 'fraction', numerator: diff / g, denominator: pick.lcd / g },
        hints: [`Convert both to denominator ${pick.lcd}: ${v1}/${pick.lcd} and ${v2}/${pick.lcd}, then subtract.`],
        solution: `Rewrite over ${pick.lcd} and subtract the smaller numerator from the larger.`,
        solutionMath: `\\frac{${Math.max(v1, v2)}}{${pick.lcd}} - \\frac{${Math.min(v1, v2)}}{${pick.lcd}} = \\frac{${diff / g}}{${pick.lcd / g}}`,
      };
    },
  });

  // ── 2.2 Multiplying, Dividing & Reciprocals (5 templates) ─────────────────

  MM.defineQuestionTemplate({
    id: 'pa2-mult-fracs',
    courseId: 'prealg',
    unit: 'pa2',
    lesson: 'pa2-frac-ops',
    section: '2.2',
    skill: 'pa2.frac-ops',
    skillLabel: 'Multiplying fractions',
    tier: 'core',
    generate(rng) {
      const a = rng.int(2, 7);
      const b = rng.int(3, 9);
      const c = rng.int(2, 8);
      const d = rng.int(3, 9);
      const num = a * c;
      const den = b * d;
      const g = MM.gcd(num, den);
      return {
        prompt: 'Multiply and simplify completely (cross-cancel if you can!):',
        given: `\\frac{${a}}{${b}} \\times \\frac{${c}}{${d}}`,
        label: 'Product',
        placeholder: 'e.g. 4/9',
        grader: { type: 'fraction', numerator: num / g, denominator: den / g },
        hints: [`Multiply top × top (${num}) and bottom × bottom (${den}), then divide by ${g}.`],
        solution: 'Multiply numerators, multiply denominators, and reduce to lowest terms.',
        solutionMath: `\\frac{${a} \\times ${c}}{${b} \\times ${d}} = \\frac{${num}}{${den}} = ${den / g === 1 ? num / g : `\\frac{${num / g}}{${den / g}}`}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa2-div-fracs',
    courseId: 'prealg',
    unit: 'pa2',
    lesson: 'pa2-frac-ops',
    section: '2.2',
    skill: 'pa2.frac-ops',
    skillLabel: 'Dividing fractions (Keep-Change-Flip)',
    tier: 'core',
    generate(rng) {
      const a = rng.int(2, 7);
      const b = rng.int(3, 8);
      const c = rng.int(2, 7);
      const d = rng.int(3, 8);
      const num = a * d;
      const den = b * c;
      const g = MM.gcd(num, den);
      return {
        prompt: 'Divide the fractions using Keep-Change-Flip, and simplify:',
        given: `\\frac{${a}}{${b}} \\div \\frac{${c}}{${d}}`,
        label: 'Quotient',
        placeholder: 'e.g. 5/6',
        grader: { type: 'fraction', numerator: num / g, denominator: den / g },
        hints: [`Rewrite as (${a}/${b}) × (${d}/${c}), then multiply across and simplify.`],
        solution: 'Keep the first fraction, change ÷ to ×, and flip the second fraction.',
        solutionMath: `\\frac{${a}}{${b}} \\times \\frac{${d}}{${c}} = \\frac{${num}}{${den}} = ${den / g === 1 ? num / g : `\\frac{${num / g}}{${den / g}}`}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa2-neg-reciprocal',
    courseId: 'prealg',
    unit: 'pa2',
    lesson: 'pa2-frac-ops',
    section: '2.2',
    skill: 'pa2.frac-ops',
    skillLabel: 'Negative reciprocals',
    tier: 'core',
    generate(rng) {
      const [n, d] = rng.pick([[2, 3], [3, 4], [2, 5], [4, 7], [5, 2], [3, 1], [6, 1]]);
      const isNeg = rng.pick([true, false]);
      const shown = d === 1 ? `${isNeg ? '-' : ''}${n}` : `${isNeg ? '-' : ''}\\frac{${n}}{${d}}`;
      const ansNum = isNeg ? d : -d;
      const ansDen = n;
      return {
        prompt: 'Find the NEGATIVE RECIPROCAL (flip the fraction AND switch its sign):',
        given: shown,
        label: 'Negative reciprocal',
        placeholder: 'e.g. -3/2',
        grader: { type: 'fraction', numerator: ansNum, denominator: ansDen },
        hints: [`Flip ${n}/${d} to ${d}/${n}, and change ${isNeg ? '− to +' : '+ to −'}.`],
        solution: 'Flip numerator and denominator, and switch the sign.',
        solutionMath: `${shown} \\longrightarrow ${ansNum < 0 ? '-' : ''}\\frac{${Math.abs(ansNum)}}{${ansDen}}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa2-applied-recipe',
    courseId: 'prealg',
    unit: 'pa2',
    lesson: 'pa2-frac-ops',
    section: '2.2',
    skill: 'pa2.frac-ops',
    skillLabel: 'Recipe fraction word problem',
    tier: 'applied',
    generate(rng) {
      const cups = rng.pick([3, 4, 5, 6]);
      const perBatch = rng.pick([[2, 3], [3, 4], [1, 2], [3, 5]]);
      const [n, d] = perBatch;
      const num = cups * d;
      const den = n;
      const g = MM.gcd(num, den);
      return {
        prompt: `You have ${cups} cups of flour, and each batch of pancakes needs ${n}/${d} cup of flour. How many batches can you make? (Enter an exact fraction or whole number.)`,
        given: `${cups} \\div \\frac{${n}}{${d}}`,
        label: 'Number of batches',
        placeholder: 'e.g. 8',
        grader: { type: 'fraction', numerator: num / g, denominator: den / g },
        hints: [`Divide total flour by flour per batch: ${cups} × (${d}/${n}).`],
        solution: 'Use Keep-Change-Flip to divide total cups by cups per batch.',
        solutionMath: `${cups} \\div \\frac{${n}}{${d}} = ${cups} \\times \\frac{${d}}{${n}} = ${den / g === 1 ? num / g : `\\frac{${num / g}}{${den / g}}`}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa2-challenge-add-sub-frac',
    courseId: 'prealg',
    unit: 'pa2',
    lesson: 'pa2-frac-ops',
    section: '2.2',
    skill: 'pa2.frac-ops',
    skillLabel: 'Adding & subtracting unlike fractions',
    tier: 'challenge',
    generate(rng) {
      const pairs = [
        [2, 3, 1, 4, 12],
        [3, 4, 1, 6, 12],
        [5, 6, 3, 8, 24],
        [3, 5, 1, 4, 20],
        [5, 8, 1, 6, 24],
      ];
      const [a, b, c, d, lcd] = rng.pick(pairs);
      const isAdd = rng.pick([true, false]);
      const top1 = a * (lcd / b);
      const top2 = c * (lcd / d);
      const resTop = isAdd ? top1 + top2 : top1 - top2;
      const g = MM.gcd(Math.abs(resTop), lcd);
      return {
        prompt: 'Find a common denominator, combine the fractions, and simplify:',
        given: `\\frac{${a}}{${b}} ${isAdd ? '+' : '-'} \\frac{${c}}{${d}}`,
        label: 'Simplified fraction',
        placeholder: 'e.g. 11/12',
        grader: { type: 'fraction', numerator: resTop / g, denominator: lcd / g },
        hints: [`Use LCD = ${lcd}: ${top1}/${lcd} ${isAdd ? '+' : '−'} ${top2}/${lcd}.`],
        solution: `Convert both fractions to denominator ${lcd} and ${isAdd ? 'add' : 'subtract'} the numerators.`,
        solutionMath: `\\frac{${top1}}{${lcd}} ${isAdd ? '+' : '-'} \\frac{${top2}}{${lcd}} = \\frac{${resTop / g}}{${lcd / g}}`,
      };
    },
  });

  // ── 2.3 Unit Rates, Ratios & Percentages (5 templates) ────────────────────

  MM.defineQuestionTemplate({
    id: 'pa2-unit-rate-scale',
    courseId: 'prealg',
    unit: 'pa2',
    lesson: 'pa2-ratios-percents',
    section: '2.3',
    skill: 'pa2.percent',
    skillLabel: 'Unit rates & scaling',
    tier: 'core',
    generate(rng) {
      const rate = rng.pick([2.5, 3, 3.5, 4, 4.5, 6]);
      const pack = rng.pick([4, 6, 8]);
      const cost = rate * pack;
      const target = rng.pick([5, 7, 9, 10]);
      const ans = rate * target;
      return {
        prompt: `A box of ${pack} sports drinks costs $${cost.toFixed(2)}. At the same unit price, how much do ${target} drinks cost?`,
        given: `\\frac{\\$${cost.toFixed(2)}}{${pack}\\text{ drinks}} \\times ${target}`,
        label: 'Total cost ($)',
        placeholder: 'e.g. 17.50',
        grader: { type: 'numeric', expected: ans, tolerance: 0.02 },
        hints: [`First find 1 drink: $${cost.toFixed(2)} ÷ ${pack} = $${rate.toFixed(2)}. Then multiply by ${target}.`],
        solution: 'Find the unit price per drink, then multiply by the new quantity.',
        solutionMath: `\\frac{\\$${cost.toFixed(2)}}{${pack}} = \\$${rate.toFixed(2)} \\implies ${target} \\times \\$${rate.toFixed(2)} = \\$${ans.toFixed(2)}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa2-pct-to-dec',
    courseId: 'prealg',
    unit: 'pa2',
    lesson: 'pa2-ratios-percents',
    section: '2.3',
    skill: 'pa2.percent',
    skillLabel: 'Converting percents to decimals',
    tier: 'core',
    generate(rng) {
      const pct = rng.pick([4, 6, 7.5, 8, 9.5, 12, 15, 2.5, 5.5, 35]);
      const dec = Number((pct / 100).toFixed(4));
      return {
        prompt: 'Convert this percentage into a decimal (remember: divide by 100):',
        given: `${pct}\\%`,
        label: 'Decimal',
        placeholder: 'e.g. 0.06',
        grader: { type: 'numeric', expected: dec, tolerance: 0.0005 },
        hints: ['Move the decimal point TWO places to the left (add a leading 0 if needed!).'],
        solution: `Divide ${pct} by 100.`,
        solutionMath: `${pct}\\% = \\frac{${pct}}{100} = ${dec}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa2-pct-of-number',
    courseId: 'prealg',
    unit: 'pa2',
    lesson: 'pa2-ratios-percents',
    section: '2.3',
    skill: 'pa2.percent',
    skillLabel: 'Finding a percent of a number',
    tier: 'core',
    generate(rng) {
      const pct = rng.pick([10, 15, 20, 25, 30, 40, 5]);
      const base = rng.pick([40, 60, 80, 120, 200, 240]);
      const ans = Number(((pct / 100) * base).toFixed(2));
      return {
        prompt: `Calculate ${pct}% of ${base}:`,
        given: `${pct}\\% \\text{ of } ${base}`,
        label: 'Value',
        placeholder: 'e.g. 18',
        grader: { type: 'numeric', expected: ans, tolerance: 0.02 },
        hints: [`Convert ${pct}% to ${(pct / 100).toFixed(2)}, then multiply by ${base}.`],
        solution: 'Convert percent to decimal and multiply.',
        solutionMath: `${(pct / 100).toFixed(2)} \\times ${base} = ${ans}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa2-applied-discount',
    courseId: 'prealg',
    unit: 'pa2',
    lesson: 'pa2-ratios-percents',
    section: '2.3',
    skill: 'pa2.percent',
    skillLabel: 'Sale price & discount word problem',
    tier: 'applied',
    generate(rng) {
      const price = rng.pick([40, 50, 60, 80, 90, 120]);
      const pct = rng.pick([15, 20, 25, 30]);
      const disc = (pct / 100) * price;
      const sale = price - disc;
      return {
        prompt: `A pair of headphones regularly costs $${price} and is on sale for ${pct}% off. What is the sale price?`,
        given: `\\$${price} \\text{ with } ${pct}\\% \\text{ off}`,
        label: 'Sale price ($)',
        placeholder: 'e.g. 64',
        grader: { type: 'numeric', expected: sale, tolerance: 0.02 },
        hints: [`Discount = ${(pct / 100).toFixed(2)} × $${price} = $${disc.toFixed(2)}. Subtract from $${price}.`],
        solution: `Find ${pct}% of $${price} ($${disc.toFixed(2)}), then subtract from $${price}.`,
        solutionMath: `\\text{Discount} = \\$${disc.toFixed(2)} \\implies \\$${price} - \\$${disc.toFixed(2)} = \\$${sale.toFixed(2)}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa2-challenge-discount-tax',
    courseId: 'prealg',
    unit: 'pa2',
    lesson: 'pa2-ratios-percents',
    section: '2.3',
    skill: 'pa2.percent',
    skillLabel: 'Two-step discount + sales tax challenge',
    tier: 'challenge',
    generate(rng) {
      const price = rng.pick([50, 80, 100, 120]);
      const offPct = rng.pick([20, 25]);
      const taxPct = rng.pick([5, 10]);
      const sale = price * (1 - offPct / 100);
      const total = Number((sale * (1 + taxPct / 100)).toFixed(2));
      return {
        prompt: `A $${price} jacket is ${offPct}% off, and then ${taxPct}% sales tax is added to the sale price. What is the final checkout total?`,
        given: `\\$${price} \\xrightarrow{-${offPct}\\%} \\text{Sale} \\xrightarrow{+${taxPct}\\%\\text{ tax}} \\text{Total}`,
        label: 'Final total ($)',
        placeholder: 'e.g. 84',
        grader: { type: 'numeric', expected: total, tolerance: 0.02 },
        hints: [`Step 1: Sale price = $${price} − $${(price - sale).toFixed(2)} = $${sale.toFixed(2)}. Step 2: Add ${taxPct}% of $${sale.toFixed(2)}.`],
        solution: 'Apply the discount first, then compute sales tax on the discounted price.',
        solutionMath: `\\text{Sale} = \\$${sale.toFixed(2)},\\qquad \\text{Total} = \\$${sale.toFixed(2)} \\times ${(1 + taxPct / 100).toFixed(2)} = \\$${total.toFixed(2)}`,
      };
    },
  });
})(window.MM);
