const levelCatalog = {
  starter: {
    name: "入门级",
    english: "STARTER",
    description: "从生活词汇开始，先听懂、再开口。",
    lessons: [
      { id: 1, title: "Hello!", subtitle: "码头迎新会", reward: 2, mission: "starter-hello", art: "👋", words: [{ word: "hello", meaning: "你好", art: "👋" }, { word: "hi", meaning: "嗨", art: "😊" }, { word: "bye", meaning: "再见", art: "🙋" }] },
      { id: 2, title: "My Family", subtitle: "排好全家福", reward: 2, mission: "starter-family", art: "🏡", words: [{ word: "mom", meaning: "妈妈", art: "👩" }, { word: "dad", meaning: "爸爸", art: "👨" }, { word: "baby", meaning: "宝宝", art: "👶" }] },
      { id: 3, title: "Colors", subtitle: "全家福掉色啦", reward: 2, mission: "starter-colors", art: "🎨", words: [{ word: "red", meaning: "红色", art: "🔴" }, { word: "blue", meaning: "蓝色", art: "🔵" }, { word: "yellow", meaning: "黄色", art: "🟡" }] },
      { id: 4, title: "Animals", subtitle: "森林围巾店", reward: 3, mission: "starter-animals", art: "🐯", words: [{ word: "cat", meaning: "小猫", art: "🐱" }, { word: "dog", meaning: "小狗", art: "🐶" }, { word: "bird", meaning: "小鸟", art: "🐦" }] },
      { id: 5, title: "Numbers", subtitle: "海滩捡贝壳", reward: 3, mission: "starter-numbers", art: "🔢", words:
        ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"].map((word, i) => ({ word, meaning: "一二三四五六七八九十"[i], art: String(i + 1) })) },
      { id: 6, title: "My Body", subtitle: "咕嘎模仿秀", reward: 3, mission: "starter-body", art: "👐", words: [{ word: "eye", meaning: "眼睛", art: "👁️" }, { word: "hand", meaning: "手", art: "✋" }, { word: "foot", meaning: "脚", art: "🦶" }] },
      { id: 7, title: "Food Time", subtitle: "动物野餐会", reward: 3, mission: "starter-food", art: "🍪", words: [{ word: "cake", meaning: "蛋糕", art: "🍰" }, { word: "rice", meaning: "米饭", art: "🍚" }, { word: "water", meaning: "水", art: "💧" }] },
      { id: 8, title: "My Toys", subtitle: "玩具派对", reward: 4, mission: "starter-toys", art: "🧸", words: [{ word: "ball", meaning: "球", art: "⚽" }, { word: "car", meaning: "小汽车", art: "🚗" }, { word: "doll", meaning: "娃娃", art: "🪆" }] }
    ],
    questions: [
      { prompt: "听一听，找出 cat", chinese: "小猫在哪里？", answer: "cat", options: [{ label: "cat", art: "🐱" }, { label: "dog", art: "🐶" }, { label: "bird", art: "🐦" }] },
      { prompt: "听一听，找出 blue", chinese: "蓝色是哪一个？", answer: "blue", options: [{ label: "red", art: "🔴" }, { label: "blue", art: "🔵" }, { label: "yellow", art: "🟡" }] },
      { prompt: "听一听，找出 mom", chinese: "妈妈是哪一个？", answer: "mom", options: [{ label: "dad", art: "👨" }, { label: "mom", art: "👩" }, { label: "baby", art: "👶" }] },
      { prompt: "听一听，找出 three", chinese: "数字 3 是哪一个？", answer: "three", options: [{ label: "one", art: "1️⃣" }, { label: "three", art: "3️⃣" }, { label: "two", art: "2️⃣" }] },
      { prompt: "听一听，找出 eye", chinese: "眼睛是哪一个？", answer: "eye", options: [{ label: "hand", art: "✋" }, { label: "foot", art: "🦶" }, { label: "eye", art: "👀" }] },
      { prompt: "听一听，找出 ball", chinese: "球是哪一个？", answer: "ball", options: [{ label: "doll", art: "🪆" }, { label: "ball", art: "⚽" }, { label: "car", art: "🚗" }] }
    ]
  },
  beginner: {
    name: "初级",
    english: "BEGINNER",
    description: "开始用简单短句表达自己，学会更多日常词汇。",
    lessons: [
      { id: 1, title: "Daily Actions", subtitle: "跟着教练动", reward: 2, mission: "beginner-actions", art: "🏃", words: [{ word: "stand", meaning: "站起来", art: "🧍" }, { word: "sit", meaning: "坐下", art: "🧘" }, { word: "clap", meaning: "拍手", art: "👏" }] },
      { id: 2, title: "Food", subtitle: "早餐小厨师", reward: 2, mission: "beginner-food", art: "🍎", words: [{ word: "apple", meaning: "苹果", art: "🍎" }, { word: "milk", meaning: "牛奶", art: "🥛" }, { word: "bread", meaning: "面包", art: "🍞" }] },
      { id: 3, title: "My School", subtitle: "上学小帮手", reward: 2, mission: "beginner-school", art: "🎒", words: [{ word: "book", meaning: "书", art: "📖" }, { word: "pen", meaning: "笔", art: "🖊️" }, { word: "school", meaning: "学校", art: "🏫" }] },
      { id: 4, title: "Weather", subtitle: "小岛天气台", reward: 3, mission: "beginner-weather", art: "☀️", words: [{ word: "sunny", meaning: "晴朗的", art: "☀️" }, { word: "rainy", meaning: "下雨的", art: "🌧️" }, { word: "cloudy", meaning: "多云的", art: "☁️" }] },
      { id: 5, title: "My Day", subtitle: "修好小闹钟", reward: 3, mission: "beginner-day", art: "⏰", words: [{ word: "wake", meaning: "醒来", art: "🌅" }, { word: "eat", meaning: "吃", art: "🍽️" }, { word: "sleep", meaning: "睡觉", art: "😴" }] },
      { id: 6, title: "My Room", subtitle: "房间寻宝记", reward: 3, mission: "beginner-room", art: "🛏️", words: [{ word: "bed", meaning: "床", art: "🛏️" }, { word: "chair", meaning: "椅子", art: "🪑" }, { word: "desk", meaning: "书桌", art: "🖥️" }] },
      { id: 7, title: "Feelings", subtitle: "心情照相馆", reward: 3, mission: "beginner-feelings", art: "😄", words: [{ word: "happy", meaning: "开心的", art: "😄" }, { word: "sad", meaning: "难过的", art: "😢" }, { word: "tired", meaning: "累的", art: "🥱" }] },
      { id: 8, title: "Nature", subtitle: "小鸟去旅行", reward: 4, mission: "beginner-nature", art: "🌳", words: [{ word: "tree", meaning: "树", art: "🌳" }, { word: "flower", meaning: "花", art: "🌸" }, { word: "sky", meaning: "天空", art: "🌤️" }] }
    ],
    questions: [
      { prompt: "听一听，找出 stand", chinese: "站起来是哪一个？", answer: "stand", options: [{ label: "stand", art: "🙆" }, { label: "sit", art: "🧘" }, { label: "clap", art: "👏" }] },
      { prompt: "听一听，找出 apple", chinese: "苹果是哪一个？", answer: "apple", options: [{ label: "apple", art: "🍎" }, { label: "milk", art: "🥛" }, { label: "bread", art: "🍞" }] },
      { prompt: "听一听，找出 book", chinese: "书是哪一个？", answer: "book", options: [{ label: "book", art: "📖" }, { label: "pen", art: "🖊️" }, { label: "school", art: "🏫" }] },
      { prompt: "听一听，找出 sunny", chinese: "晴天是哪一个？", answer: "sunny", options: [{ label: "rainy", art: "🌧️" }, { label: "cloudy", art: "☁️" }, { label: "sunny", art: "☀️" }] },
      { prompt: "听一听，找出 happy", chinese: "开心是哪一个表情？", answer: "happy", options: [{ label: "sad", art: "😢" }, { label: "happy", art: "😄" }, { label: "tired", art: "🥱" }] },
      { prompt: "听一听，找出 tree", chinese: "树是哪一个？", answer: "tree", options: [{ label: "sky", art: "🌤️" }, { label: "flower", art: "🌸" }, { label: "tree", art: "🌳" }] }
    ]
  }
};

const mouthShapes = [
  { id: "open", symbol: "/æ/", label: "张嘴", word: "cat", meaning: "小猫", hint: "张大嘴，舌头放低。" },
  { id: "smile", symbol: "/iː/", label: "微笑", word: "see", meaning: "看见", hint: "笑一笑，把声音拉长。" },
  { id: "round", symbol: "/uː/", label: "圆嘴", word: "food", meaning: "食物", hint: "嘴巴噘起来，像吹泡泡。" },
  { id: "tongue", symbol: "/θ/", label: "伸舌", word: "three", meaning: "三", hint: "舌尖放在上下牙之间，轻轻吹气。" },
  { id: "lip", symbol: "/p/", label: "闭唇", word: "apple", meaning: "苹果", hint: "先闭嘴，再轻轻弹开嘴唇。" }
];

const mouthShapeByWord = {
  hello: "open", hi: "smile", bye: "lip", mom: "round", dad: "open", baby: "open",
  red: "open", blue: "round", yellow: "smile", cat: "open", dog: "open", bird: "smile",
  one: "open", two: "round", three: "tongue", eye: "smile", hand: "open", foot: "round",
  cake: "open", rice: "smile", water: "open", ball: "open", car: "open", doll: "round",
  stand: "open", sit: "smile", clap: "lip", apple: "open", milk: "smile", bread: "open",
  book: "round", pen: "lip", school: "round", sunny: "smile", rainy: "open", cloudy: "round",
  wake: "open", eat: "smile", sleep: "smile", bed: "open", chair: "open", desk: "smile",
  happy: "open", sad: "open", tired: "smile", tree: "tongue", flower: "round", sky: "smile"
};

function readLevelProgress(level) {
  const prefix = `guga-${level}`;
  const oldKey = level === "starter";
  return {
    practiceCompleted: Number(localStorage.getItem(`${prefix}-practice-completed`) ?? (oldKey ? localStorage.getItem("guga-practice-completed") : null) ?? 0),
    stars: Number(localStorage.getItem(`${prefix}-stars`) ?? (oldKey ? localStorage.getItem("guga-stars") : null) ?? 0),
    attempts: Number(localStorage.getItem(`${prefix}-attempts`) ?? (oldKey ? localStorage.getItem("guga-attempts") : null) ?? 0),
    correctCount: Number(localStorage.getItem(`${prefix}-correct`) ?? (oldKey ? localStorage.getItem("guga-correct") : null) ?? 0),
    completedLessons: readCompletedLessons(level)
  };
}

function readCompletedLessons(level) {
  const stored = localStorage.getItem(`guga-${level}-lessons`);
  if (!stored) return [];
  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLevelProgress() {
  const prefix = `guga-${state.level}`;
  localStorage.setItem(`${prefix}-practice-completed`, state.practiceCompleted);
  localStorage.setItem(`${prefix}-stars`, state.stars);
  localStorage.setItem(`${prefix}-attempts`, state.attempts);
  localStorage.setItem(`${prefix}-correct`, state.correctCount);
  localStorage.setItem(`${prefix}-lessons`, JSON.stringify(state.completedLessons));
}

const selectedLevel = localStorage.getItem("guga-level") || "starter";
const initialProgress = readLevelProgress(selectedLevel);
function readProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem("guga-profile") || "{}");
    return { name: saved.name || "小岛民", avatar: saved.avatar || "🐨" };
  } catch {
    return { name: "小岛民", avatar: "🐨" };
  }
}

