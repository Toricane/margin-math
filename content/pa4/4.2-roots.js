'use strict';

// Pre-Algebra Foundations · Unit 4 · Lecture 2 — Perfect Squares, Cubes & Roots
MM.defineLesson({
  id: 'pa4-roots',
  courseId: 'prealg',
  unit: 'pa4',
  chapter: 4,
  lectureNum: 2,
  section: '4.2',
  chapterLabel: 'Unit 4 · Powers, Roots & Right Triangles',
  title: 'Perfect Squares, Cubes & Roots',
  shortTitle: 'Squares, Cubes & Roots',
  tagline: 'Picture square roots as finding the side of a square tile, cube roots as finding the edge of a block, and estimate any root in your head!',
  blocks: [
    {
      type: 'beat',
      heading: 'Perfect squares & square roots (side length of a square!)',
      roadmapLabel: 'Square tiles & square roots',
      spoken: 'Why are numbers like nine, sixteen, and twenty-five called PERFECT SQUARES? Because you can arrange that exact number of little tiles into a perfect square! A four-by-four square uses sixteen tiles, so four squared equals sixteen. Taking the SQUARE ROOT simply asks the reverse question: if a square has area thirty-six tiles, how long is ONE side? Since six times six is thirty-six, the square root of thirty-six equals six! Memorizing the first twelve perfect squares — one, four, nine, sixteen, twenty-five, thirty-six, forty-nine, sixty-four, eighty-one, one hundred, one twenty-one, and one forty-four — makes Grade 10 radicals super fast!',
      breaths: [['square root of thirty-six equals six!', 1100]],
      notes: [
        {
          phrase: 'area thirty-six tiles',
          kind: 'working',
          label: 'Square root = reverse of squaring (find the side length)',
          steps: [
            { phrase: 'four squared equals sixteen', math: '4^2 = 16 \\iff \\sqrt{16} = 4', tag: '4×4 square tile' },
            { phrase: 'square root of thirty-six equals six', math: '\\sqrt{36} = 6,\\qquad \\sqrt{121} = 11', highlight: true, tag: '6² = 36, 11² = 121' },
          ],
        },
        {
          phrase: 'Memorizing the first twelve perfect squares',
          kind: 'callout',
          eyebrow: 'The 12 Golden Perfect Squares',
          body: '<strong>1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144</strong> — learn to spot these instantly!',
        },
        {
          phrase: 'super fast',
          afterClip: true,
          youTry: {
            label: 'You Try · Square roots',
            prompt: 'Evaluate:  (a) √49    (b) √100    (c) √144    (d) √25 + √9',
            tip: 'Ask: what whole number multiplied by itself gives the number inside √?',
            answer: '(a) 7,  (b) 10,  (c) 12,  and  (d) 5 + 3 = 8.',
            answerMath: '\\text{(a) }7,\\quad \\text{(b) }10,\\quad \\text{(c) }12,\\quad \\text{(d) }5 + 3 = 8',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Perfect cubes & cube roots (even with negatives!)',
      roadmapLabel: 'Cube blocks & negative cube roots',
      spoken: 'Now go 3D! A cube that is three blocks wide, three blocks deep, and three blocks tall holds three times three times three equals twenty-seven blocks! So the CUBE ROOT — written with a little three in the corner — asks: what number multiplied by itself THREE times gives twenty-seven? Three! Look at the first five perfect cubes: one cubed is one, two cubed is eight, three cubed is twenty-seven, four cubed is sixty-four, and five cubed is one twenty-five. Here is a cool superpower cube roots have that square roots do NOT: cube roots work on NEGATIVE numbers! The cube root of negative twenty-seven is negative three, because negative three times negative three times negative three equals negative twenty-seven!',
      breaths: [['five cubed is one twenty-five.', 1100]],
      notes: [
        {
          phrase: 'first five perfect cubes',
          kind: 'working',
          label: 'Example 2 · Perfect cubes & cube roots',
          steps: [
            { phrase: 'first five perfect cubes', math: '1^3=1,\\; 2^3=8,\\; 3^3=27,\\; 4^3=64,\\; 5^3=125', tag: '3D cube volumes' },
            { phrase: 'cube root of negative twenty-seven', math: '\\sqrt[3]{-27} = -3 \\quad ((-3)(-3)(-3) = -27)', highlight: true, tag: 'odd roots allow −!' },
          ],
        },
        {
          phrase: 'equals negative twenty-seven',
          afterClip: true,
          youTry: {
            label: 'You Try · Cube roots',
            prompt: 'Evaluate:  (a) ∛8    (b) ∛64    (c) ∛(−125)',
            tip: 'What number multiplied by itself 3 times makes 8, 64, or −125?',
            answer: '(a) 2,  (b) 4,  and  (c) −5.',
            answerMath: '\\text{(a) }2,\\qquad \\text{(b) }4,\\qquad \\text{(c) }-5',
          },
        },
      ],
    },
    {
      type: 'beat',
      heading: 'Estimating non-perfect square roots on a number line',
      roadmapLabel: 'Estimating roots like √20 & √53',
      spoken: 'What if a number is NOT a perfect square, like the square root of twenty? You can still nail its size in two seconds by trapping it between two neighbouring perfect squares! Look at the number line: twenty sits right between sixteen and twenty-five! Since the square root of sixteen is four and the square root of twenty-five is five, the square root of twenty MUST live between four and five! Is it closer to four or five? Twenty is only four away from sixteen, and five away from twenty-five, so it is just under halfway — about four point five! Example four: where is the square root of fifty-three? Fifty-three sits right next to forty-nine (seven squared) and below sixty-four (eight squared), so it is just a tiny bit past seven — about seven point three!',
      visuals: [
        {
          id: 'pa4-nl-roots',
          type: 'number-line',
          layout: 'pair',
          title: 'Trapping √20 between √16 = 4 and √25 = 5',
          min: 2,
          max: 8,
          points: [
            { val: 4, label: '√16 = 4', color: '#2356d4', stage: 2 },
            { val: 5, label: '√25 = 5', color: '#2356d4', stage: 2 },
            { val: 4.47, label: '√20 ≈ 4.5', color: '#d1435b', stage: 3 },
            { val: 7.28, label: '√53 ≈ 7.3', color: '#147a56', stage: 4 },
          ],
          badge: '4 < √20 < 5',
          cues: [
            ['Look at the number line', 1],
            ['between sixteen and twenty-five', 2],
            ['about four point five', 3],
            ['about seven point three', 4],
          ],
        },
      ],
      breaths: [['about four point five!', 1100]],
      notes: [
        {
          phrase: 'between sixteen and twenty-five',
          attachTo: 'pa4-nl-roots',
          kind: 'working',
          label: 'Examples 3 & 4 · Trap between neighbouring perfect squares',
          steps: [
            { phrase: 'between sixteen and twenty-five', math: '\\sqrt{16} < \\sqrt{20} < \\sqrt{25} \\implies 4 < \\sqrt{20} < 5', tag: '√20 ≈ 4.5' },
            { phrase: 'where is the square root of fifty-three', math: '\\sqrt{49} < \\sqrt{53} < \\sqrt{64} \\implies 7 < \\sqrt{53} < 8', highlight: true, tag: 'closer to 7 (≈ 7.3)' },
          ],
        },
        {
          phrase: 'seven point three',
          afterClip: true,
          youTry: {
            label: 'You Try · Estimate a square root',
            prompt: 'Which two consecutive whole numbers does √75 lie between, and which one is it closer to?',
            tip: 'Find the perfect squares right below 75 and right above 75!',
            answer: '64 < 75 < 81, so √75 lies between 8 and 9 (closer to 9 since 75 is only 6 from 81!).',
            answerMath: '\\sqrt{64} < \\sqrt{75} < \\sqrt{81} \\implies 8 < \\sqrt{75} < 9',
          },
        },
      ],
    },
    {
      type: 'practice',
      heading: 'Quick Check · Roots & Powers',
      roadmapLabel: 'Practice · √81 + ∛(−8)',
      prompt: 'Evaluate both roots and combine:',
      practice: {
        skill: 'pa4.roots',
        given: '\\sqrt{81} + \\sqrt[3]{-8}',
        label: 'Value',
        placeholder: 'e.g. 7',
        grader: {
          type: 'numeric',
          expected: 7,
          tolerance: 0.01,
          correctMsg: 'Awesome! √81 = 9 and ∛(−8) = −2, so 9 + (−2) = 7.',
        },
        hints: [
          'What squared is 81? 9! What cubed is −8? −2!',
          'Add 9 + (−2) = 7.',
        ],
        solution: 'Evaluate √81 = 9 and ∛(−8) = −2, then add.',
        solutionMath: '\\sqrt{81} + \\sqrt[3]{-8} = 9 + (-2) = 7',
      },
    },
  ],
});
