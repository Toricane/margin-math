'use strict';

// Chapter 4 · Lecture 1 · Sections 4.2–4.3 · Irrational Numbers & Mixed/Entire Radicals
MM.defineLesson({
  id: 'ch4-radicals',
  unit: 'ch4',
  lectureNum: 1,
  section: '4.2–4.3',
  chapterLabel: 'Chapter 4 · Sections 4.2–4.3',
  title: 'Irrational Numbers & Radicals',
  shortTitle: 'Irrational Numbers & Radicals',
  tagline: 'Distinguish rational from irrational numbers, order roots on a number line, and convert smoothly between entire and mixed radicals.',
  blocks: [
    {
      type: 'beat',
      heading: 'Section 4.2 · Rational vs. irrational numbers & ordering roots',
      roadmapLabel: '4.2 Ex 1 & 2 · Classifying & plotting roots on a number line',
      spoken: 'A rational number can be written as a fraction of two integers m over n — its decimal either terminates or repeats in a pattern. An irrational number cannot be written as an integer fraction — its decimal goes on forever without repeating. Look at Example one: negative three fifths equals negative zero point six, which terminates, so it is rational. Root fourteen is irrational because fourteen is NOT a perfect square. Cube root of eight twenty sevenths simplifies cleanly to two thirds, or zero point six repeating, so it is rational! In Example two, let us order five radicals on a number line. Notice an odd root of a negative number IS real and negative: cube root of negative five is about negative one point seven zero, placing it farthest left. To estimate cube root of thirteen, sandwich it between cube root of eight equals two and cube root of twenty seven equals three — it is about two point three five, just past fourth root of twenty seven at two point two seven! Finally, square root of nine equals three, and square root of eighteen is about four point two four.',
      breaths: [
        ['so it is rational!', 1400],
        ['placing it farthest left.', 1300],
      ],
      visuals: [
        {
          id: 'nl-42',
          type: 'number-line',
          layout: 'pair',
          title: '4.2 Ex 2 · Ordering Radicals on a Number Line',
          min: -2,
          max: 5,
          points: [
            { val: -1.71, label: '∛(−5)', color: '#d1435b', stage: 1 },
            { val: 2.28, label: '∜27', color: '#2356d4', stage: 2 },
            { val: 2.35, label: '∛13', color: '#b45309', stage: 3 },
            { val: 3.0, label: '√9', color: '#147a56', stage: 3 },
            { val: 4.24, label: '√18', color: '#7c3aed', stage: 4 },
          ],
          badge: '∛(−5) < ∜27 < ∛13 < √9 < √18',
          cues: [
            ['cube root of negative five', 1],
            ['fourth root of twenty seven', 2],
            ['square root of nine equals three', 3],
            ['square root of eighteen', 4],
          ],
        },
      ],
      notes: [
        {
          attachTo: 'nl-42',
          phrase: 'so it is rational!',
          label: '4.2 Ex 1 · Rational vs. Irrational',
          math: '\\begin{aligned}-\\tfrac{3}{5} &= -0.6 \\;(\\text{Rational}) \\\\ \\sqrt{14} &\\;(\\text{Irrational: not a perfect square}) \\\\ \\sqrt[3]{\\tfrac{8}{27}} &= \\tfrac{2}{3} = 0.\\overline{6} \\;(\\text{Rational})\\end{aligned}',
        },
        {
          attachTo: 'nl-42',
          phrase: 'four point two four',
          label: '4.2 Ex 2 · Ordered Least to Greatest',
          math: '\\begin{aligned}\\sqrt[3]{-5} &< \\sqrt[4]{27} < \\sqrt[3]{13} \\\\ &< \\sqrt{9} < \\sqrt{18}\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'square root of eighteen is about four point two four',
          afterClip: true,
          youTry: {
            label: '4.2 You Try · Tell whether each number is rational or irrational & explain',
            prompt: 'Classify each number as rational or irrational, and state your reason (integer fraction / terminating or repeating decimal vs. non-perfect root).',
            math: '\\text{(a) } \\sqrt{\\frac{49}{16}} \\qquad \\text{(b) } \\sqrt[3]{-30} \\qquad \\text{(c) } 1.21',
            tip: 'Check if numerator & denominator are perfect squares in (a), and check if −30 is a perfect cube in (b).',
            answer: '(a) Rational (7/4 = 1.75), (b) Irrational (−30 is not a perfect cube), (c) Rational (terminating decimal).',
            answerMath: '\\begin{aligned}\\text{(a) } \\sqrt{\\tfrac{49}{16}} &= \\tfrac{7}{4} = 1.75 \\;(\\text{Rational}) \\\\ \\text{(b) } \\sqrt[3]{-30} &\\;(\\text{Irrational: not a perfect cube}) \\\\ \\text{(c) } 1.21 &\\;(\\text{Rational: terminating decimal})\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 4.3 · Example 1: entire to mixed radicals (prime factorization)',
      roadmapLabel: '4.3 Ex 1 · Simplify √80, ∛144 & ∜162 by grouping primes',
      spoken: 'An entire radical puts everything inside the root sign, like cube root of one hundred eighty, whereas a mixed radical has a number outside in front, like two root five. Simplifying a radical means converting it from entire to mixed form using the Multiplication Property of Radicals: the n-th root of a times b equals the n-th root of a times the n-th root of b. Strategy one uses prime factorization! Remember: the index of the root tells you how many identical factors form a group that escapes outside. For square root of eighty, eighty equals two times two times two times two times five — two pairs of two escape outside as two times two equals four, leaving five trapped inside: four root five! For cube root of one hundred forty four, the index is three, so we need a TRIPLE: one triple of twos escapes as two, leaving two times three times three equals eighteen inside: two cube root eighteen. For fourth root of one hundred sixty two, four threes escape as three, giving three fourth root two.',
      breaths: [
        ['how many identical factors form a group that escapes outside.', 1350],
        ['four root five!', 1350],
        ['two cube root eighteen.', 1350],
      ],
      notes: [
        {
          phrase: 'Multiplication Property of Radicals',
          label: 'Multiplication Property of Radicals',
          math: '\\sqrt[n]{a \\cdot b} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}',
          highlight: true,
        },
        {
          phrase: 'three fourth root two',
          label: '4.3 Ex 1 · Pull Out Pairs (√), Triples (∛), Quads (∜)',
          math: '\\begin{aligned}\\sqrt{80} &= \\sqrt{(2\\cdot 2)(2\\cdot 2)\\cdot 5} = \\textcolor{#d1435b}{4}\\sqrt{5} \\\\ \\sqrt[3]{144} &= \\sqrt[3]{(2\\cdot 2\\cdot 2)\\cdot 2\\cdot 3\\cdot 3} = \\textcolor{#2356d4}{2}\\sqrt[3]{18} \\\\ \\sqrt[4]{162} &= \\sqrt[4]{2\\cdot(3\\cdot 3\\cdot 3\\cdot 3)} = \\textcolor{#147a56}{3}\\sqrt[4]{2}\\end{aligned}',
        },
        {
          phrase: 'giving three fourth root two',
          afterClip: true,
          youTry: {
            label: '4.3 You Try 1 · Simplify each radical using prime factorization',
            prompt: 'Convert each entire radical into simplest mixed radical form by grouping pairs (√), triples (∛), or quads (∜).',
            math: '\\text{(a) } \\sqrt{63} \\qquad \\text{(b) } \\sqrt[3]{108} \\qquad \\text{(c) } \\sqrt[4]{128}',
            tip: '63 = 3·3·7; 108 = 2·2·3·3·3; 128 = 2⁷ = (2·2·2·2)·2·2·2.',
            answer: '(a) 3√7, (b) 3∛4, and (c) 2∜8.',
            answerMath: '\\begin{aligned}\\text{(a) } \\sqrt{(3\\cdot 3)\\cdot 7} &= 3\\sqrt{7} \\\\ \\text{(b) } \\sqrt[3]{2\\cdot 2\\cdot(3\\cdot 3\\cdot 3)} &= 3\\sqrt[3]{4} \\\\ \\text{(c) } \\sqrt[4]{(2^4)\\cdot 2^3} &= 2\\sqrt[4]{8}\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 4.3 · Example 2: greatest perfect-power shortcut',
      roadmapLabel: '4.3 Ex 2 · Spot the largest perfect power factor',
      spoken: 'Strategy two is even faster when you recognize perfect squares, cubes, and fourth powers! Instead of writing a full prime tree, ask: what is the GREATEST perfect power that divides cleanly into the radicand? For cube root of forty, list the factors of forty and spot eight, which is two cubed! Split cube root of forty into cube root of eight times cube root of five, which simplifies instantly to two cube root five. For fourth root of thirty two, spot sixteen, which is two to the fourth! Split fourth root of thirty two into fourth root of sixteen times fourth root of two, giving two fourth root two.',
      breaths: [
        ['two cube root five.', 1350],
      ],
      notes: [
        {
          phrase: 'two fourth root two',
          label: '4.3 Ex 2 · Split Out Greatest Perfect Cube / Fourth Power',
          math: '\\begin{aligned}\\sqrt[3]{40} &= \\sqrt[3]{8} \\cdot \\sqrt[3]{5} = 2\\sqrt[3]{5} \\\\ \\sqrt[4]{32} &= \\sqrt[4]{16} \\cdot \\sqrt[4]{2} = 2\\sqrt[4]{2}\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'giving two fourth root two',
          afterClip: true,
          youTry: {
            label: '4.3 You Try 2 · Simplify each radical (careful — check if one is already simplest!)',
            prompt: 'Look for the greatest perfect-power factor of each radicand. If no perfect power greater than 1 divides it, explain why it cannot be simplified.',
            math: '\\text{(a) } \\sqrt{26} \\qquad\\qquad \\text{(b) } \\sqrt[4]{48}',
            tip: 'List factors of 26 (1, 2, 13, 26) and factors of 48 (look for 16 = 2⁴!).',
            answer: '√26 cannot be simplified (no perfect-square factor > 1); ∜48 = 2∜3.',
            answerMath: '\\begin{aligned}\\text{(a) } \\sqrt{26} &: \\text{ factors } 1, 2, 13, 26 \\text{ (no perfect square)} \\implies \\sqrt{26} \\\\ \\text{(b) } \\sqrt[4]{48} &= \\sqrt[4]{16} \\cdot \\sqrt[4]{3} = 2\\sqrt[4]{3}\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 4.3 · Example 3: mixed radicals back to entire radicals',
      roadmapLabel: '4.3 Ex 3 · Convert 4√3, 3∛2 & 2⁵√2 into entire radicals',
      spoken: 'To go backwards — turning a mixed radical into an entire radical — simply raise the outside coefficient to the power of the root index before multiplying it inside! Why? Because four equals the square root of four squared, so four root three equals square root of four squared times three, which is square root of forty eight. For three cube root two, three enters a cube root as three cubed, twenty seven, times two equals cube root of fifty four. And for two fifth root two, two enters a fifth root as two to the fifth, thirty two, times two equals fifth root of sixty four.',
      breaths: [
        ['square root of forty eight.', 1300],
        ['cube root of fifty four.', 1300],
      ],
      notes: [
        {
          phrase: 'fifth root of sixty four',
          label: '4.3 Ex 3 · Raise Outside Number to the Root Index',
          math: '\\begin{aligned}4\\sqrt{3} &= \\sqrt{4^2 \\cdot 3} = \\sqrt{48} \\\\ 3\\sqrt[3]{2} &= \\sqrt[3]{3^3 \\cdot 2} = \\sqrt[3]{54} \\\\ 2\\sqrt[5]{2} &= \\sqrt[5]{2^5 \\cdot 2} = \\sqrt[5]{64}\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'equals fifth root of sixty four',
          afterClip: true,
          youTry: {
            label: '4.3 You Try 3 · Write each mixed radical as an entire radical',
            prompt: 'Move the outside coefficient back inside each radical by raising it to the matching root index.',
            math: '\\text{(a) } 7\\sqrt{3} \\qquad \\text{(b) } 2\\sqrt[3]{4} \\qquad \\text{(c) } 2\\sqrt[5]{3}',
            tip: '7 enters √ as 7² = 49; 2 enters ∛ as 2³ = 8; 2 enters ⁵√ as 2⁵ = 32.',
            answer: '(a) √147, (b) ∛32, and (c) ⁵√96.',
            answerMath: '\\begin{aligned}\\text{(a) } \\sqrt{7^2 \\cdot 3} &= \\sqrt{147} \\\\ \\text{(b) } \\sqrt[3]{2^3 \\cdot 4} &= \\sqrt[3]{32} \\\\ \\text{(c) } \\sqrt[5]{2^5 \\cdot 3} &= \\sqrt[5]{96}\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'practice',
      heading: 'Try one yourself · Simplify an entire radical',
      roadmapLabel: 'Practice · Simplify √112',
      prompt: 'Write √112 in simplest mixed radical form (enter using √, e.g. 4√7).',
      practice: {
        skill: 'ch4.rad.simplify',
        given: '\\sqrt{112}',
        label: 'Simplified mixed radical',
        placeholder: 'e.g. 4√7',
        chips: ['√'],
        grader: {
          type: 'radical',
          expected: '4√7',
          correctMsg: 'Spot on! 112 = 16 × 7, so √112 = √16 · √7 = 4√7.',
        },
        hints: [
          'What is the largest perfect square dividing 112? Try 16: 112 ÷ 16 = 7!',
          '√112 = √16 · √7 = 4√7.',
        ],
        solution: 'Split 112 into 16 × 7 and take √16 = 4 outside.',
        solutionMath: '\\sqrt{112} = \\sqrt{16 \\cdot 7} = 4\\sqrt{7}',
      },
    },
  ],
});
