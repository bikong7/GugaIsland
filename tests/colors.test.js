const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createColorsLesson, colorReport } = require("../colors.js");

function start() {
  const step = createColorsLesson();
  step();
  for (const action of ["red", "blue", "yellow", "next"]) step(action);
  return step;
}

test("turning pages cannot complete the warm-up or a listening task", () => {
  const step = createColorsLesson();
  step();
  step("blue");
  step("blue");
  step("yellow");
  assert.equal(step("next").mode, "paint");
  step("red");
  assert.equal(step("next").sound, "demo");
  const cue = step("next");
  assert.ok(cue.people.every(p => !p.active && p.hat === "white"));
  assert.equal(step("next").mode, "listen");
  const [person, color] = cue.sound.split("-");
  assert.equal(step(color).mode, "listen");
  step(person);
  assert.equal(step("next").mode, "listen");
});

test("a hint is not an error; replay cannot turn a guided answer into an independent one", () => {
  const step = start();
  const cues = [];
  let view = step("next");
  for (let round = 1; round <= 4; round++) {
    const [person, color] = view.sound.split("-");
    cues.push(view.sound);
    if (round === 1) step(person === "mom" ? "dad" : "mom");
    if (round <= 2) assert.equal(step("replay").sound, view.sound);
    step(person);
    if (round === 3) assert.equal(step("hint").paints.find(p => p.hint).id, color);
    const question = step(color);
    const subject = question.people.find(p => p.active);
    assert.equal(question.sound, `ask-${subject.id}`);
    if (round > 1) {
      assert.notEqual(subject.id, person);
      assert.notEqual(subject.hat, color);
    }
    assert.equal(step("next").fullSentence, `${subject.id}-${subject.hat}`);
    view = step("next");
  }
  assert.equal(new Set(cues).size, 4);
  assert.equal(cues[3].split("-")[0], cues[0].split("-")[0]);
  assert.deepEqual(view.result, { independent: 1, replayed: 1, guided: 2, personErrors: 1, colorErrors: 0, challenge: "independent" });
  assert.match(colorReport(view.result), /口语未评分/);
});

test("retry a missed color with the other parent; the optional game hides the answer without re-awarding completion", () => {
  const step = start();
  let view = step("next");
  const [first, missed] = view.sound.split("-");
  for (let round = 1; round <= 4; round++) {
    const [person, color] = view.sound.split("-");
    if (round === 4) {
      assert.notEqual(person, first);
      assert.equal(color, missed);
      assert.equal(view.people[0].id, "dad");
    }
    step(person);
    if (round === 1) step(color === "red" ? "blue" : "red");
    step(color);
    step("next");
    view = step("next");
  }
  assert.equal(view.result.colorErrors, 1);
  assert.ok(view.finish);
  step("family");
  step("red");
  assert.ok(step("next").people.every(p => p.hat === "white"));
  assert.equal(step("blue").mode, "share");
  const match = step("red");
  assert.equal(match.mode, "match");
  assert.equal(match.result, undefined);
});
