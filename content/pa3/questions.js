'use strict';

// Pre-Algebra Foundations · Unit 3 Dynamic Question Bank (15 Templates: Core, Applied/Word & Challenge)
(function (MM) {
  // ── 3.1 Variables, Like Terms & Distributing (5 templates) ────────────────

  MM.defineQuestionTemplate({
    id: 'pa3-eval-like-terms',
    courseId: 'prealg',
    unit: 'pa3',
    lesson: 'pa3-variables',
    section: '3.1',
    skill: 'pa3.distributive',
    skillLabel: 'Combining like terms & evaluating',
    tier: 'core',
    generate(rng) {
      const a = rng.int(4, 9);
      const b = rng.int(2, 7);
      const c = rng.int(1, a - 1);
      const d = rng.int(2, 8);
      const x = rng.int(2, 6);
      const coef = a - c;
      const con = b + d;
      const ans = coef * x + con;
      return {
        prompt: `Combine like terms first, then find the value when x = ${x}:`,
        given: `${a}x + ${b} - ${c}x + ${d},\\qquad x = ${x}`,
        label: 'Value',
        placeholder: 'e.g. 25',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: [`Combine x terms (${a}x − ${c}x = ${coef}x) and constants (${b} + ${d} = ${con}), then plug in x = ${x}.`],
        solution: `Simplify to ${coef}x + ${con}, then substitute x = ${x}.`,
        solutionMath: `${coef}x + ${con} \\xrightarrow{x=${x}} ${coef}(${x}) + ${con} = ${ans}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa3-dist-positive',
    courseId: 'prealg',
    unit: 'pa3',
    lesson: 'pa3-variables',
    section: '3.1',
    skill: 'pa3.distributive',
    skillLabel: 'Distributive property (positive)',
    tier: 'core',
    generate(rng) {
      const k = rng.int(2, 7);
      const a = rng.int(2, 5);
      const b = rng.int(2, 8);
      const x = rng.int(2, 5);
      const ans = k * (a * x - b);
      return {
        prompt: `Expand ${k}(${a}x − ${b}) and find its value when x = ${x}:`,
        given: `${k}(${a}x - ${b}) \\quad \\text{at } x = ${x}`,
        label: 'Value',
        placeholder: 'e.g. 18',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: [`Expanded form: ${k * a}x − ${k * b}. Plug in x = ${x}!`],
        solution: `Distribute ${k} into both terms to get ${k * a}x − ${k * b}, then substitute x = ${x}.`,
        solutionMath: `${k * a}x - ${k * b} = ${k * a}(${x}) - ${k * b} = ${ans}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa3-dist-negative-mc',
    courseId: 'prealg',
    unit: 'pa3',
    lesson: 'pa3-variables',
    section: '3.1',
    skill: 'pa3.distributive',
    skillLabel: 'Distributing a negative sign',
    tier: 'core',
    generate(rng) {
      const k = rng.int(2, 6);
      const b = rng.int(2, 7);
      const opts = rng.shuffle([
        { id: 'right', label: `−${k}x + ${k * b}` },
        { id: 'w1', label: `−${k}x − ${k * b}` },
        { id: 'w2', label: `−${k}x + ${b}` },
        { id: 'w3', label: `${k}x − ${k * b}` },
      ]);
      return {
        prompt: 'Which expression is the correct expansion of this product?',
        given: `-${k}(x - ${b})`,
        options: opts,
        grader: { type: 'multiple-choice', expected: 'right' },
        hints: [`Multiply −${k} by BOTH x and −${b}: (−${k})(−${b}) = +${k * b}!`],
        solution: `Distribute −${k} to both terms, watching (−)(−) = +.`,
        solutionMath: `-${k}(x - ${b}) = -${k}x + ${k * b}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa3-applied-perimeter-expr',
    courseId: 'prealg',
    unit: 'pa3',
    lesson: 'pa3-variables',
    section: '3.1',
    skill: 'pa3.distributive',
    skillLabel: 'Rectangle perimeter algebra story',
    tier: 'applied',
    generate(rng) {
      const extra = rng.int(3, 9);
      const w = rng.int(4, 12);
      const perim = 2 * w + 2 * (w + extra);
      return {
        prompt: `A rectangular garden has width w and length (w + ${extra}). Write the simplified perimeter expression 2w + 2(w + ${extra}), then find the perimeter in metres when w = ${w} m.`,
        given: `P = 2w + 2(w + ${extra}),\\qquad w = ${w}`,
        label: 'Perimeter (m)',
        placeholder: 'e.g. 34',
        grader: { type: 'numeric', expected: perim, tolerance: 0.01 },
        hints: [`Expand: 2w + 2w + ${2 * extra} = 4w + ${2 * extra}. Now plug in w = ${w}.`],
        solution: `Expand 2(w + ${extra}) and combine like terms to get 4w + ${2 * extra}.`,
        solutionMath: `P = 4w + ${2 * extra} = 4(${w}) + ${2 * extra} = ${perim}\\text{ m}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa3-challenge-two-brackets',
    courseId: 'prealg',
    unit: 'pa3',
    lesson: 'pa3-variables',
    section: '3.1',
    skill: 'pa3.distributive',
    skillLabel: 'Expanding & simplifying two brackets',
    tier: 'challenge',
    generate(rng) {
      const a = rng.int(2, 5);
      const b = rng.int(2, 6);
      const c = rng.int(2, 5);
      const d = rng.int(2, 6);
      const coef = a - c;
      const con = a * b + c * d;
      const x = rng.int(2, 5);
      const ans = coef * x + con;
      return {
        prompt: `Expand and simplify carefully (watch the minus sign!), then evaluate at x = ${x}:`,
        given: `${a}(x + ${b}) - ${c}(x - ${d}),\\qquad x = ${x}`,
        label: 'Value at x',
        placeholder: 'e.g. 24',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: [`First expand: ${a}x + ${a * b} − ${c}x + ${c * d}. Combine like terms, then plug in x = ${x}.`],
        solution: `Distribute −${c} into (x − ${d}) to get −${c}x + ${c * d}, combine like terms, then evaluate.`,
        solutionMath: `${a}x + ${a * b} - ${c}x + ${c * d} = ${coef}x + ${con} \\xrightarrow{x=${x}} ${ans}`,
      };
    },
  });

  // ── 3.2 Solving 1- & 2-Step Equations (5 templates) ───────────────────────

  MM.defineQuestionTemplate({
    id: 'pa3-two-step-pos',
    courseId: 'prealg',
    unit: 'pa3',
    lesson: 'pa3-one-two-step',
    section: '3.2',
    skill: 'pa3.two-step',
    skillLabel: 'Solving two-step equations',
    tier: 'core',
    generate(rng) {
      const a = rng.int(2, 8);
      const x = rng.int(2, 11);
      const b = rng.int(2, 12);
      const isAdd = rng.pick([true, false]);
      const rhs = isAdd ? a * x + b : a * x - b;
      return {
        prompt: 'Solve for x (keep both pans of the balance scale equal!):',
        given: `${a}x ${isAdd ? '+' : '-'} ${b} = ${rhs}`,
        label: 'x =',
        placeholder: 'e.g. 6',
        grader: { type: 'numeric', expected: x, tolerance: 0.01 },
        hints: [`First ${isAdd ? `subtract ${b}` : `add ${b}`} on both sides to get ${a}x = ${a * x}, then divide by ${a}.`],
        solution: `Undo ${isAdd ? `+${b}` : `−${b}`} first, then divide by ${a}.`,
        solutionMath: `${a}x = ${a * x} \\implies x = ${x}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa3-two-step-neg-coef',
    courseId: 'prealg',
    unit: 'pa3',
    lesson: 'pa3-one-two-step',
    section: '3.2',
    skill: 'pa3.two-step',
    skillLabel: 'Equations with negative coefficients',
    tier: 'core',
    generate(rng) {
      const a = -rng.int(2, 6);
      const x = rng.pick([-1, 1]) * rng.int(2, 9);
      const b = rng.int(3, 14);
      const rhs = a * x + b;
      return {
        prompt: 'Solve for x (watch the negative sign when dividing!):',
        given: `${a}x + ${b} = ${rhs}`,
        label: 'x =',
        placeholder: 'e.g. -4',
        grader: { type: 'numeric', expected: x, tolerance: 0.01 },
        hints: [`Subtract ${b} from both sides: ${a}x = ${rhs - b}. Then divide by ${a}.`],
        solution: `Subtract ${b} from both sides, then divide by ${a}.`,
        solutionMath: `${a}x = ${rhs - b} \\implies x = \\frac{${rhs - b}}{${a}} = ${x}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa3-two-step-div',
    courseId: 'prealg',
    unit: 'pa3',
    lesson: 'pa3-one-two-step',
    section: '3.2',
    skill: 'pa3.two-step',
    skillLabel: 'Two-step equations with division',
    tier: 'core',
    generate(rng) {
      const d = rng.int(2, 6);
      const q = rng.pick([-4, -3, -2, 2, 3, 4, 5]);
      const x = q * d;
      const b = rng.int(2, 9);
      const rhs = q + b;
      return {
        prompt: 'Solve for x:',
        given: `\\frac{x}{${d}} + ${b} = ${rhs}`,
        label: 'x =',
        placeholder: 'e.g. -12',
        grader: { type: 'numeric', expected: x, tolerance: 0.01 },
        hints: [`Subtract ${b} from both sides first: x/${d} = ${q}. Then multiply by ${d}.`],
        solution: `Subtract ${b}, then multiply both sides by ${d}.`,
        solutionMath: `\\frac{x}{${d}} = ${q} \\implies x = ${d}(${q}) = ${x}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa3-applied-saving-goal',
    courseId: 'prealg',
    unit: 'pa3',
    lesson: 'pa3-one-two-step',
    section: '3.2',
    skill: 'pa3.two-step',
    skillLabel: 'Allowance savings equation word problem',
    tier: 'applied',
    generate(rng) {
      const start = rng.pick([15, 20, 25, 30]);
      const perWeek = rng.pick([6, 8, 10, 12]);
      const weeks = rng.int(4, 10);
      const goal = start + perWeek * weeks;
      return {
        prompt: `You already have $${start} saved and earn $${perWeek} per week doing chores. How many weeks w will it take to reach $${goal}? (Solve ${perWeek}w + ${start} = ${goal}.)`,
        given: `${perWeek}w + ${start} = ${goal}`,
        label: 'Weeks (w)',
        placeholder: 'e.g. 6',
        grader: { type: 'numeric', expected: weeks, tolerance: 0.01 },
        hints: [`Subtract $${start} from $${goal} to see how much more you need ($${goal - start}), then divide by $${perWeek}.`],
        solution: 'Subtract your starting savings and divide by your weekly earnings.',
        solutionMath: `${perWeek}w = ${goal - start} \\implies w = ${weeks}\\text{ weeks}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa3-challenge-brackets-eq',
    courseId: 'prealg',
    unit: 'pa3',
    lesson: 'pa3-one-two-step',
    section: '3.2',
    skill: 'pa3.two-step',
    skillLabel: 'Solving equations with brackets',
    tier: 'challenge',
    generate(rng) {
      const k = rng.int(2, 6);
      const x = rng.int(-5, 9);
      const c = rng.int(2, 7);
      const rhs = k * (x - c);
      return {
        prompt: 'Solve for x (try dividing by the outside number first, or expanding!):',
        given: `${k}(x - ${c}) = ${rhs}`,
        label: 'x =',
        placeholder: 'e.g. 8',
        grader: { type: 'numeric', expected: x, tolerance: 0.01 },
        hints: [`Divide both sides by ${k}: x − ${c} = ${x - c}. Then add ${c} to both sides.`],
        solution: `Divide by ${k} first, then add ${c}.`,
        solutionMath: `x - ${c} = ${x - c} \\implies x = ${x}`,
      };
    },
  });

  // ── 3.3 Variables on Both Sides, Fractions & Proportions (5 templates) ────

  MM.defineQuestionTemplate({
    id: 'pa3-both-sides',
    courseId: 'prealg',
    unit: 'pa3',
    lesson: 'pa3-proportions-x',
    section: '3.3',
    skill: 'pa3.proportions',
    skillLabel: 'Equations with x on both sides',
    tier: 'core',
    generate(rng) {
      const a = rng.int(4, 9);
      const c = rng.int(1, a - 2);
      const x = rng.int(2, 9);
      const b = rng.int(2, 10);
      const d = (a - c) * x + b;
      return {
        prompt: 'Solve for x by gathering the x terms on one side first:',
        given: `${a}x + ${b} = ${c}x + ${d}`,
        label: 'x =',
        placeholder: 'e.g. 5',
        grader: { type: 'numeric', expected: x, tolerance: 0.01 },
        hints: [`Subtract ${c}x from both sides: ${a - c}x + ${b} = ${d}. Then subtract ${b} and divide by ${a - c}.`],
        solution: `Subtract ${c}x from both sides, subtract ${b}, then divide by ${a - c}.`,
        solutionMath: `${a - c}x + ${b} = ${d} \\implies ${a - c}x = ${d - b} \\implies x = ${x}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa3-prop-top',
    courseId: 'prealg',
    unit: 'pa3',
    lesson: 'pa3-proportions-x',
    section: '3.3',
    skill: 'pa3.proportions',
    skillLabel: 'Proportions (x in numerator)',
    tier: 'core',
    generate(rng) {
      const dec = rng.pick([0.4, 0.5, 0.6, 0.75, 0.8]);
      const den = rng.pick([10, 20, 24, 30, 40]);
      const ans = Number((dec * den).toFixed(2));
      return {
        prompt: 'Solve for x (check whether x is on top or on bottom!):',
        given: `${dec} = \\frac{x}{${den}}`,
        label: 'x =',
        placeholder: 'e.g. 12',
        grader: { type: 'numeric', expected: ans, tolerance: 0.02 },
        hints: [`x is on TOP (numerator), so multiply both sides by ${den}: x = ${den} × ${dec}.`],
        solution: `Multiply both sides by ${den}.`,
        solutionMath: `x = ${den} \\times ${dec} = ${ans}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa3-prop-bottom',
    courseId: 'prealg',
    unit: 'pa3',
    lesson: 'pa3-proportions-x',
    section: '3.3',
    skill: 'pa3.proportions',
    skillLabel: 'Proportions (x in denominator)',
    tier: 'core',
    generate(rng) {
      const dec = rng.pick([0.2, 0.25, 0.4, 0.5, 0.8]);
      const ans = rng.pick([10, 15, 20, 25, 30]);
      const top = Number((dec * ans).toFixed(2));
      return {
        prompt: 'Solve for x carefully — notice x is in the denominator!',
        given: `${dec} = \\frac{${top}}{x}`,
        label: 'x =',
        placeholder: 'e.g. 20',
        grader: { type: 'numeric', expected: ans, tolerance: 0.02 },
        hints: [`x is on the BOTTOM, so swap x and ${dec} and divide: x = ${top} ÷ ${dec}.`],
        solution: `Multiply by x then divide by ${dec} (swap & divide).`,
        solutionMath: `${dec}x = ${top} \\implies x = \\frac{${top}}{${dec}} = ${ans}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa3-applied-compare-plans',
    courseId: 'prealg',
    unit: 'pa3',
    lesson: 'pa3-proportions-x',
    section: '3.3',
    skill: 'pa3.proportions',
    skillLabel: 'Comparing two plans word problem',
    tier: 'applied',
    generate(rng) {
      const m = rng.int(4, 10);
      const r1 = rng.pick([5, 6, 7]);
      const r2 = r1 + rng.pick([2, 3, 4]);
      const fee1 = (r2 - r1) * m;
      return {
        prompt: `Arcade A charges a $${fee1} entry fee plus $${r1} per game. Arcade B has NO entry fee and charges $${r2} per game. After how many games g do both arcades cost the exact same amount?`,
        given: `${r1}g + ${fee1} = ${r2}g`,
        label: 'Games (g)',
        placeholder: 'e.g. 6',
        grader: { type: 'numeric', expected: m, tolerance: 0.01 },
        hints: [`Subtract ${r1}g from both sides: ${fee1} = ${r2 - r1}g, then divide by ${r2 - r1}.`],
        solution: 'Set both cost formulas equal and solve for g.',
        solutionMath: `${fee1} = ${r2 - r1}g \\implies g = ${m}\\text{ games}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa3-challenge-clear-lcd',
    courseId: 'prealg',
    unit: 'pa3',
    lesson: 'pa3-proportions-x',
    section: '3.3',
    skill: 'pa3.proportions',
    skillLabel: 'Clearing denominators with LCD',
    tier: 'challenge',
    generate(rng) {
      const sets = [
        { d1: 2, d2: 3, lcd: 6, mult: 5 },
        { d1: 2, d2: 4, lcd: 4, mult: 3 },
        { d1: 3, d2: 4, lcd: 12, mult: 7 },
        { d1: 2, d2: 5, lcd: 10, mult: 7 },
      ];
      const s = rng.pick(sets);
      const k = rng.int(1, 4);
      const x = s.lcd * k;
      const rhs = s.mult * k;
      return {
        prompt: 'Multiply every term by the LCD to clear the fractions, then solve for x:',
        given: `\\frac{x}{${s.d1}} + \\frac{x}{${s.d2}} = ${rhs}`,
        label: 'x =',
        placeholder: 'e.g. 12',
        grader: { type: 'numeric', expected: x, tolerance: 0.01 },
        hints: [`Multiply every term by LCD = ${s.lcd}: ${s.lcd / s.d1}x + ${s.lcd / s.d2}x = ${s.lcd * rhs}.`],
        solution: `Multiply through by ${s.lcd} to get ${s.mult}x = ${s.lcd * rhs}, then divide by ${s.mult}.`,
        solutionMath: `${s.lcd / s.d1}x + ${s.lcd / s.d2}x = ${s.lcd * rhs} \\implies ${s.mult}x = ${s.lcd * rhs} \\implies x = ${x}`,
      };
    },
  });
})(window.MM);
