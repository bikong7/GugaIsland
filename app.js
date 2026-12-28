const levelCatalog = {
  starter: {
    name: "入门级",
    english: "STARTER",
    description: "从生活词汇开始，先听懂、再开口。",
    lessons: [
      { id: 1, title: "Hello!", subtitle: "打个招呼吧", badge: "故事", fun: "和咕嘎一起认识新朋友", reward: 2, storyId: "story-starter-hello", art: "👋", done: true, locked: false, words: [{ word: "hello", meaning: "你好", art: "👋" }, { word: "hi", meaning: "嗨", art: "😊" }, { word: "bye", meaning: "再见", art: "🙋" }] },
      { id: 2, title: "My Family", subtitle: "我的家人", badge: "找一找", fun: "去咕嘎的家里找家人", reward: 2, storyId: "story-starter-family", art: "🏡", done: false, locked: false, words: [{ word: "mom", meaning: "妈妈", art: "👩" }, { word: "dad", meaning: "爸爸", art: "👨" }, { word: "baby", meaning: "宝宝", art: "👶" }] },
      { id: 3, title: "Colors", subtitle: "缤纷颜色", badge: "涂一涂", fun: "给小岛画上漂亮的颜色", reward: 2, storyId: "story-starter-colors", art: "🎨", done: false, locked: false, words: [{ word: "red", meaning: "红色", art: "🔴" }, { word: "blue", meaning: "蓝色", art: "🔵" }, { word: "yellow", meaning: "黄色", art: "🟡" }] },
      { id: 4, title: "Animals", subtitle: "动物朋友", badge: "猜一猜", fun: "听声音猜猜谁藏在树后面", reward: 3, storyId: "story-starter-animals", art: "🐯", done: false, locked: false, words: [{ word: "cat", meaning: "小猫", art: "🐱" }, { word: "dog", meaning: "小狗", art: "🐶" }, { word: "bird", meaning: "小鸟", art: "🐦" }] },
      { id: 5, title: "Numbers", subtitle: "数一数 1-10", badge: "数一数", fun: "帮助小螃蟹数出贝壳", reward: 3, storyId: "story-starter-numbers", art: "🔢", done: false, locked: true, words: [{ word: "one", meaning: "一", art: "1️⃣" }, { word: "two", meaning: "二", art: "2️⃣" }, { word: "three", meaning: "三", art: "3️⃣" }] },
      { id: 6, title: "My Body", subtitle: "我的身体", badge: "动一动", fun: "跟着口令拍拍手、跺跺脚", reward: 3, storyId: "story-starter-body", art: "👐", done: false, locked: true, words: [{ word: "eye", meaning: "眼睛", art: "👀" }, { word: "hand", meaning: "手", art: "✋" }, { word: "foot", meaning: "脚", art: "🦶" }] },
      { id: 7, title: "Food Time", subtitle: "好吃的食物", badge: "尝一尝", fun: "给小动物准备一份点心", reward: 3, storyId: "story-starter-food", art: "🍪", done: false, locked: true, words: [{ word: "cake", meaning: "蛋糕", art: "🍰" }, { word: "rice", meaning: "米饭", art: "🍚" }, { word: "water", meaning: "水", art: "💧" }] },
      { id: 8, title: "My Toys", subtitle: "我的玩具", badge: "寻宝", fun: "在玩具箱里找到宝藏", reward: 4, storyId: "story-starter-toys", art: "🧸", done: false, locked: true, words: [{ word: "ball", meaning: "球", art: "⚽" }, { word: "car", meaning: "小汽车", art: "🚗" }, { word: "doll", meaning: "娃娃", art: "🪆" }] }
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
      { id: 1, title: "Daily Actions", subtitle: "日常动作", badge: "律动", fun: "跟着节奏做动作、说英语", reward: 2, storyId: "story-beginner-actions", art: "🏃", done: true, locked: false, words: [{ word: "stand", meaning: "站起来", art: "🙆" }, { word: "sit", meaning: "坐下", art: "🧘" }, { word: "clap", meaning: "拍手", art: "👏" }] },
      { id: 2, title: "Food", subtitle: "美味食物", badge: "小厨师", fun: "为小伙伴做一份彩虹早餐", reward: 2, storyId: "story-beginner-food", art: "🍎", done: false, locked: false, words: [{ word: "apple", meaning: "苹果", art: "🍎" }, { word: "milk", meaning: "牛奶", art: "🥛" }, { word: "bread", meaning: "面包", art: "🍞" }] },
      { id: 3, title: "My School", subtitle: "我的学校", badge: "探险", fun: "背上书包，出发去学校", reward: 2, storyId: "story-beginner-school", art: "🎒", done: false, locked: false, words: [{ word: "book", meaning: "书", art: "📖" }, { word: "pen", meaning: "笔", art: "🖊️" }, { word: "school", meaning: "学校", art: "🏫" }] },
      { id: 4, title: "Weather", subtitle: "今天的天气", badge: "小小播报员", fun: "做一次英文天气播报", reward: 3, storyId: "story-beginner-weather", art: "☀️", done: false, locked: false, words: [{ word: "sunny", meaning: "晴朗的", art: "☀️" }, { word: "rainy", meaning: "下雨的", art: "🌧️" }, { word: "cloudy", meaning: "多云的", art: "☁️" }] },
      { id: 5, title: "My Day", subtitle: "我的一天", badge: "时间线", fun: "把一天的活动排排队", reward: 3, storyId: "story-beginner-day", art: "⏰", done: false, locked: true, words: [{ word: "wake", meaning: "醒来", art: "🌅" }, { word: "eat", meaning: "吃", art: "🍽️" }, { word: "sleep", meaning: "睡觉", art: "😴" }] },
      { id: 6, title: "My Room", subtitle: "我的房间", badge: "找宝藏", fun: "在房间里找到藏起来的物品", reward: 3, storyId: "story-beginner-room", art: "🛏️", done: false, locked: true, words: [{ word: "bed", meaning: "床", art: "🛏️" }, { word: "chair", meaning: "椅子", art: "🪑" }, { word: "desk", meaning: "书桌", art: "🖥️" }] },
      { id: 7, title: "Feelings", subtitle: "我的心情", badge: "表情秀", fun: "用表情演一演今天的心情", reward: 3, storyId: "story-beginner-feelings", art: "😄", done: false, locked: true, words: [{ word: "happy", meaning: "开心的", art: "😄" }, { word: "sad", meaning: "难过的", art: "😢" }, { word: "tired", meaning: "累的", art: "🥱" }] },
      { id: 8, title: "Nature", subtitle: "自然世界", badge: "小小观察家", fun: "发现天空、树和花朵的秘密", reward: 4, storyId: "story-beginner-nature", art: "🌳", done: false, locked: true, words: [{ word: "tree", meaning: "树", art: "🌳" }, { word: "flower", meaning: "花", art: "🌸" }, { word: "sky", meaning: "天空", art: "🌤️" }] }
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
    practiceCompleted: Number(localStorage.getItem(`${prefix}-practice-completed`) ?? (oldKey ? localStorage.getItem("guga-practice-completed") : 1) ?? 1),
    stars: Number(localStorage.getItem(`${prefix}-stars`) ?? (oldKey ? localStorage.getItem("guga-stars") : 4) ?? 4),
    attempts: Number(localStorage.getItem(`${prefix}-attempts`) ?? (oldKey ? localStorage.getItem("guga-attempts") : 1) ?? 1),
    correctCount: Number(localStorage.getItem(`${prefix}-correct`) ?? (oldKey ? localStorage.getItem("guga-correct") : 1) ?? 1),
    completedLessons: readCompletedLessons(level)
  };
}

function readCompletedLessons(level) {
  const stored = localStorage.getItem(`guga-${level}-lessons`);
  if (!stored) return [1];
  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) && parsed.length ? parsed : [1];
  } catch {
    return [1];
  }
}

