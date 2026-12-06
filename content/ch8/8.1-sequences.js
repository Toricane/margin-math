'use strict';

// Chapter 8 · Lecture 1 · Section 8.1 · Arithmetic Sequences
MM.defineLesson({
  id: 'ch8-sequences',
  unit: 'ch8',
  lectureNum: 1,
  section: '8.1',
  chapterLabel: 'Chapter 8 · Section 8.1',
  title: 'Arithmetic Sequences',
  shortTitle: 'Arithmetic Sequences',
  tagline: 'Spot constant common differences, see why n − 1 hops build the general term formula, solve two-term puzzles, and test periodic events.',
  blocks: [
    {
      type: 'beat',
      heading: 'Common difference & why the formula uses (n − 1)',
      roadmapLabel: '8.1 Intro · NWT plates & deriving tₙ = t₁ + d(n − 1)',
      spoken: 'An arithmetic sequence is an ordered list of numbers where you add the EXACT same constant — called the common difference d — to get from each term to the next! You can always find d by subtracting any term minus the one right before it: t two minus t one. Look at the Northwest Territories license plates eleven, blank, blank, thirty five: three equal jumps cover twenty four, so each jump is plus eight, filling in nineteen and twenty seven! Now look at the sequence three, seven, eleven, fifteen, nineteen, twenty three — first term t one is three, common difference d is plus four. Why does the general term formula have n minus one instead of n? Count the hops to reach the fifth term nineteen! From term one to term two is hop one, to term three is hop two, to term four is hop three, and to term five is hop four — only FOUR hops to reach term FIVE! That is why term n ALWAYS starts at t one and adds n minus one jumps of d: t n equals t one plus d times n minus one.',
      breaths: [
        ['nineteen and twenty seven!', 1350],
        ['only FOUR hops to reach term FIVE!', 1350],
      ],
      visuals: [
        {
          id: 'seq-hops',
          type: 'sequence-hops',
          layout: 'pair',
          title: '8.1 Intro · 4 Hops (+4 each) Reach Term 5 (t₅ = 19)',
          terms: [3, 7, 11, 15, 19],
          diff: 4,
          badge: 'tₙ = 3 + 4(n − 1)',
          cues: [
            ['three, seven, eleven, fifteen, nineteen', 1],
            ['common difference d is plus four', 2],
            ['only FOUR hops to reach term FIVE', 3],
            ['t one plus d times n minus one', 4],
          ],
        },
      ],
      notes: [
        {
          attachTo: 'seq-hops',
          phrase: 't one plus d times n minus one',
          label: 'General Term of an Arithmetic Sequence',
          math: '\\begin{aligned}t_n &= t_1 + d(n - 1), \\qquad d = t_2 - t_1 \\\\ t_5 &= 3 + 4(5 - 1) = 3 + 16 = 19\\;\\checkmark\\end{aligned}',
          highlight: true,
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Example 1: finding t₂₀ vs. finding which term equals 212',
      roadmapLabel: '8.1 Ex 1 · Both directions on −3, 2, 7, 12, …',
      spoken: 'Just like function notation, arithmetic sequence questions go in TWO directions! Look at Example one: negative three, two, seven, twelve, and so on. First identify your two ingredients: t one equals negative three, and d equals two minus negative three, which is positive five. Part A asks for t twenty — here you KNOW the position n equals twenty, so plug twenty into the formula: negative three plus five times twenty minus one is negative three plus five times nineteen, which is negative three plus ninety five, giving ninety two! Part B reverses it: WHICH term has the value two hundred twelve? Here you KNOW the term value t n equals two hundred twelve, and you must solve for n! Write two twelve equals negative three plus five times n minus one. Distribute five to get five n minus five, combine negative three and negative five to get negative eight, add eight to both sides to get two twenty equals five n, and divide by five to find n equals forty four — the forty fourth term!',
      breaths: [
        ['giving ninety two!', 1400],
        ['you must solve for n!', 1250],
      ],
      visuals: [
        {
          id: 'seq-ex1',
          type: 'sequence-hops',
          layout: 'pair',
          title: '8.1 Ex 1 · Sequence −3, 2, 7, 12, … (d = +5)',
          terms: [-3, 2, 7, 12, 17],
          diff: 5,
          badge: 't₁ = −3 · d = +5',
          cues: [
            ['t one equals negative three', 1],
            ['positive five', 2],
            ['giving ninety two', 3],
            ['forty fourth term', 4],
          ],
        },
      ],
      notes: [
        {
          attachTo: 'seq-ex1',
          phrase: 'giving ninety two',
          label: 'Part a · Given Position n = 20 → Find Value t₂₀',
          math: '\\begin{aligned}t_{20} &= -3 + 5(20 - 1) \\\\ &= -3 + 5(19) = -3 + 95 = 92\\end{aligned}',
        },
        {
          attachTo: 'seq-ex1',
          phrase: 'forty fourth term',
          label: 'Part b · Given Value tₙ = 212 → Solve for n',
          math: '\\begin{aligned}212 &= -3 + 5(n - 1) \\\\ 212 &= -3 + 5n - 5 = -8 + 5n \\\\ 220 &= 5n \\implies n = 44\\; (t_{44} = 212)\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'the forty fourth term!',
          afterClip: true,
          youTry: {
            label: '8.1 You Try (Margin) · Same sequence −3, 2, 7, 12, …',
            prompt: 'Using the arithmetic sequence −3, 2, 7, 12, … (t₁ = −3, d = 5): (a) Determine t₃₅. (b) Which term has the value 77?',
            tip: 'For (a), plug n = 35 into −3 + 5(n − 1). For (b), set 77 = −3 + 5(n − 1) and solve for n!',
            answer: '(a) t₃₅ = 167, and (b) n = 17 (the 17th term, t₁₇ = 77).',
            answerMath: '\\begin{aligned}\\text{(a) } t_{35} &= -3 + 5(35 - 1) = -3 + 170 = 167 \\\\ \\text{(b) } 77 &= -3 + 5n - 5 \\implies 85 = 5n \\implies n = 17\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Examples 2 & 3: two-term puzzles & periodic comets',
      roadmapLabel: '8.1 Ex 2 & 3 · Find t₁ from t₃ & t₈ + Kojima vs. Halley comets',
      spoken: 'What if you are NOT given the first term t one? In Example two, we only know t three equals four and t eight equals thirty four. Write both using our formula: four equals t one plus two d, and thirty four equals t one plus seven d! Look familiar? That is a Chapter seven linear system — subtract equation B from equation A and t one vanishes immediately: negative thirty equals negative five d, so d equals six! Plug d equals six back into four equals t one plus twelve to find t one equals negative eight! Now look at Example three, periodic comets: Comet Kojima appears every seven years starting from two thousand seven, while Halley’s Comet appears every seventy six years starting from nineteen eighty six. Will either appear in the year three thousand forty three? Set t n equal to three thousand forty three and solve for n — remember, a term position n MUST be a positive WHOLE number! Kojima gives n equals one hundred forty nine — an exact whole number, so YES! Halley gives fourteen point nine one — NOT a whole number, so Halley will NOT appear in three thousand forty three!',
      breaths: [
        ['t one equals negative eight!', 1450],
        ['MUST be a positive WHOLE number!', 1300],
      ],
      notes: [
        {
          phrase: 't one equals negative eight',
          label: '8.1 Ex 2 · Eliminate t₁ to Find d, Then Back-Sub',
          math: '\\begin{aligned}(4 = t_1 + 2d) &- (34 = t_1 + 7d) \\implies -30 = -5d \\implies d = 6 \\\\ 4 &= t_1 + 2(6) \\implies t_1 = -8\\end{aligned}',
        },
        {
          phrase: 'NOT appear in three thousand forty three',
          label: '8.1 Ex 3 · Must Get a Whole Number n!',
          math: '\\begin{aligned}\\text{Kojima: } 3043 &= 2007 + 7(n-1) \\implies n = 149\\;(\\text{whole }\\checkmark) \\\\ \\text{Halley: } 3043 &= 1986 + 76(n-1) \\implies n \\approx 14.91\\;(\\text{not whole }\\times)\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'Halley will NOT appear in three thousand forty three!',
          afterClip: true,
          youTry: {
            label: '8.1 You Try (Practice #3 & #4a) · Decreasing sequences & two-term puzzles',
            prompt: '(a) For the decreasing arithmetic sequence −8, −11, −14, …, write a rule for tₙ and find the 17th term t₁₇. (b) Given t₄ = −5 and t₉ = −20, find d and t₁.',
            tip: 'Watch the negative common difference d = −11 − (−8) = −3! In (b), 5 hops from t₄ to t₉ drop by −15.',
            answer: '(a) tₙ = −8 − 3(n − 1), t₁₇ = −56; (b) d = −3 and t₁ = 4.',
            answerMath: '\\begin{aligned}\\text{(a) } t_{17} &= -8 + (-3)(17 - 1) = -8 - 48 = -56 \\\\ \\text{(b) } (-5 &= t_1 + 3d) - (-20 = t_1 + 8d) \\implies 15 = -5d \\implies d = -3 \\\\ -5 &= t_1 + 3(-3) \\implies t_1 = 4\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'practice',
      heading: 'Try one yourself · Solve for term position n (8.1 #4b)',
      roadmapLabel: 'Practice · Find n when t₁ = 3, d = 4, tₙ = 59',
      prompt: 'An arithmetic sequence has first term t₁ = 3 and common difference d = 4. Which term number n has the value tₙ = 59?',
      practice: {
        skill: 'ch8.seq.findn',
        given: 't_1 = 3, \\quad d = 4, \\quad t_n = 59',
        label: 'Term number n',
        placeholder: 'e.g. 15',
        chips: [],
        grader: {
          type: 'numeric',
          expected: 15,
          correctMsg: 'Spot on! 59 = 3 + 4(n − 1) → 56 = 4(n − 1) → n − 1 = 14 → n = 15.',
        },
        hints: [
          'Substitute into tₙ = t₁ + d(n − 1): 59 = 3 + 4(n − 1).',
          'Subtract 3 to get 56 = 4(n − 1), divide by 4 to get 14 = n − 1, then add 1!',
        ],
        solution: 'Substitute into tₙ = t₁ + d(n − 1) and solve for n.',
        solutionMath: '59 = 3 + 4(n - 1) \\implies 56 = 4(n - 1) \\implies n - 1 = 14 \\implies n = 15',
      },
    },
  ],
});
