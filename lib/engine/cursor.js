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
    let committedKey = '';
    let committedKind = '';
    let committedAt = 0;
    let committedTone = 'ink';
    let committedPagePos = null; // { x, pageY }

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
      committedKey = '';
      committedKind = '';
      committedAt = 0;
      committedTone = 'ink';
      committedPagePos = null;
      hide();
      bottomCaptionEl.hidden = true;
      document.body.classList.remove('has-bottom-captions');
    }

    function updatePosition(focus, { active, following, breathing, scrolling = false }) {
      if (!active || !following || !focus) {
        cursorEl.hidden = true;
        return false;
      }

      let rawTargetX = 0;
      let rawTargetY = 0;
      let locked = false;
      let tone = 'ink';

      if (focus.kind === 'visual') {
        const anchor = focus.controller.getCursorAnchor(focus.activeCue);
        if (!anchor) { cursorEl.hidden = true; return false; }
        rawTargetX = anchor.x;
        rawTargetY = anchor.y;
        locked = Boolean(anchor.locked);
        tone = anchor.tone ?? 'ink';
      } else {
        const el = focus.element;
        if (!el || el.hidden) { cursorEl.hidden = true; return false; }
        const rect = el.getBoundingClientRect();
        if (!rect.width && !rect.height) { cursorEl.hidden = true; return false; }
        if (focus.kind === 'note' || focus.kind === 'append') {
          // Hold calmly for 420ms on arrival, then drift gently across a short readable span
          const settleMs = 420;
          const glideSpan = Math.max(2000, Math.min(3400, focus.spanMs ?? 2400));
          const rawP = MM.clamp(((focus.age ?? 0) - settleMs) / glideSpan, 0, 1);
          const p = MM.easeInOutCubic(rawP);
          const pad = Math.min(14, rect.width * 0.08);
          const travel = Math.max(0, Math.min(rect.width - pad * 2, 76));
          rawTargetX = rect.left + pad + travel * p;
          rawTargetY = rect.bottom + 5;
          tone = focus.highlight || focus.kind === 'append' ? 'emerald' : 'ink';
        } else if (focus.kind === 'youTry') {
          rawTargetX = rect.left + 32;
          rawTargetY = rect.top + 22;
          tone = 'amber';
        } else if (focus.kind === 'heading') {
          const p = MM.easeInOutCubic(MM.clamp(((focus.age ?? 0) - 250) / 1400, 0, 1));
          rawTargetX = rect.left + Math.min(rect.width * 0.35, 72) * p;
          rawTargetY = rect.bottom + 4;
          tone = 'ink';
        } else {
          rawTargetX = rect.left + rect.width * 0.52;
          rawTargetY = rect.top + rect.height * 0.35;
          tone = 'ink';
        }
      }

      const now = performance.now();
      const scrollY = window.scrollY;
      const focusKey = focus.rippleKey || `${focus.kind}`;

      // Decouple scroll from cursor motion + enforce minimum dwell so the cursor never ping-pongs
      let targetX = rawTargetX;
      let targetY = rawTargetY;
      let switched = false;

      if (locked || !pos || !committedPagePos) {
        committedKey = focusKey;
        committedKind = focus.kind;
        committedAt = now;
        committedTone = tone;
        committedPagePos = { x: rawTargetX, pageY: rawTargetY + scrollY };
        switched = true;
      } else if (scrolling) {
        // Camera is gliding: ride calmly with the page and wait until scroll finishes before moving cursor
        targetX = committedPagePos.x;
        targetY = committedPagePos.pageY - scrollY;
        tone = committedTone;
      } else if (focusKey !== committedKey) {
        const prevScreenY = committedPagePos.pageY - scrollY;
        const jumpDist = Math.hypot(rawTargetX - committedPagePos.x, rawTargetY - prevScreenY);
        const minDwell = committedKind === 'heading'
          ? 300
          : (jumpDist > 115 ? 1650 : 950);
        if (now - committedAt >= minDwell) {
          committedKey = focusKey;
          committedKind = focus.kind;
          committedAt = now;
          committedTone = tone;
          committedPagePos = { x: rawTargetX, pageY: rawTargetY + scrollY };
          switched = true;
        } else {
          // Still dwelling on previous anchor — stay calm and readable
          targetX = committedPagePos.x;
          targetY = prevScreenY;
          tone = committedTone;
        }
      } else {
        // Same target: follow gentle drift smoothly
        committedTone = tone;
        committedPagePos = { x: rawTargetX, pageY: rawTargetY + scrollY };
      }

      if (switched && focus.rippleKey && focus.rippleKey !== lastRippleKey) {
        lastRippleKey = focus.rippleKey;
        if (!locked) triggerRipple();
      }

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
        const prevYAdj = pos.y + pos.scrollY - scrollY;
        if (scrolling) {
          // Stay locked to page coordinate during scroll — zero simultaneous cursor-vs-scroll blur
          x = pos.x;
          y = prevYAdj;
          vx = 0;
          vy = 0;
        } else {
          [x, vx] = springStep(pos.x, pos.vx, targetX, dt, 5.2);
          [y, vy] = springStep(prevYAdj, pos.vy, targetY, dt, 5.2);
          // Cap max glide speed so cross-board moves feel calm and trackable
          const maxStep = 820 * dt;
          const dx = x - pos.x;
          const dy = y - prevYAdj;
          const stepDist = Math.hypot(dx, dy);
          if (stepDist > maxStep && stepDist > 0) {
            const scale = maxStep / stepDist;
            x = pos.x + dx * scale;
            y = prevYAdj + dy * scale;
            vx *= scale;
            vy *= scale;
          }
        }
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
        document.body.classList.remove('has-bottom-captions');
        lastBubbleKey = '';
        return;
      }

      const captionStyle = MM.progress?.getProfileSummary?.().prefs?.captionStyle ?? 'cursor';
      const preferBottom = captionStyle === 'bottom';

      if (phase === 'transitioning') {
        const label = transitionStage === 'digest' ? 'Take a moment…' : `Next: ${beatHeading ?? ''}`;
        if (!preferBottom && cursorVisible) {
          bubbleEl.hidden = false;
          bottomCaptionEl.hidden = true;
          document.body.classList.remove('has-bottom-captions');
          if (lastBubbleKey !== `cur:${label}`) {
            lastBubbleKey = `cur:${label}`;
            bubbleTextEl.textContent = label;
          }
        } else {
          bubbleEl.hidden = true;
          bottomCaptionEl.hidden = false;
          document.body.classList.add('has-bottom-captions');
          if (lastBubbleKey !== `bot:${label}`) {
            lastBubbleKey = `bot:${label}`;
            bottomCaptionEl.textContent = label;
          }
        }
        return;
      }

      const useCursorBubble = !preferBottom && cursorVisible && (phase === 'playing' || phase === 'breathing');
      const targetEl = useCursorBubble ? bubbleTextEl : bottomCaptionEl;
      bubbleEl.hidden = !useCursorBubble;
      bottomCaptionEl.hidden = useCursorBubble;
      document.body.classList.toggle('has-bottom-captions', !useCursorBubble);

      const key = `${useCursorBubble ? 'cur' : 'bot'}:${clipIdx}:${chunk.startTime}`;
      if (lastBubbleKey !== key) {
        lastBubbleKey = key;
        lastActiveWordIdx = -1;
        targetEl.innerHTML = chunk.words
          .map((w, i) => `<span class="cw" data-w="${i}">${w.html}</span>`)
          .join(' ');
      }
      let activeIdx = 0;
      for (let i = 0; i < chunk.words.length; i++) {
        if (chunk.words[i].time <= nowMs + 90) activeIdx = i;
      }
      if (activeIdx !== lastActiveWordIdx) {
        lastActiveWordIdx = activeIdx;
        const spans = targetEl.querySelectorAll('.cw');
        spans.forEach((sp, i) => {
          sp.classList.toggle('is-spoken', i < activeIdx);
          sp.classList.toggle('is-now', i === activeIdx);
        });
      }
    }

    return { updatePosition, updateCaptions, hide, reset };
  };
})(window.MM);
