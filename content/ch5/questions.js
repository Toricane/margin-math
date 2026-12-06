'use strict';

// Dynamic backwards-constructed question templates for Chapter 5 · Relations and Functions (8 skills).
(function (MM) {
  const sTerm = (c) => (c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`);

  MM.defineQuestionTemplate({
    id: 'ch5.fn.identify',
    unit: 'ch5',
    lesson: 'ch5-functions',
    section: '5.2',
    skill: 'ch5.fn.identify',
    skillLabel: 'Identify whether a relation is a function',
    generate(rng) {
      const isFunc = rng.next() < 0.5;
      const x1 = rng.int(1, 3);
      const x2 = x1 + rng.int(1, 2);
      const x3 = x2 + rng.int(1, 2);
      const y1 = rng.int(2, 9);
      const y2 = rng.int(2, 9);
      const y3 = rng.int(2, 9);
      const pairs = isFunc
        ? `\\{(${x1}, ${y1}),\\; (${x2}, ${y2}),\\; (${x3}, ${y1})\\}`
        : `\\{(${x1}, ${y1}),\\; (${x1}, ${y1 + 3}),\\; (${x2}, ${y2})\\}`;
      return {
        prompt: 'Is this set of ordered pairs a function?',
        given: pairs,
        options: [
          { id: 'yes', label: 'Yes — every input has exactly one output' },
          { id: 'no', label: 'No — at least one input maps to two different outputs' },
        ],
        grader: {
          type: 'multiple-choice',
          expected: isFunc ? 'yes' : 'no',
          correctMsg: isFunc
            ? 'Correct! All x-values are distinct, so each input has exactly one output (repeating y-values are allowed!).'
            : `Correct! The input x = ${x1} maps to both ${y1} and ${y1 + 3}, so it is not a function.`,
        },
        hints: ['Check whether any first coordinate (x-value) repeats with a different y-value.'],
        solution: isFunc ? 'Every domain value appears only once.' : `Input ${x1} has two different outputs (${y1} and ${y1 + 3}).`,
        solutionMath: pairs,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch5.fn.eval',
    unit: 'ch5',
    lesson: 'ch5-functions',
    section: '5.2',
    skill: 'ch5.fn.eval',
    skillLabel: 'Evaluate function notation f(a)',
    generate(rng) {
      const m = rng.pick([-5, -4, -3, -2, 2, 3, 4, 5]);
      const b = rng.pick([-9, -7, -5, -3, 3, 5, 7, 9]);
      const x = rng.int(-5, 5);
      const y = m * x + b;
      return {
        prompt: `Given f(x) = ${m}x ${sTerm(b)}, evaluate f(${MM.formatSigned(x)}).`,
        given: `f(x) = ${m}x ${sTerm(b)}`,
        label: `f(${MM.formatSigned(x)})`,
        placeholder: 'e.g. -11',
        chips: ['−'],
        grader: { type: 'numeric', expected: y, correctMsg: `Spot on! f(${MM.formatSigned(x)}) = ${m}(${x}) ${sTerm(b)} = ${y}.` },
        hints: [`Substitute x = ${x} into ${m}x ${sTerm(b)}.`, `Compute ${m * x} ${sTerm(b)}.`],
        solution: `Replace x with ${x} and simplify.`,
        solutionMath: `f(${x}) = ${m}(${x}) ${sTerm(b)} = ${m * x} ${sTerm(b)} = ${y}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch5.fn.solve',
    unit: 'ch5',
    lesson: 'ch5-domain-range',
    section: '5.2',
    skill: 'ch5.fn.solve',
    skillLabel: 'Solve for x given f(x) = k',
    generate(rng) {
      const m = rng.pick([-4, -3, -2, 2, 3, 4, 5]);
      const xAns = rng.int(-6, 6);
      const b = rng.int(-8, 8);
      const k = m * xAns + b;
      return {
        prompt: `For f(x) = ${m}x ${sTerm(b)}, find the value of x when f(x) = ${MM.formatSigned(k)}.`,
        given: `f(x) = ${m}x ${sTerm(b)}, \\quad f(x) = ${k}`,
        label: 'Value of x',
        placeholder: 'e.g. 4',
        chips: ['−'],
        grader: { type: 'numeric', expected: xAns, correctMsg: `Exact! ${m}x ${sTerm(b)} = ${k} gives x = ${xAns}.` },
        hints: [`Set ${m}x ${sTerm(b)} = ${k}.`, `Isolate ${m}x = ${k - b}, then divide by ${m}.`],
        solution: 'Set the rule equal to the given output and solve for x.',
        solutionMath: `${m}x ${sTerm(b)} = ${k} \\implies ${m}x = ${k - b} \\implies x = ${xAns}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch5.dr.read',
    unit: 'ch5',
    lesson: 'ch5-domain-range',
    section: '5.5',
    skill: 'ch5.dr.read',
    skillLabel: 'Identify domain or range from a graph',
    generate(rng) {
      const x1 = rng.int(-4, -1);
      const x2 = rng.int(1, 5);
      const y1 = rng.int(-2, 1);
      const y2 = rng.int(2, 5);
      const askDomain = rng.next() < 0.5;
      const dStr = `${MM.formatSigned(x1)} ≤ x ≤ ${x2}`;
      const rStr = `${MM.formatSigned(y1)} ≤ y ≤ ${y2}`;
      return {
        prompt: `What is the ${askDomain ? 'domain' : 'range'} of the continuous graph shown?`,
        promptVisual: {
          type: 'story-graph',
          title: 'Read endpoints carefully',
          bounds: { left: -5, right: 6, bottom: -3, top: 6 },
          xStep: 1,
          yStep: 1,
          points: [[x1, y1, 'dot'], [Math.round((x1 + x2) / 2), y2, 'dot'], [x2, y1 + 1, 'dot']],
        },
        options: [
          { id: 'dom', label: dStr },
          { id: 'ran', label: rStr },
          { id: 'swp', label: `${MM.formatSigned(y1)} ≤ x ≤ ${y2}` },
          { id: 'all', label: 'All real numbers (x ∈ ℝ)' },
        ],
        grader: {
          type: 'multiple-choice',
          expected: askDomain ? 'dom' : 'ran',
          correctMsg: askDomain ? `Spot on! Leftmost x is ${x1} and rightmost x is ${x2}.` : `Spot on! Lowest y is ${y1} and highest y is ${y2}.`,
        },
        hints: [askDomain ? 'Domain reads left-to-right along the x-axis.' : 'Range reads bottom-to-top along the y-axis.'],
        solution: askDomain ? `Read x from ${x1} to ${x2}.` : `Read y from ${y1} to ${y2}.`,
        solutionMath: askDomain ? `${x1} \\le x \\le ${x2}` : `${y1} \\le y \\le ${y2}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch5.lin.identify',
    unit: 'ch5',
    lesson: 'ch5-linear-relations',
    section: '5.6',
    skill: 'ch5.lin.identify',
    skillLabel: 'Identify linear vs. non-linear relations',
    generate(rng) {
      const bank = [
        { desc: 'y = 4x − 7', lin: true, why: 'First degree in x and y → constant rate of change (linear).' },
        { desc: 'y = x² + 3', lin: false, why: 'The x² term gives a curved parabola with changing first differences (non-linear).' },
        { desc: 'A taxi charges $4 base fare plus $2.25 per kilometre', lin: true, why: 'Every extra km adds a constant $2.25 (linear).' },
        { desc: 'A bacteria colony doubles every hour', lin: false, why: 'Doubling multiplies by 2 each hour instead of adding a constant amount (non-linear).' },
        { desc: '3x + 2y = 12', lin: true, why: 'Degree 1 in both x and y, so its graph is a straight line (linear).' },
      ];
      const p = rng.pick(bank);
      return {
        prompt: `Determine whether this relation is linear or non-linear: ${p.desc}`,
        options: [
          { id: 'lin', label: 'Linear relation (constant rate of change)' },
          { id: 'non', label: 'Non-linear relation (changing rate of change)' },
        ],
        grader: { type: 'multiple-choice', expected: p.lin ? 'lin' : 'non', correctMsg: `Correct! ${p.why}` },
        hints: ['Does y change by the exact same amount every time x increases by 1?'],
        solution: p.why,
        solutionMath: p.lin ? '\\text{Linear (constant } \\Delta y / \\Delta x \\text{)}' : '\\text{Non-linear}',
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch5.lin.rate',
    unit: 'ch5',
    lesson: 'ch5-linear-relations',
    section: '5.7',
    skill: 'ch5.lin.rate',
    skillLabel: 'Compute rate of change in context',
    generate(rng) {
      const rate = rng.pick([-15, -12, -8, -6, 12, 18, 25, 30]);
      const t1 = rng.int(1, 3);
      const dt = rng.int(2, 5);
      const t2 = t1 + dt;
      const v1 = rate < 0 ? 180 + rng.int(0, 40) : 20 + rng.int(0, 30);
      const v2 = v1 + rate * dt;
      return {
        prompt: `A linear quantity equals ${v1} units at t = ${t1} h and changes steadily to ${v2} units at t = ${t2} h. What is its rate of change in units per hour?`,
        label: 'Rate of change (units/h)',
        placeholder: 'e.g. -12',
        chips: ['−'],
        grader: { type: 'numeric', expected: rate, correctMsg: `Spot on! (${v2} − ${v1}) / (${t2} − ${t1}) = ${rate} units/h.` },
        hints: [`Rate = (change in value) / (change in time).`, `Compute (${v2} − ${v1}) / (${t2} − ${t1}).`],
        solution: 'Divide the change in dependent value by the change in time.',
        solutionMath: `\\text{Rate} = \\frac{${v2} - ${v1}}{${t2} - ${t1}} = \\frac{${v2 - v1}}{${dt}} = ${rate}\\text{ units/h}`,
      };
    },
  });
})(window.MM);
