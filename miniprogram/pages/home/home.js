const baseLessons = [
  { id: 1, title: 'Hello!', subtitle: '打个招呼吧', art: '👋', words: [{ word: 'hello', meaning: '你好', art: '👋' }, { word: 'hi', meaning: '嗨', art: '😊' }, { word: 'bye', meaning: '再见', art: '🙋' }] },
  { id: 2, title: 'My Family', subtitle: '我的家人', art: '🏡', words: [{ word: 'mom', meaning: '妈妈', art: '👩' }, { word: 'dad', meaning: '爸爸', art: '👨' }, { word: 'baby', meaning: '宝宝', art: '👶' }] },
  { id: 3, title: 'Colors', subtitle: '缤纷颜色', art: '🎨', words: [{ word: 'red', meaning: '红色', art: '🔴' }, { word: 'blue', meaning: '蓝色', art: '🔵' }, { word: 'yellow', meaning: '黄色', art: '🟡' }] },
  { id: 4, title: 'Animals', subtitle: '动物朋友', art: '🐯', words: [{ word: 'cat', meaning: '小猫', art: '🐱' }, { word: 'dog', meaning: '小狗', art: '🐶' }, { word: 'bird', meaning: '小鸟', art: '🐦' }] }
];

const practiceQuestions = [
  { chinese: '小猫在哪里？', answer: 'cat', options: [{ label: 'cat', art: '🐱' }, { label: 'dog', art: '🐶' }, { label: 'bird', art: '🐦' }] },
  { chinese: '蓝色是哪一个？', answer: 'blue', options: [{ label: 'red', art: '🔴' }, { label: 'blue', art: '🔵' }, { label: 'yellow', art: '🟡' }] },
  { chinese: '妈妈是哪一个？', answer: 'mom', options: [{ label: 'dad', art: '👨' }, { label: 'mom', art: '👩' }, { label: 'baby', art: '👶' }] }
];

const mouthShapes = [
  { id: 'open', symbol: '/æ/', label: '张嘴', word: 'cat', meaning: '小猫', hint: '张大嘴，舌头放低。' },
  { id: 'smile', symbol: '/iː/', label: '微笑', word: 'sleep', meaning: '睡觉', hint: '笑一笑，把声音拉长。' },
  { id: 'round', symbol: '/uː/', label: '圆嘴', word: 'blue', meaning: '蓝色', hint: '嘴巴噘起来，像吹泡泡。' },
  { id: 'tongue', symbol: '/θ/', label: '伸舌', word: 'three', meaning: '三', hint: '舌尖放在上下牙之间，轻轻吹气。' },
  { id: 'lip', symbol: '/p/', label: '闭唇', word: 'apple', meaning: '苹果', hint: '先闭嘴，再轻轻弹开嘴唇。' }
];

