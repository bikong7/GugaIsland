const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { missions } = require("../missions");
const { createMission, missionAudioPath } = require("../mission");

const words = Object.keys(missions["starter-numbers"].models);
function play(id, script, withHelp) {
  const step = createMission(id, script);
  assert.equal(step().mode, "learn");
  assert.equal(step("next").mode, "learn");
  for (const key of Object.keys(script.models)) step(key);
  const demo = step("next");
  assert.equal(demo.mode, "demo");
  let view = step("next");
  const seen = new Set();
  for (let round = 1; round <= 4; round++) {
    assert.equal(view.mode, "listen");
    assert.equal(view.round, round);
    assert.ok(!view.hint && !view.line && !view.reveal);
    const cue = view.audio.at(-1);
    assert.ok(!seen.has(cue));
    seen.add(cue);
    assert.equal(step("next").mode, "listen");
    if (withHelp && round <= 2) assert.deepEqual(step("replay").audio, [cue]);
    if (withHelp && round === 4) assert.ok(step("hint").reveal);
    if (script.count) {
      const count = words.indexOf(cue.split(" ")[1]) + 1;
      assert.ok(count > 0);
      assert.equal(step("submit").mode, "listen");
      if (withHelp && round === 1) {
        const wrong = count === 1 ? 2 : 1;
        words.slice(0, wrong).forEach(step);
        assert.equal(step("submit").mode, "listen");
        words.slice(0, wrong).forEach(step);
      }
      words.slice(0, count).forEach(step);
      view = step("submit");
    } else {
      const keys = script.cues.find(([text]) => text === cue)[1].split(" ");
      if (withHelp && round === 1) {
        const wrong = view.options.find(key => key !== keys[0]);
        assert.equal(step(wrong).hint, keys[0]);
        assert.ok(step(wrong).reveal);
      }
      for (const key of keys) {
        assert.ok(view.options.includes(key), `${cue}: ${key}`);
        view = step(key);
      }
    }
    assert.equal(view.mode, "solved");
    assert.equal(view.line, cue);
    assert.equal(view.audio[0], cue);
    view = step("next");
    assert.equal(view.mode, "say");
    const answer = script.models[view.focus][0];
    const model = step("next");
    assert.equal(model.line, answer);
    assert.equal(model.audio[0], answer);
    view = step("next");
  }
  assert.equal(view.mode, "done");
  const { independent, replayed, guided, challenge } = view.result;
  assert.deepEqual([independent, replayed, guided, challenge], withHelp ? [1, 1, 2, "guided"] : [4, 0, 0, "independent"]);
  const [first, second] = step("family").options;
  assert.equal(step("next").mode, "secret");
  step(first);
  const handover = step("next");
  assert.equal(handover.mode, "share");
  assert.equal(handover.focus, undefined);
  assert.equal(step(second).mode, "share");
  const match = step(first);
  assert.equal(match.mode, "match");
  assert.equal(match.result, undefined);
}

for (const [id, script] of Object.entries(missions)) {
  test(`${id}: independent, guided and family play`, () => {
    play(id, script, false);
    play(id, script, true);
  });
}

test("every example, possible cue, keyword, question, model and guide has a local voice", () => {
  const clips = ["guide-listen", "guide-count", "guide-say", "guide-done", "guide-secret", "guide-share", "guide-retry", "again"];
  for (const [id, script] of Object.entries(missions)) {
    clips.push(id, ...Object.keys(script.models), ...Object.values(script.models).map(([text]) => text));
    clips.push(...script.steps.flatMap(([, keys]) => keys.split(" ")));
    clips.push(...(typeof script.question === "string" ? [script.question] : Object.values(script.question)));
    if (!script.count) {
      clips.push(...script.cues.map(([text]) => text));
      for (const [, solution] of script.cues) {
        solution.split(" ").forEach((key, i) => assert.ok(script.steps[i][1].split(" ").includes(key), `${id}: ${key}`));
      }
    }
  }
  for (const word of words) {
    clips.push(`Pick ${word} ${word === "one" ? "shell" : "shells"}.`, `Find ${word} ${word === "one" ? "star" : "stars"}.`);
  }
  for (const clip of new Set(clips)) assert.ok(fs.existsSync(missionAudioPath(clip)), clip);
});