const state = {
  level: selectedLevel,
  practiceIndex: 0,
  profile: readProfile(),
  completed: Number(localStorage.getItem("guga-completed") || 1),
  ...initialProgress,
  streak: Number(localStorage.getItem("guga-streak") || 3),
  hasAnswered: false
};


const $ = (selector) => document.querySelector(selector);

function getCurrentLevel() {
  return levelCatalog[state.level];
}

function getMouthShape(id) {
  return mouthShapes.find((shape) => shape.id === id) || mouthShapes[0];
}

function setMouthShape(id) {
  const shape = getMouthShape(id);
  $("#mouthSound").textContent = shape.symbol;
  $("#mouthLabel").textContent = shape.label;
  $("#mouthHint").textContent = shape.hint;
  $("#mouthWordLabel").textContent = shape.word;
  $("#mouthWordMeaning").textContent = shape.meaning;
  document.querySelectorAll(".mouth-tab").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.mouth === shape.id);
  });
}

function setMouthShapeForWord(word) {
  setMouthShape(mouthShapeByWord[String(word).toLowerCase()] || "open");
}

function initMouthLab() {
  $(".mouth-tabs").innerHTML = mouthShapes.map((shape) =>
    `<button class="mouth-tab" data-mouth="${shape.id}">${shape.label}</button>`
  ).join("");
  document.querySelectorAll(".mouth-tab").forEach((button) => {
    button.addEventListener("click", () => {
      setMouthShape(button.dataset.mouth);
      speak(getMouthShape(button.dataset.mouth).word);
    });
  });
  $("#mouthWordButton").addEventListener("click", () => speak($("#mouthWordLabel").textContent));
  setMouthShape("open");
}

