function shuffled(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function voiceId(text) {
  return text.toLowerCase().replace(/'/g, "").replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
}

function missionAudioPath(clip) {
  if (clip === "again") return "audio/colors/again.mp3";
  const newWords = [
    "four", "five", "six", "seven", "eight", "nine", "ten", "rabbit", "dolphin", "owl", "bag", "home", "beach",
    "circle", "square", "triangle", "hat", "shirt", "socks", "pear", "banana", "orange", "bus", "train", "boat",
    "park", "zoo", "shop", "monkey", "bear", "elephant", "in", "on", "under", "balloon", "candle", "gift",
    "cow", "pig", "duck", "carrot", "corn", "tomato", "cup", "bowl", "spoon", "fish", "crab", "whale",
    "soup", "salad", "pizza", "run", "jump", "swim", "paint", "sing", "dance", "left", "right", "up",
    "green", "pink", "purple", "ant", "bee", "snail", "tent", "map", "lamp", "moon", "star", "rocket",
    "morning", "afternoon", "night", "pack", "cook", "hike", "beside", "behind", "between",
    "pencil", "ruler", "eraser", "cut", "fold", "glue", "ear", "nose", "mouth", "kite", "crown", "robot",
    "classroom", "gym", "library", "small", "medium", "large", "first", "second", "third", "badge", "card", "sticker"
  ];
  if (/^[a-z]+$/.test(clip) && !newWords.includes(clip)) return `audio/${clip}.wav`;
  return `audio/missions/${voiceId(clip)}.mp3`;
}

function createMission(id, script) {
  const words = Object.keys(script.models);
  const pools = script.steps.map(([, keys]) => keys.split(" "));
  const extras = [...new Set(pools.flat())].filter(key => !words.includes(key));
  const learned = new Set();
  const score = { independent: 0, replayed: 0, guided: 0, errors: {}, challenge: "" };
  const tasks = script.count ? [] : shuffled(script.cues.slice(1, 4));
  const practice = shuffled(words);
  let mode = "learn";
  let round = 0;
  let cue, targets, options, focus, missed, outcome;
  let picked = [];
  let hints = 0;
  let audio = [id];
  let replay = audio;

  function countTask() {
    const band = [words.slice(0, 3), words.slice(3, 6), words.slice(6)][round - 1];
    const word = round === 4 ? missed || shuffled(words)[0] : shuffled(band)[0];
    const text = round === 4 ? `Find ${word} ${word === "one" ? "star" : "stars"}.` : `Pick ${script.models[word][0].toLowerCase()}`;
    return [text, word];
  }

  function listen() {
    mode = "listen";
    round++;
    if (!script.count && round === 4) {
      const challenges = shuffled(script.cues.slice(4));
      tasks.push(challenges.find(([, keys]) => keys.split(" ").includes(missed)) || challenges[0]);
    }
    const task = script.count ? countTask() : tasks[round - 1];
    cue = task[0];
    targets = task[1].split(" ");
    picked = [];
    options = shuffled(pools[0]);
    outcome = "independent";
    hints = 0;
    audio = [cue];
    if (round === 1) audio.unshift(script.count ? "guide-count" : "guide-listen");
    replay = [cue];
  }

  function assist(wrong) {
    const key = targets[script.count ? 0 : picked.length];
    if (!missed) missed = key;
    outcome = "guided";
    hints = wrong ? hints + 1 : 2;
    if (wrong) score.errors[key] = (score.errors[key] || 0) + 1;
    audio = wrong && script.count ? ["guide-retry", cue] : [key];
  }

  function solve() {
    score[outcome]++;
    if (round === 4) score.challenge = outcome;
    mode = "solved";
    replay = audio = [cue];
  }

  function ask() {
    mode = "say";
    // Ask about a different picture before giving the model answer.
    const choices = practice.filter(key => !targets.includes(key));
    focus = choices[0] || practice[0];
    practice.splice(practice.indexOf(focus), 1);
    if (!practice.length) practice.push(...shuffled(words));
    replay = [typeof script.question === "string" ? script.question : script.question[focus]];
    audio = round === 1 ? ["guide-say", ...replay] : replay;
  }

  function advance(action) {
    audio = [];
    if (action === "replay") {
      if (mode === "listen" && outcome === "independent") outcome = "replayed";
      audio = replay;
    } else if (mode === "learn") {
      if (words.includes(action) || extras.includes(action)) {
        focus = action;
        if (words.includes(action)) learned.add(action);
        replay = audio = script.models[action] ? [action, script.models[action][0]] : [action];
      } else if (action === "next" && learned.size === words.length) {
        mode = "demo";
        const example = script.count ? ["Pick two shells.", "two"] : script.cues[0];
        picked = example[1].split(" ");
        replay = audio = [example[0]];
      }
    } else if (mode === "demo" && action === "next") {
      listen();
    } else if (mode === "listen") {
      if (action === "hint") return assist(false);
      if (script.count) {
        if (action === "submit" && picked.length) {
          if (words[picked.length - 1] !== targets[0]) return assist(true);
          solve();
        } else if (words.includes(action)) {
          picked = picked.includes(action) ? picked.filter(key => key !== action) : [...picked, action];
        }
      } else if (options.includes(action)) {
        if (action !== targets[picked.length]) return assist(true);
        picked.push(action);
        hints = 0;
        if (picked.length === targets.length) solve();
        else if (script.steps[picked.length][1] !== script.steps[picked.length - 1][1]) options = shuffled(pools[picked.length]);
      }
    } else if (mode === "solved" && action === "next") {
      ask();
    } else if (mode === "say" && action === "next") {
      mode = "model";
      replay = audio = [script.models[focus][0]];
    } else if (mode === "model" && action === "next") {
      if (round < 4) return listen();
      mode = "done";
      audio = ["guide-done"];
    } else if ((mode === "done" || mode === "match") && action === "family") {
      mode = "secret";
      focus = "";
      options = id === "starter-hello" ? ["hello", "bye"] : words;
      audio = ["guide-secret"];
    } else if (mode === "secret") {
      if (options.includes(action)) focus = action;
      if (action === "next" && focus) {
        mode = "share";
        options = shuffled(options);
        audio = ["guide-share"];
      }
    } else if (mode === "share" && options.includes(action)) {
      if (action === focus) {
        mode = "match";
        replay = audio = [script.models[focus][0]];
      } else audio = ["again"];
    }
  }

  return function step(action) {
    if (action) advance(action);
    const view = { mode, round, audio, replay: "再听一次", finish: mode === "done" || mode === "match" };
    switch (mode) {
      case "learn":
        return { ...view, stage: `点读 · ${learned.size} / ${words.length}`, title: script.title,
          line: script.models[focus]?.[0], tip: script.models[focus]?.[1] || (focus ? "" : extras.length ? "点亮上排三张图，听听咕嘎怎么说" : "点亮每一张图，听听咕嘎怎么说"),
          focus, options: words, extras, learned: [...learned], next: learned.size === words.length ? "看示范" : "" };
      case "demo":
        return { ...view, stage: "看示范", title: script.title, line: replay[0], picked,
          tip: script.count ? "数好贝壳，点「交给它」" : "听完整句，再按顺序点图", next: "开始挑战" };
      case "listen": {
        const index = script.count ? 0 : picked.length;
        const key = targets[index];
        return { ...view, stage: `${round === 4 ? "换一换" : "听一听"} · ${round} / 4`, title: script.steps[index][0],
          tip: hints ? "再听听这个词" : script.count ? "点一下选中，再点一下放回" : "听咕嘎说，选一选",
          hint: hints ? key : "", reveal: hints >= 2, options, picked, slots: targets.length,
          more: "给我提示", extra: "hint", next: script.count && picked.length ? "交给它" : "", submit: script.count };
      }
      case "solved":
        return { ...view, stage: `听一听 · ${round} / 4`, title: "做对啦！", picked: targets, line: cue,
          tip: script.success, next: "换我说" };
      case "say":
        return { ...view, stage: `说一说 · ${round} / 4`, title: "轮到你说啦！", focus, line: replay[0], tip: script.say, next: "听示范" };
      case "model":
        return { ...view, stage: `说一说 · ${round} / 4`, title: "跟咕嘎读一读", focus, line: replay[0], tip: script.models[focus][1], next: round === 4 ? "完成任务" : "下一关" };
      case "done":
        return { ...view, stage: "挑战完成", title: "任务完成啦！", result: score, replay: "",
          tip: `独立 ${score.independent} 次 · 重听后 ${score.replayed} 次 · 提示后 ${score.guided} 次`, next: "完成", extra: "family", more: "和家人玩一局（选玩）" };
      case "secret":
        return { ...view, stage: "亲子加餐 · 孩子看", title: "选一张秘密图", options, focus, replay: "", tip: script.family, next: focus ? "藏好，交给家人" : "" };
      case "share":
        return { ...view, stage: "亲子加餐 · 家人猜", title: "孩子选了哪张图？", options, replay: "", tip: audio[0] === "again" ? "再听孩子说一遍" : "请孩子用英语告诉你，再点图" };
      case "match":
        return { ...view, stage: "亲子加餐", title: "你们配合得真好！", focus, line: replay[0], tip: "一起读一遍吧", next: "完成", more: "再玩一次", extra: "family" };
    }
  };
}

if (typeof module !== "undefined") module.exports = { createMission, missionAudioPath };
