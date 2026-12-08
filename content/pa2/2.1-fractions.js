'use strict';

// Pre-Algebra Foundations · Unit 2 · Lecture 1 — Equivalent Fractions, Simplifying & Signs
MM.defineLesson({
  id: 'pa2-fractions',
  courseId: 'prealg',
  unit: 'pa2',
  chapter: 2,
  lectureNum: 1,
  section: '2.1',
  chapterLabel: 'Unit 2 · Fractions, Ratios & Percents',
  title: 'Equivalent Fractions, Simplifying & Signs',
  shortTitle: 'Simplifying & Signed Fractions',
  tagline: 'See equivalent fractions visually with fraction strips, simplify to lowest terms fast, and keep negative signs crystal clear.',
  blocks: [
    {
      type: 'beat',
      heading: 'Why 2/3, 4/6, and 8/12 are the exact same amount',
      roadmapLabel: 'Visual fraction strips & equivalence',
      spoken: 'Welcome to Unit 2! Fractions show up everywhere in Pre-Calculus — slopes, ratios, and exponents — so let us make them feel effortless. Look at the fraction strips on the board. The top bar is cut into three equal slices with two shaded: two thirds. Now cut every slice in half so there are six slices and four are shaded: four sixths. Cut every slice in half again and you get eight twelfths! Notice the shaded length NEVER changed! Multiplying or dividing both the numerator and denominator by the exact same number keeps the value identical because you are really just multiplying by one.',
      visuals: [
        {
          id: 'pa2-fbars',
          type: 'fraction-bars',
          layout: 'pair',
          title: 'Same shaded length: 2/3 = 4/6 = 8/12',
          badge: 'Equivalent Fractions',
          rows: [
            { label: '2/3', parts: 3, shaded: 2, note: 'Original', stage: 1 },
            { label: '4/6', parts: 6, shaded: 4, note: '× 2 top & bottom', stage: 2 },
            { label: '8/12', parts: 12, shaded: 8, color: 'emerald', note: '× 4 top & bottom', stage: 3 },
          ],
          cues: [
            ['top bar is cut into three equal slices', 1],
            ['four sixths', 2],
            ['eight twelfths', 3],
          ],
        },
      ],
      breaths: [['NEVER changed!', 1100]],
      notes: [
        {
          phrase: 'Multiplying or dividing both',
          attachTo: 'pa2-fbars',
          kind: 'working',
          label: 'Scaling a fraction up or down',
          steps: [
            { phrase: 'Multiplying or dividing both', math: '\\frac{2}{3} = \\frac{2 \\times 2}{3 \\times 2} = \\frac{4}{6}', tag: '× 2 top & bottom' },
            { phrase: 'multiplying by one', math: '\\frac{2}{3} = \\frac{2 \\times 4}{3 \\times 4} = \\frac{8}{12}', highlight: true, tag: 'same value!' },
          ],
        },
        {
          phrase: 'just multiplying by one',
          afterClip: true,
          youTry: {
            label: 'You Try · Build equivalent fractions',
            prompt: 'Fill in the missing number to make each pair equivalent:  (a) 3/5 = ?/20    and    (b) 4/7 = 12/?',
            tip: 'Ask: what did we multiply the known part by? Do the exact same multiplication on the other part!',
            answer: '(a) 5 × 4 = 20, so 3 × 4 = 12;  (b) 4 × 3 = 12, so 7 × 3 = 21.',
            answerMath: '\\text{(a) }\\frac{3}{5} = \\frac{12}{20},\\qquad \\text{(b) }\\frac{4}{7} = \\frac{12}{21}',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Simplifying fractions to lowest terms (two unique examples)',
      roadmapLabel: 'Reducing to lowest terms',
      spoken: 'Going in reverse — making the numbers smaller — is called simplifying to lowest terms. Just divide both top and bottom by their greatest common factor! Example one: simplify eighteen over twenty-four. Both eighteen and twenty-four divide cleanly by six! Eighteen divided by six is three, and twenty-four divided by six is four, giving three fourths. What if you do not spot the biggest factor right away? That is totally fine! In Example two, simplify twenty-eight over forty-two. Both are even, so divide by two first to get fourteen over twenty-one. Now spot that both divide by seven! Fourteen divided by seven is two, and twenty-one divided by seven is three: two thirds!',
      breaths: [['giving three fourths.', 1100]],
      notes: [
        {
          phrase: 'Example one: simplify eighteen over twenty-four',
          kind: 'working',
          label: 'Example 1 · Divide by the GCF in one step',
          steps: [
            { phrase: 'Example one: simplify eighteen over twenty-four', math: '\\frac{18}{24}', tag: 'GCF of 18 & 24 is 6' },
            { phrase: 'Eighteen divided by six is three', math: '= \\frac{18 \\div 6}{24 \\div 6} = \\frac{3}{4}', indent: true, highlight: true, tag: 'lowest terms' },
          ],
        },
        {
          phrase: 'Example two, simplify twenty-eight over forty-two',
          kind: 'working',
          label: 'Example 2 · Stepping down in two easy stages',
          steps: [
            { phrase: 'Example two, simplify twenty-eight over forty-two', math: '\\frac{28}{42}', tag: 'both even → ÷ 2' },
            { phrase: 'get fourteen over twenty-one', math: '= \\frac{14}{21}', indent: true, tag: 'both divide by 7' },
            { phrase: 'two thirds', math: '= \\frac{2}{3}', indent: true, highlight: true, tag: 'lowest terms!' },
          ],
        },
        {
          phrase: 'two thirds',
          afterClip: true,
          youTry: {
            label: 'You Try · Reduce to lowest terms',
            prompt: 'Simplify both fractions completely:  (a) 15/25    and    (b) 24/36',
            tip: 'For 15/25 divide by 5; for 24/36 divide by 12 (or divide by 2, then 2, then 3).',
            answer: '(a) 3/5  and  (b) 2/3.',
            answerMath: '\\text{(a) }\\frac{15}{25} = \\frac{3}{5},\\qquad \\text{(b) }\\frac{24}{36} = \\frac{2}{3}',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Where does the negative sign go in a fraction?',
      roadmapLabel: 'Signed fractions & canceling negatives',
      spoken: 'Because a fraction bar simply means division, negative signs follow our exact division rules from Unit 1! Watch Example three: negative nine over twelve, nine over negative twelve, and negative in front of nine over twelve are ALL the exact same number! They all simplify to negative three fourths — usually we put the single minus sign neatly in front or on top. Now watch Example four: negative ten over negative fifteen! Here BOTH the top and bottom are negative. Just like negative ten divided by negative fifteen, the two minus signs cancel out to give positive two thirds!',
      breaths: [['in front or on top.', 1100]],
      notes: [
        {
          phrase: 'Watch Example three: negative nine over twelve',
          kind: 'working',
          label: 'Example 3 · One negative sign anywhere = negative fraction',
          steps: [
            { phrase: 'Watch Example three: negative nine over twelve', math: '\\frac{-9}{12} = \\frac{9}{-12} = -\\frac{9}{12}', tag: 'all three are equal' },
            { phrase: 'negative three fourths', math: '= -\\frac{3}{4}', indent: true, highlight: true, tag: '÷ 3 top & bottom' },
          ],
        },
        {
          phrase: 'Example four: negative ten over negative fifteen',
          kind: 'working',
          label: 'Example 4 · Two negative signs cancel to positive!',
          steps: [
            { phrase: 'Example four: negative ten over negative fifteen', math: '\\frac{-10}{-15}', tag: 'neg ÷ neg = pos' },
            { phrase: 'positive two thirds', math: '= +\\frac{10}{15} = \\frac{2}{3}', indent: true, highlight: true, tag: '÷ 5 top & bottom' },
          ],
        },
        {
          phrase: 'positive two thirds',
          afterClip: true,
          youTry: {
            label: 'You Try · Signed fractions',
            prompt: 'Write each in simplest form:  (a) 14 / (−21)    and    (b) (−16) / (−20)',
            tip: 'One minus sign stays negative; two minus signs cancel to positive.',
            answer: '(a) −2/3  and  (b) +4/5.',
            answerMath: '\\text{(a) }-\\frac{2}{3},\\qquad \\text{(b) }\\frac{4}{5}',
          },
        },
      ],
    },
    {
      type: 'practice',
      heading: 'Quick Check · Simplify a Signed Fraction',
      roadmapLabel: 'Practice · Simplify −18 / −30',
      prompt: 'Simplify the fraction completely to lowest terms (watch the signs!):',
      practice: {
        skill: 'pa2.simplify',
        given: '\\frac{-18}{-30}',
        label: 'Simplified fraction',
        placeholder: 'e.g. 3/5',
        grader: {
          type: 'fraction',
          numerator: 3,
          denominator: 5,
          correctMsg: 'Spot on! Both negatives cancel and dividing by 6 gives 3/5.',
        },
        hints: [
          'Two negatives (top and bottom) cancel to make the fraction positive.',
          'Divide both 18 and 30 by their GCF, 6: 18 ÷ 6 = 3 and 30 ÷ 6 = 5.',
        ],
        solution: 'Cancel the two negative signs and divide numerator & denominator by 6.',
        solutionMath: '\\frac{-18}{-30} = \\frac{18}{30} = \\frac{3}{5}',
      },
    },
  ],
});