function currentLesson() {
  const lessons = getCurrentLevel().lessons;
  return lessons.find(lesson => !state.completedLessons.includes(lesson.id)) || lessons[0];
}

function renderLessons() {
  const current = currentLesson();
  $("#lessonNumber").textContent = `第 ${current.id} 课`;
  $("#lessonTitle").textContent = current.title;
  $("#lessonTitle").classList.toggle("long-title", current.title.length > 10);
  $("#lessonSubtitle").textContent = current.subtitle;
  $("#continueLabel").textContent = state.completedLessons.includes(current.id) ? "再学一次" : state.completedLessons.length ? "继续学习" : "开始学习";
  document.querySelectorAll("[data-level]").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.level === state.level);
  });
  const lessons = getCurrentLevel().lessons;
  const done = lesson => state.completedLessons.includes(lesson.id);
  $("#lessonGrid").innerHTML = lessons.map((lesson) => `
    <button class="lesson-card" data-lesson="${lesson.id}">
      <span class="lesson-meta">第${lesson.id}课<b aria-label="${done(lesson) ? "已学完" : ""}">${done(lesson) ? "✓" : ""}</b></span>
      <span class="art">${lesson.art}</span><b lang="en">${lesson.title}</b>${lesson.subtitle}
    </button>
  `).join("");
  document.querySelectorAll(".lesson-card").forEach((card) => {
    card.addEventListener("click", () => {
      const lesson = lessons.find((item) => item.id === Number(card.dataset.lesson));
      openLessonModal(lesson);
    });
  });

  const words = lessons.filter(done).flatMap((lesson) => lesson.words);
  $("#reviewGrid").innerHTML = !words.length ? `<a class="empty-review" href="#courses">先去学一课，单词就会出现在这里 →</a>` : words.map((item) => `
    <button class="word-card" data-word="${item.word}"><img src="miniprogram/images/sound.svg" alt="播放" />
      <span class="art">${picture(item.word)}</span><b lang="en">${item.word}</b>${item.meaning}
    </button>
  `).join("");
  document.querySelectorAll(".word-card").forEach((button) => {
    button.addEventListener("click", () => speak(button.dataset.word));
  });
}

