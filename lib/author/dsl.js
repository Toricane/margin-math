'use strict';

// Declarative Multi-Course, Lesson & Question Authoring DSL.
// Allows each course to register its own units, roadmap, lectures, and question templates cleanly.
(function (MM) {
  const coursesById = new Map();
  const coursesList = [];
  let activeCourseId = null;

  const lessonsById = new Map();
  const questionsById = new Map();
  const questionsList = [];

  MM.defineLesson = (spec) => {
    const normalized = {
      courseId: 'fmp10',
      ...spec,
      beats: spec.blocks.filter((b) => b.type === 'beat'),
    };
    lessonsById.set(spec.id, normalized);
    return normalized;
  };

  MM.defineQuestionTemplate = (tpl) => {
    const normalized = { courseId: 'fmp10', tier: 'core', ...tpl };
    questionsById.set(normalized.id, normalized);
    questionsList.push(normalized);
    return normalized;
  };

  MM.registerCourse = (course) => {
    const normalized = {
      status: 'live',
      shortTitle: course.title,
      code: String(course.id || '').toUpperCase(),
      ...course,
    };
    if (!coursesById.has(normalized.id)) {
      coursesList.push(normalized);
    } else {
      const idx = coursesList.findIndex((c) => c.id === normalized.id);
      if (idx >= 0) coursesList[idx] = normalized;
    }
    coursesById.set(normalized.id, normalized);
    if (!activeCourseId && normalized.status === 'live') {
      activeCourseId = normalized.id;
      MM.course = normalized;
    }
    return normalized;
  };

  MM.getCourse = (id) => coursesById.get(id) ?? null;
  MM.getAllCourses = () => [...coursesList];
  MM.getLiveCourses = () => coursesList.filter((c) => c.status !== 'planned');
  MM.getActiveCourse = () => (activeCourseId ? coursesById.get(activeCourseId) : null) ?? coursesList[0] ?? null;
  MM.setActiveCourse = (id) => {
    const found = coursesById.get(id);
    if (found) {
      activeCourseId = found.id;
      MM.course = found;
    }
    return MM.getActiveCourse();
  };

  MM.getLesson = (id) => lessonsById.get(id) ?? null;
  MM.getAllLessons = () => [...lessonsById.values()];
  MM.getCourseLessons = (courseId, { includeOptional = true } = {}) => {
    const cid = courseId ?? activeCourseId;
    return [...lessonsById.values()].filter((l) => l.courseId === cid && (includeOptional || !l.optional));
  };
  MM.getQuestionTemplate = (id) => questionsById.get(id) ?? null;
  MM.getQuestionsByLesson = (lessonId) => questionsList.filter((q) => q.lesson === lessonId);
  MM.getQuestionsByUnit = (unitId) => questionsList.filter((q) => q.unit === unitId);
  MM.getQuestionsBySkill = (skillId) => questionsList.filter((q) => q.skill === skillId);
  MM.getCourseQuestions = (courseId) => {
    const cid = courseId ?? activeCourseId;
    return questionsList.filter((q) => q.courseId === cid);
  };
  MM.getAllQuestions = () => [...questionsList];
})(window.MM);
