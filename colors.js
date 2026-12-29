function createColorsLesson() {
  const colors = ['red', 'blue', 'yellow'];
  const order = ['mom', 'dad'];
  const names = { mom: 'Mom', dad: 'Dad' };
  const labels = { red: '红色', blue: '蓝色', yellow: '黄色' };
  const other = person => person === 'mom' ? 'dad' : 'mom';
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const remaining = colors.slice();
  const asked = {};
  const tried = new Set();
  const score = { independent: 0, replayed: 0, guided: 0, personErrors: 0, colorErrors: 0 };
  let mode = 'paint';
  let person = 'mom';
  let color = '';
  let hats = {};
  let round = 0;
  let firstPerson, review;
  let selected = true;
  let help = 0;
  let level;
  let sound = 'welcome';
  let cue = sound;

  function startRound() {
    round++;
    mode = 'listen';
    selected = false;
    help = 0;
    level = 'independent';
    hats = {};
    if (round === 4) {
      // Change the layout and revisit the first difficulty in a new combination.
      order.reverse();
      person = review ? review.person : pick(order);
      color = review?.color || pick(colors.filter(c => asked[c] !== person));
    } else {
      person = round === 2 ? other(firstPerson) : pick(order);
      if (round === 1) firstPerson = person;
      color = pick(remaining);
      remaining.splice(remaining.indexOf(color), 1);
      asked[color] = person;
    }
    cue = `${person}-${color}`;
    sound = cue;
  }

  function guide(mistake) {
    level = 'guided';
    help = mistake ? help + 1 : 2;
    if (mistake) score[selected ? 'colorErrors' : 'personErrors']++;
    if (!review) {
      review = selected ? { person: other(person), color } : { person };
    }
    sound = selected ? color : person;
  }

  function advance(action) {
    sound = '';
    if (action === 'replay') {
      if (mode === 'listen' && level === 'independent') level = 'replayed';
      sound = cue;
    } else if (mode === 'paint') {
      if (order.includes(action)) {
        person = action;
        color = hats[person] || '';
        sound = color ? `${person}-${color}` : person;
      } else if (colors.includes(action)) {
        tried.add(action);
        color = hats[person] = action;
        sound = `${person}-${color}`;
      } else if (action === 'next' && tried.size === colors.length) {
        mode = 'ready';
        person = 'mom';
        hats = { mom: 'blue' };
        sound = 'demo';
      }
    } else if (mode === 'ready' && action === 'next') {
      startRound();
    } else if (mode === 'listen') {
      if (action === 'hint') guide(false);
      else if (!selected && order.includes(action)) {
        if (action !== person) return guide(true);
        selected = true;
        help = 0;
      } else if (selected && colors.includes(action)) {
        if (action !== color) return guide(true);
        score[level]++;
        if (round === 4) score.challenge = level;
        hats[person] = color;
        // First echo the cue, then describe a different hat without hearing its color.
        if (round > 1) {
          person = other(person);
          color = hats[person] = pick(colors.filter(c => c !== color));
        }
        mode = 'say';
        sound = `ask-${person}`;
      }
    } else if (mode === 'say' && action === 'next') {
      mode = 'model';
      sound = color;
    } else if (mode === 'model' && action === 'next') {
      if (round < 4) return startRound();
      mode = 'done';
      selected = false;
      sound = 'done';
    } else if ((mode === 'done' || mode === 'match') && action === 'family') {
      mode = 'secret';
      person = other(person);
      hats = {};
      color = '';
      selected = true;
      sound = 'secret';
    } else if (mode === 'secret') {
      if (colors.includes(action)) color = hats[person] = action;
      if (action === 'next' && color) {
        mode = 'share';
        hats = {};
        sound = 'share';
      }
    } else if (mode === 'share' && colors.includes(action)) {
      if (action !== color) {
        sound = 'again';
      } else {
        mode = 'match';
        hats[person] = color;
        sound = `${person}-${color}`;
      }
    }
    if (sound && mode !== 'listen') cue = sound;
  }

  return function step(action) {
    if (action) advance(action);
    const who = names[person];
    const cn = person === 'mom' ? '妈妈' : '爸爸';
    const sentence = `${who}'s hat is ${color}.`;
    const reveal = mode === 'listen' && help >= 2;
    const view = {
      mode, sound, round, replay: '再听一次', finish: mode === 'done' || mode === 'match',
      people: order.map(id => ({ id, name: names[id], hat: hats[id] || 'white', active: (selected || reveal) && person === id })),
      choose: mode === 'paint' || (mode === 'listen' && !selected),
      paints: ['paint', 'secret', 'share'].includes(mode) || (mode === 'listen' && selected)
        ? colors.map(id => ({ id, label: mode === 'share' ? labels[id] : mode === 'paint' ? id : '',
          tried: mode === 'paint' && tried.has(id), hint: reveal && color === id })) : []
    };
    switch (mode) {
      case 'paint':
        return { ...view, title: '全家福掉色啦！', stage: '试一试', line: color ? sentence : `${who}’s hat`,
          tip: tried.size === 3 ? '三种颜色都试过啦！' : `点点家人，再试试三种颜色  ${tried.size} / 3`,
          next: tried.size === 3 ? '听音挑战' : '' };
      case 'ready':
        return { ...view, title: '先听咕嘎怎么说', stage: '看示范', line: 'What color is Mom’s hat?\nIt’s blue!', tip: '先点爸爸或妈妈，再选颜色', next: '听第一句' };
      case 'listen':
        return { ...view, title: selected ? '是什么颜色？' : '谁的帽子？', stage: round === 4 ? '换位挑战 · 4 / 4' : `听一听 · ${round} / 4`,
          tip: reveal ? (selected ? `把帽子涂成${labels[color]}` : `点一点${cn}的帽子`)
            : help ? (selected ? '人找对了，再听听颜色' : '再听听，是谁的帽子？')
            : (selected ? '找对啦！选一种颜色' : '听咕嘎说，点一位家人'),
          line: help ? (selected ? `It’s ${color}.` : `${who}’s hat`) : '', more: '给我提示', extra: 'hint' };
      case 'say':
        return { ...view, title: '轮到你说啦！', stage: `说一说 · ${round} / 4`, line: `What color is ${who}’s hat?`,
          tip: round === 1 ? '先大声回答，再听咕嘎怎么说' : '看看另一顶帽子，大声回答吧', next: '听示范' };
      case 'model':
        return { ...view, title: '跟咕嘎读一读', stage: `说一说 · ${round} / 4`, line: `It’s ${color}!`, tip: sentence, fullSentence: `${person}-${color}`,
          next: round === 4 ? '收好照片' : '下一张照片' };
      case 'done':
        return { ...view, title: '全家福修好啦！', stage: '挑战完成', result: score, replay: '',
          tip: `独立 ${score.independent} 次 · 重听后 ${score.replayed} 次 · 提示后 ${score.guided} 次`, next: '完成', extra: 'family', more: '和家人玩一局（选玩）' };
      case 'secret':
        return { ...view, title: '选个秘密颜色', stage: '亲子加餐 · 孩子看', replay: '', tip: `悄悄给${cn}的帽子涂色，别让家人看到`, next: color ? '藏好颜色，交给家人' : '' };
      case 'share':
        return { ...view, title: `${cn}戴什么颜色？`, stage: '亲子加餐 · 家人猜', replay: '',
          tip: sound === 'again' ? '还差一点，再听孩子说一遍' : '请孩子用英语告诉你，再选颜色' };
      case 'match':
        return { ...view, title: '你们配合得真好！', stage: '亲子加餐', line: sentence, tip: '一起读一遍吧', next: '完成', extra: 'family', more: '再玩一次' };
    }
  };
}

function colorReport(score) {
  const challenge = { independent: '独立', replayed: '重听后', guided: '提示后' };
  return `听指令涂帽子：独立 ${score.independent} 次，重听后 ${score.replayed} 次，提示后 ${score.guided} 次。选错人物 ${score.personErrors} 次，选错颜色 ${score.colorErrors} 次。换位挑战：${challenge[score.challenge]}完成。口语未评分。`;
}

if (typeof module !== 'undefined') module.exports = { createColorsLesson, colorReport };