function renderDailyProgress() {
  const completed = Math.min(3, state.practiceCompleted);
  $("#dailyProgressText").textContent = `${completed} / 3`;
  $("#dailyProgressFill").style.width = `${completed / 3 * 100}%`;
  $("#starCount").textContent = state.stars;
  $("#myStats").innerHTML = `
    <div><b>${state.streak} 天</b>连续学习</div>
    <div><b>${state.completedLessons.length} 课</b>学完课程</div>
    <div><b>${state.stars} 颗</b>我的星星</div>`;
}

let nextQuestionTimer;
function selectLevel(level) {
  if (state.level === level) return;
  clearTimeout(nextQuestionTimer);
  state.level = level;
  state.practiceIndex = 0;
  Object.assign(state, readLevelProgress(level));
  localStorage.setItem("guga-level", level);
  renderLessons();
  renderPractice();
  renderDailyProgress();
}

function renderPractice() {
  const questions = getCurrentLevel().questions;
  const item = questions[state.practiceIndex];
  state.hasAnswered = false;
  $("#practiceCard").innerHTML = `
    <p id="practiceProgress">${state.practiceIndex + 1} / ${questions.length}</p>
    <h2>${item.chinese}</h2>
    <button class="primary" id="speakQuestion"><img src="miniprogram/images/sound.svg" alt="" />听单词</button>
    <div class="practice-options">
      ${item.options.map((option) => `<button class="option-button" data-answer="${option.label}"><span class="art">${option.art}</span><b lang="en">${option.label}</b></button>`).join("")}
    </div>`;
  $("#speakQuestion").addEventListener("click", () => {
    setMouthShapeForWord(item.answer);
    speak(item.answer);
  });
  document.querySelectorAll(".option-button").forEach((button) => {
    button.addEventListener("click", () => answerQuestion(button, item));
  });
}

