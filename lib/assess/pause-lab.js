'use strict';

// Generic inline Pause & Think Lab widget: Prediction + Mission Checklist + Interactive Visual.
(function (MM) {
  MM.createPauseLabWidget = (spec, onInteract) => {
    const wrap = document.createElement('div');
    wrap.className = 'pause-lab';

    if (spec.prediction) {
      const pred = spec.prediction;
      const predBox = document.createElement('div');
      predBox.className = 'predict-box';
      predBox.innerHTML = `
        <p class="predict-q">${pred.question}</p>
        <div class="predict-options" role="group" aria-label="Prediction choices">
          ${pred.options.map((opt) => `<button type="button" class="predict-opt" data-opt="${opt.id}">${opt.label}</button>`).join('')}
        </div>
        <p class="predict-feedback" hidden></p>
      `;
      const feedbackEl = predBox.querySelector('.predict-feedback');
      predBox.querySelector('.predict-options').addEventListener('click', (e) => {
        const btn = e.target.closest('.predict-opt');
        if (!btn) return;
        onInteract?.();
        const chosen = pred.options.find((o) => o.id === btn.dataset.opt);
        for (const b of predBox.querySelectorAll('.predict-opt')) {
          const o = pred.options.find((x) => x.id === b.dataset.opt);
          b.classList.toggle('is-chosen', b === btn);
          b.classList.toggle('is-correct', Boolean(o?.correct));
          b.classList.toggle('is-wrong', b === btn && !o?.correct);
        }
        feedbackEl.hidden = false;
        feedbackEl.dataset.tone = chosen?.correct ? 'correct' : 'info';
        feedbackEl.textContent = (chosen?.correct ? 'Good instinct! ' : 'Good thought — let’s see why: ') + pred.explanation;
      });
      wrap.append(predBox);
    }

    const labBody = document.createElement('div');
    labBody.className = 'lab-body';
    wrap.append(labBody);

    // Optional mission checklist bar
    let missionBar = null;
    const foundMissions = new Set();
    if (spec.missions?.length) {
      missionBar = document.createElement('div');
      missionBar.className = 'mission-bar';
      missionBar.innerHTML = `
        <span class="mission-label">${spec.missionPrompt ?? 'Try these goals:'}</span>
        <div class="mission-pills">
          ${spec.missions.map((m) => {
            if (m.initialDone) foundMissions.add(m.id);
            return `<span class="mission-pill${m.initialDone ? ' is-done' : ''}" data-key="${m.id}">${m.initialDone ? '✓' : '○'} ${m.label}</span>`;
          }).join('')}
        </div>
      `;
      labBody.append(missionBar);
    } else if (spec.goalBanner) {
      missionBar = document.createElement('div');
      missionBar.className = 'mission-bar';
      missionBar.innerHTML = `<span class="mission-label">${spec.goalBanner.prompt}</span>`;
      if (spec.anchorCompare) {
        missionBar.insertAdjacentHTML('beforeend', `<button type="button" class="chip-btn" data-show-alt>Compare using point B as anchor</button>`);
      }
      labBody.append(missionBar);
    }

    // Mount the registered interactive visual primitive
    let altBox = null;
    let showAlt = false;
    let latestState = null;

    const updateAlt = () => {
      if (!altBox || !showAlt || !latestState) return;
      const { a, b, rise, run } = latestState;
      const mTex = MM.simplifyFractionLatex(rise, run);
      const fmt = (v) => (v >= 0 ? `- ${Math.abs(v)}` : `+ ${Math.abs(v)}`);
      altBox.innerHTML = `<p class="alt-note">Exact same line written with two different anchors:</p><div class="board-math"></div>`;
      katex.render(
        `\\text{Anchor A: } y ${fmt(a[1])} = ${mTex}(x ${fmt(a[0])}) \\qquad \\text{Anchor B: } y ${fmt(b[1])} = ${mTex}(x ${fmt(b[0])})`,
        altBox.querySelector('.board-math'),
        { displayMode: true }
      );
    };

    const visualHost = spec.visual.type !== 'algebra-steps'
      ? Object.assign(document.createElement('figure'), { className: 'diagram lab-diagram' })
      : document.createElement('div');
    labBody.append(visualHost);

    if (spec.anchorCompare && missionBar) {
      altBox = document.createElement('div');
      altBox.className = 'anchor-compare';
      altBox.hidden = true;
      labBody.append(altBox);
      missionBar.querySelector('[data-show-alt]')?.addEventListener('click', (e) => {
        showAlt = !showAlt;
        altBox.hidden = !showAlt;
        e.currentTarget.classList.toggle('is-active', showAlt);
        updateAlt();
      });
    }

    MM.createVisual(spec.visual.type, visualHost, spec.visual, {
      startExploring: true,
      onInteract,
      onExplore: onInteract,
      onStateChange(st) {
        latestState = st;
        updateAlt();
        if (spec.missions?.length && missionBar) {
          for (const m of spec.missions) {
            if (!foundMissions.has(m.id) && m.test(st)) {
              foundMissions.add(m.id);
              const pill = missionBar.querySelector(`[data-key="${m.id}"]`);
              if (pill) {
                pill.classList.add('is-done');
                pill.textContent = `✓ ${m.label}`;
              }
            }
          }
          if (foundMissions.size === spec.missions.length) {
            missionBar.classList.add('is-complete');
            missionBar.querySelector('.mission-label').textContent = spec.missionCompleteMsg ?? 'All goals discovered — ready to continue!';
          }
        } else if (spec.goalBanner?.test && missionBar && spec.goalBanner.test(st)) {
          missionBar.classList.add('is-complete');
          missionBar.querySelector('.mission-label').textContent = spec.goalBanner.completeMsg;
        }
      },
    });

    return wrap;
  };
})(window.MM);
