'use strict';

// Dynamic backwards-constructed question templates for Chapter 2 · Trigonometry (9 skills).
(function (MM) {
  const deg = (d) => (d * Math.PI) / 180;
  const r1 = (v) => Math.round(v * 10) / 10;

  // ── 2.1–2.2 · Tangent Ratio ────────────────────────────────────────────────

  MM.defineQuestionTemplate({
    id: 'ch2.tan.angle',
    unit: 'ch2',
    lesson: 'ch2-tangent',
    section: '2.1',
    skill: 'ch2.tan.angle',
    skillLabel: 'Find angle using tan⁻¹',
    generate(rng) {
      const opp = rng.int(3, 12);
      const adj = rng.int(4, 14);
      const ans = r1((Math.atan(opp / adj) * 180) / Math.PI);
      return {
        prompt: `In a right triangle, the side opposite ∠θ is ${opp}.0 cm and the adjacent side is ${adj}.0 cm. Find ∠θ to the nearest tenth of a degree.`,
        promptVisual: { type: 'right-triangle', title: 'Find angle θ', angleLabel: 'θ = ?', opp: `${opp}.0 cm`, adj: `${adj}.0 cm`, hyp: 'Hyp' },
        label: 'Angle θ (degrees)',
        placeholder: 'e.g. 36.9',
        chips: ['°', '.'],
        grader: { type: 'numeric', expected: ans, tolerance: 0.12, correctMsg: `Spot on! tan⁻¹(${opp}/${adj}) ≈ ${ans}°.` },
        hints: [
          `Set up tan θ = opp / adj = ${opp} / ${adj}.`,
          `Compute tan⁻¹(${opp} / ${adj}) in DEG mode.`,
        ],
        solution: 'Apply inverse tangent to opposite divided by adjacent.',
        solutionMath: `\\theta = \\tan^{-1}\\!\\left(\\frac{${opp}}{${adj}}\\right) \\approx ${ans}^\\circ`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch2.tan.side-num',
    unit: 'ch2',
    lesson: 'ch2-tangent',
    section: '2.2',
    skill: 'ch2.tan.side',
    skillLabel: 'Find side using tangent',
    generate(rng) {
      const theta = rng.int(22, 66);
      const adj = rng.int(6, 18);
      const ans = r1(adj * Math.tan(deg(theta)));
      return {
        prompt: `In a right triangle, ∠θ = ${theta}° and the adjacent leg is ${adj}.0 cm. Find the opposite leg x to the nearest tenth.`,
        promptVisual: { type: 'right-triangle', title: 'Find opposite side x', angleLabel: `${theta}°`, opp: 'x = ?', adj: `${adj}.0 cm`, hyp: 'Hyp' },
        label: 'Opposite length x (cm)',
        placeholder: 'e.g. 8.4',
        chips: ['.'],
        grader: { type: 'numeric', expected: ans, tolerance: 0.12, correctMsg: `Correct! ${adj} × tan ${theta}° ≈ ${ans} cm.` },
        hints: [`tan ${theta}° = x / ${adj}`, `Multiply both sides by ${adj}.`],
        solution: 'Multiply the adjacent leg by tan θ.',
        solutionMath: `x = ${adj}\\tan ${theta}^\\circ \\approx ${ans}\\text{ cm}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch2.tan.side-den',
    unit: 'ch2',
    lesson: 'ch2-tangent',
    section: '2.2',
    skill: 'ch2.tan.side-den',
    skillLabel: 'Find adjacent side (divide by tan)',
    generate(rng) {
      const theta = rng.int(25, 65);
      const opp = rng.int(5, 16);
      const ans = r1(opp / Math.tan(deg(theta)));
      return {
        prompt: `In a right triangle, ∠θ = ${theta}° and the opposite leg is ${opp}.0 cm. Find the adjacent leg x to the nearest tenth.`,
        promptVisual: { type: 'right-triangle', title: 'Find adjacent side x', angleLabel: `${theta}°`, opp: `${opp}.0 cm`, adj: 'x = ?', hyp: 'Hyp' },
        label: 'Adjacent length x (cm)',
        placeholder: 'e.g. 9.2',
        chips: ['.'],
        grader: { type: 'numeric', expected: ans, tolerance: 0.12, correctMsg: `Correct! ${opp} / tan ${theta}° ≈ ${ans} cm.` },
        hints: [`tan ${theta}° = ${opp} / x`, `Swap x and tan ${theta}° to divide.`],
        solution: 'When x is in the denominator, divide opposite by tan θ.',
        solutionMath: `x = \\frac{${opp}}{\\tan ${theta}^\\circ} \\approx ${ans}\\text{ cm}`,
      };
    },
  });

  // ── 2.4–2.5 · Sine & Cosine Ratios ─────────────────────────────────────────

  MM.defineQuestionTemplate({
    id: 'ch2.sc.ratio-choice',
    unit: 'ch2',
    lesson: 'ch2-sine-cosine',
    section: '2.4',
    skill: 'ch2.sc.choose',
    skillLabel: 'Choose the correct trig ratio',
    generate(rng) {
      const cases = [
        { desc: 'opposite side and hypotenuse', exp: 'sin', why: 'SOH connects Opposite and Hypotenuse.' },
        { desc: 'adjacent side and hypotenuse', exp: 'cos', why: 'CAH connects Adjacent and Hypotenuse.' },
        { desc: 'opposite side and adjacent side', exp: 'tan', why: 'TOA connects Opposite and Adjacent.' },
      ];
      const c = rng.pick(cases);
      return {
        prompt: `Which primary trigonometric ratio directly relates the ${c.desc} of a reference angle θ?`,
        options: [
          { id: 'sin', label: 'Sine (sin θ)' },
          { id: 'cos', label: 'Cosine (cos θ)' },
          { id: 'tan', label: 'Tangent (tan θ)' },
        ],
        grader: { type: 'multiple-choice', expected: c.exp, correctMsg: `Spot on! ${c.why}` },
        hints: ['Recall SOH-CAH-TOA.'],
        solution: c.why,
        solutionMath: c.exp === 'sin' ? '\\sin\\theta = \\frac{\\text{opp}}{\\text{hyp}}' : c.exp === 'cos' ? '\\cos\\theta = \\frac{\\text{adj}}{\\text{hyp}}' : '\\tan\\theta = \\frac{\\text{opp}}{\\text{adj}}',
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch2.sc.angle',
    unit: 'ch2',
    lesson: 'ch2-sine-cosine',
    section: '2.4',
    skill: 'ch2.sc.angle',
    skillLabel: 'Find angle using sin⁻¹ or cos⁻¹',
    generate(rng) {
      const useSin = rng.next() < 0.5;
      const hyp = rng.int(10, 20);
      const leg = rng.int(4, hyp - 2);
      const ans = r1(((useSin ? Math.asin(leg / hyp) : Math.acos(leg / hyp)) * 180) / Math.PI);
      const sideName = useSin ? 'opposite' : 'adjacent';
      const fn = useSin ? 'sin' : 'cos';
      return {
        prompt: `In a right triangle, the hypotenuse is ${hyp}.0 cm and the ${sideName} side is ${leg}.0 cm. Find ∠θ to the nearest tenth of a degree.`,
        promptVisual: {
          type: 'right-triangle',
          title: `Find θ using ${fn}⁻¹`,
          angleLabel: 'θ = ?',
          opp: useSin ? `${leg}.0 cm` : 'Opp',
          adj: useSin ? 'Adj' : `${leg}.0 cm`,
          hyp: `${hyp}.0 cm`,
          focusHyp: true,
        },
        label: 'Angle θ (degrees)',
        placeholder: 'e.g. 38.7',
        chips: ['°', '.'],
        grader: { type: 'numeric', expected: ans, tolerance: 0.12, correctMsg: `Exact! ${fn}⁻¹(${leg}/${hyp}) ≈ ${ans}°.` },
        hints: [`Use ${fn} θ = ${leg} / ${hyp}.`, `Apply ${fn}⁻¹(${leg}/${hyp}) in degree mode.`],
        solution: `Apply inverse ${useSin ? 'sine' : 'cosine'} to leg over hypotenuse.`,
        solutionMath: `\\theta = \\${fn}^{-1}\\!\\left(\\frac{${leg}}{${hyp}}\\right) \\approx ${ans}^\\circ`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch2.sc.side',
    unit: 'ch2',
    lesson: 'ch2-sine-cosine',
    section: '2.5',
    skill: 'ch2.sc.side',
    skillLabel: 'Find side or hypotenuse with sin/cos',
    generate(rng) {
      const findHyp = rng.next() < 0.45;
      const useSin = rng.next() < 0.5;
      const theta = rng.int(24, 66);
      const fn = useSin ? 'sin' : 'cos';
      const ratio = useSin ? Math.sin(deg(theta)) : Math.cos(deg(theta));

      if (findHyp) {
        const leg = rng.int(5, 14);
        const ans = r1(leg / ratio);
        return {
          prompt: `In a right triangle, ∠θ = ${theta}° and the ${useSin ? 'opposite' : 'adjacent'} leg is ${leg}.0 m. Find the hypotenuse h to the nearest tenth.`,
          promptVisual: {
            type: 'right-triangle',
            title: 'Find hypotenuse h',
            angleLabel: `${theta}°`,
            opp: useSin ? `${leg}.0 m` : 'Opp',
            adj: useSin ? 'Adj' : `${leg}.0 m`,
            hyp: 'h = ?',
            focusHyp: true,
          },
          label: 'Hypotenuse h (m)',
          placeholder: 'e.g. 12.4',
          chips: ['.'],
          grader: { type: 'numeric', expected: ans, tolerance: 0.12, correctMsg: `Great job! ${leg} / ${fn} ${theta}° ≈ ${ans} m.` },
          hints: [`${fn} ${theta}° = ${leg} / h`, `Divide ${leg} by ${fn} ${theta}°.`],
          solution: `Divide the known leg by ${fn} ${theta}° to find the hypotenuse.`,
          solutionMath: `h = \\frac{${leg}}{\\${fn} ${theta}^\\circ} \\approx ${ans}\\text{ m}`,
        };
      }
      const hyp = rng.int(10, 22);
      const ans = r1(hyp * ratio);
      return {
        prompt: `In a right triangle, ∠θ = ${theta}° and the hypotenuse is ${hyp}.0 m. Find the ${useSin ? 'opposite' : 'adjacent'} leg x to the nearest tenth.`,
        promptVisual: {
          type: 'right-triangle',
          title: `Find ${useSin ? 'opposite' : 'adjacent'} leg x`,
          angleLabel: `${theta}°`,
          opp: useSin ? 'x = ?' : 'Opp',
          adj: useSin ? 'Adj' : 'x = ?',
          hyp: `${hyp}.0 m`,
          focusHyp: true,
        },
        label: 'Length x (m)',
        placeholder: 'e.g. 9.6',
        chips: ['.'],
        grader: { type: 'numeric', expected: ans, tolerance: 0.12, correctMsg: `Correct! ${hyp} × ${fn} ${theta}° ≈ ${ans} m.` },
        hints: [`${fn} ${theta}° = x / ${hyp}`, `Multiply ${hyp} by ${fn} ${theta}°.`],
        solution: `Multiply the hypotenuse by ${fn} ${theta}°.`,
        solutionMath: `x = ${hyp}\\${fn} ${theta}^\\circ \\approx ${ans}\\text{ m}`,
      };
    },
  });

  // ── 2.6–2.7 · Solving Right Triangles & Applications ───────────────────────

  MM.defineQuestionTemplate({
    id: 'ch2.solve.pythag',
    unit: 'ch2',
    lesson: 'ch2-solving',
    section: '2.6',
    skill: 'ch2.solve.pythag',
    skillLabel: 'Solve missing side with Pythagoras',
    generate(rng) {
      const a = rng.int(4, 12);
      const b = rng.int(5, 15);
      const c = r1(Math.hypot(a, b));
      return {
        prompt: `A right triangle has legs ${a}.0 cm and ${b}.0 cm. Find the hypotenuse c to the nearest tenth.`,
        label: 'Hypotenuse c (cm)',
        placeholder: 'e.g. 11.4',
        chips: ['.'],
        grader: { type: 'numeric', expected: c, tolerance: 0.1, correctMsg: `Spot on! √(${a}² + ${b}²) = √${a * a + b * b} ≈ ${c} cm.` },
        hints: [`Use a² + b² = c² with a = ${a} and b = ${b}.`, `Take √(${a * a + b * b}).`],
        solution: 'Apply the Pythagorean theorem and round to one decimal place.',
        solutionMath: `c = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${a * a + b * b}} \\approx ${c}\\text{ cm}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch2.solve.elevation',
    unit: 'ch2',
    lesson: 'ch2-solving',
    section: '2.6',
    tier: 'applied',
    skill: 'ch2.solve.elevation',
    skillLabel: 'Angle of elevation word problem',
    generate(rng) {
      const dist = rng.int(12, 35);
      const angle = rng.int(22, 58);
      const h = r1(dist * Math.tan(deg(angle)));
      return {
        prompt: `From a point ${dist}.0 m along level ground from the base of a flagpole, the angle of elevation to the top is ${angle}°. Find the height of the flagpole to the nearest tenth of a metre.`,
        label: 'Height (m)',
        placeholder: 'e.g. 14.2',
        chips: ['.'],
        grader: { type: 'numeric', expected: h, tolerance: 0.12, correctMsg: `Correct! ${dist} × tan ${angle}° ≈ ${h} m.` },
        hints: [`Height is opposite ${angle}° and ${dist} m is adjacent.`, `Compute h = ${dist} × tan ${angle}°.`],
        solution: 'Use tan θ = opposite / adjacent.',
        solutionMath: `h = ${dist}\\tan ${angle}^\\circ \\approx ${h}\\text{ m}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch2.solve.two-tri',
    unit: 'ch2',
    lesson: 'ch2-solving',
    section: '2.7',
    tier: 'challenge',
    skill: 'ch2.solve.two-tri',
    skillLabel: 'Two-triangle shared-side problem',
    generate(rng) {
      const base1 = rng.int(10, 20);
      const a1 = rng.int(30, 48);
      const a2 = rng.int(42, 65);
      const hExact = base1 * Math.tan(deg(a1));
      const base2 = r1(hExact / Math.tan(deg(a2)));
      return {
        prompt: `Two right triangles share a vertical wall of height h. On the left, the base is ${base1}.0 m with angle ${a1}°. On the right, the angle is ${a2}°. Find the right base x to the nearest tenth.`,
        promptVisual: {
          type: 'right-triangle',
          twoTriangles: true,
          refAngle: 'bottom',
          title: 'Two triangles sharing height h',
          angleLabel: `${a1}°`,
          angle2Label: `${a2}°`,
          opp: 'h',
          adj: `${base1}.0 m`,
          hyp: '',
          rightBase: 'x = ?',
        },
        label: 'Right base x (m)',
        placeholder: 'e.g. 8.3',
        chips: ['.'],
        grader: { type: 'numeric', expected: base2, tolerance: 0.15, correctMsg: `Awesome! h ≈ ${hExact.toFixed(2)} m, so x = h / tan ${a2}° ≈ ${base2} m.` },
        hints: [
          `First find the shared height: h = ${base1} × tan ${a1}°.`,
          `Keep full decimals for h, then compute x = h / tan ${a2}°.`,
        ],
        solution: 'Find the shared vertical side from the left triangle, then divide by tan in the right triangle.',
        solutionMath: `h = ${base1}\\tan ${a1}^\\circ \\approx ${hExact.toFixed(3)}\\text{ m} \\implies x = \\frac{${hExact.toFixed(3)}}{\\tan ${a2}^\\circ} \\approx ${base2}\\text{ m}`,
      };
    },
  });

  // ── Applied Word Problems & Multi-Step Challenges (Ch 2) ──────────────────

  MM.defineQuestionTemplate({
    id: 'ch2.tan.ladder-pythag',
    unit: 'ch2',
    lesson: 'ch2-tangent',
    section: '2.1',
    tier: 'applied',
    skill: 'ch2.tan.ladder-pythag',
    skillLabel: 'Ladder / cable angle (Pythagoras + tan⁻¹)',
    generate(rng) {
      const scenario = rng.pick([
        { obj: 'ladder', support: 'building wall', unit: 'ft', a: rng.int(3, 6), c: rng.int(10, 16) },
        { obj: 'support cable', support: 'telephone pole', unit: 'm', a: rng.int(4, 8), c: rng.int(14, 22) },
      ]);
      const { obj, support, unit, a, c } = scenario;
      const bSq = c * c - a * a;
      const angle = r1((Math.atan(Math.sqrt(bSq) / a) * 180) / Math.PI);
      return {
        prompt: `A ${c} ${unit} ${obj} leans against a vertical ${support} with its base ${a} ${unit} away from the ${support} on level ground. Using Pythagoras and tangent, find the angle the ${obj} makes with the ground to the nearest tenth of a degree.`,
        promptVisual: {
          type: 'right-triangle',
          title: `${c} ${unit} ${obj} (base = ${a} ${unit})`,
          vertices: ['X', 'Base', 'Top'],
          angleLabel: 'X = ?',
          opp: 'b = ?',
          adj: `${a} ${unit}`,
          hyp: `${c} ${unit}`,
          focusHyp: true,
        },
        label: 'Angle X (°)',
        placeholder: 'e.g. 66.4',
        chips: ['.', '°'],
        grader: {
          type: 'numeric',
          expected: angle,
          tolerance: 0.15,
          correctMsg: `Spot on! b = √${bSq}, so X = tan⁻¹(√${bSq} / ${a}) ≈ ${angle}°.`,
        },
        hints: [
          `The ${c} ${unit} ${obj} is the hypotenuse (c = ${c}) and ${a} ${unit} is adjacent. First find opposite side b using ${a}² + b² = ${c}².`,
          `Keep b = √${bSq} exact, then compute X = tan⁻¹(√${bSq} ÷ ${a}).`,
        ],
        solution: 'Find the vertical height with Pythagoras (keep the square root exact), then apply inverse tangent.',
        solutionMath: `\\begin{aligned}${a}^2 + b^2 &= ${c}^2 \\implies b = \\sqrt{${bSq}} \\\\ X &= \\tan^{-1}\\!\\left(\\frac{\\sqrt{${bSq}}}{${a}}\\right) \\approx ${angle}^\\circ\\end{aligned}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch2.sc.radar-dist',
    unit: 'ch2',
    lesson: 'ch2-sine-cosine',
    section: '2.5',
    tier: 'applied',
    skill: 'ch2.sc.radar-dist',
    skillLabel: 'Radar / flight line-of-sight word problem',
    generate(rng) {
      const angle = rng.pick([24.5, 28.0, 32.5, 36.0, 41.5, 48.0]);
      const horiz = rng.int(18, 45);
      const hyp = r1(horiz / Math.cos(deg(angle)));
      return {
        prompt: `From a radar station on level ground, the angle of elevation to an approaching aircraft is ${angle}°. If the horizontal ground distance from the station to directly beneath the plane is ${horiz}.0 km, how far is the plane directly from the radar station (to the nearest tenth of a km)?`,
        promptVisual: {
          type: 'right-triangle',
          title: 'Radar Station & Aircraft',
          vertices: ['Radar', 'Ground', 'Plane'],
          angleLabel: `${angle}°`,
          opp: 'Altitude',
          adj: `${horiz}.0 km`,
          hyp: 'x = ?',
          focusHyp: true,
        },
        label: 'Direct distance x (km)',
        placeholder: 'e.g. 42.2',
        chips: ['.'],
        grader: {
          type: 'numeric',
          expected: hyp,
          tolerance: 0.15,
          correctMsg: `Spot on! cos(${angle}°) = ${horiz} / x → x = ${horiz} / cos(${angle}°) ≈ ${hyp} km.`,
        },
        hints: [
          `Horizontal distance (${horiz} km) is Adjacent and direct distance (x) is the Hypotenuse → use CAH (cosine).`,
          `Since x is in the denominator of cos(${angle}°) = ${horiz} / x, divide: x = ${horiz} ÷ cos(${angle}°).`,
        ],
        solution: 'Use cosine (Adj / Hyp) and divide because the unknown hypotenuse is in the denominator.',
        solutionMath: `\\cos ${angle}^\\circ = \\frac{${horiz}}{x} \\implies x = \\frac{${horiz}}{\\cos ${angle}^\\circ} \\approx ${hyp}\\text{ km}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch2.solve.eye-height',
    unit: 'ch2',
    lesson: 'ch2-solving',
    section: '2.6',
    tier: 'applied',
    skill: 'ch2.solve.eye-height',
    skillLabel: 'Clinometer height problem (with eye height)',
    generate(rng) {
      const dist = rng.int(16, 40);
      const angle = rng.int(26, 56);
      const eye = rng.pick([1.5, 1.6, 1.7, 1.8]);
      const upper = dist * Math.tan(deg(angle));
      const total = r1(upper + eye);
      return {
        prompt: `A surveyor whose eye level is ${eye} m above flat ground stands ${dist}.0 m from the base of a radio tower and measures an angle of elevation of ${angle}° to the top. Calculate the total height of the tower to the nearest tenth of a metre.`,
        label: 'Total height (m)',
        placeholder: 'e.g. 24.8',
        chips: ['.'],
        grader: {
          type: 'numeric',
          expected: total,
          tolerance: 0.15,
          correctMsg: `Great job remembering eye height! ${dist}·tan(${angle}°) + ${eye} ≈ ${total} m.`,
        },
        hints: [
          `First find the height ABOVE eye level using tan(${angle}°) = h / ${dist}.`,
          `Do not forget to add the surveyor's ${eye} m eye height to get the total height from the ground!`,
        ],
        solution: 'Find the triangle height above eye level with tangent, then add the observer’s eye height.',
        solutionMath: `H = ${dist}\\tan ${angle}^\\circ + ${eye} \\approx ${upper.toFixed(2)} + ${eye} \\approx ${total}\\text{ m}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch2.solve.two-tri-angle',
    unit: 'ch2',
    lesson: 'ch2-solving',
    section: '2.7',
    tier: 'challenge',
    skill: 'ch2.solve.two-tri-angle',
    skillLabel: 'Nested right-triangle angle difference',
    generate(rng) {
      // Exact Ch 2-4 Review p. 3 pattern: right triangle T-Y-X inside T-Y-Z with right angle at T
      const ty = rng.int(10, 18);
      const tx = rng.int(6, 11);
      const xz = rng.int(5, 9);
      const tz = tx + xz;
      const bigAng = (Math.atan(tz / ty) * 180) / Math.PI;
      const smallAng = (Math.atan(tx / ty) * 180) / Math.PI;
      const diff = r1(bigAng - smallAng);
      return {
        prompt: `In a vertical wall diagram, right triangles △TYX and △TYZ share horizontal leg TY = ${ty} cm (right angle at T). Point X lies on segment TZ with TX = ${tx} cm and XZ = ${xz} cm (so TZ = ${tz} cm). Find the measure of angle ∠XYZ to the nearest tenth of a degree.`,
        label: 'Angle ∠XYZ (°)',
        placeholder: 'e.g. 14.3',
        chips: ['.', '°'],
        grader: {
          type: 'numeric',
          expected: diff,
          tolerance: 0.18,
          correctMsg: `Spot on! ∠TYZ ≈ ${bigAng.toFixed(1)}° and ∠TYX ≈ ${smallAng.toFixed(1)}°, so ∠XYZ ≈ ${diff}°.`,
        },
        hints: [
          `Find the larger angle ∠TYZ using tan(∠TYZ) = TZ / TY = ${tz} / ${ty}.`,
          `Find the smaller angle ∠TYX using tan(∠TYX) = TX / TY = ${tx} / ${ty}, then subtract ∠TYZ − ∠TYX!`,
        ],
        solution: 'Compute both angles from the shared leg TY using inverse tangent, then subtract.',
        solutionMath: `\\begin{aligned}\\angle TYZ &= \\tan^{-1}\\!\\left(\\frac{${tz}}{${ty}}\\right) \\approx ${bigAng.toFixed(2)}^\\circ \\\\ \\angle TYX &= \\tan^{-1}\\!\\left(\\frac{${tx}}{${ty}}\\right) \\approx ${smallAng.toFixed(2)}^\\circ \\\\ \\angle XYZ &= ${bigAng.toFixed(2)}^\\circ - ${smallAng.toFixed(2)}^\\circ \\approx ${diff}^\\circ\\end{aligned}`,
      };
    },
  });
})(window.MM);
