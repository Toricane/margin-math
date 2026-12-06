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
    tier: 'applied',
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
    tier: 'applied',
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

  // ── Applied Word Problems & Multi-Step Challenges (Ch 8) ──────────────────

  MM.defineQuestionTemplate({
    id: 'ch8.seq.periodic-word',
    unit: 'ch8',
    lesson: 'ch8-sequences',
    section: '8.1',
    tier: 'applied',
    skill: 'ch8.seq.periodic-word',
    skillLabel: 'Applied arithmetic sequence word problem',
    generate(rng) {
      if (rng.int(0, 1) === 0) {
        // Exact 8.1 Ex 3 Periodic Comet test (does year Y belong to the sequence?)
        const startYr = rng.pick([1998, 2004, 2007, 2012, 2015]);
        const period = rng.pick([7, 9, 11, 12, 14]);
        const isHit = rng.next() < 0.5;
        const k = rng.int(12, 30);
        const offset = isHit ? 0 : rng.int(1, period - 1);
        const targetYr = startYr + period * (k - 1) + offset;
        const nVal = ((targetYr - startYr) / period) + 1;
        return {
          prompt: `A periodic comet was observed in ${startYr} and returns every ${period} years (tₙ = ${startYr} + ${period}(n − 1)). Will this comet appear in the year ${targetYr}?`,
          options: [
            { id: 'yes', label: 'Yes — solving for n gives a positive whole number' },
            { id: 'no', label: 'No — solving for n does not give a whole number' },
          ],
          grader: {
            type: 'multiple-choice',
            expected: isHit ? 'yes' : 'no',
            correctMsg: isHit
              ? `Spot on! n = ${k} (exact whole number), so it appears in ${targetYr}.`
              : `Spot on! n ≈ ${nVal.toFixed(2)} is not a whole number, so ${targetYr} is not part of the sequence.`,
          },
          hints: [
            `Substitute tₙ = ${targetYr} into ${targetYr} = ${startYr} + ${period}(n − 1) and solve for n.`,
            `A year belongs to the sequence ONLY if n turns out to be a positive whole number!`,
          ],
          solution: isHit ? `Solving gives exact whole number n = ${k}.` : `Solving gives n ≈ ${nVal.toFixed(2)}, which is not a whole number.`,
          solutionMath: `${targetYr} = ${startYr} + ${period}(n - 1) \\implies n = ${isHit ? k : nVal.toFixed(2)}`,
        };
      }
      // Auditorium / stadium seating rows arithmetic sequence word problem
      const t1 = rng.pick([16, 18, 20, 22, 24]);
      const d = rng.pick([3, 4, 5, 6]);
      const row = rng.int(14, 26);
      const seats = t1 + d * (row - 1);
      return {
        prompt: `A concert hall has ${t1} seats in Row 1, and each row back has ${d} more seats than the row in front of it. How many seats are in Row ${row}?`,
        label: `Seats in Row ${row}`,
        placeholder: 'e.g. 92',
        chips: [],
        grader: {
          type: 'numeric',
          expected: seats,
          correctMsg: `Spot on! t_${row} = ${t1} + ${d}(${row} − 1) = ${t1} + ${d * (row - 1)} = ${seats} seats.`,
        },
        hints: [
          `Identify t₁ = ${t1}, common difference d = ${d}, and n = ${row}.`,
          `Plug into tₙ = t₁ + d(n − 1) (remember ${row} − 1 = ${row - 1} jumps!).`,
        ],
        solution: 'Apply tₙ = t₁ + d(n − 1) with t₁ = first row seats and d = extra seats per row.',
        solutionMath: `t_{${row}} = ${t1} + ${d}(${row} - 1) = ${t1} + ${d * (row - 1)} = ${seats}\\text{ seats}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch8.seq.two-terms',
    unit: 'ch8',
    lesson: 'ch8-sequences',
    section: '8.1',
    tier: 'challenge',
    skill: 'ch8.seq.two-terms',
    skillLabel: 'Find t₁ from two non-consecutive terms',
    generate(rng) {
      // Exact 8.1 Ex 2 pattern: given t_a and t_b, find t_1
      const t1 = rng.pick([-12, -9, -8, -5, 4, 7, 11]);
      const d = rng.pick([-5, -4, -3, 3, 4, 5, 6]);
      const a = rng.pick([3, 4, 5]);
      const b = a + rng.pick([4, 5, 6]);
      const ta = t1 + d * (a - 1);
      const tb = t1 + d * (b - 1);
      return {
        prompt: `Two terms in an arithmetic sequence are t_${a} = ${ta} and t_${b} = ${tb}. Determine the first term t₁ of the sequence.`,
        given: `t_{${a}} = ${ta}, \\qquad t_{${b}} = ${tb}`,
        label: 'First term t₁',
        placeholder: 'e.g. -8',
        chips: ['−'],
        grader: {
          type: 'numeric',
          expected: t1,
          correctMsg: `Spot on! d = (${tb} − (${ta})) / (${b} − ${a}) = ${d}, so t₁ = ${ta} − ${a - 1}(${d}) = ${t1}.`,
        },
        hints: [
          `First find d: there are ${b} − ${a} = ${b - a} jumps from t_${a} to t_${b}, so d = (${tb} − (${ta})) / ${b - a} = ${d}.`,
          `Now substitute d = ${d} into ${ta} = t₁ + ${a - 1}(${d}) and solve for t₁!`,
        ],
        solution: 'Find d by dividing the term difference by the step difference, then back-substitute into t_a = t₁ + (a − 1)d.',
        solutionMath: `\\begin{aligned}d &= \\frac{${tb} - (${ta})}{${b} - ${a}} = ${d} \\\\ ${ta} &= t_1 + ${a - 1}(${d}) \\implies t_1 = ${t1}\\end{aligned}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch8.pay.multiweek-word',
    unit: 'ch8',
    lesson: 'ch8-gross-pay',
    section: '8.2',
    tier: 'applied',
    skill: 'ch8.pay.multiweek-word',
    skillLabel: 'Multi-week wages, overtime & piecework word problem',
    generate(rng) {
      if (rng.int(0, 1) === 0) {
        // Exact 8.2 Ex 2 Tom's 2-week overtime + tips word problem
        const rate = rng.pick([16, 18, 20, 22]);
        const otRate = rate * 1.5;
        const wk1 = rng.pick([36, 38, 40]);
        const otHrs = rng.pick([3, 4, 5, 6]);
        const wk2 = 40 + otHrs;
        const tips = rng.pick([85, 110, 140, 165]);
        const total = r2(wk1 * rate + 40 * rate + otHrs * otRate + tips);
        return {
          prompt: `A restaurant server earns $${rate}/h regular pay (1.5× overtime over 40 h/week). Over two weeks, they work ${wk1} h in Week 1, ${wk2} h in Week 2, and earn $${tips} in total tips. Calculate their total 2-week gross pay.`,
          label: 'Total 2-week gross pay ($)',
          placeholder: 'e.g. 1625',
          chips: ['$', '.'],
          grader: {
            type: 'numeric',
            expected: total,
            tolerance: 0.02,
            correctMsg: `Spot on! Week 1 ($${wk1 * rate}) + Week 2 ($${40 * rate} reg + $${r2(otHrs * otRate)} OT) + $${tips} tips = $${total.toFixed(2)}.`,
          },
          hints: [
            `Overtime rate = 1.5 × $${rate} = $${otRate.toFixed(2)}/h, applied ONLY to the ${otHrs} hours over 40 in Week 2.`,
            `Add Week 1 (${wk1}×$${rate}) + Week 2 (40×$${rate} + ${otHrs}×$${otRate.toFixed(2)}) + $${tips} tips!`,
          ],
          solution: 'Split Week 2 into 40 regular hours and overtime hours, then add Week 1 wages and tips.',
          solutionMath: `\\begin{aligned}\\text{Wk 1: } &${wk1}(\\$${rate}) = \\$${wk1 * rate} \\\\ \\text{Wk 2: } &40(\\$${rate}) + ${otHrs}(\\$${otRate.toFixed(2)}) = \\$${r2(40 * rate + otHrs * otRate)} \\\\ \\text{Gross} &= \\$${wk1 * rate} + \\$${r2(40 * rate + otHrs * otRate)} + \\$${tips} = \\$${total.toFixed(2)}\\end{aligned}`,
        };
      }
      // Exact 8.2 Ex 4 Aaron tree-planting piecework word problem
      const perTree = rng.pick([0.16, 0.17, 0.18, 0.20, 0.22]);
      const treesWk = rng.pick([2500, 3000, 3500, 4000]);
      const weeks = rng.pick([4, 5, 6]);
      const wkPay = r2(perTree * treesWk);
      const total = r2(wkPay * weeks);
      return {
        prompt: `A reforestation worker is paid piecework at $${perTree.toFixed(2)} per tree planted. If they plant ${treesWk.toLocaleString()} trees each week for ${weeks} weeks, what is their total gross pay?`,
        label: 'Total gross pay ($)',
        placeholder: 'e.g. 3570',
        chips: ['$', '.'],
        grader: {
          type: 'numeric',
          expected: total,
          tolerance: 0.02,
          correctMsg: `Spot on! $${perTree.toFixed(2)} × ${treesWk} = $${wkPay.toFixed(2)}/week × ${weeks} weeks = $${total.toFixed(2)}.`,
        },
        hints: [
          `First find weekly pay: ${treesWk} trees × $${perTree.toFixed(2)} = $${wkPay.toFixed(2)}/week.`,
          `Multiply weekly pay by ${weeks} weeks.`,
        ],
        solution: 'Multiply rate per tree × trees per week × number of weeks.',
        solutionMath: `\\text{Gross} = ${weeks} \\times (${treesWk} \\times \\$${perTree.toFixed(2)}) = ${weeks}(\\$${wkPay.toFixed(2)}) = \\$${total.toFixed(2)}`,
      };
    },
  });

  MM.defineQuestionTemplate({
    id: 'ch8.pay.ytd-stub',
    unit: 'ch8',
    lesson: 'ch8-net-pay',
    section: '8.3',
    tier: 'challenge',
    skill: 'ch8.pay.ytd-stub',
    skillLabel: 'YTD earnings statement detective (periods → YTD net)',
    generate(rng) {
      // Exact 8.3 Earnings Statement A-E detective pattern!
      const periods = rng.pick([4, 5, 6, 7, 8]);
      const currReg = rng.pick([1600, 1800, 2000, 2200]);
      const currOt = rng.pick([250, 300, 375, 400]);
      const currGross = currReg + currOt;
      const currDed = rng.pick([480, 525, 610, 655]);
      const currNet = currGross - currDed;
      const ytdOt = currOt * periods;
      const ytdNet = currNet * periods;
      return {
        prompt: `An employee works identical hours every pay period. Their pay stub shows Current Regular Pay = $${currReg}, Current Overtime = $${currOt}, YTD Overtime = $${ytdOt}, and Current Total Deductions = $${currDed}. First determine how many pay periods have passed, then calculate their YTD Net Pay.`,
        label: 'YTD Net Pay ($)',
        placeholder: 'e.g. 10320',
        chips: ['$', '.'],
        grader: {
          type: 'numeric',
          expected: ytdNet,
          tolerance: 0.05,
          correctMsg: `Spot on! $${ytdOt} ÷ $${currOt} = ${periods} periods; Current Net = $${currNet}; YTD Net = ${periods} × $${currNet} = $${ytdNet}.`,
        },
        hints: [
          `Count pay periods from Overtime: YTD OT ÷ Current OT = $${ytdOt} ÷ $${currOt} = ${periods} periods.`,
          `Find Current Net Pay = ($${currReg} + $${currOt}) − $${currDed} = $${currNet}, then multiply by ${periods} periods!`,
        ],
        solution: 'Divide YTD overtime by current overtime to find the number of pay periods, then multiply Current Net Pay by that count.',
        solutionMath: `\\begin{aligned}\\text{Periods} &= \\frac{\\$${ytdOt}}{\\$${currOt}} = ${periods} \\\\ \\text{Current Net} &= (\\$${currReg} + \\$${currOt}) - \\$${currDed} = \\$${currNet} \\\\ \\text{YTD Net} &= ${periods} \\times \\$${currNet} = \\$${ytdNet}\\end{aligned}`,
      };
    },
  });
})(window.MM);
