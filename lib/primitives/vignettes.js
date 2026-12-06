'use strict';

// Registered custom vignettes ('bob-walk', 'parallel-perp') and reusable
// multi-step algebraic transformation primitive ('algebra-steps').
(function (MM) {
  function createBobWalk(container) {
    const wrap = document.createElement('div');
    wrap.className = 'bob-showcase';
    const cards = [
      { key: 'up', title: 'Positive', math: 'm > 0', caption: 'Bob walks uphill', tone: 'positive', line: 'M18 76 L122 24', bobStart: [28, 71], bobEnd: [108, 31] },
      { key: 'down', title: 'Negative', math: 'm < 0', caption: 'Bob walks downhill', tone: 'negative', line: 'M18 24 L122 76', bobStart: [28, 29], bobEnd: [108, 69] },
      { key: 'level', title: 'Zero', math: 'm = 0', caption: 'Flat & level (rise = 0)', tone: 'neutral', line: 'M18 52 L122 52', bobStart: [26, 52], bobEnd: [112, 52] },
      { key: 'vertical', title: 'Undefined', math: '\\text{run} = 0', caption: 'Vertical wall — can’t step right!', tone: 'warn', line: 'M78 14 L78 86', bobStart: [36, 74], bobEnd: [66, 74], wall: true },
    ];

    const cardMap = new Map();
    const grid = document.createElement('div');
    grid.className = 'bob-grid';
    wrap.append(grid);

    for (const c of cards) {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = `bob-card tone-${c.tone}`;
      el.dataset.card = c.key;
      el.hidden = true;
      el.title = `Click to replay Bob walking (${c.title} slope)`;
      el.innerHTML = `
        <div class="bob-stage">
          <svg viewBox="0 0 140 96" aria-hidden="true">
            <line x1="8" y1="52" x2="132" y2="52" class="mini-axis"/>
            <line x1="70" y1="8" x2="70" y2="88" class="mini-axis"/>
            <path d="${c.line}" class="bob-path tone-${c.tone}"/>
            ${c.wall ? '<line x1="16" y1="74" x2="76" y2="74" class="bob-floor"/>' : ''}
            <g class="bob-walker" style="--sx:${c.bobStart[0]}px;--sy:${c.bobStart[1]}px;--ex:${c.bobEnd[0]}px;--ey:${c.bobEnd[1]}px;">
              <circle cx="0" cy="-16" r="4.2" class="bob-head"/>
              <line x1="0" y1="-11.5" x2="0" y2="-4" class="bob-body"/>
              <line x1="0" y1="-9.5" x2="4.5" y2="-6.5" class="bob-body"/>
              <line x1="0" y1="-9.5" x2="-4" y2="-7" class="bob-body"/>
              <line x1="0" y1="-4" x2="3.8" y2="0" class="bob-leg bob-leg-a"/>
              <line x1="0" y1="-4" x2="-3.8" y2="0" class="bob-leg bob-leg-b"/>
              ${c.wall ? '<text x="11" y="-17" class="bob-q">?</text>' : ''}
            </g>
          </svg>
        </div>
        <div class="bob-meta">
          <span class="bob-title">${c.title}</span>
          <div class="bob-math"></div>
          <span class="bob-caption">${c.caption}</span>
        </div>
      `;
      katex.render(c.math, el.querySelector('.bob-math'), { displayMode: false });
      const replayWalk = () => {
        el.classList.remove('is-walking');
        void el.offsetWidth;
        el.classList.add('is-walking');
      };
      el.addEventListener('click', replayWalk);
      grid.append(el);
      cardMap.set(c.key, { el, replayWalk });
    }

    container.append(wrap);
    let lastActive = null;

    return {
      element: wrap,
      setTimelineState({ unlocked, activeCard }) {
        lastActive = activeCard ?? null;
        for (const [key, item] of cardMap.entries()) {
          const shouldShow = unlocked.has(key);
          if (shouldShow && item.el.hidden) {
            item.el.hidden = false;
            item.replayWalk();
          } else if (!shouldShow && !item.el.hidden) {
            item.el.hidden = true;
            item.el.classList.remove('is-walking');
          }
          item.el.classList.toggle('is-active-card', key === activeCard);
        }
      },
      getCursorAnchor() {
        const el = cardMap.get(lastActive)?.el ?? wrap;
        const r = el.getBoundingClientRect();
        if (!r.width && !r.height) return null;
        return { x: r.left + r.width * 0.52, y: r.top + r.height * 0.35, locked: false, tone: 'ink' };
      },
      setHighlight() {},
      setInteractive() {},
      replay() { for (const item of cardMap.values()) item.replayWalk(); },
      destroy() {},
    };
  }

  function createParallelPerp(container) {
    const wrap = document.createElement('div');
    wrap.className = 'pp-showcase';

    const makeCard = (key, title, math, caption, svgMarkup) => {
      const card = document.createElement('div');
      card.className = 'pp-card';
      card.dataset.card = key;
      card.hidden = true;
      card.innerHTML = `
        <div class="pp-visual">${svgMarkup}</div>
        <div class="pp-info">
          <span class="pp-title">${title}</span>
          <div class="pp-math"></div>
          <p class="pp-caption">${caption}</p>
        </div>
      `;
      katex.render(math, card.querySelector('.pp-math'), { displayMode: false });
      return card;
    };

    const parallelCard = makeCard(
      'parallel', 'Parallel lines', 'm_1 = m_2',
      'Identical rise & run staircases — they never meet.',
      `<svg viewBox="0 0 180 120" aria-hidden="true">
        <line x1="12" y1="62" x2="168" y2="62" class="mini-axis"/>
        <line x1="90" y1="8" x2="90" y2="112" class="mini-axis"/>
        <line x1="18" y1="78" x2="158" y2="18" class="pp-line-a"/>
        <line x1="18" y1="106" x2="158" y2="46" class="pp-line-b"/>
        <path d="M56 62 L56 44 L98 44" class="pp-stair"/>
        <path d="M74 82 L74 64 L116 64" class="pp-stair"/>
      </svg>`
    );

    const perpCard = makeCard(
      'perp', 'Perpendicular lines', '\\frac{3}{5} \\;\\perp\\; -\\frac{5}{3}',
      'Meet at 90° — flip the fraction and switch the sign.',
      `<svg viewBox="0 0 180 120" aria-hidden="true">
        <line x1="12" y1="62" x2="168" y2="62" class="mini-axis"/>
        <line x1="90" y1="8" x2="90" y2="112" class="mini-axis"/>
        <line x1="20" y1="98" x2="162" y2="13" class="pp-line-a"/>
        <line x1="56" y1="10" x2="122" y2="112" class="pp-line-perp"/>
        <path d="M89 56 L98 51 L103 60 L94 65" class="pp-right-angle"/>
      </svg>`
    );

    wrap.append(parallelCard, perpCard);
    container.append(wrap);
    const map = new Map([['parallel', parallelCard], ['perp', perpCard]]);
    let lastActive = null;

    return {
      element: wrap,
      setTimelineState({ unlocked, activeCard }) {
        lastActive = activeCard ?? null;
        for (const [key, el] of map.entries()) {
          el.hidden = !unlocked.has(key);
          el.classList.toggle('is-active-card', key === activeCard);
        }
      },
      getCursorAnchor() {
        const el = map.get(lastActive) ?? wrap;
        const r = el.getBoundingClientRect();
        if (!r.width && !r.height) return null;
        return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.35, locked: false, tone: 'ink' };
      },
      setHighlight() {},
      setInteractive() {},
      replay() {},
      destroy() {},
    };
  }

  function createAlgebraStepper(container, spec, callbacks = {}) {
    const steps = spec.steps ?? [];
    let current = 0;
    const stepper = document.createElement('div');
    stepper.className = 'algebra-stepper';
    stepper.innerHTML = `
      <div class="stepper-track"></div>
      <div class="stepper-controls">
        <button type="button" class="secondary" data-prev disabled>← Previous step</button>
        <span class="stepper-count">Step 1 of ${steps.length}</span>
        <button type="button" class="primary" data-next>Next algebraic move →</button>
      </div>
    `;
    const track = stepper.querySelector('.stepper-track');
    const prevBtn = stepper.querySelector('[data-prev]');
    const nextBtn = stepper.querySelector('[data-next]');
    const countEl = stepper.querySelector('.stepper-count');

    const rows = steps.map((s, idx) => {
      const row = document.createElement('div');
      row.className = 'stepper-row';
      row.hidden = idx > 0;
      row.innerHTML = `
        <span class="stepper-badge">${idx + 1}</span>
        <div class="stepper-content">
          <p class="stepper-label">${s.label}</p>
          <div class="board-math"></div>
          <p class="stepper-note">${s.note}</p>
        </div>
      `;
      katex.render(s.math, row.querySelector('.board-math'), { displayMode: true });
      track.append(row);
      return row;
    });

    const sync = () => {
      rows.forEach((r, idx) => {
        r.hidden = idx > current;
        r.classList.toggle('is-current', idx === current);
      });
      prevBtn.disabled = current === 0;
      nextBtn.disabled = current === steps.length - 1;
      nextBtn.textContent = current === steps.length - 1 ? 'All steps revealed ✓' : 'Next algebraic move →';
      countEl.textContent = `Step ${current + 1} of ${steps.length}`;
      callbacks.onStateChange?.({ stepIndex: current, total: steps.length });
    };

    prevBtn.addEventListener('click', () => { if (current > 0) { current--; sync(); callbacks.onInteract?.(); } });
    nextBtn.addEventListener('click', () => { if (current < steps.length - 1) { current++; sync(); callbacks.onInteract?.(); } });
    sync();
    container.append(stepper);

    return {
      element: stepper,
      setTimelineState() {},
      getCursorAnchor() { return null; },
      setHighlight() {},
      setInteractive() {},
      replay() { current = 0; sync(); },
      destroy() {},
    };
  }

  MM.registerVisual('bob-walk', createBobWalk);
  MM.registerVisual('parallel-perp', createParallelPerp);
  MM.registerVisual('algebra-steps', createAlgebraStepper);
})(window.MM);
