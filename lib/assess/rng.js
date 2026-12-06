'use strict';

// Deterministic seeded PRNG (mulberry32) so dynamic problem sets, quizzes, and exams
// are reproducible across page refreshes and shareable by seed.
(function (MM) {
  function createRng(seed) {
    let a = (Number(seed) >>> 0) || 1;
    const next = () => {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    return {
      seed: a,
      next,
      int(min, max) {
        return Math.floor(next() * (max - min + 1)) + min;
      },
      pick(arr) {
        return arr[Math.floor(next() * arr.length)];
      },
      shuffle(arr) {
        const copy = [...arr];
        for (let i = copy.length - 1; i > 0; i--) {
          const j = Math.floor(next() * (i + 1));
          [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
      },
    };
  }

  function randomSeed() {
    return (Date.now() ^ Math.floor(Math.random() * 0xFFFFFF)) >>> 0;
  }

  MM.rng = { create: createRng, randomSeed };
})(window.MM);
