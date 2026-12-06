'use strict';

// Chapter 5 · Lecture 3 · Sections 5.6–5.7 · Linear Relations, Rate of Change & Intercepts
MM.defineLesson({
  id: 'ch5-linear-relations',
  unit: 'ch5',
  lectureNum: 3,
  section: '5.6–5.7',
  chapterLabel: 'Chapter 5 · Sections 5.6–5.7',
  title: 'Linear Relations & Rate of Change',
  shortTitle: 'Linear Relations',
  tagline: 'Test tables and situations for constant rate of change, interpret vertical and horizontal intercepts, and build equations from graphs.',
  blocks: [
    {
      type: 'beat',
      heading: 'Section 5.6 · Examples 1–3: testing whether a relation is linear',
      roadmapLabel: '5.6 Ex 1–3 · Constant first differences test',
      spoken: 'How do you prove whether a relation is linear from a table, an equation, or a word description? Check for a CONSTANT change! Whenever equal steps in the independent variable ALWAYS produce the EXACT SAME change in the dependent variable, the graph is a straight line — it is linear! In Example one, every plus five degrees Celsius always adds exactly plus nine degrees Fahrenheit — constant change, so LINEAR! By contrast, electrical power increases by seventy five, then two twenty five, then three seventy five watts for each plus five amps — inconsistent jumps, so NOT linear! In Example three, an electrician charging a seventy five dollar flat fee plus fifty dollars per hour jumps by plus fifty every single hour — LINEAR: C equals seventy five plus fifty h! Meanwhile, a twenty four thousand dollar car losing fifteen percent of its value each year drops by three thousand six hundred, then three thousand sixty, then two thousand six hundred one — shrinking drops, so NOT linear! And in an equation, x and y must have degree one: y equals two x squared plus five is curved, NOT linear.',
      breaths: [
        ['constant change, so LINEAR!', 1300],
        ['inconsistent jumps, so NOT linear!', 1350],
        ['shrinking drops, so NOT linear!', 1300],
      ],
      notes: [
        {
          phrase: 'inconsistent jumps, so NOT linear',
          label: '5.6 Ex 1 · Table First-Differences Test',
          math: '\\begin{aligned}\\text{C vs. F: } &\\Delta C = +5 \\implies \\Delta F = +9\\text{ always (Linear }\\checkmark\\text{)} \\\\ \\text{Current vs. Power: } &\\Delta P = +75, +225, +375\\text{ (Not linear }\\times\\text{)}\\end{aligned}',
        },
        {
          phrase: 'curved, NOT linear',
          label: '5.6 Ex 2 & 3 · Word Problems & Equations',
          math: '\\begin{aligned}\\text{Electrician: } &C = 75 + 50h \\;(\\text{constant } +\\$50/\\text{h} \\implies \\text{Linear }\\checkmark) \\\\ \\text{Car } (-15\\%/\\text{yr}):\\; &-3600, -3060, -2601 \\;(\\text{Not linear }\\times) \\\\ y = 2x^2 + 5 &: \\;\\text{exponent 2 on } x \\;(\\text{Not linear }\\times)\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'curved, NOT linear.',
          afterClip: true,
          youTry: {
            label: '5.6 CYU #3 · Which relation is linear? Justify using a table of differences',
            prompt: '(a) A dogsled moves at an average speed of 10 km/h along a frozen river (distance vs. time). (b) The area A of a square is related to its side length s (A = s²).',
            tip: 'Make a quick table for inputs 1, 2, 3 and check whether the outputs increase by the same constant amount!',
            answer: '(a) LINEAR (+10 km every hour); (b) NOT linear (areas 1, 4, 9 jump by +3 then +5).',
            answerMath: '\\begin{aligned}\\text{(a) } &t = 1, 2, 3 \\to d = 10, 20, 30 \\;(\\Delta d = +10 \\implies \\text{Linear }\\checkmark) \\\\ \\text{(b) } &s = 1, 2, 3 \\to A = 1, 4, 9 \\;(\\Delta A = +3, +5 \\implies \\text{Not linear }\\times)\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 5.6 · Example 4: rate of change = slope with units',
      roadmapLabel: '5.6 Ex 4 · Filling vs. emptying a 6000 L water tank',
      spoken: 'Rate of change is simply slope WITH UNITS: divide the change in the dependent variable by the change in the independent variable! Look at Example four, a six-thousand-litre farm water tank. In Graph A, the tank fills from three thousand litres at sixty minutes to four thousand litres at eighty minutes: plus one thousand litres divided by twenty minutes equals positive fifty litres per minute — positive because the volume is INCREASING! In Graph B, the tank empties from four thousand litres at twenty minutes down to two thousand litres at forty minutes: negative two thousand litres divided by twenty minutes equals negative one hundred litres per minute — negative because water is leaving at one hundred litres every minute!',
      breaths: [
        ['positive because the volume is INCREASING!', 1350],
      ],
      visuals: [
        {
          id: 'tank-fill',
          type: 'story-graph',
          layout: 'pair',
          title: '5.6 Ex 4(A) · Filling Water Tank (+50 L/min)',
          xLabel: 'Time (min)',
          yLabel: 'Volume (L)',
          bounds: { left: 0, right: 120, bottom: 0, top: 6200 },
          xStep: 40,
          yStep: 2000,
          points: [[0, 0, '(0, 0)'], [60, 3000, ''], [80, 4000, ''], [120, 6000, '(120, 6000)']],
          badge: '+50 L/min',
          cues: [
            ['three thousand litres at sixty minutes', 1],
            ['positive fifty litres per minute', 3],
          ],
        },
        {
          id: 'tank-empty',
          type: 'story-graph',
          layout: 'pair',
          title: '5.6 Ex 4(B) · Emptying Water Tank (−100 L/min)',
          xLabel: 'Time (min)',
          yLabel: 'Volume (L)',
          bounds: { left: 0, right: 80, bottom: 0, top: 6200 },
          xStep: 20,
          yStep: 2000,
          points: [[0, 6000, '(0, 6000)'], [20, 4000, ''], [40, 2000, ''], [60, 0, '(60, 0)']],
          badge: '−100 L/min',
          cues: [
            ['empties from four thousand litres', 2],
            ['negative one hundred litres per minute', 4],
          ],
        },
      ],
      notes: [
        {
          attachTo: 'tank-fill',
          phrase: 'positive fifty litres per minute',
          label: 'Graph A · Filling (+50 L/min)',
          math: '\\text{Rate} = \\frac{4000 - 3000\\text{ L}}{80 - 60\\text{ min}} = +50\\text{ L/min}',
        },
        {
          attachTo: 'tank-empty',
          phrase: 'negative one hundred litres per minute',
          label: 'Graph B · Emptying (−100 L/min)',
          math: '\\text{Rate} = \\frac{2000 - 4000\\text{ L}}{40 - 20\\text{ min}} = -100\\text{ L/min}',
          highlight: true,
        },
        {
          phrase: 'water is leaving at one hundred litres every minute!',
          afterClip: true,
          youTry: {
            label: '5.6 CYU #4 · Hot Tub (1600 L) Filling & Emptying Rates',
            prompt: 'A 1600 L hot tub fills at a constant rate from 0 L at 0 min to 1600 L at 80 min (Graph A), and empties from 1600 L at 0 min to 0 L at 40 min (Graph B). Determine both rates of change and what they mean.',
            tip: 'Use change in Volume (DV) divided by change in Time (IV) — include units (L/min) and the + or − sign!',
            answer: 'Filling rate = +20 L/min (20 L added each minute); Emptying rate = −40 L/min (40 L drained each minute).',
            answerMath: '\\begin{aligned}\\text{Graph A (Fill): } &\\frac{1600 - 0\\text{ L}}{80 - 0\\text{ min}} = +20\\text{ L/min} \\\\ \\text{Graph B (Empty): } &\\frac{0 - 1600\\text{ L}}{40 - 0\\text{ min}} = -40\\text{ L/min}\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 5.7 · Example 1: intercepts, domain & range (Scooter Gas)',
      roadmapLabel: '5.7 Ex 1 · Reading intercepts off a linear graph',
      spoken: 'In Section five point seven, two anchor points on a linear graph tell you almost the entire story: the vertical intercept where the line crosses the y-axis, and the horizontal intercept where the line crosses the x-axis! Look at Example one, the volume of gas in a scooter as it drives. The vertical intercept is at zero, eight — that tells you a full tank starts with eight litres before driving zero kilometres. The horizontal intercept is at two hundred, zero — that tells you the scooter can drive two hundred kilometres before its tank hits zero litres and runs empty! Because neither distance nor gas can go negative, the domain is zero to two hundred kilometres and the range is zero to eight litres.',
      breaths: [
        ['before driving zero kilometres.', 1300],
        ['runs empty!', 1350],
      ],
      visuals: [
        {
          id: 'scooter-graph',
          type: 'story-graph',
          layout: 'pair',
          title: '5.7 Ex 1 · Volume of Gas in a Scooter',
          xLabel: 'Distance (km)',
          yLabel: 'Volume (L)',
          bounds: { left: 0, right: 250, bottom: 0, top: 10 },
          xStep: 50,
          yStep: 2,
          points: [[0, 8, '(0, 8)'], [200, 0, '(200, 0)']],
          badge: 'v-int: 8 L · h-int: 200 km',
          cues: [
            ['vertical intercept is at zero, eight', 1],
            ['horizontal intercept is at two hundred, zero', 2],
            ['zero to eight litres', 4],
          ],
        },
      ],
      notes: [
        {
          attachTo: 'scooter-graph',
          phrase: 'zero to eight litres',
          label: '5.7 Ex 1 · Intercepts, Meaning, Domain & Range',
          math: '\\begin{aligned}\\text{v-int } (0, 8):\\; &8\\text{ L full tank} \\\\ \\text{h-int } (200, 0):\\; &200\\text{ km until empty} \\\\ 0 \\le d \\le 200, \\quad &0 \\le V \\le 8\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'range is zero to eight litres.',
          afterClip: true,
          youTry: {
            label: '5.7 CYU #1 · Height of a Burning Candle',
            prompt: 'Look at the graph of a burning candle below. (a) Write both intercept coordinates and describe what each represents. (b) State the Domain and Range.',
            promptGraphs: [
              {
                type: 'story-graph',
                title: 'Height of a Burning Candle',
                xLabel: 'Time (min)',
                yLabel: 'Height (cm)',
                bounds: { left: 0, right: 50, bottom: 0, top: 12 },
                xStep: 10,
                yStep: 2,
                points: [[0, 10, '(0, 10)'], [45, 0, '(45, 0)']],
              },
            ],
            tip: 'Vertical intercept = initial candle height at t = 0; horizontal intercept = minutes until the candle burns all the way down to 0 cm.',
            answer: 'Vertical intercept (0, 10): starts 10 cm tall. Horizontal intercept (45, 0): completely burns out after 45 min.',
            answerMath: '\\begin{aligned}\\text{v-int: } 10\\text{ cm}, \\quad &\\text{h-int: } 45\\text{ min} \\\\ \\text{Domain: } 0 \\le t \\le 45, \\quad &\\text{Range: } 0 \\le h \\le 10\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 5.7 · Example 4: building an equation from a graph (Yearbook)',
      roadmapLabel: '5.7 Ex 4 · Yearbook publishing ($4200 budget → 185 books)',
      spoken: 'Putting rate of change and vertical intercept together lets you solve exact real-world questions from a graph! In Example four, a graph shows the cost of printing school yearbooks, and our budget is four thousand two hundred dollars. Eyeballing the graph only gives a rough estimate around one hundred eighty books — to find the EXACT maximum, build the equation! Step one: read the vertical intercept at zero books — five hundred dollars is the flat setup fee. Step two: compute the rate of change between two clean points on the line, fifty books for fifteen hundred dollars and one hundred books for twenty five hundred dollars: one thousand dollars divided by fifty books equals twenty dollars per yearbook! That gives C equals twenty n plus five hundred. Step three: plug in our four thousand two hundred dollar budget for C, subtract five hundred to get three thousand seven hundred, and divide by twenty to get exactly one hundred eighty five yearbooks!',
      breaths: [
        ['five hundred dollars is the flat setup fee.', 1250],
        ['C equals twenty n plus five hundred.', 1350],
      ],
      visuals: [
        {
          id: 'yearbook-graph',
          type: 'story-graph',
          layout: 'pair',
          title: '5.7 Ex 4 · Cost of Publishing a Yearbook',
          xLabel: 'Number of Yearbooks (n)',
          yLabel: 'Cost ($)',
          bounds: { left: 0, right: 200, bottom: 0, top: 4500 },
          xStep: 50,
          yStep: 1000,
          points: [[0, 500, '(0, 500)'], [50, 1500, ''], [100, 2500, ''], [185, 4200, '(185, 4200)']],
          badge: 'C = 20n + 500 → 185 books',
          cues: [
            ['five hundred dollars is the flat setup fee', 1],
            ['twenty dollars per yearbook', 2],
            ['one hundred eighty five yearbooks', 4],
          ],
        },
      ],
      notes: [
        {
          attachTo: 'yearbook-graph',
          phrase: 'one hundred eighty five yearbooks',
          label: '5.7 Ex 4 · Equation & Exact Budget Solution',
          math: '\\begin{aligned}\\text{Rate} &= \\frac{2500 - 1500}{100 - 50} = \\$20/\\text{book} \\\\ C &= 20n + 500 \\\\ 4200 &= 20n + 500 \\implies 3700 = 20n \\\\ n &= 185\\text{ yearbooks}\\end{aligned}',
          highlight: true,
        },
      ],
    },

    {
      type: 'practice',
      heading: 'Try one yourself · Electrician house call (5.7 CYU #4)',
      roadmapLabel: 'Practice · Solve C = 60 + 40h for a $190 bill',
      prompt: 'The graph below shows an electrician’s total charge for a house call: a $60 initial fee plus $40 per hour (C = 60 + 40h). If the total bill is $190, for how many hours did she work? (Enter as a decimal or fraction, e.g. 3.25)',
      practice: {
        skill: 'ch5.fn.solve',
        promptVisual: {
          type: 'story-graph',
          title: '5.7 CYU #4 · Cost of an Electrician’s House Call',
          xLabel: 'Time (h)',
          yLabel: 'Cost ($)',
          bounds: { left: 0, right: 6, bottom: 0, top: 320 },
          xStep: 1,
          yStep: 60,
          points: [[0, 60, '(0, 60)'], [3, 180, '(3, 180)'], [6, 300, '(6, 300)']],
        },
        given: 'C = 60 + 40h, \\qquad C = 190',
        label: 'Hours worked h',
        placeholder: 'e.g. 3.25',
        chips: ['.', '/'],
        grader: {
          type: 'numeric',
          expected: 3.25,
          tol: 0.01,
          correctMsg: 'Spot on! 190 = 60 + 40h → 130 = 40h → h = 13/4 = 3.25 hours (3 hours 15 minutes).',
        },
        hints: [
          'Check the graph: vertical intercept is $60, and from (0, 60) to (3, 180) the rate is $120 / 3 h = $40/h.',
          'Solve 190 = 60 + 40h → subtract 60 to get 130 = 40h, then divide by 40.',
        ],
        solution: 'Subtract the $60 initial fee, then divide by the $40/h rate.',
        solutionMath: '190 = 60 + 40h \\implies 130 = 40h \\implies h = \\frac{13}{4} = 3.25\\text{ h (3 h 15 min)}',
      },
    },
  ],
});
