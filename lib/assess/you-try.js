'use strict';

// Staged interactive You Try pause cards supporting optional promptVisuals & answerVisuals.
(function (MM) {
  MM.createYouTryCard = (spec, { nextLabel = 'Continue lecture', onContinue } = {}) => {
    const card = document.createElement('div');
    card.className = 'you-try-card';
    card.hidden = true;

    const cleanLabel = (spec.label ?? '').replace(/^You Try\s*·\s*/i, '');
    card.innerHTML = `
      <div class="yt-top">
        <span class="yt-badge">◆ You Try</span>
        <span class="yt-label">${cleanLabel}</span>
        <span class="yt-state" hidden></span>
      </div>
      <div class="board-math yt-prompt-math"></div>
      ${spec.promptGraphs?.length ? '<div class="yt-graphs-grid yt-prompt-graphs"></div>' : ''}
      ${spec.tip ? `<p class="yt-tip">${spec.tip}</p>` : ''}
      <div class="yt-footer">
        <details class="yt-reveal">
          <summary>Reveal worked answer</summary>
          <div class="yt-answer-body">
            <div class="board-math yt-answer-math"></div>
            ${spec.answerGraphs?.length ? '<div class="yt-graphs-grid yt-answer-graphs"></div>' : ''}
          </div>
        </details>
        <button type="button" class="primary yt-continue-btn" hidden>
          <span>${nextLabel}</span>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
        </button>
      </div>
    `;

    katex.render(spec.math, card.querySelector('.yt-prompt-math'), { displayMode: true });
    katex.render(spec.answerMath, card.querySelector('.yt-answer-math'), { displayMode: true });

    const promptCtrls = [];
    if (spec.promptGraphs?.length) {
      const grid = card.querySelector('.yt-prompt-graphs');
      for (const g of spec.promptGraphs) {
        const fig = document.createElement('figure');
        fig.className = 'diagram diagram-mini';
        grid.append(fig);
        const ctrl = MM.createVisual(g.type ?? 'cartesian', fig, { ...g, kind: g.kind ?? 'slope', fixed: true, cues: [] }, { compact: true });
        ctrl.setTimelineState({ stage: 2, riseProgress: 0, runProgress: 0, lineProgress: 1, activeMotion: null });
        promptCtrls.push(ctrl);
      }
    }

    const revealDetails = card.querySelector('.yt-reveal');
    let answerGraphsBuilt = false;
    revealDetails.addEventListener('toggle', () => {
      const isOpen = revealDetails.open;
      for (const ctrl of promptCtrls) {
        ctrl.setTimelineState(
          isOpen
            ? { stage: 4, riseProgress: 1, runProgress: 1, lineProgress: 1, activeMotion: null }
            : { stage: 2, riseProgress: 0, runProgress: 0, lineProgress: 1, activeMotion: null }
        );
      }
      if (isOpen && !answerGraphsBuilt && spec.answerGraphs?.length) {
        answerGraphsBuilt = true;
        const grid = card.querySelector('.yt-answer-graphs');
        for (const g of spec.answerGraphs) {
          const fig = document.createElement('figure');
          fig.className = 'diagram diagram-mini';
          grid.append(fig);
          const ctrl = MM.createVisual(g.type ?? 'cartesian', fig, { ...g, kind: g.kind ?? 'slope', fixed: true, cues: [] }, { compact: true });
          ctrl.setTimelineState({ stage: 4, riseProgress: 1, runProgress: 1, lineProgress: 1, activeMotion: null });
        }
      }
    });

    card.querySelector('.yt-continue-btn').addEventListener('click', () => onContinue?.());
    return card;
  };
})(window.MM);
