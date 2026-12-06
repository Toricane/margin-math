'use strict';

// Dynamic backwards-constructed question templates for Chapter 7 · Systems of Linear Equations (6 skills).
(function (MM) {
  const sTerm = (c, v = '') => (c === 0 ? '' : (c > 0 ? `+ ${c === 1 && v ? '' : c}${v}` : `- ${Math.abs(c) === 1 && v ? '' : Math.abs(c)}${v}`));

  MM.defineQuestionTemplate({
    id: 'ch7.sys.graph',
    unit: 'ch7',
    lesson: 'ch7-graphing-systems',
    section: '7.2',
    skill: 'ch7.sys.graph',
    skillLabel: 'Find intersection of two graphed lines',
    generate(rng) {
      const ix = rng.int(-2, 3);
      const iy = rng.int(-2, 3);
      const m1 = rng.pick([1, 2]);
      const m2 = rng.pick([-1, -2]);
      const b1 = iy - m1 * ix;
      const b2 = iy - m2 * ix;
      const eq1 = `y = ${m1 === 1 ? '' : m1}x ${sTerm(b1)}`;
      const eq2 = `y = ${m2 === -1 ? '-' : m2}x ${sTerm(b2)}`;
      return {
        prompt: `Read the intersection point (x, y) of the graphed system ${eq1} and ${eq2}.`,
        promptVisual: {
          type: 'system-graph',
          title: 'Find the intersection (x, y)',
          bounds: { left: -5, right: 5, bottom: -5, top: 5 },
          tickStep: 1,
          line1: [[ix - 2, iy - 2 * m1], [ix + 2, iy + 2 * m1]],
          line2: [[ix - 2, iy - 2 * m2], [ix + 2, iy + 2 * m2]],
          l1Label: eq1,
          l2Label: eq2,
        },
        label: 'Solution (x, y)',
        placeholder: 'e.g. (2, -1)',
        chips: ['(', ')', ',', '−'],
        grader: { type: 'ordered-pair', expected: [ix, iy], correctMsg: `Spot on! Both lines cross at (${ix}, ${iy}).` },
        hints: ['Look at where the blue and red lines cross.', `Verify x = ${ix}, y = ${iy} in both equations.`],
        solution: `Both lines pass through (${ix}, ${iy}).`,
        solutionMath: `(x, y) = (${ix}, ${iy})`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch7.sys.verify',
    unit: 'ch7',
    lesson: 'ch7-graphing-systems',
    section: '7.1',
    skill: 'ch7.sys.verify',
    skillLabel: 'Verify a candidate solution',
    generate(rng) {
      const x = rng.int(-3, 4);
      const y = rng.int(-3, 4);
      const isSol = rng.next() < 0.5;
      const c1 = 2 * x + y;
      const c2 = x - 3 * y + (isSol ? 0 : rng.pick([2, 4, -3]));
      return {
        prompt: `Is (${x}, ${y}) a solution to the system below?`,
        given: `\\begin{cases} 2x + y = ${c1} \\\\ x - 3y = ${c2} \\end{cases}`,
        options: [
          { id: 'yes', label: 'Yes — it satisfies both equations' },
          { id: 'no', label: 'No — it fails at least one equation' },
        ],
        grader: {
          type: 'multiple-choice',
          expected: isSol ? 'yes' : 'no',
          correctMsg: isSol
            ? `Correct! Both equations hold true for (${x}, ${y}).`
            : `Correct! Eq 1 works (${c1}), but Eq 2 gives ${x - 3 * y} ≠ ${c2}.`,
        },
        hints: [`Substitute x = ${x} and y = ${y} into BOTH equations.`],
        solution: isSol ? 'Both left sides equal their right sides.' : `In Eq 2, ${x} − 3(${y}) = ${x - 3 * y} ≠ ${c2}.`,
        solutionMath: `2(${x}) + (${y}) = ${c1}, \\qquad ${x} - 3(${y}) = ${x - 3 * y}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch7.sys.algebra',
    unit: 'ch7',
    lesson: 'ch7-algebraic-systems',
    section: '7.4',
    skill: 'ch7.sys.algebra',
    skillLabel: 'Solve system by substitution',
    generate(rng) {
      const x = rng.int(-4, 5);
      const y = rng.int(-4, 5);
      const m = rng.pick([-3, -2, 2, 3]);
      const b = y - m * x;
      const a2 = rng.pick([2, 3, 4]);
      const c2 = a2 * x + y;
      return {
        prompt: 'Solve this system by substitution and write your answer as an ordered pair (x, y).',
        given: `\\begin{cases} y = ${m}x ${sTerm(b)} \\\\ ${a2}x + y = ${c2} \\end{cases}`,
        label: 'Solution (x, y)',
        placeholder: 'e.g. (3, -2)',
        chips: ['(', ')', ',', '−'],
        grader: { type: 'ordered-pair', expected: [x, y], correctMsg: `Spot on! Solution is (${x}, ${y}).` },
        hints: [
          `Substitute y = ${m}x ${sTerm(b)} into ${a2}x + y = ${c2}.`,
          `Combine x-terms: ${a2 + m}x ${sTerm(b)} = ${c2} → x = ${x}.`,
        ],
        solution: 'Substitute Eq 1 into Eq 2, solve for x, then back-substitute for y.',
        solutionMath: `${a2 + m}x ${sTerm(b)} = ${c2} \\implies x = ${x}, \\quad y = ${y} \\implies (${x}, ${y})`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch7.sys.elim',
    unit: 'ch7',
    lesson: 'ch7-algebraic-systems',
    section: '7.5',
    skill: 'ch7.sys.elim',
    skillLabel: 'Solve system by elimination',
    generate(rng) {
      const x = rng.int(-4, 5);
      const y = rng.int(-4, 5);
      const a1 = rng.pick([2, 3, 4]);
      const a2 = rng.pick([1, 2, 3]);
      const b = rng.pick([2, 3, 4]);
      const c1 = a1 * x + b * y;
      const c2 = a2 * x - b * y;
      return {
        prompt: 'Solve this system by elimination and enter the ordered pair (x, y).',
        given: `\\begin{cases} ${a1}x + ${b}y = ${c1} \\\\ ${a2 === 1 ? '' : a2}x - ${b}y = ${c2} \\end{cases}`,
        label: 'Solution (x, y)',
        placeholder: 'e.g. (2, 1)',
        chips: ['(', ')', ',', '−'],
        grader: { type: 'ordered-pair', expected: [x, y], correctMsg: `Awesome! Adding the equations gives ${a1 + a2}x = ${c1 + c2} → (${x}, ${y}).` },
        hints: [
          `Notice +${b}y and −${b}y are opposites — add both equations straight down!`,
          `${a1 + a2}x = ${c1 + c2} gives x = ${x}. Substitute back to find y.`,
        ],
        solution: 'Add the two equations to cancel y, solve for x, then find y.',
        solutionMath: `${a1 + a2}x = ${c1 + c2} \\implies x = ${x}, \\quad y = ${y} \\implies (${x}, ${y})`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch7.sys.count',
    unit: 'ch7',
    lesson: 'ch7-num-solutions',
    section: '7.6',
    skill: 'ch7.sys.count',
    skillLabel: 'Determine number of solutions (0, 1, or ∞)',
    generate(rng) {
      const kind = rng.pick(['one', 'none', 'inf']);
      const a = rng.pick([2, 3, 4]);
      const b = rng.pick([-3, -2, 2, 3]);
      const c = rng.int(2, 9);
      const k = rng.pick([2, 3]);
      let eq2;
      if (kind === 'inf') eq2 = `${a * k}x ${sTerm(b * k, 'y')} = ${c * k}`;
      else if (kind === 'none') eq2 = `${a * k}x ${sTerm(b * k, 'y')} = ${c * k + rng.pick([3, 5, -4])}`;
      else eq2 = `${a}x ${sTerm(-b, 'y')} = ${c + 2}`;
      const eq1 = `${a}x ${sTerm(b, 'y')} = ${c}`;
      return {
        prompt: 'Determine the number of solutions for this linear system without graphing.',
        given: `\\begin{cases} ${eq1} \\\\ ${eq2} \\end{cases}`,
        options: [
          { id: 'one', label: 'Exactly one solution (different slopes)' },
          { id: 'none', label: 'No solution (same slope, different y-intercepts)' },
          { id: 'inf', label: 'Infinitely many solutions (same slope and y-intercept)' },
        ],
        grader: {
          type: 'multiple-choice',
          expected: kind,
          correctMsg: kind === 'inf'
            ? `Correct! Eq 2 is exactly ${k}× Eq 1 — identical coincident lines.`
            : kind === 'none'
              ? 'Correct! The x and y coefficients scale identically (same slope), but the constant does not — parallel lines.'
              : 'Correct! The two lines have different slopes, so they intersect at exactly one point.',
        },
        hints: ['Compare the ratios of the x-coefficients, y-coefficients, and constants (or rewrite in y = mx + b).'],
        solution: kind === 'inf' ? `Eq 2 = ${k} × Eq 1 → coincident lines.` : kind === 'none' ? 'Same slope, different y-intercepts → parallel lines.' : 'Different slopes → unique intersection.',
        solutionMath: kind === 'inf' ? '\\infty \\text{ solutions}' : kind === 'none' ? '0 \\text{ solutions}' : '1 \\text{ solution}',
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch7.sys.word',
    unit: 'ch7',
    lesson: 'ch7-num-solutions',
    section: '7.1',
    skill: 'ch7.sys.word',
    skillLabel: 'Solve a two-variable word problem',
    generate(rng) {
      const w = rng.int(4, 12);
      const diff = rng.int(2, 6);
      const l = w + diff;
      const perim = 2 * l + 2 * w;
      return {
        prompt: `The perimeter of a rectangle is ${perim} cm, and its length is ${diff} cm longer than its width. What is the length of the rectangle (in cm)?`,
        label: 'Length (cm)',
        placeholder: 'e.g. 11',
        chips: [],
        grader: { type: 'numeric', expected: l, correctMsg: `Spot on! Width = ${w} cm and Length = ${l} cm (2(${l}) + 2(${w}) = ${perim}).` },
        hints: [`Set up 2l + 2w = ${perim} and l = w + ${diff}.`, `Substitute l = w + ${diff} to get 4w + ${2 * diff} = ${perim}.`],
        solution: 'Substitute l = w + diff into the perimeter equation.',
        solutionMath: `2(w + ${diff}) + 2w = ${perim} \\implies 4w = ${perim - 2 * diff} \\implies w = ${w},\\; l = ${l}\\text{ cm}`,
      };
    },
  });
})(window.MM);
