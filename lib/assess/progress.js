'use strict';

// Offline localStorage progress store with skill mastery tracking, quiz/exam attempt history,
// in-progress exam autosave, weak-spot surfacing, and JSON Export/Import backup.
(function (MM) {
  const STORAGE_KEY = 'margin-math.progress.v1';
  const LEGACY_KEYS = ['margin-math.lectures-completed.v2', 'margin-math.lectures-completed.v1'];

  function emptyData() {
    return {
      version: 1,
      lecturesCompleted: [],
      skills: {},     // { [skillId]: { correct, attempts, streak, lastSeen } }
      attempts: [],   // recent quiz/exam attempts (up to 40)
      inProgress: {}, // { [assessmentId]: { seed, startedAt, answers, flagged, currentIdx } }
    };
  }

  function load() {
    const base = emptyData();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          base.lecturesCompleted = Array.isArray(parsed.lecturesCompleted) ? parsed.lecturesCompleted : [];
          base.skills = parsed.skills && typeof parsed.skills === 'object' ? parsed.skills : {};
          base.attempts = Array.isArray(parsed.attempts) ? parsed.attempts : [];
          base.inProgress = parsed.inProgress && typeof parsed.inProgress === 'object' ? parsed.inProgress : {};
          return base;
        }
      }
      // Migrate legacy completed lecture lists transparently
      for (const k of LEGACY_KEYS) {
        const old = JSON.parse(localStorage.getItem(k) || 'null');
        if (Array.isArray(old) && old.length) {
          base.lecturesCompleted = [...new Set([...base.lecturesCompleted, ...old])];
        }
      }
    } catch { /* storage unavailable or corrupt */ }
    return base;
  }

  let data = load();
  const listeners = new Set();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch { /* ignore private mode */ }
    for (const fn of listeners) fn(data);
  }

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  MM.progress = {
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    getData() { return data; },

    isLectureDone(id) { return data.lecturesCompleted.includes(id); },
    markLectureDone(id) {
      if (!data.lecturesCompleted.includes(id)) {
        data.lecturesCompleted.push(id);
        save();
      }
    },

    recordSkillResult(skillId, isCorrect) {
      if (!skillId) return;
      const cur = data.skills[skillId] ?? { correct: 0, attempts: 0, streak: 0, lastSeen: todayStr() };
      cur.attempts += 1;
      if (isCorrect) {
        cur.correct += 1;
        cur.streak += 1;
      } else {
        cur.streak = 0;
      }
      cur.lastSeen = todayStr();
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

    getWeakSkills(limit = 4) {
      const allSkills = [...new Set(MM.getAllQuestions().map((q) => q.skill))];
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
      save();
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
      if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) {
        throw new Error('Invalid Margin Math backup file.');
      }
      data = {
        version: 1,
        lecturesCompleted: Array.isArray(parsed.lecturesCompleted) ? parsed.lecturesCompleted : [],
        skills: parsed.skills && typeof parsed.skills === 'object' ? parsed.skills : {},
        attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
        inProgress: parsed.inProgress && typeof parsed.inProgress === 'object' ? parsed.inProgress : {},
      };
      save();
    },
  };
})(window.MM);
