'use strict';

// Generalized Cartesian Coordinate Plane visual primitive ('cartesian').
// Supports: slope segments, lines, general-form intercepts, Yvonne's cyclist & lookups,
// unit-stepped rise/run drawing, zero-teleport corner cursor anchors, interactive dragging,
// sliders, Replay, and interactive plot-to-answer graphing for problem sets/quizzes.
(function (MM) {
  let diagramCount = 0;

  function setupCartesian(container, graph, options = {}) {
    const onExplore = options.onExplore ?? options.onInteract ?? (() => {});
    const onStateChange = options.onStateChange ?? null;
    const startExploring = Boolean(options.startExploring || graph.startExploring);
    const compact = Boolean(options.compact || graph.compact);
    const plotAnswerMode = Boolean(options.plotAnswerMode || graph.plotAnswerMode);

    const isGeneral = graph.kind === 'general';
    const hasSlider = Boolean(graph.slider);
    const isCyclist = Boolean(graph.cyclist);
    const id = ++diagramCount;

    const xs = [graph.a[0], graph.b[0], ...(graph.extra ?? []).map(([x]) => x)];
    const ys = [graph.a[1], graph.b[1], ...(graph.extra ?? []).map(([, y]) => y)];

    const plotBounds = graph.bounds ? { ...graph.bounds } : (
      graph.yScale
        ? { left: 0, right: 4, bottom: 0, top: 4 }
        : {
            left: Math.floor(Math.min(-4, ...xs) - 1),
            right: Math.ceil(Math.max(4, ...xs) + 1),
            bottom: Math.floor(Math.min(-3, ...ys) - 1),
            top: Math.ceil(Math.max(4, ...ys) + 1),
          }
    );

    const yScale = graph.yScale ?? 1;
    const W = 480;
    const H = compact ? 290 : 326;
    const padL = graph.axis ? 52 : 34;
    const padR = 30;
    const padT = 26;
    const padB = graph.axis ? 42 : 28;
    const spanX = plotBounds.right - plotBounds.left;
    const spanY = plotBounds.top - plotBounds.bottom;
    const plotUnit = Math.min((W - padL - padR) / spanX, (H - padT - padB) / spanY);
    const usedW = spanX * plotUnit;
    const usedH = spanY * plotUnit;
    const left = (W - usedW) / 2 + (graph.axis ? 10 : 0);
    const top = (H - usedH) / 2 - (graph.axis ? 6 : 0);
    const right = left + usedW;
    const bottom = top + usedH;
    const originX = left - plotBounds.left * plotUnit;
    const originY = top + plotBounds.top * plotUnit;

    const plotX = (x) => originX + x * plotUnit;
    const plotY = (y) => originY - y * plotUnit;
    const coords = ([x, y]) => MM.formatCoord([x, y * yScale]);
    const [xAxis, yAxis] = graph.axis ?? ['x', 'y'];

    const [coeffX, coeffY] = graph.coefficients ?? [1, 2];
    const originalSlope = (graph.b[1] - graph.a[1]) / (graph.b[0] - graph.a[0]);

    container.innerHTML = `
      <div class="diagram-header">
        <figcaption>${graph.title ?? ''}</figcaption>
        <div class="diagram-head-actions">
          <button class="chip-btn" type="button" data-replay hidden title="Replay rise and run animation">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8a4.5 4.5 0 1 1 1.2 3.1M3.5 4.5V8H7"/></svg>
            <span>Replay</span>
          </button>
          <button class="chip-btn" type="button" data-explore${(graph.fixed || plotAnswerMode) ? ' hidden' : ''}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v12M2 8h12M5.5 4.5 8 2l2.5 2.5M5.5 11.5 8 14l2.5-2.5"/></svg>
            <span>${isCyclist ? 'Ride trail' : 'Try moving'}</span>
          </button>
        </div>
      </div>
      <div class="diagram-canvas-wrap">
        <svg class="diagram-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${MM.escapeHtml(graph.title ?? 'Coordinate graph')}" aria-describedby="diagram-desc-${id}"></svg>
        <p id="diagram-desc-${id}" class="sr-only"></p>
      </div>
      <div class="diagram-footer">
        <div class="legend">
          ${plotAnswerMode
            ? '<span class="key key-blue">Drag Point A</span><span class="key key-red">Drag Point B</span>'
            : isGeneral
              ? '<span class="key key-blue">y-intercept (x = 0)</span><span class="key key-red">x-intercept (y = 0)</span>'
              : '<span class="key key-red">Rise (Δy)</span><span class="key key-blue">Run (Δx)</span>'}
        </div>
        <span class="slope-pill" data-slope-pill hidden></span>
      </div>
      <div class="diagram-tools" hidden>
        ${plotAnswerMode
          ? `<div class="tools-row">
               <span class="tools-hint">Drag both points on the grid to position your line.</span>
               <button class="chip-btn" type="button" data-reset>Reset</button>
             </div>`
          : isCyclist
            ? `<div class="tools-row">
                 <label class="slider-field">
                   <span>Ride time: <strong data-ride-readout>1 h 45 min → 42 km</strong></span>
                   <input type="range" min="0" max="3.5" step="0.05" value="1.75" data-ride-slider>
                 </label>
               </div>`
            : hasSlider
              ? `<div class="tools-row">
                   <label class="slider-field">
                     <span>${graph.slider.label}: <strong data-slider-val>${MM.formatSigned(graph.slider.start)}</strong></span>
                     <input type="range" min="${graph.slider.min}" max="${graph.slider.max}" step="1" value="${graph.slider.start}" data-main-slider>
                   </label>
                   <button class="chip-btn" type="button" data-reset>Reset</button>
                 </div>`
              : `<div class="tools-row">
                   <span class="tools-hint">Drag the glowing coral dot on the grid — or nudge with arrows:</span>
                   <div class="point-buttons" role="group" aria-label="Move point B">
                     <button type="button" aria-label="Move left" data-dx="-1" data-dy="0">←</button>
                     <button type="button" aria-label="Move up" data-dx="0" data-dy="1">↑</button>
                     <button type="button" aria-label="Move down" data-dx="0" data-dy="-1">↓</button>
                     <button type="button" aria-label="Move right" data-dx="1" data-dy="0">→</button>
                   </div>
                   <button class="chip-btn" type="button" data-reset>Reset</button>
                 </div>`
        }
        <div class="tools-readout"${plotAnswerMode ? ' hidden' : ''}>
          <output aria-live="polite"></output>
          <div class="board-math diagram-equation" aria-hidden="true"></div>
        </div>
      </div>
    `;

    const svg = container.querySelector('.diagram-svg');
    const tools = container.querySelector('.diagram-tools');
    const exploreBtn = container.querySelector('[data-explore]');
    const replayBtn = container.querySelector('[data-replay]');
    const slopePill = container.querySelector('[data-slope-pill]');
    const slider = container.querySelector('[data-main-slider]');
    const rideSlider = container.querySelector('[data-ride-slider]');

    const defs = MM.svgEl('defs');
    const clip = MM.svgEl('clipPath', { id: `clip-grid-${id}` });
    clip.append(MM.svgEl('rect', { x: left - 2, y: top - 2, width: usedW + 4, height: usedH + 4 }));
    defs.append(clip);
    svg.append(defs);

    const gridLayer = MM.svgEl('g', { 'data-layer': 'grid', 'aria-hidden': 'true' });
    const xStep = spanX > 12 ? 2 : 1;
    const yStep = spanY > 11 ? 2 : 1;

    gridLayer.append(MM.svgEl('rect', { x: left, y: top, width: usedW, height: usedH, class: 'grid-bg', rx: 6 }));

    for (let x = plotBounds.left; x <= plotBounds.right; x += 1) {
      const px = plotX(x);
      const isAxis = x === 0;
      gridLayer.append(MM.svgEl('line', {
        x1: px, y1: top, x2: px, y2: bottom,
        class: isAxis ? 'axis' : (x % 5 === 0 ? 'grid-line grid-major' : 'grid-line'),
      }));
      if (x !== 0 && x % xStep === 0 && px >= left + 8 && px <= right - 8) {
        const t = MM.svgEl('text', {
          x: px,
          y: Math.min(bottom + 16, Math.max(top + 14, originY + 15)),
          'text-anchor': 'middle',
          class: 'axis-tick',
        });
        t.textContent = MM.formatSigned(x);
        gridLayer.append(t);
      }
    }

    for (let y = plotBounds.bottom; y <= plotBounds.top; y += 1) {
      const py = plotY(y);
      const isAxis = y === 0;
      gridLayer.append(MM.svgEl('line', {
        x1: left, y1: py, x2: right, y2: py,
        class: isAxis ? 'axis' : (y % 5 === 0 ? 'grid-line grid-major' : 'grid-line'),
      }));
      if (y !== 0 && y % yStep === 0 && py >= top + 8 && py <= bottom - 6) {
        const t = MM.svgEl('text', {
          x: Math.max(left - 8, originX - 8),
          y: py + 4,
          'text-anchor': 'end',
          class: 'axis-tick',
        });
        t.textContent = MM.formatSigned(y * yScale);
        gridLayer.append(t);
      }
    }

    if (originY >= top && originY <= bottom) {
      gridLayer.append(MM.svgEl('path', {
        d: `M${right - 6} ${originY - 4} L${right + 1} ${originY} L${right - 6} ${originY + 4}`,
        class: 'axis-arrow',
      }));
    }
    if (originX >= left && originX <= right) {
      gridLayer.append(MM.svgEl('path', {
        d: `M${originX - 4} ${top + 6} L${originX} ${top - 1} L${originX + 4} ${top + 6}`,
        class: 'axis-arrow',
      }));
    }
    if (originX >= left && originX <= right && originY >= top && originY <= bottom) {
      const zero = MM.svgEl('text', { x: originX - 8, y: originY + 15, 'text-anchor': 'end', class: 'axis-tick axis-zero' });
      zero.textContent = '0';
      gridLayer.append(zero);
    }

    const xAxisName = MM.svgEl('text', {
      x: graph.axis ? right : right + 10,
      y: graph.axis ? bottom + 32 : originY + 5,
      'text-anchor': graph.axis ? 'end' : 'start',
      class: 'axis-name',
    });
    xAxisName.textContent = xAxis;
    const yAxisName = MM.svgEl('text', {
      x: graph.axis ? left + 4 : originX + 10,
      y: top - 9,
      'text-anchor': 'start',
      class: 'axis-name',
    });
    yAxisName.textContent = yAxis;
    gridLayer.append(xAxisName, yAxisName);

    const triLayer = MM.svgEl('g', { 'data-layer': 'triangle', 'aria-hidden': 'true' });
    const overlayLayer = MM.svgEl('g', { 'data-layer': 'overlay', 'clip-path': `url(#clip-grid-${id})`, 'aria-hidden': 'true' });
    const lineLayer = MM.svgEl('g', { 'data-layer': 'line', 'clip-path': `url(#clip-grid-${id})`, 'aria-hidden': 'true' });
    const riseLayer = MM.svgEl('g', { 'data-layer': 'rise', 'aria-hidden': 'true' });
    const runLayer = MM.svgEl('g', { 'data-layer': 'run', 'aria-hidden': 'true' });
    const lookupLayer = MM.svgEl('g', { 'data-layer': 'lookups', 'aria-hidden': 'true' });
    const pointLayer = MM.svgEl('g', { 'data-layer': 'points', 'aria-hidden': 'true' });
    const inkLayer = MM.svgEl('g', { 'data-layer': 'ink', visibility: 'hidden', 'aria-hidden': 'true' });
    const handleLayer = MM.svgEl('g', { 'data-layer': 'handle' });

    inkLayer.append(
      MM.svgEl('circle', { r: 12, class: 'ink-halo' }),
      MM.svgEl('circle', { r: 4.5, class: 'ink-tip' })
    );

    svg.append(gridLayer, triLayer, overlayLayer, lineLayer, riseLayer, runLayer, lookupLayer, pointLayer, inkLayer, handleLayer);

    let exploring = startExploring || plotAnswerMode;
    let pointA = [...graph.a];
    let pointB = [...graph.b];
    let sliderValue = graph.slider?.start ?? 0;
    let rideHours = 1.75;
    let pointerId = null;
    let draggingPoint = null;
    let replayRaf = null;
    let hoverPart = null;
    let overlayTargetLine = null; // optional ghost target line for plot-answer feedback

    let tl = {
      stage: exploring ? 4 : 0,
      riseProgress: exploring ? 1 : 0,
      runProgress: exploring ? 1 : 0,
      lineProgress: exploring ? 1 : 0,
      activeMotion: null,
      lookup5: 0,
      lookup6: 0,
    };

    let lastInkSvgPoint = null;
    let poppedPoints = new Set();

    function getActivePoints() {
      let a = plotAnswerMode ? [...pointA] : [...graph.a];
      let b = exploring ? [...pointB] : [...graph.b];
      if (exploring && isGeneral && !plotAnswerMode) {
        a = [0, -sliderValue / coeffY];
        b = [-sliderValue / coeffX, 0];
      } else if (exploring && graph.kind === 'intercept' && hasSlider) {
        const run = graph.b[0] - graph.a[0];
        a = [0, sliderValue];
        b = [run, sliderValue + originalSlope * run];
      }
      return { a, b };
    }

    function makeBadge(x, y, text, colorClass, opacity = 1) {
      const g = MM.svgEl('g', { class: `svg-pill ${colorClass}`, transform: `translate(${x}, ${y})`, opacity });
      const w = Math.max(30, text.length * 8.2 + 14);
      g.append(MM.svgEl('rect', { x: -w / 2, y: -11, width: w, height: 22, rx: 11, class: 'svg-pill-bg' }));
      const label = MM.svgEl('text', { x: 0, y: 4.5, 'text-anchor': 'middle', class: 'svg-pill-text' });
      label.textContent = text;
      g.append(label);
      return g;
    }

    function makePoint(key, gx, gy, text, colorClass, labelSide = 1, labelBelow = false, pop = false) {
      const px = plotX(gx);
      const py = plotY(gy);
      const g = MM.svgEl('g', { class: `point-group ${colorClass}${pop ? ' is-popping' : ''}`, 'data-pt': key });
      if (pop) g.append(MM.svgEl('circle', { cx: px, cy: py, r: 6, class: `point-ripple ${colorClass}` }));
      g.append(MM.svgEl('circle', { cx: px, cy: py, r: 6, class: `point ${colorClass}` }));

      let lx = px + labelSide * 11;
      let anchor = labelSide < 0 ? 'end' : 'start';
      if (lx > W - 56) { lx = px - 11; anchor = 'end'; }
      if (lx < 56) { lx = px + 11; anchor = 'start'; }
      let ly = labelBelow ? py + 20 : py - 10;
      if (ly < 18) ly = py + 20;
      if (ly > H - 10) ly = py - 10;

      const txt = MM.svgEl('text', { x: lx, y: ly, 'text-anchor': anchor, class: 'annotation point-label' });
      txt.textContent = text;
      g.append(txt);
      return g;
    }

    function drawUnitSteps(parent, x1, y1, x2, y2, units, progress, colorClass, isVertical) {
      const absUnits = Math.abs(Math.round(units));
      if (absUnits < 1 || absUnits > 14 || progress <= 0.02) return;
      const stepCount = Math.floor(absUnits * progress + 0.02);
      for (let i = 1; i <= Math.min(absUnits, stepCount); i++) {
        const frac = i / absUnits;
        const sx = x1 + (x2 - x1) * frac;
        const sy = y1 + (y2 - y1) * frac;
        const tickSize = i === absUnits ? 5.5 : 3.5;
        parent.append(MM.svgEl('line', {
          x1: isVertical ? sx - tickSize : sx,
          y1: isVertical ? sy : sy - tickSize,
          x2: isVertical ? sx + tickSize : sx,
          y2: isVertical ? sy : sy + tickSize,
          class: `unit-tick ${colorClass}`,
        }));
      }
    }

    function lineEndpointsFor(aPt, bPt, asSegment) {
      const [ax, ay] = aPt;
      const [bx, by] = bPt;
      const run = bx - ax;
      const rise = by - ay;
      if (asSegment) return [plotX(ax), plotY(ay), plotX(bx), plotY(by)];
      if (Math.abs(run) < 1e-9) return [plotX(ax), top, plotX(ax), bottom];
      const m = rise / run;
      return [left, plotY(ay + m * (plotBounds.left - ax)), right, plotY(ay + m * (plotBounds.right - ax))];
    }

    function render() {
      const { a, b } = getActivePoints();
      const [ax, ay] = a;
      const [bx, by] = b;
      const rise = by - ay;
      const run = bx - ax;
      const slope = isGeneral && !plotAnswerMode ? -coeffX / coeffY : rise / run;

      const aX = plotX(ax);
      const aY = plotY(ay);
      const bX = plotX(bx);
      const bY = plotY(by);

      const riseP = exploring ? 1 : tl.riseProgress;
      const runP = exploring ? 1 : tl.runProgress;
      const lineP = exploring ? 1 : tl.lineProgress;

      const showA = exploring || tl.stage >= 1;
      const showB = exploring || (
        graph.revealBOnRun
          ? (tl.stage >= 4 && runP >= 0.92)
          : tl.stage >= 2
      );
      const showRise = !isGeneral && !plotAnswerMode && (exploring || (tl.stage >= 3 && riseP > 0.005));
      const showRun = !isGeneral && !plotAnswerMode && (exploring || (tl.stage >= 4 && runP > 0.005));
      const showLine = exploring || (
        isGeneral
          ? tl.stage >= 3
          : graph.draw
            ? (tl.stage >= 4 && lineP > 0.005)
            : (tl.stage >= 0.5)
      );

      triLayer.replaceChildren();
      if (showRun && rise !== 0 && run !== 0) {
        const triOpacity = exploring ? 0.55 : 0.55 * MM.easeOutCubic(Math.max(0, (runP - 0.18) / 0.82));
        if (triOpacity > 0.01) {
          triLayer.append(MM.svgEl('path', {
            class: 'slope-area',
            d: `M${aX} ${aY} L${aX} ${bY} L${bX} ${bY} Z`,
            style: `fill-opacity:${triOpacity.toFixed(3)}`,
          }));
        }
      }

      // Target overlay line (used when revealing answer in interactive plot-answer mode)
      overlayLayer.replaceChildren();
      if (overlayTargetLine) {
        const [ox1, oy1, ox2, oy2] = lineEndpointsFor(overlayTargetLine.a, overlayTargetLine.b, Boolean(graph.segment));
        overlayLayer.append(MM.svgEl('line', {
          x1: ox1, y1: oy1, x2: ox2, y2: oy2,
          class: 'target-overlay-line',
        }));
      }

      lineLayer.replaceChildren();
      if (showLine) {
        const [lx1, ly1, lx2, ly2] = lineEndpointsFor(a, b, Boolean(graph.segment));
        lineLayer.append(MM.svgEl('line', {
          x1: lx1, y1: ly1, x2: lx2, y2: ly2,
          class: 'plotted-line',
          pathLength: 1,
          'stroke-dasharray': 1,
          'stroke-dashoffset': (1 - (exploring ? 1 : lineP)).toFixed(4),
        }));
      }

      riseLayer.replaceChildren();
      lastInkSvgPoint = null;
      if (showRise && rise !== 0) {
        const curY = aY + (bY - aY) * riseP;
        const isHighlight = hoverPart === 'rise';
        riseLayer.append(MM.svgEl('line', {
          x1: aX, y1: aY, x2: aX, y2: bY,
          class: `measurement rise${isHighlight ? ' is-highlighted' : ''}`,
          pathLength: 1,
          'stroke-dasharray': 1,
          'stroke-dashoffset': (1 - riseP).toFixed(4),
        }));
        drawUnitSteps(riseLayer, aX, aY, aX, bY, rise, riseP, 'rise', true);

        const displayUnits = riseP < 0.98 ? Math.round(rise * yScale * riseP) : rise * yScale;
        const signPrefix = displayUnits > 0 ? '+' : '';
        const unitSuffix = yScale > 1 ? ' km' : '';
        const badgeText = `${signPrefix}${MM.formatSigned(displayUnits)}${unitSuffix}`;
        const badgeSide = run >= 0 ? -28 : 28;
        const bxPos = Math.max(left + 26, Math.min(right - 26, aX + badgeSide));
        let byPos = riseP < 0.98 ? curY : (aY + bY) / 2;
        if (riseP >= 0.98 && Math.abs(byPos - originY) < 22) {
          byPos = originY + (byPos >= originY ? 26 : -22);
        }
        riseLayer.append(makeBadge(bxPos, byPos, badgeText, 'pill-rise', Math.min(1, riseP * 3)));

        if (tl.activeMotion === 'rise' && !exploring) {
          lastInkSvgPoint = { x: aX, y: curY, motion: 'rise' };
        }
      }

      runLayer.replaceChildren();
      if (showRun && run !== 0) {
        const curX = aX + (bX - aX) * runP;
        const isHighlight = hoverPart === 'run';
        runLayer.append(MM.svgEl('line', {
          x1: aX, y1: bY, x2: bX, y2: bY,
          class: `measurement run${isHighlight ? ' is-highlighted' : ''}`,
          pathLength: 1,
          'stroke-dasharray': 1,
          'stroke-dashoffset': (1 - runP).toFixed(4),
        }));
        drawUnitSteps(runLayer, aX, bY, bX, bY, run, runP, 'run', false);

        const displayUnits = runP < 0.98 ? Math.round(run * runP) : run;
        const signPrefix = displayUnits > 0 ? '+' : '';
        const unitSuffix = isCyclist ? ' h' : '';
        const badgeText = `${signPrefix}${MM.formatSigned(displayUnits)}${unitSuffix}`;
        const badgeVert = rise >= 0 ? -18 : 20;
        const rxPos = runP < 0.98 ? curX : (aX + bX) / 2;
        const ryPos = Math.max(top + 16, Math.min(bottom - 14, bY + badgeVert));
        runLayer.append(makeBadge(rxPos, ryPos, badgeText, 'pill-run', Math.min(1, runP * 3)));

        if (tl.activeMotion === 'run' && !exploring) {
          lastInkSvgPoint = { x: curX, y: bY, motion: 'run' };
        }
      }

      lookupLayer.replaceChildren();
      if (isCyclist) {
        if (exploring) {
          const px = plotX(rideHours);
          const py = plotY(rideHours);
          lookupLayer.append(
            MM.svgEl('line', { x1: px, y1: bottom, x2: px, y2: py, class: 'lookup-line lookup-amber' }),
            MM.svgEl('line', { x1: left, y1: py, x2: px, y2: py, class: 'lookup-line lookup-amber' }),
            MM.svgEl('circle', { cx: px, cy: py, r: 7, class: 'cyclist-dot' })
          );
          const km = rideHours * 24;
          const hrs = Math.floor(rideHours);
          const mins = Math.round((rideHours - hrs) * 60);
          const timeStr = hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
          lookupLayer.append(makeBadge(Math.min(right - 34, px + 36), Math.max(top + 16, py - 16), `${km.toFixed(1)} km`, 'pill-amber', 1));
          const readout = container.querySelector('[data-ride-readout]');
          if (readout) readout.textContent = `${timeStr} → ${km.toFixed(1)} km`;
        } else if (graph.lookups) {
          for (const lk of graph.lookups) {
            const prog = lk.stage === 5 ? tl.lookup5 : tl.lookup6;
            if (prog <= 0.01) continue;
            const px = plotX(lk.x);
            const py = plotY(lk.y);
            const vP = Math.min(1, prog * 2);
            const hP = Math.max(0, (prog - 0.45) / 0.55);
            lookupLayer.append(MM.svgEl('line', {
              x1: px, y1: bottom, x2: px, y2: bottom + (py - bottom) * vP,
              class: 'lookup-line', style: `stroke:${lk.color}`,
            }));
            if (hP > 0) {
              lookupLayer.append(MM.svgEl('line', {
                x1: px, y1: py, x2: px + (left - px) * hP, y2: py,
                class: 'lookup-line', style: `stroke:${lk.color}`,
              }));
            }
            if (vP > 0.85) {
              lookupLayer.append(MM.svgEl('circle', {
                cx: px, cy: py, r: 5.5, fill: lk.color, stroke: '#fff', 'stroke-width': 2,
              }));
              const pillX = lk.stage === 5 ? Math.min(right - 56, px + 52) : Math.max(left + 68, px - 58);
              const pillY = lk.stage === 5 ? Math.min(bottom - 18, py + 24) : Math.max(top + 20, py - 24);
              lookupLayer.append(makeBadge(
                pillX, pillY, `${lk.xLabel} → ${lk.yLabel}`,
                lk.stage === 5 ? 'pill-amber' : 'pill-emerald',
                Math.min(1, hP * 2 + 0.2)
              ));
            }
          }
        }
      }

      pointLayer.replaceChildren();
      const shouldPop = (key, visible) => {
        if (!visible) { poppedPoints.delete(key); return false; }
        if (!poppedPoints.has(key) && !exploring) {
          poppedPoints.add(key);
          return true;
        }
        poppedPoints.add(key);
        return false;
      };

      if (showA && showB && Math.abs(run) < 1e-6 && Math.abs(rise) < 1e-6) {
        pointLayer.append(makePoint('both', ax, ay, 'Both (0, 0)', 'blue', 1, false, shouldPop('both', true)));
      } else {
        const close = Math.abs(ax - bx) < 3 && Math.abs(ay - by) <= 1;
        if (showA) {
          const sideA = isGeneral ? 1 : (run >= 0 ? -1 : 1);
          const belowA = ay > plotBounds.top - 1 || (rise < 0 && run > 0);
          pointLayer.append(makePoint('a', ax, ay, coords(a), 'blue', close ? -1 : sideA, belowA, shouldPop('a', true)));
        }
        if (showB) {
          const sideB = isGeneral ? -1 : (run >= 0 ? 1 : -1);
          const belowB = by > plotBounds.top - 1 || (rise < 0 && run > 0 && by < 0);
          pointLayer.append(makePoint('b', bx, by, coords(b), 'red', sideB, belowB, shouldPop('b', true)));
        }
        const showExtra = !exploring && (isCyclist ? tl.stage >= 2.5 : tl.stage >= 4 && runP >= 0.9);
        if (showExtra) {
          for (const [idx, [ex, ey]] of (graph.extra ?? []).entries()) {
            pointLayer.append(makePoint(`e${idx}`, ex, ey, coords([ex, ey]), 'indigo', 1, false, shouldPop(`e${idx}`, true)));
          }
        }
      }

      if (lastInkSvgPoint) {
        inkLayer.setAttribute('transform', `translate(${lastInkSvgPoint.x.toFixed(2)} ${lastInkSvgPoint.y.toFixed(2)})`);
        inkLayer.setAttribute('data-motion', lastInkSvgPoint.motion);
        inkLayer.setAttribute('visibility', 'visible');
      } else {
        inkLayer.setAttribute('visibility', 'hidden');
      }

      handleLayer.replaceChildren();
      if (exploring && !hasSlider && !isCyclist) {
        if (plotAnswerMode) {
          handleLayer.append(
            MM.svgEl('circle', { cx: aX, cy: aY, r: 15, class: 'drag-ring drag-ring-blue' }),
            MM.svgEl('circle', { cx: aX, cy: aY, r: 24, class: 'point-handle', 'data-point': 'a' })
          );
        }
        handleLayer.append(
          MM.svgEl('circle', { cx: bX, cy: bY, r: 16, class: 'drag-ring' }),
          MM.svgEl('circle', { cx: bX, cy: bY, r: 24, class: 'point-handle', 'data-point': 'b' })
        );
      }

      replayBtn.hidden = exploring || isGeneral || isCyclist || plotAnswerMode || !showRun || rise === 0 || run === 0;
      if (!isGeneral && !plotAnswerMode && (exploring || (showRun && runP >= 0.95))) {
        const cat = MM.slopeCategory(rise, run);
        slopePill.hidden = false;
        slopePill.dataset.tone = cat.badge;
        slopePill.textContent = cat.label;
      } else {
        slopePill.hidden = true;
      }

      const descParts = [];
      if (showA) descParts.push(`Point A at ${coords(a)}.`);
      if (showB) descParts.push(`Point B at ${coords(b)}.`);
      if (showRise) descParts.push(`Rise ${MM.formatSigned(rise * yScale)}.`);
      if (showRun) descParts.push(`Run ${MM.formatSigned(run)}.`);
      container.querySelector(`#diagram-desc-${id}`).textContent = descParts.join(' ') || 'Coordinate grid.';

      if (exploring) {
        if (!plotAnswerMode) {
          const outEl = tools.querySelector('output');
          const eqEl = tools.querySelector('.diagram-equation');
          if (isCyclist) {
            const km = rideHours * 24;
            outEl.textContent = `Speed: 24 km/h · Time: ${rideHours.toFixed(2)} h · Distance: ${km.toFixed(1)} km`;
            katex.render(`d = 24 \\times ${rideHours.toFixed(2)} = ${km.toFixed(1)}\\,\\text{km}`, eqEl, { displayMode: true });
          } else if (isGeneral) {
            outEl.textContent = `y-intercept ${MM.formatCoord(a)} · x-intercept ${MM.formatCoord(b)}`;
            const sign = sliderValue < 0 ? '-' : '+';
            katex.render(`${coeffX}x + ${coeffY}y ${sign} ${Math.abs(sliderValue)} = 0`, eqEl, { displayMode: true });
          } else if (hasSlider) {
            const sign = sliderValue < 0 ? '-' : '+';
            const fracSlope = MM.simplifyFractionLatex(graph.b[1] - graph.a[1], graph.b[0] - graph.a[0]);
            outEl.textContent = `Slope stays ${MM.formatSigned(originalSlope)} · y-intercept moves to (0, ${MM.formatSigned(sliderValue)})`;
            katex.render(`y = \\textcolor{#d1435b}{${fracSlope}}x \\textcolor{#2356d4}{${sign} ${Math.abs(sliderValue)}}`, eqEl, { displayMode: true });
          } else {
            const simp = MM.simplifyFractionLatex(rise * yScale, run);
            const cat = MM.slopeCategory(rise, run);
            outEl.textContent = `B ${MM.formatCoord(b)} · Rise ${MM.formatSigned(rise)} · Run ${MM.formatSigned(run)} · ${cat.label}`;
            if (graph.kind === 'point') {
              const ySign = ay >= 0 ? `- ${Math.abs(ay)}` : `+ ${Math.abs(ay)}`;
              const xSign = ax >= 0 ? `- ${Math.abs(ax)}` : `+ ${Math.abs(ax)}`;
              katex.render(`y ${ySign} = \\textcolor{#d1435b}{${simp}}(x ${xSign})`, eqEl, { displayMode: true });
            } else {
              const simpPart = run !== 0 && (Math.abs(run) !== 1 || MM.gcd(rise, run) > 1) ? ` = ${simp}` : '';
              katex.render(`m = \\frac{\\textcolor{#d1435b}{${rise * yScale}}}{\\textcolor{#2356d4}{${run}}}${run === 0 ? '\\;(\\text{undefined})' : simpPart}`, eqEl, { displayMode: true });
            }
          }
        }
        if (onStateChange) {
          onStateChange({ a, b, rise, run, slope, sliderValue, category: MM.slopeCategory(rise, run) });
        }
      }
    }

    function movePoint(which, nx, ny) {
      const cx = Math.max(plotBounds.left, Math.min(plotBounds.right, nx));
      const cy = Math.max(plotBounds.bottom, Math.min(plotBounds.top, ny));
      if (which === 'a') {
        if (cx === pointB[0] && cy === pointB[1]) return;
        if (cx === pointA[0] && cy === pointA[1]) return;
        pointA = [cx, cy];
      } else {
        const refA = plotAnswerMode ? pointA : graph.a;
        if (cx === refA[0] && cy === refA[1]) return;
        if (cx === pointB[0] && cy === pointB[1]) return;
        pointB = [cx, cy];
      }
      render();
    }

    function setInteractive(active) {
      if (exploring === active) return;
      if (active) stopReplay();
      exploring = active;
      tools.hidden = !active;
      container.classList.toggle('is-exploring', active);
      exploreBtn.classList.toggle('is-active', active);
      exploreBtn.querySelector('span').textContent = active ? 'Done' : (isCyclist ? 'Ride trail' : 'Try moving');
      exploreBtn.setAttribute('aria-expanded', String(active));
      render();
    }

    function stopReplay() {
      if (replayRaf === null) return;
      cancelAnimationFrame(replayRaf);
      replayRaf = null;
      replayBtn.classList.remove('is-active');
      replayBtn.querySelector('span').textContent = 'Replay';
      tl.riseProgress = 1;
      tl.runProgress = 1;
      tl.lineProgress = 1;
      tl.activeMotion = null;
      render();
    }

    function startReplay() {
      if (replayRaf !== null) { stopReplay(); return; }
      onExplore();
      setInteractive(false);
      replayBtn.classList.add('is-active');
      replayBtn.querySelector('span').textContent = 'Stop';
      const t0 = performance.now();
      poppedPoints = new Set(['a']);
      tl.stage = 4;
      tl.riseProgress = 0;
      tl.runProgress = 0;
      tl.lineProgress = graph.draw ? 0 : 1;

      function tick(now) {
        const e = now - t0;
        const rP = MM.easeInOutCubic((e - 120) / 1300);
        const uP = MM.easeInOutCubic((e - 1520) / 1450);
        const lP = graph.draw ? MM.easeOutCubic((e - 3050) / 700) : 1;
        tl.riseProgress = rP;
        tl.runProgress = uP;
        tl.lineProgress = lP;
        tl.activeMotion = rP > 0 && rP < 1 ? 'rise' : (uP > 0 && uP < 1 ? 'run' : null);
        render();
        if (e < (graph.draw ? 3900 : 3200)) replayRaf = requestAnimationFrame(tick);
        else stopReplay();
      }
      replayRaf = requestAnimationFrame(tick);
    }

    exploreBtn.setAttribute('aria-expanded', String(exploring));
    if (exploring) {
      tools.hidden = false;
      container.classList.add('is-exploring');
      exploreBtn.classList.add('is-active');
      exploreBtn.querySelector('span').textContent = 'Done';
    }
    exploreBtn.addEventListener('click', () => {
      if (!exploring) onExplore();
      setInteractive(!exploring);
    });
    replayBtn.addEventListener('click', startReplay);

    slider?.addEventListener('input', () => {
      sliderValue = Number(slider.value);
      const labelVal = container.querySelector('[data-slider-val]');
      if (labelVal) labelVal.textContent = MM.formatSigned(sliderValue);
      render();
    });
    rideSlider?.addEventListener('input', () => {
      rideHours = Number(rideSlider.value);
      render();
    });

    tools.querySelector('[data-reset]')?.addEventListener('click', () => {
      pointA = [...graph.a];
      pointB = [...graph.b];
      sliderValue = graph.slider?.start ?? 0;
      if (slider) {
        slider.value = sliderValue;
        const labelVal = container.querySelector('[data-slider-val]');
        if (labelVal) labelVal.textContent = MM.formatSigned(sliderValue);
      }
      render();
    });

    tools.querySelector('.point-buttons')?.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (btn) movePoint('b', pointB[0] + Number(btn.dataset.dx), pointB[1] + Number(btn.dataset.dy));
    });

    svg.addEventListener('pointerdown', (e) => {
      const which = e.target.getAttribute?.('data-point');
      if (!which || e.button !== 0 || pointerId !== null) return;
      pointerId = e.pointerId;
      draggingPoint = which;
      svg.setPointerCapture(pointerId);
      container.classList.add('is-dragging');
    });
    svg.addEventListener('pointermove', (e) => {
      if (pointerId !== e.pointerId) return;
      const ctm = svg.getScreenCTM();
      if (!ctm) return;
      const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
      movePoint(draggingPoint, Math.round((pt.x - originX) / plotUnit), Math.round((originY - pt.y) / plotUnit));
    });
    const endDrag = () => {
      pointerId = null;
      draggingPoint = null;
      container.classList.remove('is-dragging');
    };
    svg.addEventListener('lostpointercapture', endDrag);
    svg.addEventListener('pointerup', endDrag);

    render();

    return {
      setTimelineState(next) {
        if (exploring || replayRaf !== null) return;
        const changed =
          tl.stage !== next.stage ||
          Math.abs(tl.riseProgress - next.riseProgress) > 0.001 ||
          Math.abs(tl.runProgress - next.runProgress) > 0.001 ||
          Math.abs(tl.lineProgress - next.lineProgress) > 0.001 ||
          tl.activeMotion !== next.activeMotion ||
          Math.abs(tl.lookup5 - (next.lookup5 ?? 0)) > 0.001 ||
          Math.abs(tl.lookup6 - (next.lookup6 ?? 0)) > 0.001;
        if (!changed) return;
        if (next.stage < tl.stage) poppedPoints.clear();
        tl = {
          stage: next.stage,
          riseProgress: next.riseProgress,
          runProgress: next.runProgress,
          lineProgress: next.lineProgress,
          activeMotion: next.activeMotion,
          lookup5: next.lookup5 ?? 0,
          lookup6: next.lookup6 ?? 0,
        };
        render();
      },
      setHighlight(part) {
        if (hoverPart === part) return;
        hoverPart = part;
        render();
      },
      setTargetOverlay(target) {
        overlayTargetLine = target;
        render();
      },
      getCursorAnchor() {
        const ctm = svg.getScreenCTM();
        if (!ctm) return null;
        if (lastInkSvgPoint) {
          const pt = new DOMPoint(lastInkSvgPoint.x, lastInkSvgPoint.y).matrixTransform(ctm);
          return { x: pt.x, y: pt.y, locked: true, tone: lastInkSvgPoint.motion === 'rise' ? 'rise' : 'run' };
        }
        const { a, b } = getActivePoints();
        let targetPt = a;
        let tone = 'ink';

        if (isCyclist && graph.lookups && tl.stage >= 5) {
          const lk = graph.lookups.find((item) => item.stage === (tl.stage >= 6 ? 6 : 5));
          targetPt = lk ? [lk.x, lk.y] : b;
          tone = 'emerald';
        } else if (tl.stage >= 4 && tl.runProgress >= 0.92) {
          targetPt = b;
          tone = 'run';
        } else if (tl.stage >= 3 && !isGeneral && tl.riseProgress >= 0.92) {
          // Zero-teleport corner handoff: stay pinned at [a[0], b[1]] waiting for run!
          targetPt = [a[0], b[1]];
          tone = 'rise';
        } else if (tl.stage >= 2.5 && isCyclist && graph.extra?.length) {
          targetPt = graph.extra[graph.extra.length - 1];
        } else if (tl.stage >= 2 && (!graph.revealBOnRun || isGeneral)) {
          targetPt = b;
        } else if (tl.stage < 1) {
          targetPt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        }

        const pt = new DOMPoint(plotX(targetPt[0]), plotY(targetPt[1])).matrixTransform(ctm);
        return { x: pt.x, y: pt.y, locked: false, tone };
      },
      setInteractive,
      setExplore: setInteractive,
      stopReplay,
      replay: startReplay,
      getCurrentState() {
        const { a, b } = getActivePoints();
        return { a, b, rise: b[1] - a[1], run: b[0] - a[0], sliderValue };
      },
      destroy() { stopReplay(); },
    };
  }

  MM.registerVisual('cartesian', setupCartesian);

  MM.renderSolutionGraph = (container, visual) => {
    container.replaceChildren();
    const fig = document.createElement('figure');
    fig.className = 'diagram diagram-mini';
    container.append(fig);
    if (visual.type && visual.type !== 'cartesian') {
      const ctrl = MM.createVisual(visual.type, fig, visual, { compact: true });
      ctrl.setTimelineState({ stage: visual.stage ?? 4, progress: 1, active: false });
      return ctrl;
    }
    const ctrl = MM.createVisual('cartesian', fig, {
      title: visual.title,
      a: visual.a,
      b: visual.b,
      extra: visual.extra,
      bounds: visual.bounds,
      segment: visual.segment,
      kind: visual.isGeneral ? 'general' : 'slope',
      fixed: true,
      cues: [],
    }, { compact: true });
    ctrl.setTimelineState({
      stage: visual.hideRiseRun ? 2 : 4,
      riseProgress: visual.hideRiseRun ? 0 : 1,
      runProgress: visual.hideRiseRun ? 0 : 1,
      lineProgress: 1,
      activeMotion: null,
      lookup5: 0,
      lookup6: 0,
    });
    return ctrl;
  };
})(window.MM);