function refreshLessonLocks(level) {
  const lessons = levelCatalog[level].lessons;
  const completed = state.level === level ? state.completedLessons : readCompletedLessons(level);
  const highestCompleted = Math.max(...completed, 1);
  lessons.forEach((lesson) => {
    lesson.done = completed.includes(lesson.id);
    lesson.locked = lesson.id > 4 && lesson.id > highestCompleted + 1;
  });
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
  storyPage: 0,
  profile: readProfile(),
  completed: Number(localStorage.getItem("guga-completed") || 1),
  ...initialProgress,
  streak: Number(localStorage.getItem("guga-streak") || 3),
  hasAnswered: false
};

refreshLessonLocks(selectedLevel);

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
  return lessons.find((lesson) => !lesson.done) || lessons[0];
}

function renderLessons() {
  const current = currentLesson();
  $("#lessonNumber").textContent = `第 ${current.id} 课`;
  $("#lessonTitle").textContent = current.title;
  $("#lessonSubtitle").textContent = current.subtitle;
  $("#continueLabel").textContent = current.done ? "再学一次" : "继续学习";
  document.querySelectorAll("[data-level]").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.level === state.level);
  });
  const lessons = getCurrentLevel().lessons;
  $("#lessonGrid").innerHTML = lessons.map((lesson) => `
    <button class="lesson-card ${lesson.locked ? "locked" : ""}" data-lesson="${lesson.id}">
      <span class="lesson-meta">第${lesson.id}课<b aria-label="${lesson.done ? "已学完" : lesson.locked ? "未解锁" : ""}">${lesson.done ? "✓" : lesson.locked ? "🔒" : ""}</b></span>
      <span class="art">${lesson.art}</span><b lang="en">${lesson.title}</b>${lesson.subtitle}
    </button>
  `).join("");
  document.querySelectorAll(".lesson-card").forEach((card) => {
    card.addEventListener("click", () => {
      const lesson = lessons.find((item) => item.id === Number(card.dataset.lesson));
      if (lesson.locked) {
        showToast(`先学完第 ${lesson.id - 1} 课吧！`);
        return;
      }
      openLessonModal(lesson);
    });
  });

  const words = lessons.filter((lesson) => lesson.done).flatMap((lesson) => lesson.words);
  $("#reviewGrid").innerHTML = words.map((item) => `
    <button class="word-card" data-word="${item.word}"><img src="miniprogram/images/sound.svg" alt="播放" />
      <span class="art">${item.art}</span><b lang="en">${item.word}</b>${item.meaning}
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
  refreshLessonLocks(level);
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
function openLessonModal(lesson) {
  const pages = [{ word: "Let's go!", meaning: lesson.fun, art: lesson.art }, ...lesson.words];
  $("#modalTitle").textContent = lesson.title;
  $("#modalContent").innerHTML = `
    <div class="story-stage" aria-live="polite">
      <div id="storyProp"></div><b lang="en" id="storyCopy"></b><p id="storyTranslation"></p>
    </div>
    <div class="story-controls">
      <button id="storyPrev" aria-label="上一页">←</button>
      <button class="primary" id="storyPlay"><img src="miniprogram/images/sound.svg" alt="" /><span></span></button>
      <button id="storyNext"></button>
    </div>
    <div class="story-steps">${pages.map((page, i) => `<button>${i ? page.word : "故事"}</button>`).join("")}</div>`;
  const steps = document.querySelectorAll(".story-steps button");
  function showPage(index) {
    stopAudio();
    state.storyPage = index;
    const page = pages[index];
    $("#storyProp").textContent = page.art;
    $("#storyCopy").textContent = page.word;
    $("#storyTranslation").textContent = page.meaning;
    $("#storyPrev").disabled = index === 0;
    $("#storyPlay span").textContent = index ? "听单词" : "听故事";
    const last = index === pages.length - 1;
    $("#storyNext").textContent = last ? "完成" : "→";
    $("#storyNext").setAttribute("aria-label", last ? "完成" : "下一页");
    steps.forEach((step, i) => step.setAttribute("aria-pressed", i === index));
  }
  function playPage() {
    if (state.storyPage) speak(pages[state.storyPage].word);
    else playAudio(`audio/${lesson.storyId}.wav`, lesson.title);
  }
  steps.forEach((step, i) => step.addEventListener("click", () => {
    showPage(i);
    playPage();
  }));
  $("#storyPrev").addEventListener("click", () => showPage(state.storyPage - 1));
  $("#storyPlay").addEventListener("click", playPage);
  $("#storyNext").addEventListener("click", () => {
    if (state.storyPage < pages.length - 1) {
      showPage(state.storyPage + 1);
    } else {
      const earned = completeLesson(lesson);
      dialog.close();
      showToast(earned ? `学完啦！得到 ${lesson.reward} 颗星！` : "复习完成！");
    }
  });
  showPage(0);
  dialog.showModal();
}

function completeLesson(lesson) {
  const isNew = !state.completedLessons.includes(lesson.id);
  if (isNew) {
    state.completedLessons.push(lesson.id);
    state.stars += lesson.reward;
    saveLevelProgress();
  }
  refreshLessonLocks(state.level);
  renderLessons();
  renderDailyProgress();
  return isNew;
}

let activeAudio = null;
function stopAudio() {
  activeAudio?.pause();
  activeAudio = null;
  window.speechSynthesis?.cancel();
}

function playAudio(path, fallbackText) {
  stopAudio();
  const audio = new Audio(path);
  activeAudio = audio;
  audio.volume = .92;
  audio.play().catch(() => {
    if (activeAudio === audio) speakWithBrowser(fallbackText);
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
    playAudio(`audio/${word}.wav`, word);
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
    levels: {
      starter: readLevelProgress("starter"),
      beginner: readLevelProgress("beginner")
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
  const accuracy = state.attempts ? Math.round(state.correctCount / state.attempts * 100) : 0;
  $("#modalTitle").textContent = `${getCurrentLevel().name}学习报告`;
  $("#modalContent").innerHTML = `
    <div class="report-grid">
      <div><b>${state.streak} 天</b>连续学习</div>
      <div><b>${state.stars} 颗</b>我的星星</div>
      <div><b>${accuracy}%</b>正确率</div>
    </div>
    <p>陪孩子一起读一读今天的 3 个单词吧！</p>
    <button class="text-button" id="exportProfileButton">导出学习档案</button>`;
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
