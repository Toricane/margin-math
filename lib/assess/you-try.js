'use strict';

// Staged interactive You Try pause cards supporting prose prompts, KaTeX math,
// optional promptVisuals / promptGraphs, and answerVisuals / answerGraphs.
(function (MM) {
  MM.createYouTryCard = (spec, { nextLabel = 'Continue lecture', onContinue } = {}) => {
    const card = document.createElement('div');
    card.className = 'you-try-card';
    card.hidden = true;

    const rawLabel = spec.label ?? spec.title ?? '';
    const cleanLabel = rawLabel.replace(/^You Try\s*·\s*/i, '');
    const tipText = spec.tip ?? spec.hint ?? '';
    const promptVisuals = spec.promptGraphs ?? (spec.promptVisual ? [spec.promptVisual] : []);
    const answerVisuals = spec.answerGraphs ?? (spec.answerVisual ? [spec.answerVisual] : []);

    card.innerHTML = `
      <div class="yt-top">
        <span class="yt-badge">◆ You Try</span>
        <span class="yt-label">${MM.escapeHtml(cleanLabel)}</span>
        <span class="yt-state" hidden></span>
      </div>
      ${spec.prompt ? `<p class="yt-prompt-text">${MM.escapeHtml(spec.prompt)}</p>` : ''}
      ${spec.math ? '<div class="board-math yt-prompt-math"></div>' : ''}
      ${promptVisuals.length ? `<div class="yt-graphs-grid yt-prompt-graphs${promptVisuals.length === 1 ? ' is-single' : ''}"></div>` : ''}
      ${tipText ? `<p class="yt-tip">${MM.escapeHtml(tipText)}</p>` : ''}
      <div class="yt-footer">
        <details class="yt-reveal">
          <summary>Reveal worked answer</summary>
          <div class="yt-answer-body">
            ${spec.answer ? `<p class="yt-answer-text">${MM.escapeHtml(spec.answer)}</p>` : ''}
            ${spec.answerMath ? '<div class="board-math yt-answer-math"></div>' : ''}
            ${answerVisuals.length ? `<div class="yt-graphs-grid yt-answer-graphs${answerVisuals.length === 1 ? ' is-single' : ''}"></div>` : ''}
          </div>
        </details>
        <button type="button" class="primary yt-continue-btn" hidden>
          <span>${MM.escapeHtml(nextLabel)}</span>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
        </button>
      </div>
    `;

    if (spec.math) {
      katex.render(spec.math, card.querySelector('.yt-prompt-math'), { displayMode: true });
    }
    if (spec.answerMath) {
      katex.render(spec.answerMath, card.querySelector('.yt-answer-math'), { displayMode: true });
    }

    const promptCtrls = [];
    if (promptVisuals.length) {
      const grid = card.querySelector('.yt-prompt-graphs');
      for (const g of promptVisuals) {
        const fig = document.createElement('figure');
        fig.className = 'diagram diagram-mini';
        grid.append(fig);
        const ctrl = MM.createVisual(g.type ?? 'cartesian', fig, { ...g, kind: g.kind ?? 'slope', fixed: true, cues: [] }, { compact: true });
        ctrl.setTimelineState({ stage: g.promptStage ?? 2, riseProgress: 0, runProgress: 0, lineProgress: 1, activeMotion: null });
        promptCtrls.push(ctrl);
      }
    }

    const revealDetails = card.querySelector('.yt-reveal');
    let answerGraphsBuilt = false;
    revealDetails.addEventListener('toggle', () => {
      const isOpen = revealDetails.open;
      promptCtrls.forEach((ctrl, idx) => {
        const g = promptVisuals[idx];
        ctrl.setTimelineState(
          isOpen
            ? { stage: g.revealStage ?? 4, riseProgress: 1, runProgress: 1, lineProgress: 1, activeMotion: null }
            : { stage: g.promptStage ?? 2, riseProgress: 0, runProgress: 0, lineProgress: 1, activeMotion: null }
        );
      });
      if (isOpen && !answerGraphsBuilt && answerVisuals.length) {
        answerGraphsBuilt = true;
        const grid = card.querySelector('.yt-answer-graphs');
        for (const g of answerVisuals) {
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
