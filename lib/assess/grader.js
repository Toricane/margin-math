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
    let s = normalizeRaw(str).replace(/^[a-z]\s*=\s*/, '').replace(/[()]/g, '').trim();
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

  function grade(rawInput, spec) {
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
    const s = String(raw ?? '').trim().replaceAll('−', '-');
    if (!s || s.length > 60) return '';
    if (s.toLowerCase() === 'undefined') return '\\text{undefined}';
    // Convert simple fractions like -1/5 or 11/4 into \frac while keeping parentheses clean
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
