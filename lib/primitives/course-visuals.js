'use strict';

// Interactive SVG visual primitives for Chapters 2, 3, 4, 5, 7, and 8.
// Every primitive implements the Margin Math visual contract:
// { element, setTimelineState, getCursorAnchor, setHighlight, setInteractive, replay, destroy }.
(function (MM) {
  const el = MM.svgEl;

  function clientPointFromSvg(svg, x, y) {
    const rect = svg.getBoundingClientRect();
    const vb = svg.viewBox.baseVal;
    if (!rect.width || !vb.width) return null;
    return {
      x: rect.left + ((x - vb.x) / vb.width) * rect.width,
      y: rect.top + ((y - vb.y) / vb.height) * rect.height,
    };
  }

  // ── 1. Right Triangle Primitive (Chapter 2 · Trigonometry) ─────────────────
  // Supports:
  //   refAngle: 'bottom' (default) | 'top' | 'both' | 'none'
  //     - 'bottom': vertical leg = Opposite (red), horizontal base = Adjacent (blue), amber arc at bottom-left
  //     - 'top':    horizontal base = Opposite (red), vertical leg = Adjacent (blue), amber arc at top vertex
  //     - 'both':   amber arc at bottom-left + purple arc at top, neutral leg strokes unless overridden
  //     - 'none':   no angle arc, neutral strokes
  //   twoTriangles: linked left & right triangles sharing vertical side
  //   hideLegend / legend: custom footer legend items [{ tone, label }]
  function createRightTriangle(container, spec, callbacks = {}) {
    const W = 400;
    const H = 268;
    const isTwo = Boolean(spec.twoTriangles);
    const interactive = Boolean(spec.interactiveAngle);
    const refAngle = spec.refAngle ?? (isTwo ? 'none' : (spec.topAngleLabel && spec.angleLabel ? 'both' : 'bottom'));
    let currentAngle = spec.angleDeg ?? 35;
    let currentStage = 4;

    const legendItems = spec.legend ?? (
      isTwo
        ? [
            { tone: 'blue', label: 'Left triangle' },
            { tone: 'red', label: 'Shared side' },
            { tone: 'emerald', label: 'Right triangle' },
          ]
        : refAngle === 'both'
          ? [
              { tone: 'amber', label: `Ref ${spec.vertices?.[0] ?? 'A'}` },
              { tone: 'indigo', label: 'Hypotenuse' },
            ]
          : [
              { tone: 'red', label: 'Opposite' },
              { tone: 'blue', label: 'Adjacent' },
              { tone: 'indigo', label: 'Hypotenuse' },
            ]
    );

    const legendHtml = spec.hideLegend
      ? ''
      : `<div class="legend">${legendItems.map((it) => `<span class="key key-${it.tone}">${MM.escapeHtml(it.label)}</span>`).join('')}</div>`;

    container.innerHTML = `
      <div class="diagram-header">
        <figcaption>${spec.title ?? 'Right Triangle'}</figcaption>
        <div class="diagram-head-actions">
          ${interactive ? '<span class="slope-pill" data-trig-pill></span>' : ''}
        </div>
      </div>
      <div class="diagram-canvas-wrap">
        <svg class="diagram-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${MM.escapeHtml(spec.title ?? 'Right triangle diagram')}"></svg>
      </div>
      <div class="diagram-footer">
        ${legendHtml}
        ${spec.badge ? `<span class="slope-pill">${spec.badge}</span>` : ''}
      </div>
      ${interactive ? `
        <div class="diagram-tools">
          <div class="tools-row">
            <label class="slider-field">
              <span>Reference angle θ: <strong data-angle-val>${currentAngle}°</strong></span>
              <input type="range" min="15" max="75" step="1" value="${currentAngle}" data-angle-slider>
            </label>
          </div>
        </div>` : ''}
    `;

    const svg = container.querySelector('svg');
    const pill = container.querySelector('[data-trig-pill]');
    const angleSlider = container.querySelector('[data-angle-slider]');
    const angleValEl = container.querySelector('[data-angle-val]');

    let activeAnchor = { x: 200, y: 140, tone: 'rise' };
    let highlightedPart = null;

    function draw() {
      svg.replaceChildren();
      const stage = currentStage;
      if (stage <= 0) return;

      const rad = (currentAngle * Math.PI) / 180;
      const baseLen = isTwo ? 160 : (interactive ? Math.max(90, Math.min(200, 175 * Math.cos(rad) * 1.25)) : 186);
      const heightLen = isTwo ? 145 : (interactive ? Math.max(65, Math.min(170, 175 * Math.sin(rad) * 1.25)) : 150);

      const x0 = isTwo ? 60 : 72;
      const y0 = 220;
      const xRight = x0 + baseLen;
      const yTop = y0 - heightLen;

      // Soft triangle fill
      svg.append(el('polygon', {
        points: `${x0},${y0} ${xRight},${y0} ${xRight},${yTop}`,
        fill: 'rgba(35, 86, 212, 0.06)',
        stroke: 'none',
      }));

      // Second attached triangle on right (sharing vertical side xRight)
      const xFar = xRight + 116;
      if (isTwo) {
        svg.append(el('polygon', {
          points: `${xRight},${y0} ${xFar},${y0} ${xRight},${yTop}`,
          fill: 'rgba(20, 122, 86, 0.07)',
          stroke: 'none',
        }));
      }

      // Color roles respect refAngle so Red is ALWAYS Opposite and Blue is ALWAYS Adjacent!
      const isTopRef = refAngle === 'top';
      const isDualRef = refAngle === 'both';
      const baseColor = stage < 2
        ? '#1e3366'
        : (isTwo || isDualRef ? '#2356d4' : (isTopRef ? '#d1435b' : '#2356d4'));
      const vertColor = stage < 2
        ? '#1e3366'
        : (isTwo ? '#d1435b' : (isDualRef ? '#2356d4' : (isTopRef ? '#2356d4' : '#d1435b')));

      const oppFocus = highlightedPart === 'rise' || stage === 3;
      const adjFocus = highlightedPart === 'run' || stage === 3;

      // Horizontal base leg
      svg.append(el('line', {
        x1: x0, y1: y0, x2: xRight, y2: y0,
        stroke: baseColor,
        'stroke-width': (isTopRef ? oppFocus : adjFocus) ? 4.2 : 3,
        'stroke-linecap': 'round',
      }));

      // Vertical leg
      svg.append(el('line', {
        x1: xRight, y1: y0, x2: xRight, y2: yTop,
        stroke: vertColor,
        'stroke-width': (isTopRef ? adjFocus : oppFocus) ? 4.2 : 3,
        'stroke-linecap': 'round',
      }));

      // Hypotenuse (slanted)
      svg.append(el('line', {
        x1: x0, y1: y0, x2: xRight, y2: yTop,
        stroke: '#1e3366',
        'stroke-width': stage >= 2 && spec.focusHyp ? 4.2 : 3,
        'stroke-linecap': 'round',
      }));

      // Right-angle box at (xRight, y0)
      const sq = 15;
      svg.append(el('polyline', {
        points: `${xRight - sq},${y0} ${xRight - sq},${y0 - sq} ${xRight},${y0 - sq}`,
        fill: 'none', stroke: '#1e3366', 'stroke-width': 2,
      }));

      // Second triangle edges if twoTriangles
      if (isTwo) {
        svg.append(el('line', {
          x1: xRight, y1: y0, x2: xFar, y2: y0,
          stroke: '#147a56', 'stroke-width': 3, 'stroke-linecap': 'round',
        }));
        svg.append(el('line', {
          x1: xFar, y1: y0, x2: xRight, y2: yTop,
          stroke: '#147a56', 'stroke-width': 3, 'stroke-linecap': 'round',
        }));
        svg.append(el('polyline', {
          points: `${xRight + sq},${y0} ${xRight + sq},${y0 - sq} ${xRight},${y0 - sq}`,
          fill: 'none', stroke: '#1e3366', 'stroke-width': 1.8,
        }));
      }

      // Angle arcs & labels (only drawn on active reference angle(s)!)
      if (stage >= 2) {
        const slopeAngle = Math.atan2(y0 - yTop, xRight - x0);

        // Bottom-left angle arc
        if (refAngle === 'bottom' || refAngle === 'both') {
          const arcR = 34;
          const ax = x0 + arcR * Math.cos(slopeAngle);
          const ay = y0 - arcR * Math.sin(slopeAngle);
          svg.append(el('path', {
            d: `M ${x0 + arcR} ${y0} A ${arcR} ${arcR} 0 0 0 ${ax.toFixed(1)} ${ay.toFixed(1)}`,
            fill: 'none', stroke: '#b45309', 'stroke-width': 2.5,
          }));
          const angleLabel = interactive
            ? `${currentAngle}°`
            : (stage >= 4 && spec.angleSolved ? spec.angleSolved : (spec.angleLabel ?? 'θ'));
          svg.append(el('text', {
            x: x0 + 44, y: y0 - 11,
            fill: '#b45309', 'font-size': 13.5, 'font-weight': 750,
          }, angleLabel));
        }

        // Top-vertex angle arc (amber if primary refAngle === 'top', purple if secondary in 'both' or twoTriangles)
        if (refAngle === 'top' || spec.topAngleLabel || spec.topAngleSolved) {
          const topText = stage >= 4 && spec.topAngleSolved
            ? spec.topAngleSolved
            : (spec.topAngleLabel ?? (refAngle === 'top' ? (spec.angleLabel ?? 'θ') : ''));
          if (topText) {
            const topColor = refAngle === 'top' || isTwo ? '#b45309' : '#7c3aed';
            const tR = 30;
            const tx = xRight - tR * Math.cos(slopeAngle);
            const ty = yTop + tR * Math.sin(slopeAngle);
            svg.append(el('path', {
              d: `M ${xRight} ${yTop + tR} A ${tR} ${tR} 0 0 1 ${tx.toFixed(1)} ${ty.toFixed(1)}`,
              fill: 'none', stroke: topColor, 'stroke-width': 2.5,
            }));
            svg.append(el('text', {
              x: xRight - 14, y: yTop + 48,
              'text-anchor': 'end',
              fill: topColor, 'font-size': 13.5, 'font-weight': 750,
            }, topText));
          }
        }
      }

      // Vertex labels (clamp long bottom-left labels below corner so they never clip at x=0)
      const [vA, vB, vC] = spec.vertices ?? ['A', 'C', 'B'];
      const vALong = String(vA).length > 3;
      svg.append(el('text', {
        x: vALong ? 10 : x0 - 10,
        y: vALong ? y0 + 20 : y0 + 5,
        'text-anchor': vALong ? 'start' : 'end',
        fill: '#1a2234', 'font-size': vALong ? 12 : 13, 'font-weight': 750,
      }, vA));
      svg.append(el('text', { x: xRight + (isTwo ? 0 : 8), y: y0 + 18, 'text-anchor': isTwo ? 'middle' : 'start', fill: '#1a2234', 'font-size': 13, 'font-weight': 750 }, vB));
      svg.append(el('text', { x: xRight, y: yTop - 10, 'text-anchor': 'middle', fill: '#1a2234', 'font-size': 13, 'font-weight': 750 }, vC));
      if (isTwo) {
        svg.append(el('text', { x: xFar + 8, y: y0 + 5, fill: '#1a2234', 'font-size': 13, 'font-weight': 750 }, spec.vertexD ?? 'D'));
        if (stage >= 2 && spec.angle2Label) {
          const arc2R = 28;
          const ang2 = Math.atan2(y0 - yTop, xFar - xRight);
          const a2x = xFar - arc2R * Math.cos(ang2);
          const a2y = y0 - arc2R * Math.sin(ang2);
          svg.append(el('path', {
            d: `M ${xFar - arc2R} ${y0} A ${arc2R} ${arc2R} 0 0 1 ${a2x.toFixed(1)} ${a2y.toFixed(1)}`,
            fill: 'none', stroke: '#147a56', 'stroke-width': 2.2,
          }));
          svg.append(el('text', { x: xFar - 34, y: y0 - 10, 'text-anchor': 'end', fill: '#147a56', 'font-size': 13, 'font-weight': 750 }, spec.angle2Label));
        }
      }

      // Side labels — text colors strictly match their stroke colors!
      if (stage >= 2) {
        const oppText = interactive ? `Opp = ${(10 * Math.sin(rad)).toFixed(1)}` : (spec.opp ?? 'Opp');
        const adjText = interactive ? `Adj = ${(10 * Math.cos(rad)).toFixed(1)}` : (spec.adj ?? 'Adj');
        const hypText = interactive ? 'Hyp = 10.0' : (spec.hyp ?? 'Hyp');

        // Vertical side text (uses vertColor!)
        const vertText = stage >= 4 && spec.oppSolved ? spec.oppSolved : oppText;
        svg.append(el('text', {
          x: xRight + (isTwo ? -8 : 10),
          y: (y0 + yTop) / 2 + 4,
          'text-anchor': isTwo ? 'end' : 'start',
          fill: vertColor, 'font-size': vertText.length > 12 ? 12.2 : 13.2, 'font-weight': 750,
        }, vertText));

        // Horizontal base text (uses baseColor!)
        const baseText = stage >= 4 && spec.adjSolved ? spec.adjSolved : adjText;
        svg.append(el('text', {
          x: (x0 + xRight) / 2,
          y: y0 + 24,
          'text-anchor': 'middle',
          fill: baseColor, 'font-size': baseText.length > 14 ? 12.2 : 13.2, 'font-weight': 750,
        }, baseText));

        // Hypotenuse text
        const midHx = (x0 + xRight) / 2 - 12;
        const midHy = (y0 + yTop) / 2 - 10;
        svg.append(el('text', {
          x: midHx, y: midHy,
          'text-anchor': 'end',
          fill: '#1e3366', 'font-size': 13.2, 'font-weight': 750,
        }, stage >= 4 && spec.hypSolved ? spec.hypSolved : hypText));

        if (isTwo && (spec.rightBase || spec.rightBaseSolved)) {
          svg.append(el('text', {
            x: (xRight + xFar) / 2, y: y0 + 24,
            'text-anchor': 'middle',
            fill: '#147a56', 'font-size': 13.2, 'font-weight': 750,
          }, stage >= 4 && spec.rightBaseSolved ? spec.rightBaseSolved : spec.rightBase));
        }
        if (isTwo && (spec.farHyp || spec.farHypSolved)) {
          svg.append(el('text', {
            x: (xRight + xFar) / 2 + 12,
            y: (y0 + yTop) / 2 - 10,
            'text-anchor': 'start',
            fill: '#147a56', 'font-size': 13.2, 'font-weight': 750,
          }, stage >= 4 && spec.farHypSolved ? spec.farHypSolved : spec.farHyp));
        }
      }

      if (pill && interactive) {
        const tanV = Math.tan(rad).toFixed(2);
        const sinV = Math.sin(rad).toFixed(2);
        pill.textContent = `sin ${currentAngle}° = ${sinV} · tan ${currentAngle}° = ${tanV}`;
      }

      // Cursor anchor by stage (tracks active reference angle!)
      if (stage === 1) activeAnchor = { x: xRight, y: y0, tone: 'run' };
      else if (stage === 2) activeAnchor = isTopRef ? { x: xRight - 18, y: yTop + 26, tone: 'amber' } : { x: x0 + 34, y: y0 - 14, tone: 'amber' };
      else if (stage === 3) activeAnchor = isTopRef ? { x: (x0 + xRight) / 2, y: y0, tone: 'rise' } : { x: xRight, y: (y0 + yTop) / 2, tone: 'rise' };
      else activeAnchor = { x: (x0 + xRight) / 2, y: y0, tone: 'emerald' };
    }

    if (angleSlider) {
      angleSlider.addEventListener('input', () => {
        currentAngle = Number(angleSlider.value);
        if (angleValEl) angleValEl.textContent = `${currentAngle}°`;
        draw();
        callbacks.onInteract?.();
        callbacks.onStateChange?.({ angle: currentAngle, tan: Math.tan((currentAngle * Math.PI) / 180) });
      });
    }

    draw();
    return {
      element: container,
      setTimelineState({ stage }) {
        const next = stage ?? 4;
        if (next !== currentStage) { currentStage = next; draw(); }
      },
      getCursorAnchor() {
        const pt = clientPointFromSvg(svg, activeAnchor.x, activeAnchor.y);
        return pt ? { ...pt, tone: activeAnchor.tone, locked: false } : null;
      },
      setHighlight(part) { highlightedPart = part; draw(); },
      setInteractive() {},
      replay() { currentStage = 4; draw(); },
      destroy() {},
    };
  }

  // ── 2. Factor Tree Primitive (Chapters 3 & 4) ──────────────────────────────
  function createFactorTree(container, spec) {
    const W = 400;
    const H = 250;
    let currentStage = 4;
    const resultText = spec.result ?? spec.badge ?? '';

    container.innerHTML = `
      <div class="diagram-header">
        <figcaption>${spec.title ?? 'Prime Factor Tree'}</figcaption>
        ${resultText ? `<span class="slope-pill" data-ft-res hidden>${resultText}</span>` : ''}
      </div>
      <div class="diagram-canvas-wrap">
        <svg class="diagram-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${MM.escapeHtml(spec.title ?? 'Prime factor tree')}"></svg>
      </div>
      <div class="diagram-footer">
        <div class="legend">
          <span class="key key-red">Prime factor</span>
          <span class="key key-blue">Composite split</span>
        </div>
      </div>
    `;

    const svg = container.querySelector('svg');
    const resEl = container.querySelector('[data-ft-res]');
    const nodes = spec.nodes ?? []; // [{ id, label|val, x, y, parent, prime, stage }]
    let activeAnchor = { x: 200, y: 40, tone: 'run' };

    function draw() {
      svg.replaceChildren();
      const stage = currentStage;
      const byId = new Map(nodes.map((n) => [n.id, n]));
      if (resEl) resEl.hidden = stage < (spec.resultStage ?? 3);

      for (const n of nodes) {
        if ((n.stage ?? 1) > stage) continue;
        if (n.parent && byId.has(n.parent)) {
          const p = byId.get(n.parent);
          svg.append(el('line', {
            x1: p.x, y1: p.y + 18, x2: n.x, y2: n.y - 18,
            stroke: '#94a3b8', 'stroke-width': 2.2, 'stroke-linecap': 'round',
          }));
        }
      }

      let lastNode = null;
      for (const n of nodes) {
        if ((n.stage ?? 1) > stage) continue;
        lastNode = n;
        const text = String(n.label ?? n.val ?? '');
        if (n.prime) {
          svg.append(el('circle', {
            cx: n.x, cy: n.y, r: 19,
            fill: '#fdf0f2', stroke: '#d1435b', 'stroke-width': 2.4,
          }));
          svg.append(el('text', {
            x: n.x, y: n.y + 5, 'text-anchor': 'middle',
            fill: '#d1435b', 'font-size': 14.5, 'font-weight': 750,
          }, text));
        } else {
          const rectW = Math.max(48, text.length * 11 + 16);
          svg.append(el('rect', {
            x: n.x - rectW / 2, y: n.y - 17, width: rectW, height: 34, rx: 10,
            fill: '#eef3ff', stroke: '#2356d4', 'stroke-width': 2,
          }));
          svg.append(el('text', {
            x: n.x, y: n.y + 5, 'text-anchor': 'middle',
            fill: '#1e3366', 'font-size': 14.5, 'font-weight': 750,
          }, text));
        }
      }
      if (lastNode) activeAnchor = { x: lastNode.x, y: lastNode.y, tone: lastNode.prime ? 'rise' : 'run' };
    }

    draw();
    return {
      element: container,
      setTimelineState({ stage }) {
        const next = stage ?? 4;
        if (next !== currentStage) { currentStage = next; draw(); }
      },
      getCursorAnchor() {
        const pt = clientPointFromSvg(svg, activeAnchor.x, activeAnchor.y);
        return pt ? { ...pt, tone: activeAnchor.tone, locked: false } : null;
      },
      setHighlight() {},
      setInteractive() {},
      replay() { currentStage = 4; draw(); },
      destroy() {},
    };
  }

  // ── 3. Area Model / Box Method Primitive (Chapter 3 · Factoring & Products) ─
  function createAreaModel(container, spec) {
    const W = 400;
    const H = 248;
    let currentStage = 4;
    const resultText = spec.result ?? spec.badge ?? '';

    container.innerHTML = `
      <div class="diagram-header">
        <figcaption>${spec.title ?? 'Area Model'}</figcaption>
        ${resultText ? `<span class="slope-pill" data-am-res hidden>${resultText}</span>` : ''}
      </div>
      <div class="diagram-canvas-wrap">
        <svg class="diagram-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${MM.escapeHtml(spec.title ?? 'Algebra area model')}"></svg>
      </div>
      <div class="diagram-footer">
        <div class="legend">
          <span class="key key-blue">Row / Column factors</span>
          <span class="key key-red">Like terms combine</span>
        </div>
      </div>
    `;

    const svg = container.querySelector('svg');
    const resEl = container.querySelector('[data-am-res]');
    const top = spec.top ?? spec.topLabels ?? ['x', '+3'];
    const left = spec.left ?? spec.leftLabels ?? ['x', '+5'];
    // Normalize either 2D cells [[a,b],[c,d]] or flat 1D cells [a,b,c,d]
    const rawCells = spec.cells ?? [['x²', '+3x'], ['+5x', '+15']];
    const cells = Array.isArray(rawCells[0])
      ? rawCells
      : left.map((_, r) => top.map((__, c) => rawCells[r * top.length + c] ?? ''));
    let activeAnchor = { x: 200, y: 120, tone: 'run' };

    function draw() {
      svg.replaceChildren();
      const stage = currentStage;
      if (stage <= 0) return;
      if (resEl) resEl.hidden = stage < 4;

      const cols = top.length;
      const rows = left.length;
      const xStart = 96;
      const yStart = 54;
      const boxW = 264;
      const boxH = 160;
      const cw = boxW / cols;
      const ch = boxH / rows;

      // Top & left factor headers
      top.forEach((lbl, c) => {
        svg.append(el('text', {
          x: xStart + c * cw + cw / 2, y: yStart - 16,
          'text-anchor': 'middle', fill: '#2356d4', 'font-size': 15.5, 'font-weight': 750,
        }, String(lbl)));
      });
      left.forEach((lbl, r) => {
        svg.append(el('text', {
          x: xStart - 18, y: yStart + r * ch + ch / 2 + 5,
          'text-anchor': 'end', fill: '#2356d4', 'font-size': 15.5, 'font-weight': 750,
        }, String(lbl)));
      });

      // Grid cells
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cx = xStart + c * cw;
          const cy = yStart + r * ch;
          const isDiagLike = (r === 0 && c === 1) || (r === 1 && c === 0);
          const showCell = (r === 0 && stage >= 2) || (r === 1 && stage >= 3);
          const fill = showCell
            ? (stage >= 4 && isDiagLike ? '#fdf0f2' : (r === 0 && c === 0 ? '#eef3ff' : '#ecf8f3'))
            : '#fbfaf7';
          svg.append(el('rect', {
            x: cx, y: cy, width: cw, height: ch,
            fill, stroke: '#1e3366', 'stroke-width': 2,
          }));
          if (showCell) {
            svg.append(el('text', {
              x: cx + cw / 2, y: cy + ch / 2 + 6,
              'text-anchor': 'middle',
              fill: stage >= 4 && isDiagLike ? '#d1435b' : '#1a2234',
              'font-size': 16.5, 'font-weight': 750,
            }, String(cells[r]?.[c] ?? '')));
          }
        }
      }

      if (stage === 1) activeAnchor = { x: xStart + cw / 2, y: yStart - 16, tone: 'run' };
      else if (stage === 2) activeAnchor = { x: xStart + cw * 1.5, y: yStart + ch / 2, tone: 'run' };
      else if (stage === 3) activeAnchor = { x: xStart + cw * 1.5, y: yStart + ch * 1.5, tone: 'emerald' };
      else activeAnchor = { x: xStart + cw, y: yStart + ch, tone: 'rise' };
    }

    draw();
    return {
      element: container,
      setTimelineState({ stage }) {
        const next = stage ?? 4;
        if (next !== currentStage) { currentStage = next; draw(); }
      },
      getCursorAnchor() {
        const pt = clientPointFromSvg(svg, activeAnchor.x, activeAnchor.y);
        return pt ? { ...pt, tone: activeAnchor.tone, locked: false } : null;
      },
      setHighlight() {},
      setInteractive() {},
      replay() { currentStage = 4; draw(); },
      destroy() {},
    };
  }

  // ── 4. Number Line Primitive (Ch 4 Radicals & Ch 5 Domain/Range) ───────────
  function createNumberLine(container, spec) {
    const W = 400;
    const H = 166;
    let currentStage = 4;

    container.innerHTML = `
      <div class="diagram-header">
        <figcaption>${spec.title ?? 'Number Line'}</figcaption>
        ${spec.badge ? `<span class="slope-pill" data-nl-badge hidden>${spec.badge}</span>` : ''}
      </div>
      <div class="diagram-canvas-wrap">
        <svg class="diagram-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${MM.escapeHtml(spec.title ?? 'Number line')}"></svg>
      </div>
    `;

    const svg = container.querySelector('svg');
    const badgeEl = container.querySelector('[data-nl-badge]');
    const min = spec.min ?? -4;
    const max = spec.max ?? 6;
    const padX = 36;
    const yAxis = 116;
    const toX = (v) => padX + ((v - min) / (max - min)) * (W - padX * 2);
    let activeAnchor = { x: W / 2, y: yAxis, tone: 'run' };

    function draw() {
      svg.replaceChildren();
      const stage = currentStage;
      if (stage <= 0) return;
      if (badgeEl) badgeEl.hidden = stage < 4;

      // Axis line + arrows
      svg.append(el('line', { x1: 18, y1: yAxis, x2: W - 18, y2: yAxis, stroke: '#1e3366', 'stroke-width': 2.2 }));
      svg.append(el('polygon', { points: `${W - 14},${yAxis} ${W - 22},${yAxis - 4.5} ${W - 22},${yAxis + 4.5}`, fill: '#1e3366' }));
      svg.append(el('polygon', { points: `14,${yAxis} 22,${yAxis - 4.5} 22,${yAxis + 4.5}`, fill: '#1e3366' }));

      for (let v = Math.ceil(min); v <= Math.floor(max); v++) {
        const x = toX(v);
        svg.append(el('line', { x1: x, y1: yAxis - 6, x2: x, y2: yAxis + 6, stroke: '#64748b', 'stroke-width': 1.6 }));
        svg.append(el('text', { x, y: yAxis + 22, 'text-anchor': 'middle', fill: '#475569', 'font-size': 11.5, 'font-weight': 650 }, String(v)));
      }

      // Optional interval bar
      if (spec.interval && stage >= 2) {
        const iv = spec.interval;
        const x1 = iv.from === -Infinity ? 20 : toX(iv.from);
        const x2 = iv.to === Infinity ? W - 20 : toX(iv.to);
        svg.append(el('line', { x1, y1: yAxis, x2, y2: yAxis, stroke: '#2356d4', 'stroke-width': 6, 'stroke-linecap': 'round' }));
        if (Number.isFinite(iv.from)) {
          svg.append(el('circle', {
            cx: x1, cy: yAxis, r: 6,
            fill: iv.fromOpen ? '#ffffff' : '#2356d4', stroke: '#2356d4', 'stroke-width': 2.5,
          }));
        }
        if (Number.isFinite(iv.to)) {
          svg.append(el('circle', {
            cx: x2, cy: yAxis, r: 6,
            fill: iv.toOpen ? '#ffffff' : '#2356d4', stroke: '#2356d4', 'stroke-width': 2.5,
          }));
        }
      }

      // Plotted callout points (supports both spec.markers and spec.points; auto-staggers close labels!)
      const rawMarkers = spec.markers ?? spec.points ?? [];
      const visible = rawMarkers
        .filter((m) => (m.stage ?? 1) <= stage)
        .map((m) => ({ ...m, _val: m.value ?? m.val ?? 0 }))
        .sort((a, b) => a._val - b._val);

      let lastX = -999;
      let prevTier = 0;
      let lastPt = null;
      for (const m of visible) {
        lastPt = m;
        const x = toX(m._val);
        const close = Math.abs(x - lastX) < 42;
        const tier = close ? (prevTier + 1) % 3 : 0;
        const labelY = m.y ?? (tier === 0 ? 64 : tier === 1 ? 30 : 88);
        lastX = x;
        prevTier = tier;

        const color = m.color ?? (m.tone === 'rise' ? '#d1435b' : m.tone === 'emerald' ? '#147a56' : '#2356d4');
        svg.append(el('line', { x1: x, y1: yAxis - 7, x2: x, y2: labelY + 6, stroke: color, 'stroke-width': 1.6, 'stroke-dasharray': '3 3' }));
        svg.append(el('circle', { cx: x, cy: yAxis, r: 5.5, fill: color, stroke: '#fff', 'stroke-width': 1.8 }));
        const textX = Math.max(24, Math.min(W - 24, close && tier === 1 ? x + 8 : x));
        svg.append(el('text', {
          x: textX, y: labelY, 'text-anchor': 'middle',
          fill: color, 'font-size': 12.2, 'font-weight': 750,
        }, String(m.label ?? m._val)));
      }
      if (lastPt) activeAnchor = { x: toX(lastPt._val), y: yAxis - 10, tone: lastPt.tone ?? 'rise' };
    }

    draw();
    return {
      element: container,
      setTimelineState({ stage }) {
        const next = stage ?? 4;
        if (next !== currentStage) { currentStage = next; draw(); }
      },
      getCursorAnchor() {
        const pt = clientPointFromSvg(svg, activeAnchor.x, activeAnchor.y);
        return pt ? { ...pt, tone: activeAnchor.tone, locked: false } : null;
      },
      setHighlight() {},
      setInteractive() {},
      replay() { currentStage = 4; draw(); },
      destroy() {},
    };
  }

  // ── 5. Mapping / Arrow Diagram Primitive (Chapter 5 · Functions) ───────────
  function createMappingDiagram(container, spec, callbacks = {}) {
    const W = 400;
    const H = 252;
    let currentStage = 4;
    let interactiveToggle = Boolean(spec.interactiveToggle);
    let extraBadArrow = Boolean(spec.initialExtraArrow);

    container.innerHTML = `
      <div class="diagram-header">
        <figcaption>${spec.title ?? 'Arrow Diagram'}</figcaption>
        <span class="slope-pill" data-fn-badge></span>
      </div>
      <div class="diagram-canvas-wrap">
        <svg class="diagram-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${MM.escapeHtml(spec.title ?? 'Function mapping diagram')}"></svg>
      </div>
      ${interactiveToggle ? `
        <div class="diagram-tools">
          <div class="tools-row">
            <span class="tools-hint">Toggle a second arrow from the same input to see when a relation stops being a function.</span>
            <button type="button" class="chip-btn" data-toggle-arrow>Toggle duplicate output</button>
          </div>
        </div>` : ''}
    `;

    const svg = container.querySelector('svg');
    const badge = container.querySelector('[data-fn-badge]');
    const domain = spec.domain ?? spec.left ?? ['1', '2', '3', '4'];
    const range = spec.range ?? spec.right ?? ['4.4', '8.8', '13.2', '17.6'];
    const baseArrows = spec.arrows ?? [[0, 0], [1, 1], [2, 2], [3, 3]];
    let activeAnchor = { x: 200, y: 120, tone: 'run' };

    function draw() {
      svg.replaceChildren();
      const stage = currentStage;
      if (stage <= 0) return;

      const arrows = interactiveToggle && extraBadArrow
        ? [...baseArrows, spec.extraArrow ?? [0, 1]]
        : baseArrows;

      // Detect if any domain element has > 1 outgoing arrow
      const counts = new Map();
      for (const [d] of arrows) counts.set(d, (counts.get(d) ?? 0) + 1);
      const isFunc = [...counts.values()].every((c) => c <= 1);
      if (badge) {
        badge.textContent = spec.badge ?? (isFunc ? '✓ Function' : '✕ Not a function');
        badge.dataset.tone = isFunc ? 'positive' : 'negative';
      }

      const maxLen = Math.max(...domain.map((s) => String(s).length), ...range.map((s) => String(s).length));
      const ovalW = maxLen > 7 ? 118 : 102;
      const leftCx = 24 + ovalW / 2;
      const rightCx = W - 24 - ovalW / 2;
      const fontSize = maxLen > 8 ? 12 : 13.5;

      // Titles
      svg.append(el('text', { x: leftCx, y: 24, 'text-anchor': 'middle', fill: '#2356d4', 'font-size': 12.2, 'font-weight': 750 }, spec.domainTitle ?? spec.leftLabel ?? 'Domain (Input)'));
      svg.append(el('text', { x: rightCx, y: 24, 'text-anchor': 'middle', fill: '#147a56', 'font-size': 12.2, 'font-weight': 750 }, spec.rangeTitle ?? spec.rightLabel ?? 'Range (Output)'));

      // Ovals
      svg.append(el('rect', { x: leftCx - ovalW / 2, y: 36, width: ovalW, height: 198, rx: 44, fill: '#eef3ff', stroke: '#cad8fb', 'stroke-width': 2 }));
      svg.append(el('rect', { x: rightCx - ovalW / 2, y: 36, width: ovalW, height: 198, rx: 44, fill: '#ecf8f3', stroke: '#b8e6d3', 'stroke-width': 2 }));

      const yPos = (arr, idx) => 66 + (arr.length === 1 ? 68 : (idx / (arr.length - 1)) * 138);

      domain.forEach((lbl, i) => {
        const y = yPos(domain, i);
        svg.append(el('text', { x: leftCx, y: y + 4, 'text-anchor': 'middle', fill: '#1a2234', 'font-size': fontSize, 'font-weight': 700 }, String(lbl)));
      });
      range.forEach((lbl, i) => {
        const y = yPos(range, i);
        svg.append(el('text', { x: rightCx, y: y + 4, 'text-anchor': 'middle', fill: '#1a2234', 'font-size': fontSize, 'font-weight': 700 }, String(lbl)));
      });

      if (stage >= 2) {
        const startX = leftCx + ovalW / 2 - 4;
        const endX = rightCx - ovalW / 2 + 4;
        const visibleCount = stage === 2 ? Math.ceil(arrows.length / 2) : arrows.length;
        arrows.slice(0, visibleCount).forEach(([di, ri]) => {
          const y1 = yPos(domain, di);
          const y2 = yPos(range, ri);
          const bad = (counts.get(di) ?? 0) > 1;
          const color = bad ? '#d1435b' : '#2356d4';
          svg.append(el('path', {
            d: `M ${startX} ${y1} C ${startX + 42} ${y1}, ${endX - 42} ${y2}, ${endX - 5} ${y2}`,
            fill: 'none', stroke: color, 'stroke-width': bad ? 2.8 : 2.2,
          }));
          svg.append(el('polygon', {
            points: `${endX},${y2} ${endX - 9},${y2 - 4.5} ${endX - 9},${y2 + 4.5}`,
            fill: color,
          }));
          activeAnchor = { x: (startX + endX) / 2, y: (y1 + y2) / 2, tone: bad ? 'rise' : 'run' };
        });
      }
    }

    container.querySelector('[data-toggle-arrow]')?.addEventListener('click', () => {
      extraBadArrow = !extraBadArrow;
      draw();
      callbacks.onInteract?.();
      callbacks.onStateChange?.({ isFunction: !extraBadArrow });
    });

    draw();
    return {
      element: container,
      setTimelineState({ stage }) {
        const next = stage ?? 4;
        if (next !== currentStage) { currentStage = next; draw(); }
      },
      getCursorAnchor() {
        const pt = clientPointFromSvg(svg, activeAnchor.x, activeAnchor.y);
        return pt ? { ...pt, tone: activeAnchor.tone, locked: false } : null;
      },
      setHighlight() {},
      setInteractive() {},
      replay() { currentStage = 4; draw(); },
      destroy() {},
    };
  }

  // ── 6. Sequence Hops Primitive (Chapter 8 · Arithmetic Sequences) ──────────
  function createSequenceHops(container, spec, callbacks = {}) {
    const W = 400;
    const H = 192;
    let currentStage = 4;
    let t1 = spec.t1 ?? (Array.isArray(spec.terms) ? spec.terms[0] : 3);
    let d = spec.d ?? spec.diff ?? (Array.isArray(spec.terms) && spec.terms.length >= 2 ? spec.terms[1] - spec.terms[0] : 4);
    const count = spec.count ?? (Array.isArray(spec.terms) ? spec.terms.length : 5);
    const interactive = Boolean(spec.interactiveD);

    container.innerHTML = `
      <div class="diagram-header">
        <figcaption>${spec.title ?? 'Arithmetic Sequence'}</figcaption>
        <span class="slope-pill" data-seq-pill></span>
      </div>
      <div class="diagram-canvas-wrap">
        <svg class="diagram-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${MM.escapeHtml(spec.title ?? 'Arithmetic sequence hops')}"></svg>
      </div>
      ${interactive ? `
        <div class="diagram-tools">
          <div class="tools-row">
            <label class="slider-field">
              <span>Common difference d: <strong data-d-val>${d > 0 ? `+${d}` : d}</strong></span>
              <input type="range" min="-5" max="6" step="1" value="${d}" data-d-slider>
            </label>
          </div>
        </div>` : ''}
    `;

    const svg = container.querySelector('svg');
    const pill = container.querySelector('[data-seq-pill]');
    const dSlider = container.querySelector('[data-d-slider]');
    const dValEl = container.querySelector('[data-d-val]');
    let activeAnchor = { x: 200, y: 100, tone: 'rise' };

    function draw() {
      svg.replaceChildren();
      const stage = currentStage;
      if (stage <= 0) return;

      const stepX = (W - 76) / Math.max(1, count - 1);
      const yBox = 122;
      const dStr = d >= 0 ? `+${d}` : `−${Math.abs(d)}`;
      if (pill) pill.textContent = spec.badge ?? `t₁ = ${t1}, d = ${dStr}`;

      const shown = stage === 1 ? 1 : stage === 2 ? Math.min(3, count) : count;
      for (let i = 0; i < shown; i++) {
        const cx = 38 + i * stepX;
        const val = Array.isArray(spec.terms) && !interactive ? spec.terms[i] : t1 + i * d;
        svg.append(el('rect', {
          x: cx - 26, y: yBox - 22, width: 52, height: 44, rx: 12,
          fill: i === 0 ? '#eef3ff' : '#ffffff',
          stroke: i === 0 ? '#2356d4' : '#cbd5e1', 'stroke-width': 2.2,
        }));
        svg.append(el('text', {
          x: cx, y: yBox + 6, 'text-anchor': 'middle',
          fill: '#1a2234', 'font-size': 16, 'font-weight': 750,
        }, String(val)));
        svg.append(el('text', {
          x: cx, y: yBox + 38, 'text-anchor': 'middle',
          fill: '#66738a', 'font-size': 11.5, 'font-weight': 700,
        }, `t${i + 1}`));

        if (i > 0 && stage >= 2) {
          const px = 38 + (i - 1) * stepX;
          const midX = (px + cx) / 2;
          const arcColor = d >= 0 ? '#147a56' : '#d1435b';
          svg.append(el('path', {
            d: `M ${px + 4} ${yBox - 24} Q ${midX} ${yBox - 74} ${cx - 4} ${yBox - 24}`,
            fill: 'none', stroke: arcColor, 'stroke-width': 2.3,
          }));
          svg.append(el('polygon', {
            points: `${cx - 3},${yBox - 23} ${cx - 11},${yBox - 28} ${cx - 6},${yBox - 34}`,
            fill: arcColor,
          }));
          svg.append(el('rect', {
            x: midX - 18, y: yBox - 70, width: 36, height: 22, rx: 11,
            fill: d >= 0 ? '#ecf8f3' : '#fdf0f2', stroke: arcColor, 'stroke-width': 1.4,
          }));
          svg.append(el('text', {
            x: midX, y: yBox - 55, 'text-anchor': 'middle',
            fill: arcColor, 'font-size': 11.5, 'font-weight': 750,
          }, dStr));
          activeAnchor = { x: midX, y: yBox - 58, tone: d >= 0 ? 'emerald' : 'rise' };
        }
      }
    }

    if (dSlider) {
      dSlider.addEventListener('input', () => {
        d = Number(dSlider.value);
        if (dValEl) dValEl.textContent = d >= 0 ? `+${d}` : `−${Math.abs(d)}`;
        draw();
        callbacks.onInteract?.();
        callbacks.onStateChange?.({ d, t5: t1 + 4 * d });
      });
    }

    draw();
    return {
      element: container,
      setTimelineState({ stage }) {
        const next = stage ?? 4;
        if (next !== currentStage) { currentStage = next; draw(); }
      },
      getCursorAnchor() {
        const pt = clientPointFromSvg(svg, activeAnchor.x, activeAnchor.y);
        return pt ? { ...pt, tone: activeAnchor.tone, locked: false } : null;
      },
      setHighlight() {},
      setInteractive() {},
      replay() { currentStage = 4; draw(); },
      destroy() {},
    };
  }

  // ── 7. Pay Breakdown Bar Primitive (Chapter 8 · Financial Literacy) ────────
  function createPayBreakdown(container, spec) {
    const segments = spec.segments ?? []; // [{ label, amount, color, stage }]
    const W = 400;
    const H = Math.max(176, 118 + segments.length * 26);
    let currentStage = 4;
    const totalLabel = spec.totalLabel ?? spec.badge ?? '';

    container.innerHTML = `
      <div class="diagram-header">
        <figcaption>${spec.title ?? 'Pay Breakdown'}</figcaption>
        ${totalLabel ? `<span class="slope-pill" data-pay-tot hidden>${totalLabel}</span>` : ''}
      </div>
      <div class="diagram-canvas-wrap">
        <svg class="diagram-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${MM.escapeHtml(spec.title ?? 'Pay breakdown chart')}"></svg>
      </div>
    `;

    const svg = container.querySelector('svg');
    const totEl = container.querySelector('[data-pay-tot]');
    const total = segments.reduce((s, x) => s + x.amount, 0) || 1;
    let activeAnchor = { x: 200, y: 74, tone: 'emerald' };

    function draw() {
      svg.replaceChildren();
      const stage = currentStage;
      if (stage <= 0) return;
      if (totEl) totEl.hidden = stage < 3;

      const x0 = 24;
      const barW = W - 48;
      const barY = 38;
      const barH = 44;

      // Track background
      svg.append(el('rect', { x: x0, y: barY, width: barW, height: barH, rx: 10, fill: '#f6f4ee', stroke: '#e5e1d8', 'stroke-width': 1.5 }));

      let cursorX = x0;
      segments.forEach((seg, idx) => {
        if ((seg.stage ?? 1) > stage) return;
        const w = (seg.amount / total) * barW;
        svg.append(el('rect', {
          x: cursorX + 1, y: barY + 1, width: Math.max(4, w - 2), height: barH - 2, rx: 8,
          fill: seg.color ?? '#2356d4',
        }));
        if (w > 54) {
          svg.append(el('text', {
            x: cursorX + w / 2, y: barY + 27, 'text-anchor': 'middle',
            fill: '#ffffff', 'font-size': 12, 'font-weight': 750,
          }, `$${seg.amount.toFixed(0)}`));
        }
        // Clean single-column legend beneath bar so long labels never overlap
        const ly = 112 + idx * 25;
        svg.append(el('rect', { x: 26, y: ly - 10, width: 12, height: 12, rx: 3, fill: seg.color ?? '#2356d4' }));
        svg.append(el('text', {
          x: 44, y: ly, fill: '#1a2234', 'font-size': 12.2, 'font-weight': 650,
        }, `${seg.label}: $${seg.amount.toFixed(2)}`));

        activeAnchor = { x: cursorX + w / 2, y: barY + barH / 2, tone: 'emerald' };
        cursorX += w;
      });
    }

    draw();
    return {
      element: container,
      setTimelineState({ stage }) {
        const next = stage ?? 4;
        if (next !== currentStage) { currentStage = next; draw(); }
      },
      getCursorAnchor() {
        const pt = clientPointFromSvg(svg, activeAnchor.x, activeAnchor.y);
        return pt ? { ...pt, tone: activeAnchor.tone, locked: false } : null;
      },
      setHighlight() {},
      setInteractive() {},
      replay() { currentStage = 4; draw(); },
      destroy() {},
    };
  }

  // ── 8. Linear System Graph (Chapter 7 · Two-Line Intersection / Parallel / Coincident)
  function createSystemGraph(container, spec) {
    const W = 400;
    const H = 300;
    const b = spec.bounds ?? { left: -6, right: 6, bottom: -6, top: 6 };
    const padL = b.top >= 1000 ? 48 : 36;
    const padR = 26;
    const padT = 26;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const toX = (x) => padL + ((x - b.left) / (b.right - b.left)) * plotW;
    const toY = (y) => padT + ((b.top - y) / (b.top - b.bottom)) * plotH;
    let currentStage = 4;

    container.innerHTML = `
      <div class="diagram-header">
        <figcaption>${spec.title ?? 'System of Linear Equations'}</figcaption>
        ${spec.badge ? `<span class="slope-pill" data-sys-badge hidden>${spec.badge}</span>` : ''}
      </div>
      <div class="diagram-canvas-wrap">
        <svg class="diagram-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${MM.escapeHtml(spec.title ?? 'System of linear equations graph')}"></svg>
      </div>
      <div class="diagram-footer">
        <div class="legend">
          <span class="key key-blue">${spec.l1Label ?? 'Line 1'}</span>
          <span class="key key-red">${spec.l2Label ?? 'Line 2'}</span>
        </div>
      </div>
    `;

    const svg = container.querySelector('svg');
    const badge = container.querySelector('[data-sys-badge]');
    let activeAnchor = { x: W / 2, y: H / 2, tone: 'emerald' };

    function clipLineToBox(p1, p2) {
      const dx = p2[0] - p1[0];
      const dy = p2[1] - p1[1];
      const pts = [];
      if (Math.abs(dx) > 1e-6) {
        for (const x of [b.left, b.right]) {
          const y = p1[1] + ((x - p1[0]) / dx) * dy;
          if (y >= b.bottom - 1e-4 && y <= b.top + 1e-4) pts.push([x, y]);
        }
      }
      if (Math.abs(dy) > 1e-6) {
        for (const y of [b.bottom, b.top]) {
          const x = p1[0] + ((y - p1[1]) / dy) * dx;
          if (x >= b.left - 1e-4 && x <= b.right + 1e-4) pts.push([x, y]);
        }
      }
      if (pts.length < 2) return [p1, p2];
      let best = [pts[0], pts[1]];
      let maxD = -1;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
          if (d > maxD) { maxD = d; best = [pts[i], pts[j]]; }
        }
      }
      return best;
    }

    function smartStep(span, preferred) {
      if (preferred && span / preferred <= 20) return preferred;
      const raw = span / 8;
      const mag = Math.pow(10, Math.floor(Math.log10(raw || 1)));
      const norm = raw / mag;
      return (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10) * mag;
    }

    function draw() {
      svg.replaceChildren();
      const stage = currentStage;
      if (stage <= 0) return;
      if (badge) badge.hidden = stage < 3;

      const xSpan = b.right - b.left;
      const ySpan = b.top - b.bottom;
      const xGridStep = spec.xStep ?? (xSpan <= 20 ? 1 : smartStep(xSpan, spec.tickStep));
      const yGridStep = spec.yStep ?? (ySpan <= 20 ? 1 : smartStep(ySpan, spec.tickStep));
      const xLabelStep = spec.xStep ?? smartStep(xSpan, spec.tickStep);
      const yLabelStep = spec.yStep ?? smartStep(ySpan, spec.tickStep);

      const xAxisY = Math.min(H - padB, Math.max(padT, toY(0)));
      const yAxisX = Math.min(W - padR, Math.max(padL, toX(0)));

      for (let x = Math.ceil(b.left / xGridStep) * xGridStep; x <= b.right + 1e-6; x += xGridStep) {
        const px = toX(x);
        const isZero = Math.abs(x) < 1e-6;
        svg.append(el('line', { x1: px, y1: padT, x2: px, y2: H - padB, stroke: isZero ? '#334155' : '#e2e8f0', 'stroke-width': isZero ? 1.8 : 1 }));
        if (!isZero && Math.abs(x % xLabelStep) < 1e-6) {
          svg.append(el('text', { x: px, y: xAxisY + 15, 'text-anchor': 'middle', fill: '#64748b', 'font-size': 10.5 }, String(Math.round(x * 100) / 100)));
        }
      }
      for (let y = Math.ceil(b.bottom / yGridStep) * yGridStep; y <= b.top + 1e-6; y += yGridStep) {
        const py = toY(y);
        const isZero = Math.abs(y) < 1e-6;
        svg.append(el('line', { x1: padL, y1: py, x2: W - padR, y2: py, stroke: isZero ? '#334155' : '#e2e8f0', 'stroke-width': isZero ? 1.8 : 1 }));
        if (!isZero && Math.abs(y % yLabelStep) < 1e-6) {
          svg.append(el('text', { x: yAxisX - 8, y: py + 4, 'text-anchor': 'end', fill: '#64748b', 'font-size': 10.5 }, String(Math.round(y * 100) / 100)));
        }
      }

      if (spec.line1 && stage >= 1) {
        const [p1, p2] = clipLineToBox(spec.line1[0], spec.line1[1]);
        svg.append(el('line', {
          x1: toX(p1[0]), y1: toY(p1[1]), x2: toX(p2[0]), y2: toY(p2[1]),
          stroke: '#2356d4', 'stroke-width': 3.2, 'stroke-linecap': 'round',
        }));
        activeAnchor = { x: toX((p1[0] + p2[0]) / 2), y: toY((p1[1] + p2[1]) / 2), tone: 'run' };
      }

      if (spec.line2 && stage >= 2) {
        const [q1, q2] = clipLineToBox(spec.line2[0], spec.line2[1]);
        svg.append(el('line', {
          x1: toX(q1[0]), y1: toY(q1[1]), x2: toX(q2[0]), y2: toY(q2[1]),
          stroke: '#d1435b', 'stroke-width': 3.2, 'stroke-linecap': 'round',
          'stroke-dasharray': spec.coincident ? '9 6' : 'none',
        }));
        activeAnchor = { x: toX((q1[0] + q2[0]) / 2), y: toY((q1[1] + q2[1]) / 2), tone: 'rise' };
      }

      if (spec.intersection && stage >= 3) {
        const [ix, iy] = spec.intersection;
        const cx = toX(ix);
        const cy = toY(iy);
        svg.append(el('circle', { cx, cy, r: 9, fill: 'rgba(20, 122, 86, 0.18)', stroke: '#147a56', 'stroke-width': 2 }));
        svg.append(el('circle', { cx, cy, r: 4.5, fill: '#147a56', stroke: '#fff', 'stroke-width': 1.5 }));
        const lx = cx > W - 110 ? cx - 12 : cx + 12;
        const anchor = cx > W - 110 ? 'end' : 'start';
        const ly = cy < padT + 20 ? cy + 18 : cy - 10;
        svg.append(el('text', { x: lx, y: ly, 'text-anchor': anchor, fill: '#147a56', 'font-size': 13, 'font-weight': 750 }, MM.formatCoord([ix, iy])));
        activeAnchor = { x: cx, y: cy, tone: 'emerald' };
      }
    }

    draw();
    return {
      element: container,
      setTimelineState({ stage }) {
        const next = stage ?? 4;
        if (next !== currentStage) { currentStage = next; draw(); }
      },
      getCursorAnchor() {
        const pt = clientPointFromSvg(svg, activeAnchor.x, activeAnchor.y);
        return pt ? { ...pt, tone: activeAnchor.tone, locked: false } : null;
      },
      setHighlight() {},
      setInteractive() {},
      replay() { currentStage = 4; draw(); },
      destroy() {},
    };
  }

  // ── 9. Story / Domain-Range Graph (Chapter 5 · Interpreting Graphs & Domain/Range)
  function createStoryGraph(container, spec) {
    const W = 400;
    const H = 280;
    const b = spec.bounds ?? { left: -4, right: 6, bottom: -3, top: 6 };
    const padL = b.top >= 1000 ? 58 : 48;
    const padR = 26;
    const padT = 26;
    const padB = 40;
    const toX = (x) => padL + ((x - b.left) / (b.right - b.left)) * (W - padL - padR);
    const toY = (y) => padT + ((b.top - y) / (b.top - b.bottom)) * (H - padT - padB);
    let currentStage = 4;

    container.innerHTML = `
      <div class="diagram-header">
        <figcaption>${spec.title ?? 'Graph of a Relation'}</figcaption>
        ${spec.badge ? `<span class="slope-pill" data-sg-badge hidden>${spec.badge}</span>` : ''}
      </div>
      <div class="diagram-canvas-wrap">
        <svg class="diagram-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${MM.escapeHtml(spec.title ?? 'Function graph')}"></svg>
      </div>
    `;

    const svg = container.querySelector('svg');
    const badge = container.querySelector('[data-sg-badge]');
    let activeAnchor = { x: W / 2, y: H / 2, tone: 'run' };

    function draw() {
      svg.replaceChildren();
      const stage = currentStage;
      if (stage <= 0) return;
      if (badge) badge.hidden = stage < 3;

      const xStep = spec.xStep ?? 1;
      const yStep = spec.yStep ?? 1;
      for (let x = Math.ceil(b.left / xStep) * xStep; x <= b.right + 1e-6; x += xStep) {
        const px = toX(x);
        svg.append(el('line', { x1: px, y1: padT, x2: px, y2: H - padB, stroke: Math.abs(x) < 1e-6 ? '#334155' : '#e2e8f0', 'stroke-width': Math.abs(x) < 1e-6 ? 1.8 : 1 }));
        svg.append(el('text', { x: px, y: H - padB + 15, 'text-anchor': 'middle', fill: '#64748b', 'font-size': 10.5 }, String(Math.round(x * 100) / 100)));
      }
      for (let y = Math.ceil(b.bottom / yStep) * yStep; y <= b.top + 1e-6; y += yStep) {
        const py = toY(y);
        svg.append(el('line', { x1: padL, y1: py, x2: W - padR, y2: py, stroke: Math.abs(y) < 1e-6 ? '#334155' : '#e2e8f0', 'stroke-width': Math.abs(y) < 1e-6 ? 1.8 : 1 }));
        svg.append(el('text', { x: padL - 7, y: py + 4, 'text-anchor': 'end', fill: '#64748b', 'font-size': 10.2 }, String(Math.round(y * 100) / 100)));
      }

      if (spec.xLabel) svg.append(el('text', { x: (padL + W - padR) / 2, y: H - 5, 'text-anchor': 'middle', fill: '#3c485e', 'font-size': 11, 'font-weight': 700 }, spec.xLabel));
      if (spec.yLabel) svg.append(el('text', { x: 13, y: (padT + H - padB) / 2, 'text-anchor': 'middle', fill: '#3c485e', 'font-size': 11, 'font-weight': 700, transform: `rotate(-90 13 ${(padT + H - padB) / 2})` }, spec.yLabel));

      // Domain & Range shadow bands on axes
      if (spec.domainBand && stage >= 3) {
        const [x1, x2] = spec.domainBand;
        const yAx = toY(Math.max(b.bottom, Math.min(b.top, 0)));
        svg.append(el('line', { x1: toX(x1), y1: yAx, x2: toX(x2), y2: yAx, stroke: '#2356d4', 'stroke-width': 5.5, 'stroke-linecap': 'round', opacity: 0.72 }));
      }
      if (spec.rangeBand && stage >= 4) {
        const [y1, y2] = spec.rangeBand;
        const xAx = toX(Math.max(b.left, Math.min(b.right, 0)));
        svg.append(el('line', { x1: xAx, y1: toY(y1), x2: xAx, y2: toY(y2), stroke: '#d1435b', 'stroke-width': 5.5, 'stroke-linecap': 'round', opacity: 0.72 }));
      }

      // Polyline / points
      const pts = spec.points ?? [];
      if (pts.length >= 2 && !spec.discrete) {
        const showN = stage === 1 ? Math.min(2, pts.length) : pts.length;
        const dStr = pts.slice(0, showN).map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${toX(x)} ${toY(y)}`).join(' ');
        svg.append(el('path', { d: dStr, fill: 'none', stroke: '#1e3366', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
        const last = pts[showN - 1];
        activeAnchor = { x: toX(last[0]), y: toY(last[1]), tone: 'run' };
      }

      // Vertical line test bar if specified
      if (spec.vltX !== undefined && stage >= 2) {
        const vx = toX(spec.vltX);
        svg.append(el('line', { x1: vx, y1: padT, x2: vx, y2: H - padB, stroke: '#d1435b', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }));
      }

      for (const p of pts) {
        const [x, y, opt] = p;
        const open = opt === 'open';
        const hasLabel = typeof opt === 'string' && opt.length > 0 && opt !== 'dot' && opt !== 'open';
        const showDot = spec.discrete || opt === 'dot' || open || hasLabel || p === pts[0] || p === pts[pts.length - 1];
        if (!showDot) continue;
        const px = toX(x);
        const py = toY(y);
        svg.append(el('circle', {
          cx: px, cy: py, r: 4.8,
          fill: open ? '#ffffff' : '#1e3366', stroke: '#1e3366', 'stroke-width': 2.2,
        }));
        if (hasLabel) {
          const anchor = px > W - padR - 46 ? 'end' : px < padL + 26 ? 'start' : 'middle';
          const lx = anchor === 'end' ? px - 6 : anchor === 'start' ? px + 7 : px;
          const ly = py < padT + 18 ? py + 17 : py - 9;
          svg.append(el('text', {
            x: lx, y: ly, 'text-anchor': anchor,
            fill: '#1e3366', 'font-size': 11.2, 'font-weight': 750,
          }, opt));
        }
      }
    }

    draw();
    return {
      element: container,
      setTimelineState({ stage }) {
        const next = stage ?? 4;
        if (next !== currentStage) { currentStage = next; draw(); }
      },
      getCursorAnchor() {
        const pt = clientPointFromSvg(svg, activeAnchor.x, activeAnchor.y);
        return pt ? { ...pt, tone: activeAnchor.tone, locked: false } : null;
      },
      setHighlight() {},
      setInteractive() {},
      replay() { currentStage = 4; draw(); },
      destroy() {},
    };
  }

  // ── 10. Balance Scale Primitive (Pre-Algebra · Solving Equations) ───────────
  function createBalanceScale(container, spec) {
    const W = 420;
    const H = 248;
    const stages = spec.stages ?? [
      { leftX: 2, leftOnes: 3, rightOnes: 11, caption: '2x + 3 = 11' },
    ];
    let currentStage = stages.length;

    container.innerHTML = `
      <div class="diagram-header">
        <figcaption>${spec.title ?? 'Equation Balance Scale'}</figcaption>
        <span class="slope-pill" data-bs-cap></span>
      </div>
      <div class="diagram-canvas-wrap">
        <svg class="diagram-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${MM.escapeHtml(spec.title ?? 'Equation balance scale')}"></svg>
      </div>
      <div class="diagram-footer">
        <div class="legend">
          <span class="key key-blue">Mystery box (x)</span>
          <span class="key key-amber">Unit block (1)</span>
        </div>
        <span class="slope-pill" data-bs-act hidden></span>
      </div>
    `;

    const svg = container.querySelector('svg');
    const capEl = container.querySelector('[data-bs-cap]');
    const actEl = container.querySelector('[data-bs-act]');
    let activeAnchor = { x: W / 2, y: 120, tone: 'run' };

    function drawPanItems(panCx, panY, xCount, onesCount, highlightDone) {
      const boxW = 30;
      const boxH = 30;
      const unitW = 18;
      const unitH = 18;
      const items = [];
      for (let i = 0; i < Math.max(0, xCount); i++) items.push('x');
      // Draw x boxes on bottom row left, unit blocks stacked neatly next to them
      const xTotalW = xCount > 0 ? xCount * (boxW + 5) - 5 : 0;
      const cols = onesCount > 6 ? 4 : Math.max(1, Math.min(4, onesCount));
      const onesW = onesCount > 0 ? cols * (unitW + 3) - 3 : 0;
      const gap = xCount > 0 && onesCount > 0 ? 12 : 0;
      const totalW = xTotalW + gap + onesW;
      let startX = panCx - totalW / 2;

      for (let i = 0; i < xCount; i++) {
        const bx = startX + i * (boxW + 5);
        const by = panY - boxH - 4;
        svg.append(el('rect', {
          x: bx, y: by, width: boxW, height: boxH, rx: 7,
          fill: highlightDone ? '#e7f6ef' : '#eef3ff',
          stroke: highlightDone ? '#147a56' : '#2356d4',
          'stroke-width': 2.2,
        }));
        svg.append(el('text', {
          x: bx + boxW / 2, y: by + 20, 'text-anchor': 'middle',
          fill: highlightDone ? '#147a56' : '#1e3366', 'font-size': 14.5, 'font-weight': 800,
        }, 'x'));
      }

      if (onesCount > 0) {
        const ox0 = startX + xTotalW + gap;
        for (let i = 0; i < onesCount; i++) {
          const r = Math.floor(i / cols);
          const c = i % cols;
          const ux = ox0 + c * (unitW + 3);
          const uy = panY - (r + 1) * (unitH + 3) - 2;
          svg.append(el('rect', {
            x: ux, y: uy, width: unitW, height: unitH, rx: 4,
            fill: '#fef3c7', stroke: '#b45309', 'stroke-width': 1.6,
          }));
          svg.append(el('text', {
            x: ux + unitW / 2, y: uy + 13, 'text-anchor': 'middle',
            fill: '#92400e', 'font-size': 10.5, 'font-weight': 750,
          }, '1'));
        }
      }
    }

    function draw() {
      svg.replaceChildren();
      if (currentStage <= 0) return;
      const idx = Math.max(0, Math.min(stages.length - 1, Math.round(currentStage) - 1));
      const st = stages[idx];
      if (capEl) capEl.textContent = st.caption ?? '';
      if (actEl) {
        actEl.hidden = !st.action;
        actEl.textContent = st.action ?? '';
      }

      const cx = W / 2;
      const beamY = 178;
      const panY = 166;
      const leftX = 104;
      const rightX = W - 104;

      // Fulcrum base & triangle
      svg.append(el('rect', { x: cx - 54, y: 222, width: 108, height: 10, rx: 5, fill: '#cbd5e1' }));
      svg.append(el('polygon', {
        points: `${cx},${beamY + 4} ${cx - 24},222 ${cx + 24},222`,
        fill: '#e2e8f0', stroke: '#64748b', 'stroke-width': 2,
      }));
      // Balance beam
      svg.append(el('line', {
        x1: leftX - 40, y1: beamY, x2: rightX + 40, y2: beamY,
        stroke: '#1e3366', 'stroke-width': 4.5, 'stroke-linecap': 'round',
      }));
      svg.append(el('circle', { cx, cy: beamY, r: 5.5, fill: '#2356d4' }));

      // Equals sign on fulcrum
      svg.append(el('text', {
        x: cx, y: 212, 'text-anchor': 'middle',
        fill: '#1e3366', 'font-size': 15, 'font-weight': 850,
      }, '='));

      // Left & Right pans
      [leftX, rightX].forEach((px) => {
        svg.append(el('line', { x1: px, y1: beamY, x2: px, y2: panY, stroke: '#64748b', 'stroke-width': 2.5 }));
        svg.append(el('rect', {
          x: px - 68, y: panY, width: 136, height: 7, rx: 3.5,
          fill: '#94a3b8',
        }));
      });

      const isFinal = Boolean(st.solved || idx === stages.length - 1);
      drawPanItems(leftX, panY, st.leftX ?? 0, st.leftOnes ?? 0, isFinal);
      drawPanItems(rightX, panY, st.rightX ?? 0, st.rightOnes ?? 0, isFinal);

      if (st.action) {
        svg.append(el('rect', {
          x: cx - 86, y: 14, width: 172, height: 26, rx: 13,
          fill: isFinal ? '#e7f6ef' : '#eef3ff',
          stroke: isFinal ? '#147a56' : '#2356d4',
          'stroke-width': 1.5,
        }));
        svg.append(el('text', {
          x: cx, y: 31, 'text-anchor': 'middle',
          fill: isFinal ? '#147a56' : '#1d4ed8', 'font-size': 12.2, 'font-weight': 750,
        }, st.action));
      }

      activeAnchor = { x: cx, y: 120, tone: isFinal ? 'emerald' : 'run' };
    }

    draw();
    return {
      element: container,
      setTimelineState({ stage }) {
        const next = stage ?? stages.length;
        if (next !== currentStage) { currentStage = next; draw(); }
      },
      getCursorAnchor() {
        const pt = clientPointFromSvg(svg, activeAnchor.x, activeAnchor.y);
        return pt ? { ...pt, tone: activeAnchor.tone, locked: false } : null;
      },
      setHighlight() {},
      setInteractive() {},
      replay() { currentStage = stages.length; draw(); },
      destroy() {},
    };
  }

  // ── 11. Fraction Bars Primitive (Pre-Algebra · Equivalent & Ops) ──────────
  function createFractionBars(container, spec) {
    const W = 420;
    const rows = spec.rows ?? [
      { label: '2/3', parts: 3, shaded: 2, stage: 1 },
      { label: '4/6', parts: 6, shaded: 4, stage: 2 },
      { label: '8/12', parts: 12, shaded: 8, stage: 3 },
    ];
    const H = Math.max(150, 48 + rows.length * 52);
    let currentStage = 4;

    container.innerHTML = `
      <div class="diagram-header">
        <figcaption>${spec.title ?? 'Visual Fraction Strips'}</figcaption>
        ${spec.badge ? `<span class="slope-pill">${spec.badge}</span>` : ''}
      </div>
      <div class="diagram-canvas-wrap">
        <svg class="diagram-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${MM.escapeHtml(spec.title ?? 'Visual fraction bars')}"></svg>
      </div>
      <div class="diagram-footer">
        <div class="legend">
          <span class="key key-blue">Shaded part</span>
          <span class="key key-amber">Whole (1)</span>
        </div>
      </div>
    `;

    const svg = container.querySelector('svg');
    let activeAnchor = { x: W / 2, y: H / 2, tone: 'run' };

    function draw() {
      svg.replaceChildren();
      if (currentStage <= 0) return;

      const barX = 74;
      const barW = W - 98;
      const barH = 30;
      let lastY = 40;

      rows.forEach((row, idx) => {
        if ((row.stage ?? 1) > currentStage) return;
        const y = 26 + idx * 52;
        lastY = y + barH / 2;
        const parts = Math.max(1, row.parts || 1);
        const shaded = Math.max(0, Math.min(parts, row.shaded || 0));
        const fillCol = row.color === 'emerald' ? '#147a56' : row.color === 'red' ? '#d1435b' : '#2356d4';
        const softCol = row.color === 'emerald' ? '#d1fae5' : row.color === 'red' ? '#fde2e7' : '#dbeafe';

        svg.append(el('text', {
          x: barX - 12, y: y + 20, 'text-anchor': 'end',
          fill: '#1e3366', 'font-size': 14, 'font-weight': 800,
        }, row.label ?? `${shaded}/${parts}`));

        const segW = barW / parts;
        for (let i = 0; i < parts; i++) {
          svg.append(el('rect', {
            x: barX + i * segW, y, width: segW, height: barH,
            fill: i < shaded ? softCol : '#f8fafc',
            stroke: i < shaded ? fillCol : '#cbd5e1',
            'stroke-width': 1.8,
          }));
        }
        // Crisp outer frame
        svg.append(el('rect', {
          x: barX, y, width: barW, height: barH, rx: 4,
          fill: 'none', stroke: '#1e3366', 'stroke-width': 2,
        }));
        if (row.note) {
          svg.append(el('text', {
            x: barX + barW, y: y - 6, 'text-anchor': 'end',
            fill: '#64748b', 'font-size': 11, 'font-weight': 650,
          }, row.note));
        }
      });

      activeAnchor = { x: barX + barW * 0.5, y: lastY, tone: 'run' };
    }

    draw();
    return {
      element: container,
      setTimelineState({ stage }) {
        const next = stage ?? 4;
        if (next !== currentStage) { currentStage = next; draw(); }
      },
      getCursorAnchor() {
        const pt = clientPointFromSvg(svg, activeAnchor.x, activeAnchor.y);
        return pt ? { ...pt, tone: activeAnchor.tone, locked: false } : null;
      },
      setHighlight() {},
      setInteractive() {},
      replay() { currentStage = 4; draw(); },
      destroy() {},
    };
  }

  MM.registerVisual('right-triangle', createRightTriangle);
  MM.registerVisual('factor-tree', createFactorTree);
  MM.registerVisual('area-model', createAreaModel);
  MM.registerVisual('number-line', createNumberLine);
  MM.registerVisual('mapping-diagram', createMappingDiagram);
  MM.registerVisual('sequence-hops', createSequenceHops);
  MM.registerVisual('pay-breakdown', createPayBreakdown);
  MM.registerVisual('system-graph', createSystemGraph);
  MM.registerVisual('story-graph', createStoryGraph);
  MM.registerVisual('balance-scale', createBalanceScale);
  MM.registerVisual('fraction-bars', createFractionBars);
})(window.MM);
