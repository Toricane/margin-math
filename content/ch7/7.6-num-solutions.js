'use strict';

// Chapter 7 · Lecture 3 · Section 7.6 · Properties & Number of Solutions of Linear Systems
MM.defineLesson({
  id: 'ch7-num-solutions',
  unit: 'ch7',
  lectureNum: 3,
  section: '7.6',
  chapterLabel: 'Chapter 7 · Section 7.6',
  title: 'Number of Solutions of a System',
  shortTitle: 'Number of Solutions',
  tagline: 'Predict one, zero, or infinitely many solutions by comparing slopes and y-intercepts, construct matching systems, and solve mixed word problems.',
  blocks: [
    {
      type: 'beat',
      heading: 'Section 7.6 · Three possible outcomes for two lines',
      roadmapLabel: '7.6 Intro · Intersecting, parallel, or coincident',
      spoken: 'Every linear system we solved earlier had one solution, but two lines in a plane actually have THREE possible outcomes! The easiest way to tell them apart is to rewrite both equations into slope-intercept form y equals m x plus b and compare their slopes and y intercepts. Case one: intersecting lines like y equals one half x plus two and y equals negative three x minus five have DIFFERENT slopes — because they tilt at different angles, they MUST cross once, giving one unique solution at negative two, one. Case two: parallel lines like y equals one half x plus two and y equals one half x minus one have the EXACT SAME slope but DIFFERENT y intercepts — like train tracks, they never meet, giving no solution. Case three: coincident lines have the exact same slope AND the exact same y intercept — one line lies directly on top of the other, so every single point on the line is a solution, giving infinitely many solutions!',
      breaths: [
        ['giving one unique solution at negative two, one.', 1350],
        ['giving no solution.', 1350],
      ],
      visuals: [
        {
          id: 'sys-one',
          type: 'system-graph',
          layout: 'pair',
          title: 'Case 1 · Intersecting Lines (1 Solution)',
          bounds: { left: -6, right: 4, bottom: -6, top: 5 },
          tickStep: 2,
          line1: [[-6, -1], [4, 4]],
          line2: [[-3, 4], [0, -5]],
          intersection: [-2, 1],
          l1Label: 'y = (1/2)x + 2',
          l2Label: 'y = −3x − 5',
          badge: '1 solution: (−2, 1)',
          cues: [
            ['y equals one half x plus two', 1],
            ['y equals negative three x minus five', 2],
            ['negative two, one', 3],
          ],
        },
        {
          id: 'sys-par',
          type: 'system-graph',
          layout: 'pair',
          title: 'Case 2 · Parallel Lines (No Solution)',
          bounds: { left: -4, right: 6, bottom: -4, top: 5 },
          tickStep: 2,
          line1: [[-4, 0], [6, 5]],
          line2: [[-4, -3], [6, 2]],
          l1Label: 'y = (1/2)x + 2',
          l2Label: 'y = (1/2)x − 1',
          badge: '0 solutions',
          cues: [
            ['parallel lines', 1],
            ['y equals one half x minus one', 2],
            ['giving no solution', 3],
          ],
        },
      ],
      notes: [
        {
          attachTo: 'sys-one',
          phrase: 'DIFFERENT slopes',
          label: 'Case 1 · Different Slopes',
          math: 'm_1 \\neq m_2 \\implies \\text{Exactly 1 solution}',
        },
        {
          attachTo: 'sys-par',
          phrase: 'infinitely many solutions',
          label: 'Cases 2 & 3 · Equal Slopes',
          math: '\\begin{aligned}m_1 = m_2,\\; b_1 \\neq b_2 &\\implies \\text{0 solutions (parallel)} \\\\ m_1 = m_2,\\; b_1 = b_2 &\\implies \\infty\\text{ solutions (coincident)}\\end{aligned}',
          highlight: true,
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 7.6 · Example 1: classifying systems by rewriting to y = mx + b',
      roadmapLabel: '7.6 Ex 1 · Parts a, b, and c (Coincident, Intersecting, Parallel)',
      spoken: 'Let us apply our slope-intercept strategy to all three parts of Example one! In part A, x plus y equals negative two becomes y equals negative x minus two. In equation B, negative two x minus two y equals four rearranges to negative two y equals two x plus four — divide every term by negative two and you get the EXACT same equation, y equals negative x minus two! Same slope, same y intercept — coincident lines overlapping everywhere, so infinite solutions! In part B, four x plus six y equals negative ten gives y equals negative two thirds x minus five thirds, while negative two x minus y equals negative one gives y equals negative two x plus one. Different slopes mean one solution! In part C, three x plus y equals negative one gives y equals negative three x minus one, while negative six x minus two y equals twelve gives y equals negative three x minus six. Same slope negative three, different y intercepts — parallel lines with no solutions!',
      breaths: [
        ['so infinite solutions!', 1400],
        ['mean one solution!', 1350],
      ],
      visuals: [
        {
          id: 'sys-coinc',
          type: 'system-graph',
          layout: 'pair',
          title: 'Case 3 · Coincident Lines (Part a: y = −x − 2)',
          bounds: { left: -6, right: 4, bottom: -6, top: 4 },
          tickStep: 2,
          line1: [[-5, 3], [3, -5]],
          line2: [[-5, 3], [3, -5]],
          coincident: true,
          l1Label: 'x + y = −2',
          l2Label: '−2x − 2y = 4',
          badge: '∞ solutions (identical line)',
          cues: [
            ['x plus y equals negative two', 1],
            ['EXACT same equation', 2],
            ['infinite solutions', 3],
          ],
        },
      ],
      notes: [
        {
          attachTo: 'sys-coinc',
          phrase: 'so infinite solutions',
          label: 'Part a · Same Slope & Same y-int → ∞ Solutions',
          math: '\\begin{aligned}x + y = -2 &\\implies y = -x - 2 \\\\ -2x - 2y = 4 &\\implies y = -x - 2 \\;\\implies \\infty\\text{ solutions}\\end{aligned}',
        },
        {
          attachTo: 'sys-coinc',
          phrase: 'parallel lines with no solutions',
          label: 'Parts b & c · Compare Slopes & y-Intercepts',
          math: '\\begin{aligned}\\text{(b) } y = -\\tfrac{2}{3}x - \\tfrac{5}{3},\\; y = -2x + 1 &\\implies \\text{1 solution} \\\\ \\text{(c) } y = -3x - 1,\\; y = -3x - 6 &\\implies \\text{No solutions}\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'parallel lines with no solutions!',
          afterClip: true,
          youTry: {
            label: '7.6 You Try 1(a, b) · Determine the number of solutions for each system',
            prompt: 'Rewrite every equation into y = mx + b and compare slopes and y-intercepts to classify each system.',
            math: '\\text{(a) }\\begin{cases} x+y=3 \\\\ -2x-y=-2 \\end{cases} \\qquad \\text{(b) }\\begin{cases} 4x+6y=-10 \\\\ -2x-3y=5 \\end{cases}',
            tip: 'Watch negative division signs! In (b), notice multiplying the second equation by −2 produces the exact first equation!',
            answer: '(a) One solution (different slopes −1 and −2); (b) Infinite solutions (both rewrite to y = −(2/3)x − 5/3).',
            answerMath: '\\begin{aligned}\\text{(a) } y = -x + 3 \\text{ vs. } y = -2x + 2 &\\implies \\text{1 solution} \\\\ \\text{(b) Both: } y = -\\tfrac{2}{3}x - \\tfrac{5}{3} &\\implies \\infty\\text{ solutions}\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 7.6 · Example 2: building systems & Review word problem',
      roadmapLabel: '7.6 Ex 2 & Review · Construct systems + Stained Glass Design',
      spoken: 'Now work backwards in Example two! Given negative two x plus y equals four, rewrite it as y equals two x plus four — slope two, y intercept four. To create a system with ONE solution, pick ANY different slope, like y equals four x minus one. For NO solution, keep slope two and change the y intercept, like y equals two x plus three. For INFINITE solutions, multiply the entire original equation by any non-zero constant — times three gives negative six x plus three y equals twelve! Finally, solve a classic review word problem: a stained glass design uses ninety shapes — yellow squares of area twenty five square centimetres and red triangles of area twelve point five square centimetres — covering fifteen hundred square centimetres. Write y plus r equals ninety and twenty five y plus twelve point five r equals fifteen hundred. Isolate y equals ninety minus r, substitute into the area equation, and solve negative twelve point five r equals negative seven hundred fifty to find sixty red triangles and thirty yellow squares!',
      breaths: [
        ['negative six x plus three y equals twelve!', 1450],
        ['covering fifteen hundred square centimetres.', 1300],
      ],
      notes: [
        {
          phrase: 'negative six x plus three y equals twelve',
          label: '7.6 Ex 2 · Build from −2x + y = 4 (y = 2x + 4)',
          math: '\\begin{aligned}\\text{1 sol: } &y = 4x - 1\\; (m \\neq 2) \\\\ \\text{0 sol: } &y = 2x + 3\\; (m=2,\\; b \\neq 4) \\\\ \\infty\\text{ sol: } &-6x + 3y = 12\\; (\\times 3)\\end{aligned}',
        },
        {
          phrase: 'sixty red triangles and thirty yellow squares',
          label: 'Ch 7 Review · Stained Glass Design',
          math: '\\begin{aligned}y + r = 90,&\\quad 25y + 12.5r = 1500 \\\\ 25(90 - r) + 12.5r &= 1500 \\implies -12.5r = -750 \\\\ r &= 60\\text{ red triangles},\\quad y = 30\\text{ yellow squares}\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'thirty yellow squares!',
          afterClip: true,
          youTry: {
            label: 'Ch 7 Review Word Problem · Sofia’s Blanket Design',
            prompt: 'Sofia sketched a blanket design with 150 shapes (triangles t and squares s). Eighty-three shapes were blue: 40% of the triangles and 60% of the squares were blue. Write a linear system and find how many triangles and squares were in the design.',
            tip: 'Convert percentages to decimals (40% = 0.4, 60% = 0.6): t + s = 150 and 0.4t + 0.6s = 83. Substitute t = 150 − s!',
            answer: 'Sofia used 115 squares and 35 triangles (check: 0.4(35) + 0.6(115) = 14 + 69 = 83 blue shapes ✓).',
            answerMath: '\\begin{aligned}t + s = 150, &\\quad 0.4t + 0.6s = 83 \\\\ 0.4(150 - s) + 0.6s &= 83 \\implies 60 + 0.2s = 83 \\\\ s &= 115\\text{ squares},\\quad t = 35\\text{ triangles}\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'practice',
      heading: 'Try one yourself · Classify a linear system (7.6 You Try 1c)',
      roadmapLabel: 'Practice · How many solutions?',
      prompt: 'How many solutions does the linear system 2x − 4y = −1 and 3x − 6y = 2 have?',
      practice: {
        skill: 'ch7.sys.count',
        given: '\\begin{cases} 2x - 4y = -1 \\\\ 3x - 6y = 2 \\end{cases}',
        options: [
          { id: 'one', label: 'Exactly one solution (intersecting)' },
          { id: 'none', label: 'No solution (parallel distinct lines)' },
          { id: 'inf', label: 'Infinitely many solutions (coincident lines)' },
        ],
        grader: {
          type: 'multiple-choice',
          expected: 'none',
          correctMsg: 'Spot on! Both have slope m = 1/2, but y-intercepts are 1/4 vs. −1/3, so they are parallel with no solution.',
        },
        hints: [
          'Rewrite both equations into y = mx + b form.',
          'Eq (A): y = (1/2)x + 1/4. Eq (B): y = (1/2)x − 1/3. Same slope, different intercepts!',
        ],
        solution: 'Compare slope and y-intercept in y = mx + b form.',
        solutionMath: '\\begin{aligned}y &= \\tfrac{1}{2}x + \\tfrac{1}{4} \\quad\\text{vs.}\\quad y = \\tfrac{1}{2}x - \\tfrac{1}{3} \\\\ m_1 &= m_2 = \\tfrac{1}{2},\\; b_1 \\neq b_2 \\implies \\text{No solution}\\end{aligned}',
      },
    },
  ],
});