function answerQuestion(button, item) {
  if (state.hasAnswered) return;
  state.attempts += 1;
  if (button.dataset.answer === item.answer) {
    state.hasAnswered = true;
    state.correctCount += 1;
    state.practiceCompleted = Math.min(3, state.practiceCompleted + 1);
    state.stars += 1;
    button.classList.add("correct");
    setMouthShapeForWord(item.answer);
    speak(item.answer);
    showToast("答对啦！得到 1 颗星！");
    renderDailyProgress();
    nextQuestionTimer = setTimeout(() => {
      state.practiceIndex = (state.practiceIndex + 1) % getCurrentLevel().questions.length;
      renderPractice();
    }, 1000);
  } else {
    button.classList.add("wrong");
    showToast("再听一次吧！");
    setTimeout(() => button.classList.remove("wrong"), 500);
  }
  saveLevelProgress();
}

const dialog = $("dialog");

function readReports(level) {
  const result = {};
  for (const lesson of levelCatalog[level].lessons) {
    const report = localStorage.getItem(`guga-${lesson.mission}`);
    if (report) result[lesson.mission] = report;
  }
  return result;
}

const pictureWords = Object.fromEntries(Object.values(levelCatalog).flatMap(level =>
  level.lessons.flatMap(lesson => lesson.words.map(item => [item.word, item]))));
Object.assign(pictureWords, {
  rabbit: { art: "🐰", meaning: "兔兔" }, dolphin: { art: "🐬", meaning: "多多" }, owl: { art: "🦉", meaning: "猫头鹰" },
  home: { art: "🏡", meaning: "家" }, beach: { art: "🏖️", meaning: "海滩" }, bag: { art: "🎒", meaning: "书包" }
});

function picture(key) {
  if (["desk", "mom", "dad"].includes(key)) return `<img src="images/${key}.svg" alt="" />`;
  return pictureWords[key].art;
}

function missionReport(script, score) {
  const challenge = { independent: "独立", replayed: "重听后", guided: "提示后" };
  const errors = Object.entries(score.errors).map(([key, n]) => `${key}（${n} 次）`);
  const review = errors.length ? `选错过的目标：${errors.join("、")}。` : "";
  return `${script.goal}：独立 ${score.independent} 次，重听后 ${score.replayed} 次，提示后 ${score.guided} 次。换题挑战：${challenge[score.challenge]}完成。${review}口语未评分。`;
}

function playMissionAudio([clip, ...rest]) {
  const guide = clip.startsWith("guide-") || missions[clip] || clip === "again";
  playAudio(missionAudioPath(clip), guide ? "" : clip, rest.length ? () => playMissionAudio(rest) : null);
}

function finishedPicture(id, view) {
  const [first, second] = view.picked;
  const a = picture(first);
  const b = second ? picture(second) : "";
  switch (id) {
    case "starter-animals":
      return `<span class="dressed">${a}<i class="scarf ink-${second}"></i></span>`;
    case "starter-numbers":
      return `<span class="shell-group">${(view.round === 4 ? "⭐" : "🐚").repeat(Number(a))}</span>`;
    case "starter-toys":
      return `<span class="toy-set">${a.repeat(Number(b))}</span>`;
    case "starter-food":
    case "beginner-food":
      return `<span class="tray">${a}${b}</span>`;
    case "beginner-room":
      return `<span class="on-top">${a}</span>${b}`;
    case "beginner-weather":
      return `<span class="forecast">${b}</span>${a}`;
    case "beginner-feelings":
    case "starter-hello":
      return `<span class="friends-pair">${a}${b}</span>`;
    default:
      return view.picked.map(key => `<span class="slot">${picture(key)}</span>`).join("<i>›</i>");
  }
}

