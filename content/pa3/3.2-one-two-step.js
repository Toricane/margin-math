'use strict';

// Pre-Algebra Foundations · Unit 3 · Lecture 2 — The Balance Scale: Solving 1- & 2-Step Equations
MM.defineLesson({
  id: 'pa3-one-two-step',
  courseId: 'prealg',
  unit: 'pa3',
  chapter: 3,
  lectureNum: 2,
  section: '3.2',
  chapterLabel: 'Unit 3 · Variables & Solving Equations',
  title: 'The Balance Scale: 1- & 2-Step Equations',
  shortTitle: 'Solving 1- & 2-Step Equations',
  tagline: 'Picture an equation as a balanced scale — keep both sides equal as you unwrap x step by step, then plug back in to check!',
  blocks: [
    {
      type: 'beat',
      heading: 'The Golden Rule of Algebra: keep the balance scale level!',
      roadmapLabel: 'Balance scale & 2-step solving',
      spoken: 'Every equation is just a balance scale with an equals sign right in the middle! Whatever you do to the left pan, you MUST do the exact same thing to the right pan so the scale stays perfectly level. Look at our scale on the board: two mystery x boxes plus three unit blocks balance with eleven unit blocks — that is the equation two x plus three equals eleven! Our goal is to get ONE single x box all by itself. First, peel off the loose unit blocks: take three blocks off BOTH pans! Eleven minus three leaves eight blocks, so two x equals eight. Second, split both pans into two equal halves — divide both sides by two! Each mystery x box must weigh exactly four blocks! Check it: two times four is eight, plus three equals eleven!',
      visuals: [
        {
          id: 'pa3-scale-1',
          type: 'balance-scale',
          layout: 'pair',
          title: 'Solving 2x + 3 = 11 on the balance scale',
          stages: [
            { leftX: 2, leftOnes: 3, rightOnes: 11, caption: '2x + 3 = 11', action: 'Balanced scale' },
            { leftX: 2, leftOnes: 0, rightOnes: 8, caption: '2x = 8', action: '−3 from BOTH pans' },
            { leftX: 1, leftOnes: 0, rightOnes: 4, caption: 'x = 4', action: '÷ 2 both pans → x = 4!', solved: true },
          ],
          cues: [
            ['two mystery x boxes plus three unit blocks', 1],
            ['take three blocks off BOTH pans', 2],
            ['divide both sides by two', 3],
          ],
        },
      ],
      breaths: [['so two x equals eight.', 1100]],
      notes: [
        {
          phrase: 'two x plus three equals eleven',
          attachTo: 'pa3-scale-1',
          kind: 'working',
          label: 'Example 1 · Unwrap x in reverse BEDMAS order',
          steps: [
            { phrase: 'two x plus three equals eleven', math: '2x + 3 = 11', tag: 'starting equation' },
            { phrase: 'take three blocks off BOTH pans', math: '2x = 11 - 3 = 8', indent: true, tag: '− 3 both sides' },
            { phrase: 'divide both sides by two', math: 'x = \\frac{8}{2} = 4', indent: true, highlight: true, tag: '÷ 2 both sides' },
          ],
        },
        {
          phrase: 'plus three equals eleven',
          afterClip: true,
          youTry: {
            label: 'You Try · Keep the scale balanced',
            prompt: 'Solve for x and check your answer:  3x + 5 = 20',
            tip: 'Undo +5 first (subtract 5 from both sides), then undo ×3 (divide both sides by 3).',
            answer: '3x = 15, so x = 5. Check: 3(5) + 5 = 20 ✓',
            answerMath: '3x = 15 \\implies x = 5',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Two-step equations with subtraction, division & negatives',
      roadmapLabel: 'Undo subtraction, division & negatives',
      spoken: 'Let us try two trickier two-step equations so you can handle ANY sign or operation! Example two: four x minus seven equals twenty-one. Always undo addition or subtraction FIRST, like unwrapping the outer layer of a gift! To undo minus seven, ADD seven to both sides: four x equals twenty-eight. Now undo multiplying by four by dividing both sides by four: x equals seven! Example three has division AND a negative answer: x divided by three, plus five, equals two. First subtract five from both sides: two minus five drops below zero to negative three! Now we have x over three equals negative three. To undo dividing by three, MULTIPLY both sides by three: x equals negative nine!',
      breaths: [['x equals seven!', 1100]],
      notes: [
        {
          phrase: 'Example two: four x minus seven',
          kind: 'working',
          label: 'Example 2 · Undo −7 first, then ÷ 4',
          steps: [
            { phrase: 'Example two: four x minus seven', math: '4x - 7 = 21', tag: 'outer layer is −7' },
            { phrase: 'ADD seven to both sides', math: '4x = 28', indent: true, tag: '+ 7 both sides' },
            { phrase: 'dividing both sides by four', math: 'x = 7', indent: true, highlight: true, tag: '÷ 4 both sides' },
          ],
        },
        {
          phrase: 'Example three has division',
          kind: 'working',
          label: 'Example 3 · Undo +5 first, then × 3 (negative answer!)',
          steps: [
            { phrase: 'x divided by three, plus five, equals two', math: '\\frac{x}{3} + 5 = 2', tag: 'outer layer is +5' },
            { phrase: 'First subtract five from both sides', math: '\\frac{x}{3} = 2 - 5 = -3', indent: true, tag: '− 5 both sides' },
            { phrase: 'MULTIPLY both sides by three', math: 'x = 3(-3) = -9', indent: true, highlight: true, tag: '× 3 both sides' },
          ],
        },
        {
          phrase: 'x equals negative nine',
          afterClip: true,
          youTry: {
            label: 'You Try · Two-step practice',
            prompt: 'Solve both equations:  (a) 5x − 8 = 17    and    (b) x/4 + 6 = 4',
            tip: 'Undo the + or − number first! In (b), 4 − 6 = −2, then multiply by 4.',
            answer: '(a) 5x = 25 → x = 5;   (b) x/4 = −2 → x = −8.',
            answerMath: '\\text{(a) }x = 5,\\qquad \\text{(b) }x = -8',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Equations with negative coefficients & brackets',
      roadmapLabel: 'Negative coefficients & brackets',
      spoken: 'Watch two more shapes that pop up constantly in Pre-Calculus! Example four: negative two x plus nine equals three. Subtract nine from both sides: three minus nine is negative six, giving negative two x equals negative six. Now divide BOTH sides by NEGATIVE two! Remember Unit 1: negative six divided by negative two equals positive three! Example five has brackets: three times bracket x minus four close bracket equals fifteen. You can either expand first OR divide both sides by three right away! Let us divide by three: fifteen divided by three is five, leaving x minus four equals five. Add four to both sides and x equals nine! Always plug nine back in to verify: nine minus four is five, times three equals fifteen!',
      breaths: [['equals positive three!', 1100]],
      notes: [
        {
          phrase: 'Example four: negative two x plus nine',
          kind: 'working',
          label: 'Example 4 · Dividing by a negative coefficient',
          steps: [
            { phrase: 'Example four: negative two x plus nine', math: '-2x + 9 = 3', tag: 'subtract 9 first' },
            { phrase: 'giving negative two x equals negative six', math: '-2x = -6', indent: true, tag: '3 − 9 = −6' },
            { phrase: 'divide BOTH sides by NEGATIVE two', math: 'x = \\frac{-6}{-2} = 3', indent: true, highlight: true, tag: '÷ (−2) → positive!' },
          ],
        },
        {
          phrase: 'Example five has brackets',
          kind: 'working',
          label: 'Example 5 · Solving with brackets',
          steps: [
            { phrase: 'three times bracket x minus four', math: '3(x - 4) = 15', tag: 'divide by 3 cleanly' },
            { phrase: 'fifteen divided by three is five', math: 'x - 4 = 5', indent: true, tag: '÷ 3 both sides' },
            { phrase: 'Add four to both sides', math: 'x = 9', indent: true, highlight: true, tag: '+ 4 both sides' },
          ],
        },
        {
          phrase: 'times three equals fifteen',
          afterClip: true,
          youTry: {
            label: 'You Try · Negative coefficient & brackets',
            prompt: 'Solve both:  (a) −4x + 7 = 23    and    (b) 2(x + 5) = 18',
            tip: 'In (a), subtract 7 to get −4x = 16, then divide by −4.',
            answer: '(a) x = −4   and   (b) x + 5 = 9 → x = 4.',
            answerMath: '\\text{(a) }x = -4,\\qquad \\text{(b) }x = 4',
          },
        },
      ],
    },
    {
      type: 'practice',
      heading: 'Quick Check · Solve a Two-Step Equation',
      roadmapLabel: 'Practice · Solve −3x + 10 = −11',
      prompt: 'Solve for x and check your answer by plugging it back in:',
      practice: {
        skill: 'pa3.two-step',
        given: '-3x + 10 = -11',
        label: 'x =',
        placeholder: 'e.g. 7',
        grader: {
          type: 'numeric',
          expected: 7,
          tolerance: 0.01,
          correctMsg: 'Spot on! −3x = −21, so x = (−21) ÷ (−3) = 7.',
        },
        hints: [
          'First subtract 10 from both sides: −11 − 10 = −21.',
          'Now divide both sides by −3: (−21) ÷ (−3) = +7.',
        ],
        solution: 'Subtract 10 from both sides, then divide both sides by −3.',
        solutionMath: '-3x = -21 \\implies x = \\frac{-21}{-3} = 7',
      },
    },
  ],
});
