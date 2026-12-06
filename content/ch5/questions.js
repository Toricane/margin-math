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

  // ── Applied Word Problems & Multi-Step Challenges (Ch 5) ──────────────────

  MM.defineQuestionTemplate({
    id: 'ch5.fn.word-model',
    unit: 'ch5',
    lesson: 'ch5-functions',
    section: '5.2',
    tier: 'applied',
    skill: 'ch5.fn.word-model',
    skillLabel: 'Function notation word problem (evaluate / solve)',
    generate(rng) {
      if (rng.int(0, 1) === 0) {
        // Exact 5.2 Ex 3 Fuel Tank pattern: V(d) = -r*d + V0, solve for d when V(d) = rem
        const rate = rng.pick([0.06, 0.08, 0.10, 0.12]);
        const dAns = rng.pick([150, 200, 250, 300, 350, 400]);
        const v0 = rng.pick([50, 56, 60, 64, 70]);
        const rem = Math.round((v0 - rate * dAns) * 100) / 100;
        return {
          prompt: `The fuel remaining in a car’s tank (in litres) after driving d km is modelled by V(d) = −${rate.toFixed(2)}d + ${v0}. How many kilometres has the car travelled when V(d) = ${rem} L remain?`,
          given: `V(d) = -${rate.toFixed(2)}d + ${v0}, \\qquad V(d) = ${rem}`,
          label: 'Distance travelled d (km)',
          placeholder: 'e.g. 300',
          chips: [],
          grader: {
            type: 'numeric',
            expected: dAns,
            tolerance: 0.1,
            correctMsg: `Spot on! ${rem} = −${rate.toFixed(2)}d + ${v0} → d = ${dAns} km.`,
          },
          hints: [
            `Since ${rem} L is the output V(d), replace V(d) on the left with ${rem}: ${rem} = −${rate.toFixed(2)}d + ${v0}.`,
            `Subtract ${v0} from both sides, then divide by −${rate.toFixed(2)}.`,
          ],
          solution: 'Substitute the remaining fuel for V(d) and isolate the input d.',
          solutionMath: `${rem} = -${rate.toFixed(2)}d + ${v0} \\implies -${(v0 - rem).toFixed(2)} = -${rate.toFixed(2)}d \\implies d = ${dAns}\\text{ km}`,
        };
      }
      // Exact 5.2 CYU #3 Banquet Cost pattern: C(n) = p*n + flat
      const flat = rng.pick([600, 800, 1000, 1200]);
      const perGuest = rng.pick([20, 25, 30, 35]);
      const nAns = rng.pick([80, 100, 120, 140, 160, 180]);
      const budget = flat + perGuest * nAns;
      return {
        prompt: `The total cost C (in dollars) for a community banquet with n guests is C(n) = ${perGuest}n + ${flat}. Determine the number of guests n that can attend when C(n) = $${budget}.`,
        given: `C(n) = ${perGuest}n + ${flat}, \\qquad C(n) = ${budget}`,
        label: 'Number of guests n',
        placeholder: 'e.g. 160',
        chips: [],
        grader: {
          type: 'numeric',
          expected: nAns,
          correctMsg: `Spot on! ${perGuest}n + ${flat} = ${budget} → ${perGuest}n = ${budget - flat} → n = ${nAns} guests.`,
        },
        hints: [
          `Set ${budget} = ${perGuest}n + ${flat}.`,
          `Subtract the $${flat} setup fee first, then divide by $${perGuest}/guest.`,
        ],
        solution: 'Substitute the budget for C(n) and solve for n.',
        solutionMath: `${budget} = ${perGuest}n + ${flat} \\implies ${budget - flat} = ${perGuest}n \\implies n = ${nAns}\\text{ guests}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch5.dr.trip-story',
    unit: 'ch5',
    lesson: 'ch5-domain-range',
    section: '5.3',
    tier: 'applied',
    skill: 'ch5.dr.trip-story',
    skillLabel: 'Interpret a distance-time story graph',
    generate(rng) {
      // Dynamic Winnipeg->Winkler style 4-segment trip graph
      const d1 = rng.pick([60, 80, 90, 100, 120]);
      const tOut = rng.pick([1, 2]);
      const tStop = rng.pick([1, 2]);
      const tRet = rng.pick([1, 2]);
      const askSpeed = rng.int(0, 1) === 0;
      const retSpeed = Math.round((d1 / tRet) * 10) / 10;
      const tB = tOut + tStop;
      const tEnd = tB + tRet;
      return {
        prompt: askSpeed
          ? `The distance-time graph below shows a round trip from home (O → A → B → C). What was the driver’s average speed (in km/h) during the return leg BC?`
          : `The distance-time graph below shows a round trip from home (O → A → B → C). For how many hours did the driver stay stopped at the destination (segment AB)?`,
        promptVisual: {
          type: 'story-graph',
          title: 'Day Trip · Distance from Home vs. Time',
          xLabel: 'Time (h)',
          yLabel: 'Distance (km)',
          bounds: { left: 0, right: tEnd + 1, bottom: 0, top: d1 + 20 },
          xStep: 1,
          yStep: 20,
          points: [[0, 0, 'O'], [tOut, d1, 'A'], [tB, d1, 'B'], [tEnd, 0, 'C']],
        },
        label: askSpeed ? 'Return speed (km/h)' : 'Time stopped (h)',
        placeholder: askSpeed ? 'e.g. 60' : 'e.g. 2',
        chips: ['.'],
        grader: {
          type: 'numeric',
          expected: askSpeed ? retSpeed : tStop,
          tolerance: 0.1,
          correctMsg: askSpeed
            ? `Spot on! Returning ${d1} km in ${tRet} h gives ${d1} ÷ ${tRet} = ${retSpeed} km/h.`
            : `Spot on! Flat horizontal segment AB runs from t = ${tOut} h to t = ${tB} h → ${tStop} h stopped.`,
        },
        hints: askSpeed
          ? [`Read segment BC: distance drops from ${d1} km to 0 km while time goes from ${tB} h to ${tEnd} h.`, `Speed = distance ÷ time = ${d1} ÷ ${tRet}.`]
          : [`A horizontal (flat) segment means distance isn’t changing — the car is stopped!`, `Subtract the start and end times of flat segment AB: ${tB} − ${tOut}.`],
        solution: askSpeed ? 'Divide total return distance by the elapsed time along segment BC.' : 'Find the horizontal width of flat segment AB.',
        solutionMath: askSpeed
          ? `\\text{Speed} = \\frac{${d1}\\text{ km}}{${tEnd} - ${tB}\\text{ h}} = ${retSpeed}\\text{ km/h}`
          : `\\text{Stop time} = ${tB} - ${tOut} = ${tStop}\\text{ h}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch5.lin.budget-word',
    unit: 'ch5',
    lesson: 'ch5-linear-relations',
    section: '5.7',
    tier: 'applied',
    skill: 'ch5.lin.budget-word',
    skillLabel: 'Build linear model from graph & solve budget',
    generate(rng) {
      // Exact 5.7 Ex 4 Yearbook / Electrician pattern
      const setup = rng.pick([300, 400, 500, 600]);
      const rate = rng.pick([15, 20, 25]);
      const nAns = rng.pick([80, 100, 120, 140, 160, 180]);
      const budget = setup + rate * nAns;
      const p1 = 50;
      const p2 = 100;
      const c1 = setup + rate * p1;
      const c2 = setup + rate * p2;
      return {
        prompt: `The graph shows the linear cost of printing school yearbooks (setup fee at n = 0, passing through (${p1}, $${c1}) and (${p2}, $${c2})). Determine the equation C = mn + b, then find the maximum number of yearbooks that can be printed on a $${budget} budget.`,
        promptVisual: {
          type: 'story-graph',
          title: 'Cost of Publishing School Yearbooks',
          xLabel: 'Yearbooks (n)',
          yLabel: 'Cost ($)',
          bounds: { left: 0, right: 200, bottom: 0, top: Math.max(4000, budget + 500) },
          xStep: 50,
          yStep: 1000,
          points: [[0, setup, `(0, ${setup})`], [p1, c1, ''], [p2, c2, `(${p2}, ${c2})`], [180, setup + rate * 180, '']],
        },
        label: 'Maximum yearbooks n',
        placeholder: 'e.g. 140',
        chips: [],
        grader: {
          type: 'numeric',
          expected: nAns,
          correctMsg: `Spot on! Rate = $${rate}/book, C = ${rate}n + ${setup}, so $${budget} prints ${nAns} yearbooks.`,
        },
        hints: [
          `Find the rate of change: (${c2} − ${c1}) / (${p2} − ${p1}) = $${rate}/book, and vertical intercept b = $${setup}.`,
          `Solve ${budget} = ${rate}n + ${setup}: subtract ${setup}, then divide by ${rate}.`,
        ],
        solution: 'Compute the rate of change from two points, read the vertical intercept, then solve for n.',
        solutionMath: `\\begin{aligned}\\text{Rate} &= \\frac{${c2} - ${c1}}{${p2} - ${p1}} = \\$${rate}/\\text{book} \\implies C = ${rate}n + ${setup} \\\\ ${budget} &= ${rate}n + ${setup} \\implies n = ${nAns}\\text{ yearbooks}\\end{aligned}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch5.lin.intercepts-word',
    unit: 'ch5',
    lesson: 'ch5-linear-relations',
    section: '5.7',
    tier: 'challenge',
    skill: 'ch5.lin.intercepts-word',
    skillLabel: 'Intercepts & partial-level linear synthesis',
    generate(rng) {
      // Exact 5.7 Scooter / Burning Candle synthesis: given both intercepts (0, h0) and (tMax, 0), find time when height = target
      const rateNum = rng.pick([0.2, 0.25, 0.4, 0.5]);
      const tMax = rng.pick([40, 50, 60, 80]);
      const h0 = Math.round(rateNum * tMax * 100) / 100;
      const frac = rng.pick([0.25, 0.4, 0.5, 0.75]);
      const tTarget = Math.round(tMax * frac * 10) / 10;
      const hTarget = Math.round((h0 - rateNum * tTarget) * 100) / 100;
      return {
        prompt: `A candle burns at a constant linear rate. Its height-vs-time graph has vertical intercept (0, ${h0} cm) and horizontal intercept (${tMax} min, 0 cm). After how many minutes will the candle be exactly ${hTarget} cm tall?`,
        promptVisual: {
          type: 'story-graph',
          title: 'Height of a Burning Candle',
          xLabel: 'Time (min)',
          yLabel: 'Height (cm)',
          bounds: { left: 0, right: tMax + 10, bottom: 0, top: Math.ceil(h0 + 4) },
          xStep: 10,
          yStep: Math.max(2, Math.round(h0 / 5)),
          points: [[0, h0, `(0, ${h0})`], [tMax, 0, `(${tMax}, 0)`]],
        },
        label: 'Time t (min)',
        placeholder: 'e.g. 30',
        chips: ['.'],
        grader: {
          type: 'numeric',
          expected: tTarget,
          tolerance: 0.15,
          correctMsg: `Spot on! Burn rate = −${rateNum} cm/min, so ${h0} − ${rateNum}t = ${hTarget} → t = ${tTarget} min.`,
        },
        hints: [
          `Find the burn rate from the two intercepts: (0 − ${h0}) / (${tMax} − 0) = −${rateNum} cm/min.`,
          `Write h = −${rateNum}t + ${h0}, set h = ${hTarget}, and solve for t!`,
        ],
        solution: 'Find the negative rate of change from both intercepts, write the linear equation, and solve for t.',
        solutionMath: `\\begin{aligned}m &= \\frac{0 - ${h0}}{${tMax} - 0} = -${rateNum}\\text{ cm/min} \\\\ ${hTarget} &= -${rateNum}t + ${h0} \\implies t = ${tTarget}\\text{ min}\\end{aligned}`,
      };
    },
  });
})(window.MM);