function missionScene(view, lesson, script) {
  const guga = `<img class="guide" src="miniprogram/images/guga.svg" alt="咕嘎" />`;
  const listening = view.mode === "listen";
  const count = script.count && listening;
  const board = listening && script.board;
  let display = lesson.art;
  if (view.mode === "done") display = "🏆";
  else if (view.mode === "share" || (view.mode === "secret" && !view.focus)) display = "❔";
  else if (count) display = `${view.round === 4 ? "⭐" : "🐚"} × ${view.picked.length}`;
  else if (view.mode === "solved" || view.mode === "demo") display = finishedPicture(lesson.mission, view);
  else if (view.picked) {
    display = Array.from({ length: view.slots || view.picked.length }, (_, i) =>
      `<span class="slot ${i === view.picked.length ? "current" : ""}">${view.picked[i] ? picture(view.picked[i]) : "?"}</span>`).join("<i>›</i>");
  } else if (view.focus) {
    display = picture(view.focus);
    if (lesson.mission === "beginner-room" && script.models[view.focus]) display = `<span class="on-top">⚽</span>${display}`;
    if (script.count && ["say", "model"].includes(view.mode)) display = `<span class="shell-group">${"🐚".repeat(Number(display))}</span>`;
  }
  if (board) {
    const spot = key => `<button class="spot ${key} ${view.reveal && view.hint === key ? "suggested" : ""}" data-act="${key}" aria-label="${pictureWords[key].meaning}"></button>`;
    const actor = board === "body" ? `<div class="body-map">${guga}${view.options.map(spot).join("")}</div>` :
      `${view.options.map(spot).join("")}<span class="flying ${view.picked.at(-1) || ""}">🐦</span>`;
    return `<div class="mission-scene ${script.scene} ${board}">${actor}<div class="route">${display}</div></div>`;
  }
  return `<div class="mission-scene ${script.scene}">${guga}<div class="mission-picture ${count ? "basket" : ""}">${display}</div></div>`;
}

function missionChoices(view, script) {
  if (!view.options || (script.board && view.mode === "listen")) return "";
  const collect = script.count && view.mode === "listen";
  function choice(key) {
    const selected = collect ? view.picked.includes(key) : view.focus === key;
    const highlight = !collect && view.reveal && view.hint === key;
    let label = view.mode === "learn" ? key : "";
    if (view.mode === "share") label = pictureWords[key].meaning;
    if (key === "hello" && view.mode !== "learn") label = "问好";
    if (key === "bye" && view.mode !== "learn") label = "道别";
    const art = collect ? (view.round === 4 ? "⭐" : "🐚") : picture(key);
    return `<button data-act="${key}" aria-label="${collect ? art : pictureWords[key].meaning}" class="${selected ? "selected" : ""} ${highlight ? "suggested" : ""}">
      <span>${art}</span>${label ? `<b>${label}</b>` : ""}${view.learned?.includes(key) ? "<i>✓</i>" : ""}
    </button>`;
  }
  const extras = view.extras?.length ? `<div class="picture-options extras">${view.extras.map(choice).join("")}</div>` : "";
  return `<div class="picture-options ${script.count ? "numbers" : ""}">${view.options.map(choice).join("")}</div>${extras}`;
}

