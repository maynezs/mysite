// Ядро банка заданий: компактные конструкторы + нормализация.
window.APP_DATA = window.APP_DATA || {};

function C(q, o, a, s) { return { type: 'choice', question: q, options: o, answer: o[a], solution: s || '' }; }
function I(q, a, s) { return { type: 'input', question: q, answer: String(a), solution: s || '' }; }
function T(q, a, s) { return { type: 'truefalse', question: q, answer: !!a, solution: s || '' }; }
function O(q, c, s) { return { type: 'order', question: q, items: [...c], correct: c, solution: s || '' }; }
function M(q, p, s) { return { type: 'match', question: q, pairs: p.map(x => ({ left: x[0], right: x[1] })), solution: s || '' }; }
function K(q, cats, items, s) { return { type: 'categorize', question: q, categories: cats, items: items.map(x => ({ text: x[0], cat: cats[x[1]] })), solution: s || '' }; }
function TOPIC(id, title, theory, easy, medium, hard) { return { id, title, theory, tasks: { easy, medium, hard } }; }
function SECTION(title, topics) { return { title, topics }; }

// Проставляет level и уникальные id всем заданиям банка.
function normalizeData() {
  Object.values(APP_DATA).forEach(cls => {
    cls.sections.forEach(sec => sec.topics.forEach(topic => {
      ['easy', 'medium', 'hard'].forEach(level => {
        (topic.tasks[level] || []).forEach((t, i) => {
          t.level = level;
          if (!t.id || String(t.id).length < 6) t.id = `${topic.id}_${level}_${i}`;
          t.topicId = topic.id;
        });
      });
    }));
  });
}