'use strict';

// 16 backwards-constructed dynamic question templates covering all Chapter 6 skills
// (6.1 Slope, 6.4 Slope-Intercept, 6.5 Slope-Point, 6.6 General Form & Parallel/Perpendicular).
// Every template guarantees clean lattice coordinates, legible graphs, and exact grading.
(function (MM) {
  const fmtTerm = (coeff, variable, isFirst) => {
    if (coeff === 0) return '';
    const abs = Math.abs(coeff);
    const sign = coeff < 0 ? (isFirst ? '-' : ' - ') : (isFirst ? '' : ' + ');
    if (!variable) return `${sign}${abs}`;
    return `${sign}${abs === 1 ? '' : abs}${variable}`;
  };

  const fmtGeneralLatex = (A, B, C) =>
    `${fmtTerm(A, 'x', true)}${fmtTerm(B, 'y', false)}${fmtTerm(C, '', false)} = 0`;

  const fmtSignConst = (v) => (v === 0 ? '' : (v > 0 ? `+ ${v}` : `- ${Math.abs(v)}`));
  const fmtParenShift = (v) => (v === 0 ? 'x' : (v > 0 ? `(x - ${v})` : `(x + ${Math.abs(v)})`));
  const fmtYShift = (v) => (v === 0 ? 'y' : (v > 0 ? `y - ${v}` : `y + ${Math.abs(v)}`));

  // ── 6.1 · SLOPE OF A LINE (4 skills) ───────────────────────────────────────

  MM.defineQuestionTemplate({
    id: 'ch6.slope.from-graph',
    unit: 'ch6',
    lesson: 'slope',
    section: '6.1',
    skill: 'ch6.slope.from-graph',
    skillLabel: 'Read slope from a graph',
    generate(rng) {
      const run = rng.pick([2, 3, 4, 5, 6]);
      const rise = rng.pick([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]);
      const ax = rng.int(-5, 0);
      const ay = rise > 0 ? rng.int(-4, 0) : rng.int(1, 5);
      const bx = ax + run;
      const by = ay + rise;
      const simp = MM.simplifyFractionLatex(rise, run);
      return {
        prompt: 'Find the simplified slope of the line segment shown on the coordinate grid.',
        promptVisual: { a: [ax, ay], b: [bx, by], segment: true, hideRiseRun: true, title: 'Read rise over run' },
        label: 'Slope (m)',
        placeholder: 'e.g. 3/4 or -2',
        chips: ['−', '/'],
        grader: {
          type: 'fraction',
          numerator: rise,
          denominator: run,
          requireSimplified: true,
          correctMsg: `Spot on! Rise is ${MM.formatSigned(rise)} and run is ${run}, giving ${MM.simplifyFractionPlain(rise, run)}.`,
        },
        hints: [
          `Start at ${MM.formatCoord([ax, ay])} and count vertically to reach y = ${MM.formatSigned(by)}.`,
          `Rise = ${MM.formatSigned(rise)}, Run = +${run}. Divide rise by run and simplify.`,
        ],
        solution: 'Count rise vertically and run horizontally from left to right.',
        solutionMath: `m = \\frac{\\textcolor{#d1435b}{${rise > 0 ? '+' : ''}${rise}}}{\\textcolor{#2356d4}{+${run}}} = ${simp}`,
        solutionVisual: { a: [ax, ay], b: [bx, by], segment: true, title: 'Rise and run revealed' },
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch6.slope.formula',
    unit: 'ch6',
    lesson: 'slope',
    section: '6.1',
    skill: 'ch6.slope.formula',
    skillLabel: 'Coordinate slope formula',
    generate(rng) {
      const run = rng.pick([2, 3, 4, 5, 6, 7]);
      const rise = rng.pick([-9, -7, -5, -4, -3, -2, 2, 3, 4, 5, 7, 9]);
      const ax = rng.int(-5, 2);
      const ay = rng.int(-5, 3);
      const bx = ax + run;
      const by = ay + rise;
      const simp = MM.simplifyFractionLatex(rise, run);
      return {
        prompt: `Use the coordinate formula to find the slope of the line passing through ${MM.formatCoord([ax, ay])} and ${MM.formatCoord([bx, by])}.`,
        label: 'Slope (m)',
        placeholder: 'e.g. 5/3',
        chips: ['−', '/'],
        grader: {
          type: 'fraction',
          numerator: rise,
          denominator: run,
          requireSimplified: true,
          correctMsg: `Correct! (${MM.formatSigned(by)} − ${MM.formatSigned(ay)}) / (${MM.formatSigned(bx)} − ${MM.formatSigned(ax)}) = ${MM.simplifyFractionPlain(rise, run)}.`,
        },
        hints: [
          `Use m = (y₂ − y₁) / (x₂ − x₁) with (x₁, y₁) = ${MM.formatCoord([ax, ay])} and (x₂, y₂) = ${MM.formatCoord([bx, by])}.`,
          `Numerator: ${MM.formatSigned(by)} − (${MM.formatSigned(ay)}) = ${MM.formatSigned(rise)}. Denominator: ${MM.formatSigned(bx)} − (${MM.formatSigned(ax)}) = ${run}.`,
        ],
        solution: 'Subtract y-coordinates in the numerator and x-coordinates in the denominator.',
        solutionMath: `m = \\frac{\\textcolor{#d1435b}{${by} - (${ay})}}{\\textcolor{#2356d4}{${bx} - (${ax})}} = \\frac{${rise}}{${run}}${MM.gcd(rise, run) > 1 || run === 1 ? ` = ${simp}` : ''}`,
        solutionVisual: { a: [ax, ay], b: [bx, by], title: `Line through ${MM.formatCoord([ax, ay])} & ${MM.formatCoord([bx, by])}` },
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch6.slope.special',
    unit: 'ch6',
    lesson: 'slope',
    section: '6.1',
    skill: 'ch6.slope.special',
    skillLabel: 'Zero & undefined slopes',
    generate(rng) {
      const isVertical = rng.next() < 0.5;
      const c = rng.int(-5, 5);
      const v1 = rng.int(-5, -1);
      const v2 = rng.int(1, 5);
      const a = isVertical ? [c, v1] : [v1, c];
      const b = isVertical ? [c, v2] : [v2, c];
      return {
        prompt: `What is the slope of the line passing through ${MM.formatCoord(a)} and ${MM.formatCoord(b)}?`,
        options: [
          { id: 'pos', label: 'Positive slope (uphill)' },
          { id: 'neg', label: 'Negative slope (downhill)' },
          { id: 'zero', label: 'Slope = 0 (horizontal line)' },
          { id: 'undef', label: 'Undefined slope (vertical line)' },
        ],
        grader: {
          type: 'multiple-choice',
          expected: isVertical ? 'undef' : 'zero',
          correctMsg: isVertical
            ? 'Correct! Both points share the same x-coordinate, so run = 0 and the slope is undefined.'
            : 'Correct! Both points share the same y-coordinate, so rise = 0 and the slope is 0.',
        },
        hints: [
          isVertical ? 'Notice that both x-coordinates are equal — what is x₂ − x₁?' : 'Notice that both y-coordinates are equal — what is y₂ − y₁?',
          isVertical ? 'Dividing by a run of 0 is undefined (like Bob hitting a vertical wall).' : 'A rise of 0 divided by any nonzero run equals 0 (flat level ground).',
        ],
        solution: isVertical ? 'Vertical lines have run = 0, so slope is undefined.' : 'Horizontal lines have rise = 0, so slope = 0.',
        solutionMath: isVertical
          ? `m = \\frac{${v2} - (${v1})}{${c} - (${c})} = \\frac{${v2 - v1}}{0} \\;(\\text{undefined})`
          : `m = \\frac{${c} - (${c})}{${v2} - (${v1})} = \\frac{0}{${v2 - v1}} = 0`,
        solutionVisual: { a, b, title: isVertical ? `Vertical line x = ${MM.formatSigned(c)}` : `Horizontal line y = ${MM.formatSigned(c)}` },
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch6.slope.rate-of-change',
    unit: 'ch6',
    lesson: 'slope',
    section: '6.1',
    tier: 'applied',
    skill: 'ch6.slope.rate-of-change',
    skillLabel: 'Rate of change word problem',
    generate(rng) {
      const speed = rng.pick([16, 18, 20, 24, 28, 30, 36]);
      const h1 = rng.int(1, 2);
      const h2 = h1 + rng.int(2, 3);
      const d1 = h1 * speed;
      const d2 = h2 * speed;
      const askDist = rng.next() < 0.5;
      const targetH = rng.pick([1.5, 2.5, 3.5]);
      const answerDist = speed * targetH;

      if (askDist) {
        return {
          prompt: `A cyclist rides at a steady pace along a trail: after ${h1} h they have travelled ${d1} km, and after ${h2} h they have travelled ${d2} km. How many kilometres will they travel in ${targetH} h?`,
          label: 'Distance (km)',
          placeholder: 'e.g. 60',
          chips: ['.'],
          grader: {
            type: 'numeric',
            expected: answerDist,
            correctMsg: `Great job! Their speed (slope) is ${speed} km/h, so in ${targetH} h they travel ${answerDist} km.`,
          },
          hints: [
            `First find the rate of change (speed): (${d2} − ${d1}) / (${h2} − ${h1}).`,
            `Speed is ${speed} km/h. Multiply ${speed} × ${targetH} to find the distance.`,
          ],
          solution: 'Compute the slope (speed in km/h), then multiply by the travel time.',
          solutionMath: `m = \\frac{${d2} - ${d1}}{${h2} - ${h1}} = ${speed}\\,\\text{km/h} \\implies ${speed} \\times ${targetH} = ${answerDist}\\,\\text{km}`,
        };
      }
      return {
        prompt: `A cyclist rides steadily along a trail: after ${h1} h they have travelled ${d1} km, and after ${h2} h they have travelled ${d2} km. What is their cycling speed (rate of change) in km/h?`,
        label: 'Speed (km/h)',
        placeholder: 'e.g. 24',
        chips: [],
        grader: {
          type: 'numeric',
          expected: speed,
          correctMsg: `Exact! Rising ${d2 - d1} km over ${h2 - h1} h gives ${speed} km/h.`,
        },
        hints: [
          'Rate of change = (change in distance) / (change in time).',
          `Compute (${d2} − ${d1}) / (${h2} − ${h1}).`,
        ],
        solution: 'Divide the change in distance by the change in time.',
        solutionMath: `m = \\frac{${d2} - ${d1}}{${h2} - ${h1}} = \\frac{${d2 - d1}}{${h2 - h1}} = ${speed}\\,\\text{km/h}`,
      };
    },
  });

  // ── 6.4 · SLOPE-INTERCEPT FORM (4 skills) ──────────────────────────────────

  MM.defineQuestionTemplate({
    id: 'ch6.si.from-mb',
    unit: 'ch6',
    lesson: 'slope-intercept',
    section: '6.4',
    skill: 'ch6.si.from-mb',
    skillLabel: 'Write y = mx + b from m & b',
    generate(rng) {
      const den = rng.pick([1, 2, 3, 4, 5]);
      const num = rng.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
      const d = MM.gcd(num, den);
      const r = num / d;
      const c = den / d;
      const b = rng.pick([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]);
      const mTex = MM.simplifyFractionLatex(r, c);
      const mPlain = c === 1 ? `${r}` : `${r}/${c}`;
      return {
        prompt: `Write the equation of the line with slope m = ${MM.simplifyFractionPlain(r, c)} and y-intercept b = ${MM.formatSigned(b)} in slope-intercept form.`,
        label: 'Slope-intercept equation',
        placeholder: 'e.g. y = 2/3x - 4',
        chips: ['y = ', 'x', '−', '+', '/'],
        grader: {
          type: 'linear-equation',
          expected: `y = (${mPlain})*x + (${b})`,
          form: 'slope-intercept',
          correctMsg: `Nicely done! Substituting m and b gives y = ${MM.simplifyFractionPlain(r, c)}x ${fmtSignConst(b)}.`,
        },
        hints: [
          'Slope-intercept form is y = mx + b.',
          `Replace m with ${MM.simplifyFractionPlain(r, c)} and b with ${MM.formatSigned(b)}.`,
        ],
        solution: 'Substitute m and b directly into y = mx + b.',
        solutionMath: `y = \\textcolor{#d1435b}{${mTex}}x \\textcolor{#2356d4}{${fmtSignConst(b)}}`,
        solutionVisual: { a: [0, b], b: [c, b + r], title: 'Line in slope-intercept form' },
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch6.si.from-graph',
    unit: 'ch6',
    lesson: 'slope-intercept',
    section: '6.4',
    skill: 'ch6.si.from-graph',
    skillLabel: 'Read y = mx + b from a graph',
    generate(rng) {
      const run = rng.pick([1, 2, 3, 4]);
      const rise = rng.pick([-3, -2, -1, 1, 2, 3]);
      const b = rng.int(-3, 3);
      const d = MM.gcd(rise, run);
      const r = rise / d;
      const c = run / d;
      const mTex = MM.simplifyFractionLatex(r, c);
      const mPlain = c === 1 ? `${r}` : `${r}/${c}`;
      return {
        prompt: 'Write the equation of the graphed line in slope-intercept form (y = mx + b).',
        promptVisual: { a: [0, b], b: [c, b + r], hideRiseRun: true, bounds: { left: -5, right: 5, bottom: -5, top: 5 }, title: 'Read the slope and y-intercept' },
        label: 'Equation',
        placeholder: 'e.g. y = 1/2x - 3',
        chips: ['y = ', 'x', '−', '+', '/'],
        grader: {
          type: 'linear-equation',
          expected: `y = (${mPlain})*x + (${b})`,
          form: 'slope-intercept',
          correctMsg: `Spot on! The y-intercept is ${MM.formatSigned(b)} and the slope is ${MM.simplifyFractionPlain(r, c)}.`,
        },
        hints: [
          `Look where the line crosses the vertical y-axis: (0, ${MM.formatSigned(b)}).`,
          `From (0, ${MM.formatSigned(b)}) to ${MM.formatCoord([c, b + r])}, rise = ${MM.formatSigned(r)} and run = ${c}.`,
        ],
        solution: 'Read b from the y-axis and count rise/run to the next lattice point.',
        solutionMath: `m = ${mTex},\\; b = ${b} \\implies y = ${mTex}x ${fmtSignConst(b)}`,
        solutionVisual: { a: [0, b], b: [c, b + r], bounds: { left: -5, right: 5, bottom: -5, top: 5 }, title: 'Slope & y-intercept revealed' },
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch6.si.plot-graph',
    unit: 'ch6',
    lesson: 'slope-intercept',
    section: '6.4',
    skill: 'ch6.si.plot-graph',
    skillLabel: 'Graph a line from y = mx + b',
    generate(rng) {
      const run = rng.pick([1, 2, 3]);
      const rise = rng.pick([-3, -2, -1, 1, 2, 3]);
      const b = rng.int(-3, 2);
      const d = MM.gcd(rise, run);
      const r = rise / d;
      const c = run / d;
      const mTex = MM.simplifyFractionLatex(r, c);
      return {
        prompt: 'Drag the two points on the coordinate grid to graph the equation below:',
        given: `y = ${mTex}x ${fmtSignConst(b)}`,
        plotSpec: {
          title: 'Drag both points to plot the line',
          startA: [-2, 0],
          startB: [2, 0],
          bounds: { left: -6, right: 6, bottom: -6, top: 6 },
        },
        grader: {
          type: 'graph-plot',
          a: [0, b],
          b: [c, b + r],
          correctMsg: `Awesome graphing! Your line passes through (0, ${MM.formatSigned(b)}) with slope ${MM.simplifyFractionPlain(r, c)}.`,
        },
        hints: [
          `Start by placing Point A on the y-intercept (0, ${MM.formatSigned(b)}).`,
          `From (0, ${MM.formatSigned(b)}), move ${r > 0 ? `up ${r}` : `down ${Math.abs(r)}`} and right ${c} to ${MM.formatCoord([c, b + r])}.`,
        ],
        solution: `Plot (0, ${MM.formatSigned(b)}), then step rise ${MM.formatSigned(r)} and run +${c} to ${MM.formatCoord([c, b + r])}.`,
        solutionMath: `(0, ${b}) \\xrightarrow{${r > 0 ? '+' : ''}${r}\\updownarrow,\\,+${c}\\rightarrow} (${c}, ${b + r})`,
        solutionVisual: { a: [0, b], b: [c, b + r], bounds: { left: -6, right: 6, bottom: -6, top: 6 }, title: 'Correct plotted line' },
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch6.si.parallel-perp-slope',
    unit: 'ch6',
    lesson: 'slope-intercept',
    section: '6.4',
    skill: 'ch6.si.parallel-perp-slope',
    skillLabel: 'Parallel & perpendicular slopes',
    generate(rng) {
      const den = rng.pick([2, 3, 4, 5]);
      const num = rng.pick([-5, -3, -2, -1, 1, 2, 3, 5]);
      const d = MM.gcd(num, den);
      const r = num / d;
      const c = den / d;
      const askPerp = rng.next() < 0.7;
      const targetNum = askPerp ? -c * Math.sign(r) : r;
      const targetDen = askPerp ? Math.abs(r) : c;
      const origPlain = MM.simplifyFractionPlain(r, c);
      const ansLatex = MM.simplifyFractionLatex(targetNum, targetDen);
      return {
        prompt: `A line has slope m = ${origPlain}. What is the slope of a line that is ${askPerp ? 'perpendicular' : 'parallel'} to it?`,
        label: askPerp ? 'Perpendicular slope' : 'Parallel slope',
        placeholder: 'e.g. -5/3',
        chips: ['−', '/'],
        grader: {
          type: 'fraction',
          numerator: targetNum,
          denominator: targetDen,
          requireSimplified: true,
          correctMsg: askPerp
            ? `Correct! Flipping ${origPlain} and switching its sign gives ${MM.simplifyFractionPlain(targetNum, targetDen)}.`
            : `Correct! Parallel lines always keep the exact same slope (${origPlain}).`,
        },
        hints: [
          askPerp ? 'Perpendicular slopes are negative reciprocals.' : 'Parallel lines have identical tilt.',
          askPerp ? `Flip the fraction ${origPlain} upside down and switch + ↔ −.` : `Keep m = ${origPlain} unchanged.`,
        ],
        solution: askPerp ? 'Take the negative reciprocal of the given slope.' : 'Parallel lines share the same slope.',
        solutionMath: askPerp
          ? `m_\\perp = -\\frac{1}{${MM.simplifyFractionLatex(r, c)}} = ${ansLatex}`
          : `m_\\parallel = ${ansLatex}`,
      };
    },
  });

  // ── 6.5 · SLOPE-POINT FORM (4 skills) ──────────────────────────────────────

  MM.defineQuestionTemplate({
    id: 'ch6.ps.from-point-slope',
    unit: 'ch6',
    lesson: 'point-slope',
    section: '6.5',
    skill: 'ch6.ps.from-point-slope',
    skillLabel: 'Write slope-point from m & point',
    generate(rng) {
      const den = rng.pick([1, 2, 3, 4, 5]);
      const num = rng.pick([-4, -3, -2, -1, 1, 2, 3, 4]);
      const d = MM.gcd(num, den);
      const r = num / d;
      const c = den / d;
      const x1 = rng.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
      const y1 = rng.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
      const mTex = MM.simplifyFractionLatex(r, c);
      const mPlain = c === 1 ? `${r}` : `${r}/${c}`;
      return {
        prompt: `Write an equation in slope-point form for the line with slope m = ${MM.simplifyFractionPlain(r, c)} passing through ${MM.formatCoord([x1, y1])}.`,
        label: 'Slope-point equation',
        placeholder: 'e.g. y + 2 = 1/3(x - 4)',
        chips: ['y', 'x', '−', '+', '/', '(', ')'],
        grader: {
          type: 'linear-equation',
          expected: `y - (${y1}) = (${mPlain})*(x - (${x1}))`,
          form: 'point-slope',
          correctMsg: 'Spot on! Watch how neatly the signs lined up.',
        },
        hints: [
          'Use y − y₁ = m(x − x₁).',
          `Subtracting a negative turns into +: ${fmtYShift(y1)} = ${MM.simplifyFractionPlain(r, c)}${fmtParenShift(x1)}.`,
        ],
        solution: 'Substitute m and (x₁, y₁) into y − y₁ = m(x − x₁).',
        solutionMath: `${fmtYShift(y1)} = ${mTex}${fmtParenShift(x1)}`,
        solutionVisual: { a: [x1, y1], b: [x1 + c, y1 + r], title: `Anchor at ${MM.formatCoord([x1, y1])}` },
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch6.ps.read-anchor',
    unit: 'ch6',
    lesson: 'point-slope',
    section: '6.5',
    skill: 'ch6.ps.read-anchor',
    skillLabel: 'Identify anchor point & slope',
    generate(rng) {
      const m = rng.pick(['-3/4', '-1/2', '2/3', '1/3', '-2', '3']);
      const x1 = rng.pick([-5, -4, -3, -2, 1, 2, 3, 4]);
      const y1 = rng.pick([-4, -3, -2, -1, 1, 2, 3, 5]);
      const mTex = m.includes('/') ? m.replace(/^(-?)(\d+)\/(\d+)$/, '$1\\frac{$2}{$3}') : m;
      const rightOpt = `(${MM.formatSigned(x1)}, ${MM.formatSigned(y1)})`;
      const wrong1 = `(${MM.formatSigned(-x1)}, ${MM.formatSigned(-y1)})`;
      const wrong2 = `(${MM.formatSigned(y1)}, ${MM.formatSigned(x1)})`;
      const wrong3 = `(${MM.formatSigned(x1)}, ${MM.formatSigned(-y1)})`;
      const opts = rng.shuffle([
        { id: 'right', label: rightOpt },
        { id: 'w1', label: wrong1 },
        { id: 'w2', label: wrong2 === rightOpt ? `(${MM.formatSigned(-x1)}, ${MM.formatSigned(y1)})` : wrong2 },
        { id: 'w3', label: wrong3 },
      ]);
      return {
        prompt: 'Which anchor point (x₁, y₁) can you read directly from this slope-point equation?',
        given: `${fmtYShift(y1)} = ${mTex}${fmtParenShift(x1)}`,
        options: opts,
        grader: {
          type: 'multiple-choice',
          expected: 'right',
          correctMsg: `Correct! Because the formula subtracts x₁ and y₁, the signs inside the equation are opposite to the coordinates ${rightOpt}.`,
        },
        hints: [
          'Compare with y − y₁ = m(x − x₁).',
          'A "+" inside means you subtracted a negative coordinate; a "−" means a positive coordinate.',
        ],
        solution: 'Match the equation to y − y₁ = m(x − x₁) to flip both signs back.',
        solutionMath: `(x_1, y_1) = (${x1}, ${y1})`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch6.ps.two-points',
    unit: 'ch6',
    lesson: 'point-slope',
    section: '6.5',
    skill: 'ch6.ps.two-points',
    skillLabel: 'Slope-point from two points',
    generate(rng) {
      const run = rng.pick([2, 3, 4, 5]);
      const rise = rng.pick([-5, -3, -2, -1, 1, 2, 3, 5]);
      const d = MM.gcd(rise, run);
      const r = rise / d;
      const c = run / d;
      const ax = rng.int(-4, 1);
      const ay = rng.int(-3, 3);
      const bx = ax + run;
      const by = ay + rise;
      const mTex = MM.simplifyFractionLatex(r, c);
      const mPlain = c === 1 ? `${r}` : `${r}/${c}`;
      return {
        prompt: `Write an equation in slope-point form for the line through A${MM.formatCoord([ax, ay])} and B${MM.formatCoord([bx, by])}. Either point can be your anchor.`,
        label: 'Slope-point equation',
        placeholder: 'e.g. y + 3 = -1/5(x + 2)',
        chips: ['y', 'x', '−', '+', '/', '(', ')'],
        grader: {
          type: 'linear-equation',
          expected: `y - (${ay}) = (${mPlain})*(x - (${ax}))`,
          form: 'point-slope',
          correctMsg: `Great work! Both anchors produce the exact same line with slope ${MM.simplifyFractionPlain(r, c)}.`,
        },
        hints: [
          `First find the slope: m = (${MM.formatSigned(by)} − (${MM.formatSigned(ay)})) / (${MM.formatSigned(bx)} − (${MM.formatSigned(ax)})) = ${MM.simplifyFractionPlain(r, c)}.`,
          `Plug m and either A${MM.formatCoord([ax, ay])} or B${MM.formatCoord([bx, by])} into y − y₁ = m(x − x₁).`,
        ],
        solution: 'Find the slope first, then substitute either point A or point B.',
        solutionMath: `${fmtYShift(ay)} = ${mTex}${fmtParenShift(ax)} \\quad\\text{or}\\quad ${fmtYShift(by)} = ${mTex}${fmtParenShift(bx)}`,
        solutionVisual: { a: [ax, ay], b: [bx, by], title: `Line through A & B` },
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch6.ps.plot-graph',
    unit: 'ch6',
    lesson: 'point-slope',
    section: '6.5',
    skill: 'ch6.ps.plot-graph',
    skillLabel: 'Graph from slope-point form',
    generate(rng) {
      const run = rng.pick([2, 3]);
      const rise = rng.pick([-2, -1, 1, 2]);
      const ax = rng.int(-4, 0);
      const ay = rng.int(-2, 3);
      const mTex = MM.simplifyFractionLatex(rise, run);
      return {
        prompt: 'Drag both points on the coordinate grid to graph this slope-point equation:',
        given: `${fmtYShift(ay)} = ${mTex}${fmtParenShift(ax)}`,
        plotSpec: {
          title: 'Plot the anchor point and a second point',
          startA: [-2, -2],
          startB: [2, 2],
          bounds: { left: -6, right: 6, bottom: -6, top: 6 },
        },
        grader: {
          type: 'graph-plot',
          a: [ax, ay],
          b: [ax + run, ay + rise],
          correctMsg: `Spot on! Anchored at ${MM.formatCoord([ax, ay])} with slope ${MM.simplifyFractionPlain(rise, run)}.`,
        },
        hints: [
          `Read the anchor point first: ${MM.formatCoord([ax, ay])}.`,
          `From ${MM.formatCoord([ax, ay])}, count rise ${MM.formatSigned(rise)} and run +${run} to ${MM.formatCoord([ax + run, ay + rise])}.`,
        ],
        solution: `Plot anchor ${MM.formatCoord([ax, ay])}, then step to ${MM.formatCoord([ax + run, ay + rise])}.`,
        solutionMath: `(${ax}, ${ay}) \\xrightarrow{${rise > 0 ? '+' : ''}${rise}\\updownarrow,\\,+${run}\\rightarrow} (${ax + run}, ${ay + rise})`,
        solutionVisual: { a: [ax, ay], b: [ax + run, ay + rise], bounds: { left: -6, right: 6, bottom: -6, top: 6 }, title: 'Correct plotted line' },
      };
    },
  });

  // ── 6.6 · GENERAL FORM & PARALLEL/PERPENDICULAR (4 skills) ─────────────────

  MM.defineQuestionTemplate({
    id: 'ch6.gf.to-general',
    unit: 'ch6',
    lesson: 'general-form',
    section: '6.6',
    skill: 'ch6.gf.to-general',
    skillLabel: 'Convert to general form',
    generate(rng) {
      const den = rng.pick([2, 3, 4, 5]);
      const num = rng.pick([-4, -3, -2, -1, 1, 2, 3, 4]);
      const d = MM.gcd(num, den);
      const r = num / d;
      const c = den / d;
      const b = rng.pick([-4, -3, -2, -1, 1, 2, 3, 4]);
      // c*y = r*x + c*b -> if r > 0: r*x - c*y + c*b = 0; if r < 0: (-r)*x + c*y - c*b = 0
      const A = Math.abs(r);
      const B = r > 0 ? -c : c;
      const C = r > 0 ? c * b : -c * b;
      const mTex = MM.simplifyFractionLatex(r, c);
      return {
        prompt: 'Convert this equation into general form Ax + By + C = 0 (with integer coefficients and A > 0):',
        given: `y = ${mTex}x ${fmtSignConst(b)}`,
        label: 'General form equation',
        placeholder: 'e.g. 2x + 3y - 12 = 0',
        chips: ['x', 'y', '+', '−', '= 0'],
        grader: {
          type: 'linear-equation',
          expected: `${A}x + (${B})y + (${C}) = 0`,
          form: 'general',
          correctMsg: 'Clean conversion! Fractions cleared, all terms on one side, and A > 0.',
        },
        hints: [
          `Multiply every term by ${c} to clear the fraction first.`,
          `Move all terms onto the side where the x-coefficient stays positive (+${A}x).`,
        ],
        solution: `Multiply through by ${c}, then move all terms to one side with A > 0.`,
        solutionMath: `${c}y = ${r}x ${fmtSignConst(c * b)} \\implies ${fmtGeneralLatex(A, B, C)}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch6.gf.to-slope-intercept',
    unit: 'ch6',
    lesson: 'general-form',
    section: '6.6',
    skill: 'ch6.gf.to-slope-intercept',
    skillLabel: 'Convert general → y = mx + b',
    generate(rng) {
      const B = rng.pick([-4, -3, -2, 2, 3, 4]);
      const A = rng.pick([1, 2, 3, 5]);
      const bInt = rng.pick([-4, -3, -2, -1, 1, 2, 3, 4]);
      const C = -B * bInt; // guarantees clean integer y-intercept bInt!
      const g = MM.gcd(MM.gcd(A, Math.abs(B)), Math.abs(C));
      const a0 = A / g;
      const b0 = B / g;
      const c0 = C / g;
      const mTex = MM.simplifyFractionLatex(-a0, b0);
      return {
        prompt: 'Rearrange this general-form equation into slope-intercept form (y = mx + b):',
        given: fmtGeneralLatex(a0, b0, c0),
        label: 'Slope-intercept equation',
        placeholder: 'e.g. y = -3/4x + 2',
        chips: ['y = ', 'x', '−', '+', '/'],
        grader: {
          type: 'linear-equation',
          expected: `${a0}x + (${b0})y + (${c0}) = 0`,
          form: 'slope-intercept',
          correctMsg: `Great algebra! Isolating y gives y = ${MM.simplifyFractionPlain(-a0, b0)}x ${fmtSignConst(bInt)}.`,
        },
        hints: [
          `Keep the ${b0}y term on the left and move the x-term and constant to the right.`,
          `Divide every term by ${MM.formatSigned(b0)} and simplify the fractions.`,
        ],
        solution: `Move ${a0}x and ${MM.formatSigned(c0)} across the equals sign, then divide every term by ${MM.formatSigned(b0)}.`,
        solutionMath: `${b0}y = ${-a0}x ${fmtSignConst(-c0)} \\implies y = ${mTex}x ${fmtSignConst(bInt)}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch6.gf.intercepts',
    unit: 'ch6',
    lesson: 'general-form',
    section: '6.6',
    skill: 'ch6.gf.intercepts',
    skillLabel: 'Find x- and y-intercepts',
    generate(rng) {
      const xInt = rng.pick([-5, -4, -3, -2, 2, 3, 4, 5]);
      const yInt = rng.pick([-5, -4, -3, -2, 2, 3, 4, 5]);
      // Line through (xInt, 0) and (0, yInt): yInt*x + xInt*y - xInt*yInt = 0
      let A = yInt;
      let B = xInt;
      let C = -xInt * yInt;
      if (A < 0) { A = -A; B = -B; C = -C; }
      const g = MM.gcd(MM.gcd(Math.abs(A), Math.abs(B)), Math.abs(C));
      A /= g; B /= g; C /= g;
      return {
        prompt: 'Find the x-intercept value and y-intercept value of this line:',
        given: fmtGeneralLatex(A, B, C),
        label: 'x-intercept, y-intercept (separated by a comma)',
        placeholder: 'e.g. -3, 4',
        chips: ['−', ','],
        grader: {
          type: 'point-set',
          values: [xInt, yInt],
          correctMsg: `Spot on! x-intercept is (${MM.formatSigned(xInt)}, 0) and y-intercept is (0, ${MM.formatSigned(yInt)}).`,
        },
        hints: [
          `Set y = 0 to solve ${A}x ${fmtSignConst(C)} = 0 for the x-intercept.`,
          `Set x = 0 to solve ${B}y ${fmtSignConst(C)} = 0 for the y-intercept.`,
        ],
        solution: 'Set y = 0 for the x-intercept and x = 0 for the y-intercept.',
        solutionMath: `\\text{x-int: }(\\textcolor{#d1435b}{${xInt}}, 0) \\qquad \\text{y-int: }(0, \\textcolor{#2356d4}{${yInt}})`,
        solutionVisual: { a: [0, yInt], b: [xInt, 0], isGeneral: true, title: 'Line through both intercepts' },
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch6.gf.parallel-perp-eq',
    unit: 'ch6',
    lesson: 'general-form',
    section: '6.6',
    tier: 'challenge',
    skill: 'ch6.gf.parallel-perp-eq',
    skillLabel: 'Parallel & perpendicular line equations',
    generate(rng) {
      const isPerp = rng.next() < 0.55;
      const den = rng.pick([2, 3, 4]);
      const num = rng.pick([-3, -2, -1, 1, 2, 3]);
      const d = MM.gcd(num, den);
      const r = num / d;
      const c = den / d;
      const px = rng.pick([-4, -3, -2, -1, 1, 2, 3, 4]);
      const py = rng.pick([-4, -3, -2, -1, 1, 2, 3, 4]);
      const b0 = rng.pick([-5, -3, -2, 2, 4, 5]);

      const newNum = isPerp ? -c * Math.sign(r) : r;
      const newDen = isPerp ? Math.abs(r) : c;
      const newTex = MM.simplifyFractionLatex(newNum, newDen);
      const newPlain = newDen === 1 ? `${newNum}` : `${newNum}/${newDen}`;
      const origTex = MM.simplifyFractionLatex(r, c);

      return {
        prompt: `Write an equation (in slope-point form) for the line passing through ${MM.formatCoord([px, py])} that is ${isPerp ? 'perpendicular' : 'parallel'} to:`,
        given: `y = ${origTex}x ${fmtSignConst(b0)}`,
        label: 'Slope-point equation',
        placeholder: 'e.g. y + 1 = -3/2(x - 2)',
        chips: ['y', 'x', '−', '+', '/', '(', ')'],
        grader: {
          type: 'linear-equation',
          expected: `y - (${py}) = (${newPlain})*(x - (${px}))`,
          form: 'point-slope',
          correctMsg: `Excellent! Using ${isPerp ? 'negative reciprocal ' : ''}slope ${MM.simplifyFractionPlain(newNum, newDen)} through ${MM.formatCoord([px, py])} gives the right line.`,
        },
        hints: [
          `The given line has slope m = ${MM.simplifyFractionPlain(r, c)}. ${isPerp ? 'Flip it and switch the sign for a perpendicular line.' : 'Keep the same slope for a parallel line.'}`,
          `Substitute slope ${MM.simplifyFractionPlain(newNum, newDen)} and point ${MM.formatCoord([px, py])} into y − y₁ = m(x − x₁).`,
        ],
        solution: isPerp ? 'Take the negative reciprocal slope and substitute the given point.' : 'Keep the same slope and substitute the given point.',
        solutionMath: `m = ${newTex} \\implies ${fmtYShift(py)} = ${newTex}${fmtParenShift(px)}`,
      };
    },
  });

  // ── Ch. 6 Extra Questions Additions (Bank Model, Parallelogram Test, Non-Integer b) ──

  MM.defineQuestionTemplate({
    id: 'ch6.si.word-model',
    unit: 'ch6',
    lesson: 'slope-intercept',
    section: '6.4',
    tier: 'applied',
    skill: 'ch6.si.word-model',
    skillLabel: 'Model savings word problem (y = mx + b)',
    generate(rng) {
      const start = rng.pick([30, 40, 50, 60, 75, 80]);
      const perWeek = rng.pick([12, 15, 20, 25]);
      const weeks = rng.int(10, 24);
      const target = start + perWeek * weeks;
      return {
        prompt: `Mason opens a bank account with $${start} and saves $${perWeek} every week (A = ${perWeek}w + ${start}). After how many weeks will his balance reach $${target}?`,
        given: `A = ${perWeek}w + ${start}, \\qquad A = ${target}`,
        label: 'Number of weeks (w)',
        placeholder: 'e.g. 21',
        chips: [],
        grader: {
          type: 'numeric',
          expected: weeks,
          correctMsg: `Spot on! ${perWeek}w + ${start} = ${target} → ${perWeek}w = ${target - start} → w = ${weeks} weeks.`,
        },
        hints: [
          `Set ${perWeek}w + ${start} = ${target}.`,
          `Subtract $${start} to get ${perWeek}w = ${target - start}, then divide by ${perWeek}.`,
        ],
        solution: 'Subtract the initial balance (y-intercept) and divide by the weekly rate (slope).',
        solutionMath: `${target} = ${perWeek}w + ${start} \\implies ${target - start} = ${perWeek}w \\implies w = ${weeks}\\text{ weeks}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch6.pp.parallelogram',
    unit: 'ch6',
    lesson: 'general-form',
    section: '6.2',
    tier: 'challenge',
    skill: 'ch6.pp.parallelogram',
    skillLabel: 'Test parallelogram using opposite-side slopes',
    generate(rng) {
      const isPara = rng.next() < 0.5;
      const sx = rng.int(-3, 0);
      const sy = rng.int(2, 5);
      const dx1 = rng.pick([3, 4, 5]);
      const dy1 = rng.pick([-2, -1, 1, 2]);
      const dx2 = rng.pick([-2, -1, 1, 2]);
      const dy2 = rng.pick([-4, -3]);
      const S = [sx, sy];
      const T = [sx + dx1, sy + dy1];
      const V = [sx + dx2, sy + dy2];
      const U = isPara ? [T[0] + dx2, T[1] + dy2] : [T[0] + dx2, T[1] + dy2 + rng.pick([-1, 1])];
      const mST = MM.simplifyFractionLatex(T[1] - S[1], T[0] - S[0]);
      const mVU = MM.simplifyFractionLatex(U[1] - V[1], U[0] - V[0]);
      return {
        prompt: `Quadrilateral STUV has vertices S${MM.formatCoord(S)}, T${MM.formatCoord(T)}, U${MM.formatCoord(U)}, and V${MM.formatCoord(V)}. Compare the slopes of opposite sides ST and VU (and SV and TU): is STUV a parallelogram?`,
        options: [
          { id: 'yes', label: 'Yes — both pairs of opposite sides are parallel (equal slopes)' },
          { id: 'no', label: 'No — opposite sides do not have equal slopes' },
        ],
        grader: {
          type: 'multiple-choice',
          expected: isPara ? 'yes' : 'no',
          correctMsg: isPara
            ? 'Correct! Both pairs of opposite sides share identical slopes, so STUV is a parallelogram.'
            : 'Correct! Opposite sides ST and VU have different slopes, so STUV is not a parallelogram.',
        },
        hints: [
          'A parallelogram requires BOTH pairs of opposite sides to be parallel (equal slopes).',
          `Compute m_ST = (y_T − y_S)/(x_T − x_S) and compare with m_VU = (y_U − y_V)/(x_U − x_V).`,
        ],
        solution: isPara ? 'Opposite sides have matching slopes.' : 'Opposite sides ST and VU do not share the same slope.',
        solutionMath: `m_{ST} = ${mST}, \\qquad m_{VU} = ${mVU}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch6.ps.from-graph-frac-b',
    unit: 'ch6',
    lesson: 'point-slope',
    section: '6.5',
    tier: 'challenge',
    skill: 'ch6.ps.from-graph-frac-b',
    skillLabel: 'Write slope-point equation (non-integer y-intercept)',
    generate(rng) {
      const pairs = [
        { a: [-1, -2], b: [2, 0] },
        { a: [-3, 2], b: [2, -1] },
        { a: [-2, -1], b: [3, 2] },
        { a: [-1, 3], b: [3, 0] },
        { a: [-2, 2], b: [1, 1] },
      ];
      const p = rng.pick(pairs);
      const rise = p.b[1] - p.a[1];
      const run = p.b[0] - p.a[0];
      const mTex = MM.simplifyFractionLatex(rise, run);
      const mPlain = `${rise}/${run}`;
      return {
        prompt: `Write an equation in slope-point form for the graphed line passing through ${MM.formatCoord(p.a)} and ${MM.formatCoord(p.b)} (notice the y-intercept is not a clean integer!).`,
        promptVisual: { a: p.a, b: p.b, hideRiseRun: true, bounds: { left: -5, right: 5, bottom: -4, top: 4 }, title: 'Line with non-integer y-intercept' },
        label: 'Slope-point equation',
        placeholder: 'e.g. y + 2 = 2/3(x + 1)',
        chips: ['y', 'x', '−', '+', '/', '(', ')'],
        grader: {
          type: 'linear-equation',
          expected: `y - (${p.a[1]}) = (${mPlain})*(x - (${p.a[0]}))`,
          form: 'point-slope',
          correctMsg: `Spot on! Slope is ${MM.simplifyFractionPlain(rise, run)} and either plotted point works as anchor.`,
        },
        hints: [
          `Count rise (${MM.formatSigned(rise)}) and run (+${run}) between the two marked lattice points.`,
          `Substitute m = ${MM.simplifyFractionPlain(rise, run)} and either ${MM.formatCoord(p.a)} or ${MM.formatCoord(p.b)} into y − y₁ = m(x − x₁).`,
        ],
        solution: 'Read two clean lattice points from the graph, compute m, and plug into slope-point form.',
        solutionMath: `m = ${mTex} \\implies ${fmtYShift(p.a[1])} = ${mTex}${fmtParenShift(p.a[0])}`,
        solutionVisual: { a: p.a, b: p.b, bounds: { left: -5, right: 5, bottom: -4, top: 4 }, title: 'Rise & run verified' },
      };
    },
  });

  // ── Additional Applied Word Problems & Coordinate Geometry Challenges (Ch 6) ──

  MM.defineQuestionTemplate({
    id: 'ch6.ps.two-point-word',
    unit: 'ch6',
    lesson: 'point-slope',
    section: '6.5',
    tier: 'applied',
    skill: 'ch6.ps.two-point-word',
    skillLabel: 'Two-point linear cost modeling word problem',
    generate(rng) {
      const flat = rng.pick([45, 60, 75, 90, 120]);
      const rate = rng.pick([18, 22, 25, 30, 35]);
      const x1 = rng.pick([2, 3, 4]);
      const x2 = x1 + rng.pick([3, 4, 5]);
      const x3 = x2 + rng.pick([2, 3, 4]);
      const y1 = flat + rate * x1;
      const y2 = flat + rate * x2;
      const y3 = flat + rate * x3;
      const askFlat = rng.int(0, 1) === 0;
      return {
        prompt: askFlat
          ? `A repair technician charges a fixed service fee plus a constant hourly rate. A ${x1}-hour job costs $${y1} and a ${x2}-hour job costs $${y2}. Find the fixed service fee (the y-intercept) in dollars.`
          : `A catering company charges a fixed setup fee plus a constant price per guest. Hosting ${x1 * 10} guests costs $${flat + rate * x1 * 10} and hosting ${x2 * 10} guests costs $${flat + rate * x2 * 10}. Predict the total cost for ${x3 * 10} guests.`,
        label: askFlat ? 'Fixed service fee ($)' : `Cost for ${x3 * 10} guests ($)`,
        placeholder: askFlat ? 'e.g. 60' : 'e.g. 420',
        chips: ['$'],
        grader: {
          type: 'numeric',
          expected: askFlat ? flat : flat + rate * x3 * 10,
          tolerance: 0.05,
          correctMsg: askFlat
            ? `Spot on! Rate = $${rate}/h, so $${y1} − ${x1}($${rate}) = $${flat} service fee.`
            : `Spot on! Rate = $${rate}/guest and setup = $${flat}, so ${x3 * 10} guests cost $${flat + rate * x3 * 10}.`,
        },
        hints: askFlat
          ? [`First find the hourly rate (slope): m = (${y2} − ${y1}) / (${x2} − ${x1}) = $${rate}/h.`, `Plug (${x1}, ${y1}) into C = ${rate}h + b and solve for b!`]
          : [`Find the price per guest (slope): m = (${flat + rate * x2 * 10} − ${flat + rate * x1 * 10}) / (${x2 * 10} − ${x1 * 10}) = $${rate}/guest.`, `Use slope-point form C − ${flat + rate * x1 * 10} = ${rate}(n − ${x1 * 10}) with n = ${x3 * 10}!`],
        solution: 'Find the slope (unit rate) from the two given data points, then use slope-point or slope-intercept form.',
        solutionMath: askFlat
          ? `m = \\frac{${y2} - ${y1}}{${x2} - ${x1}} = \\$${rate}/\\text{h} \\implies b = ${y1} - ${rate}(${x1}) = \\$${flat}`
          : `m = \\$${rate}/\\text{guest},\\; b = \\$${flat} \\implies C(${x3 * 10}) = ${rate}(${x3 * 10}) + ${flat} = \\$${flat + rate * x3 * 10}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch6.gf.mix-word',
    unit: 'ch6',
    lesson: 'general-form',
    section: '6.6',
    tier: 'applied',
    skill: 'ch6.gf.mix-word',
    skillLabel: 'General-form budget & intercepts word problem',
    generate(rng) {
      const pA = rng.pick([4, 5, 6, 8]);
      const pB = rng.pick([3, 5, 6, 10].filter((v) => v !== pA));
      const xCount = rng.int(4, 12);
      const yCount = rng.int(4, 12);
      const total = pA * xCount + pB * yCount;
      return {
        prompt: `A theatre fundraiser sells student tickets for $${pA} each (x) and adult tickets for $${pB} each (y), raising exactly $${total} (equation: ${pA}x + ${pB}y − ${total} = 0). If ${xCount} student tickets were sold, how many adult tickets were sold?`,
        given: `${pA}x + ${pB}y - ${total} = 0, \\qquad x = ${xCount}`,
        label: 'Adult tickets (y)',
        placeholder: 'e.g. 9',
        chips: [],
        grader: {
          type: 'numeric',
          expected: yCount,
          correctMsg: `Spot on! ${pA}(${xCount}) + ${pB}y = ${total} → ${pB}y = ${total - pA * xCount} → y = ${yCount} adult tickets.`,
        },
        hints: [
          `Substitute x = ${xCount} into ${pA}x + ${pB}y = ${total}.`,
          `Subtract ${pA * xCount} from ${total}, then divide by ${pB}.`,
        ],
        solution: 'Substitute the known variable into the general-form linear equation and isolate y.',
        solutionMath: `${pA}(${xCount}) + ${pB}y = ${total} \\implies ${pB}y = ${total - pA * xCount} \\implies y = ${yCount}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch6.pp.right-triangle',
    unit: 'ch6',
    lesson: 'slope-intercept',
    section: '6.2',
    tier: 'challenge',
    skill: 'ch6.pp.right-triangle',
    skillLabel: 'Verify a right triangle using perpendicular slopes',
    generate(rng) {
      const isRight = rng.next() < 0.55;
      const bx = rng.int(-2, 2);
      const by = rng.int(-2, 2);
      const dx = rng.pick([2, 3, 4]);
      const dy = rng.pick([1, 2, 3]);
      const A = [bx + dx, by + dy];
      const B = [bx, by];
      // Perpendicular vector to (dx, dy) is (-dy, dx)
      const C = isRight ? [bx - dy, by + dx] : [bx - dy, by + dx + rng.pick([-1, 1])];
      const mBA = MM.simplifyFractionLatex(A[1] - B[1], A[0] - B[0]);
      const mBC = MM.simplifyFractionLatex(C[1] - B[1], C[0] - B[0]);
      return {
        prompt: `Triangle ABC has vertices A${MM.formatCoord(A)}, B${MM.formatCoord(B)}, and C${MM.formatCoord(C)}. Compute the slopes of sides BA and BC: is ∠B a 90° right angle?`,
        options: [
          { id: 'yes', label: 'Yes — BA and BC have negative reciprocal slopes (m₁ · m₂ = −1)' },
          { id: 'no', label: 'No — the product of slopes m_BA · m_BC is not −1' },
        ],
        grader: {
          type: 'multiple-choice',
          expected: isRight ? 'yes' : 'no',
          correctMsg: isRight
            ? 'Spot on! The slopes are negative reciprocals, so BA ⊥ BC and ∠B = 90°.'
            : 'Spot on! Their slopes are not negative reciprocals, so ∠B is not 90°.',
        },
        hints: [
          'Two sides meet at 90° if and only if their slopes are negative reciprocals (m_BA × m_BC = −1).',
          `Compute m_BA = (${A[1]} − ${B[1]})/(${A[0]} − ${B[0]}) and m_BC = (${C[1]} − ${B[1]})/(${C[0]} − ${B[0]}).`,
        ],
        solution: isRight ? 'm_BA and m_BC are negative reciprocals (product = −1).' : 'm_BA × m_BC ≠ −1, so the sides are not perpendicular.',
        solutionMath: `m_{BA} = ${mBA}, \\qquad m_{BC} = ${mBC}`,
      };
    },
  });
})(window.MM);
