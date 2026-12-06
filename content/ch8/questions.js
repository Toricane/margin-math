'use strict';

// Dynamic backwards-constructed question templates for Chapter 8 · Arithmetic Sequences & Finance (7 skills).
(function (MM) {
  const r2 = (v) => Math.round(v * 100) / 100;

  // ── 8.1 · Arithmetic Sequences ─────────────────────────────────────────────

  MM.defineQuestionTemplate({
    id: 'ch8.seq.term',
    unit: 'ch8',
    lesson: 'ch8-sequences',
    section: '8.1',
    skill: 'ch8.seq.term',
    skillLabel: 'Find the nth term tₙ',
    generate(rng) {
      const t1 = rng.int(-9, 12);
      const d = rng.pick([-6, -5, -4, -3, 3, 4, 5, 6, 7]);
      const n = rng.int(10, 24);
      const tn = t1 + (n - 1) * d;
      const list = [t1, t1 + d, t1 + 2 * d, t1 + 3 * d].join(', ');
      return {
        prompt: `Find term t_${n} of the arithmetic sequence ${list}, ...`,
        given: `t_1 = ${t1}, \\quad d = ${d}, \\quad n = ${n}`,
        label: `Value of t_${n}`,
        placeholder: 'e.g. 63',
        chips: ['−'],
        grader: { type: 'numeric', expected: tn, correctMsg: `Spot on! t_${n} = ${t1} + (${n} − 1)(${d}) = ${tn}.` },
        hints: [`Common difference d = (${t1 + d}) − (${t1}) = ${d}.`, `Compute ${t1} + ${n - 1} × (${d}).`],
        solution: 'Substitute t₁, d, and n into tₙ = t₁ + (n − 1)d.',
        solutionMath: `t_{${n}} = ${t1} + (${n} - 1)(${d}) = ${t1} + ${(n - 1) * d} = ${tn}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch8.seq.find-n',
    unit: 'ch8',
    lesson: 'ch8-sequences',
    section: '8.1',
    skill: 'ch8.seq.find-n',
    skillLabel: 'Find term position n given tₙ',
    generate(rng) {
      const t1 = rng.int(-8, 10);
      const d = rng.pick([3, 4, 5, 6, 7]);
      const n = rng.int(9, 25);
      const tn = t1 + (n - 1) * d;
      return {
        prompt: `In an arithmetic sequence with t₁ = ${t1} and d = ${d}, which term number n has the value ${tn}?`,
        given: `t_1 = ${t1}, \\quad d = ${d}, \\quad t_n = ${tn}`,
        label: 'Term position n',
        placeholder: 'e.g. 15',
        chips: [],
        grader: { type: 'numeric', expected: n, correctMsg: `Exact! (${tn} − (${t1})) / ${d} + 1 = ${n}.` },
        hints: [`Set ${tn} = ${t1} + (n − 1)(${d}).`, `Subtract ${t1} to get ${tn - t1}, divide by ${d}, then add 1.`],
        solution: 'Solve tₙ = t₁ + (n − 1)d for n.',
        solutionMath: `${tn} = ${t1} + (n - 1)(${d}) \\implies ${tn - t1} = ${d}(n - 1) \\implies n - 1 = ${n - 1} \\implies n = ${n}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch8.seq.find-d',
    unit: 'ch8',
    lesson: 'ch8-sequences',
    section: '8.1',
    skill: 'ch8.seq.find-d',
    skillLabel: 'Find d from two non-adjacent terms',
    generate(rng) {
      const t1 = rng.int(-5, 10);
      const d = rng.pick([-6, -4, -3, 3, 4, 5, 6]);
      const n1 = rng.int(2, 5);
      const gap = rng.int(3, 6);
      const n2 = n1 + gap;
      const v1 = t1 + (n1 - 1) * d;
      const v2 = t1 + (n2 - 1) * d;
      return {
        prompt: `Two terms of an arithmetic sequence are t_${n1} = ${v1} and t_${n2} = ${v2}. Find the common difference d.`,
        label: 'Common difference d',
        placeholder: 'e.g. 4',
        chips: ['−'],
        grader: { type: 'numeric', expected: d, correctMsg: `Spot on! (${v2} − (${v1})) / (${n2} − ${n1}) = ${d}.` },
        hints: [`How many hops separate t_${n1} and t_${n2}? (${n2} − ${n1} = ${gap} hops).`, `Divide (${v2} − (${v1})) by ${gap}.`],
        solution: 'Divide the difference in term values by the difference in term positions.',
        solutionMath: `d = \\frac{${v2} - (${v1})}{${n2} - ${n1}} = \\frac{${v2 - v1}}{${gap}} = ${d}`,
      };
    },
  });

  // ── 8.2 · Gross Pay ────────────────────────────────────────────────────────

  MM.defineQuestionTemplate({
    id: 'ch8.pay.overtime',
    unit: 'ch8',
    lesson: 'ch8-gross-pay',
    section: '8.2',
    skill: 'ch8.pay.overtime',
    skillLabel: 'Calculate hourly + overtime gross pay',
    generate(rng) {
      const rate = rng.pick([16, 18, 20, 22, 24, 26]);
      const otHours = rng.int(3, 10);
      const totalH = 40 + otHours;
      const reg = 40 * rate;
      const otRate = rate * 1.5;
      const otPay = otHours * otRate;
      const gross = r2(reg + otPay);
      return {
        prompt: `An employee earns $${rate}.00/h for a regular 40-hour week and time-and-a-half (1.5×) for overtime. Find their gross pay for working ${totalH} hours.`,
        label: 'Gross pay ($)',
        placeholder: 'e.g. 980',
        chips: ['$', '.'],
        grader: { type: 'numeric', expected: gross, tolerance: 0.02, correctMsg: `Spot on! Regular $${reg} + Overtime (${otHours}h × $${otRate}) = $${gross.toFixed(2)}.` },
        hints: [`Regular: 40 × $${rate} = $${reg}.`, `Overtime: ${otHours} hours at 1.5 × $${rate} = $${otRate}/h.`],
        solution: 'Add regular pay for 40 hours and 1.5× overtime pay for the extra hours.',
        solutionMath: `\\text{Gross} = 40(\\$${rate}) + ${otHours}(\\$${otRate}) = \\$${reg} + \\$${otPay} = \\$${gross.toFixed(2)}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch8.pay.commission',
    unit: 'ch8',
    lesson: 'ch8-gross-pay',
    section: '8.2',
    skill: 'ch8.pay.commission',
    skillLabel: 'Calculate salary + commission pay',
    generate(rng) {
      const base = rng.pick([350, 400, 450, 500, 550]);
      const pct = rng.pick([3, 4, 5, 6, 8]);
      const sales = rng.pick([4000, 5000, 6000, 7500, 8000, 10000]);
      const comm = r2((pct / 100) * sales);
      const gross = r2(base + comm);
      return {
        prompt: `A salesperson earns a weekly base salary of $${base} plus ${pct}% commission on total sales. What is their gross pay in a week with $${sales.toLocaleString()} in sales?`,
        label: 'Gross pay ($)',
        placeholder: 'e.g. 690',
        chips: ['$', '.'],
        grader: { type: 'numeric', expected: gross, tolerance: 0.02, correctMsg: `Exact! $${base} + ${pct}% of $${sales} ($${comm}) = $${gross.toFixed(2)}.` },
        hints: [`Convert ${pct}% to decimal (${pct / 100}) and multiply by $${sales}.`, `Add the commission ($${comm}) to the $${base} base salary.`],
        solution: 'Add base salary and commission percentage of sales.',
        solutionMath: `\\text{Gross} = \\$${base} + ${(pct / 100).toFixed(2)}(\\$${sales}) = \\$${base} + \\$${comm} = \\$${gross.toFixed(2)}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch8.pay.salary-period',
    unit: 'ch8',
    lesson: 'ch8-gross-pay',
    section: '8.2',
    skill: 'ch8.pay.salary-period',
    skillLabel: 'Convert annual salary to pay period',
    generate(rng) {
      const periods = rng.pick([
        { name: 'biweekly', count: 26 },
        { name: 'semi-monthly', count: 24 },
        { name: 'monthly', count: 12 },
      ]);
      const perPay = rng.pick([1600, 1800, 2000, 2250, 2400, 2500]);
      const annual = perPay * periods.count;
      return {
        prompt: `An employee earns an annual salary of $${annual.toLocaleString()} paid ${periods.name}. What is their gross pay per paycheque?`,
        label: 'Gross pay per paycheque ($)',
        placeholder: 'e.g. 2000',
        chips: ['$', '.'],
        grader: { type: 'numeric', expected: perPay, tolerance: 0.02, correctMsg: `Spot on! ${periods.name} = ${periods.count} paycheques/year → $${annual} / ${periods.count} = $${perPay}.` },
        hints: [`How many ${periods.name} pay periods are in one year? (${periods.count})`, `Divide $${annual} by ${periods.count}.`],
        solution: `Divide annual salary by ${periods.count} (${periods.name} pay periods per year).`,
        solutionMath: `\\frac{\\$${annual}}{${periods.count}} = \\$${perPay.toFixed(2)}`,
      };
    },
  });

  // ── 8.3 · Deductions & Net Pay ─────────────────────────────────────────────

  MM.defineQuestionTemplate({
    id: 'ch8.pay.net',
    unit: 'ch8',
    lesson: 'ch8-net-pay',
    section: '8.3',
    skill: 'ch8.pay.net',
    skillLabel: 'Calculate net pay after deductions',
    generate(rng) {
      const gross = rng.pick([800, 1000, 1200, 1400, 1500, 1600, 2000]);
      const taxPct = rng.pick([14, 15, 16, 18]);
      const cppEiPct = rng.pick([6, 7, 8]);
      const totPct = taxPct + cppEiPct;
      const ded = r2((totPct / 100) * gross);
      const net = r2(gross - ded);
      return {
        prompt: `A worker’s gross pay is $${gross}.00. Deductions are ${taxPct}% for income tax and ${cppEiPct}% for CPP and EI combined. Find the worker’s net pay.`,
        label: 'Net pay ($)',
        placeholder: 'e.g. 1170',
        chips: ['$', '.'],
        grader: { type: 'numeric', expected: net, tolerance: 0.02, correctMsg: `Spot on! Total deductions = ${totPct}% ($${ded.toFixed(2)}), leaving $${net.toFixed(2)} net pay.` },
        hints: [`Total deduction rate = ${taxPct}% + ${cppEiPct}% = ${totPct}%.`, `Compute $${gross} − ${totPct / 100} × $${gross}.`],
        solution: 'Subtract total deductions from gross pay.',
        solutionMath: `\\text{Net Pay} = \\$${gross} - ${(totPct / 100).toFixed(2)}(\\$${gross}) = \\$${gross} - \\$${ded.toFixed(2)} = \\$${net.toFixed(2)}`,
      };
    },
  });
})(window.MM);
