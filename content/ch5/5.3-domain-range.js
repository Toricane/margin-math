'use strict';

// Chapter 5 · Lecture 2 · Sections 5.3 & 5.5 · Story Graphs, Vertical Line Test, Domain & Range
MM.defineLesson({
  id: 'ch5-domain-range',
  unit: 'ch5',
  lectureNum: 2,
  section: '5.3 & 5.5',
  chapterLabel: 'Chapter 5 · Sections 5.3 & 5.5',
  title: 'Story Graphs, Domain & Range',
  shortTitle: 'Domain, Range & Graphs',
  tagline: 'Read motion stories from graphs, apply the Vertical Line Test, use the shadow method for continuous domain and range, and distinguish discrete vs. continuous data.',
  blocks: [
    {
      type: 'beat',
      heading: 'Section 5.3 · Example 2: reading a day trip graph (Winnipeg → Winkler)',
      roadmapLabel: '5.3 Ex 2 · Rising, flat & falling distance-time segments',
      spoken: 'Every segment of a Distance-versus-Time graph tells a clear physical story! When the graph goes UP to the right, distance from home is increasing — you are travelling away, and a steeper line means faster speed. When the graph is FLAT and horizontal, time keeps ticking while distance does NOT change — you are STOPPED! And when the graph goes DOWN to the right, distance back to the start shrinks — you are heading HOME. Trace Example two, a day trip from Winnipeg to Winkler one hundred thirty kilometres away: along O A, the car drives sixty five kilometres in one hour; along A B, the flat segment shows a fifteen-minute stop; along B C, it drives the remaining sixty five kilometres to reach Winkler at one hundred thirty kilometres; along C D, it stays stopped in Winkler for two full hours; and along D E, it drives two hours straight back to Winnipeg!',
      breaths: [
        ['you are STOPPED!', 1300],
        ['fifteen-minute stop;', 1250],
      ],
      visuals: [
        {
          id: 'trip-winnipeg',
          type: 'story-graph',
          layout: 'pair',
          title: '5.3 Ex 2 · Day Trip: Winnipeg → Winkler (130 km)',
          xLabel: 'Time (h)',
          yLabel: 'Distance from Winnipeg (km)',
          bounds: { left: 0, right: 6.5, bottom: 0, top: 145 },
          xStep: 1,
          yStep: 20,
          points: [[0, 0, 'O'], [1, 65, 'A'], [1.25, 65, 'B'], [2, 130, 'C'], [4, 130, 'D'], [6, 0, 'E']],
          badge: 'Flat = Stopped · Down = Return',
          cues: [
            ['along O A', 1],
            ['fifteen-minute stop', 2],
            ['two full hours', 3],
            ['straight back to Winnipeg', 4],
          ],
        },
      ],
      notes: [
        {
          attachTo: 'trip-winnipeg',
          phrase: 'straight back to Winnipeg',
          label: 'Reading Distance-Time Segments',
          math: '\\begin{aligned}\\text{Rising } (OA, BC)&: \\text{ moving away} \\\\ \\text{Horizontal } (AB, CD)&: \\text{ stopped (no change)} \\\\ \\text{Falling } (DE)&: \\text{ returning home (2 h)}\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'two hours straight back to Winnipeg!',
          afterClip: true,
          youTry: {
            label: '5.3 CYU #2 · Describe the day trip from Athabasca to Kikino (140 km)',
            prompt: 'Look at the distance-time graph below for a day trip from Athabasca to Kikino. Describe what happens during each segment OA, AB, BC, CD, and DE.',
            promptGraphs: [
              {
                type: 'story-graph',
                title: 'Day Trip: Athabasca → Kikino (140 km)',
                xLabel: 'Time (h)',
                yLabel: 'Distance (km)',
                bounds: { left: 0, right: 6, bottom: 0, top: 150 },
                xStep: 1,
                yStep: 20,
                points: [[0, 0, 'O'], [2, 140, 'A'], [3, 140, 'B'], [3.75, 90, 'C'], [4.5, 90, 'D'], [5.5, 0, 'E']],
              },
            ],
            tip: 'Check horizontal length (time) and vertical change (distance) on each of the 5 segments.',
            answer: 'OA: drives 140 km to Kikino in 2 h; AB: stops 1 h in Kikino; BC: drives 50 km back in 45 min; CD: stops 45 min; DE: drives remaining 90 km back to Athabasca in 1 h.',
            answerMath: '\\begin{aligned}OA&: 140\\text{ km in } 2\\text{ h},\\quad AB: \\text{stop } 1\\text{ h} \\\\ BC&: 50\\text{ km back in } 45\\text{ min},\\quad CD: \\text{stop } 45\\text{ min} \\\\ DE&: 90\\text{ km back in } 1\\text{ h}\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 5.5 · Vertical Line Test & Shadow Method for Domain and Range',
      roadmapLabel: '5.5 Ex 1 & 2 · Reading inequalities off continuous graphs',
      spoken: 'How can you tell instantly if a graph represents a function? Slide a vertical ruler across the graph — the Vertical Line Test! If ANY vertical line hits two or more points at once, that single x-value has multiple outputs, so it is NOT a function. If every vertical line hits at most one point, it IS a function! Next, how do you read Domain and Range off a connected continuous graph? Use the Shadow Method! For Domain, imagine shining a light straight down onto the x-axis: read from the leftmost x-value to the rightmost x-value. For Range, shine a light sideways onto the y-axis: read from the lowest y-value to the highest y-value. Look at the segment from negative three, three to five, seven: solid dots at both ends mean we INCLUDE those endpoints with less-than-or-equal signs — domain is negative three less than or equal to x less than or equal to five, and range is three less than or equal to y less than or equal to seven!',
      breaths: [
        ['it IS a function!', 1350],
        ['lowest y-value to the highest y-value.', 1300],
      ],
      visuals: [
        {
          id: 'dr-seg',
          type: 'story-graph',
          layout: 'pair',
          title: '5.5 CYU #2(b) · Shadow Method for Domain & Range',
          xLabel: 'x (Domain)',
          yLabel: 'y (Range)',
          bounds: { left: -4, right: 6, bottom: 0, top: 8 },
          xStep: 1,
          yStep: 1,
          points: [[-3, 3, '(−3, 3)'], [5, 7, '(5, 7)']],
          domainBand: [-3, 5],
          rangeBand: [3, 7],
          badge: '−3 ≤ x ≤ 5 · 3 ≤ y ≤ 7',
          cues: [
            ['Vertical Line Test', 1],
            ['Shadow Method', 2],
            ['negative three, three to five, seven', 3],
            ['less than or equal to seven', 4],
          ],
        },
      ],
      notes: [
        {
          attachTo: 'dr-seg',
          phrase: 'Vertical Line Test',
          label: 'Vertical Line Test',
          math: '\\begin{aligned}&\\text{Every vertical line hits } \\le 1\\text{ point} \\\\ &\\iff \\text{Graph is a Function}\\end{aligned}',
        },
        {
          attachTo: 'dr-seg',
          phrase: 'less than or equal to seven',
          label: '5.5 Ex 2 · Continuous Domain & Range Inequalities',
          math: '\\begin{aligned}\\text{Segment } (-3,3) \\text{ to } (5,7):\\; & \\\\ -3 \\le x \\le 5, \\quad &3 \\le y \\le 7 \\\\ \\text{Semicircle (Ex 2b):}\\; & \\\\ -2 \\le x \\le 2, \\quad &0 \\le y \\le 2 \\\\ \\text{Curve at } (3, 8):\\; &x \\le 3,\\; y \\ge -1\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'three less than or equal to y less than or equal to seven!',
          afterClip: true,
          youTry: {
            label: '5.5 CYU #2(a) · Domain & Range of a curve extending left & down',
            prompt: 'A smooth curve y = f(x) starts at a solid dot at (5, 2) and continues downward and leftward forever (arrow at the left end). Write its Domain and Range using inequalities.',
            tip: 'Solid dot at (5, 2) means x never goes right of 5, and y never goes above 2!',
            answer: 'Domain: x ≤ 5; Range: y ≤ 2.',
            answerMath: '\\text{Domain: } x \\le 5, \\qquad \\text{Range: } y \\le 2',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 5.5 · Examples 3 & 4: discrete vs. continuous & reading f(x)',
      roadmapLabel: '5.5 Ex 3 & 4 · Boats vs. Tide & reading f(x) = −3x + 7',
      spoken: 'When should you connect plotted points with a line — and when must you leave them as separate dots? Compare fishing boats anchored in an inlet with the height of the ocean tide! You cannot have eight point four fishing boats — boats are counted in whole numbers only, so the data is DISCRETE: do NOT connect the dots, and list Domain and Range inside curly braces! By contrast, ocean tide height moves smoothly through every decimal value between nine o’clock and four o’clock, so the data is CONTINUOUS: connect the curve, and write Domain and Range as inequalities! Finally, in Example four, look at the graph of f of x equals negative three x plus seven: to find the range value when domain value x is negative two, start at x equals negative two, move up to the line, and read y equals thirteen. To find the domain value when range value f of x equals four, start at y equals four on the vertical axis, move across to the line, and drop down to x equals one!',
      breaths: [
        ['inside curly braces!', 1300],
        ['as inequalities!', 1400],
        ['read y equals thirteen.', 1300],
      ],
      visuals: [
        {
          id: 'ex4-line',
          type: 'cartesian',
          layout: 'pair',
          title: '5.5 Ex 4 · Reading Values on f(x) = −3x + 7',
          a: [-2, 13],
          b: [1, 4],
          bounds: { left: -3, right: 4, bottom: -2, top: 15 },
          tickStep: 2,
          cues: [
            ['f of x equals negative three x plus seven', 1],
            ['read y equals thirteen', 2],
            ['drop down to x equals one', 4],
          ],
        },
      ],
      notes: [
        {
          attachTo: 'ex4-line',
          phrase: 'as inequalities',
          label: '5.5 Ex 3 · Discrete (List { }) vs. Continuous (Inequalities)',
          math: '\\begin{aligned}\\text{Discrete (Boats): } &R = \\{6, 8, 10, 11, 15, 25\\} \\\\ \\text{Continuous (Tide): } &9\\text{:}00 \\le t \\le 16\\text{:}00 \\\\ &0.9 \\le h \\le 1.5\\end{aligned}',
        },
        {
          attachTo: 'ex4-line',
          phrase: 'drop down to x equals one',
          label: '5.5 Ex 4 · Reading f(x) = −3x + 7',
          math: '\\begin{aligned}x = -2 &\\implies f(-2) = 13 \\\\ f(x) = 4 &\\implies x = 1\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'and drop down to x equals one!',
          afterClip: true,
          youTry: {
            label: '5.5 CYU #4(a) · Read a range value from g(x) = 4x − 3',
            prompt: 'For the linear function g(x) = 4x − 3, determine the range value g(3) when the domain value is x = 3.',
            tip: 'Domain value = x = 3. Substitute x = 3 into 4x − 3 to find the range value y.',
            answer: 'When x = 3, the range value is g(3) = 9.',
            answerMath: 'g(3) = 4(3) - 3 = 12 - 3 = 9',
          },
        },
      ],
    },

    {
      type: 'practice',
      heading: 'Try one yourself · Find domain value x (5.5 CYU #4b)',
      roadmapLabel: 'Practice · Solve g(x) = −7 for g(x) = 4x − 3',
      prompt: 'For the function g(x) = 4x − 3, determine the domain value x when the range value g(x) = −7.',
      practice: {
        skill: 'ch5.fn.solve',
        given: 'g(x) = 4x - 3, \\qquad g(x) = -7',
        label: 'Domain value x',
        placeholder: 'e.g. -1',
        chips: ['−'],
        grader: {
          type: 'numeric',
          expected: -1,
          correctMsg: 'Spot on! 4x − 3 = −7 → 4x = −4 → x = −1.',
        },
        hints: [
          'Range value is the output g(x), so set 4x − 3 = −7.',
          'Add 3 to both sides to get 4x = −4, then divide by 4.',
        ],
        solution: 'Substitute −7 for g(x) and isolate x.',
        solutionMath: '4x - 3 = -7 \\implies 4x = -4 \\implies x = -1',
      },
    },
  ],
});
