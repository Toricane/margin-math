'use strict';

// Declarative Lesson & Course Authoring DSL.
// Allows each lesson across Chapters 2–8 to live as a single self-contained file.
(function (MM) {
  const lessonsById = new Map();
  const questionsById = new Map();
  const questionsList = [];

  MM.defineLesson = (spec) => {
    const normalized = {
      ...spec,
      beats: spec.blocks.filter((b) => b.type === 'beat'),
    };
    lessonsById.set(spec.id, normalized);
    return normalized;
  };

  MM.defineQuestionTemplate = (tpl) => {
    const normalized = { tier: 'core', ...tpl };
    questionsById.set(normalized.id, normalized);
    questionsList.push(normalized);
    return normalized;
  };

  MM.registerCourse = (course) => {
    MM.course = course;
    return course;
  };

  MM.getLesson = (id) => lessonsById.get(id) ?? null;
  MM.getAllLessons = () => [...lessonsById.values()];
  MM.getQuestionTemplate = (id) => questionsById.get(id) ?? null;
  MM.getQuestionsByLesson = (lessonId) => questionsList.filter((q) => q.lesson === lessonId);
  MM.getQuestionsByUnit = (unitId) => questionsList.filter((q) => q.unit === unitId);
  MM.getQuestionsBySkill = (skillId) => questionsList.filter((q) => q.skill === skillId);
  MM.getAllQuestions = () => [...questionsList];
})(window.MM);
