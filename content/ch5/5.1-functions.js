'use strict';

// Chapter 5 · Lecture 1 · Sections 5.1–5.2 · Relations, Functions & Function Notation
MM.defineLesson({
  id: 'ch5-functions',
  unit: 'ch5',
  lectureNum: 1,
  section: '5.1–5.2',
  chapterLabel: 'Chapter 5 · Sections 5.1–5.2',
  title: 'Relations, Functions & Function Notation',
  shortTitle: 'Relations & Functions',
  tagline: 'Test when a relation is a function using arrow diagrams and ordered pairs, distinguish IV from DV, and evaluate or solve function notation.',
  blocks: [
    {
      type: 'beat',
      heading: 'Sections 5.1–5.2 · What makes a relation a function?',
      roadmapLabel: '5.1–5.2 Intro · Vehicles ↔ Wheels function test',
      spoken: 'A relation simply associates elements of a first set — the domain — with elements of a second set — the range. We can show a relation as ordered pairs, a table, or an arrow diagram. Now here is the key definition of a function: a relation is a function ONLY when every single input in the domain maps to EXACTLY ONE output in the range — meaning only ONE arrow may leave each input! Look at the two diagrams side by side. First, Vehicles to Wheels: bicycle goes to two and motorcycle ALSO goes to two, and that is completely fine! Each vehicle still has only ONE wheel count, so Vehicles to Wheels IS a function. Now flip the direction to Wheels to Vehicles: suddenly the input two shoots TWO arrows — one to bicycle and one to motorcycle! Because one input points to two outputs, Wheels to Vehicles is NOT a function.',
      breaths: [
        ['only ONE arrow may leave each input!', 1300],
        ['Vehicles to Wheels IS a function.', 1400],
      ],
      visuals: [
        {
          id: 'map-yes',
          type: 'mapping-diagram',
          layout: 'pair',
          title: 'IS a Function · Vehicles → Wheels (1 arrow per input)',
          leftLabel: 'Vehicle (Domain)',
          rightLabel: 'Wheels (Range)',
          left: ['unicycle', 'bicycle', 'motorcycle', 'tricycle', 'car'],
          right: ['1', '2', '3', '4'],
          arrows: [[0, 0], [1, 1], [2, 1], [3, 2], [4, 3]],
          badge: 'Function ✓',
          cues: [
            ['Vehicles to Wheels', 1],
            ['bicycle goes to two and motorcycle ALSO goes to two', 2],
            ['Vehicles to Wheels IS a function', 4],
          ],
        },
        {
          id: 'map-no',
          type: 'mapping-diagram',
          layout: 'pair',
          title: 'NOT a Function · Wheels → Vehicles (2 shoots 2 arrows!)',
          leftLabel: 'Wheels (Domain)',
          rightLabel: 'Vehicle (Range)',
          left: ['1', '2', '3', '4'],
          right: ['unicycle', 'bicycle', 'motorcycle', 'tricycle', 'car'],
          arrows: [[0, 0], [1, 1], [1, 2], [2, 3], [3, 4]],
          highlightBad: 1,
          badge: 'NOT a function ✕',
          cues: [
            ['flip the direction to Wheels to Vehicles', 2],
            ['input two shoots TWO arrows', 3],
            ['NOT a function', 4],
          ],
        },
      ],
      notes: [
        {
          attachTo: 'map-yes',
          phrase: 'Vehicles to Wheels IS a function',
          label: 'Many-to-One is Allowed ✓',
          math: '\\begin{aligned}\\text{Each input } &\\to \\text{1 arrow only} \\\\ \\text{Range} &= \\{1, 2, 3, 4\\}\\;(\\text{no repeats!})\\end{aligned}',
        },
        {
          attachTo: 'map-no',
          phrase: 'NOT a function',
          label: 'One-to-Many Breaks the Rule ✕',
          math: '\\begin{aligned}2 \\to \\text{bicycle},\\quad &2 \\to \\text{motorcycle} \\\\ \\implies \\text{Same input, 2 outputs } &\\implies \\text{NOT a function}\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'Wheels to Vehicles is NOT a function',
          afterClip: true,
          youTry: {
            label: '5.2 CYU #1 · Determine whether each relation is a function, then list Domain & Range',
            prompt: '(a) Ordered pairs relating a number to a prime factor: {(4, 2), (6, 2), (6, 3), (8, 2), (9, 3)}. (b) Arrow diagram mapping {January, February, March, April} to their number of days {28, 30, 31}.',
            tip: 'For ordered pairs, check whether any first coordinate repeats with two different second coordinates! Never list duplicate values inside a domain or range set.',
            answer: '(a) NOT a function because input 6 maps to both 2 and 3. (b) IS a function (each month has exactly one day count).',
            answerMath: '\\begin{aligned}\\text{(a) } &(6, 2)\\text{ and }(6, 3) \\implies \\text{NOT a function} \\\\ \\text{(b) } &\\text{Function }\\checkmark:\\; D = \\{\\text{Jan, Feb, Mar, Apr}\\},\\; R = \\{28, 30, 31\\}\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 5.2 · Example 2: independent vs. dependent variables',
      roadmapLabel: '5.2 Ex 2 · Marbles table (IV vs. DV)',
      spoken: 'How do you tell the independent variable from the dependent variable in a real situation? Ask one simple question: which quantity DEPENDS on the other? In Example two, a table compares the number of identical marbles, n, with their total mass, m, in grams: one marble is one point two seven grams, two marbles are two point five four grams, up to six marbles at seven point six two grams. Clearly the total mass depends on how many marbles you put on the scale — NOT the other way around! So the number of marbles n is the independent variable — listed in column one, forming the domain — and the mass m is the dependent variable — listed in column two, forming the range.',
      breaths: [
        ['which quantity DEPENDS on the other?', 1250],
        ['NOT the other way around!', 1300],
      ],
      notes: [
        {
          phrase: 'forming the range',
          label: '5.2 Ex 2 · Marbles Table (IV = Column 1, DV = Column 2)',
          math: '\\begin{aligned}\\text{IV (Domain): } &n = \\text{\\# of marbles} = \\{1, 2, 3, 4, 5, 6\\} \\\\ \\text{DV (Range): } &m = \\text{mass (g)} = \\{1.27, 2.54, 3.81, 5.08, 6.35, 7.62\\}\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'column two, forming the range',
          afterClip: true,
          youTry: {
            label: '5.2 CYU #2 · Student bus tickets table',
            prompt: 'A table shows the cost C ($) of n student bus tickets: (1, 1.75), (2, 3.50), (3, 5.25), (4, 7.00), (5, 8.75). (a) Why is it a function? (b) Identify IV and DV. (c) Write the domain and range.',
            tip: 'Ask: does the total cost depend on the number of tickets, or do tickets depend on cost?',
            answer: 'Yes, it is a function (each ticket count gives one unique cost). IV = number of tickets n; DV = cost C.',
            answerMath: '\\begin{aligned}\\text{Domain: } &\\{1, 2, 3, 4, 5\\} \\\\ \\text{Range: } &\\{1.75, 3.50, 5.25, 7.00, 8.75\\}\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'pauseLab',
      heading: 'Pause & think · How function notation V(q) works',
      roadmapLabel: 'Pause & Think · Quarter Value Machine V(q) = 0.25q',
      prompt: 'In Section 5.2, Machine A takes q quarters as input and outputs their dollar value V(q) = 0.25q. Test your understanding of function notation.',
      spec: {
        prediction: {
          question: 'What does V(3) = 0.75 mean in the function V(q) = 0.25q?',
          options: [
            { id: 'val', label: 'When the input is q = 3 quarters, the output value is $0.75', correct: true },
            { id: 'mul', label: 'Multiply a variable V by 3 to get 0.75' },
            { id: 'rev', label: '3 dollars worth of quarters equals 0.75 quarters' },
          ],
          explanation: 'V(q) is read “V of q” — NEVER “V times q”! The number inside the brackets (3) is the input/independent variable q, and the result (0.75) is the output/dependent value V.',
        },
        visual: {
          type: 'mapping-diagram',
          title: 'Input/Output Machine: V(q) = 0.25q',
          leftLabel: 'Input q (quarters)',
          rightLabel: 'Output V(q) ($)',
          left: ['q = 1', 'q = 2', 'q = 3', 'q = 4'],
          right: ['$0.25', '$0.50', '$0.75', '$1.00'],
          arrows: [[0, 0], [1, 1], [2, 2], [3, 3]],
        },
      },
    },

    {
      type: 'beat',
      heading: 'Section 5.2 · Example 3: evaluating V(600) vs. solving V(d) = 26',
      roadmapLabel: '5.2 Ex 3 · Fuel tank V(d) = −0.08d + 50',
      spoken: 'Every function-notation test asks TWO opposite questions — make sure you never mix them up! Look at Example three: a vehicle’s remaining fuel V in litres after driving d kilometres is V of d equals negative zero point zero eight d plus fifty. Question type one asks: find V of six hundred. Notice six hundred is INSIDE the brackets — so you are GIVEN the input d equals six hundred! Plug six hundred in for d: negative zero point zero eight times six hundred is negative forty eight, plus fifty equals two. In context, after travelling six hundred kilometres, only two litres of gas remain! Question type two asks: find d when V of d equals twenty six. Notice twenty six is OUTSIDE after the equals sign — so you are GIVEN the output V! Replace the entire left side V of d with twenty six: twenty six equals negative zero point zero eight d plus fifty. Subtract fifty to get negative twenty four equals negative zero point zero eight d, then divide by negative zero point zero eight to get d equals three hundred kilometres!',
      breaths: [
        ['only two litres of gas remain!', 1450],
        ['you are GIVEN the output V!', 1250],
      ],
      notes: [
        {
          phrase: 'only two litres of gas remain',
          label: 'Part b · Given Input (Inside Brackets) → Plug In!',
          math: '\\begin{aligned}V(600) &= -0.08(600) + 50 \\\\ &= -48 + 50 = 2\\text{ L}\\;(\\text{at } 600\\text{ km})\\end{aligned}',
        },
        {
          phrase: 'd equals three hundred kilometres',
          label: 'Part c · Given Output (After =) → Solve for d!',
          math: '\\begin{aligned}26 &= -0.08d + 50 \\\\ -24 &= -0.08d \\implies d = \\frac{-24}{-0.08} = 300\\text{ km}\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'd equals three hundred kilometres!',
          afterClip: true,
          youTry: {
            label: '5.2 CYU #3(a, b) · Feast Cost Function C(n) = 25n + 1000',
            prompt: 'The equation C = 25n + 1000 represents the cost C (dollars) for a feast following an Arctic sports competition with n people attending. (a) Write in function notation. (b) Determine C(100) and state what it means in a sentence.',
            tip: '100 is inside the brackets, so plug n = 100 straight into the formula!',
            answer: 'C(100) = $3500 — it costs $3500 for 100 people to attend the feast.',
            answerMath: '\\begin{aligned}\\text{(a) } C(n) &= 25n + 1000 \\\\ \\text{(b) } C(100) &= 25(100) + 1000 = \\$3500\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'practice',
      heading: 'Try one yourself · Solve for the input n (5.2 CYU #3c)',
      roadmapLabel: 'Practice · Find n when C(n) = 5000',
      prompt: 'For the same feast cost function C(n) = 25n + 1000, find the number of people n who can attend when the total cost is C(n) = $5000.',
      practice: {
        skill: 'ch5.fn.solve',
        given: 'C(n) = 25n + 1000, \\qquad C(n) = 5000',
        label: 'Number of people n',
        placeholder: 'e.g. 160',
        chips: [],
        grader: {
          type: 'numeric',
          expected: 160,
          correctMsg: 'Spot on! 25n + 1000 = 5000 → 25n = 4000 → n = 160 people can attend for $5000.',
        },
        hints: [
          'Since 5000 is the output cost C(n), replace C(n) with 5000: 5000 = 25n + 1000.',
          'Subtract 1000 from both sides to get 4000 = 25n, then divide by 25.',
        ],
        solution: 'Substitute 5000 for C(n) and isolate n.',
        solutionMath: '5000 = 25n + 1000 \\implies 4000 = 25n \\implies n = 160\\text{ people}',
      },
    },
  ],
});
