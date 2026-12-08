'use strict';

// Tasteful, quiet floating ink-toast notifications & subtle Web Audio chimes
// for XP, Daily Goal, Level-Up, and Milestones (100% offline, zero extra assets).
// Simultaneous events stack cleanly together and play ONLY the single highest-priority chime.
(function (MM) {
  const PRIORITY = { xp: 1, goal: 2, badge: 3, level: 4 };
  let pendingBatch = [];
  let flushTimer = null;
  let hideTimer = null;
  let audioCtx = null;
  let lastChimeAt = 0;

  function getAudioContext() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  // Soft, warm marimba-like Web Audio chime (gentle attack, silky decay, low volume)
  function playChime(kind = 'xp') {
    const prefs = MM.progress?.getProfileSummary?.().prefs;
    if (prefs && prefs.soundEffects === false) return;

    const nowMs = performance.now();
    if (nowMs - lastChimeAt < 180) return;
    lastChimeAt = nowMs;

    try {
      const ctx = getAudioContext();
      if (!ctx || ctx.state === 'closed') return;

      // Duck slightly if lecture voice audio is currently speaking
      const lectureAudio = MM.byId('lecture-audio');
      const speaking = Boolean(lectureAudio && !lectureAudio.paused && !lectureAudio.ended);
      const duck = speaking ? 0.52 : 1;

      const recipes = {
        xp: { notes: [659.25, 880], step: 0.055, decay: 0.14, gain: 0.075 },
        goal: { notes: [523.25, 659.25, 783.99], step: 0.065, decay: 0.2, gain: 0.082 },
        badge: { notes: [587.33, 739.99, 880], step: 0.065, decay: 0.2, gain: 0.082 },
        level: { notes: [523.25, 659.25, 783.99, 1174.66], step: 0.072, decay: 0.28, gain: 0.088 },
      };
      const r = recipes[kind] ?? recipes.xp;

      const t0 = ctx.currentTime + 0.008;
      const master = ctx.createGain();
      master.gain.setValueAtTime(1, t0);
      master.connect(ctx.destination);

      r.notes.forEach((freq, idx) => {
        const start = t0 + idx * r.step;
        const osc = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const g = ctx.createGain();
        const og = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        overtone.type = 'triangle';
        overtone.frequency.setValueAtTime(freq * 2, start);

        const peak = r.gain * duck * (idx === r.notes.length - 1 ? 1 : 0.82);
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(peak, start + 0.009);
        g.gain.exponentialRampToValueAtTime(0.0001, start + r.decay);

        og.gain.setValueAtTime(0.0001, start);
        og.gain.linearRampToValueAtTime(peak * 0.14, start + 0.006);
        og.gain.exponentialRampToValueAtTime(0.0001, start + r.decay * 0.55);

        osc.connect(g);
        overtone.connect(og);
        g.connect(master);
        og.connect(master);

        osc.start(start);
        overtone.start(start);
        osc.stop(start + r.decay + 0.03);
        overtone.stop(start + r.decay + 0.03);
      });
    } catch { /* ignore blocked/unsupported audio context */ }
  }

  function ensureHost() {
    let host = MM.byId('xp-toast-region');
    if (!host) {
      host = document.createElement('div');
      host.id = 'xp-toast-region';
      host.className = 'xp-toast-region';
      host.setAttribute('aria-live', 'polite');
      host.setAttribute('aria-atomic', 'true');
      document.body.append(host);
    }
    return host;
  }

  function buildToastEl(evt) {
    const pill = document.createElement('div');
    pill.className = `xp-toast is-${evt.kind || 'xp'}`;

    if (evt.kind === 'level') {
      pill.innerHTML = `
        <span class="xp-toast-badge">Lv. ${evt.level}</span>
        <span class="xp-toast-text"><strong>Level ${evt.level} reached</strong> · ${MM.escapeHtml(evt.rank || '')}</span>
      `;
    } else if (evt.kind === 'badge') {
      pill.innerHTML = `
        <span class="xp-toast-badge">${evt.badge?.icon || '★'}</span>
        <span class="xp-toast-text"><strong>${MM.escapeHtml(evt.badge?.title || 'Milestone')}</strong> unlocked</span>
      `;
    } else if (evt.kind === 'goal') {
      pill.innerHTML = `
        <span class="xp-toast-badge">+${evt.amount} XP</span>
        <span class="xp-toast-text"><strong>${MM.escapeHtml(evt.label || 'Daily goal met')}</strong></span>
      `;
    } else {
      pill.innerHTML = `
        <span class="xp-toast-badge">+${evt.amount} XP</span>
        <span class="xp-toast-text">${MM.escapeHtml(evt.reason || 'Progress saved')}</span>
      `;
    }
    return pill;
  }

  function flushBatch() {
    flushTimer = null;
    if (!pendingBatch.length) return;
    const raw = pendingBatch.splice(0, pendingBatch.length);

    // Combine multiple plain XP events in the same burst into one crisp line
    const collapsed = [];
    let xpAcc = null;
    for (const evt of raw) {
      if ((evt.kind || 'xp') === 'xp') {
        if (!xpAcc) {
          xpAcc = { ...evt, kind: 'xp' };
          collapsed.push(xpAcc);
        } else {
          xpAcc.amount = (xpAcc.amount || 0) + (evt.amount || 0);
        }
      } else {
        collapsed.push(evt);
      }
    }

    // Order highest importance on top (level -> badge -> goal -> xp)
    collapsed.sort((a, b) => (PRIORITY[b.kind] || 1) - (PRIORITY[a.kind] || 1));

    // Play ONLY the single highest-priority sound for this burst
    const topKind = collapsed[0]?.kind || 'xp';
    playChime(topKind);

    const prefs = MM.progress?.getProfileSummary?.().prefs;
    if (prefs && prefs.showXpToasts === false) return;

    const host = ensureHost();
    clearTimeout(hideTimer);
    host.replaceChildren();

    const pills = collapsed.slice(0, 4).map((evt, idx) => {
      const pill = buildToastEl(evt);
      pill.style.transitionDelay = `${idx * 40}ms`;
      host.append(pill);
      return pill;
    });

    requestAnimationFrame(() => {
      pills.forEach((p) => p.classList.add('is-visible'));
    });

    const holdMs = topKind === 'level' || topKind === 'badge' ? 3300 : 2400;
    hideTimer = setTimeout(() => {
      pills.forEach((p) => {
        p.style.transitionDelay = '0ms';
        p.classList.remove('is-visible');
      });
      setTimeout(() => {
        pills.forEach((p) => { if (p.parentNode === host) p.remove(); });
      }, 280);
    }, holdMs);
  }

  MM.xpToast = {
    playChime,
    init() {
      if (MM.progress?.onXpEvent) {
        MM.progress.onXpEvent((evt) => {
          pendingBatch.push(evt);
          if (!flushTimer) {
            flushTimer = setTimeout(flushBatch, 45);
          }
        });
      }
    },
  };
})(window.MM);
