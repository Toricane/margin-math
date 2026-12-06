'use strict';

// Chapter 8 · Lecture 3 · Section 8.3 · Deductions, Pay Stubs & Net Pay
MM.defineLesson({
  id: 'ch8-net-pay',
  unit: 'ch8',
  lectureNum: 3,
  section: '8.3',
  chapterLabel: 'Chapter 8 · Section 8.3',
  title: 'Deductions & Net Pay',
  shortTitle: 'Deductions & Net Pay',
  tagline: 'Decode real earnings statements, understand Income Tax, CPP, and EI, use YTD ratios to count pay periods, and compute Net Pay.',
  blocks: [
    {
      type: 'beat',
      heading: 'What comes off your paycheque? (Gross Pay vs. Net Pay)',
      roadmapLabel: '8.3 Intro · Income Tax, CPP, EI & Net Pay formula',
      spoken: 'By law, every employer must give you a written earnings statement — a pay stub — showing both your Gross Pay and what gets deducted before money lands in your bank account. Three mandatory deductions appear on Canadian pay stubs: Income Tax goes to the provincial and federal governments based on how much you earn; Canada Pension Plan — CPP — is a social insurance plan that provides retirement income; and Employment Insurance — EI — supports workers who are unemployed or taking protected leave for sickness or family care. Some jobs also deduct health care or union dues. Your take-home Net Pay is simply Gross Pay minus Total Deductions!',
      breaths: [
        ['provides retirement income;', 1250],
        ['Gross Pay minus Total Deductions!', 1200],
      ],
      notes: [
        {
          phrase: 'Gross Pay minus Total Deductions',
          label: 'The Net Pay Formula & Common Deductions',
          math: '\\begin{aligned}\\text{Net Pay} &= \\text{Gross Pay} - \\text{Total Deductions} \\\\ \\text{Deductions} &= \\text{Income Tax} + \\text{CPP} + \\text{EI} + \\text{Benefits}\\end{aligned}',
          highlight: true,
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Example: completing a real Earnings Statement (Boxes A–E)',
      roadmapLabel: '8.3 Ex · Finding pay periods from YTD & solving A–E',
      spoken: 'Now let us decode the exact earnings statement from our notes! This employee works the exact same hours every pay period: eighty regular hours at twenty five dollars equals two thousand dollars, plus ten overtime hours at thirty seven fifty equals three hundred seventy five dollars, giving Current Gross Pay of two thousand three hundred seventy five dollars. Total current deductions — income tax, CPP, EI, and health care — add up to six hundred fifty five dollars ninety two cents. Here is the key detective clue to unlock the entire Year-To-Date column: look at the Overtime row! Current overtime is three hundred seventy five dollars, and Year-To-Date overtime is two thousand two hundred fifty dollars. Divide two thousand two hundred fifty by three hundred seventy five to discover exactly SIX pay periods have passed so far! Now every missing box falls cleanly: Box A, YTD regular pay, is two thousand times six equals twelve thousand dollars; Box B, YTD gross pay, is two thousand three seventy five times six equals fourteen thousand two hundred fifty; Box C, YTD deductions, is six fifty five ninety two times six equals three thousand nine hundred thirty five fifty two; Box D, Current Net Pay, is two thousand three seventy five minus six fifty five ninety two equals one thousand seven hundred nineteen dollars eight cents; and Box E, YTD Net Pay, is one thousand seven nineteen zero eight times six equals ten thousand three hundred fourteen dollars forty eight cents!',
      breaths: [
        ['SIX pay periods have passed so far!', 1450],
        ['fourteen thousand two hundred fifty;', 1250],
        ['one thousand seven hundred nineteen dollars eight cents;', 1300],
      ],
      visuals: [
        {
          id: 'pay-stub',
          type: 'pay-breakdown',
          layout: 'pair',
          title: '8.3 Ex · Current Pay Period Breakdown ($2,375 Gross)',
          gross: 2375,
          segments: [
            { label: 'Net Take-Home Pay (Box D)', amount: 1719.08, color: '#147a56' },
            { label: 'Income Tax', amount: 476.43, color: '#d1435b' },
            { label: 'CPP ($117.56) + EI ($39.43) + Health ($22.50)', amount: 179.49, color: '#b45309' },
          ],
          badge: 'Current Net Pay (D): $1,719.08',
          cues: [
            ['Current Gross Pay of two thousand three hundred seventy five', 1],
            ['SIX pay periods have passed', 2],
            ['Current Net Pay', 3],
            ['ten thousand three hundred fourteen dollars forty eight cents', 4],
          ],
        },
      ],
      notes: [
        {
          attachTo: 'pay-stub',
          phrase: 'SIX pay periods have passed so far',
          label: 'Step 1 · Count Pay Periods from YTD Overtime',
          math: '\\begin{aligned}\\text{Pay Periods} &= \\frac{\\text{YTD OT}}{\\text{Current OT}} \\\\ &= \\frac{\\$2250}{\\$375} = 6\\text{ periods}\\end{aligned}',
        },
        {
          attachTo: 'pay-stub',
          phrase: 'ten thousand three hundred fourteen dollars forty eight cents',
          label: 'Step 2 · Fill Missing Boxes A through E',
          math: '\\begin{aligned}\\text{A (YTD Reg)} &= \\$2000 \\times 6 = \\$12\\,000.00 \\\\ \\text{B (YTD Gross)} &= \\$2375 \\times 6 = \\$14\\,250.00 \\\\ \\text{C (YTD Ded)} &= \\$655.92 \\times 6 = \\$3935.52 \\\\ \\text{D (Curr Net)} &= \\$2375 - \\$655.92 = \\$1719.08 \\\\ \\text{E (YTD Net)} &= \\$1719.08 \\times 6 = \\$10\\,314.48\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'fourteen dollars forty eight cents!',
          afterClip: true,
          youTry: {
            label: '8.3 You Try · Double-Check the Pay Stub Two Ways',
            prompt: '(a) Check Box E (YTD Net Pay) using YTD Gross (B = $14,250) minus YTD Deductions (C = $3,935.52) — does it match $10,314.48? (b) On the same stub, Current EI is $39.43 and YTD EI is $236.58 — verify the number of pay periods!',
            tip: 'Both ways of computing YTD Net Pay MUST agree to the exact penny!',
            answer: 'Yes! $14,250.00 − $3,935.52 = $10,314.48 ✓, and $236.58 ÷ $39.43 = 6 pay periods ✓.',
            answerMath: '\\begin{aligned}\\text{(a) } &\\$14\\,250.00 - \\$3935.52 = \\$10\\,314.48\\;\\checkmark \\\\ \\text{(b) } &\\frac{\\$236.58}{\\$39.43} = 6\\text{ pay periods}\\;\\checkmark\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'practice',
      heading: 'Try one yourself · Calculate Net Pay from a pay stub',
      roadmapLabel: 'Practice · Gross Pay minus Total Deductions',
      prompt: 'An employee’s bi-weekly gross pay is $2,400. Deductions are: Income Tax $410, CPP $125, and EI $38. Calculate their Net Pay.',
      practice: {
        skill: 'ch8.fin.net',
        given: '\\text{Gross} = \\$2400, \\quad \\text{Tax} = \\$410, \\quad \\text{CPP} = \\$125, \\quad \\text{EI} = \\$38',
        label: 'Net Pay ($)',
        placeholder: 'e.g. 1827',
        chips: ['$', '.'],
        grader: {
          type: 'numeric',
          expected: 1827,
          tol: 0.01,
          correctMsg: 'Spot on! Total deductions = $410 + $125 + $38 = $573 → Net Pay = $2400 − $573 = $1827.',
        },
        hints: [
          'First add all three deductions together: $410 + $125 + $38 = $573.',
          'Now subtract Total Deductions from Gross Pay: $2400 − $573.',
        ],
        solution: 'Sum all deductions, then subtract from gross pay.',
        solutionMath: '\\text{Net Pay} = \\$2400 - (\\$410 + \\$125 + \\$38) = \\$2400 - \\$573 = \\$1827',
      },
    },
  ],
});
