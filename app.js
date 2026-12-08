'use strict';

// Thin Margin Math Application Shell & Hash Router.
// Coordinates the modular Lecture Engine (lib/engine/) and Assessment Runner (lib/assess/).
(function (MM) {
  const byId = MM.byId;
  const lessons = MM.getAllLessons();
  let currentView = 'lecture'; // 'lecture' | 'hub' | 'practice' | 'quiz' | 'exam'
  let currentLessonId = null;
  let currentUnitId = 'ch2';

  const cursor = MM.createCursor();
  let player = null;

  const camera = MM.createCamera({
    getPlayerEl: () => byId('player'),
    onSuspend: () => player?.suspendFollow(),
    isActivelyPlaying: () => currentView === 'lecture' && Boolean(player?.getState().isPlaying),
    isAutoHideEligible: (compactScreen) => {
      if (currentView !== 'lecture') return false;
      const st = player?.getState();
      if (!st) return false;
      return st.isPlaying || st.phase === 'transitioning' || (compactScreen && st.mode !== 'ready');
    },
  });

  player = MM.createLecturePlayer({
    audioEl: byId('lecture-audio'),
    camera,
    cursor,
    onComplete: (lessonId) => {
      MM.progress.markLectureDone(lessonId);
      updateNavUI();
    },
  });

  function setTranscript(open) {
    camera.guardScroll(260);
    if (open) toggleFormulaSheet(false);
    byId('transcript').hidden = !open;
    byId('transcript-toggle').setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('transcript-open', open);
    camera.updateTopbarVisibility();
  }

  function toggleFormulaSheet(open) {
    MM.assessRunner.renderFormulaSheet();
    camera.guardScroll(260);
    if (open) setTranscript(false);
    byId('formula-sheet').hidden = !open;
    document.body.classList.toggle('transcript-open', open);
    camera.updateTopbarVisibility();
  }
  MM.toggleFormulaSheet = toggleFormulaSheet;

  function setShortcuts(open) {
    byId('shortcuts-dialog').hidden = !open;
    byId('shortcuts-toggle').setAttribute('aria-expanded', String(open));
    camera.updateTopbarVisibility();
  }

  function getUnitForLesson(lesson) {
    const course = lesson?.courseId ? MM.getCourse?.(lesson.courseId) : MM.getActiveCourse?.();
    return course?.units?.find((u) => u.id === lesson?.unit) ?? course?.units?.[0] ?? null;
  }

  let renderedMenuCourseId = null;
  function rebuildLectureMenu(course) {
    const c = course ?? MM.getActiveCourse?.();
    if (!c || renderedMenuCourseId === c.id) return;
    renderedMenuCourseId = c.id;

    const eyebrow = document.querySelector('#lecture-menu .menu-eyebrow');
    if (eyebrow) eyebrow.textContent = c.title;

    const quickCourseLink = document.querySelector('#lecture-menu .menu-quick-links a[href^="#course/"]');
    if (quickCourseLink) {
      quickCourseLink.href = `#course/${c.id}`;
      quickCourseLink.textContent = `${c.shortTitle} · Roadmap`;
    }
    const finalSpec = c.assessments?.find((a) => a.kind === 'final' && !a.planned);
    const quickFinalLink = document.querySelector('#lecture-menu .menu-quick-links a[href^="#final"], #lecture-menu .menu-quick-links a[href^="#exam/"]');
    if (quickFinalLink && finalSpec) {
      quickFinalLink.href = finalSpec.id === 'final' ? '#final' : `#exam/${finalSpec.id}`;
      quickFinalLink.textContent = finalSpec.title;
    }

    const units = c.units ?? [];
    byId('lecture-list').innerHTML = units.filter((u) => u.available && u.lessons.length).map((u) => `
      <li class="menu-chapter-group">
        <div class="menu-chapter-head">
          <span>${u.shortLabel} · ${u.title}</span>
          <a class="menu-quiz-mini" href="#quiz/${u.id}">Quiz →</a>
        </div>
        <ol class="menu-sublist">
          ${(() => {
            const items = [];
            const ess = u.essentials ? MM.getLesson(u.essentials) : null;
            if (ess) {
              items.push(`
                <li class="menu-is-optional">
                  <a href="#lecture/${ess.id}" data-lesson-id="${ess.id}">
                    <span class="menu-index is-opt">L0</span>
                    <span class="menu-main">
                      <span class="menu-title">${ess.shortTitle}</span>
                      <span class="menu-date">Lecture 0 · Optional warm-up</span>
                    </span>
                    <span class="menu-status">Optional</span>
                  </a>
                </li>`);
            }
            for (const id of u.lessons) {
              const l = MM.getLesson(id);
              if (!l) continue;
              items.push(`
                <li>
                  <a href="#lecture/${l.id}" data-lesson-id="${l.id}">
                    <span class="menu-index">${l.section}</span>
                    <span class="menu-main">
                      <span class="menu-title">${l.shortTitle}</span>
                      <span class="menu-date">Lecture ${l.lectureNum}</span>
                    </span>
                    <span class="menu-status">§${l.section}</span>
                  </a>
                </li>`);
            }
            return items.join('');
          })()}
        </ol>
      </li>
    `).join('');
  }

  function getUnitLessonsWithEssentials(unit) {
    if (!unit) return lessons;
    const ids = [];
    if (unit.essentials) ids.push(unit.essentials);
    ids.push(...(unit.lessons ?? []));
    return ids.map((id) => MM.getLesson(id)).filter(Boolean);
  }

  function essentialsBadgeStatus(lesson) {
    const sum = MM.progress.getLessonPrereqSummary(lesson);
    const done = MM.progress.isLectureDone(lesson.id);
    if (done || (sum.total > 0 && sum.known === sum.total)) return { text: '✓ Ready', done: true };
    if (sum.known > 0) return { text: `${sum.known}/${sum.total} known`, done: false };
    return { text: 'Optional', done: false };
  }

  function updateNavUI() {
    const activeLesson = MM.getLesson(currentLessonId);
    const activeCourse = activeLesson?.courseId
      ? (MM.getCourse?.(activeLesson.courseId) ?? MM.getActiveCourse?.())
      : MM.getActiveCourse?.();
    rebuildLectureMenu(activeCourse);

    const activeUnit = activeLesson
      ? getUnitForLesson(activeLesson)
      : (activeCourse?.units?.find((u) => u.id === currentUnitId) ?? activeCourse?.units?.[0] ?? null);
    const unitLessons = getUnitLessonsWithEssentials(activeUnit);

    const links = [...byId('lecture-list').querySelectorAll('a[data-lesson-id]')];
    links.forEach((link) => {
      const id = link.dataset.lessonId;
      const l = MM.getLesson(id);
      if (!l) return;
      const isCur = currentView === 'lecture' && currentLessonId === l.id;
      let isDone = MM.progress.isLectureDone(l.id);
      let statusText = isDone ? 'Completed' : `§${l.section}`;
      if (l.optional) {
        const st = essentialsBadgeStatus(l);
        isDone = st.done;
        statusText = st.text;
      }
      if (isCur) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
      link.classList.toggle('is-completed', isDone);
      const badge = link.querySelector('.menu-status');
      if (badge) badge.textContent = statusText;
    });

    const railLabel = byId('chapter-rail-label');
    if (railLabel && activeUnit) railLabel.textContent = activeUnit.shortLabel;

    byId('chapter-dots').innerHTML = unitLessons.map((l) => {
      const st = l.optional ? essentialsBadgeStatus(l) : null;
      const done = l.optional ? st.done : MM.progress.isLectureDone(l.id);
      const curr = currentView === 'lecture' && currentLessonId === l.id;
      const dotText = l.optional ? 'L0' : l.section;
      const titleText = l.optional ? `${l.title} (${st.text})` : l.title;
      return `<a href="#lecture/${l.id}" class="chap-dot${l.optional ? ' is-optional' : ''}${done ? ' is-done' : ''}${curr ? ' is-current' : ''}" title="${MM.escapeHtml(titleText)}" aria-label="${MM.escapeHtml(titleText)}${done ? ' (completed)' : ''}"><span>${dotText}</span></a>`;
    }).join('');

    const rail = byId('chapter-rail');
    if (rail) rail.hidden = currentView === 'dashboard';

    const hubBtn = byId('hub-link');
    if (hubBtn && activeCourse) {
      hubBtn.href = `#course/${activeCourse.id}`;
      const span = hubBtn.querySelector('span');
      if (span) span.textContent = activeCourse.code || 'Course Hub';
    }
    hubBtn.classList.toggle('is-current-tab', currentView === 'hub' || currentView === 'practice' || currentView === 'quiz' || currentView === 'exam' || currentView === 'final');
    byId('transcript-toggle').hidden = currentView !== 'lecture';

    // Live XP & Level pill in topbar
    const xpPill = byId('topbar-xp-pill');
    if (xpPill && MM.progress?.getProfileSummary) {
      const p = MM.progress.getProfileSummary();
      byId('topbar-xp-lv').textContent = `Lv. ${p.level}`;
      byId('topbar-xp-val').textContent = `${p.xp.toLocaleString()} XP${p.streak > 0 ? ` · ${p.streak}d` : ''}`;
      xpPill.classList.toggle('is-current-tab', currentView === 'dashboard');
      xpPill.title = `Level ${p.level} · ${p.rank} (${p.todayXp}/${p.dailyGoalXp} XP today)`;
    }
  }

  function showLecture(lessonId, scrollTop = false) {
    const idx = Math.max(0, lessons.findIndex((l) => l.id === lessonId));
    const cur = lessons[idx];
    if (cur.courseId) MM.setActiveCourse?.(cur.courseId);
    const unit = getUnitForLesson(cur);
    let next = null;
    if (unit) {
      if (cur.optional) {
        next = MM.getLesson(unit.lessons[0]) ?? null;
      } else {
        const pos = unit.lessons.indexOf(cur.id);
        next = (pos >= 0 && pos + 1 < unit.lessons.length) ? MM.getLesson(unit.lessons[pos + 1]) : null;
      }
    } else {
      next = lessons[idx + 1] ?? null;
    }

    MM.assessRunner.stopExamTimer();
    toggleFormulaSheet(false);
    currentView = 'lecture';
    currentLessonId = cur.id;
    currentUnitId = cur.unit ?? currentUnitId;

    const course = MM.getActiveCourse?.();
    MM.progress.recordLastActivity({
      kind: 'lecture',
      id: cur.id,
      courseId: cur.courseId || 'fmp10',
      title: `${unit ? `${unit.shortLabel} · ` : ''}${cur.optional ? 'Lecture 0' : `Lecture ${cur.lectureNum}`}: ${cur.shortTitle}`,
      subtitle: `Continue · ${course?.code || 'FMP 10'}`,
      href: `#lecture/${cur.id}`,
    });

    byId('lecture-view').hidden = false;
    byId('assess-view').hidden = true;
    byId('lecture-menu').open = false;

    const coverPs = byId('cover-practice-link');
    if (coverPs) coverPs.href = `#practice/${cur.id}`;

    document.title = `${cur.title} · Margin Math`;
    updateNavUI();
    player.loadLesson(cur, narration[cur.id], next);

    if (scrollTop) {
      camera.guardScroll(260);
      window.scrollTo(0, 0);
      byId('main').focus({ preventScroll: true });
    }
  }

  function showAssessView(viewKind, renderFn, title) {
    player.unload();
    setTranscript(false);
    toggleFormulaSheet(false);
    byId('lecture-menu').open = false;

    currentView = viewKind;
    currentLessonId = null;

    byId('lecture-view').hidden = true;
    const mount = byId('assess-view');
    mount.hidden = false;
    document.title = `${title} · Margin Math`;

    renderFn(mount);
    updateNavUI();
    camera.reset();
    camera.guardScroll(260);
    window.scrollTo(0, 0);
    byId('main').focus({ preventScroll: true });
  }

  function route(scrollTop = false) {
    const raw = (location.hash || '').replace(/^#/, '');
    if (scrollTop && raw === 'main') return;

    if (!raw || raw === 'dashboard') {
      showAssessView('dashboard', (m) => MM.assessRunner.renderDashboard(m), 'Dashboard');
      return;
    }

    if (raw.startsWith('course/')) {
      const cid = raw.slice('course/'.length);
      const targetCourse = MM.getCourse?.(cid) ?? MM.getActiveCourse?.();
      if (targetCourse) {
        showAssessView('hub', (m) => MM.assessRunner.renderHub(m, targetCourse.id), `${targetCourse.shortTitle} · Course Hub`);
        return;
      }
    }

    if (raw === 'hub' || raw === 'progress') {
      const active = MM.getActiveCourse?.();
      showAssessView('hub', (m) => MM.assessRunner.renderHub(m, active?.id), `${active?.shortTitle || 'Course'} · Course Hub`);
      return;
    }

    if (raw.startsWith('practice/')) {
      const target = raw.slice('practice/'.length);
      const l = MM.getLesson(target);
      if (l?.courseId) MM.setActiveCourse?.(l.courseId);
      if (l?.unit) currentUnitId = l.unit;
      const title = target === 'review' ? 'Review Missed Skills' : (l ? `${l.shortTitle} Problem Set` : 'Problem Set');
      MM.progress.recordLastActivity({
        kind: 'practice',
        id: target,
        courseId: l?.courseId || MM.getActiveCourse?.()?.id || 'fmp10',
        title,
        subtitle: `Practice · ${MM.getActiveCourse?.()?.code || 'FMP 10'}`,
        href: `#practice/${target}`,
      });
      showAssessView('practice', (m) => MM.assessRunner.renderProblemSet(m, target), title);
      return;
    }

    if (raw.startsWith('testout/')) {
      const targetId = raw.slice('testout/'.length);
      const spec = MM.assessRunner.buildTestOutSpec(targetId);
      if (spec) {
        if (spec.courseId) MM.setActiveCourse?.(spec.courseId);
        if (spec.coversUnits?.length === 1) currentUnitId = spec.coversUnits[0];
        showAssessView('exam', (m) => MM.assessRunner.renderAssessment(m, spec), spec.title);
        return;
      }
      showAssessView('dashboard', (m) => MM.assessRunner.renderDashboard(m), 'Dashboard');
      return;
    }

    if (raw.startsWith('quiz/') || raw.startsWith('exam/') || raw === 'final') {
      const id = raw === 'final' ? 'final' : raw.split('/')[1];
      let owningCourse = null;
      let spec = null;
      for (const c of MM.getAllCourses?.() ?? [MM.course]) {
        const found = c?.assessments?.find((a) => a.id === id && !a.planned);
        if (found) { owningCourse = c; spec = found; break; }
      }
      if (spec) {
        if (owningCourse) MM.setActiveCourse?.(owningCourse.id);
        if (owningCourse?.units?.some((u) => u.id === id)) currentUnitId = id;
        MM.progress.recordLastActivity({
          kind: spec.kind,
          id: spec.id,
          courseId: owningCourse?.id || 'fmp10',
          title: spec.title,
          subtitle: `${spec.badge} · ${owningCourse?.code || 'Course'}`,
          href: spec.kind === 'final' && spec.id === 'final' ? '#final' : `#${spec.kind === 'final' ? 'exam' : spec.kind}/${spec.id}`,
        });
        showAssessView(spec.kind, (m) => MM.assessRunner.renderAssessment(m, { ...spec, courseId: owningCourse?.id }), spec.title);
        return;
      }
      showAssessView('hub', (m) => MM.assessRunner.renderHub(m), 'Course Hub');
      return;
    }

    const lectureId = raw.startsWith('lecture/') ? raw.slice('lecture/'.length) : (raw || lessons[0].id);
    if (currentView !== 'lecture' || currentLessonId !== lectureId) {
      showLecture(lectureId, scrollTop);
    }
  }

  // Populate Lectures Menu for the active course
  rebuildLectureMenu(MM.getActiveCourse?.());

  byId('lecture-list').addEventListener('click', (e) => {
    if (e.target.closest('a')) byId('lecture-menu').open = false;
  });
  document.querySelector('.menu-quick-links')?.addEventListener('click', (e) => {
    if (e.target.closest('a')) byId('lecture-menu').open = false;
  });

  MM.xpToast?.init();
  MM.progress.subscribe(() => updateNavUI());

  // Lecture Controls Wiring
  byId('start-lecture').addEventListener('click', () => player.startClassFrom(0, 0, 'listen', { respectSkip: true }));
  byId('start-silent').addEventListener('click', () => player.startClassFrom(0, 0, 'silent', { respectSkip: true }));
  byId('read-lecture').addEventListener('click', () => player.openFullNotes());
  byId('replay-lecture-btn').addEventListener('click', () => {
    showLecture(currentLessonId, true);
    player.startClassFrom(0, 0, 'listen');
  });

  byId('play-toggle').addEventListener('click', () => {
    const st = player.getState();
    if (st.phase === 'you-try' || st.phase === 'checkpoint') player.continueActive();
    else if (st.phase === 'ended') {
      const m = st.mode === 'silent' ? 'silent' : 'listen';
      showLecture(currentLessonId, true);
      player.startClassFrom(0, 0, m);
    } else if (st.isPlaying) player.pause();
    else player.resumeFromReview();
  });

  byId('rewind').addEventListener('click', (e) => { if (e.detail > 0) e.currentTarget.blur(); player.seekRelative(-10000); });
  byId('forward').addEventListener('click', (e) => { if (e.detail > 0) e.currentTarget.blur(); player.seekRelative(10000); });
  byId('mode-audio-toggle').addEventListener('click', (e) => { if (e.detail > 0) e.currentTarget.blur(); player.toggleAudioSilentMode(); });

  byId('captions-toggle').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    if (e.detail > 0) btn.blur();
    btn.setAttribute('aria-pressed', String(btn.getAttribute('aria-pressed') !== 'true'));
    player.refreshCaptions();
  });

  byId('caption-pos-toggle')?.addEventListener('click', (e) => {
    if (e.detail > 0) e.currentTarget.blur();
    const cur = MM.progress.getProfileSummary().prefs.captionStyle;
    MM.progress.updatePrefs({ captionStyle: cur === 'bottom' ? 'cursor' : 'bottom' });
    player.refreshCaptions();
  });

  byId('playback-speed').addEventListener('change', (e) => {
    player.setRate(Number(e.target.value));
  });

  byId('transcript-toggle').addEventListener('click', () => setTranscript(byId('transcript').hidden));
  byId('transcript-close').addEventListener('click', () => {
    setTranscript(false);
    byId('transcript-toggle').focus({ preventScroll: true });
  });
  byId('formula-close').addEventListener('click', () => toggleFormulaSheet(false));

  byId('shortcuts-toggle').addEventListener('click', () => setShortcuts(byId('shortcuts-dialog').hidden));
  byId('shortcuts-close').addEventListener('click', () => setShortcuts(false));
  byId('follow-pill').addEventListener('click', () => player.returnToLiveBoard());

  // Segmented timeline scrub drag
  const tlTrack = byId('timeline-track');
  const tlTooltip = byId('timeline-tooltip');

  function timelinePointFromClientX(clientX) {
    const segs = [...tlTrack.querySelectorAll('.tl-segment')];
    const beats = player.getState().beats;
    for (let i = 0; i < segs.length; i++) {
      const rect = segs[i].getBoundingClientRect();
      if (clientX <= rect.right || i === segs.length - 1) {
        const frac = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
        const dur = Number(segs[i].dataset.dur);
        const start = Number(segs[i].dataset.start);
        return { clipIdx: i, ms: frac * dur, globalMs: start + frac * dur, label: beats[i]?.heading ?? '' };
      }
    }
    return { clipIdx: 0, ms: 0, globalMs: 0, label: '' };
  }

  let scrubbing = false;
  let scrubWasPlaying = false;
  let scrubTarget = null;

  tlTrack.addEventListener('pointerdown', (e) => {
    scrubbing = true;
    scrubWasPlaying = player.getState().isPlaying;
    if (scrubWasPlaying) player.pause();
    tlTrack.setPointerCapture(e.pointerId);
    scrubTarget = timelinePointFromClientX(e.clientX);
    player.previewScrub(scrubTarget.clipIdx, scrubTarget.ms);
  });
  tlTrack.addEventListener('pointermove', (e) => {
    const pt = timelinePointFromClientX(e.clientX);
    const trackRect = tlTrack.getBoundingClientRect();
    tlTooltip.hidden = false;
    tlTooltip.textContent = `${pt.label} · ${MM.formatClock(pt.globalMs)}`;
    const halfW = Math.min(trackRect.width / 2, (tlTooltip.offsetWidth / 2) + 6);
    const relX = Math.max(halfW, Math.min(trackRect.width - halfW, e.clientX - trackRect.left));
    tlTooltip.style.left = `${relX}px`;
    if (scrubbing) {
      scrubTarget = pt;
      player.previewScrub(pt.clipIdx, pt.ms);
    }
  });
  const finishScrub = () => {
    if (!scrubbing) return;
    scrubbing = false;
    tlTooltip.hidden = true;
    if (scrubTarget) {
      player.seekTo(scrubTarget.clipIdx, scrubTarget.ms, scrubWasPlaying);
      scrubTarget = null;
    }
  };
  tlTrack.addEventListener('pointerleave', () => { if (!scrubbing) tlTooltip.hidden = true; });
  tlTrack.addEventListener('pointerup', finishScrub);
  tlTrack.addEventListener('lostpointercapture', finishScrub);

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (byId('lecture-menu').open) { byId('lecture-menu').open = false; return; }
      if (!byId('shortcuts-dialog').hidden) { setShortcuts(false); return; }
      if (!byId('formula-sheet').hidden) { toggleFormulaSheet(false); return; }
      if (!byId('transcript').hidden) { setTranscript(false); return; }
    }
    if (e.target.closest?.('input, textarea, select, [contenteditable]')) return;

    if (e.key === '?' || (e.key === '/' && e.shiftKey)) {
      e.preventDefault();
      setShortcuts(byId('shortcuts-dialog').hidden);
      return;
    }

    if (currentView !== 'lecture') return;
    const st = player.getState();

    if (e.key === 't' || e.key === 'T') {
      e.preventDefault();
      setTranscript(byId('transcript').hidden);
      return;
    }
    if (e.key === 'c' || e.key === 'C') {
      if (!st.isGuided) return;
      e.preventDefault();
      byId('captions-toggle').click();
      return;
    }
    if (e.key === 'r' || e.key === 'R') {
      if (!st.isGuided) return;
      e.preventDefault();
      player.returnToLiveBoard();
      return;
    }
    if (e.key === ' ' && !e.target.closest?.('button, a, summary')) {
      if (!st.isGuided) return;
      e.preventDefault();
      byId('play-toggle').click();
      return;
    }
    if (e.key === 'ArrowLeft' && st.isGuided) {
      e.preventDefault();
      player.seekRelative(-5000);
      return;
    }
    if (e.key === 'ArrowRight' && st.isGuided) {
      e.preventDefault();
      player.seekRelative(5000);
      return;
    }
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'].includes(e.key)) {
      if (!e.target.closest?.('#transcript')) player.suspendFollow();
    }
  });

  MM.progress.subscribe(updateNavUI);
  window.addEventListener('hashchange', () => route(true));
  route(false);
})(window.MM);
