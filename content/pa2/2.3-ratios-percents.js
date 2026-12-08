'use strict';

// Pre-Algebra Foundations · Unit 2 · Lecture 3 — Unit Rates, Ratios & Percentages
MM.defineLesson({
  id: 'pa2-ratios-percents',
  courseId: 'prealg',
  unit: 'pa2',
  chapter: 2,
  lectureNum: 3,
  section: '2.3',
  chapterLabel: 'Unit 2 · Fractions, Ratios & Percents',
  title: 'Unit Rates, Ratios & Percentages',
  shortTitle: 'Unit Rates & Percentages',
  tagline: 'Find "per 1" unit rates to compare deals, convert percents to decimals effortlessly, and calculate discounts and overtime pay.',
  unlocksPrereqs: ['prereq.percent-ratios'],
  blocks: [
    {
      type: 'beat',
      heading: 'Unit rates: finding the "for just ONE" number',
      roadmapLabel: 'Unit rates & scaling up',
      spoken: 'A unit rate tells you how much for ONE single item, ONE hour, or ONE kilometre — and it is super handy in real life! Example one: a store sells six granola bars for nine dollars. How much is ONE bar? Just divide the cost by the number of bars: nine dollars divided by six bars equals one dollar and fifty cents per bar! Once you have the unit rate, scaling up is instant: how much would ten bars cost? Multiply one dollar fifty by ten to get fifteen dollars! Example two: a train travels two hundred forty kilometres in three hours. Divide two hundred forty by three to get eighty kilometres per hour, so in five hours it covers four hundred kilometres!',
      breaths: [['fifteen dollars!', 1100]],
      notes: [
        {
          phrase: 'six granola bars for nine dollars',
          kind: 'working',
          label: 'Example 1 · Cost per 1 bar',
          steps: [
            { phrase: 'nine dollars divided by six bars', math: '\\frac{\\$9}{6\\text{ bars}} = \\$1.50\\text{ per bar}', tag: 'divide to get "per 1"' },
            { phrase: 'how much would ten bars cost', math: '10 \\times \\$1.50 = \\$15', indent: true, highlight: true, tag: 'scale up × 10' },
          ],
        },
        {
          phrase: 'two hundred forty kilometres in three hours',
          kind: 'working',
          label: 'Example 2 · Speed (km per 1 hour)',
          steps: [
            { phrase: 'Divide two hundred forty by three', math: '\\frac{240\\text{ km}}{3\\text{ h}} = 80\\text{ km/h}', tag: 'unit speed' },
            { phrase: 'in five hours it covers four hundred', math: '80 \\times 5 = 400\\text{ km}', indent: true, highlight: true, tag: '5 hours of travel' },
          ],
        },
        {
          phrase: 'four hundred kilometres',
          afterClip: true,
          youTry: {
            label: 'You Try · Unit rate & scaling',
            prompt: 'A pack of 4 notebooks costs $10. What is the unit price per notebook, and how much do 7 notebooks cost?',
            tip: 'Divide $10 by 4 first to find the price of 1 notebook, then multiply by 7.',
            answer: '$10 ÷ 4 = $2.50 per notebook; 7 notebooks cost 7 × $2.50 = $17.50.',
            answerMath: '\\frac{\\$10}{4} = \\$2.50\\text{/notebook},\\qquad 7 \\times \\$2.50 = \\$17.50',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Percents mean "out of 100" — converting to decimals',
      roadmapLabel: 'Percent ↔ decimal conversion',
      spoken: 'The word percent literally means per-cent — out of one hundred, just like one hundred cents in a dollar! So twenty-five percent means twenty-five divided by one hundred, which is zero point two five. Look at the shortcut: to turn ANY percent into a decimal, divide by one hundred by moving the decimal point TWO places to the left! Watch Example three carefully: eight percent is NOT zero point eight — moving two places left adds a placeholder zero, giving zero point zero eight! And four point five percent moves two places left to become zero point zero four five! Going backward from decimal to percent? Multiply by one hundred — move two places RIGHT!',
      breaths: [['zero point two five.', 1050]],
      notes: [
        {
          phrase: 'moving the decimal point TWO places to the left',
          kind: 'working',
          label: 'Example 3 · Percent → Decimal (÷ 100)',
          steps: [
            { phrase: 'twenty-five percent means', math: '25\\% = \\frac{25}{100} = 0.25', tag: '2 places left' },
            { phrase: 'eight percent is NOT zero point eight', math: '8\\% = \\frac{8}{100} = 0.08', highlight: true, tag: 'watch the 0 placeholder!' },
            { phrase: 'four point five percent', math: '4.5\\% = 0.045', tag: '2 places left' },
          ],
        },
        {
          phrase: 'move two places RIGHT',
          afterClip: true,
          youTry: {
            label: 'You Try · Convert percents & decimals',
            prompt: 'Convert:  (a) 6% to a decimal    (b) 12.5% to a decimal    (c) 0.35 to a percent',
            tip: 'Percent → decimal: ÷ 100 (2 places left). Decimal → percent: × 100 (2 places right).',
            answer: '(a) 0.06,  (b) 0.125,  and  (c) 35%.',
            answerMath: '\\text{(a) }0.06,\\qquad \\text{(b) }0.125,\\qquad \\text{(c) }35\\%',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Finding percents of a number, discounts & multipliers',
      roadmapLabel: 'Percents of numbers & multipliers',
      spoken: 'Once a percent is a decimal, finding a percent OF any number is just multiplication — the word OF means multiply! Example four: a skateboard costs eighty dollars and is twenty percent off. First convert twenty percent to zero point two zero, and multiply: zero point two zero times eighty equals sixteen dollars off! Subtract sixteen from eighty, and the sale price is sixty-four dollars! Example five: what if a video game costs fifty dollars plus five percent tax? Five percent is zero point zero five, so tax is zero point zero five times fifty, which is two dollars and fifty cents — making the total fifty-two dollars and fifty cents!',
      breaths: [['sixty-four dollars!', 1100]],
      notes: [
        {
          phrase: 'skateboard costs eighty dollars',
          kind: 'working',
          label: 'Example 4 · 20% off an $80 skateboard',
          steps: [
            { phrase: 'zero point two zero times eighty', math: '\\text{Discount} = 0.20 \\times \\$80 = \\$16', tag: '20% = 0.20' },
            { phrase: 'sale price is sixty-four dollars', math: '\\text{Sale price} = \\$80 - \\$16 = \\$64', indent: true, highlight: true, tag: 'subtract discount' },
          ],
        },
        {
          phrase: 'video game costs fifty dollars',
          kind: 'working',
          label: 'Example 5 · Adding 5% tax to $50',
          steps: [
            { phrase: 'zero point zero five times fifty', math: '\\text{Tax} = 0.05 \\times \\$50 = \\$2.50', tag: '5% = 0.05' },
            { phrase: 'fifty-two dollars and fifty cents', math: '\\text{Total} = \\$50 + \\$2.50 = \\$52.50', indent: true, highlight: true, tag: 'add tax' },
          ],
        },
        {
          phrase: 'fifty-two dollars and fifty cents',
          afterClip: true,
          youTry: {
            label: 'You Try · Discount check',
            prompt: 'A $60 hoodie is on sale for 25% off. How much is the discount, and what is the sale price?',
            tip: '25% = 0.25 (or one quarter!). Find 0.25 × $60, then subtract from $60.',
            answer: 'Discount is $15 (0.25 × 60), so the sale price is $60 − $15 = $45.',
            answerMath: '0.25 \\times \\$60 = \\$15 \\implies \\$60 - \\$15 = \\$45',
          },
        },
      ],
    },
    {
      type: 'practice',
      heading: 'Quick Check · Percent Discount',
      roadmapLabel: 'Practice · 15% off $40',
      prompt: 'A $40 backpack is 15% off. What is the sale price in dollars?',
      practice: {
        skill: 'pa2.percent',
        given: '\\$40 \\text{ with } 15\\% \\text{ off}',
        label: 'Sale price ($)',
        placeholder: 'e.g. 34',
        grader: {
          type: 'numeric',
          expected: 34,
          tolerance: 0.02,
          correctMsg: 'Nice! 15% of $40 is 0.15 × 40 = $6, so $40 − $6 = $34.',
        },
        hints: [
          'Convert 15% to 0.15 and multiply by 40: 0.15 × 40 = $6 discount.',
          'Subtract the $6 discount from $40.',
        ],
        solution: 'Find 15% of $40 ($6) and subtract it from the original price.',
        solutionMath: '0.15 \\times \\$40 = \\$6 \\implies \\$40 - \\$6 = \\$34',
      },
    },
  ],
});
