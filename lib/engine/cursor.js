'use strict';

// HeyClicky-style Teacher Cursor with attached live word-highlighted inline math caption bubble,
// zero-lag SVG ink nib locking, click-ripple pings, and automatic viewport edge flipping.
(function (MM) {
  function springStep(pos, vel, target, dt, omega) {
    const diff = pos - target;
    const decay = Math.exp(-omega * dt);
    const carry = (vel + omega * diff) * dt;
    return [target + (diff + carry) * decay, (vel - omega * carry) * decay];
  }

  MM.createCursor = () => {
    const cursorEl = MM.byId('teacher-cursor');
    const rippleEl = MM.byId('cursor-ripple');
    const bubbleEl = MM.byId('cursor-bubble');
    const bubbleTextEl = MM.byId('cursor-caption-text');
    const bottomCaptionEl = MM.byId('captions');

    let pos = null;
    let lastRippleKey = '';
    let lastBubbleKey = '';
    let lastActiveWordIdx = -1;

    function triggerRipple() {
      if (!rippleEl) return;
      rippleEl.classList.remove('is-pinging');
      void rippleEl.offsetWidth;
      rippleEl.classList.add('is-pinging');
    }

    function hide() {
      cursorEl.hidden = true;
      bubbleEl.hidden = true;
    }

    function reset() {
      pos = null;
      lastRippleKey = '';
      lastBubbleKey = '';
      lastActiveWordIdx = -1;
      hide();
      bottomCaptionEl.hidden = true;
    }

    function updatePosition(focus, { active, following, breathing }) {
      if (!active || !following || !focus) {
        cursorEl.hidden = true;
        return false;
      }

      let targetX = 0;
      let targetY = 0;
      let locked = false;
      let tone = 'ink';

      if (focus.kind === 'visual') {
        const anchor = focus.controller.getCursorAnchor(focus.activeCue);
        if (!anchor) { cursorEl.hidden = true; return false; }
        targetX = anchor.x;
        targetY = anchor.y;
        locked = Boolean(anchor.locked);
        tone = anchor.tone ?? 'ink';
      } else {
        const el = focus.element;
        if (!el || el.hidden) { cursorEl.hidden = true; return false; }
        const rect = el.getBoundingClientRect();
        if (!rect.width && !rect.height) { cursorEl.hidden = true; return false; }
        if (focus.kind === 'note' || focus.kind === 'append') {
          const p = MM.easeInOutCubic((focus.age ?? 0) / 950);
          targetX = rect.left + Math.min(rect.width * 0.85, 210) * p;
          targetY = rect.bottom + 4;
          tone = focus.highlight || focus.kind === 'append' ? 'emerald' : 'ink';
        } else if (focus.kind === 'youTry') {
          targetX = rect.left + 32;
          targetY = rect.top + 22;
          tone = 'amber';
        } else if (focus.kind === 'heading') {
          const p = MM.easeInOutCubic((focus.age ?? 0) / 850);
          targetX = rect.left + Math.min(rect.width * 0.65, 190) * p;
          targetY = rect.bottom + 4;
          tone = 'ink';
        } else {
          targetX = rect.left + rect.width * 0.52;
          targetY = rect.top + rect.height * 0.35;
          tone = 'ink';
        }
      }

      if (focus.rippleKey && focus.rippleKey !== lastRippleKey) {
        lastRippleKey = focus.rippleKey;
        if (!locked) triggerRipple();
      }

      const now = performance.now();
      const scrollY = window.scrollY;
      let x = targetX;
      let y = targetY;
      let vx = 0;
      let vy = 0;

      if (locked && pos) {
        const prevYAdj = pos.y + pos.scrollY - scrollY;
        const gap = Math.hypot(targetX - pos.x, targetY - prevYAdj);
        if (gap <= 5) {
          x = targetX;
          y = targetY;
        } else {
          const dt = Math.min(0.045, Math.max(0.004, (now - pos.time) / 1000));
          [x, vx] = springStep(pos.x, pos.vx, targetX, dt, 24);
          [y, vy] = springStep(prevYAdj, pos.vy, targetY, dt, 24);
        }
      } else if (locked) {
        x = targetX;
        y = targetY;
      } else if (pos) {
        const dt = Math.min(0.045, Math.max(0.004, (now - pos.time) / 1000));
        [x, vx] = springStep(pos.x, pos.vx, targetX, dt, 7.8);
        [y, vy] = springStep(pos.y + pos.scrollY - scrollY, pos.vy, targetY, dt, 7.8);
      }

      pos = { x, y, vx, vy, time: now, scrollY };

      const playerTop = MM.byId('player').getBoundingClientRect().top || window.innerHeight;
      const transcriptEl = MM.byId('transcript');
      const rightLimit = !transcriptEl.hidden && window.innerWidth >= 980
        ? window.innerWidth - transcriptEl.offsetWidth
        : window.innerWidth;
      const topBound = document.body.classList.contains('topbar-hidden') ? 10 : 54;

      const outOfView = y < topBound || y > playerTop - 14 || x < 4 || x > rightLimit - 12;
      cursorEl.hidden = outOfView;
      if (outOfView) return false;

      cursorEl.dataset.tone = tone;
      cursorEl.classList.toggle('is-drawing', locked);
      cursorEl.classList.toggle('is-breathing', Boolean(breathing));
      cursorEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;

      const flipX = x > rightLimit - 295;
      const flipY = y > playerTop - 100;
      bubbleEl.classList.toggle('flip-x', flipX);
      bubbleEl.classList.toggle('flip-y', flipY);
      return true;
    }

    function updateCaptions({ captionsOn, guided, phase, transitionStage, beatHeading, chunks, clipIdx, nowMs, cursorVisible }) {
      const show = captionsOn && guided && ['playing', 'breathing', 'paused', 'transitioning'].includes(phase);
      const chunk = chunks?.findLast((c) => c.startTime <= nowMs + 90) ?? chunks?.[0];

      if (!show || !chunk) {
        bubbleEl.hidden = true;
        bottomCaptionEl.hidden = true;
        lastBubbleKey = '';
        return;
      }

      if (phase === 'transitioning') {
        const label = transitionStage === 'digest' ? 'Take a moment…' : `Next: ${beatHeading ?? ''}`;
        if (cursorVisible) {
          bubbleEl.hidden = false;
          bottomCaptionEl.hidden = true;
          if (lastBubbleKey !== label) {
            lastBubbleKey = label;
            bubbleTextEl.textContent = label;
          }
        } else {
          bubbleEl.hidden = true;
          bottomCaptionEl.hidden = false;
          bottomCaptionEl.textContent = label;
        }
        return;
      }

      const useCursorBubble = cursorVisible && (phase === 'playing' || phase === 'breathing');
      if (useCursorBubble) {
        bubbleEl.hidden = false;
        bottomCaptionEl.hidden = true;
        const key = `${clipIdx}:${chunk.startTime}`;
        if (lastBubbleKey !== key) {
          lastBubbleKey = key;
          lastActiveWordIdx = -1;
          bubbleTextEl.innerHTML = chunk.words
            .map((w, i) => `<span class="cw" data-w="${i}">${w.html}</span>`)
            .join(' ');
        }
        let activeIdx = 0;
        for (let i = 0; i < chunk.words.length; i++) {
          if (chunk.words[i].time <= nowMs + 90) activeIdx = i;
        }
        if (activeIdx !== lastActiveWordIdx) {
          lastActiveWordIdx = activeIdx;
          const spans = bubbleTextEl.querySelectorAll('.cw');
          spans.forEach((sp, i) => {
            sp.classList.toggle('is-spoken', i < activeIdx);
            sp.classList.toggle('is-now', i === activeIdx);
          });
        }
      } else {
        bubbleEl.hidden = true;
        bottomCaptionEl.hidden = false;
        bottomCaptionEl.innerHTML = chunk.html;
      }
    }

    return { updatePosition, updateCaptions, hide, reset };
  };
})(window.MM);
