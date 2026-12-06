'use strict';

// Chapter 8 · Lecture 2 · Section 8.2 · Wages, Overtime, Commission & Piecework (Gross Pay)
MM.defineLesson({
  id: 'ch8-gross-pay',
  unit: 'ch8',
  lectureNum: 2,
  section: '8.2',
  chapterLabel: 'Chapter 8 · Section 8.2',
  title: 'Wages, Overtime, Commission & Piecework',
  shortTitle: 'Gross Pay & Overtime',
  tagline: 'Compute gross pay across hourly wages plus tips, time-and-a-half overtime, salary plus commission, and piecework contracts.',
  blocks: [
    {
      type: 'beat',
      heading: 'Example 1: hourly wages + tips (Tom’s 4-week gross pay)',
      roadmapLabel: '8.2 Ex 1 · Hourly wage + weekly tips = Gross Pay',
      spoken: 'Gross pay is your TOTAL earnings from every source — hourly wages, overtime, tips, salary, commission, or piecework — BEFORE any deductions are taken off. Look at Example one: Tom works at a restaurant earning fifteen dollars per hour. Over the last four weeks, he worked five days per week for eight hours per day, and earned tips of one hundred, one hundred twenty, ninety, and one hundred sixty dollars. Build his wages step by step so nothing gets missed: each day is fifteen times eight equals one hundred twenty dollars; each five-day week is five times one hundred twenty equals six hundred dollars; four weeks is four times six hundred equals two thousand four hundred dollars in base wages! Add his four weeks of tips — four hundred seventy dollars — to get Tom’s total gross pay of two thousand eight hundred seventy dollars!',
      breaths: [
        ['two thousand four hundred dollars in base wages!', 1350],
      ],
      visuals: [
        {
          id: 'pay-tom1',
          type: 'pay-breakdown',
          layout: 'pair',
          title: '8.2 Ex 1 · Tom’s 4-Week Gross Pay',
          gross: 2870,
          segments: [
            { label: 'Hourly Wages (160 h × $15)', amount: 2400, color: '#2356d4' },
            { label: 'Tips ($100+$120+$90+$160)', amount: 470, color: '#147a56' },
          ],
          badge: 'Gross Pay: $2,870.00',
          cues: [
            ['two thousand four hundred dollars', 2],
            ['four hundred seventy dollars', 3],
            ['two thousand eight hundred seventy dollars', 4],
          ],
        },
      ],
      notes: [
        {
          attachTo: 'pay-tom1',
          phrase: 'two thousand eight hundred seventy dollars',
          label: '8.2 Ex 1 · Hourly Wages + Tips',
          math: '\\begin{aligned}\\text{Wages} &= (\\$15 \\times 8\\text{ h}) \\times 5\\text{ d} \\times 4\\text{ wk} = \\$2400 \\\\ \\text{Tips} &= 100 + 120 + 90 + 160 = \\$470 \\\\ \\text{Gross Pay} &= \\$2400 + \\$470 = \\$2870\\end{aligned}',
          highlight: true,
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Example 2: overtime at time-and-a-half (1.5× over 40 hours)',
      roadmapLabel: '8.2 Ex 2 · Splitting regular vs. overtime hours each week',
      spoken: 'Now watch how overtime works! When an employee works more than forty hours in a week, ONLY the extra hours ABOVE forty earn the overtime rate — NEVER multiply the entire week by time-and-a-half! In Example two, Tom earns fifteen dollars per hour regular pay, so his time-and-a-half overtime rate is one point five times fifteen, which equals twenty two dollars fifty cents per hour. Look at his four weeks: Week one is thirty eight hours — no overtime, just thirty eight times fifteen equals five hundred seventy dollars. Week two is forty five hours — split it into forty regular hours at fifteen dollars equals six hundred, PLUS five overtime hours at twenty two fifty equals one hundred twelve fifty, totalling seven hundred twelve fifty! Week three is forty two hours — forty regular hours equals six hundred, PLUS two overtime hours equals forty five, totalling six hundred forty five dollars. Week four is thirty five hours — five hundred twenty five dollars. Add all four weeks to get two thousand four hundred fifty two dollars fifty cents!',
      breaths: [
        ['twenty two dollars fifty cents per hour.', 1350],
        ['totalling seven hundred twelve fifty!', 1300],
      ],
      visuals: [
        {
          id: 'pay-tom2',
          type: 'pay-breakdown',
          layout: 'pair',
          title: '8.2 Ex 2 · Tom’s 4-Week Overtime Month',
          gross: 2452.5,
          segments: [
            { label: 'Regular Hours (153 h × $15)', amount: 2295, color: '#2356d4' },
            { label: 'Overtime (7 h × $22.50)', amount: 157.5, color: '#d1435b' },
          ],
          badge: 'Gross Pay: $2,452.50',
          cues: [
            ['twenty two dollars fifty cents', 1],
            ['seven hundred twelve fifty', 2],
            ['six hundred forty five dollars', 3],
            ['four hundred fifty two dollars fifty cents', 4],
          ],
        },
      ],
      notes: [
        {
          attachTo: 'pay-tom2',
          phrase: 'twenty two dollars fifty cents',
          label: 'Overtime Rate (1.5×)',
          math: '\\text{OT Rate} = 1.5 \\times \\$15.00 = \\$22.50/\\text{h}',
        },
        {
          attachTo: 'pay-tom2',
          phrase: 'four hundred fifty two dollars fifty cents',
          label: '8.2 Ex 2 · Week-by-Week Split (Max 40 Regular)',
          math: '\\begin{aligned}\\text{Wk 1 (38 h): } &\\$570.00 \\\\ \\text{Wk 2 (40 + 5 h): } &\\$600 + \\$112.50 = \\$712.50 \\\\ \\text{Wk 3 (40 + 2 h): } &\\$600 + \\$45.00 = \\$645.00 \\\\ \\text{Wk 4 (35 h): } &\\$525.00 \\implies \\text{Total} = \\$2452.50\\end{aligned}',
          highlight: true,
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Examples 3 & 4: commission (Jessica) & piecework (Aaron)',
      roadmapLabel: '8.2 Ex 3 & 4 · Salary + % sales and pay-per-unit work',
      spoken: 'Not everyone is paid by the hour! Commission pays a percentage of your sales — often on top of a fixed base salary. In Example three, Jessica earns a base salary of six hundred twenty five dollars per week plus five percent commission on all sales. In a week with four thousand dollars in sales, convert five percent to zero point zero five: zero point zero five times four thousand equals two hundred dollars commission, plus her six hundred twenty five base salary gives eight hundred twenty five dollars gross income! Piecework pays a fixed rate for each unit of work completed. In Example four, Aaron plants trees at seventeen cents per tree, planting three thousand five hundred trees per week for six weeks. One week pays three thousand five hundred times zero point one seven equals five hundred ninety five dollars; multiply by six weeks to get three thousand five hundred seventy dollars gross pay!',
      breaths: [
        ['eight hundred twenty five dollars gross income!', 1400],
      ],
      notes: [
        {
          phrase: 'eight hundred twenty five dollars gross income',
          label: 'Commission · Jessica (Base Salary + 5% of Sales)',
          math: '\\begin{aligned}\\text{Gross} &= \\$625 + 0.05(\\$4000) \\\\ &= \\$625 + \\$200 = \\$825\\end{aligned}',
        },
        {
          phrase: 'three thousand five hundred seventy dollars gross pay',
          label: 'Piecework · Aaron ($0.17/tree × 3500/wk × 6 wk)',
          math: '\\text{Gross} = 6 \\times (3500 \\times \\$0.17) = 6(\\$595) = \\$3570',
          highlight: true,
        },
        {
          phrase: 'five hundred seventy dollars gross pay!',
          afterClip: true,
          youTry: {
            label: '8.2 You Try · Commission & Piecework Practice',
            prompt: '(a) A salesperson earns $500 base salary plus 4% commission on $6,500 in weekly sales. Find their gross pay. (b) A landscaper earns $22 per lawn and mows 18 lawns in a week. Find their gross pay.',
            tip: 'Convert 4% to 0.04 before multiplying by $6,500, then add the $500 base salary.',
            answer: '(a) $500 + $260 = $760; (b) 18 × $22 = $396.',
            answerMath: '\\begin{aligned}\\text{(a) } &\\$500 + 0.04(\\$6500) = \\$500 + \\$260 = \\$760 \\\\ \\text{(b) } &18 \\times \\$22 = \\$396\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'practice',
      heading: 'Try one yourself · Calculate overtime gross pay',
      roadmapLabel: 'Practice · 46 hours at $20/h (1.5× OT over 40 h)',
      prompt: 'An employee earns $20.00/h for up to 40 hours and time-and-a-half (1.5×) for any hours over 40. Calculate their gross pay for a 46-hour week.',
      practice: {
        skill: 'ch8.fin.gross',
        given: '40\\text{ h at }\\$20/\\text{h} \\;+\\; 6\\text{ h OT at } 1.5 \\times \\$20/\\text{h}',
        label: 'Gross pay ($)',
        placeholder: 'e.g. 980',
        chips: ['$', '.'],
        grader: {
          type: 'numeric',
          expected: 980,
          tol: 0.01,
          correctMsg: 'Spot on! 40 × $20 = $800 regular, plus 6 × $30 = $180 overtime → $980.',
        },
        hints: [
          'First find the overtime rate: 1.5 × $20 = $30/h (applies ONLY to the 6 hours over 40).',
          'Regular = 40 × $20 = $800; Overtime = 6 × $30 = $180; add them together!',
        ],
        solution: 'Split 46 hours into 40 regular hours at $20/h and 6 overtime hours at $30/h.',
        solutionMath: '\\text{Gross} = 40(\\$20) + 6(\\$30) = \\$800 + \\$180 = \\$980',
      },
    },
  ],
});
