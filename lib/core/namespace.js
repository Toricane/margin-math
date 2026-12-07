'use strict';

// Shared namespace and pure math/DOM utilities for Margin Math.
// Classic-script compatible so the app works identically over file:// and http://.
(function (root) {
  const MM = (root.MM = root.MM || {});

  MM.byId = (id) => document.getElementById(id);

  MM.clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  MM.escapeHtml = (str) =>
    String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');

  MM.formatSigned = (n) => {
    if (!Number.isFinite(n)) return 'undefined';
    const rounded = Math.abs(n - Math.round(n)) < 1e-6 ? Math.round(n) : Number(n.toFixed(2));
    return String(rounded).replace('-', '−');
  };

  MM.formatCoord = ([x, y]) => `(${MM.formatSigned(x)}, ${MM.formatSigned(y)})`;

  MM.gcd = (a, b) => {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b) { [a, b] = [b, a % b]; }
    return a || 1;
  };

  MM.simplifyFractionLatex = (rise, run) => {
    if (run === 0) return '\\text{undefined}';
    if (rise === 0) return '0';
    const sign = (rise < 0) !== (run < 0) ? '-' : '';
    const r = Math.abs(Math.round(rise));
    const c = Math.abs(Math.round(run));
    const d = MM.gcd(r, c);
    const nr = r / d;
    const nc = c / d;
    if (nc === 1) return `${sign}${nr}`;
    return `${sign}\\frac{${nr}}{${nc}}`;
  };

  MM.simplifyFractionPlain = (rise, run) => {
    if (run === 0) return 'undefined';
    if (rise === 0) return '0';
    const sign = (rise < 0) !== (run < 0) ? '−' : '';
    const r = Math.abs(Math.round(rise));
    const c = Math.abs(Math.round(run));
    const d = MM.gcd(r, c);
    const nr = r / d;
    const nc = c / d;
    return nc === 1 ? `${sign}${nr}` : `${sign}${nr}/${nc}`;
  };

  MM.slopeCategory = (rise, run) => {
    if (run === 0) return { key: 'undefined', label: 'Undefined (vertical)', badge: 'warn' };
    if (rise === 0) return { key: 'zero', label: 'Zero (horizontal)', badge: 'neutral' };
    if (rise / run > 0) return { key: 'positive', label: 'Positive (uphill)', badge: 'positive' };
    return { key: 'negative', label: 'Negative (downhill)', badge: 'negative' };
  };

  MM.svgEl = (tag, attrs = {}, text) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== undefined && v !== null) el.setAttribute(k, String(v));
    }
    if (text !== undefined && text !== null) el.textContent = String(text);
    return el;
  };

  MM.easeOutCubic = (t) => {
    const c = Math.max(0, Math.min(1, t));
    return 1 - Math.pow(1 - c, 3);
  };

  MM.easeInOutCubic = (t) => {
    const c = Math.max(0, Math.min(1, t));
    return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
  };

  MM.formatClock = (ms) => {
    const secs = Math.max(0, Math.floor(ms / 1000));
    return `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
  };

  MM.formatDurationLong = (ms) => {
    const secs = Math.max(0, Math.floor(ms / 1000));
    return `${Math.floor(secs / 60)} min ${String(secs % 60).padStart(2, '0')} sec`;
  };
})(window);