function openLessonModal(lesson) {
  const script = missions[lesson.mission];
  const step = lesson.mission === "starter-colors" ? createColorsLesson() : createMission(lesson.mission, script);
  function render(action) {
    const view = step(action);
    if (view.audio?.length) playMissionAudio(view.audio);
    if (view.sound) {
      const followUp = view.fullSentence ? () => playAudio(`audio/colors/${view.fullSentence}.mp3`, view.tip) : null;
      playAudio(`audio/colors/${view.sound}.mp3`, "", followUp);
    }
    if (action === "replay") return;
    let line = view.line || "";
    if (view.result) {
      const report = script ? missionReport(script, view.result) : colorReport(view.result);
      localStorage.setItem(`guga-${lesson.mission}`, report);
      line = completeLesson(lesson) ? `获得 ${lesson.reward} 颗星！` : "复习完成！";
    }
    if (script && view.hint) {
      line = view.hint;
      if (view.reveal) view.tip = script.count ? `选出 ${pictureWords[view.hint].art} 个` : `试试：${pictureWords[view.hint].meaning}`;
    } else if (script && view.focus && view.mode === "learn" && !view.line) {
      line = view.focus;
      view.tip = pictureWords[view.focus].meaning;
    }
    $("#modalTitle").innerHTML = `<small>${lesson.title} · ${view.stage}</small>${view.title}`;
    $("#modalContent").innerHTML = `
      <div class="lesson-game" aria-live="polite">
        ${script ? missionScene(view, lesson, script) : `<div class="postcard">
          ${view.people.map(p => `
            <button class="koala ${p.active ? "chosen" : ""}" data-act="${p.id}" ${view.choose ? "" : "disabled"}>
              <img src="images/${p.id}.svg" alt="" />
              <span class="sunhat ink-${p.hat}"></span><span lang="en">${p.name}</span>
            </button>`).join("")}
          <img src="miniprogram/images/guga.svg" class="little-guga" alt="" />
        </div>`}
        <div class="color-dialogue">
          ${line ? `<div ${view.result ? "" : 'lang="en"'}>${line}</div>` : ""}
          <p>${view.tip}</p>
        </div>
        ${script ? missionChoices(view, script) : view.paints.length ? `<div class="paints">${view.paints.map(p => `
          <button data-act="${p.id}" aria-label="${p.label || p.id}" class="${p.tried ? "tried" : p.hint ? "hinted" : ""}">
            <span class="swatch ink-${p.id}"></span>${p.label}
          </button>`).join("")}</div>` : ""}
        <div class="color-actions">
          ${view.replay ? `<button class="replay" data-act="replay"><img src="miniprogram/images/sound.svg" alt="" />${view.replay}</button>` : ""}
          ${view.next ? `<button class="primary" data-act="${view.finish ? "close" : view.submit ? "submit" : "next"}">${view.next}</button>` : ""}
          ${view.more ? `<button class="text-button" data-act="${view.extra}">${view.more}</button>` : ""}
        </div>
      </div>`;
    dialog.scrollTop = 0;
    dialog.querySelectorAll("[data-act]").forEach(button => {
      button.addEventListener("click", () => {
        if (button.dataset.act === "close") dialog.close();
        else render(button.dataset.act);
      });
    });
  }
  render();
  dialog.showModal();
}

function completeLesson(lesson) {
  const isNew = !state.completedLessons.includes(lesson.id);
  if (isNew) {
    state.completedLessons.push(lesson.id);
    state.stars += lesson.reward;
    saveLevelProgress();
  }
  renderLessons();
  renderDailyProgress();
  return isNew;
}

const activeAudio = new Audio();
function stopAudio() {
  activeAudio.onended = null;
  activeAudio.pause();
  window.speechSynthesis?.cancel();
}

function playAudio(path, fallbackText, onended = null) {
  stopAudio();
  activeAudio.src = path;
  activeAudio.volume = .92;
  activeAudio.onended = onended;
  activeAudio.play().catch(error => {
    if (error.name === "AbortError" || activeAudio.getAttribute("src") !== path) return;
    if (fallbackText) speakWithBrowser(fallbackText);
    else showToast("声音没放出来，点一下再听吧");
  });
}

function speakWithBrowser(text) {
  if (!("speechSynthesis" in window)) {
    showToast("当前浏览器暂时不支持语音播放");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = .78;
  utterance.pitch = 1.05;
  window.speechSynthesis.speak(utterance);
}

function speak(word) {
  if (word === "food" || word === "see") {
    stopAudio();
    speakWithBrowser(word);
  } else {
    playAudio(missionAudioPath(word), word);
  }
}

let toastTimer;
function showToast(message) {
  const toast = dialog.open ? $("#modalToast") : $("#toast");
  $(".toast.show")?.classList.remove("show");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1600);
}

function updateProfileUI() {
  $("#profileName").textContent = state.profile.name;
  $("#myName").textContent = state.profile.name;
  $("#profileAvatar").textContent = state.profile.avatar;
}