Page({
  data: {
    nav: [
      { id: 'home', label: '首页' },
      { id: 'courses', label: '课程' },
      { id: 'practice', label: '练习' },
      { id: 'me', label: '我的' }
    ],
    activities: [
      { id: 'listen', label: '听一听' },
      { id: 'say', label: '跟我读' },
      { id: 'review', label: '复习单词' }
    ],
    navActive: 'home',
    activity: 'listen',
    streak: 3,
    stars: 4,
    attempts: 0,
    correct: 0,
    questions: practiceQuestions,
    practiceIndex: 0,
    selectedAnswer: '',
    mouthShapes,
    mouthShape: mouthShapes[0],
    lesson: null,
    wordIndex: 0,
    reportVisible: false
  },

  onLoad() {
    const progress = wx.getStorageSync('gugaProgress');
    if (progress) this.setData(progress);
    const streak = wx.getStorageSync('gugaStreak');
    if (streak) this.setData({ streak });
    else wx.setStorageSync('gugaStreak', this.data.streak);
    this.updateLessons(this.data.completed || [1]);
    this.audio = wx.createInnerAudioContext();
    this.audio.onError(() => this.showToast('声音没放出来，再点一次吧'));
  },

  onHide() {
    this.audio.stop();
  },

  onUnload() {
    clearTimeout(this.answerTimer);
    this.audio.destroy();
  },

  updateLessons(completed) {
    const lessons = baseLessons.map((lesson) => ({
      ...lesson,
      done: completed.includes(lesson.id),
      locked: lesson.id === 4 && !completed.includes(3)
    }));
    const words = [];
    lessons.filter((lesson) => lesson.done).forEach((lesson) => words.push(...lesson.words));
    this.setData({ completed, lessons, words, current: lessons.find((lesson) => !lesson.done) || lessons[0] });
  },

  saveProgress() {
    const { completed, stars, attempts, correct } = this.data;
    wx.setStorageSync('gugaProgress', { completed, stars, attempts, correct });
  },

  onShareAppMessage() {
    return {
      title: '来咕嘎英语岛，每天学一点英语！',
      path: '/pages/home/home',
      imageUrl: ''
    };
  },

  onShareTimeline() {
    return {
      title: '咕嘎英语岛｜一年级英语启蒙'
    };
  },

  showToast(title) {
    wx.showToast({ title, icon: 'none', duration: 1600 });
  },

  onNavTap(event) {
    const { view, activity } = event.currentTarget.dataset;
    this.audio.stop();
    this.setData({ navActive: view || 'practice', activity: activity || 'listen' });
    wx.pageScrollTo({ scrollTop: 0, duration: 0 });
  },

  onLessonTap(event) {
    const lesson = this.data.lessons[event.currentTarget.dataset.index] || this.data.current;
    if (lesson.locked) return this.showToast('先学完第 3 课吧！');
    this.setData({ lesson, wordIndex: 0 });
  },

  changeWord(event) {
    this.audio.stop();
    const { lesson, wordIndex, completed, stars } = this.data;
    const next = wordIndex + Number(event.currentTarget.dataset.step);
    if (next < lesson.words.length) {
      this.setData({ wordIndex: next });
      return;
    }
    if (!lesson.done) {
      this.updateLessons([...completed, lesson.id]);
      this.setData({ stars: stars + 2 });
      this.saveProgress();
    }
    this.closeModal();
    this.showToast(lesson.done ? '复习完成！' : '学完啦！得到 2 颗星！');
  },

  playWord(event) {
    this.audio.stop();
    this.audio.src = `/audio/${event.currentTarget.dataset.word}.wav`;
    this.audio.play();
  },

  playMouthWord(event) {
    this.setData({ mouthShape: mouthShapes[event.currentTarget.dataset.index] });
    this.playWord(event);
  },

  selectPractice(event) {
    if (this.data.selectedAnswer) return;
    const { practiceIndex, stars, attempts, correct } = this.data;
    const answer = event.currentTarget.dataset.answer;
    const right = answer === practiceQuestions[practiceIndex].answer;
    this.setData({ selectedAnswer: answer, attempts: attempts + 1 });
    if (right) {
      this.setData({ stars: stars + 1, correct: correct + 1 });
      wx.vibrateShort({ type: 'light' });
    }
    this.saveProgress();
    this.showToast(right ? '答对啦！得到 1 颗星！' : '再听一次吧！');
    this.answerTimer = setTimeout(() => {
      const next = right ? (practiceIndex + 1) % practiceQuestions.length : practiceIndex;
      this.setData({ practiceIndex: next, selectedAnswer: '' });
    }, right ? 1000 : 520);
  },

  openParentReport() {
    const { attempts, correct } = this.data;
    const accuracy = attempts ? `${Math.round(correct / attempts * 100)}%` : '—';
    this.setData({ reportVisible: true, accuracy });
  },

  closeModal() {
    this.audio.stop();
    this.setData({ lesson: null, reportVisible: false });
  },

  noop() {},

  onFriendTap(event) {
    this.showToast(event.currentTarget.dataset.message);
  }
});
