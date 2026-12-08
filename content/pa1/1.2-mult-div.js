'use strict';

// Pre-Algebra Foundations · Unit 1 · Lecture 2 — Multiplying & Dividing Negatives
MM.defineLesson({
  id: 'pa1-mult-div',
  courseId: 'prealg',
  unit: 'pa1',
  chapter: 1,
  lectureNum: 2,
  section: '1.2',
  chapterLabel: 'Unit 1 · Negative Numbers & BEDMAS',
  title: 'Multiplying & Dividing Negatives',
  shortTitle: 'Multiplying & Dividing Negatives',
  tagline: 'Discover the simple pattern behind why two negatives multiply to a positive — and never mix up adding signs with multiplying signs.',
  blocks: [
    {
      type: 'beat',
      heading: 'Why does negative × negative equal positive?',
      roadmapLabel: 'Pattern proof of sign rules',
      spoken: 'Everyone tells you that a negative times a negative equals a positive, but WHY is that true? Let us discover it with a simple pattern! First, positive times negative is just repeated addition: three times negative two means three groups of negative two, which is negative six. Two times negative two is negative four. One times negative two is negative two. Zero times negative two is zero. Look at the answers going down: negative six, negative four, negative two, zero — every single step goes UP by two! So what MUST come next when we keep stepping down to negative one times negative two? Add two to zero and you get positive two! And negative two times negative two adds two more to give positive four! The pattern proves it!',
      breaths: [
        ['every single step goes UP by two!', 1200],
      ],
      notes: [
        {
          phrase: 'three times negative two',
          kind: 'working',
          label: 'Pattern Proof · Watch the answers climb by +2',
          steps: [
            { phrase: 'three times negative two', math: '3 \\times (-2) = -6', tag: '3 groups of −2' },
            { phrase: 'Two times negative two', math: '2 \\times (-2) = -4', tag: '+2 higher' },
            { phrase: 'One times negative two', math: '1 \\times (-2) = -2', tag: '+2 higher' },
            { phrase: 'Zero times negative two', math: '0 \\times (-2) = 0', tag: '+2 higher' },
            { phrase: 'negative one times negative two', math: '(-1) \\times (-2) = +2', highlight: true, tag: '+2 higher → positive!' },
            { phrase: 'negative two times negative two', math: '(-2) \\times (-2) = +4', highlight: true, tag: 'neg × neg = pos!' },
          ],
        },
        {
          phrase: 'The pattern proves it',
          afterClip: true,
          youTry: {
            label: 'You Try · Sign patterns',
            prompt: 'Compute:  (a) 4 × (−7)    (b) (−5) × (−6)    (c) (−9) × 3',
            tip: 'Same signs (+·+ or −·−) give positive; different signs (+·− or −·+) give negative.',
            answer: '(a) −28,  (b) +30,  and  (c) −27.',
            answerMath: '\\text{(a) }-28,\\qquad \\text{(b) }+30,\\qquad \\text{(c) }-27',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Dividing negatives & multiplying chains of 3+ numbers',
      roadmapLabel: 'Division & counting negative signs',
      spoken: 'Because division is just multiplication in reverse, it follows the EXACT same sign rule! Same signs give a positive answer; different signs give a negative answer. Example two: negative thirty-six divided by positive nine has different signs, so the answer is negative four. Example three: negative forty-two divided by negative six has matching negative signs, so they cancel and give positive seven! Now what if you multiply THREE or more numbers, like negative two times negative three times negative five? Just count the minus signs! Two negatives pair up into a positive — negative two times negative three is positive six — and one leftover negative turns six times negative five into negative thirty. Even number of negatives → positive; odd number of negatives → negative!',
      breaths: [
        ['give positive seven!', 1050],
      ],
      notes: [
        {
          phrase: 'Example two: negative thirty-six',
          kind: 'working',
          label: 'Examples 2 & 3 · Dividing signed numbers',
          steps: [
            { phrase: 'Example two: negative thirty-six', math: '\\frac{-36}{9} = -4', tag: 'different signs → −' },
            { phrase: 'Example three: negative forty-two', math: '\\frac{-42}{-6} = +7', highlight: true, tag: 'same signs → +' },
          ],
        },
        {
          phrase: 'multiply THREE or more numbers',
          kind: 'working',
          label: 'Example 4 · Multiplying 3 factors',
          steps: [
            { phrase: 'negative two times negative three times negative five', math: '(-2)(-3)(-5)', tag: '3 negatives (odd!)' },
            { phrase: 'negative two times negative three is positive six', math: '= (+6)(-5)', indent: true, tag: 'first pair makes +6' },
            { phrase: 'into negative thirty', math: '= -30', indent: true, highlight: true, tag: 'odd negatives → −' },
          ],
        },
        {
          phrase: 'odd number of negatives',
          afterClip: true,
          youTry: {
            label: 'You Try · Division & 3-factor products',
            prompt: 'Evaluate:  (a) (−56) ÷ (−8)    (b) 45 ÷ (−5)    (c) (−2)(−4)(−3)',
            tip: 'Count the negative signs in (c): three negatives is odd, so the final product is negative.',
            answer: '(a) +7,  (b) −9,  and  (c) (+8)(−3) = −24.',
            answerMath: '\\text{(a) }7,\\qquad \\text{(b) }-9,\\qquad \\text{(c) }-24',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'The #1 mix-up: adding vs. multiplying two negatives',
      roadmapLabel: 'Adding vs. multiplying trap',
      spoken: 'Before we leave this lesson, let us crush the number-one mistake even high school students make! Compare negative five PLUS negative three against negative five TIMES negative three. When there is a PLUS sign between them, you are walking on the number line: five steps left, plus three more steps left equals negative eight — adding two negatives stays negative! When brackets sit side by side with NO plus or minus between them, like open bracket negative five close bracket open bracket negative three close bracket, that means MULTIPLY — and two negatives multiply to positive fifteen! Always check the operation between the numbers first!',
      breaths: [['stays negative!', 1100]],
      notes: [
        {
          phrase: 'Compare negative five PLUS negative three',
          kind: 'working',
          label: 'Side-by-side trap check',
          steps: [
            { phrase: 'five steps left, plus three more steps left', math: '(-5) + (-3) = -8', tag: 'ADD → stays negative' },
            { phrase: 'two negatives multiply to positive fifteen', math: '(-5)(-3) = +15', highlight: true, tag: 'MULTIPLY → flips positive' },
          ],
        },
        {
          phrase: 'Always check the operation',
          kind: 'callout',
          eyebrow: 'Golden habit',
          body: 'Look between the brackets! <strong>(−5) + (−3)</strong> is walking left (<strong>−8</strong>). <strong>(−5)(−3)</strong> touching with no sign means multiply (<strong>+15</strong>).',
        },
        {
          phrase: 'operation between the numbers first',
          afterClip: true,
          youTry: {
            label: 'You Try · Spot the operation!',
            prompt: 'Evaluate carefully:  (a) (−7) + (−4)    (b) (−7)(−4)    (c) (−7) − (−4)',
            tip: '(a) is addition, (b) is multiplication, and (c) is subtracting a negative (−7 + 4).',
            answer: '(a) −11,  (b) +28,  and  (c) −7 + 4 = −3.',
            answerMath: '\\text{(a) }-11,\\qquad \\text{(b) }+28,\\qquad \\text{(c) }-3',
          },
        },
      ],
    },
    {
      type: 'practice',
      heading: 'Quick Check · Multiply & Divide Negatives',
      roadmapLabel: 'Practice · (−3)(−4)(−5) ÷ 6',
      prompt: 'Evaluate carefully — watch the number of negative signs:',
      practice: {
        skill: 'pa1.mult-div',
        given: '\\frac{(-3)(-4)(-5)}{6}',
        label: 'Your answer',
        placeholder: 'e.g. -10',
        grader: {
          type: 'numeric',
          expected: -10,
          tolerance: 0.01,
          correctMsg: 'Nailed it! Top is (−3)(−4)(−5) = −60, and −60 ÷ 6 = −10.',
        },
        hints: [
          'First multiply the top: (−3)(−4) = +12, then 12 × (−5) = −60.',
          'Now divide −60 by +6: different signs give −10.',
        ],
        solution: 'Multiply the numerator to get −60, then divide by 6.',
        solutionMath: '\\frac{(-3)(-4)(-5)}{6} = \\frac{-60}{6} = -10',
      },
    },
  ],
});