function exportLearningData() {
  const data = {
    app: "咕嘎英语岛",
    profile: state.profile,
    colorReport: localStorage.getItem("guga-starter-colors"),
    levels: {
      starter: { ...readLevelProgress("starter"), lessonReports: readReports("starter") },
      beginner: { ...readLevelProgress("beginner"), lessonReports: readReports("beginner") }
    },
    exportedAt: new Date().toISOString()
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "guga-learning-profile.json";
  link.click();
  URL.revokeObjectURL(url);
  showToast("学习档案已导出，可以保存起来啦！");
}

function openProfileModal() {
  $("#modalTitle").textContent = "我的档案";
  $("#modalContent").innerHTML = `
    <label for="profileNameInput">我的名字</label>
    <input id="profileNameInput" maxlength="8" />
    <div class="avatar-picker" aria-label="选择头像">
      ${["🐨", "🐰", "🐬", "🦉"].map((avatar) => `<button aria-pressed="${avatar === state.profile.avatar}" data-avatar="${avatar}">${avatar}</button>`).join("")}
    </div>
    <button class="primary" id="saveProfileButton">保存</button>`;
  $("#profileNameInput").value = state.profile.name;
  let selectedAvatar = state.profile.avatar;
  document.querySelectorAll("[data-avatar]").forEach((button) => button.addEventListener("click", () => {
    selectedAvatar = button.dataset.avatar;
    document.querySelectorAll("[data-avatar]").forEach((item) => item.setAttribute("aria-pressed", item === button));
  }));
  $("#saveProfileButton").addEventListener("click", () => {
    const name = $("#profileNameInput").value.trim().slice(0, 8) || "小岛民";
    state.profile = { name, avatar: selectedAvatar };
    localStorage.setItem("guga-profile", JSON.stringify(state.profile));
    updateProfileUI();
    dialog.close();
    showToast("档案保存好了！");
  });
  dialog.showModal();
}

function openParentReport() {
  const accuracy = state.attempts ? `${Math.round(state.correctCount / state.attempts * 100)}%` : "—";
  $("#modalTitle").textContent = `${getCurrentLevel().name}学习报告`;
  $("#modalContent").innerHTML = `
    <div class="report-grid">
      <div><b>${state.streak} 天</b>连续学习</div>
      <div><b>${state.stars} 颗</b>我的星星</div>
      <div><b>${accuracy}</b>练习正确率</div>
    </div>
    <div id="reportNote"></div>
    <button class="text-button" id="exportProfileButton">导出学习档案</button>`;
  const reports = readReports(state.level);
  const entries = getCurrentLevel().lessons.filter(lesson => reports[lesson.mission]);
  $("#reportNote").textContent = entries.length ? "每课最近一次听力任务 · 口语未评分" : "完成听力任务后，这里会显示每一课的表现。";
  for (const lesson of entries) {
    const row = document.createElement("details");
    const title = document.createElement("summary");
    title.textContent = `${lesson.title} · ${lesson.subtitle}`;
    row.append(title, reports[lesson.mission]);
    row.open = entries.length === 1;
    $("#reportNote").append(row);
  }
  $("#exportProfileButton").addEventListener("click", exportLearningData);
  dialog.showModal();
}

function navigate() {
  const route = location.hash.slice(1);
  const page = ["say", "review"].includes(route) ? "practice" : ["courses", "practice", "me"].includes(route) ? route : "home";
  dialog.close();
  stopAudio();
  $(".toast.show")?.classList.remove("show");
  document.querySelectorAll("main > section").forEach((section) => section.hidden = section.dataset.page !== page);
  document.querySelectorAll("nav a").forEach((link) => link.setAttribute("aria-current", link.hash === `#${page}` ? "page" : "false"));
  document.querySelectorAll(".switch a").forEach((link) => link.setAttribute("aria-current", link.hash === location.hash ? "page" : "false"));
  $("#practiceCard").hidden = route !== "practice";
  $("#mouthLab").hidden = route !== "say";
  $("#reviewGrid").hidden = route !== "review";
  window.scrollTo(0, 0);
}

initMouthLab();
renderLessons();
renderPractice();
renderDailyProgress();
updateProfileUI();
$("#streakCount").textContent = state.streak;
navigate();

window.addEventListener("hashchange", navigate);
$("#continueButton").addEventListener("click", () => openLessonModal(currentLesson()));
$("#parentLink").addEventListener("click", openParentReport);
$("#avatarButton").addEventListener("click", openProfileModal);
$("#streakButton").addEventListener("click", () => showToast(`你已连续学习 ${state.streak} 天！`));
$("#modalClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", stopAudio);
dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
document.querySelectorAll("[data-message]").forEach((button) => button.addEventListener("click", () => showToast(button.dataset.message)));
document.querySelectorAll("[data-level]").forEach((button) => button.addEventListener("click", () => selectLevel(button.dataset.level)));
