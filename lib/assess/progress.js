'use strict';

// Offline localStorage progress & XP store (v2, backward-compatible with v1).
// Tracks course lectures, shared prerequisites, skill mastery, quiz/exam history,
// usage-based XP, levels, daily study rhythm, streaks, milestones, and resume state.
(function (MM) {
  const STORAGE_KEY = 'margin-math.progress.v1';
  const LEGACY_KEYS = ['margin-math.lectures-completed.v2', 'margin-math.lectures-completed.v1'];

  const RANKS = [
    { minLevel: 12, title: 'Pre-Calc Scholar' },
    { minLevel: 9, title: 'System Strategist' },
    { minLevel: 7, title: 'Function Navigator' },
    { minLevel: 5, title: 'Equation Crafter' },
    { minLevel: 3, title: 'Grid Explorer' },
    { minLevel: 1, title: 'Margin Apprentice' },
  ];

  const BADGE_DEFS = [
    { id: 'first-xp', title: 'First Steps', desc: 'Earn your first XP in any lesson or problem set', icon: '✦' },
    { id: 'lecture-watcher', title: 'Whiteboard Regular', desc: 'Complete 3 core whiteboard lectures', icon: '▶' },
    { id: 'problem-solver', title: 'Practice Builder', desc: 'Solve 10 problem set questions', icon: '✎' },
    { id: 'applied-thinker', title: 'Real-World Thinker', desc: 'Solve 3 Applied or Challenge problems', icon: '◆' },
    { id: 'assessment-taker', title: 'Test Ready', desc: 'Complete a Unit Quiz or Practice Exam', icon: '✓' },
    { id: 'streak-3', title: '3-Day Rhythm', desc: 'Build a 3-day study streak', icon: '★' },
  ];

  function dateKey(dateObj = new Date()) {
    return `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}-${String(dateObj.getDate()).padStart(2, '0')}`;
  }

  function yesterdayKey() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return dateKey(d);
  }

  function xpForLevel(level) {
    const n = Math.max(1, Math.floor(level));
    // Lv1: 0, Lv2: 100, Lv3: 250, Lv4: 450, Lv5: 700, Lv6: 1000 ...
    return 25 * (n - 1) * (n + 2);
  }

  function levelFromXp(xp) {
    const total = Math.max(0, Math.floor(xp || 0));
    let lv = 1;
    while (total >= xpForLevel(lv + 1)) lv++;
    const curFloor = xpForLevel(lv);
    const nextFloor = xpForLevel(lv + 1);
    const into = total - curFloor;
    const span = Math.max(1, nextFloor - curFloor);
    const rank = RANKS.find((r) => lv >= r.minLevel)?.title ?? 'Margin Apprentice';
    return {
      level: lv,
      rank,
      xp: total,
      into,
      span,
      nextFloor,
      pct: Math.min(100, Math.round((into / span) * 100)),
    };
  }

  function emptyData() {
    return {
      version: 2,
      lecturesCompleted: [],
      testedOutUnits: {}, // { [unitId]: { byTitle, pct, passedAt } }
      prereqs: {},      // { [prereqId]: { sourceUnit, sourceLabel, masteredAt } }
      skills: {},       // { [skillId]: { correct, attempts, streak, lastSeen } }
      attempts: [],     // recent quiz/exam attempts (up to 40)
      inProgress: {},   // { [assessmentId]: { seed, startedAt, answers, flagged, currentIdx } }
      xp: 0,
      courseXp: {},     // { [courseId]: number }
      dailyXp: {},      // { 'YYYY-MM-DD': number }
      streak: { current: 0, best: 0, lastActiveDate: null },
      xpMilestones: {}, // dedup keys for one-time milestones (lectures, checkpoints, daily goals)
      badges: {},       // { [badgeId]: 'YYYY-MM-DD' }
      stats: { problemsSolved: 0, appliedSolved: 0, checkpointsDone: 0 },
      lastActivity: null, // { kind, id, courseId, title, subtitle, href, at }
      prefs: { displayName: '', dailyGoalXp: 100, showXpToasts: true, soundEffects: true, captionStyle: 'cursor' },
    };
  }

  function normalizeLoaded(parsed) {
    const base = emptyData();
    if (!parsed || typeof parsed !== 'object') return base;

    base.lecturesCompleted = Array.isArray(parsed.lecturesCompleted) ? parsed.lecturesCompleted : [];
    base.testedOutUnits = parsed.testedOutUnits && typeof parsed.testedOutUnits === 'object' ? { ...parsed.testedOutUnits } : {};
    base.prereqs = parsed.prereqs && typeof parsed.prereqs === 'object' ? parsed.prereqs : {};
    base.skills = parsed.skills && typeof parsed.skills === 'object' ? parsed.skills : {};
    base.attempts = Array.isArray(parsed.attempts) ? parsed.attempts : [];
    base.inProgress = parsed.inProgress && typeof parsed.inProgress === 'object' ? parsed.inProgress : {};

    if (typeof parsed.xp === 'number' && Number.isFinite(parsed.xp)) {
      base.xp = Math.max(0, Math.round(parsed.xp));
      base.courseXp = parsed.courseXp && typeof parsed.courseXp === 'object' ? { ...parsed.courseXp } : {};
      base.dailyXp = parsed.dailyXp && typeof parsed.dailyXp === 'object' ? { ...parsed.dailyXp } : {};
      if (parsed.streak && typeof parsed.streak === 'object') {
        base.streak = {
          current: Number(parsed.streak.current) || 0,
          best: Number(parsed.streak.best) || 0,
          lastActiveDate: parsed.streak.lastActiveDate || null,
        };
      }
      base.xpMilestones = parsed.xpMilestones && typeof parsed.xpMilestones === 'object' ? { ...parsed.xpMilestones } : {};
      base.badges = parsed.badges && typeof parsed.badges === 'object' ? { ...parsed.badges } : {};
      if (parsed.stats && typeof parsed.stats === 'object') {
        base.stats = {
          problemsSolved: Number(parsed.stats.problemsSolved) || 0,
          appliedSolved: Number(parsed.stats.appliedSolved) || 0,
          checkpointsDone: Number(parsed.stats.checkpointsDone) || 0,
        };
      }
      base.lastActivity = parsed.lastActivity && typeof parsed.lastActivity === 'object' ? parsed.lastActivity : null;
      if (parsed.prefs && typeof parsed.prefs === 'object') {
        base.prefs = {
          displayName: typeof parsed.prefs.displayName === 'string' ? parsed.prefs.displayName.slice(0, 32) : '',
          dailyGoalXp: [50, 100, 150, 200].includes(Number(parsed.prefs.dailyGoalXp)) ? Number(parsed.prefs.dailyGoalXp) : 100,
          showXpToasts: parsed.prefs.showXpToasts !== false,
          soundEffects: parsed.prefs.soundEffects !== false,
          captionStyle: parsed.prefs.captionStyle === 'bottom' ? 'bottom' : 'cursor',
        };
      }
    } else {
      // Seamless v1 -> v2 retroactive XP backfill from existing usage
      let backfill = 0;
      for (const lid of base.lecturesCompleted) {
        if (!String(lid).endsWith('-essentials')) {
          base.xpMilestones[`lec:${lid}`] = true;
          backfill += 50;
        }
      }
      for (const pid of Object.keys(base.prereqs)) {
        base.xpMilestones[`prereq:${pid}`] = true;
        backfill += 20;
      }
      let skillCorrect = 0;
      for (const s of Object.values(base.skills)) {
        skillCorrect += Number(s?.correct) || 0;
      }
      base.stats.problemsSolved = skillCorrect;
      backfill += skillCorrect * 15;
      for (const att of base.attempts) {
        const basePts = att.kind === 'final' ? 200 : att.kind === 'exam' ? 120 : 60;
        backfill += basePts + (Number(att.score) || 0) * 10;
      }
      if (backfill > 0) {
        base.xp = backfill;
        base.courseXp.fmp10 = backfill;
        evaluateBadges(base, false);
      }
    }
    return base;
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return normalizeLoaded(JSON.parse(raw));
      }
      const base = emptyData();
      for (const k of LEGACY_KEYS) {
        const old = JSON.parse(localStorage.getItem(k) || 'null');
        if (Array.isArray(old) && old.length) {
          base.lecturesCompleted = [...new Set([...base.lecturesCompleted, ...old])];
        }
      }
      if (base.lecturesCompleted.length) {
        return normalizeLoaded({ ...base, xp: undefined });
      }
      return base;
    } catch {
      return emptyData();
    }
  }

  let data = load();
  const listeners = new Set();
  const xpListeners = new Set();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch { /* ignore private mode */ }
    for (const fn of listeners) fn(data);
  }

  function emitXpEvent(evt) {
    for (const fn of xpListeners) fn(evt);
  }

  function pruneOldDailyXp(store) {
    const keys = Object.keys(store.dailyXp).sort();
    if (keys.length > 60) {
      for (const k of keys.slice(0, keys.length - 60)) delete store.dailyXp[k];
    }
  }

  function touchStreak(store) {
    const today = dateKey();
    if (store.streak.lastActiveDate === today) return;
    if (store.streak.lastActiveDate === yesterdayKey()) {
      store.streak.current = (store.streak.current || 0) + 1;
    } else {
      store.streak.current = 1;
    }
    store.streak.best = Math.max(store.streak.best || 0, store.streak.current);
    store.streak.lastActiveDate = today;
  }

  function evaluateBadges(store, notify = true) {
    const today = dateKey();
    const coreDone = store.lecturesCompleted.filter((id) => {
      const l = MM.getLesson?.(id);
      return l ? !l.optional : !String(id).endsWith('-essentials');
    }).length;

    const checks = {
      'first-xp': store.xp > 0,
      'lecture-watcher': coreDone >= 3,
      'problem-solver': (store.stats.problemsSolved || 0) >= 10,
      'applied-thinker': (store.stats.appliedSolved || 0) >= 3,
      'assessment-taker': store.attempts.length >= 1,
      'streak-3': (store.streak.best || 0) >= 3,
    };

    const newlyUnlocked = [];
    for (const def of BADGE_DEFS) {
      if (checks[def.id] && !store.badges[def.id]) {
        store.badges[def.id] = today;
        newlyUnlocked.push(def);
      }
    }
    if (notify) {
      for (const b of newlyUnlocked) {
        emitXpEvent({ kind: 'badge', badge: b, label: `Milestone unlocked · ${b.title}` });
      }
    }
    return newlyUnlocked;
  }

  function awardXpInternal(amount, { reason = '', courseId = null, dedupKey = null, silent = false } = {}) {
    const pts = Math.max(0, Math.round(amount || 0));
    if (!pts) return { awarded: 0, leveledUp: false };
    if (dedupKey && data.xpMilestones[dedupKey]) return { awarded: 0, leveledUp: false };

    const beforeLv = levelFromXp(data.xp).level;
    if (dedupKey) data.xpMilestones[dedupKey] = true;

    const cid = courseId || MM.getActiveCourse?.()?.id || 'fmp10';
    const today = dateKey();

    data.xp += pts;
    data.courseXp[cid] = (data.courseXp[cid] || 0) + pts;
    data.dailyXp[today] = (data.dailyXp[today] || 0) + pts;
    pruneOldDailyXp(data);
    touchStreak(data);

    // Check daily study goal bonus once per calendar day
    const goalKey = `daily-goal:${today}`;
    let goalBonus = 0;
    const goalTarget = data.prefs?.dailyGoalXp || 100;
    if (!data.xpMilestones[goalKey] && data.dailyXp[today] >= goalTarget) {
      data.xpMilestones[goalKey] = true;
      goalBonus = 30;
      data.xp += goalBonus;
      data.courseXp[cid] = (data.courseXp[cid] || 0) + goalBonus;
      data.dailyXp[today] += goalBonus;
    }

    const afterInfo = levelFromXp(data.xp);
    const leveledUp = afterInfo.level > beforeLv;

    evaluateBadges(data, !silent);
    save();

    if (!silent) {
      emitXpEvent({ kind: 'xp', amount: pts, reason, courseId: cid });
      if (goalBonus) {
        emitXpEvent({ kind: 'goal', amount: goalBonus, label: `Daily goal hit (${goalTarget} XP)` });
      }
      if (leveledUp) {
        emitXpEvent({ kind: 'level', level: afterInfo.level, rank: afterInfo.rank });
      }
    }
    return { awarded: pts + goalBonus, leveledUp, level: afterInfo.level };
  }

  MM.progress = {
    BADGE_DEFS,
    xpForLevel,
    levelFromXp,

    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    onXpEvent(fn) { xpListeners.add(fn); return () => xpListeners.delete(fn); },
    getData() { return data; },

    awardXp(amount, opts) {
      return awardXpInternal(amount, opts);
    },

    getProfileSummary() {
      const lv = levelFromXp(data.xp);
      const today = dateKey();
      const todayXp = data.dailyXp[today] || 0;
      const dailyGoalXp = data.prefs?.dailyGoalXp || 100;
      const activeStreak = (data.streak.lastActiveDate === today || data.streak.lastActiveDate === yesterdayKey())
        ? (data.streak.current || 0)
        : 0;

      // Build last 14 days activity series (oldest -> newest)
      const days = [];
      for (let i = 13; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const key = dateKey(d);
        const xpVal = data.dailyXp[key] || 0;
        const intensity = xpVal === 0 ? 0 : xpVal < dailyGoalXp * 0.4 ? 1 : xpVal < dailyGoalXp ? 2 : 3;
        days.push({
          date: key,
          label: d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
          shortDay: d.toLocaleDateString(undefined, { weekday: 'narrow' }),
          xp: xpVal,
          intensity,
          isToday: i === 0,
        });
      }

      const badges = BADGE_DEFS.map((b) => ({
        ...b,
        unlocked: Boolean(data.badges[b.id]),
        unlockedAt: data.badges[b.id] || null,
      }));

      return {
        ...lv,
        todayXp,
        dailyGoalXp,
        dailyPct: Math.min(100, Math.round((todayXp / Math.max(1, dailyGoalXp)) * 100)),
        dailyGoalMet: todayXp >= dailyGoalXp,
        streak: activeStreak,
        bestStreak: data.streak.best || 0,
        days,
        badges,
        unlockedBadgeCount: badges.filter((b) => b.unlocked).length,
        stats: { ...data.stats },
        prefs: { ...data.prefs },
        lastActivity: data.lastActivity,
      };
    },

    getCourseXp(courseId) {
      return data.courseXp[courseId] || 0;
    },

    updatePrefs(patch) {
      if (!patch || typeof patch !== 'object') return;
      if (typeof patch.displayName === 'string') {
        data.prefs.displayName = patch.displayName.trim().slice(0, 32);
      }
      if ([50, 100, 150, 200].includes(Number(patch.dailyGoalXp))) {
        data.prefs.dailyGoalXp = Number(patch.dailyGoalXp);
      }
      if (typeof patch.showXpToasts === 'boolean') {
        data.prefs.showXpToasts = patch.showXpToasts;
      }
      if (typeof patch.soundEffects === 'boolean') {
        data.prefs.soundEffects = patch.soundEffects;
      }
      if (patch.captionStyle === 'cursor' || patch.captionStyle === 'bottom') {
        data.prefs.captionStyle = patch.captionStyle;
      }
      save();
    },

    recordLastActivity(activity) {
      if (!activity || !activity.href) return;
      data.lastActivity = {
        ...activity,
        at: new Date().toISOString(),
      };
      save();
    },

    isUnitTestedOut(unitId) { return Boolean(unitId && data.testedOutUnits[unitId]); },
    getUnitTestOut(unitId) { return unitId ? (data.testedOutUnits[unitId] ?? null) : null; },

    markUnitsTestedOut(unitIds, { sourceTitle = 'Test-Out Challenge', pct = 100, courseId = null } = {}) {
      const ids = Array.isArray(unitIds) ? unitIds : [unitIds];
      const cleared = [];
      let bonusXp = 0;

      for (const uid of ids) {
        if (!uid) continue;
        // Locate owning course & unit
        let foundCourse = courseId ? MM.getCourse?.(courseId) : null;
        let unit = foundCourse?.units?.find((u) => u.id === uid) ?? null;
        if (!unit) {
          for (const c of MM.getAllCourses?.() ?? []) {
            const u = c.units?.find((x) => x.id === uid);
            if (u) { foundCourse = c; unit = u; break; }
          }
        }
        if (!unit) continue;

        const alreadyCleared = Boolean(data.testedOutUnits[uid]);
        data.testedOutUnits[uid] = {
          byTitle: sourceTitle,
          pct,
          passedAt: dateKey(),
        };

        // Mark every core lecture in this unit as completed so roadmap advances past it
        for (const lid of unit.lessons ?? []) {
          if (!data.lecturesCompleted.includes(lid)) {
            data.lecturesCompleted.push(lid);
          }
        }
        if (unit.essentials && !data.lecturesCompleted.includes(unit.essentials)) {
          data.lecturesCompleted.push(unit.essentials);
        }

        // Unlock all prerequisites tied to this unit (unit.unlocksPrereqs + lesson unlocksPrereqs + L0 prereqIds)
        const prereqSet = new Set(unit.unlocksPrereqs ?? []);
        for (const lid of unit.lessons ?? []) {
          const l = MM.getLesson?.(lid);
          for (const pid of l?.unlocksPrereqs ?? []) prereqSet.add(pid);
        }
        if (unit.essentials) {
          const ess = MM.getLesson?.(unit.essentials);
          for (const b of ess?.beats ?? []) if (b.prereqId) prereqSet.add(b.prereqId);
        }
        const originLabel = `${foundCourse?.code || 'Course'} · ${unit.shortLabel} (Tested out)`;
        for (const pid of prereqSet) {
          if (!data.prereqs[pid]) {
            data.prereqs[pid] = {
              sourceUnit: unit.id,
              sourceLabel: originLabel,
              masteredAt: dateKey(),
            };
          }
        }

        if (!alreadyCleared) {
          cleared.push({ id: unit.id, label: `${unit.shortLabel} · ${unit.title}` });
          const res = awardXpInternal(100, {
            reason: `Tested out of ${unit.shortLabel}`,
            courseId: foundCourse?.id ?? courseId,
            dedupKey: `testout:${unit.id}`,
          });
          bonusXp += res.awarded;
        }
      }

      save();
      return { cleared, bonusXp };
    },

    isLectureDone(id) { return data.lecturesCompleted.includes(id); },
    markLectureDone(id) {
      let changed = false;
      const wasDone = data.lecturesCompleted.includes(id);
      if (!wasDone) {
        data.lecturesCompleted.push(id);
        changed = true;
      }
      const lesson = MM.getLesson?.(id);
      const course = MM.getCourse?.(lesson?.courseId) ?? MM.course;
      const unit = course?.units?.find((u) => u.id === lesson?.unit);

      // Cross-course prerequisite unlocks on core lessons (e.g. Pre-Algebra unlocking FMP 10 L0 prereqs)
      if (lesson?.unlocksPrereqs?.length) {
        const originLabel = `${course?.shortTitle || course?.code || 'Pre-Algebra'} · ${unit?.shortLabel || ''}`.trim();
        for (const pid of lesson.unlocksPrereqs) {
          if (!data.prereqs[pid]) {
            data.prereqs[pid] = {
              sourceUnit: lesson.unit ?? '',
              sourceLabel: originLabel,
              masteredAt: dateKey(),
            };
            changed = true;
          }
        }
      }

      if (lesson?.optional && Array.isArray(lesson.beats)) {
        const label = unit ? `${unit.shortLabel} · L0` : `Ch. ${lesson.chapter ?? ''} · L0`;
        for (const beat of lesson.beats) {
          if (beat.prereqId && !data.prereqs[beat.prereqId]) {
            data.prereqs[beat.prereqId] = {
              sourceUnit: lesson.unit ?? '',
              sourceLabel: label,
              masteredAt: dateKey(),
            };
            changed = true;
            awardXpInternal(20, {
              reason: `Essential mastered`,
              courseId: lesson.courseId,
              dedupKey: `prereq:${beat.prereqId}`,
            });
          }
        }
      } else if (!wasDone) {
        awardXpInternal(50, {
          reason: lesson ? `Completed ${lesson.shortTitle}` : 'Lecture completed',
          courseId: lesson?.courseId,
          dedupKey: `lec:${id}`,
        });
        return;
      }
      if (changed) save();
    },

    recordCheckpointXp(dedupKey, label, courseId) {
      if (!dedupKey || data.xpMilestones[dedupKey]) return { awarded: 0 };
      data.stats.checkpointsDone = (data.stats.checkpointsDone || 0) + 1;
      return awardXpInternal(15, {
        reason: label || 'Checkpoint completed',
        courseId,
        dedupKey,
      });
    },

    recordPracticeSolve({ tier = 'core', courseId = null } = {}) {
      const pts = tier === 'challenge' ? 35 : tier === 'applied' ? 25 : 15;
      const tierName = tier === 'challenge' ? 'Challenge solved' : tier === 'applied' ? 'Applied problem solved' : 'Problem solved';
      data.stats.problemsSolved = (data.stats.problemsSolved || 0) + 1;
      if (tier === 'applied' || tier === 'challenge') {
        data.stats.appliedSolved = (data.stats.appliedSolved || 0) + 1;
      }
      return awardXpInternal(pts, { reason: tierName, courseId });
    },

    getPrereqRecord(prereqId) {
      return prereqId ? (data.prereqs[prereqId] ?? null) : null;
    },

    isPrereqKnown(prereqId) {
      return Boolean(prereqId && data.prereqs[prereqId]);
    },

    markPrereqKnown(prereqId, sourceUnit, sourceLabel, { overwrite = false, award = true, courseId = null } = {}) {
      if (!prereqId) return;
      if (data.prereqs[prereqId] && !overwrite) return;
      data.prereqs[prereqId] = {
        sourceUnit: sourceUnit ?? '',
        sourceLabel: sourceLabel || 'Self-marked',
        masteredAt: dateKey(),
      };
      if (award) {
        awardXpInternal(20, {
          reason: 'Essential mastered',
          courseId,
          dedupKey: `prereq:${prereqId}`,
        });
      } else {
        save();
      }
    },

    unmarkPrereq(prereqId) {
      if (!prereqId || !data.prereqs[prereqId]) return;
      delete data.prereqs[prereqId];
      save();
    },

    getLessonPrereqSummary(lessonSpec) {
      const beats = lessonSpec?.beats ?? [];
      const items = [];
      let known = 0;
      const otherSources = new Set();
      const allSources = new Set();
      beats.forEach((beat, beatIdx) => {
        if (!beat.prereqId) return;
        const record = data.prereqs[beat.prereqId] ?? null;
        const isKnown = Boolean(record);
        const fromOtherUnit = Boolean(record && record.sourceUnit && record.sourceUnit !== lessonSpec.unit);
        if (isKnown) {
          known++;
          if (record.sourceLabel) allSources.add(record.sourceLabel);
          if (fromOtherUnit && record.sourceLabel) otherSources.add(record.sourceLabel);
        }
        items.push({
          beatIdx,
          prereqId: beat.prereqId,
          label: beat.prereqLabel ?? beat.roadmapLabel ?? beat.heading,
          heading: beat.heading,
          record,
          known: isKnown,
          fromOtherUnit,
        });
      });
      return {
        total: items.length,
        known,
        unknown: items.length - known,
        items,
        otherSources: [...otherSources],
        allSources: [...allSources],
      };
    },

    recordSkillResult(skillId, isCorrect) {
      if (!skillId) return;
      const cur = data.skills[skillId] ?? { correct: 0, attempts: 0, streak: 0, lastSeen: dateKey() };
      cur.attempts += 1;
      if (isCorrect) {
        cur.correct += 1;
        cur.streak += 1;
      } else {
        cur.streak = 0;
      }
      cur.lastSeen = dateKey();
      data.skills[skillId] = cur;
      save();
    },

    getSkillMastery(skillId) {
      const s = data.skills[skillId];
      if (!s || !s.attempts) return { correct: 0, attempts: 0, streak: 0, pct: 0, mastered: false };
      const pct = Math.round((s.correct / s.attempts) * 100);
      return { ...s, pct, mastered: s.correct >= 2 && pct >= 70 };
    },

    getLessonMastery(lessonId) {
      const templates = MM.getQuestionsByLesson(lessonId);
      const skillIds = [...new Set(templates.map((t) => t.skill))];
      if (!skillIds.length) return { mastered: 0, total: 0, pct: 0 };
      let mastered = 0;
      let scoreSum = 0;
      for (const sid of skillIds) {
        const m = this.getSkillMastery(sid);
        if (m.mastered) mastered++;
        scoreSum += Math.min(1, m.correct / 2) * (m.attempts ? m.correct / m.attempts : 0);
      }
      return { mastered, total: skillIds.length, pct: Math.round((scoreSum / skillIds.length) * 100) };
    },

    getWeakSkills(limit = 4, courseId = null) {
      const pool = courseId ? MM.getCourseQuestions(courseId) : MM.getAllQuestions();
      const allSkills = [...new Set(pool.map((q) => q.skill))];
      const scored = allSkills
        .map((sid) => ({ skillId: sid, ...this.getSkillMastery(sid) }))
        .filter((s) => s.attempts > 0 && !s.mastered)
        .sort((a, b) => a.pct - b.pct || b.attempts - a.attempts);
      return scored.slice(0, limit).map((s) => s.skillId);
    },

    saveAttempt(attempt) {
      data.attempts.unshift(attempt);
      if (data.attempts.length > 40) data.attempts.length = 40;
      if (attempt.targetId) delete data.inProgress[attempt.targetId];
      const basePts = attempt.kind === 'final' ? 200 : attempt.kind === 'exam' ? 120 : 60;
      const earned = basePts + (Number(attempt.score) || 0) * 10;
      awardXpInternal(earned, {
        reason: `${attempt.title || 'Assessment'} finished`,
        courseId: attempt.courseId,
      });
      return earned;
    },

    getBestAttempt(kind, targetId) {
      const matching = data.attempts.filter((a) => a.kind === kind && a.targetId === targetId);
      if (!matching.length) return null;
      return matching.reduce((best, cur) => ((cur.score / cur.total) > (best.score / best.total) ? cur : best));
    },

    getRecentAttempts(limit = 8) {
      return data.attempts.slice(0, limit);
    },

    saveInProgress(targetId, snapshot) {
      data.inProgress[targetId] = snapshot;
      save();
    },

    getInProgress(targetId) {
      return data.inProgress[targetId] ?? null;
    },

    clearInProgress(targetId) {
      delete data.inProgress[targetId];
      save();
    },

    exportJson() {
      return JSON.stringify(data, null, 2);
    },

    importJson(jsonStr) {
      const parsed = JSON.parse(jsonStr);
      if (!parsed || typeof parsed !== 'object' || ![1, 2].includes(parsed.version)) {
        throw new Error('Invalid Margin Math backup file.');
      }
      data = normalizeLoaded(parsed);
      save();
    },
  };
})(window.MM);
