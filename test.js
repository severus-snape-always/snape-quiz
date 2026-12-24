"use strict";
// quiz.js touches the DOM at load, so stub the minimum before requiring it.
const els = {};
function stubEl() {
  return {
    hidden: false, textContent: "", innerHTML: "", style: {},
    children: [], classList: { add() {} },
    addEventListener() {}, appendChild() {}
  };
}
global.document = { getElementById: (id) => (els[id] ||= stubEl()) };

const { QUESTIONS, VERDICTS } = require("./quiz.js");
const assert = require("node:assert");

assert.strictEqual(QUESTIONS.length, 10, "expected 10 questions");
for (const [i, item] of QUESTIONS.entries()) {
  assert.ok(item.q && item.q.length > 10, `q${i + 1} text`);
  assert.strictEqual(item.options.length, 4, `q${i + 1} options`);
  assert.strictEqual(new Set(item.options).size, 4, `q${i + 1} unique options`);
  assert.ok(item.answer >= 0 && item.answer < 4, `q${i + 1} answer index`);
  assert.ok(item.why && item.why.length > 10, `q${i + 1} explanation`);
}
assert.ok(VERDICTS.some(([min]) => min === 0), "verdicts cover score 0");
assert.ok(VERDICTS.some(([min]) => min === 10), "verdicts cover score 10");
console.log(`OK: ${QUESTIONS.length} questions, all checks passed.`);
