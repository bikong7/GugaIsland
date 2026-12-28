const baseLessons = [
  { id: 1, number: 'LESSON 01', title: 'Hello! 你好', subtitle: '打个招呼吧', art: '👋', status: 'done', locked: false },
  { id: 2, number: 'LESSON 02', title: 'My Family', subtitle: '我的家人', art: '🏡', status: 'next', locked: false },
  { id: 3, number: 'LESSON 03', title: 'Colors', subtitle: '缤纷颜色', art: '🎨', status: 'next', locked: false },
  { id: 4, number: 'LESSON 04', title: 'Animals', subtitle: '动物朋友', art: '🐯', status: 'locked', locked: true }
];

const practiceQuestions = [
  {
    prompt: '听一听，找出 cat',
    chinese: '小猫在哪里？',
    answer: 'cat',
    audio: '',
    options: [
      { label: 'cat', art: '🐱' },
      { label: 'dog', art: '🐶' },
      { label: 'bird', art: '🐦' }
    ]
  },
  {
    prompt: '听一听，找出 blue',
    chinese: '蓝色是哪一个？',
    answer: 'blue',
    audio: '',
    options: [
      { label: 'red', art: '🔴' },
      { label: 'blue', art: '🔵' },
      { label: 'yellow', art: '🟡' }
    ]
  },
  {
    prompt: '听一听，找出 mom',
    chinese: '妈妈是哪一个？',
    answer: 'mom',
    audio: '',
    options: [
      { label: 'dad', art: '👨' },
      { label: 'mom', art: '👩' },
      { label: 'baby', art: '👶' }
    ]
  }
];

Page({
  data: {
    streak: 3,
    lessons: baseLessons,
    questions: practiceQuestions,
    practiceIndex: 0,
    selectedAnswer: '',
    navActive: 'home',
    modalVisible: false,
    modalTitle: '',
    modalIcon: '',
    modalMessage: '',
    modalStats: [],
    toastVisible: false,
    toastText: ''
  },

  onLoad() {
    const savedStreak = wx.getStorageSync('gugaStreak');
    if (savedStreak) {
      this.setData({ streak: savedStreak });
    } else {
      wx.setStorageSync('gugaStreak', 3);
    }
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

  showToast(message) {
    if (typeof message !== 'string' && message && message.currentTarget) {
      message = message.currentTarget.dataset.message || '';
    }
    clearTimeout(this.toastTimer);
    this.setData({ toastText: message, toastVisible: true });
    this.toastTimer = setTimeout(() => {
      this.setData({ toastVisible: false });
    }, 2200);
  },

  scrollTo(selector, offset = 0) {
    const query = wx.createSelectorQuery();
    query.select(selector).boundingClientRect();
    query.selectViewport().scrollOffset();
    query.exec((result) => {
      if (!result[0] || !result[1]) return;
      wx.pageScrollTo({
        scrollTop: result[0].top + result[1].scrollTop + offset,
        duration: 320
      });
    });
  },

  continueLearning() {
    this.scrollTo('#practiceSection', -24);
    this.showToast('开始今天的听音练习吧！');
  },

  onLessonTap(event) {
    const lesson = event.currentTarget.dataset.lesson;
    if (lesson.locked) {
      this.showToast('完成前面的课程，就可以解锁动物朋友啦！');
      return;
    }
    this.showToast(lesson.id === 1 ? '太棒啦！继续复习 Hello! 吧 👋' : `现在进入 ${lesson.title} 学习！`);
  },

  playWord(event) {
    const word = event.currentTarget.dataset.word || this.data.questions[this.data.practiceIndex].answer;
    const question = this.data.questions[this.data.practiceIndex];
    if (question.audio) {
      const audio = wx.createInnerAudioContext();
      audio.src = question.audio;
      audio.autoplay = true;
      audio.onError(() => this.showToast(`请跟着读：${word}`));
      return;
    }
    wx.vibrateShort({ type: 'light' });
    this.showToast(`请跟着读：${word}`);
  },

  selectPractice(event) {
    if (this.data.selectedAnswer) return;
    const answer = event.currentTarget.dataset.answer;
    const question = this.data.questions[this.data.practiceIndex];
    this.setData({ selectedAnswer: answer });
    if (answer === question.answer) {
      wx.vibrateShort({ type: 'light' });
      this.showToast('答对啦！你真是英语小能手 ⭐');
      setTimeout(() => {
        const nextIndex = (this.data.practiceIndex + 1) % this.data.questions.length;
        this.setData({ practiceIndex: nextIndex, selectedAnswer: '' });
      }, 850);
    } else {
      this.showToast('再听一遍，想一想它的声音～');
      setTimeout(() => this.setData({ selectedAnswer: '' }), 520);
    }
  },

  openMap() {
    this.setData({
      modalVisible: true,
      modalTitle: '咕嘎小岛地图',
      modalIcon: '🗺️',
      modalMessage: '从 Hello! 开始，一步一步解锁更多主题。每完成一个小任务，就能收集一颗星星。',
      modalStats: [
        { value: '1', label: '已完成主题' },
        { value: '3', label: '待完成主题' },
        { value: '⭐', label: '今日奖励' }
      ]
    });
  },

  openParentReport() {
    this.setData({
      modalVisible: true,
      modalTitle: '本周学习报告',
      modalIcon: '🌱',
      modalMessage: '小岛民这周来咕嘎英语岛学习得很认真，继续保持每天一点点哦！',
      modalStats: [
        { value: String(this.data.streak), label: '连续学习天数' },
        { value: '12', label: '已学单词' },
        { value: '86%', label: '练习正确率' }
      ]
    });
  },

  closeModal() {
    this.setData({ modalVisible: false });
  },

  noop() {},

  onNavTap(event) {
    const view = event.currentTarget.dataset.view;
    this.setData({ navActive: view });
    if (view === 'home') {
      wx.pageScrollTo({ scrollTop: 0, duration: 320 });
    } else if (view === 'map') {
      this.scrollTo('#journeySection', -12);
      this.showToast('这是你的学习地图 🗺️');
    } else if (view === 'practice') {
      this.scrollTo('#practiceSection', -24);
    } else if (view === 'review') {
      this.scrollTo('#practiceSection', -24);
      this.showToast('今天先复习一个小知识吧！');
    } else if (view === 'parent') {
      this.openParentReport();
    }
  },

  onFriendTap(event) {
    this.showToast(event.currentTarget.dataset.message);
  }
});
