const levelCatalog = {
  starter: {
    name: "入门级",
    english: "STARTER",
    description: "从生活词汇开始，先听懂、再开口。",
    lessons: [
      { id: 1, title: "Hello! 你好", subtitle: "打个招呼吧", badge: "故事", fun: "和咕嘎一起认识新朋友", reward: 2, storyId: "story-starter-hello", art: "👋", done: true, locked: false, words: [{ word: "hello", meaning: "你好", art: "👋" }, { word: "hi", meaning: "嗨", art: "😊" }, { word: "bye", meaning: "再见", art: "🙋" }] },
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
  { id: "open", symbol: "/æ/", label: "大开口", word: "cat", meaning: "小猫", hint: "嘴巴张开，舌头放低，声音从口腔中间出来。" },
  { id: "smile", symbol: "/iː/", label: "笑口音", word: "see", meaning: "看见", hint: "嘴角向两边拉，舌头靠前，声音细长。" },
  { id: "round", symbol: "/uː/", label: "圆嘴音", word: "food", meaning: "食物", hint: "嘴唇收圆并向前伸，声音从圆圆的小口出来。" },
  { id: "tongue", symbol: "/θ/", label: "咬舌音", word: "three", meaning: "三", hint: "舌尖轻轻放在上下牙之间，再把气流送出来。" },
  { id: "lip", symbol: "/p/", label: "双唇音", word: "apple", meaning: "苹果", hint: "双唇先闭合，憋住一点气，再轻轻弹开。" }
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
  const graphic = $("#mouthGraphic");
  if (!graphic) return;
  graphic.className = `mouth-graphic shape-${shape.id}`;
  $("#mouthSound").textContent = shape.symbol;
  $("#mouthLabel").textContent = shape.label;
  $("#mouthHint").textContent = shape.hint;
  $("#mouthWordLabel").textContent = shape.word;
  $("#mouthWordMeaning").textContent = shape.meaning;
  document.querySelectorAll(".mouth-tab").forEach((button) => {
    button.classList.toggle("active", button.dataset.mouth === shape.id);
  });
}

function setMouthShapeForWord(word) {
  setMouthShape(mouthShapeByWord[String(word).toLowerCase()] || "open");
}

function initMouthLab() {
  document.querySelectorAll(".mouth-tab").forEach((button) => {
    button.addEventListener("click", () => {
      setMouthShape(button.dataset.mouth);
      const shape = getMouthShape(button.dataset.mouth);
      speak(shape.word);
      showToast(`跟着口型读：${shape.word}`);
    });
  });
  $("#mouthWordButton").addEventListener("click", () => {
    const active = document.querySelector(".mouth-tab.active");
    const shape = getMouthShape(active?.dataset.mouth);
    speak(shape.word);
    showToast(`跟着口型读：${shape.word}`);
  });
  setMouthShape("open");
}

function renderLevelPicker() {
  const level = getCurrentLevel();
  $("#levelDescription").textContent = level.description;
  document.querySelectorAll(".level-option").forEach((button) => {
    button.classList.toggle("active", button.dataset.level === state.level);
  });
}

function renderLessons() {
  const lessons = getCurrentLevel().lessons;
  $("#lessonGrid").innerHTML = lessons.map((lesson) => `
    <article class="lesson-card ${lesson.done ? "completed" : ""} ${lesson.locked ? "locked" : ""}" data-lesson="${lesson.id}">
      <span class="lesson-number">LESSON 0${lesson.id}</span>
      <span class="lesson-status">${lesson.locked ? "🔒" : lesson.done ? "✓" : "→"}</span>
      <span class="lesson-badge">${lesson.badge}</span>
      <h3>${lesson.title}</h3>
      <p>${lesson.subtitle}</p>
      <span class="lesson-art">${lesson.art}</span>
    </article>
  `).join("");

  document.querySelectorAll(".lesson-card").forEach((card) => {
    card.addEventListener("click", () => {
      const lesson = getCurrentLevel().lessons.find((item) => item.id === Number(card.dataset.lesson));
      if (lesson.locked) {
        showToast("完成前面的课程，就可以解锁动物朋友啦！");
        return;
      }
      openLessonModal(lesson);
    });
  });
}

function renderDailyProgress() {
  const completed = Math.min(3, state.practiceCompleted);
  $("#dailyProgressText").textContent = `${completed} / 3`;
  $("#dailyProgressFill").style.width = `${Math.round((completed / 3) * 100)}%`;
  $("#starCount").textContent = state.stars;
}

function selectLevel(level) {
  if (!levelCatalog[level]) return;
  if (state.level === level) {
    showToast(`当前已经是${getCurrentLevel().name}啦！`);
    return;
  }
  state.level = level;
  state.practiceIndex = 0;
  state.hasAnswered = false;
  Object.assign(state, readLevelProgress(level));
  localStorage.setItem("guga-level", level);
  refreshLessonLocks(level);
  renderLevelPicker();
  renderLessons();
  renderPractice();
  renderDailyProgress();
  showToast(`已切换到${getCurrentLevel().name}，开始新的学习旅程吧！`);
}

function renderPractice() {
  const questions = getCurrentLevel().questions;
  const item = questions[state.practiceIndex];
  state.hasAnswered = false;
  setMouthShapeForWord(item.answer);
  $("#practiceProgress").textContent = `${state.practiceIndex + 1} / ${questions.length}`;
  $("#practiceCard").innerHTML = `
    <div class="practice-question">
      <span class="question-type">听音选图片</span>
      <h3>${item.prompt}<br /><span style="color:#79a493;font-weight:500;font-size:.82em">${item.chinese}</span></h3>
      <button class="speak-button" id="speakQuestion" type="button"><span class="speaker">🔊</span> 播放声音</button>
    </div>
    <div class="practice-options">
      ${item.options.map((option) => `<button class="option-button" type="button" data-answer="${option.label}"><span class="option-art">${option.art}</span><span>${option.label}</span></button>`).join("")}
    </div>
  `;
  $("#speakQuestion").addEventListener("click", () => {
    setMouthShapeForWord(item.answer);
    speak(item.answer);
  });
  document.querySelectorAll(".option-button").forEach((button) => {
    button.addEventListener("click", () => answerQuestion(button, item));
  });
  renderDailyProgress();
}

function answerQuestion(button, item) {
  if (state.hasAnswered) return;
  state.attempts += 1;
  saveLevelProgress();
  if (button.dataset.answer === item.answer) {
    state.hasAnswered = true;
    state.correctCount += 1;
    state.practiceCompleted = Math.min(3, state.practiceCompleted + 1);
    state.stars += 1;
    saveLevelProgress();
    button.classList.add("correct");
    setMouthShapeForWord(item.answer);
    speak(item.answer);
    showToast("答对啦！你真是英语小能手 ⭐");
    renderDailyProgress();
    setTimeout(() => {
      state.practiceIndex = (state.practiceIndex + 1) % getCurrentLevel().questions.length;
      renderPractice();
    }, 850);
  } else {
    button.classList.add("wrong");
    showToast("再听一遍，想一想它的声音～");
    setTimeout(() => button.classList.remove("wrong"), 450);
  }
}

function buildStoryPages(lesson) {
  return [
    { line: "Let's go!", translation: lesson.fun, art: lesson.art },
    ...lesson.words.map((item) => ({ line: item.word, translation: item.meaning, art: item.art }))
  ];
}

function renderStoryPage(lesson) {
  const pages = buildStoryPages(lesson);
  const page = pages[state.storyPage];
  $("#storyCharacter").textContent = state.profile.avatar;
  $("#storyProp").textContent = page.art;
  $("#storyStep").textContent = `${state.storyPage + 1} / ${pages.length}`;
  $("#storyCopy").textContent = page.line;
  $("#storyTranslation").textContent = page.translation;
  $("#storyPrev").disabled = state.storyPage === 0;
  $("#storyNext").textContent = state.storyPage === pages.length - 1 ? "完成" : "→";
}

function playStory(lesson) {
  if (state.storyPage === 0) {
    playAudio(`audio/${lesson.storyId}.wav`, `${lesson.title} story`);
    showToast("故事开始啦，听咕嘎说一说！");
    return;
  }
  const word = lesson.words[state.storyPage - 1].word;
  speak(word);
  showToast(`跟着故事读：${word}`);
}

function openLessonModal(lesson) {
  const title = $("#modalTitle");
  const icon = $("#modalIcon");
  const content = $("#modalContent");
  title.textContent = lesson.title;
  icon.textContent = lesson.art;
  content.innerHTML = `
    <div class="lesson-meta">
      <span>${lesson.badge}</span><b>完成可得 ${lesson.reward} 颗星</b>
      <div class="lesson-feedback" role="status"></div>
    </div>
    <p class="lesson-modal-intro">${lesson.fun}。今天学会这 3 个小词语，跟着咕嘎一起说出来吧！</p>
    <div class="story-stage" id="storyScene">
      <div class="story-sky"><span class="story-sun">☀️</span><span class="story-cloud">☁️</span><span class="story-star">✦</span></div>
      <span class="story-character" id="storyCharacter">🐨</span>
      <span class="story-prop" id="storyProp">${lesson.art}</span>
      <div class="story-caption"><small id="storyStep">1 / 4</small><b id="storyCopy">Let's go!</b><span id="storyTranslation">${lesson.fun}</span></div>
    </div>
    <div class="story-controls">
      <button id="storyPrev" type="button" aria-label="上一页">←</button>
      <button id="storyPlay" type="button">▶ 播放故事</button>
      <button id="storyNext" type="button" aria-label="下一页">→</button>
    </div>
    <div class="word-grid">
      ${lesson.words.map((item) => `
        <button class="word-card" type="button" data-word="${item.word}">
          <span class="word-art">${item.art}</span>
          <b>${item.word}</b>
          <small>${item.meaning}</small>
          <span class="word-play">🔊</span>
        </button>
      `).join("")}
    </div>
    <button class="primary-button modal-start" id="lessonStartButton" type="button"><span>${lesson.done ? "再玩一次" : "完成这一课"}</span><span class="button-arrow">→</span></button>
  `;
  $("#modalBackdrop").hidden = false;
  $(".modal").scrollTop = 0;
  state.storyPage = 0;
  renderStoryPage(lesson);
  $("#storyPrev").addEventListener("click", () => {
    if (state.storyPage > 0) {
      state.storyPage -= 1;
      renderStoryPage(lesson);
    }
  });
  $("#storyNext").addEventListener("click", () => {
    const lastPage = buildStoryPages(lesson).length - 1;
    if (state.storyPage < lastPage) {
      state.storyPage += 1;
      renderStoryPage(lesson);
    } else {
      showToast("故事看完啦，去学一学词语吧 ⭐");
    }
  });
  $("#storyPlay").addEventListener("click", () => playStory(lesson));
  document.querySelectorAll(".word-card").forEach((card) => card.addEventListener("click", () => {
    speak(card.dataset.word);
    showToast(`跟着读：${card.dataset.word}`);
  }));
  $("#lessonStartButton").addEventListener("click", () => {
    speak(lesson.words[0].word);
    const earned = completeLesson(lesson);
    closeModal();
    showToast(earned ? `${lesson.title} 完成啦！获得 ${lesson.reward} 颗星 ⭐` : `再玩一次：${lesson.words[0].word} 🌱`);
  });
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
function playAudio(path, fallbackText) {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
  }
  activeAudio = new Audio(path);
  activeAudio.volume = .92;
  activeAudio.play().catch(() => speakWithBrowser(fallbackText));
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

function speak(text) {
  const normalized = String(text).toLowerCase().replace(/[^a-z]/g, "");
  if (normalized && /^[a-z]+$/.test(normalized)) {
    playAudio(`audio/${normalized}.wav`, text);
    return;
  }
  speakWithBrowser(text);
}

let toastTimer;
function showToast(message) {
  const toast = $("#modalBackdrop:not([hidden]) .lesson-feedback") || $("#toast");
  $(".toast.show, .lesson-feedback.show")?.classList.remove("show");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function updateProfileUI() {
  $("#profileName").textContent = state.profile.name;
  $("#avatarButton").textContent = state.profile.avatar;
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
  $("#modalTitle").textContent = "我的小岛档案";
  $("#modalIcon").textContent = state.profile.avatar;
  $("#modalContent").innerHTML = `
    <p class="profile-intro">给自己取一个喜欢的名字，咕嘎会记住你的学习旅程。</p>
    <label class="profile-label" for="profileNameInput">小岛民昵称</label>
    <input class="profile-input" id="profileNameInput" maxlength="8" />
    <div class="avatar-picker" aria-label="选择学习伙伴">
      ${["🐨", "🐰", "🐬", "🦉"].map((avatar) => `<button class="avatar-choice ${avatar === state.profile.avatar ? "selected" : ""}" type="button" data-avatar="${avatar}">${avatar}</button>`).join("")}
    </div>
    <button class="primary-button modal-start" id="saveProfileButton" type="button"><span>保存档案</span><span class="button-arrow">✓</span></button>
    <button class="export-button" id="exportProfileButton" type="button">导出学习档案</button>
    <small class="sync-note">当前保存在这台设备。接入云端账号后，可以继续实现跨设备同步。</small>
  `;
  $("#modalBackdrop").hidden = false;
  $("#profileNameInput").value = state.profile.name;
  let selectedAvatar = state.profile.avatar;
  document.querySelectorAll(".avatar-choice").forEach((button) => button.addEventListener("click", () => {
    selectedAvatar = button.dataset.avatar;
    document.querySelectorAll(".avatar-choice").forEach((item) => item.classList.toggle("selected", item === button));
    $("#modalIcon").textContent = selectedAvatar;
  }));
  $("#saveProfileButton").addEventListener("click", () => {
    const name = $("#profileNameInput").value.trim().slice(0, 8) || "小岛民";
    state.profile = { name, avatar: selectedAvatar };
    localStorage.setItem("guga-profile", JSON.stringify(state.profile));
    updateProfileUI();
    closeModal();
    showToast(`欢迎你，${name}！档案保存好了 🌱`);
  });
  $("#exportProfileButton").addEventListener("click", exportLearningData);
}

function openModal(kind = "parent") {
  const title = $("#modalTitle");
  const icon = $("#modalIcon");
  const content = $("#modalContent");
  if (kind === "parent") {
    title.textContent = `${getCurrentLevel().name}学习报告`;
    icon.textContent = "🌱";
    const accuracy = state.attempts ? Math.round((state.correctCount / state.attempts) * 100) : 0;
    content.innerHTML = `
      <p>小岛民这周来咕嘎英语岛学习得很认真，继续保持每天一点点哦！</p>
      <div class="report-grid">
        <div class="report-box"><b>${state.streak}</b><span>连续学习天数</span></div>
        <div class="report-box"><b>${state.stars}</b><span>收集小星星</span></div>
        <div class="report-box"><b>${accuracy}%</b><span>练习正确率</span></div>
      </div>`;
  } else {
    const lessons = getCurrentLevel().lessons;
    title.textContent = `${getCurrentLevel().name}学习地图`;
    icon.textContent = "🗺️";
    content.innerHTML = `<p>从第一个主题开始，一步一步解锁更多内容。每完成一个小任务，就能收集一颗星星。</p><div class="map-list">${lessons.map((lesson) => `<div class="map-row ${lesson.locked ? "map-row-locked" : ""}"><span class="map-row-art">${lesson.art}</span><span><b>${lesson.title}</b><small>${lesson.subtitle}</small></span><strong>${lesson.locked ? "🔒" : lesson.done ? "✓" : "→"}</strong></div>`).join("")}</div>`;
  }
  $("#modalBackdrop").hidden = false;
}

function closeModal() {
  $("#modalBackdrop").hidden = true;
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
  }
}

function setActiveNav(view) {
  document.querySelectorAll(".nav-item").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
}

initMouthLab();
renderLessons();
renderPractice();
renderDailyProgress();
renderLevelPicker();
updateProfileUI();
$("#streakCount").textContent = state.streak;

$("#continueButton").addEventListener("click", () => {
  document.querySelector(".practice-section").scrollIntoView({ behavior: "smooth", block: "center" });
  showToast("开始今天的听音练习吧！");
});
$("#allLessonsButton").addEventListener("click", () => openModal("map"));
$("#friendButton").addEventListener("click", () => showToast("三位好朋友已经准备好啦！"));
$("#parentLink").addEventListener("click", () => openModal("parent"));
$("#avatarButton").addEventListener("click", openProfileModal);
$("#streakButton").addEventListener("click", () => showToast(`你已经连续学习 ${state.streak} 天啦，明天也见！`));
$("#modalClose").addEventListener("click", closeModal);
$("#modalBackdrop").addEventListener("click", (event) => { if (event.target.id === "modalBackdrop") closeModal(); });
document.querySelectorAll(".round-arrow").forEach((button) => button.addEventListener("click", () => showToast(button.dataset.message)));
document.querySelectorAll(".level-option").forEach((button) => button.addEventListener("click", () => selectLevel(button.dataset.level)));

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => {
    const view = button.dataset.view;
    setActiveNav(view);
    if (view === "home") window.scrollTo({ top: 0, behavior: "smooth" });
    if (view === "map") { document.querySelector(".journey-section").scrollIntoView({ behavior: "smooth", block: "start" }); showToast(`这是你的${getCurrentLevel().name}学习地图 🗺️`); }
    if (view === "practice") { document.querySelector(".practice-section").scrollIntoView({ behavior: "smooth", block: "center" }); }
    if (view === "review") { document.querySelector(".practice-section").scrollIntoView({ behavior: "smooth", block: "center" }); showToast("今天先复习一个小知识吧！"); }
    if (view === "parent") openModal("parent");
  });
});

document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeModal(); });
