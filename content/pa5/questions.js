'use strict';

// Pre-Algebra Foundations · Unit 5 Dynamic Question Bank (15 Templates: Core, Applied/Word & Challenge)
(function (MM) {
  // ── 5.1 4-Quadrant Coordinate Plane (5 templates) ─────────────────────────

  MM.defineQuestionTemplate({
    id: 'pa5-identify-quadrant',
    courseId: 'prealg',
    unit: 'pa5',
    lesson: 'pa5-coord-plane',
    section: '5.1',
    skill: 'pa5.coord-plane',
    skillLabel: 'Identifying quadrants & axes',
    tier: 'core',
    generate(rng) {
      const cases = [
        { x: rng.int(2, 8), y: rng.int(2, 8), ans: 'Q1', label: 'Quadrant I (+, +)' },
        { x: -rng.int(2, 8), y: rng.int(2, 8), ans: 'Q2', label: 'Quadrant II (−, +)' },
        { x: -rng.int(2, 8), y: -rng.int(2, 8), ans: 'Q3', label: 'Quadrant III (−, −)' },
        { x: rng.int(2, 8), y: -rng.int(2, 8), ans: 'Q4', label: 'Quadrant IV (+, −)' },
      ];
      const pick = rng.pick(cases);
      const opts = rng.shuffle([
        { id: 'Q1', label: 'Quadrant I (top-right)' },
        { id: 'Q2', label: 'Quadrant II (top-left)' },
        { id: 'Q3', label: 'Quadrant III (bottom-left)' },
        { id: 'Q4', label: 'Quadrant IV (bottom-right)' },
      ]);
      return {
        prompt: `Which quadrant does the point (${pick.x}, ${pick.y}) lie in?`,
        given: `(${pick.x}, ${pick.y})`,
        options: opts,
        grader: { type: 'multiple-choice', expected: pick.ans },
        hints: [`x is ${pick.x > 0 ? 'positive (right)' : 'negative (left)'} and y is ${pick.y > 0 ? 'positive (up)' : 'negative (down)'}.`],
        solution: `Check the signs of x and y: (${pick.x}, ${pick.y}) is in ${pick.label}.`,
        solutionMath: `(${pick.x}, ${pick.y}) \\in \\text{${pick.label}}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa5-axis-intercept-mc',
    courseId: 'prealg',
    unit: 'pa5',
    lesson: 'pa5-coord-plane',
    section: '5.1',
    skill: 'pa5.coord-plane',
    skillLabel: 'Spotting x-axis vs. y-axis points',
    tier: 'core',
    generate(rng) {
      const isYAxis = rng.pick([true, false]);
      const v = rng.pick([-7, -5, -3, 3, 4, 6]);
      const pt = isYAxis ? `(0, ${v})` : `(${v}, 0)`;
      const opts = rng.shuffle([
        { id: 'yaxis', label: 'On the vertical y-axis' },
        { id: 'xaxis', label: 'On the horizontal x-axis' },
        { id: 'q1', label: 'Inside Quadrant I' },
        { id: 'origin', label: 'At the origin (0, 0)' },
      ]);
      return {
        prompt: `Where on the coordinate plane does the point ${pt} lie?`,
        given: pt,
        options: opts,
        grader: { type: 'multiple-choice', expected: isYAxis ? 'yaxis' : 'xaxis' },
        hints: [isYAxis ? 'x = 0 means zero steps left or right, so you stay on the vertical y-axis!' : 'y = 0 means zero steps up or down, so you stay on the horizontal x-axis!'],
        solution: isYAxis ? 'Since x = 0, the point lies on the y-axis.' : 'Since y = 0, the point lies on the x-axis.',
        solutionMath: `${pt} \\longrightarrow \\text{${isYAxis ? 'y-axis (x = 0)' : 'x-axis (y = 0)'}}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa5-signed-jump',
    courseId: 'prealg',
    unit: 'pa5',
    lesson: 'pa5-coord-plane',
    section: '5.1',
    skill: 'pa5.coord-plane',
    skillLabel: 'Signed vertical/horizontal change',
    tier: 'core',
    generate(rng) {
      const x1 = -rng.int(1, 5);
      const y1 = rng.int(-3, 5);
      const dx = rng.int(3, 8);
      const dy = rng.pick([-5, -4, -3, 3, 4, 5, 6]);
      const x2 = x1 + dx;
      const y2 = y1 + dy;
      const askVert = rng.pick([true, false]);
      return {
        prompt: `Moving from (${x1}, ${y1}) to (${x2}, ${y2}), what is the signed ${askVert ? 'vertical change (rise = y₂ − y₁)' : 'horizontal change (run = x₂ − x₁)'}?`,
        given: `(${x1}, ${y1}) \\longrightarrow (${x2}, ${y2})`,
        label: askVert ? 'Vertical change' : 'Horizontal change',
        placeholder: 'e.g. 5',
        grader: { type: 'numeric', expected: askVert ? dy : dx, tolerance: 0.01 },
        hints: [askVert ? `Compute y₂ − y₁ = ${y2} − (${y1}).` : `Compute x₂ − x₁ = ${x2} − (${x1}).`],
        solution: `Subtract the start coordinate from the finish coordinate.`,
        solutionMath: askVert ? `\\Delta y = ${y2} - (${y1}) = ${dy}` : `\\Delta x = ${x2} - (${x1}) = ${dx}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa5-applied-treasure-move',
    courseId: 'prealg',
    unit: 'pa5',
    lesson: 'pa5-coord-plane',
    section: '5.1',
    skill: 'pa5.coord-plane',
    skillLabel: 'Treasure map coordinate navigation',
    tier: 'applied',
    generate(rng) {
      const x0 = rng.int(-4, 3);
      const y0 = rng.int(-3, 4);
      const right = rng.int(2, 6);
      const down = rng.int(2, 6);
      const xf = x0 + right;
      const yf = y0 - down;
      return {
        prompt: `On a treasure map grid, you start at (${x0}, ${y0}), walk ${right} units RIGHT, and then ${down} units DOWN. What are your final coordinates (x, y)?`,
        given: `(${x0}, ${y0}) \\xrightarrow{+${right}\\text{ right},\\; -${down}\\text{ down}} (?, ?)`,
        label: 'Final point (x, y)',
        placeholder: 'e.g. (3, -2)',
        grader: { type: 'ordered-pair', expected: [xf, yf] },
        hints: [`Add ${right} to x (${x0} + ${right} = ${xf}) and subtract ${down} from y (${y0} − ${down} = ${yf}).`],
        solution: 'Add horizontal moves to x and vertical moves to y.',
        solutionMath: `(${x0} + ${right},\\; ${y0} - ${down}) = (${xf}, ${yf})`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa5-challenge-grid-pyth',
    courseId: 'prealg',
    unit: 'pa5',
    lesson: 'pa5-coord-plane',
    section: '5.1',
    skill: 'pa5.coord-plane',
    skillLabel: 'Distance between two grid points',
    tier: 'challenge',
    generate(rng) {
      const [dx, dy, dist] = rng.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]);
      const x1 = -rng.int(1, 4);
      const y1 = -rng.int(1, 4);
      const x2 = x1 + dx;
      const y2 = y1 + dy;
      return {
        prompt: `Find the straight-line distance between A(${x1}, ${y1}) and B(${x2}, ${y2}) using the grid steps and the Pythagorean Theorem!`,
        given: `A(${x1}, ${y1}),\\qquad B(${x2}, ${y2})`,
        label: 'Distance AB',
        placeholder: 'e.g. 5',
        grader: { type: 'numeric', expected: dist, tolerance: 0.05 },
        hints: [`Horizontal run = ${dx}, vertical rise = ${dy}. Now compute √(${dx}² + ${dy}²)!`],
        solution: `Find run = ${dx} and rise = ${dy}, then apply Pythagoras.`,
        solutionMath: `d = \\sqrt{${dx}^2 + ${dy}^2} = \\sqrt{${dx * dx + dy * dy}} = ${dist}`,
      };
    },
  });

  // ── 5.2 Growing Patterns, Tables & Rules (5 templates) ────────────────────

  MM.defineQuestionTemplate({
    id: 'pa5-pattern-far-term',
    courseId: 'prealg',
    unit: 'pa5',
    lesson: 'pa5-patterns-tables',
    section: '5.2',
    skill: 'pa5.patterns',
    skillLabel: 'Predicting terms in a linear pattern',
    tier: 'core',
    generate(rng) {
      const d = rng.int(3, 7);
      const b = rng.int(-3, 6);
      const t1 = d + b;
      const seq = [t1, t1 + d, t1 + 2 * d, t1 + 3 * d];
      const n = rng.int(10, 18);
      const ans = d * n + b;
      const bStr = b === 0 ? '' : (b > 0 ? ` + ${b}` : ` - ${Math.abs(b)}`);
      return {
        prompt: `Look at the constant-hop pattern ${seq.join(', ')}, …  Find the rule and predict term #${n}:`,
        given: `${seq.join(',\\; ')},\\; \\dots \\qquad (n = ${n})`,
        label: `Term #${n}`,
        placeholder: 'e.g. 52',
        grader: { type: 'numeric', expected: ans, tolerance: 0.01 },
        hints: [`Each hop is +${d}, so rule is ${d}n${bStr}. Plug in n = ${n}!`],
        solution: `Find rule tₙ = ${d}n${bStr}, then substitute n = ${n}.`,
        solutionMath: `t_n = ${d}n${bStr} \\implies t_{${n}} = ${d}(${n})${bStr} = ${ans}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa5-eval-rule-neg',
    courseId: 'prealg',
    unit: 'pa5',
    lesson: 'pa5-patterns-tables',
    section: '5.2',
    skill: 'pa5.patterns',
    skillLabel: 'Evaluating linear rules (input → output)',
    tier: 'core',
    generate(rng) {
      const m = rng.pick([-3, -2, 2, 3, 4, 5]);
      const b = rng.int(-6, 8);
      const x = rng.pick([-3, -2, -1, 2, 3, 4]);
      const y = m * x + b;
      const bStr = b === 0 ? '' : (b > 0 ? ` + ${b}` : ` - ${Math.abs(b)}`);
      return {
        prompt: `Use the rule y = ${m}x${bStr} to find the output y when x = ${x}:`,
        given: `y = ${m}x${bStr},\\qquad x = ${x}`,
        label: 'Output y',
        placeholder: 'e.g. -5',
        grader: { type: 'numeric', expected: y, tolerance: 0.01 },
        hints: [`Plug x = ${x} into ${m}(${x})${bStr}.`],
        solution: `Substitute x = ${x} and compute using BEDMAS.`,
        solutionMath: `y = ${m}(${x})${bStr} = ${m * x}${bStr} = ${y}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa5-reverse-machine',
    courseId: 'prealg',
    unit: 'pa5',
    lesson: 'pa5-patterns-tables',
    section: '5.2',
    skill: 'pa5.patterns',
    skillLabel: 'Solving backward for input x',
    tier: 'core',
    generate(rng) {
      const m = rng.int(2, 6);
      const x = rng.int(2, 10);
      const b = rng.int(1, 9);
      const y = m * x - b;
      return {
        prompt: `For the input–output rule y = ${m}x − ${b}, what input x produces the output y = ${y}?`,
        given: `y = ${m}x - ${b},\\qquad y = ${y}`,
        label: 'Input x',
        placeholder: 'e.g. 6',
        grader: { type: 'numeric', expected: x, tolerance: 0.01 },
        hints: [`Set ${y} = ${m}x − ${b}. Add ${b} to both sides, then divide by ${m}.`],
        solution: `Replace y with ${y} and solve the two-step equation for x.`,
        solutionMath: `${y} = ${m}x - ${b} \\implies ${m}x = ${y + b} \\implies x = ${x}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa5-applied-draining-tank',
    courseId: 'prealg',
    unit: 'pa5',
    lesson: 'pa5-patterns-tables',
    section: '5.2',
    skill: 'pa5.patterns',
    skillLabel: 'Draining tank linear rule story',
    tier: 'applied',
    generate(rng) {
      const start = rng.pick([60, 80, 100, 120]);
      const rate = rng.pick([4, 5, 6, 8]);
      const mins = rng.int(4, 9);
      const left = start - rate * mins;
      return {
        prompt: `A fish tank holds ${start} L of water and drains at ${rate} L every minute (V = ${start} − ${rate}m). How many litres of water remain after ${mins} minutes?`,
        given: `V = ${start} - ${rate}m,\\qquad m = ${mins}`,
        label: 'Litres remaining',
        placeholder: 'e.g. 52',
        grader: { type: 'numeric', expected: left, tolerance: 0.01 },
        hints: [`Multiply ${rate} × ${mins} = ${rate * mins} L drained, then subtract from ${start} L.`],
        solution: `Substitute m = ${mins} into V = ${start} − ${rate}m.`,
        solutionMath: `V = ${start} - ${rate}(${mins}) = ${start} - ${rate * mins} = ${left}\\text{ L}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa5-challenge-find-term-num',
    courseId: 'prealg',
    unit: 'pa5',
    lesson: 'pa5-patterns-tables',
    section: '5.2',
    skill: 'pa5.patterns',
    skillLabel: 'Finding which term number hits a target',
    tier: 'challenge',
    generate(rng) {
      const d = rng.int(3, 7);
      const b = rng.int(1, 6);
      const n = rng.int(8, 16);
      const target = d * n + b;
      const seq = [d + b, 2 * d + b, 3 * d + b, 4 * d + b];
      return {
        prompt: `In the pattern ${seq.join(', ')}, … , which term number n equals ${target}?`,
        given: `${seq.join(',\\; ')},\\; \\dots \\longrightarrow ${target}`,
        label: 'Term number n',
        placeholder: 'e.g. 11',
        grader: { type: 'numeric', expected: n, tolerance: 0.01 },
        hints: [`Rule is ${d}n + ${b}. Solve ${d}n + ${b} = ${target} for n!`],
        solution: `Write the rule tₙ = ${d}n + ${b}, set it equal to ${target}, and solve for n.`,
        solutionMath: `${d}n + ${b} = ${target} \\implies ${d}n = ${target - b} \\implies n = ${n}`,
      };
    },
  });

  // ── 5.3 Graphing Lines & Measuring Steepness (5 templates) ────────────────

  MM.defineQuestionTemplate({
    id: 'pa5-slope-two-points-pos',
    courseId: 'prealg',
    unit: 'pa5',
    lesson: 'pa5-steepness-lines',
    section: '5.3',
    skill: 'pa5.lines',
    skillLabel: 'Finding uphill slope (rise / run)',
    tier: 'core',
    generate(rng) {
      const [rise, run] = rng.pick([[1, 2], [2, 3], [3, 4], [3, 2], [4, 3], [2, 1], [3, 1]]);
      const k = rng.pick([1, 2]);
      const x1 = rng.int(-3, 2);
      const y1 = rng.int(-3, 2);
      const x2 = x1 + run * k;
      const y2 = y1 + rise * k;
      return {
        prompt: `Find the simplified slope (rise / run) of the line from (${x1}, ${y1}) to (${x2}, ${y2}):`,
        given: `(${x1}, ${y1}) \\longrightarrow (${x2}, ${y2})`,
        label: 'Slope m',
        placeholder: 'e.g. 3/4',
        grader: { type: 'fraction', numerator: rise, denominator: run },
        hints: [`Rise = ${y2} − (${y1}) = ${rise * k};  Run = ${x2} − (${x1}) = ${run * k}. Simplify!`],
        solution: 'Divide vertical rise by horizontal run and reduce to lowest terms.',
        solutionMath: `m = \\frac{${y2} - (${y1})}{${x2} - (${x1})} = \\frac{${rise * k}}{${run * k}} = ${run === 1 ? rise : `\\frac{${rise}}{${run}}`}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa5-slope-downhill',
    courseId: 'prealg',
    unit: 'pa5',
    lesson: 'pa5-steepness-lines',
    section: '5.3',
    skill: 'pa5.lines',
    skillLabel: 'Finding downhill (negative) slope',
    tier: 'core',
    generate(rng) {
      const [r, run] = rng.pick([[1, 2], [2, 3], [3, 4], [3, 2], [2, 1]]);
      const k = rng.pick([1, 2]);
      const x1 = rng.int(-2, 2);
      const y1 = rng.int(2, 6);
      const x2 = x1 + run * k;
      const y2 = y1 - r * k;
      return {
        prompt: `This line goes downhill from (${x1}, ${y1}) to (${x2}, ${y2}). Find its simplified slope (remember the negative sign!):`,
        given: `(${x1}, ${y1}) \\longrightarrow (${x2}, ${y2})`,
        label: 'Slope m',
        placeholder: 'e.g. -2/3',
        grader: { type: 'fraction', numerator: -r, denominator: run },
        hints: [`Rise = ${y2} − ${y1} = −${r * k};  Run = ${x2} − (${x1}) = ${run * k}.`],
        solution: 'A downhill line has negative rise over positive run.',
        solutionMath: `m = \\frac{${y2} - ${y1}}{${x2} - (${x1})} = \\frac{-${r * k}}{${run * k}} = ${run === 1 ? -r : `-\\frac{${r}}{${run}}`}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa5-plot-line-interactive',
    courseId: 'prealg',
    unit: 'pa5',
    lesson: 'pa5-steepness-lines',
    section: '5.3',
    skill: 'pa5.lines',
    skillLabel: 'Plotting a line on the coordinate grid',
    tier: 'core',
    generate(rng) {
      const m = rng.pick([-2, -1, 1, 2]);
      const b = rng.int(-2, 2);
      const a = [0, b];
      const ptB = [2, m * 2 + b];
      const bStr = b === 0 ? '' : (b > 0 ? ` + ${b}` : ` - ${Math.abs(b)}`);
      const mStr = m === 1 ? '' : (m === -1 ? '-' : String(m));
      return {
        prompt: `Click TWO points on the grid to graph the straight line y = ${mStr}x${bStr}:`,
        given: `y = ${mStr}x${bStr}`,
        plotAnswer: { range: [-5, 5, -5, 5], title: `Plot y = ${mStr}x${bStr}` },
        grader: { type: 'graph-plot', a, b: ptB },
        hints: [`Start by plugging in x = 0 → (0, ${b}), then plug in x = 1 → (1, ${m + b}) or x = 2 → (2, ${m * 2 + b})!`],
        solution: `Plot (0, ${b}) and (2, ${m * 2 + b}), then connect them in a straight line.`,
        solutionMath: `(0, ${b})\\text{ and }(2, ${m * 2 + b})`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa5-applied-skate-ramp',
    courseId: 'prealg',
    unit: 'pa5',
    lesson: 'pa5-steepness-lines',
    section: '5.3',
    skill: 'pa5.lines',
    skillLabel: 'Ramp steepness word problem',
    tier: 'applied',
    generate(rng) {
      const [r, run] = rng.pick([[1, 3], [2, 5], [3, 8], [1, 4], [3, 5]]);
      const scale = rng.pick([20, 30, 40]);
      const riseCm = r * scale;
      const runCm = run * scale;
      return {
        prompt: `A wheelchair/skateboard ramp rises ${riseCm} cm over a horizontal run of ${runCm} cm. What is the slope of the ramp as a simplified fraction?`,
        given: `\\text{Rise} = ${riseCm}\\text{ cm},\\qquad \\text{Run} = ${runCm}\\text{ cm}`,
        label: 'Simplified slope',
        placeholder: 'e.g. 2/5',
        grader: { type: 'fraction', numerator: r, denominator: run },
        hints: [`Divide rise by run: ${riseCm} / ${runCm}, and simplify by dividing top & bottom by ${scale}.`],
        solution: 'Write rise over run and reduce by the greatest common factor.',
        solutionMath: `m = \\frac{${riseCm}}{${runCm}} = \\frac{${r}}{${run}}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'pa5-challenge-missing-coord',
    courseId: 'prealg',
    unit: 'pa5',
    lesson: 'pa5-steepness-lines',
    section: '5.3',
    skill: 'pa5.lines',
    skillLabel: 'Finding a missing coordinate from slope',
    tier: 'challenge',
    generate(rng) {
      const m = rng.pick([2, 3, -2]);
      const x1 = rng.int(-2, 2);
      const y1 = rng.int(-2, 3);
      const dx = rng.int(2, 4);
      const x2 = x1 + dx;
      const y2 = y1 + m * dx;
      return {
        prompt: `A line with slope m = ${m} starts at (${x1}, ${y1}) and passes through (${x2}, k). What is the missing y-coordinate k?`,
        given: `(${x1}, ${y1}) \\xrightarrow{m = ${m}} (${x2}, k)`,
        label: 'k =',
        placeholder: 'e.g. 7',
        grader: { type: 'numeric', expected: y2, tolerance: 0.01 },
        hints: [`Horizontal run is ${x2} − (${x1}) = ${dx}. Since slope is ${m}, rise must be ${m} × ${dx} = ${m * dx}! Add that to ${y1}.`],
        solution: `Multiply slope (${m}) by run (${dx}) to get rise = ${m * dx}, then add to y₁ = ${y1}.`,
        solutionMath: `k = ${y1} + (${m})(${dx}) = ${y2}`,
      };
    },
  });
})(window.MM);
