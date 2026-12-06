'use strict';

// Client-side 3-state symbolic & graphical math grader ('correct' | 'nudge' | 'incorrect')
// plus live KaTeX typing preview. Handles fractions, decimals, mixed numbers, arbitrary
// rearrangements of linear equations, intercept pairs, multiple-choice, and plotted graphs.
(function (MM) {
  function normalizeRaw(str) {
    return String(str ?? '')
      .trim()
      .toLowerCase()
      .replaceAll('−', '-')
      .replaceAll('–', '-')
      .replaceAll('—', '-')
      .replaceAll('×', '*')
      .replaceAll('·', '*');
  }

  // Safe recursive-descent arithmetic/linear expression evaluator in (x, y)
  function evalLinearExpr(exprStr, xVal, yVal) {
    const clean = exprStr.replace(/\s+/g, '');
    if (!clean) return NaN;
    // Insert implicit multiplication: 2x -> 2*x, 3(x+1) -> 3*(x+1), (x+1)(y) -> (x+1)*(y), -1/5(x+2) -> -1/5*(x+2), x2 -> x*2
    const expanded = clean
      .replace(/(\d|\)|x|y)(?=[xy(])/g, '$1*')
      .replace(/(\))(?=\d)/g, '$1*');

    let i = 0;
    const peek = () => expanded[i] ?? '';
    const consume = () => expanded[i++];

    function parseExpr() {
      let val = parseTerm();
      while (peek() === '+' || peek() === '-') {
        const op = consume();
        const rhs = parseTerm();
        val = op === '+' ? val + rhs : val - rhs;
      }
      return val;
    }

    function parseTerm() {
      let val = parseFactor();
      while (peek() === '*' || peek() === '/') {
        const op = consume();
        const rhs = parseFactor();
        val = op === '*' ? val * rhs : val / rhs;
      }
      return val;
    }

    function parseFactor() {
      if (peek() === '+') { consume(); return parseFactor(); }
      if (peek() === '-') { consume(); return -parseFactor(); }
      if (peek() === '(') {
        consume();
        const v = parseExpr();
        if (peek() !== ')') return NaN;
        consume();
        return v;
      }
      if (peek() === 'x') { consume(); return xVal; }
      if (peek() === 'y') { consume(); return yVal; }
      const m = expanded.slice(i).match(/^(?:\d+(?:\.\d*)?|\.\d+)/);
      if (m) {
        i += m[0].length;
        return Number(m[0]);
      }
      return NaN;
    }

    const result = parseExpr();
    return i === expanded.length && Number.isFinite(result) ? result : NaN;
  }

  // Extract canonical (A, B, C) for Ax + By + C = 0 from any linear equation string
  function parseLinearEquation(raw) {
    const clean = normalizeRaw(raw).replace(/\s+/g, '');
    if (!clean) return null;
    const sides = clean.split('=');
    let lhs, rhs;
    if (sides.length === 2) {
      [lhs, rhs] = sides;
      if (!lhs || !rhs) return null;
    } else if (sides.length === 1) {
      // Allow shorthand like "2x - 3" for slope-intercept y = 2x - 3
      lhs = 'y';
      rhs = sides[0];
    } else {
      return null;
    }

    const evalDiff = (x, y) => evalLinearExpr(lhs, x, y) - evalLinearExpr(rhs, x, y);
    const f00 = evalDiff(0, 0);
    const f10 = evalDiff(1, 0);
    const f01 = evalDiff(0, 1);
    const f11 = evalDiff(1, 1);
    const f23 = evalDiff(2, 3);
    if (![f00, f10, f01, f11, f23].every(Number.isFinite)) return null;

    const A = f10 - f00;
    const B = f01 - f00;
    const C = f00;
    // Verify linearity (reject x*y or x^2)
    if (Math.abs((A + B + C) - f11) > 1e-5 || Math.abs((2 * A + 3 * B + C) - f23) > 1e-5) return null;
    if (Math.abs(A) < 1e-8 && Math.abs(B) < 1e-8) return null;

    return { A, B, C, lhs, rhs, hasEquals: sides.length === 2 };
  }

  function linesEquivalent(l1, l2) {
    const eps = 1e-5;
    const c1 = Math.abs(l1.A * l2.B - l2.A * l1.B);
    const c2 = Math.abs(l1.A * l2.C - l2.A * l1.C);
    const c3 = Math.abs(l1.B * l2.C - l2.B * l1.C);
    const scale = Math.max(1, Math.hypot(l1.A, l1.B, l1.C) * Math.hypot(l2.A, l2.B, l2.C));
    return c1 / scale < eps && c2 / scale < eps && c3 / scale < eps;
  }

  function checkLinearForm(parsed, form) {
    if (!form) return { ok: true };
    const { lhs, rhs, hasEquals } = parsed;
    if (form === 'slope-intercept') {
      if (hasEquals && lhs !== 'y' && rhs !== 'y') {
        return { ok: false, msg: 'Right line! Isolate y on one side for slope-intercept form (y = mx + b).' };
      }
      return { ok: true };
    }
    if (form === 'point-slope') {
      if (!hasEquals) return { ok: false, msg: 'Include both sides of the equation: y − y₁ = m(x − x₁).' };
      const hasParen = rhs.includes('(') || lhs.includes('(');
      const hasYTerm = lhs.includes('y') && !rhs.includes('y');
      if (!hasParen || !hasYTerm) {
        return { ok: false, msg: 'That is the exact same line! Write it in slope-point form y − y₁ = m(x − x₁).' };
      }
      return { ok: true };
    }
    if (form === 'general') {
      if (!hasEquals || (rhs !== '0' && lhs !== '0')) {
        return { ok: false, msg: 'Right line! Move all terms to one side equal to 0 for general form Ax + By + C = 0.' };
      }
      const expr = rhs === '0' ? lhs : rhs;
      if (expr.includes('/') || expr.includes('.')) {
        return { ok: false, msg: 'Right line! Clear fractions/decimals so A, B, and C are integers.' };
      }
      const lead = rhs === '0' ? parsed.A : -parsed.A;
      if (lead < -1e-6) {
        return { ok: false, msg: 'Right line! Multiply by −1 so the leading x-coefficient A is positive.' };
      }
      return { ok: true };
    }
    return { ok: true };
  }

  function parseNumberOrFraction(str) {
    let s = normalizeRaw(str)
      .replace(/^[a-z]\s*=\s*/, '')
      .replace(/^\$/, '')
      .replace(/,/g, '')
      .replace(/\s*(?:°|deg|degrees|cm²|m²|cm|mm|m|km|ft|in|g|kg|h|hr|hrs|hours?|min|mins|minutes?|sec|secs|seconds?|s|%|dollars?|books?|tickets?|adults?|students?|children|yards?|bags?|people|trees?|squares?|triangles?|seats?|days?|weeks?|years?|months?|periods?|l\/min|km\/h|m\/s|l)\s*$/i, '')
      .replace(/[()]/g, '')
      .trim();
    if (!s) return null;
    if (s === 'undefined' || s === 'undef' || s === 'no slope') {
      return { value: Infinity, isUndefined: true, reduced: true };
    }
    // Mixed number like "2 3/4" or "-1 1/2"
    const mixed = s.match(/^([+-]?\d+)\s+(\d+)\s*\/\s*(\d+)$/);
    if (mixed) {
      const whole = Number(mixed[1]);
      const num = Number(mixed[2]);
      const den = Number(mixed[3]);
      if (den === 0) return null;
      const sign = whole < 0 ? -1 : 1;
      return { value: whole + sign * (num / den), num: Math.abs(whole) * den + num, den, reduced: MM.gcd(num, den) === 1 };
    }
    const frac = s.match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))(?:\s*\/\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)))?$/);
    if (!frac) return null;
    const n = Number(frac[1]);
    const d = frac[2] !== undefined ? Number(frac[2]) : 1;
    if (!Number.isFinite(n) || !Number.isFinite(d) || d === 0) return null;
    const isIntFrac = frac[2] !== undefined && Number.isInteger(n) && Number.isInteger(d);
    const reduced = !isIntFrac || (d > 0 && MM.gcd(n, d) === 1 && d !== 1);
    return { value: n / d, num: n, den: d, hasSlash: frac[2] !== undefined, reduced };
  }

  // Safe polynomial / power / radical expression evaluator in (x, y, a, b, n)
  function evalMathExpr(rawStr, vars = {}) {
    let clean = normalizeRaw(rawStr)
      .replace(/√\s*\(/g, 'sqrt(')
      .replace(/√\s*(\d+(?:\.\d+)?)/g, 'sqrt($1)')
      .replace(/∛\s*\(/g, 'cbrt(')
      .replace(/∛\s*(\d+(?:\.\d+)?)/g, 'cbrt($1)')
      .replace(/²/g, '^2')
      .replace(/³/g, '^3')
      .replace(/\s+/g, '');
    if (!clean) return NaN;
    // Implicit multiplication: 2x, 3(x+1), (x+1)(x-2), 6sqrt(2), x(x+1), ab -> a*b
    clean = clean
      .replace(/(\d|\))(?=(?:sqrt|cbrt|[xyabn(]))/g, '$1*')
      .replace(/([xyabn])(?=(?:[xyabn(]|sqrt|cbrt))/g, '$1*')
      .replace(/(\))(?=\d)/g, '$1*');

    let i = 0;
    const peek = () => clean[i] ?? '';
    const consume = () => clean[i++];

    function parseExpr() {
      let val = parseTerm();
      while (peek() === '+' || peek() === '-') {
        const op = consume();
        const rhs = parseTerm();
        val = op === '+' ? val + rhs : val - rhs;
      }
      return val;
    }
    function parseTerm() {
      let val = parseUnary();
      while (peek() === '*' || peek() === '/') {
        const op = consume();
        const rhs = parseUnary();
        val = op === '*' ? val * rhs : val / rhs;
      }
      return val;
    }
    function parseUnary() {
      if (peek() === '+') { consume(); return parseUnary(); }
      if (peek() === '-') { consume(); return -parseUnary(); }
      return parsePower();
    }
    function parsePower() {
      let base = parseAtom();
      if (peek() === '^') {
        consume();
        const exp = parseUnary();
        base = Math.pow(base, exp);
      }
      return base;
    }
    function parseAtom() {
      if (clean.startsWith('sqrt(', i)) {
        i += 5;
        const inner = parseExpr();
        if (peek() !== ')') return NaN;
        consume();
        return Math.sqrt(inner);
      }
      if (clean.startsWith('cbrt(', i)) {
        i += 5;
        const inner = parseExpr();
        if (peek() !== ')') return NaN;
        consume();
        return Math.cbrt(inner);
      }
      if (peek() === '(') {
        consume();
        const v = parseExpr();
        if (peek() !== ')') return NaN;
        consume();
        return v;
      }
      if (/[xyabn]/.test(peek())) {
        const ch = consume();
        return vars[ch] ?? NaN;
      }
      const m = clean.slice(i).match(/^(?:\d+(?:\.\d*)?|\.\d+)/);
      if (m) {
        i += m[0].length;
        return Number(m[0]);
      }
      return NaN;
    }
    const res = parseExpr();
    return i === clean.length && Number.isFinite(res) ? res : NaN;
  }

  function grade(rawInput, spec) {
    if (spec.type === 'ordered-pair') {
      const text = normalizeRaw(rawInput);
      if (!text) return { status: 'invalid', message: 'Enter an ordered pair like (3, -2).' };
      const clean = text.replace(/[()]/g, '').trim();
      const parts = clean.split(/[,;]+/).map((s) => parseNumberOrFraction(s)?.value);
      if (parts.length !== 2 || !parts.every(Number.isFinite)) {
        return { status: 'invalid', message: 'Enter two coordinates separated by a comma, like (3, -2).' };
      }
      const [gx, gy] = parts;
      const [ex, ey] = spec.expected;
      const tol = spec.tolerance ?? 1e-4;
      if (Math.abs(gx - ex) < tol && Math.abs(gy - ey) < tol) {
        return { status: 'correct', message: spec.correctMsg || `Correct! The solution is (${ex}, ${ey}).` };
      }
      if (Math.abs(gx - ey) < tol && Math.abs(gy - ex) < tol && ex !== ey) {
        return { status: 'nudge', message: 'Check the order of your coordinates! Write (x, y), with x first and y second.' };
      }
      return { status: 'incorrect', message: spec.retryMsg || 'Not quite — substitute your point back into both equations to check.' };
    }

    if (spec.type === 'factored-poly') {
      const raw = normalizeRaw(rawInput).replace(/\s+/g, '');
      if (!raw) return { status: 'invalid', message: 'Enter a factored expression like (x + 3)(x - 5).' };
      const testPts = [2.3, -1.7, 3.1, 0.7, -2.9];
      let equiv = true;
      for (const xv of testPts) {
        const sv = evalMathExpr(raw, { x: xv, y: 1.9, a: xv, b: 1.9 });
        const ev = evalMathExpr(spec.expected, { x: xv, y: 1.9, a: xv, b: 1.9 });
        if (!Number.isFinite(sv) || !Number.isFinite(ev)) {
          return { status: 'invalid', message: 'Could not read that algebraic expression — try e.g. (x + 3)(x - 2).' };
        }
        if (Math.abs(sv - ev) > 1e-3 * Math.max(1, Math.abs(ev))) {
          equiv = false;
          break;
        }
      }
      if (!equiv) {
        return { status: 'incorrect', message: spec.retryMsg || 'Expand your factors mentally to check the middle term and constant.' };
      }
      if (spec.requireExpanded && raw.includes('(')) {
        return { status: 'nudge', message: 'Equivalent expression! Expand all brackets and combine like terms.' };
      }
      const minGroups = spec.minParens ?? 1;
      const groupCount = (raw.match(/\(/g) || []).length;
      const hasPowerFactor = /\)\^2|\)²/.test(raw);
      if (groupCount < minGroups && !(minGroups === 2 && hasPowerFactor)) {
        return { status: 'nudge', message: 'Equivalent expression! Make sure it is written in fully factored form.' };
      }
      if (spec.requireGcfOut) {
        const gcfNum = spec.requireGcfOut;
        if (!new RegExp(`^-?${gcfNum}\\*?(?:[xyab]|\\()`).test(raw) && !raw.includes(`*${gcfNum}`)) {
          return { status: 'nudge', message: `Equivalent! Remember to factor out the greatest common factor (${gcfNum}) completely.` };
        }
      }
      return { status: 'correct', message: spec.correctMsg || 'Spot on! Completely factored.' };
    }

    if (spec.type === 'radical') {
      const raw = normalizeRaw(rawInput).replace(/\s+/g, '');
      if (!raw) return { status: 'invalid', message: 'Enter a radical like 6sqrt(2) or 6√2.' };
      const sv = evalMathExpr(raw, {});
      const ev = evalMathExpr(spec.expected, {});
      if (!Number.isFinite(sv)) return { status: 'invalid', message: 'Use sqrt(...) or √ for square roots, e.g. 6sqrt(2).' };
      if (Math.abs(sv - ev) > 1e-4) {
        return { status: 'incorrect', message: spec.retryMsg || 'Not quite — check the perfect-square or perfect-cube factor you pulled out.' };
      }
      if (spec.requireMixed && !/^\d+(?:\*)?(?:sqrt|cbrt|√|∛)/.test(raw)) {
        return { status: 'nudge', message: 'Same value! Write it as a simplified mixed radical like 6sqrt(2).' };
      }
      if (spec.maxRadicand !== undefined) {
        const m = raw.match(/(?:sqrt|cbrt|√|∛)\(?(\d+)\)?/);
        if (m && Number(m[1]) > spec.maxRadicand) {
          return { status: 'nudge', message: 'Equivalent value, but the radicand can still be simplified further!' };
        }
      }
      if (spec.requireEntire && /^\d+(?:\*)?(?:sqrt|cbrt|√|∛)/.test(raw)) {
        return { status: 'nudge', message: 'Same value! Move the outside coefficient under the radical sign for an entire radical.' };
      }
      return { status: 'correct', message: spec.correctMsg || 'Correct!' };
    }

    if (spec.type === 'power-expr') {
      const raw = normalizeRaw(rawInput).replace(/\s+/g, '');
      if (!raw) return { status: 'invalid', message: 'Enter a simplified power like x^5 or 1/x^3.' };
      const samples = [
        { x: 2.1, y: 1.7, a: 2.3, b: 1.5, n: 2.2 },
        { x: 3.4, y: 2.6, a: 1.8, b: 2.9, n: 3.1 },
        { x: 1.5, y: 3.2, a: 2.7, b: 2.1, n: 1.9 },
      ];
      for (const vars of samples) {
        const sv = evalMathExpr(raw, vars);
        const ev = evalMathExpr(spec.expected, vars);
        if (!Number.isFinite(sv)) return { status: 'invalid', message: 'Could not read that expression — use ^ for exponents, e.g. x^5 or 1/x^3.' };
        if (Math.abs(sv - ev) > 1e-3 * Math.max(1, Math.abs(ev))) {
          return { status: 'incorrect', message: spec.retryMsg || 'Check your exponent laws (add when multiplying, subtract when dividing, multiply powers of powers).' };
        }
      }
      if (spec.requirePositiveExponents && /\^-/.test(raw)) {
        return { status: 'nudge', message: 'Equivalent! Rewrite with positive exponents only (move negative powers across the fraction bar).' };
      }
      return { status: 'correct', message: spec.correctMsg || 'Spot on!' };
    }
    if (spec.type === 'multiple-choice') {
      if (!rawInput) return { status: 'invalid', message: 'Pick an option first.' };
      const ok = rawInput === spec.expected;
      return { status: ok ? 'correct' : 'incorrect', message: ok ? (spec.correctMsg || 'Correct!') : (spec.retryMsg || 'Not quite — try again.') };
    }

    if (spec.type === 'graph-plot') {
      // rawInput is { a: [x,y], b: [x,y] }
      if (!rawInput?.a || !rawInput?.b) return { status: 'invalid', message: 'Drag the points on the grid first.' };
      const [ax, ay] = rawInput.a;
      const [bx, by] = rawInput.b;
      const studentLine = { A: ay - by, B: bx - ax, C: ax * by - bx * ay };
      const targetLine = spec.line
        ? spec.line
        : {
            A: spec.a[1] - spec.b[1],
            B: spec.b[0] - spec.a[0],
            C: spec.a[0] * spec.b[1] - spec.b[0] * spec.a[1],
          };
      const ok = linesEquivalent(studentLine, targetLine);
      return {
        status: ok ? 'correct' : 'incorrect',
        message: ok
          ? (spec.correctMsg || 'Spot on! Your plotted line matches the equation exactly.')
          : (spec.retryMsg || 'Not quite — check your starting point and count rise over run again.'),
      };
    }

    if (spec.type === 'linear-equation') {
      const parsed = parseLinearEquation(rawInput);
      if (!parsed) return { status: 'invalid', message: 'Enter a linear equation like y = 2x − 3 or y + 1 = 1/3(x − 2).' };
      const target = spec.canonical ?? parseLinearEquation(spec.expected);
      if (!target) return { status: 'invalid', message: 'Grading target unavailable.' };
      if (!linesEquivalent(parsed, target)) {
        return { status: 'incorrect', message: spec.retryMsg || 'Check your slope and point/intercept substitution.' };
      }
      const formCheck = checkLinearForm(parsed, spec.form);
      if (!formCheck.ok) {
        return { status: 'nudge', message: formCheck.msg };
      }
      return { status: 'correct', message: spec.correctMsg || 'Correct!' };
    }

    if (spec.type === 'point-set') {
      const text = normalizeRaw(rawInput);
      if (!text) return { status: 'invalid', message: 'Enter both intercept values (e.g., -2/3, 2).' };
      const [expX, expY] = spec.values;
      let gotX = NaN;
      let gotY = NaN;
      if (text.includes('(')) {
        const pairs = [...text.matchAll(/\(([^,]+),([^)]+)\)/g)];
        if (pairs.length !== 2) return { status: 'invalid', message: 'Enter two values separated by a comma, or two points like (-2/3, 0), (0, 2).' };
        const p1 = [parseNumberOrFraction(pairs[0][1])?.value, parseNumberOrFraction(pairs[0][2])?.value];
        const p2 = [parseNumberOrFraction(pairs[1][1])?.value, parseNumberOrFraction(pairs[1][2])?.value];
        if (![...p1, ...p2].every(Number.isFinite)) return { status: 'invalid', message: 'Could not read those coordinates.' };
        gotX = Math.abs(p1[1]) < 1e-6 ? p1[0] : (Math.abs(p2[1]) < 1e-6 ? p2[0] : NaN);
        gotY = Math.abs(p1[0]) < 1e-6 ? p1[1] : (Math.abs(p2[0]) < 1e-6 ? p2[1] : NaN);
      } else {
        const parts = text.split(/[,;]+/).map((s) => parseNumberOrFraction(s)?.value);
        if (parts.length !== 2 || !parts.every(Number.isFinite)) {
          return { status: 'invalid', message: 'Enter two numbers separated by a comma: x-intercept, y-intercept.' };
        }
        [gotX, gotY] = parts;
      }
      const tol = spec.tolerance ?? 1e-4;
      if (Math.abs(gotX - expX) < tol && Math.abs(gotY - expY) < tol) {
        return { status: 'correct', message: spec.correctMsg || 'Correct!' };
      }
      if (Math.abs(gotX - expY) < tol && Math.abs(gotY - expX) < tol) {
        return { status: 'nudge', message: 'Those look swapped! List the x-intercept first (where y = 0), then the y-intercept (where x = 0).' };
      }
      return { status: 'incorrect', message: spec.retryMsg || 'Set y = 0 for the x-intercept and x = 0 for the y-intercept.' };
    }

    // Default: 'fraction' or 'numeric'
    const parsed = parseNumberOrFraction(rawInput);
    if (!parsed) return { status: 'invalid', message: 'Enter a number or fraction (like 11/4 or -2).' };

    const expectedVal = spec.denominator !== undefined
      ? (spec.denominator === 0 ? Infinity : spec.numerator / spec.denominator)
      : spec.expected;

    if (!Number.isFinite(expectedVal)) {
      const ok = Boolean(parsed.isUndefined);
      return { status: ok ? 'correct' : 'incorrect', message: ok ? (spec.correctMsg || 'Correct! Division by zero gives an undefined slope.') : (spec.retryMsg || 'Check the denominator — when run is 0, the slope is undefined.') };
    }

    const tol = spec.tolerance ?? 1e-4;
    if (Math.abs(parsed.value - expectedVal) < tol) {
      if (spec.requireSimplified && parsed.hasSlash && !parsed.reduced) {
        return { status: 'nudge', message: `Equivalent value! Can you simplify ${rawInput.trim()} to lowest terms?` };
      }
      return { status: 'correct', message: spec.correctMsg || 'Correct!' };
    }
    if (Math.abs(parsed.value + expectedVal) < tol && expectedVal !== 0) {
      return { status: 'incorrect', message: 'Close — check the sign! Is the line rising (+) or falling (−)?' };
    }
    return { status: 'incorrect', message: spec.retryMsg || 'Not quite — double-check your calculation.' };
  }

  // Convert raw student math input into clean LaTeX for live preview under the input field
  function inputToPreviewLatex(raw) {
    let s = String(raw ?? '').trim().replaceAll('−', '-');
    if (!s || s.length > 72) return '';
    if (s.toLowerCase() === 'undefined') return '\\text{undefined}';
    if (s.startsWith('$')) s = '\\$' + s.slice(1);
    s = s.replace(/sqrt\(([^)]+)\)/gi, '\\sqrt{$1}')
      .replace(/cbrt\(([^)]+)\)/gi, '\\sqrt[3]{$1}')
      .replace(/√(\d+)/g, '\\sqrt{$1}')
      .replace(/∛(\d+)/g, '\\sqrt[3]{$1}')
      .replace(/°/g, '^\\circ')
      .replace(/\^(-?\d+)/g, '^{$1}');
    return s.replace(/(-?\d+)\s*\/\s*(\d+)/g, (_, a, b) => {
      const sign = a.startsWith('-') ? '-' : '';
      const num = a.replace('-', '');
      return `${sign}\\frac{${num}}{${b}}`;
    });
  }

  function renderPreview(raw, previewEl) {
    if (!previewEl) return;
    const tex = inputToPreviewLatex(raw);
    if (!tex) {
      previewEl.hidden = true;
      previewEl.textContent = '';
      return;
    }
    try {
      previewEl.hidden = false;
      katex.render(tex, previewEl, { displayMode: false, throwOnError: true });
    } catch {
      previewEl.hidden = true;
    }
  }

  MM.grader = { grade, parseLinearEquation, linesEquivalent, renderPreview };
})(window.MM);
