'use strict';

// Chapter 3 · Lecture 1 · Sections 3.1–3.3 · Prime Factors, Roots & Common Factoring
MM.defineLesson({
  id: 'ch3-gcf-common',
  unit: 'ch3',
  lectureNum: 1,
  section: '3.1–3.3',
  chapterLabel: 'Chapter 3 · Sections 3.1–3.3',
  title: 'Prime Factors, Roots & GCF',
  shortTitle: 'Prime Factors & GCF',
  tagline: 'Break numbers into unique prime factorizations, find GCF, LCM, square roots, and cube roots by grouping primes, and pull out polynomial GCFs.',
  blocks: [
    {
      type: 'beat',
      heading: 'Section 3.1 · Example 1: prime factorization of 3300',
      roadmapLabel: '3.1 Ex 1 · Factor tree & repeated division',
      spoken: 'Every whole number greater than one has a unique prime factorization — its fingerprint written purely as a product of prime numbers like two, three, five, seven, and eleven. Let us factor three thousand three hundred two ways. Method one is a factor tree: draw two branches for any two numbers that multiply to three thousand three hundred, such as thirty three times one hundred. Keep splitting each branch until every leaf is prime: thirty three splits into three and eleven, while one hundred splits into ten times ten, and each ten splits into two times five. Circle the prime leaves and sort them from smallest to largest: two squared times three times five squared times eleven. Method two is repeated division: divide by the smallest prime that goes in evenly — divide by two, then two, then three, then five, then five, then eleven — stopping the moment you reach one. Both methods give the exact same unique answer!',
      breaths: [
        ['until every leaf is prime', 1200],
        ['two squared times three times five squared times eleven.', 1400],
      ],
      visuals: [
        {
          id: 'tree-3300',
          type: 'factor-tree',
          layout: 'pair',
          title: '3.1 Ex 1 · Factor Tree for 3300',
          root: 3300,
          nodes: [
            { id: 'r', val: '3300', x: 200, y: 34, stage: 1 },
            { id: 'a', val: '33', x: 120, y: 98, parent: 'r', stage: 2 },
            { id: 'b', val: '100', x: 280, y: 98, parent: 'r', stage: 2 },
            { id: 'p1', val: '3', x: 80, y: 164, parent: 'a', prime: true, stage: 3 },
            { id: 'p2', val: '11', x: 158, y: 164, parent: 'a', prime: true, stage: 3 },
            { id: 'c', val: '10', x: 235, y: 164, parent: 'b', stage: 3 },
            { id: 'd', val: '10', x: 325, y: 164, parent: 'b', stage: 3 },
            { id: 'p3', val: '2', x: 212, y: 224, parent: 'c', prime: true, stage: 4 },
            { id: 'p4', val: '5', x: 258, y: 224, parent: 'c', prime: true, stage: 4 },
            { id: 'p5', val: '2', x: 302, y: 224, parent: 'd', prime: true, stage: 4 },
            { id: 'p6', val: '5', x: 348, y: 224, parent: 'd', prime: true, stage: 4 },
          ],
          badge: '3300 = 2² · 3 · 5² · 11',
          cues: [
            ['factor three thousand three hundred', 1],
            ['thirty three times one hundred', 2],
            ['thirty three splits into three and eleven', 3],
            ['each ten splits into two times five', 4],
          ],
        },
      ],
      notes: [
        {
          attachTo: 'tree-3300',
          phrase: 'two squared times three times five squared times eleven',
          label: 'Method 1 · Factor Tree Result',
          math: '\\begin{aligned}3300 &= 2 \\cdot 2 \\cdot 3 \\cdot 5 \\cdot 5 \\cdot 11 \\\\ &= 2^2 \\cdot 3 \\cdot 5^2 \\cdot 11\\end{aligned}',
        },
        {
          attachTo: 'tree-3300',
          phrase: 'stopping the moment you reach one',
          label: 'Method 2 · Repeated Division',
          math: '\\begin{aligned}3300 \\div 2 &= 1650 \\div 2 = 825 \\div 3 = 275 \\\\ 275 \\div 5 &= 55 \\div 5 = 11 \\div 11 = 1\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'exact same unique answer',
          afterClip: true,
          youTry: {
            label: '3.1 You Try 1 · Write the prime factorization of 2646',
            prompt: 'Use a factor tree or repeated division to write 2646 as a product of prime factors using exponents.',
            tip: '2646 is even, so start by dividing by 2 (2646 = 2 × 1323), then check divisibility by 3 (1+3+2+3 = 9!).',
            answer: '2646 = 2 × 3 × 3 × 3 × 7 × 7 = 2 · 3³ · 7².',
            answerMath: '\\begin{aligned}2646 &= 2 \\cdot 1323 = 2 \\cdot 3 \\cdot 441 = 2 \\cdot 3 \\cdot 3 \\cdot 147 \\\\ &= 2 \\cdot 3 \\cdot 3 \\cdot 3 \\cdot 49 = 2 \\cdot 3^3 \\cdot 7^2\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 3.1 · Examples 2 & 3: GCF vs. LCM from prime factors',
      roadmapLabel: '3.1 Ex 2 & 3 · GCF(138, 198) and LCM(18, 20, 30)',
      spoken: 'Once you have prime factorizations, finding both the Greatest Common Factor and Least Common Multiple becomes effortless! The GCF is the largest number that divides cleanly into all your numbers — so it can ONLY include primes that are shared in common. In Example two, one hundred thirty eight equals two times three times twenty three, and one hundred ninety eight equals two times three times three times eleven. They both share one two and one three, so their GCF is two times three, which equals six. Now contrast that with the LCM, the smallest number big enough to be a multiple of every number in the list — so it must include the HIGHEST power of EVERY prime that appears anywhere! In Example three, eighteen is two times three squared, twenty is two squared times five, and thirty is two times three times five. Take the highest power of each prime: two squared, times three squared, times five, giving an LCM of one hundred eighty.',
      breaths: [
        ['which equals six.', 1450],
        ['EVERY prime that appears anywhere!', 1300],
      ],
      notes: [
        {
          phrase: 'shared in common',
          label: '3.1 Ex 2 · GCF(138, 198) = Shared Primes Only',
          math: '\\begin{aligned}138 &= \\textcolor{#d1435b}{2 \\cdot 3} \\cdot 23 \\\\ 198 &= \\textcolor{#d1435b}{2 \\cdot 3} \\cdot 3 \\cdot 11 \\implies \\text{GCF} = 2 \\cdot 3 = 6\\end{aligned}',
        },
        {
          phrase: 'LCM of one hundred eighty',
          label: '3.1 Ex 3 · LCM(18, 20, 30) = Highest Power of Each Prime',
          math: '\\begin{aligned}18 &= 2 \\cdot \\textcolor{#2356d4}{3^2}, \\quad 20 = \\textcolor{#2356d4}{2^2} \\cdot 5, \\quad 30 = 2 \\cdot 3 \\cdot \\textcolor{#2356d4}{5} \\\\ \\text{LCM} &= 2^2 \\cdot 3^2 \\cdot 5 = 4 \\cdot 9 \\cdot 5 = 180\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'giving an LCM of one hundred eighty',
          afterClip: true,
          youTry: {
            label: '3.1 You Try 2 & 3 · Find GCF(126, 144) and LCM(28, 42, 63)',
            prompt: 'Use prime factorization to find (a) the GCF of 126 and 144, and (b) the LCM of 28, 42, and 63.',
            tip: 'For GCF, circle only the primes both numbers share. For LCM, take the highest exponent of every prime across all three numbers.',
            answer: 'GCF(126, 144) = 18, and LCM(28, 42, 63) = 252.',
            answerMath: '\\begin{aligned}\\text{(a) } 126 &= 2 \\cdot 3^2 \\cdot 7,\\; 144 = 2^4 \\cdot 3^2 \\implies \\text{GCF} = 2 \\cdot 3^2 = 18 \\\\ \\text{(b) } 28 &= 2^2 \\cdot 7,\\; 42 = 2 \\cdot 3 \\cdot 7,\\; 63 = 3^2 \\cdot 7 \\\\ \\text{LCM} &= 2^2 \\cdot 3^2 \\cdot 7 = 252\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 3.2 · Square roots & cube roots by grouping primes',
      roadmapLabel: '3.2 Ex 1 & 2 · Group pairs for √1296 & triples for ∛1728',
      spoken: 'Prime factorization also finds exact square roots and cube roots without guessing! Why? Because the square root of three times three is just one three — every matching PAIR of identical primes simplifies to a single factor outside the root! In Example one, factor one thousand two hundred ninety six into four twos and four threes. Group them into pairs: two times two, two times two, three times three, three times three. Pull one number from each pair: two times two times three times three equals thirty six! For a cube root, you need matching TRIPLES of three identical primes instead of pairs. In Example two, one thousand seven hundred twenty eight factors into six twos and three threes — group them into three triples, pull out two times two times three, and you get twelve!',
      breaths: [
        ['single factor outside the root!', 1300],
        ['equals thirty six!', 1400],
      ],
      notes: [
        {
          phrase: 'equals thirty six',
          label: '3.2 Ex 1 · Square Root = 1 from Each PAIR',
          math: '\\begin{aligned}1296 &= (\\textcolor{#d1435b}{2\\cdot 2})(\\textcolor{#d1435b}{2\\cdot 2})(\\textcolor{#2356d4}{3\\cdot 3})(\\textcolor{#2356d4}{3\\cdot 3}) \\\\ \\sqrt{1296} &= 2 \\cdot 2 \\cdot 3 \\cdot 3 = 36\\end{aligned}',
        },
        {
          phrase: 'and you get twelve',
          label: '3.2 Ex 2 · Cube Root = 1 from Each TRIPLE',
          math: '\\begin{aligned}1728 &= (\\textcolor{#d1435b}{2\\cdot 2\\cdot 2})(\\textcolor{#d1435b}{2\\cdot 2\\cdot 2})(\\textcolor{#2356d4}{3\\cdot 3\\cdot 3}) \\\\ \\sqrt[3]{1728} &= 2 \\cdot 2 \\cdot 3 = 12\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'and you get twelve!',
          afterClip: true,
          youTry: {
            label: '3.2 You Try · Determine the square root of 1764',
            prompt: 'Use prime factorization to find √1764 by grouping identical prime factors into pairs.',
            tip: 'Keep dividing 1764 by 2, then 3, then 7 until you reach 1, then group into pairs.',
            answer: '√1764 = 2 × 3 × 7 = 42.',
            answerMath: '\\begin{aligned}1764 &= (2 \\cdot 2)(3 \\cdot 3)(7 \\cdot 7) \\\\ \\sqrt{1764} &= 2 \\cdot 3 \\cdot 7 = 42\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'beat',
      heading: 'Section 3.3 · Common factors of a polynomial',
      roadmapLabel: '3.3 Ex 1–3 · Factoring out the full GCF',
      spoken: 'Factoring a polynomial is the exact reverse of expanding with the distributive property — and you must always pull out the GREATEST common factor so it is fully factored. For example, six m plus eighteen factors to two times three m plus nine, which is only half-done; pulling out the full GCF of six gives six times m plus three. Always check both the numbers AND the variables: take the GCF of the coefficients, and for any variable that appears in EVERY term, take its LOWEST exponent. In six c plus four c squared, both terms share two and c to the one, giving two c times three plus two c. In six minus twelve z plus eighteen z squared, pulling out six leaves one minus two z plus three z squared — never drop that placeholder one when an entire term equals the GCF! And in twelve x cubed y minus twenty x squared y squared minus sixteen x squared y cubed, the common factor is four x squared y, leaving three x minus five y minus four y squared.',
      breaths: [
        ['six times m plus three.', 1300],
        ['three plus two c.', 1250],
        ['equals the GCF!', 1300],
      ],
      notes: [
        {
          phrase: 'three plus two c',
          label: '3.3 Ex 1 & 2 · Binomials & Trinomials (keep the 1!)',
          math: '\\begin{aligned}6n + 9 &= 3(2n + 3) \\\\ 6c + 4c^2 &= \\textcolor{#2356d4}{2c}(3 + 2c) \\\\ 6 - 12z + 18z^2 &= \\textcolor{#2356d4}{6}(\\mathbf{1} - 2z + 3z^2)\\end{aligned}',
        },
        {
          phrase: 'four x squared y',
          label: '3.3 Ex 3 · Multi-Variable GCF (Lowest Shared Exponents)',
          math: '\\begin{aligned}&12x^3y - 20x^2y^2 - 16x^2y^3 \\\\ &= \\textcolor{#d1435b}{4x^2y}(3x - 5y - 4y^2)\\end{aligned}',
          highlight: true,
        },
        {
          phrase: 'minus four y squared',
          afterClip: true,
          youTry: {
            label: '3.3 You Try · Factor completely & check by expanding',
            prompt: 'Factor out the greatest common factor from each polynomial. In (c), factor out a negative GCF so the first term inside is positive.',
            math: '\\begin{aligned}\\text{(a) } &8d + 12d^2 \\qquad \\text{(b) } 5 - 10z - 5z^2 \\\\ \\text{(c) } &-20c^4d - 30c^3d^2 - 25cd\\end{aligned}',
            tip: 'Divide every term by your GCF, then multiply back out mentally to confirm every sign and exponent matches.',
            answer: 'Always leave a 1 (or 5) placeholder when factoring out a full term, and flip signs when factoring out a negative.',
            answerMath: '\\begin{aligned}\\text{(a) } &4d(2 + 3d) \\\\ \\text{(b) } &5(1 - 2z - z^2) \\\\ \\text{(c) } &-5cd(4c^3 + 6c^2d + 5)\\end{aligned}',
          },
        },
      ],
    },

    {
      type: 'practice',
      heading: 'Try one yourself · Factor out the GCF',
      roadmapLabel: 'Practice · Factor 6x² + 9x completely',
      prompt: 'Factor the polynomial 6x² + 9x completely by pulling out the greatest common factor of both the numbers and variables.',
      practice: {
        skill: 'ch3.poly.gcf',
        given: '6x^2 + 9x',
        label: 'Factored form',
        placeholder: 'e.g. 3x(2x + 3)',
        chips: ['x', '(', ')', '+', '−'],
        grader: {
          type: 'factored-poly',
          expected: '3x(2x + 3)',
          correctMsg: 'Spot on! Both terms share 3 and x, leaving 3x(2x + 3). Check: 3x·2x + 3x·3 = 6x² + 9x ✓.',
        },
        hints: [
          'What is the largest number that divides both 6 and 9? (3)',
          'Both terms also contain at least one x, so the full GCF is 3x. Divide each term by 3x.',
        ],
        solution: 'Pull out the GCF 3x and divide each term by 3x.',
        solutionMath: '6x^2 + 9x = 3x(2x + 3)',
      },
    },
  ],
});
