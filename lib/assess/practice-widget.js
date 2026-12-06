'use strict';

// Interactive practice question widget powered by the 3-state symbolic/graphical grader,
// live KaTeX typing preview, quick symbol chips, progressive hints, and visual confirmation.
(function (MM) {
  let widgetSeq = 0;

  MM.createPracticeWidget = (practice, { onSolved, onAttempt, compact = false } = {}) => {
    const uid = ++widgetSeq;
    const wrap = document.createElement('div');
    wrap.className = `practice-widget${compact ? ' is-compact' : ''}`;

    const isMc = practice.grader?.type === 'multiple-choice';
    const isGraphPlot = practice.grader?.type === 'graph-plot';
    const inputId = `practice-input-${uid}`;
    const fbId = `practice-fb-${uid}`;

    wrap.innerHTML = `
      ${practice.given ? '<div class="board-math practice-given"></div>' : ''}
      ${practice.promptVisual ? '<div class="practice-prompt-visual"></div>' : ''}
      ${isGraphPlot
        ? `<div class="practice-plot-host"></div>
           <div class="plot-submit-row"><button class="primary check-btn" type="button" data-check-plot>Check plotted line</button></div>`
        : isMc
          ? `<div class="mc-options" role="radiogroup" aria-label="Answer choices">
               ${practice.options.map((opt) => `<button type="button" class="mc-opt" data-opt="${opt.id}">${opt.label}</button>`).join('')}
             </div>`
          : `<form class="practice-form" novalidate>
               <label class="practice-label" for="${inputId}">${practice.label ?? 'Your answer'}</label>
               <div class="answer-row">
                 <input id="${inputId}" type="text" autocomplete="off" spellcheck="false" placeholder="${practice.placeholder ?? ''}" aria-describedby="${fbId}">
                 <button class="primary check-btn" type="submit">Check answer</button>
               </div>
               <div class="live-preview" data-preview hidden></div>
               ${practice.chips?.length ? `
                 <div class="math-chips" aria-label="Insert math symbol">
                   <span class="chips-caption">Quick symbols:</span>
                   ${practice.chips.map((ch) => `<button type="button" class="math-chip" data-chip="${MM.escapeHtml(ch)}">${MM.escapeHtml(ch.trim() || ch)}</button>`).join('')}
                 </div>` : ''}
             </form>`
      }
      <p id="${fbId}" class="feedback" role="status" hidden></p>
      <div class="practice-actions">
        ${practice.hints?.length ? '<button type="button" class="chip-btn" data-hint-btn>Need a nudge?</button>' : ''}
        <button type="button" class="chip-btn" data-sol-btn>Show worked solution</button>
      </div>
      <div class="hint-drawer" hidden></div>
      <div class="solution-drawer" hidden>
        <div class="solution-grid">
          <div class="solution-text">
            ${practice.solution ? `<p class="solution-lead">${practice.solution}</p>` : ''}
            <div class="board-math practice-solution"></div>
          </div>
          <div class="solution-visual"></div>
        </div>
      </div>
    `;

    if (practice.given) {
      katex.render(practice.given, wrap.querySelector('.practice-given'), { displayMode: true });
    }
    if (practice.solutionMath) {
      katex.render(practice.solutionMath, wrap.querySelector('.practice-solution'), { displayMode: true });
    }
    if (practice.promptVisual) {
      MM.renderSolutionGraph(wrap.querySelector('.practice-prompt-visual'), practice.promptVisual);
    }

    let plotCtrl = null;
    if (isGraphPlot) {
      const fig = document.createElement('figure');
      fig.className = 'diagram diagram-mini';
      wrap.querySelector('.practice-plot-host').append(fig);
      plotCtrl = MM.createVisual('cartesian', fig, {
        title: practice.plotSpec.title ?? 'Drag both points to graph the line',
        a: practice.plotSpec.startA ?? [0, 0],
        b: practice.plotSpec.startB ?? [2, 2],
        bounds: practice.plotSpec.bounds ?? { left: -6, right: 6, bottom: -6, top: 6 },
        segment: Boolean(practice.plotSpec.segment),
        kind: 'slope',
        cues: [],
      }, { compact: true, plotAnswerMode: true });
    }

    const feedback = wrap.querySelector(`#${fbId}`);
    const hintBtn = wrap.querySelector('[data-hint-btn]');
    const solBtn = wrap.querySelector('[data-sol-btn]');
    const hintDrawer = wrap.querySelector('.hint-drawer');
    const solDrawer = wrap.querySelector('.solution-drawer');
    const solVisual = wrap.querySelector('.solution-visual');

    let hintLevel = 0;
    let visualRendered = false;
    let solvedOnce = false;

    const showVisual = () => {
      if (visualRendered) return;
      const vis = practice.solutionVisual ?? practice.visual;
      if (!vis) return;
      visualRendered = true;
      MM.renderSolutionGraph(solVisual, vis);
    };

    const handleGradeResult = (res) => {
      feedback.hidden = false;
      feedback.dataset.result = res.status;
      feedback.textContent = res.message;

      if (res.status === 'correct') {
        if (!solvedOnce) {
          solvedOnce = true;
          onAttempt?.({ correct: true, skill: practice.skill });
          onSolved?.();
        }
        solDrawer.hidden = false;
        solBtn.textContent = 'Hide solution';
        solBtn.classList.add('is-active');
        showVisual();
        if (plotCtrl && practice.grader.a && practice.grader.b) {
          plotCtrl.setTargetOverlay({ a: practice.grader.a, b: practice.grader.b });
        }
      } else if (res.status === 'incorrect') {
        onAttempt?.({ correct: false, skill: practice.skill });
      }
    };

    if (isGraphPlot) {
      wrap.querySelector('[data-check-plot]').addEventListener('click', () => {
        const cur = plotCtrl.getCurrentState();
        handleGradeResult(MM.grader.grade({ a: cur.a, b: cur.b }, practice.grader));
      });
    } else if (isMc) {
      wrap.querySelector('.mc-options').addEventListener('click', (e) => {
        const btn = e.target.closest('.mc-opt');
        if (!btn) return;
        const val = btn.dataset.opt;
        const res = MM.grader.grade(val, practice.grader);
        for (const b of wrap.querySelectorAll('.mc-opt')) {
          b.classList.toggle('is-chosen', b === btn);
          if (res.status === 'correct') b.classList.toggle('is-correct', b === btn);
          else b.classList.toggle('is-wrong', b === btn);
        }
        handleGradeResult(res);
      });
    } else {
      const input = wrap.querySelector(`#${inputId}`);
      const previewEl = wrap.querySelector('[data-preview]');

      wrap.querySelectorAll('.math-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          const insert = chip.dataset.chip;
          const start = input.selectionStart ?? input.value.length;
          const end = input.selectionEnd ?? input.value.length;
          input.value = input.value.slice(0, start) + insert + input.value.slice(end);
          input.focus();
          input.setSelectionRange(start + insert.length, start + insert.length);
          MM.grader.renderPreview(input.value, previewEl);
        });
      });

      input.addEventListener('input', () => {
        input.removeAttribute('aria-invalid');
        feedback.hidden = true;
        MM.grader.renderPreview(input.value, previewEl);
      });

      wrap.querySelector('.practice-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const res = MM.grader.grade(input.value, practice.grader);
        input.setAttribute('aria-invalid', String(res.status !== 'correct'));
        handleGradeResult(res);
      });
    }

    hintBtn?.addEventListener('click', () => {
      const hints = practice.hints ?? [];
      if (hintLevel < hints.length) {
        hintLevel++;
        hintDrawer.hidden = false;
        const p = document.createElement('p');
        p.className = 'hint-item';
        p.innerHTML = `<strong>Hint ${hintLevel}:</strong> ${hints[hintLevel - 1]}`;
        hintDrawer.append(p);
        hintBtn.textContent = hintLevel < hints.length ? 'Another nudge?' : 'All hints shown';
        if (hintLevel >= hints.length) hintBtn.disabled = true;
      }
    });

    solBtn.addEventListener('click', () => {
      const opening = solDrawer.hidden;
      solDrawer.hidden = !opening;
      solBtn.textContent = opening ? 'Hide solution' : 'Show worked solution';
      solBtn.classList.toggle('is-active', opening);
      if (opening) {
        showVisual();
        if (plotCtrl && practice.grader?.a && practice.grader?.b) {
          plotCtrl.setTargetOverlay({ a: practice.grader.a, b: practice.grader.b });
        }
      }
    });

    return wrap;
  };
})(window.MM);
