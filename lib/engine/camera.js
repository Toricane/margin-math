'use strict';

// Calm dead-zone camera follow, smooth easeInOut scroll gliding, and 14" laptop/tablet topbar auto-hide.
(function (MM) {
  MM.createCamera = (opts = {}) => {
    const getPlayerEl = opts.getPlayerEl ?? (() => MM.byId('player'));
    const onSuspend = opts.onSuspend ?? (() => {});
    const isAutoHideEligible = opts.isAutoHideEligible ?? (() => false);
    const isActivelyPlaying = opts.isActivelyPlaying ?? (() => false);

    let scrollGlide = null;
    let scrollGuard = 0;
    let scrollSettleUntil = 0;
    let lastAutoScrollAt = 0;
    let topbarHover = false;
    let topbarRevealTimer = null;
    let lastScrollY = 0;

    function stopGlide() {
      if (!scrollGlide) return;
      cancelAnimationFrame(scrollGlide.frame);
      scrollGlide = null;
    }

    function glideTo(targetY) {
      stopGlide();
      const clamped = Math.max(0, Math.min(document.documentElement.scrollHeight - window.innerHeight, targetY));
      const from = window.scrollY;
      const dist = clamped - from;
      if (Math.abs(dist) < 3) return;

      scrollGuard = performance.now() + 200;
      const start = performance.now();
      const duration = Math.min(820, Math.max(460, 420 + Math.abs(dist) * 0.34));
      const glide = { frame: 0 };
      scrollGlide = glide;

      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        scrollGuard = now + 220;
        window.scrollTo(0, from + dist * MM.easeInOutCubic(p));
        if (p < 1) {
          glide.frame = requestAnimationFrame(tick);
        } else {
          scrollGlide = null;
          scrollSettleUntil = now + 160;
        }
      }
      glide.frame = requestAnimationFrame(tick);
    }

    function focusElement(element, force = false) {
      if (!element || element.hidden) return;
      const now = performance.now();
      if (!force && (scrollGlide || now - lastAutoScrollAt < 1850)) return;

      const rect = element.getBoundingClientRect();
      const topbarHidden = document.body.classList.contains('topbar-hidden');
      const topSafe = topbarHidden ? 18 : ((document.querySelector('.topbar')?.offsetHeight ?? 52) + 16);
      const bottomSafe = window.innerHeight - (getPlayerEl()?.offsetHeight || 58) - 28;

      if (!force && rect.top >= topSafe - 18 && rect.bottom <= bottomSafe) return;

      const fits = rect.height <= bottomSafe - topSafe;
      let delta = 0;
      if (force) {
        const desiredTop = topSafe + Math.min(44, Math.max(12, (bottomSafe - topSafe - rect.height) * 0.22));
        delta = rect.top - desiredTop;
      } else if (rect.bottom > bottomSafe) {
        delta = fits
          ? Math.min(rect.top - (topSafe + 28), (rect.bottom - bottomSafe) + 48)
          : (rect.top - (topSafe + 16));
      } else if (rect.top < topSafe - 18) {
        delta = rect.top - (topSafe + 24);
      }

      if (Math.abs(delta) < (force ? 18 : 34)) return;
      lastAutoScrollAt = now;
      glideTo(window.scrollY + delta);
    }

    function updateTopbarVisibility() {
      const menuOpen = Boolean(MM.byId('lecture-menu')?.open);
      const transcriptOpen = !MM.byId('transcript')?.hidden;
      const shortcutsOpen = !MM.byId('shortcuts-dialog')?.hidden;
      const formulaOpen = !MM.byId('formula-sheet')?.hidden;
      const focusInTopbar = Boolean(document.activeElement?.closest?.('.topbar'));
      const compactScreen = window.innerHeight <= 960 || window.innerWidth <= 1560;
      const scrolledPastHero = window.scrollY > 44;

      const shouldHide =
        !topbarHover &&
        !menuOpen &&
        !transcriptOpen &&
        !shortcutsOpen &&
        !formulaOpen &&
        !focusInTopbar &&
        scrolledPastHero &&
        isAutoHideEligible(compactScreen);

      document.body.classList.toggle('topbar-hidden', shouldHide);
      document.body.classList.toggle('is-actively-playing', isActivelyPlaying());
    }

    function guardScroll(ms = 260) {
      scrollGuard = performance.now() + ms;
    }

    // Wire global listeners once
    window.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaY) > 4 && !e.target.closest?.('#transcript, #formula-sheet')) {
        stopGlide();
        onSuspend();
      }
    }, { passive: true });
    window.addEventListener('touchmove', (e) => {
      if (!e.target.closest?.('#transcript, #formula-sheet')) {
        stopGlide();
        onSuspend();
      }
    }, { passive: true });
    window.addEventListener('resize', () => {
      guardScroll(260);
      updateTopbarVisibility();
    });
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      const scrolledUpManually = performance.now() > scrollGuard && y < lastScrollY - 12;
      lastScrollY = y;
      if (performance.now() > scrollGuard) {
        stopGlide();
        onSuspend();
      }
      if (scrolledUpManually) {
        topbarHover = true;
        updateTopbarVisibility();
        clearTimeout(topbarRevealTimer);
        topbarRevealTimer = setTimeout(() => { topbarHover = false; updateTopbarVisibility(); }, 2200);
      } else {
        updateTopbarVisibility();
      }
    }, { passive: true });

    document.addEventListener('pointermove', (e) => {
      const nearTop = e.clientY <= 52;
      if (nearTop !== topbarHover) {
        topbarHover = nearTop;
        updateTopbarVisibility();
      }
    }, { passive: true });

    const topbarEl = document.querySelector('.topbar');
    topbarEl?.addEventListener('focusin', updateTopbarVisibility);
    topbarEl?.addEventListener('focusout', () => setTimeout(updateTopbarVisibility, 40));
    MM.byId('lecture-menu')?.addEventListener('toggle', updateTopbarVisibility);

    return {
      focusElement,
      glideTo,
      stopGlide,
      guardScroll,
      isGliding: () => Boolean(scrollGlide) || performance.now() < scrollSettleUntil,
      updateTopbarVisibility,
      reset() {
        stopGlide();
        scrollSettleUntil = 0;
        lastAutoScrollAt = 0;
        topbarHover = false;
        updateTopbarVisibility();
      },
    };
  };
})(window.MM);
