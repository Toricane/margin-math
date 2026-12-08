'use strict';

// Dynamic Problem Sets, Unit Quizzes, Grouped/Mastery Exams, Formula Sheet, and Course Hub UI.
(function (MM) {
  const TIER_META = {
    core: { label: 'Core', rank: 0 },
    applied: { label: 'Applied · Word', rank: 1 },
    challenge: { label: 'Challenge', rank: 2 },
  };
  function tierPillHtml(tier) {
    const key = TIER_META[tier] ? tier : 'core';
    return `<span class="tier-pill is-${key}">${TIER_META[key].label}</span>`;
  }

  function generateAssessmentQuestions(spec, seed) {
    const rng = MM.rng.create(seed);
    const items = [];
    const usedIds = new Map();

    for (const slot of spec.blueprint) {
      let pool = [];
      if (slot.templateIds?.length) {
        pool = slot.templateIds.map((id) => MM.getQuestionTemplate(id)).filter(Boolean);
      } else if (slot.lesson) {
        pool = MM.getQuestionsByLesson(slot.lesson);
      } else if (slot.unit) {
        pool = MM.getQuestionsByUnit(slot.unit);
      } else if (slot.skill) {
        pool = MM.getQuestionsBySkill(slot.skill);
      } else {
        pool = MM.getAllQuestions();
      }
      if (!pool.length) continue;

      const wantedTiers = slot.tiers ?? (slot.tier ? [slot.tier] : null);
      if (wantedTiers?.length) {
        const tiered = pool.filter((t) => wantedTiers.includes(t.tier ?? 'core'));
        if (tiered.length) pool = tiered;
      }

      const count = slot.count ?? 1;
      for (let i = 0; i < count; i++) {
        const freshPool = pool.filter((t) => !usedIds.has(t.id));
        const pickFrom = freshPool.length ? freshPool : pool;
        const tpl = rng.shuffle(pickFrom)[0];
        const variantIdx = (usedIds.get(tpl.id) ?? 0) + 1;
        usedIds.set(tpl.id, variantIdx);
        const qRng = MM.rng.create((seed ^ (items.length * 2654435761) ^ (variantIdx * 1597334677)) >>> 0);
        const q = tpl.generate(qRng);
        items.push({
          ...q,
          templateId: tpl.id,
          tier: tpl.tier ?? 'core',
          unit: tpl.unit,
          lesson: tpl.lesson,
          skill: tpl.skill,
          skillLabel: tpl.skillLabel,
          section: tpl.section,
        });
      }
    }
    if (spec.orderByTier !== false) {
      items.sort((a, b) => (TIER_META[a.tier]?.rank ?? 0) - (TIER_META[b.tier]?.rank ?? 0));
    }
    return items;
  }

  function renderFormulaSheet() {
    const body = MM.byId('formula-sheet-content');
    const activeCourse = MM.getActiveCourse?.() ?? MM.course;
    const courseKey = activeCourse?.id ?? 'fmp10';
    if (!body || body.dataset.courseId === courseKey) return;
    body.dataset.courseId = courseKey;
    body.replaceChildren();
    const groups = activeCourse?.formulaGroups ?? [
      {
        title: 'Ch. 2 · Trigonometry',
        items: [
          ['Primary trig ratios', '\\begin{aligned}\\sin\\theta &= \\tfrac{\\text{opp}}{\\text{hyp}},\\quad \\cos\\theta = \\tfrac{\\text{adj}}{\\text{hyp}} \\\\ \\tan\\theta &= \\tfrac{\\text{opp}}{\\text{adj}}\\end{aligned}'],
          ['Pythagorean theorem', 'a^2 + b^2 = c^2'],
        ],
      },
      {
        title: 'Ch. 3 · Factors & Products',
        items: [
          ['Difference of squares', 'a^2 - b^2 = (a - b)(a + b)'],
          ['Perfect square trinomials', 'a^2 \\pm 2ab + b^2 = (a \\pm b)^2'],
        ],
      },
      {
        title: 'Ch. 4 · Roots & Powers',
        items: [
          ['Fractional exponents', 'a^{m/n} = (\\sqrt[n]{a})^m = \\sqrt[n]{a^m}'],
          ['Negative exponents', 'a^{-n} = \\frac{1}{a^n}, \\quad \\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^n'],
          ['Exponent laws', '\\begin{aligned}a^m a^n &= a^{m+n},\\quad \\tfrac{a^m}{a^n} = a^{m-n} \\\\ (a^m)^n &= a^{mn},\\quad a^0 = 1\\end{aligned}'],
        ],
      },
      {
        title: 'Ch. 5 & 6 · Functions & Linear Equations',
        items: [
          ['Slope (rise / run)', 'm = \\frac{\\text{rise}}{\\text{run}} = \\frac{y_2 - y_1}{x_2 - x_1}'],
          ['Slope-intercept form', 'y = mx + b'],
          ['Slope-point form', 'y - y_1 = m(x - x_1)'],
          ['General form (A, B, C ∈ ℤ, A > 0)', 'Ax + By + C = 0'],
          ['Parallel & perpendicular', 'm_\\parallel = m, \\quad m_\\perp = -\\frac{1}{m}'],
        ],
      },
      {
        title: 'Ch. 7 · Systems & Ch. 8 · Sequences & Finance',
        items: [
          ['System solutions', '\\begin{aligned}m_1 \\neq m_2 &: 1\\text{ sol.} \\\\ m_1 = m_2,\\; b_1 \\neq b_2 &: 0\\text{ sol.} \\\\ \\text{same line} &: \\infty\\text{ sol.}\\end{aligned}'],
          ['Arithmetic sequence', 't_n = t_1 + (n - 1)d'],
          ['Net pay', '\\text{Net} = \\text{Gross} - \\text{Deductions}'],
        ],
      },
    ];
    for (const g of groups) {
      const sec = document.createElement('section');
      sec.className = 'fs-group';
      sec.innerHTML = `<h3>${g.title}</h3>`;
      for (const [label, tex] of g.items) {
        const row = document.createElement('div');
        row.className = 'fs-item';
        row.innerHTML = `<span class="fs-label">${label}</span><div class="board-math fs-math"></div>`;
        katex.render(tex, row.querySelector('.fs-math'), { displayMode: true });
        sec.append(row);
      }
      body.append(sec);
    }
  }

  function formatTimer(secs) {
    const s = Math.max(0, Math.floor(secs));
    const m = Math.floor(s / 60);
    return `${m}:${String(s % 60).padStart(2, '0')}`;
  }

  // ── 0. Shared Course Summary Helper & Home Dashboard (#dashboard) ──────────

  function computeCourseSummary(course) {
    const liveUnits = (course.units ?? []).filter((u) => u.available);
    const coreLessons = MM.getCourseLessons(course.id, { includeOptional: false });
    const totalDone = coreLessons.filter((l) => MM.progress.isLectureDone(l.id)).length;
    const quizSpecs = (course.assessments ?? []).filter((a) => a.kind === 'quiz' && !a.planned);
    const examSpecs = (course.assessments ?? []).filter((a) => (a.kind === 'exam' || a.kind === 'final') && !a.planned);
    const quizzesDone = quizSpecs.filter((q) => Boolean(MM.progress.getBestAttempt('quiz', q.id))).length;
    const examsDone = examSpecs.filter((e) => Boolean(MM.progress.getBestAttempt(e.kind, e.id))).length;
    const totalMilestones = coreLessons.length + quizSpecs.length + examSpecs.length;
    const completedMilestones = totalDone + quizzesDone + examsDone;
    const coursePct = totalMilestones ? Math.round((completedMilestones / totalMilestones) * 100) : 0;

    const roadmapEntries = Array.isArray(course.roadmap) && course.roadmap.length
      ? course.roadmap
      : liveUnits.map((u) => ({ kind: 'unit', id: u.id }));

    let nextStep = null;
    for (const entry of roadmapEntries) {
      if (entry.kind === 'unit') {
        const u = liveUnits.find((x) => x.id === entry.id);
        if (!u) continue;
        const firstUnwatchedId = u.lessons.find((id) => !MM.progress.isLectureDone(id));
        if (firstUnwatchedId) {
          const l = MM.getLesson(firstUnwatchedId);
          const ess = u.essentials ? MM.getLesson(u.essentials) : null;
          const essSum = ess ? MM.progress.getLessonPrereqSummary(ess) : null;
          const suggestWarmup = Boolean(ess && firstUnwatchedId === u.lessons[0] && essSum && essSum.known < essSum.total);
          nextStep = {
            href: `#lecture/${l.id}`,
            label: `${u.shortLabel} · Lecture ${l.lectureNum}: ${l.shortTitle}`,
            cta: totalDone === 0 ? `Start ${u.shortLabel} · Lecture ${l.lectureNum} →` : `Continue · ${u.shortLabel} L${l.lectureNum} →`,
            warmupHref: suggestWarmup ? `#lecture/${ess.id}` : null,
            warmupLabel: suggestWarmup ? `Optional ${u.shortLabel} L0 warm-up` : null,
            activeEntryId: u.id,
          };
          break;
        }
        const bestQuiz = MM.progress.getBestAttempt('quiz', u.id);
        if (!bestQuiz) {
          nextStep = {
            href: `#quiz/${u.id}`,
            label: `${u.shortLabel} Quiz · ${u.title}`,
            cta: `Take ${u.shortLabel} Quiz →`,
            activeEntryId: u.id,
          };
          break;
        }
      } else {
        const spec = (course.assessments ?? []).find((a) => a.id === entry.id);
        if (!spec || spec.planned) continue;
        const best = MM.progress.getBestAttempt(spec.kind, spec.id);
        if (!best) {
          nextStep = {
            href: spec.id === 'final' ? '#final' : `#exam/${spec.id}`,
            label: `${spec.badge} · ${spec.title}`,
            cta: `Start ${spec.badge} →`,
            activeEntryId: spec.id,
          };
          break;
        }
      }
    }
    if (!nextStep) {
      const finalSpec = (course.assessments ?? []).find((a) => a.kind === 'final');
      nextStep = {
        href: finalSpec ? (finalSpec.id === 'final' ? '#final' : `#exam/${finalSpec.id}`) : `#course/${course.id}`,
        label: `All ${liveUnits.length} units, quizzes & exams completed!`,
        cta: 'Retake Final Exam →',
        activeEntryId: finalSpec?.id ?? 'final',
      };
    }

    return {
      liveUnits,
      coreLessons,
      totalDone,
      quizSpecs,
      examSpecs,
      quizzesDone,
      examsDone,
      coursePct,
      courseXp: MM.progress.getCourseXp(course.id),
      roadmapEntries,
      nextStep,
    };
  }

  function renderDashboard(mount) {
    mount.replaceChildren();
    const profile = MM.progress.getProfileSummary();
    const liveCourses = MM.getLiveCourses();
    const primaryCourse = liveCourses[0] ?? MM.getActiveCourse();
    const primarySummary = primaryCourse ? computeCourseSummary(primaryCourse) : null;
    const weakSkills = MM.progress.getWeakSkills(6);
    const recent = MM.progress.getRecentAttempts(5);

    // Determine best resume target (last visited activity or primary course's next milestone)
    const last = profile.lastActivity;
    const resumeTarget = last?.href
      ? {
          eyebrow: last.subtitle || 'Pick up where you left off',
          title: last.title,
          href: last.href,
          cta: 'Resume →',
        }
      : primarySummary
        ? {
            eyebrow: `Up next · ${primaryCourse.code}`,
            title: primarySummary.nextStep.label,
            href: primarySummary.nextStep.href,
            cta: primarySummary.nextStep.cta,
            warmupHref: primarySummary.nextStep.warmupHref,
            warmupLabel: primarySummary.nextStep.warmupLabel,
          }
        : null;

    const greeting = profile.prefs.displayName
      ? `Welcome back, ${MM.escapeHtml(profile.prefs.displayName)}`
      : 'Your Study Desk';

    const wrap = document.createElement('div');
    wrap.className = 'dash-view';

    wrap.innerHTML = `
      <section class="dash-hero">
        <div class="dash-hero-main">
          <div class="hero-meta">
            <span class="notebook-stamp">Level ${profile.level} · ${MM.escapeHtml(profile.rank)}</span>
            <span class="meta-dot">·</span>
            <span class="meta-text">${profile.xp.toLocaleString()} XP total</span>
            ${profile.streak > 0 ? `<span class="meta-dot">·</span><span class="meta-text dash-streak-inline">✦ ${profile.streak}-day streak</span>` : ''}
          </div>
          <div class="dash-title-row">
            <h1>${greeting}</h1>
            <button type="button" class="chip-btn dash-edit-name-btn" data-edit-name>${profile.prefs.displayName ? 'Edit name' : '+ Set name'}</button>
          </div>
          <form class="dash-name-form" data-name-form hidden>
            <input type="text" maxlength="32" placeholder="Your first name (saved locally)" value="${MM.escapeHtml(profile.prefs.displayName)}" data-name-input>
            <button type="submit" class="primary">Save</button>
            <button type="button" class="secondary" data-cancel-name>Cancel</button>
          </form>
          <p class="hero-tagline">Watch narrated whiteboard lectures, drill unlimited dynamic problems, and earn XP as you study — everything stays private in your browser.</p>
        </div>

        <div class="dash-xp-card">
          <div class="dash-xp-row">
            <div>
              <span class="hub-eyebrow">Level ${profile.level} Progress</span>
              <strong class="dash-xp-big">${profile.xp.toLocaleString()} XP</strong>
            </div>
            <span class="dash-xp-next">${profile.into} / ${profile.span} XP to Lv. ${profile.level + 1}</span>
          </div>
          <div class="roadmap-progress-track" role="progressbar" aria-valuenow="${profile.pct}" aria-valuemin="0" aria-valuemax="100">
            <div class="roadmap-progress-fill" style="width:${profile.pct}%"></div>
          </div>

          <div class="dash-daily-box">
            <div class="dash-daily-head">
              <span>Daily study goal ${profile.dailyGoalMet ? '<strong class="is-met">✓ Met</strong>' : ''}</span>
              <strong>${profile.todayXp} / ${profile.dailyGoalXp} XP today</strong>
            </div>
            <div class="mastery-track"><div class="mastery-fill${profile.dailyGoalMet ? ' is-met' : ''}" style="width:${profile.dailyPct}%"></div></div>
            <div class="dash-goal-chips" aria-label="Daily XP goal">
              <span>Goal:</span>
              ${[50, 100, 150, 200].map((g) => `
                <button type="button" class="dash-goal-chip${profile.dailyGoalXp === g ? ' is-active' : ''}" data-goal="${g}">${g}</button>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      ${resumeTarget ? `
        <section class="dash-resume-bar">
          <div class="dash-resume-copy">
            <span class="hub-eyebrow">${MM.escapeHtml(resumeTarget.eyebrow)}</span>
            <strong>${MM.escapeHtml(resumeTarget.title)}</strong>
          </div>
          <div class="dash-resume-actions">
            <a class="primary" href="${resumeTarget.href}">${resumeTarget.cta}</a>
            ${resumeTarget.warmupHref ? `<a class="ghost-btn" href="${resumeTarget.warmupHref}">${MM.escapeHtml(resumeTarget.warmupLabel)}</a>` : ''}
            ${weakSkills.length ? `<a class="secondary" href="#practice/review">Review ${weakSkills.length} weak skill${weakSkills.length > 1 ? 's' : ''}</a>` : ''}
          </div>
        </section>` : ''}

      <section class="hub-section">
        <div class="hub-sec-head">
          <div>
            <span class="hub-eyebrow">Your Courses · ${liveCourses.length} Live</span>
            <h2>Courses</h2>
          </div>
        </div>
        <div class="dash-course-grid${liveCourses.length === 1 ? ' is-single' : ''}">
          ${liveCourses.map((c) => {
            const sum = computeCourseSummary(c);
            return `
              <article class="dash-course-card">
                <div class="dash-course-top">
                  <div class="dash-course-badges">
                    <span class="dash-course-code">${MM.escapeHtml(c.code)}</span>
                    ${c.grade ? `<span class="hub-stat-mini">${MM.escapeHtml(c.grade)}</span>` : ''}
                  </div>
                  <span class="dash-course-xp">${sum.courseXp.toLocaleString()} XP</span>
                </div>
                <h3><a href="#course/${c.id}">${MM.escapeHtml(c.title)}</a></h3>
                <p class="hub-card-desc">${MM.escapeHtml(c.description || '')}</p>
                <div class="dash-course-progress">
                  <div class="mastery-bar-meta">
                    <span>${sum.totalDone}/${sum.coreLessons.length} lectures · ${sum.quizzesDone}/${sum.quizSpecs.length} quizzes · ${sum.examsDone}/${sum.examSpecs.length} exams</span>
                    <strong>${sum.coursePct}%</strong>
                  </div>
                  <div class="roadmap-progress-track"><div class="roadmap-progress-fill" style="width:${sum.coursePct}%"></div></div>
                </div>
                <p class="dash-course-next"><strong>Up next:</strong> ${MM.escapeHtml(sum.nextStep.label)}</p>
                <div class="hub-card-actions">
                  <a class="primary" href="#course/${c.id}">Open course &amp; roadmap →</a>
                  <a class="secondary" href="${sum.nextStep.href}">${sum.nextStep.cta}</a>
                </div>
              </article>`;
          }).join('')}
        </div>
      </section>

      <section class="dash-insights">
        <div class="dash-panel">
          <div class="dash-panel-head">
            <div>
              <span class="hub-eyebrow">14-Day Study Rhythm</span>
              <h3>Activity &amp; Streak</h3>
            </div>
            <span class="dash-streak-pill">${profile.streak > 0 ? `${profile.streak}-day streak` : 'Start a streak today'}${profile.bestStreak > 1 ? ` · Best ${profile.bestStreak}d` : ''}</span>
          </div>
          <div class="rhythm-grid" role="list" aria-label="XP earned over the last 14 days">
            ${profile.days.map((d) => `
              <div class="rhythm-cell intensity-${d.intensity}${d.isToday ? ' is-today' : ''}" role="listitem" title="${MM.escapeHtml(d.label)}: ${d.xp} XP">
                <span class="rhythm-dot"></span>
                <span class="rhythm-day">${MM.escapeHtml(d.shortDay)}</span>
              </div>
            `).join('')}
          </div>
          <div class="dash-mini-stats">
            <div><strong>${profile.stats.problemsSolved || 0}</strong><span>Problems solved</span></div>
            <div><strong>${profile.stats.checkpointsDone || 0}</strong><span>Checkpoints</span></div>
            <div><strong>${recent.length ? MM.progress.getData().attempts.length : 0}</strong><span>Quizzes &amp; exams</span></div>
          </div>
        </div>

        <div class="dash-panel">
          <div class="dash-panel-head">
            <div>
              <span class="hub-eyebrow">Milestones</span>
              <h3>${profile.unlockedBadgeCount} / ${profile.badges.length} Unlocked</h3>
            </div>
          </div>
          <div class="badge-grid">
            ${profile.badges.map((b) => `
              <div class="badge-tile${b.unlocked ? ' is-unlocked' : ''}" title="${MM.escapeHtml(b.desc)}">
                <span class="badge-icon" aria-hidden="true">${b.icon}</span>
                <div>
                  <strong>${MM.escapeHtml(b.title)}</strong>
                  <span>${b.unlocked ? `Unlocked ${b.unlockedAt}` : MM.escapeHtml(b.desc)}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="dash-footer-card">
        <div class="dash-pref-toggles">
          <label class="prereq-skip-toggle">
            <input type="checkbox" data-toast-toggle ${profile.prefs.showXpToasts ? 'checked' : ''}>
            <span>Show XP notifications</span>
          </label>
          <label class="prereq-skip-toggle">
            <input type="checkbox" data-sound-toggle ${profile.prefs.soundEffects ? 'checked' : ''}>
            <span>Subtle chime sounds</span>
          </label>
          <label class="prereq-skip-toggle">
            <input type="checkbox" data-caption-pos-toggle ${profile.prefs.captionStyle === 'bottom' ? 'checked' : ''}>
            <span>Dock captions at bottom (not at cursor)</span>
          </label>
        </div>
        <div class="backup-actions">
          <button type="button" class="chip-btn" data-export>Export progress (.json)</button>
          <label class="chip-btn import-label">
            Import backup
            <input type="file" accept="application/json" data-import hidden>
          </label>
        </div>
      </section>
      <p class="backup-status" data-backup-status hidden></p>
    `;

    // Wire Dashboard interactions
    const editBtn = wrap.querySelector('[data-edit-name]');
    const nameForm = wrap.querySelector('[data-name-form]');
    const nameInput = wrap.querySelector('[data-name-input]');
    editBtn?.addEventListener('click', () => {
      nameForm.hidden = false;
      editBtn.hidden = true;
      nameInput.focus();
      nameInput.select();
    });
    wrap.querySelector('[data-cancel-name]')?.addEventListener('click', () => {
      nameForm.hidden = true;
      editBtn.hidden = false;
    });
    nameForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      MM.progress.updatePrefs({ displayName: nameInput.value });
      renderDashboard(mount);
    });

    wrap.querySelectorAll('[data-goal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        MM.progress.updatePrefs({ dailyGoalXp: Number(btn.dataset.goal) });
        renderDashboard(mount);
      });
    });

    wrap.querySelector('[data-toast-toggle]')?.addEventListener('change', (e) => {
      MM.progress.updatePrefs({ showXpToasts: e.target.checked });
    });

    wrap.querySelector('[data-sound-toggle]')?.addEventListener('change', (e) => {
      MM.progress.updatePrefs({ soundEffects: e.target.checked });
      if (e.target.checked) MM.xpToast?.playChime('xp');
    });

    wrap.querySelector('[data-caption-pos-toggle]')?.addEventListener('change', (e) => {
      MM.progress.updatePrefs({ captionStyle: e.target.checked ? 'bottom' : 'cursor' });
    });

    wrap.querySelector('[data-export]')?.addEventListener('click', () => {
      const blob = new Blob([MM.progress.exportJson()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'margin-math-progress.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    wrap.querySelector('[data-import]')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const status = wrap.querySelector('[data-backup-status]');
      const reader = new FileReader();
      reader.onload = () => {
        try {
          MM.progress.importJson(String(reader.result));
          renderDashboard(mount);
        } catch (err) {
          status.hidden = false;
          status.textContent = err.message;
        }
      };
      reader.readAsText(file);
    });

    mount.append(wrap);
  }

  // ── 1. Course & Progress Hub (#course/<id> / #hub) ─────────────────────────

  let selectedHubUnit = 'all';

  function buildTestOutSpec(targetId, explicitCourse = null) {
    // Search for either a unit OR an existing grouped/final exam across courses
    const courses = explicitCourse ? [explicitCourse] : (MM.getAllCourses?.() ?? [MM.course]);
    for (const c of courses) {
      if (!c) continue;
      const unit = c.units?.find((u) => u.id === targetId && u.available);
      if (unit) {
        const unitTemplates = MM.getQuestionsByUnit(unit.id);
        const appliedCount = unitTemplates.filter((t) => t.tier === 'applied').length;
        const challengeCount = unitTemplates.filter((t) => t.tier === 'challenge').length;
        const blueprint = [];
        for (const lid of unit.lessons ?? []) {
          const lTpls = MM.getQuestionsByLesson(lid);
          const hasCh = lTpls.some((t) => t.tier === 'challenge');
          const hasApp = lTpls.some((t) => t.tier === 'applied');
          blueprint.push({ lesson: lid, tiers: hasApp ? ['applied', 'core'] : ['core'], count: 1 });
          blueprint.push({ lesson: lid, tiers: hasCh ? ['challenge', 'applied'] : ['applied', 'core'], count: 1 });
        }
        if (challengeCount > 0) blueprint.push({ unit: unit.id, tier: 'challenge', count: 1 });
        if (appliedCount > 0) blueprint.push({ unit: unit.id, tier: 'applied', count: 1 });
        const totalQ = blueprint.reduce((a, b) => a + (b.count || 1), 0);
        return {
          id: `testout-${unit.id}`,
          kind: 'exam',
          courseId: c.id,
          isTestOut: true,
          passingPct: 85,
          coversUnits: [unit.id],
          badge: `Test-Out · ${unit.shortLabel}`,
          title: `${unit.shortLabel} Mastery Test-Out · ${unit.title}`,
          description: `Already confident with ${unit.title}? Score 85% or higher on this tough Applied & Challenge exam to mark every lecture and prerequisite in ${unit.shortLabel} complete and jump straight ahead.`,
          questionCount: totalQ,
          suggestedMinutes: Math.max(15, totalQ * 2),
          unitsLabel: `${unit.shortLabel} (Hard Mastery Check)`,
          planned: false,
          blueprint,
        };
      }

      const baseExam = c.assessments?.find((a) => a.id === targetId && !a.planned);
      if (baseExam) {
        const covered = baseExam.coversUnits?.length
          ? baseExam.coversUnits
          : (baseExam.kind === 'final' ? c.units.filter((u) => u.available).map((u) => u.id) : []);
        const blueprint = covered.flatMap((uid) => [
          { unit: uid, tiers: ['applied', 'core'], count: 2 },
          { unit: uid, tiers: ['challenge', 'applied'], count: 2 },
        ]);
        const totalQ = blueprint.reduce((a, b) => a + (b.count || 1), 0);
        return {
          id: `testout-${baseExam.id}`,
          kind: 'exam',
          courseId: c.id,
          isTestOut: true,
          passingPct: 85,
          coversUnits: covered,
          badge: `Test-Out · ${baseExam.badge}`,
          title: `${baseExam.title} · Mastery Test-Out`,
          description: `Prove mastery across ${baseExam.unitsLabel}! Score 85% or higher on this tough Applied & Challenge placement exam to clear all covered units and skip straight ahead.`,
          questionCount: totalQ || baseExam.questionCount,
          suggestedMinutes: Math.max(25, Math.round((totalQ || baseExam.questionCount) * 2.5)),
          unitsLabel: `${baseExam.unitsLabel} (Hard Test-Out)`,
          planned: false,
          blueprint: blueprint.length ? blueprint : baseExam.blueprint,
        };
      }
    }
    return null;
  }

  function renderHub(mount, courseId = null) {
    mount.replaceChildren();
    const course = (courseId ? MM.setActiveCourse(courseId) : null) ?? MM.getActiveCourse();
    const sum = computeCourseSummary(course);
    const { liveUnits, coreLessons, totalDone, quizSpecs, examSpecs, quizzesDone, examsDone, coursePct, courseXp, roadmapEntries, nextStep } = sum;
    const weakSkills = MM.progress.getWeakSkills(6, course.id);
    const recent = MM.progress.getRecentAttempts(8);

    const shownUnits = selectedHubUnit === 'all'
      ? liveUnits
      : liveUnits.filter((u) => u.id === selectedHubUnit);

    function formatEssentialsSummary(essLesson) {
      if (!essLesson) return null;
      const essSum = MM.progress.getLessonPrereqSummary(essLesson);
      const done = MM.progress.isLectureDone(essLesson.id);
      const ready = done || (essSum.total > 0 && essSum.known === essSum.total);
      const sources = essSum.otherSources.length ? essSum.otherSources.join(', ') : essSum.allSources.join(', ');
      return { sum: essSum, ready, sources };
    }

    const wrap = document.createElement('div');
    wrap.className = 'hub-view';

    wrap.innerHTML = `
      <header class="view-hero">
        <div class="hero-meta">
          <a class="back-crumb" href="#dashboard">← All Courses</a>
          <span class="meta-dot">·</span>
          <span class="notebook-stamp">${MM.escapeHtml(course.code || 'Course Hub')}</span>
          <span class="meta-dot">·</span>
          <span class="meta-text">${totalDone}/${coreLessons.length} core lectures completed</span>
          <span class="meta-dot">·</span>
          <span class="meta-text">${courseXp.toLocaleString()} XP earned</span>
        </div>
        <h1>${MM.escapeHtml(course.title)}</h1>
        <p class="hero-tagline">${MM.escapeHtml(course.description || 'Follow the course roadmap, drill unlimited dynamic problem sets, test out of units you already know, and verify mastery on quizzes and exams.')}</p>
      </header>

      <section class="hub-roadmap" aria-label="Course roadmap">
        <div class="roadmap-top">
          <div class="roadmap-top-copy">
            <span class="hub-eyebrow">Interactive Course Roadmap · ${MM.escapeHtml(course.code)}</span>
            <h2>Your ${MM.escapeHtml(course.shortTitle)} Pathway</h2>
            <p class="roadmap-stats-line">
              <strong>${coursePct}%</strong> overall ·
              <span>${totalDone}/${coreLessons.length} lectures</span> ·
              <span>${quizzesDone}/${quizSpecs.length} unit quizzes</span> ·
              <span>${examsDone}/${examSpecs.length} exams</span>
            </p>
            <div class="roadmap-progress-track" role="progressbar" aria-valuenow="${coursePct}" aria-valuemin="0" aria-valuemax="100">
              <div class="roadmap-progress-fill" style="width:${coursePct}%"></div>
            </div>
          </div>
          <div class="roadmap-next-box">
            <span class="roadmap-next-eyebrow">Up next on your path</span>
            <strong class="roadmap-next-title">${MM.escapeHtml(nextStep.label)}</strong>
            <div class="roadmap-next-actions">
              <a class="primary" href="${nextStep.href}">${nextStep.cta}</a>
              ${nextStep.warmupHref ? `<a class="ghost-btn roadmap-warmup-link" href="${nextStep.warmupHref}">${nextStep.warmupLabel}</a>` : ''}
            </div>
          </div>
        </div>

        <ol class="roadmap-track">
          ${roadmapEntries.map((entry) => {
            if (entry.kind === 'unit') {
              const u = liveUnits.find((x) => x.id === entry.id);
              if (!u) return '';
              const ess = u.essentials ? MM.getLesson(u.essentials) : null;
              const essInfo = formatEssentialsSummary(ess);
              const watched = u.lessons.filter((id) => MM.progress.isLectureDone(id)).length;
              const bestQuiz = MM.progress.getBestAttempt('quiz', u.id);
              const testedOut = MM.progress.isUnitTestedOut(u.id);
              const unitComplete = testedOut || (watched === u.lessons.length && Boolean(bestQuiz));
              const unitInProgress = !unitComplete && (watched > 0 || Boolean(bestQuiz) || nextStep.activeEntryId === u.id);
              const stateCls = unitComplete ? 'is-done' : (unitInProgress ? 'is-active' : 'is-upcoming');

              let l0PillText = 'L0 · Opt';
              let l0Cls = 'rm-pill is-l0';
              if (essInfo?.ready) {
                l0PillText = 'L0 · ✓ Ready';
                l0Cls += ' is-ready';
              } else if (essInfo && essInfo.sum.known > 0) {
                l0PillText = `L0 · ${essInfo.sum.known}/${essInfo.sum.total} known`;
                l0Cls += ' is-partial';
              }

              const quizPct = bestQuiz ? Math.round((bestQuiz.score / Math.max(1, bestQuiz.total)) * 100) : null;
              const markerText = unitComplete ? '✓' : u.shortLabel.replace(/^(Ch\.|Unit)\s*/i, '');
              return `
                <li class="rm-node is-unit ${stateCls}">
                  <span class="rm-marker" aria-hidden="true">${markerText}</span>
                  <div class="rm-card">
                    <div class="rm-card-head">
                      <button type="button" class="rm-unit-jump" data-roadmap-filter="${u.id}">
                        <span class="rm-unit-code">${u.shortLabel}</span>
                        <strong>${u.title}</strong>
                      </button>
                      <span class="rm-unit-count">
                        ${testedOut ? '<span class="rm-tested-out-tag">✓ Tested out</span>' : `${watched}/${u.lessons.length} lectures${bestQuiz ? ` · Quiz ${quizPct}%` : ''}`}
                      </span>
                    </div>
                    <div class="rm-pills">
                      ${ess ? `<a class="${l0Cls}" href="#lecture/${ess.id}" title="${MM.escapeHtml(ess.title)}${essInfo?.sources ? ` (${essInfo.sources})` : ''}">${l0PillText}</a>` : ''}
                      ${u.lessons.map((id) => {
                        const l = MM.getLesson(id);
                        if (!l) return '';
                        const done = MM.progress.isLectureDone(id);
                        return `<a class="rm-pill is-lec${done ? ' is-done' : ''}" href="#lecture/${l.id}" title="Lecture ${l.lectureNum}: ${MM.escapeHtml(l.shortTitle)}">${done ? '✓ ' : ''}L${l.lectureNum} · §${l.section}</a>`;
                      }).join('')}
                      <a class="rm-pill is-quiz${bestQuiz ? ' is-done' : ''}" href="#quiz/${u.id}" title="${MM.escapeHtml(u.shortLabel)} Unit Quiz">
                        ${bestQuiz ? `✓ Quiz (${quizPct}%)` : 'Unit Quiz'}
                      </a>
                      ${!unitComplete ? `<a class="rm-pill is-testout" href="#testout/${u.id}" title="Score 85%+ on a tough mastery challenge to test out of ${MM.escapeHtml(u.shortLabel)}">⚡ Test Out</a>` : ''}
                    </div>
                  </div>
                </li>`;
            }

            const spec = course.assessments.find((a) => a.id === entry.id);
            if (!spec) return '';
            const best = MM.progress.getBestAttempt(spec.kind, spec.id);
            const pct = best ? Math.round((best.score / Math.max(1, best.total)) * 100) : null;
            const href = spec.id === 'final' ? '#final' : `#exam/${spec.id}`;
            const isFinal = spec.kind === 'final';
            const covered = spec.coversUnits ?? [];
            const allCoveredCleared = covered.length > 0 && covered.every((uid) => MM.progress.isUnitTestedOut(uid));
            const stateCls = best || allCoveredCleared ? 'is-done' : (nextStep.activeEntryId === spec.id ? 'is-active' : 'is-upcoming');
            return `
              <li class="rm-node is-milestone${isFinal ? ' is-final' : ''} ${stateCls}">
                <span class="rm-marker" aria-hidden="true">${best || allCoveredCleared ? '✓' : (isFinal ? '★' : '◆')}</span>
                <div class="rm-milestone-card">
                  <div class="rm-milestone-left">
                    <span class="rm-milestone-badge">${spec.badge}</span>
                    <strong>${spec.title}</strong>
                    <span class="rm-milestone-meta">${spec.unitsLabel} · ${spec.questionCount} questions · ${spec.suggestedMinutes} min</span>
                  </div>
                  <div class="rm-milestone-actions">
                    ${covered.length && !allCoveredCleared ? `<a class="rm-pill is-testout" href="#testout/${spec.id}" title="Score 85%+ to clear all covered units at once">⚡ Test Out Group</a>` : ''}
                    <a class="rm-milestone-cta" href="${href}">${best ? `✓ Best ${pct}% · Retake →` : `Start ${isFinal ? 'Final' : 'Exam'} →`}</a>
                  </div>
                </div>
              </li>`;
          }).join('')}
        </ol>
      </section>

      ${weakSkills.length ? `
        <section class="weak-banner">
          <div>
            <span class="cp-badge">Targeted review</span>
            <h2>Ready to sharpen ${weakSkills.length} skill${weakSkills.length > 1 ? 's' : ''} you missed recently?</h2>
            <p>Generates a fresh dynamic refresher set focused only on skills that aren’t mastered yet.</p>
          </div>
          <a class="primary" href="#practice/review">Practice missed skills →</a>
        </section>` : ''}

      <section class="hub-section" id="hub-units-section">
        <div class="hub-sec-head">
          <div>
            <span class="hub-eyebrow">Curriculum Units · Chapters 2–8</span>
            <h2>Lectures &amp; Topic Problem Sets</h2>
          </div>
          <div class="hub-unit-tabs" role="tablist" aria-label="Filter by chapter">
            <button type="button" class="hub-unit-tab${selectedHubUnit === 'all' ? ' is-active' : ''}" data-unit-tab="all">All (${liveUnits.length})</button>
            ${liveUnits.map((u) => `
              <button type="button" class="hub-unit-tab${selectedHubUnit === u.id ? ' is-active' : ''}" data-unit-tab="${u.id}">${u.shortLabel}</button>
            `).join('')}
          </div>
        </div>

        <div class="hub-units-stack">
          ${shownUnits.map((u) => {
            const doneCount = u.lessons.filter((id) => MM.progress.isLectureDone(id)).length;
            const uQuiz = course.assessments.find((a) => a.kind === 'quiz' && a.id === u.id);
            const ess = u.essentials ? MM.getLesson(u.essentials) : null;
            const essInfo = formatEssentialsSummary(ess);
            return `
              <div class="hub-unit-block">
                <div class="hub-unit-bar">
                  <div>
                    <span class="hub-eyebrow">${u.shortLabel}</span>
                    <h3>${u.title}</h3>
                  </div>
                  <div class="hub-unit-bar-right">
                    <span class="hub-stat">${doneCount}/${u.lessons.length} lectures watched</span>
                    ${uQuiz && !uQuiz.planned ? `<a class="chip-btn" href="#quiz/${uQuiz.id}">Take ${u.shortLabel} Quiz →</a>` : ''}
                  </div>
                </div>
                ${ess ? `
                  <div class="hub-essentials-strip${essInfo?.ready ? ' is-ready' : (essInfo && essInfo.sum.known > 0 ? ' is-partial' : '')}">
                    <div class="hub-ess-copy">
                      <span class="hub-ess-pill">Lecture 0 · Optional</span>
                      <strong>${ess.title}</strong>
                      <span class="hub-ess-status">
                        ${essInfo?.ready
                          ? `✓ All ${essInfo.sum.total} essentials covered${essInfo.sources ? ` (${MM.escapeHtml(essInfo.sources)})` : ''}`
                          : essInfo && essInfo.sum.known > 0
                            ? `✓ ${essInfo.sum.known}/${essInfo.sum.total} known${essInfo.sources ? ` from ${MM.escapeHtml(essInfo.sources)}` : ''} · ${essInfo.sum.unknown} new`
                            : `${essInfo?.sum.total ?? 3} foundational skills to warm up before Lecture 1`}
                      </span>
                    </div>
                    <a class="chip-btn" href="#lecture/${ess.id}">
                      ${essInfo?.ready ? 'Review essentials' : (essInfo && essInfo.sum.known > 0 ? `Review ${essInfo.sum.unknown} new →` : 'Warm up (Optional) →')}
                    </a>
                  </div>` : ''}
                <div class="hub-lesson-grid">
                  ${u.lessons.map((id) => {
                    const l = MM.getLesson(id);
                    if (!l) return '';
                    const done = MM.progress.isLectureDone(id);
                    const m = MM.progress.getLessonMastery(id);
                    return `
                      <article class="hub-card">
                        <div class="hub-card-top">
                          <span class="hub-lec-pill">Lecture ${l.lectureNum} · §${l.section}</span>
                          <span class="hub-done-tag${done ? ' is-done' : ''}">${done ? '✓ Watched' : 'Not watched'}</span>
                        </div>
                        <h3>${l.shortTitle}</h3>
                        <p class="hub-card-desc">${l.tagline}</p>
                        <div class="mastery-bar-wrap" title="${m.mastered} of ${m.total} skills mastered">
                          <div class="mastery-bar-meta">
                            <span>Problem set mastery</span>
                            <strong>${m.mastered}/${m.total} skills (${m.pct}%)</strong>
                          </div>
                          <div class="mastery-track"><div class="mastery-fill" style="width:${m.pct}%"></div></div>
                        </div>
                        <div class="hub-card-actions">
                          <a class="secondary" href="#lecture/${l.id}">Watch lecture</a>
                          <a class="primary" href="#practice/${l.id}">Problem set</a>
                        </div>
                      </article>`;
                  }).join('')}
                </div>
              </div>`;
          }).join('')}
        </div>
      </section>

      <section class="hub-section">
        <div class="hub-sec-head">
          <div>
            <span class="hub-eyebrow">Assessments · Dynamic &amp; Seeded</span>
            <h2>Quizzes, Grouped Exams &amp; Final Exam</h2>
          </div>
        </div>
        <div class="hub-assess-grid">
          ${course.assessments.map((a) => {
            const best = MM.progress.getBestAttempt(a.kind, a.id);
            const inProg = MM.progress.getInProgress(a.id);
            const href = a.kind === 'quiz' ? `#quiz/${a.id}` : a.id === 'final' ? '#final' : `#exam/${a.id}`;
            const bestText = best ? `Best: ${best.score}/${best.total} (${Math.round((best.score / best.total) * 100)}%)` : 'No attempts yet';
            return `
              <article class="hub-card assess-card${a.planned ? ' is-planned' : ''}">
                <div class="hub-card-top">
                  <span class="cp-badge">${a.badge}</span>
                  <span class="hub-stat-mini">${a.planned ? 'Coming with Ch 2–8' : bestText}</span>
                </div>
                <h3>${a.title}</h3>
                <p class="hub-card-desc">${a.description}</p>
                <p class="assess-meta-line">${a.questionCount} dynamic questions · ${a.suggestedMinutes} min suggested · ${a.unitsLabel}</p>
                <div class="hub-card-actions">
                  ${a.planned
                    ? `<button type="button" class="secondary" disabled>Waiting on ${a.missingUnitsLabel}</button>`
                    : `<a class="primary" href="${href}">${inProg ? 'Resume attempt' : (best ? 'Retake fresh version' : `Start ${a.kind}`)}</a>`
                  }
                </div>
              </article>`;
          }).join('')}
        </div>
      </section>

      <section class="hub-section">
        <div class="hub-sec-head">
          <div>
            <span class="hub-eyebrow">Local History &amp; Backup</span>
            <h2>Recent Quiz &amp; Exam Attempts</h2>
          </div>
          <div class="backup-actions">
            <button type="button" class="chip-btn" data-export>Export backup (.json)</button>
            <label class="chip-btn import-label">
              Import backup
              <input type="file" accept="application/json" data-import hidden>
            </label>
          </div>
        </div>
        <p class="backup-status" data-backup-status hidden></p>
        ${recent.length
          ? `<div class="attempts-list">
               ${recent.map((att) => {
                 const pct = Math.round((att.score / Math.max(1, att.total)) * 100);
                 return `
                   <div class="attempt-row">
                     <div>
                       <strong>${MM.escapeHtml(att.title)}</strong>
                       <span class="attempt-sub">${new Date(att.finishedAt).toLocaleDateString()} · ${formatTimer(att.durationSec)} · Seed #${att.seed}</span>
                     </div>
                     <span class="attempt-score${pct >= 80 ? ' is-strong' : pct >= 60 ? ' is-mid' : ' is-low'}">${att.score}/${att.total} (${pct}%)</span>
                   </div>`;
               }).join('')}
             </div>`
          : '<p class="empty-note">Complete a Unit Quiz or Practice Exam to see your attempt history and skill breakdown here.</p>'
        }
      </section>
    `;

    wrap.querySelectorAll('[data-unit-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedHubUnit = btn.dataset.unitTab;
        renderHub(mount);
      });
    });

    wrap.querySelectorAll('[data-roadmap-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedHubUnit = btn.dataset.roadmapFilter;
        renderHub(mount);
        const sec = mount.querySelector('#hub-units-section');
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    wrap.querySelector('[data-export]').addEventListener('click', () => {
      const blob = new Blob([MM.progress.exportJson()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'margin-math-progress.json';
      a.click();
      URL.revokeObjectURL(url);
    });

    wrap.querySelector('[data-import]').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      const status = wrap.querySelector('[data-backup-status]');
      if (!file) return;
      try {
        MM.progress.importJson(await file.text());
        renderHub(mount);
      } catch (err) {
        status.hidden = false;
        status.textContent = err.message || 'Could not import that backup file.';
      }
    });

    mount.append(wrap);
  }

  // ── 2. Dynamic Topic Problem Set View (#practice/<lessonId | review>) ──────

  function renderProblemSet(mount, targetId) {
    mount.replaceChildren();
    const isReview = targetId === 'review';
    const lesson = isReview ? null : MM.getLesson(targetId);

    let templates = [];
    if (isReview) {
      const weak = MM.progress.getWeakSkills(6);
      templates = weak.length
        ? weak.flatMap((sid) => MM.getQuestionsBySkill(sid))
        : MM.getQuestionsByUnit('ch6').slice(0, 6);
    } else if (lesson) {
      templates = MM.getQuestionsByLesson(lesson.id);
    } else {
      templates = MM.getQuestionsByUnit('ch6');
    }

    const skillIds = [...new Set(templates.map((t) => t.skill))];
    const skillMeta = new Map(templates.map((t) => [t.skill, t.skillLabel]));
    let baseSeed = MM.rng.randomSeed();

    const wrap = document.createElement('div');
    wrap.className = 'pset-view';

    wrap.innerHTML = `
      <header class="view-hero">
        <div class="hero-meta">
          <a class="back-crumb" href="#hub">← Course Hub</a>
          <span class="meta-dot">·</span>
          <span class="notebook-stamp">${isReview ? 'Targeted Review' : `Section ${lesson.section} Problem Set`}</span>
        </div>
        <h1>${isReview ? 'Review Missed Skills' : `${lesson.shortTitle} · Problem Set`}</h1>
        <p class="hero-tagline">${isReview ? 'Fresh dynamically generated problems targeting the skills you need most.' : 'Unlimited practice with fresh numbers, live KaTeX previews, progressive hints, and visual worked solutions.'}</p>
        <div class="pset-top-actions">
          ${lesson ? `<a class="secondary" href="#lecture/${lesson.id}">← Back to Lecture ${lesson.lectureNum}</a>` : ''}
          <button type="button" class="secondary" data-shuffle-all>↻ Generate fresh set</button>
          <button type="button" class="chip-btn" data-open-formula>Formula sheet</button>
          ${lesson ? `<a class="primary" href="#quiz/${lesson.unit}">Take ${lesson.unit.replace('ch', 'Unit ')} Quiz →</a>` : '<a class="primary" href="#final">Take Final Exam →</a>'}
        </div>
      </header>

      <section class="skill-strip" data-skill-strip></section>
      <div class="pset-tier-bar" data-tier-bar></div>
      <div class="pset-list" data-pset-list></div>
    `;

    const stripEl = wrap.querySelector('[data-skill-strip]');
    const tierBarEl = wrap.querySelector('[data-tier-bar]');
    const listEl = wrap.querySelector('[data-pset-list]');
    let selectedTier = 'all';

    // Order templates Core -> Applied -> Challenge for a clean difficulty ramp
    const orderedTemplates = [...templates].sort(
      (a, b) => (TIER_META[a.tier ?? 'core']?.rank ?? 0) - (TIER_META[b.tier ?? 'core']?.rank ?? 0)
    );

    function renderTierBar() {
      const counts = { all: orderedTemplates.length, core: 0, applied: 0, challenge: 0 };
      for (const t of orderedTemplates) counts[t.tier ?? 'core'] = (counts[t.tier ?? 'core'] ?? 0) + 1;
      const tabs = [
        ['all', `All (${counts.all})`],
        ['core', `Core (${counts.core})`],
        ['applied', `Applied & Word (${counts.applied})`],
        ['challenge', `Challenge (${counts.challenge})`],
      ].filter(([k]) => k === 'all' || counts[k] > 0);
      if (tabs.length <= 2) { tierBarEl.hidden = true; return; }
      tierBarEl.hidden = false;
      tierBarEl.innerHTML = `
        <span class="pset-tier-label">Difficulty:</span>
        <div class="hub-unit-tabs" role="tablist" aria-label="Filter problems by difficulty">
          ${tabs.map(([k, lbl]) => `
            <button type="button" class="hub-unit-tab${selectedTier === k ? ' is-active' : ''}" data-tier-tab="${k}">${lbl}</button>
          `).join('')}
        </div>
      `;
      tierBarEl.querySelectorAll('[data-tier-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedTier = btn.dataset.tierTab;
          renderTierBar();
          renderAllCards();
        });
      });
    }

    function renderSkillStrip() {
      stripEl.innerHTML = skillIds.map((sid) => {
        const m = MM.progress.getSkillMastery(sid);
        return `
          <div class="skill-pill${m.mastered ? ' is-mastered' : ''}">
            <span class="sk-check">${m.mastered ? '✓' : '○'}</span>
            <span class="sk-name">${MM.escapeHtml(skillMeta.get(sid) ?? sid)}</span>
            <span class="sk-score">${m.attempts ? `${m.correct}/${m.attempts}` : 'New'}</span>
          </div>`;
      }).join('');
    }

    function mountCard(tpl, idx, seed) {
      const card = document.createElement('article');
      card.className = 'pset-card';
      let variantSeed = seed;

      function populate() {
        let solvedThisVariant = false;
        const q = tpl.generate(MM.rng.create(variantSeed));
        card.innerHTML = `
          <div class="pset-card-head">
            <span class="pset-num">Problem ${idx + 1}</span>
            ${tierPillHtml(tpl.tier)}
            <span class="pset-skill-tag">${MM.escapeHtml(tpl.skillLabel)}</span>
            <button type="button" class="chip-btn pset-reroll" title="Generate a new variant with fresh numbers">↻ Try another like this</button>
          </div>
          <p class="pset-prompt">${q.prompt}</p>
          <div class="pset-widget-host"></div>
        `;
        const widget = MM.createPracticeWidget({ ...q, skill: tpl.skill }, {
          onAttempt: ({ correct, skill }) => {
            MM.progress.recordSkillResult(skill, correct);
            if (correct && !solvedThisVariant) {
              solvedThisVariant = true;
              MM.progress.recordPracticeSolve({ tier: tpl.tier, courseId: tpl.courseId });
            }
            renderSkillStrip();
          },
        });
        card.querySelector('.pset-widget-host').append(widget);
        card.querySelector('.pset-reroll').addEventListener('click', () => {
          variantSeed = (variantSeed + 7919) >>> 0;
          populate();
        });
      }

      populate();
      return card;
    }

    function renderAllCards() {
      listEl.replaceChildren();
      const filtered = selectedTier === 'all'
        ? orderedTemplates
        : orderedTemplates.filter((t) => (t.tier ?? 'core') === selectedTier);
      filtered.forEach((tpl, idx) => {
        listEl.append(mountCard(tpl, idx, (baseSeed + idx * 104729) >>> 0));
      });
    }

    wrap.querySelector('[data-shuffle-all]').addEventListener('click', () => {
      baseSeed = MM.rng.randomSeed();
      renderAllCards();
    });
    wrap.querySelector('[data-open-formula]').addEventListener('click', () => MM.toggleFormulaSheet(true));

    renderSkillStrip();
    renderTierBar();
    renderAllCards();
    mount.append(wrap);
  }

  // ── 3. Dynamic Quiz & Exam Runner (#quiz/<id>, #exam/<id>, #final) ─────────

  let activeTimerInterval = null;
  function stopExamTimer() {
    if (activeTimerInterval) { clearInterval(activeTimerInterval); activeTimerInterval = null; }
  }

  function renderAssessment(mount, spec) {
    stopExamTimer();
    mount.replaceChildren();

    const inProg = MM.progress.getInProgress(spec.id);
    const best = MM.progress.getBestAttempt(spec.kind, spec.id);

    const wrap = document.createElement('div');
    wrap.className = 'exam-view';
    mount.append(wrap);

    function showBriefing() {
      stopExamTimer();
      const freshSeed = MM.rng.randomSeed() % 90000 + 10000;
      wrap.innerHTML = `
        <header class="view-hero">
          <div class="hero-meta">
            <a class="back-crumb" href="#hub">← Course Hub</a>
            <span class="meta-dot">·</span>
            <span class="cp-badge">${spec.badge}</span>
          </div>
          <h1>${spec.title}</h1>
          <p class="hero-tagline">${spec.description}</p>
        </header>

        <section class="exam-brief-card">
          <div class="brief-stats">
            <div><small>Questions</small><strong>${spec.questionCount} dynamic</strong></div>
            <div><small>Suggested time</small><strong>${spec.suggestedMinutes} min</strong></div>
            <div><small>Coverage</small><strong>${spec.unitsLabel}</strong></div>
            <div><small>${spec.isTestOut ? 'Pass threshold' : 'Best score'}</small><strong>${spec.isTestOut ? `${spec.passingPct ?? 85}% to test out` : (best ? `${best.score}/${best.total} (${Math.round((best.score / best.total) * 100)}%)` : 'Not attempted')}</strong></div>
          </div>

          ${spec.isTestOut ? `
            <div class="testout-brief-note">
              <strong>⚡ Mastery Test-Out Challenge:</strong> Weighted toward Applied &amp; Challenge questions. Score <strong>${spec.passingPct ?? 85}% or higher</strong> to automatically clear all lectures &amp; prerequisites in ${MM.escapeHtml(spec.unitsLabel)} so you don’t waste time on topics you already know.
            </div>` : ''}

          <div class="brief-options">
            <label class="mode-choice">
              <input type="radio" name="exam-timing" value="untimed" checked>
              <span><strong>Untimed study mode</strong> — calm, self-paced testing with no clock pressure</span>
            </label>
            <label class="mode-choice">
              <input type="radio" name="exam-timing" value="timed">
              <span><strong>Timed exam mode</strong> — ${spec.suggestedMinutes}-minute gentle countdown (can be hidden anytime)</span>
            </label>
          </div>

          <div class="brief-actions">
            ${inProg ? `<button type="button" class="primary" data-resume>Resume saved attempt (Seed #${inProg.seed})</button>` : ''}
            <button type="button" class="${inProg ? 'secondary' : 'primary'}" data-start-fresh>${inProg ? 'Start fresh attempt' : `Begin ${spec.kind}`}</button>
            <button type="button" class="chip-btn" data-open-formula>Preview formula sheet</button>
          </div>
        </section>
      `;

      wrap.querySelector('[data-open-formula]').addEventListener('click', () => MM.toggleFormulaSheet(true));
      wrap.querySelector('[data-resume]')?.addEventListener('click', () => {
        runSession(inProg.seed, inProg.timed, inProg);
      });
      wrap.querySelector('[data-start-fresh]').addEventListener('click', () => {
        const timed = wrap.querySelector('input[name="exam-timing"]:checked')?.value === 'timed';
        MM.progress.clearInProgress(spec.id);
        runSession(freshSeed, timed, null);
      });
    }

    function runSession(seed, timed, saved) {
      const questions = generateAssessmentQuestions(spec, seed);
      const answers = saved?.answers ? { ...saved.answers } : {};
      const flagged = new Set(saved?.flagged ?? []);
      let currentIdx = saved?.currentIdx ?? 0;
      const startedAt = saved?.startedAt ?? Date.now();
      let timerHidden = false;
      const limitSec = spec.suggestedMinutes * 60;

      function persist() {
        MM.progress.saveInProgress(spec.id, {
          seed, timed, startedAt, answers, flagged: [...flagged], currentIdx,
        });
      }

      wrap.innerHTML = `
        <div class="exam-topbar">
          <div class="exam-tb-left">
            <span class="cp-badge">${spec.badge}</span>
            <strong data-q-counter>Question 1 of ${questions.length}</strong>
            <span class="exam-seed">Seed #${seed}</span>
          </div>
          <div class="exam-tb-right">
            ${timed ? `<button type="button" class="chip-btn" data-timer-toggle><span data-timer-text>${formatTimer(limitSec)}</span></button>` : ''}
            <button type="button" class="chip-btn" data-open-formula>Formula sheet</button>
            <button type="button" class="primary exam-submit-btn" data-finish>Finish &amp; Grade</button>
          </div>
        </div>

        <nav class="exam-nav-palette" aria-label="Question navigator" data-palette></nav>

        <div class="exam-stage" data-stage></div>

        <div class="exam-foot-nav">
          <button type="button" class="secondary" data-prev>← Previous</button>
          <button type="button" class="chip-btn" data-flag>⚑ Flag for review</button>
          <button type="button" class="primary" data-next>Next question →</button>
        </div>
      `;

      const paletteEl = wrap.querySelector('[data-palette]');
      const stageEl = wrap.querySelector('[data-stage]');
      const counterEl = wrap.querySelector('[data-q-counter]');
      const prevBtn = wrap.querySelector('[data-prev]');
      const nextBtn = wrap.querySelector('[data-next]');
      const flagBtn = wrap.querySelector('[data-flag]');
      const timerText = wrap.querySelector('[data-timer-text]');

      wrap.querySelector('[data-open-formula]').addEventListener('click', () => MM.toggleFormulaSheet(true));
      wrap.querySelector('[data-timer-toggle]')?.addEventListener('click', () => {
        timerHidden = !timerHidden;
        updateTimer();
      });

      function updateTimer() {
        if (!timed || !timerText) return;
        const elapsed = Math.floor((Date.now() - startedAt) / 1000);
        const rem = Math.max(0, limitSec - elapsed);
        timerText.textContent = timerHidden ? 'Show timer' : `⏱ ${formatTimer(rem)}`;
      }
      if (timed) {
        updateTimer();
        activeTimerInterval = setInterval(updateTimer, 1000);
      }

      function hasAnswer(idx) {
        const a = answers[idx];
        if (!a) return false;
        if (typeof a === 'string') return a.trim().length > 0;
        return Boolean(a.a && a.b);
      }

      function renderPalette() {
        paletteEl.innerHTML = questions.map((_, idx) => `
          <button type="button" class="q-pill${idx === currentIdx ? ' is-current' : ''}${hasAnswer(idx) ? ' is-answered' : ''}${flagged.has(idx) ? ' is-flagged' : ''}" data-jump="${idx}">
            ${idx + 1}${flagged.has(idx) ? '⚑' : ''}
          </button>
        `).join('');
      }

      function renderQuestion() {
        const q = questions[currentIdx];
        counterEl.textContent = `Question ${currentIdx + 1} of ${questions.length}`;
        prevBtn.disabled = currentIdx === 0;
        nextBtn.textContent = currentIdx === questions.length - 1 ? 'Review & Submit →' : 'Next question →';
        flagBtn.classList.toggle('is-active', flagged.has(currentIdx));
        flagBtn.textContent = flagged.has(currentIdx) ? '⚑ Flagged' : '⚑ Flag for review';

        const isMc = q.grader.type === 'multiple-choice';
        const isPlot = q.grader.type === 'graph-plot';
        const savedVal = answers[currentIdx];

        stageEl.innerHTML = `
          <article class="exam-q-card">
            <div class="pset-card-head">
              <span class="pset-num">Question ${currentIdx + 1}</span>
              ${tierPillHtml(q.tier)}
              <span class="pset-skill-tag">§${q.section} · ${MM.escapeHtml(q.skillLabel)}</span>
            </div>
            <p class="pset-prompt">${q.prompt}</p>
            ${q.given ? '<div class="board-math practice-given"></div>' : ''}
            ${q.promptVisual ? '<div class="practice-prompt-visual"></div>' : ''}
            <div class="exam-input-area"></div>
          </article>
        `;

        if (q.given) katex.render(q.given, stageEl.querySelector('.practice-given'), { displayMode: true });
        if (q.promptVisual) MM.renderSolutionGraph(stageEl.querySelector('.practice-prompt-visual'), q.promptVisual);

        const inputArea = stageEl.querySelector('.exam-input-area');

        if (isPlot) {
          const fig = document.createElement('figure');
          fig.className = 'diagram diagram-mini';
          inputArea.append(fig);
          MM.createVisual('cartesian', fig, {
            title: q.plotSpec.title ?? 'Drag both points to graph your line',
            a: savedVal?.a ?? q.plotSpec.startA ?? [0, 0],
            b: savedVal?.b ?? q.plotSpec.startB ?? [2, 2],
            bounds: q.plotSpec.bounds ?? { left: -6, right: 6, bottom: -6, top: 6 },
            segment: Boolean(q.plotSpec.segment),
            kind: 'slope',
            cues: [],
          }, {
            compact: true,
            plotAnswerMode: true,
            onStateChange: ({ a, b }) => {
              answers[currentIdx] = { a, b };
              persist();
              renderPalette();
            },
          });
        } else if (isMc) {
          const box = document.createElement('div');
          box.className = 'mc-options';
          box.innerHTML = q.options.map((opt) =>
            `<button type="button" class="mc-opt${savedVal === opt.id ? ' is-chosen' : ''}" data-opt="${opt.id}">${opt.label}</button>`
          ).join('');
          box.addEventListener('click', (e) => {
            const btn = e.target.closest('.mc-opt');
            if (!btn) return;
            answers[currentIdx] = btn.dataset.opt;
            for (const b of box.querySelectorAll('.mc-opt')) b.classList.toggle('is-chosen', b === btn);
            persist();
            renderPalette();
          });
          inputArea.append(box);
        } else {
          inputArea.innerHTML = `
            <label class="practice-label" for="exam-field">${q.label ?? 'Your answer'}</label>
            <input id="exam-field" class="exam-text-input" type="text" autocomplete="off" spellcheck="false" placeholder="${q.placeholder ?? ''}">
            <div class="live-preview" data-preview hidden></div>
            ${q.chips?.length ? `
              <div class="math-chips">
                <span class="chips-caption">Quick symbols:</span>
                ${q.chips.map((ch) => `<button type="button" class="math-chip" data-chip="${MM.escapeHtml(ch)}">${MM.escapeHtml(ch.trim() || ch)}</button>`).join('')}
              </div>` : ''}
          `;
          const field = inputArea.querySelector('#exam-field');
          const prevEl = inputArea.querySelector('[data-preview]');
          field.value = typeof savedVal === 'string' ? savedVal : '';
          MM.grader.renderPreview(field.value, prevEl);

          field.addEventListener('input', () => {
            answers[currentIdx] = field.value;
            MM.grader.renderPreview(field.value, prevEl);
            persist();
            renderPalette();
          });
          inputArea.querySelectorAll('.math-chip').forEach((chip) => {
            chip.addEventListener('click', () => {
              const ins = chip.dataset.chip;
              const s = field.selectionStart ?? field.value.length;
              const e = field.selectionEnd ?? field.value.length;
              field.value = field.value.slice(0, s) + ins + field.value.slice(e);
              field.focus();
              field.setSelectionRange(s + ins.length, s + ins.length);
              answers[currentIdx] = field.value;
              MM.grader.renderPreview(field.value, prevEl);
              persist();
              renderPalette();
            });
          });
        }

        renderPalette();
        persist();
      }

      function submitAndGrade() {
        stopExamTimer();
        const durationSec = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
        let score = 0;
        const bySkill = {};
        const bySection = {};

        const graded = questions.map((q, idx) => {
          const ans = answers[idx];
          const res = MM.grader.grade(ans, q.grader);
          const isCorrect = res.status === 'correct';
          if (isCorrect) score++;

          MM.progress.recordSkillResult(q.skill, isCorrect);
          bySkill[q.skill] = bySkill[q.skill] ?? [0, 0];
          bySkill[q.skill][1]++;
          if (isCorrect) bySkill[q.skill][0]++;

          bySection[q.lesson] = bySection[q.lesson] ?? { section: q.section, lesson: q.lesson, correct: 0, total: 0 };
          bySection[q.lesson].total++;
          if (isCorrect) bySection[q.lesson].correct++;

          return { q, ans, res, isCorrect };
        });

        const activeCourseId = spec.courseId ?? MM.getActiveCourse()?.id ?? 'fmp10';
        const pct = Math.round((score / Math.max(1, questions.length)) * 100);
        const earnedXp = MM.progress.saveAttempt({
          id: `${spec.id}-${Date.now()}`,
          courseId: activeCourseId,
          kind: spec.kind,
          targetId: spec.id,
          title: spec.title,
          seed,
          finishedAt: new Date().toISOString(),
          score,
          total: questions.length,
          durationSec,
          bySkill,
        });

        // Grant Test-Out mastery clearance when scoring >= 85% on a Test-Out OR any quiz/exam covering units!
        const passBar = spec.passingPct ?? 85;
        const coveredUnits = spec.coversUnits?.length
          ? spec.coversUnits
          : (spec.kind === 'quiz' ? [spec.id] : (spec.kind === 'final' ? (MM.getCourse(activeCourseId)?.units?.filter((u) => u.available).map((u) => u.id) ?? []) : []));
        let testOutResult = null;
        if (coveredUnits.length && pct >= passBar) {
          testOutResult = MM.progress.markUnitsTestedOut(coveredUnits, {
            sourceTitle: spec.title,
            pct,
            courseId: activeCourseId,
          });
        }

        renderReport(graded, score, questions.length, durationSec, seed, bySection, earnedXp, testOutResult);
      }

      paletteEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-jump]');
        if (!btn) return;
        currentIdx = Number(btn.dataset.jump);
        renderQuestion();
      });
      prevBtn.addEventListener('click', () => {
        if (currentIdx > 0) { currentIdx--; renderQuestion(); }
      });
      nextBtn.addEventListener('click', () => {
        if (currentIdx < questions.length - 1) { currentIdx++; renderQuestion(); }
        else submitAndGrade();
      });
      flagBtn.addEventListener('click', () => {
        if (flagged.has(currentIdx)) flagged.delete(currentIdx);
        else flagged.add(currentIdx);
        renderQuestion();
      });
      wrap.querySelector('[data-finish]').addEventListener('click', submitAndGrade);

      renderQuestion();
    }

    function renderReport(graded, score, total, durationSec, seed, bySection, earnedXp = 0, testOutResult = null) {
      const pct = Math.round((score / Math.max(1, total)) * 100);
      const passBar = spec.passingPct ?? 85;
      const missedCount = total - score;
      const passedTestOut = Boolean(spec.isTestOut && pct >= passBar);
      const clearedAny = Boolean(testOutResult?.cleared?.length);
      const summaryLine = passedTestOut
        ? `Mastery proven! You passed the ${passBar}% test-out bar and cleared all covered lectures & prerequisites.`
        : spec.isTestOut
          ? `You scored ${pct}% (need ${passBar}% to test out). Review only the missed topics below and try again whenever you're ready!`
          : pct >= 90
            ? 'Outstanding mastery — you’ve got this material locked in.'
            : pct >= 70
              ? 'Solid work! Review the few spots below to make it airtight.'
              : 'Great diagnostic check — use the breakdown below to target exactly what to review.';

      const totalEarned = earnedXp + (testOutResult?.bonusXp || 0);
      const courseHref = `#course/${spec.courseId ?? MM.getActiveCourse()?.id ?? 'fmp10'}`;

      wrap.innerHTML = `
        <header class="view-hero">
          <div class="hero-meta">
            <a class="back-crumb" href="${courseHref}">← Course Hub</a>
            <span class="meta-dot">·</span>
            <span class="cp-badge">${spec.badge} Results</span>
            ${totalEarned ? `<span class="meta-dot">·</span><span class="xp-earned-pill">+${totalEarned} XP</span>` : ''}
          </div>
          <h1>${score} / ${total} (${pct}%)</h1>
          <p class="hero-tagline">${summaryLine} · Time: ${formatTimer(durationSec)} · Seed #${seed}</p>
          ${clearedAny ? `
            <div class="testout-pass-banner">
              <strong>✓ Tested out &amp; cleared:</strong> ${testOutResult.cleared.map((c) => MM.escapeHtml(c.label)).join(', ')} — your roadmap has advanced past these units!
            </div>` : ''}
          <div class="pset-top-actions">
            ${clearedAny ? `<a class="primary" href="${courseHref}">Continue on Roadmap →</a>` : (missedCount > 0 ? '<a class="primary" href="#practice/review">Practice missed skills →</a>' : '')}
            <button type="button" class="secondary" data-retake>↻ Retake with fresh numbers</button>
            <a class="secondary" href="${courseHref}">Back to Course Hub</a>
          </div>
        </header>

        <section class="report-breakdown">
          <h2>Breakdown by topic</h2>
          <div class="breakdown-grid">
            ${Object.values(bySection).map((sec) => {
              const l = MM.getLesson(sec.lesson);
              const spct = Math.round((sec.correct / sec.total) * 100);
              return `
                <div class="breakdown-row">
                  <div class="bd-main">
                    <strong>§${sec.section} · ${l ? l.shortTitle : sec.lesson}</strong>
                    <span>${sec.correct}/${sec.total} (${spct}%)</span>
                  </div>
                  <div class="mastery-track"><div class="mastery-fill" style="width:${spct}%"></div></div>
                  <div class="bd-links">
                    <a href="#lecture/${sec.lesson}">Watch lecture</a>
                    <a href="#practice/${sec.lesson}">Problem set</a>
                  </div>
                </div>`;
            }).join('')}
          </div>
        </section>

        <section class="report-review">
          <h2>Question-by-question review</h2>
          <div class="review-list" data-review-list></div>
        </section>
      `;

      wrap.querySelector('[data-retake]').addEventListener('click', () => {
        showBriefing();
      });

      const revList = wrap.querySelector('[data-review-list]');
      graded.forEach(({ q, ans, res, isCorrect }, idx) => {
        const item = document.createElement('article');
        item.className = `review-card ${isCorrect ? 'is-right' : 'is-missed'}`;
        const ansDisplay = !ans
          ? '<em>No answer entered</em>'
          : typeof ans === 'string'
            ? MM.escapeHtml(q.grader.type === 'multiple-choice' ? (q.options.find((o) => o.id === ans)?.label ?? ans) : ans)
            : `Line through ${MM.formatCoord(ans.a)} and ${MM.formatCoord(ans.b)}`;
        item.innerHTML = `
          <div class="pset-card-head">
            <span class="pset-num">Q${idx + 1} · §${q.section}</span>
            ${tierPillHtml(q.tier)}
            <span class="rev-status ${isCorrect ? 'is-right' : 'is-missed'}">${isCorrect ? '✓ Correct' : (res.status === 'nudge' ? '◐ Almost (form)' : '✕ Needs review')}</span>
          </div>
          <p class="pset-prompt">${q.prompt}</p>
          <p class="rev-yours"><strong>Your answer:</strong> ${ansDisplay}</p>
          ${!isCorrect ? `<p class="rev-note">${MM.escapeHtml(res.message)}</p>` : ''}
          <div class="solution-grid">
            <div>
              ${q.solution ? `<p class="solution-lead">${q.solution}</p>` : ''}
              <div class="board-math rev-sol-math"></div>
            </div>
            <div class="rev-sol-vis"></div>
          </div>
        `;
        if (q.solutionMath) katex.render(q.solutionMath, item.querySelector('.rev-sol-math'), { displayMode: true });
        if (q.solutionVisual) MM.renderSolutionGraph(item.querySelector('.rev-sol-vis'), q.solutionVisual);
        revList.append(item);
      });
    }

    showBriefing();
  }

  MM.assessRunner = { renderDashboard, renderHub, renderProblemSet, renderAssessment, buildTestOutSpec, renderFormulaSheet, stopExamTimer };
})(window.MM);
