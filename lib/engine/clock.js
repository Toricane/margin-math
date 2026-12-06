'use strict';

// 60/120fps interpolated audio + silent virtual clock with synchronous user-gesture play().
(function (MM) {
  MM.createClock = (audioEl, callbacks = {}) => {
    let mode = 'listen'; // 'listen' | 'silent'
    let rate = 1;
    let smoothMs = 0;
    let lastFrameTime = 0;
    let pendingSeekSec = null;
    let attemptId = 0;
    let clipDuration = 15000;

    audioEl.addEventListener('loadedmetadata', () => {
      if (pendingSeekSec !== null) {
        try { audioEl.currentTime = pendingSeekSec; } catch { /* ignore */ }
        pendingSeekSec = null;
      }
      audioEl.playbackRate = rate;
    });

    audioEl.addEventListener('playing', () => {
      if (mode === 'listen') {
        smoothMs = audioEl.currentTime * 1000;
        lastFrameTime = performance.now();
      }
    });

    audioEl.addEventListener('ended', () => {
      if (mode === 'listen') callbacks.onEnded?.();
    });

    audioEl.addEventListener('error', () => {
      if (mode === 'listen') callbacks.onError?.('Could not load this narration clip. Switch to Silent captions mode or check the audio folder.');
    });

    return {
      setMode(nextMode) { mode = nextMode; },
      getMode() { return mode; },
      setRate(nextRate) {
        rate = nextRate;
        audioEl.playbackRate = rate;
      },
      getRate() { return rate; },
      setDuration(ms) { clipDuration = ms; },
      getMs() { return Math.max(0, smoothMs); },
      setMs(ms) {
        smoothMs = Math.max(0, ms);
        lastFrameTime = performance.now();
      },
      preload(src) {
        if (mode !== 'listen' || !src) return;
        if (audioEl.getAttribute('src') !== src) {
          audioEl.setAttribute('src', src);
          audioEl.load();
        }
      },
      playClip(src, startMs, durationMs) {
        const myAttempt = ++attemptId;
        clipDuration = durationMs;
        smoothMs = Math.max(0, startMs);
        lastFrameTime = performance.now();

        if (mode === 'silent') {
          audioEl.pause();
          return;
        }

        const currentSrc = audioEl.getAttribute('src');
        const changedSrc = currentSrc !== src;
        const targetSec = Math.max(0, startMs / 1000);

        audioEl.muted = false;
        audioEl.volume = 1;

        if (changedSrc) {
          pendingSeekSec = targetSec > 0.02 ? targetSec : null;
          audioEl.setAttribute('src', src);
          audioEl.load();
        } else {
          pendingSeekSec = null;
          if (Math.abs((audioEl.currentTime || 0) - targetSec) > 0.08) {
            try { audioEl.currentTime = targetSec; } catch { pendingSeekSec = targetSec; }
          }
        }
        audioEl.playbackRate = rate;

        // Synchronous play() inside user-gesture turn
        const p = audioEl.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            if (myAttempt !== attemptId) return;
            audioEl.playbackRate = rate;
            if (pendingSeekSec !== null && audioEl.readyState >= 1) {
              try { audioEl.currentTime = pendingSeekSec; } catch { /* ignore */ }
              pendingSeekSec = null;
            }
          }).catch((err) => {
            if (myAttempt !== attemptId) return;
            if (err?.name === 'AbortError') return;
            callbacks.onError?.(`Audio couldn’t start (${err?.name || 'blocked'}). Press Play to retry or switch to Silent captions mode.`);
          });
        }
      },
      pause() {
        attemptId++;
        audioEl.pause();
      },
      resumeFromBreath() {
        lastFrameTime = performance.now();
        if (mode === 'listen') {
          const p = audioEl.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      },
      seekPaused(src, targetMs) {
        attemptId++;
        audioEl.pause();
        smoothMs = Math.max(0, targetMs);
        if (src && audioEl.getAttribute('src') !== src) {
          audioEl.setAttribute('src', src);
          audioEl.load();
        }
        pendingSeekSec = targetMs / 1000;
        try { audioEl.currentTime = targetMs / 1000; } catch { /* applied on loadedmetadata */ }
      },
      reset() {
        attemptId++;
        pendingSeekSec = null;
        smoothMs = 0;
        lastFrameTime = 0;
        audioEl.pause();
        audioEl.removeAttribute('src');
        audioEl.load();
      },
      step(now, isActivelyAdvancing) {
        const dt = lastFrameTime ? Math.min(64, Math.max(0, now - lastFrameTime)) : 16;
        lastFrameTime = now;
        if (!isActivelyAdvancing) return Math.max(0, smoothMs);

        if (mode === 'silent') {
          smoothMs += dt * rate;
          if (smoothMs >= clipDuration) {
            smoothMs = clipDuration;
            callbacks.onEnded?.();
            return smoothMs;
          }
        } else {
          const audioMs = Number.isFinite(audioEl.currentTime) ? audioEl.currentTime * 1000 : smoothMs;
          if (!audioEl.paused && audioEl.readyState >= 2) {
            smoothMs += dt * rate;
            const drift = audioMs - smoothMs;
            if (Math.abs(drift) > 150) smoothMs = audioMs;
            else smoothMs += drift * 0.25;
          }
        }
        return Math.max(0, smoothMs);
      },
    };
  };
})(window.MM);
