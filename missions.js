// Each script opens with a worked example, then three listening tasks and new combinations for the final challenge.
const missions = {
  "starter-hello": {
    title: "码头迎新会", success: "朋友收到你的问候啦！", scene: "beach", goal: "听出名字，区分问好和道别",
    story: "船靠岸啦！兔兔、多多和猫头鹰都来了。听听咕嘎在和谁说话，是迎接还是告别？先点亮三幅图吧。",
    steps: [["咕嘎在跟谁说话？", "rabbit dolphin owl"], ["问好还是道别？", "hello bye"]],
    cues: [
      ["Hello, Owl!", "owl hello"],
      ["Hello, Rabbit!", "rabbit hello"], ["Bye, Dolphin!", "dolphin bye"], ["Hi, Owl!", "owl hello"],
      ["Bye, Rabbit!", "rabbit bye"], ["Hi, Dolphin!", "dolphin hello"], ["Bye, Owl!", "owl bye"]
    ],
    question: { hello: "Hello! What's your name?", hi: "Hi! What's your name?", bye: "Bye! See you!" },
    say: "问好时，换成自己的名字吧",
    models: { hello: ["Hello! I'm Guga.", "你好！我是咕嘎。"], hi: ["Hi! I'm Guga.", "嗨！我是咕嘎。"], bye: ["Bye! See you!", "再见！回头见！"] },
    family: "用英语问好或道别，让家人选一选。"
  },
  "starter-family": {
    title: "排好全家福", success: "家人的照片排好啦！", scene: "room", goal: "按介绍的顺序找家人",
    story: "咕嘎带朋友回家啦！照片都散开了。先点点家人，学着介绍他们，再按听到的顺序排照片。",
    steps: [["先介绍的是谁？", "mom dad baby"], ["接着是谁？", "mom dad baby"]],
    cues: [
      ["This is Mom. This is Dad.", "mom dad"],
      ["Here's Mom. Here's the baby.", "mom baby"], ["Here's Dad. Here's Mom.", "dad mom"], ["Here's the baby. Here's Dad.", "baby dad"],
      ["First Dad, then the baby.", "dad baby"], ["First the baby, then Mom.", "baby mom"], ["First Mom, then Dad.", "mom dad"]
    ],
    question: "Who's this?", say: "把照片里的家人介绍给咕嘎",
    models: { mom: ["This is my mom.", "这是我妈妈。"], dad: ["This is my dad.", "这是我爸爸。"], baby: ["This is the baby.", "这是小宝宝。"] },
    family: "介绍一位家人，请听的人找到照片。"
  },
  "starter-animals": {
    title: "森林围巾店", success: "围巾戴好啦，暖和多了！", scene: "forest", goal: "听懂动物和围巾颜色",
    story: "森林里起风了，小动物来领围巾。点一点，认识三位客人。听到订单，先找动物，再选围巾的颜色。",
    steps: [["哪位客人？", "cat dog bird"], ["戴什么颜色的围巾？", "red blue yellow"]],
    cues: [
      ["The cat wants a red scarf.", "cat red"],
      ["The dog wants a blue scarf.", "dog blue"], ["The bird wants a red scarf.", "bird red"], ["The cat wants a yellow scarf.", "cat yellow"],
      ["A blue scarf for the cat, please.", "cat blue"], ["A yellow scarf for the dog, please.", "dog yellow"], ["A blue scarf for the bird, please.", "bird blue"]
    ],
    question: "What animal is it?", say: "说说谁来领围巾了",
    models: { cat: ["It's a cat.", "这是一只猫。"], dog: ["It's a dog.", "这是一只狗。"], bird: ["It's a bird.", "这是一只鸟。"] },
    family: "用英语说出小客人，让家人找到它。"
  },
  "starter-numbers": {
    title: "海滩捡贝壳", success: "不多不少，刚刚好！", scene: "beach", goal: "听懂数量，按要求取物",
    story: "小螃蟹开了一家贝壳店。点亮一到十，听听怎么数。再听客人要几个，点够了就交给它。点错了可以再点一下。",
    count: true, steps: [["点出听到的数量", "one two three four five six seven eight nine ten"]],
    question: "How many?", say: "数一数，告诉小螃蟹有几个",
    models: Object.fromEntries("one two three four five six seven eight nine ten".split(" ").map((n, i) =>
      [n, [`${n[0].toUpperCase() + n.slice(1)} ${i ? "shells" : "shell"}.`, `${i + 1} 个贝壳。`]])),
    family: "说一个英语数字，让家人找出它。"
  },
  "starter-body": {
    title: "咕嘎模仿秀", success: "咕嘎跟上你的动作啦！", scene: "forest", goal: "按口令依次指出身体部位",
    story: "咕嘎想学做操。先点亮三张图，再按口令点咕嘎的身体。你也可以跟着做，用手指一指就好。",
    board: "body", steps: [["先指哪里？", "eye hand foot"], ["接着指哪里？", "eye hand foot"]],
    cues: [
      ["Point to your eye. Now your hand.", "eye hand"],
      ["Point to your hand. Now your foot.", "hand foot"], ["Point to your eye. Now your foot.", "eye foot"], ["Point to your foot. Now your hand.", "foot hand"],
      ["First your hand, then your eye.", "hand eye"], ["First your foot, then your eye.", "foot eye"], ["First your eye, then your hand.", "eye hand"]
    ],
    question: "What's this?", say: "指一指自己的身体，再说出来",
    models: { eye: ["It's my eye.", "这是我的眼睛。"], hand: ["It's my hand.", "这是我的手。"], foot: ["It's my foot.", "这是我的脚。"] },
    family: "用英语说一个部位，让家人指给你看。"
  },
  "starter-food": {
    title: "动物野餐会", success: "点心送到啦，谢谢你！", scene: "forest", goal: "听懂谁想吃什么、喝什么",
    story: "做完操，动物朋友们饿了。点一点野餐篮里的食物。听清是谁点的餐，再把吃的或喝的送过去。",
    steps: [["谁在点餐？", "cat dog bird"], ["送哪一样？", "cake rice water"]],
    cues: [
      ["Give the dog some water.", "dog water"],
      ["Give the cat some rice.", "cat rice"], ["Give the bird some water.", "bird water"], ["Give the dog some cake.", "dog cake"],
      ["Some water for the cat, please.", "cat water"], ["Some rice for the dog, please.", "dog rice"], ["Some cake for the bird, please.", "bird cake"]
    ],
    question: "What would you like?", say: "轮到你点餐了，别忘了说 please",
    models: { cake: ["Some cake, please.", "请给我一些蛋糕。"], rice: ["Some rice, please.", "请给我一些米饭。"], water: ["Some water, please.", "请给我一些水。"] },
    family: "你用英语点餐，请家人帮你上菜。"
  },
  "starter-toys": {
    title: "玩具派对", success: "玩具都准备好啦！", scene: "room", goal: "听懂数量和玩具名称",
    story: "咕嘎要办玩具派对！点一点，认认玩具。听小伙伴需要什么玩具，再选出要准备几个。",
    steps: [["哪种玩具？", "ball car doll"], ["需要几个？", "one two three"]],
    cues: [
      ["One ball, please.", "ball one"],
      ["Two cars, please.", "car two"], ["Three balls, please.", "ball three"], ["One doll, please.", "doll one"],
      ["I need two dolls.", "doll two"], ["I need three cars.", "car three"], ["I need two balls.", "ball two"]
    ],
    question: "What do you have?", say: "拿到新玩具啦！告诉朋友你有什么",
    models: { ball: ["I have a ball.", "我有一个球。"], car: ["I have a car.", "我有一辆小汽车。"], doll: ["I have a doll.", "我有一个娃娃。"] },
    family: "说出你有什么玩具，请家人找出它。"
  },
  "beginner-actions": {
    title: "跟着教练动", success: "口令全对，跟着做一遍吧！", scene: "forest", goal: "听懂连续两步和三步动作口令",
    story: "多多教练在操场等你。点亮动作，跟着做一做。听完口令，再按顺序点动作，最后要连做三个哦。",
    steps: [["第一个动作？", "stand sit clap"], ["第二个动作？", "stand sit clap"], ["最后一个动作？", "stand sit clap"]],
    cues: [
      ["Stand up. Sit down.", "stand sit"],
      ["Stand up. Clap your hands.", "stand clap"], ["Clap your hands. Sit down.", "clap sit"], ["Sit down. Stand up.", "sit stand"],
      ["Stand up, clap your hands, then sit down.", "stand clap sit"], ["Sit down, stand up, then clap your hands.", "sit stand clap"], ["Clap your hands, sit down, then stand up.", "clap sit stand"]
    ],
    question: "What should I do?", say: "现在你来当教练，发口令吧",
    models: { stand: ["Stand up!", "站起来！"], sit: ["Sit down!", "坐下！"], clap: ["Clap your hands!", "拍拍手！"] },
    family: "发出英语口令，让家人跟着做。"
  },
  "beginner-food": {
    title: "早餐小厨师", success: "早餐上桌啦！", scene: "room", goal: "听懂两样早餐的上菜顺序",
    story: "运动之后，早餐店开门啦。点亮三样早餐，再听客人先要什么，后要什么，按顺序放上托盘。",
    steps: [["先放哪一样？", "apple milk bread"], ["再放哪一样？", "apple milk bread"]],
    cues: [
      ["First milk, then bread.", "milk bread"],
      ["First an apple, then milk.", "apple milk"], ["First bread, then an apple.", "bread apple"], ["First milk, then an apple.", "milk apple"],
      ["I'd like bread first, then milk.", "bread milk"], ["I'd like an apple first, then bread.", "apple bread"], ["I'd like milk first, then bread.", "milk bread"]
    ],
    question: "What would you like for breakfast?", say: "换你来点一份早餐",
    models: { apple: ["I'd like an apple.", "我想要一个苹果。"], milk: ["I'd like some milk.", "我想要一些牛奶。"], bread: ["I'd like some bread.", "我想要一些面包。"] },
    family: "用英语点一份早餐，请家人帮你找。"
  },
  "beginner-school": {
    title: "上学小帮手", success: "送对地方啦！", scene: "room", goal: "听懂要带的物品和目的地",
    story: "校车快来啦！咕嘎忘了哪些东西要带去学校，哪些要带回家。先点图听一听，再帮他送东西吧。",
    steps: [["要带什么？", "book pen bag"], ["带到哪里？", "school home"]],
    cues: [
      ["Take the bag to school.", "bag school"],
      ["Take the book to school.", "book school"], ["Take the pen home.", "pen home"], ["Take the bag home.", "bag home"],
      ["Bring the pen to school.", "pen school"], ["Bring the book home.", "book home"], ["Bring the bag to school.", "bag school"]
    ],
    question: "What is it?", say: "向同桌介绍图里的东西",
    models: { book: ["It's my book.", "这是我的书。"], pen: ["It's my pen.", "这是我的笔。"], school: ["It's my school.", "这是我的学校。"] },
    family: "用英语介绍一张图，让家人指出来。"
  },
  "beginner-weather": {
    title: "小岛天气台", success: "天气图贴对啦！", scene: "beach", goal: "听懂不同地点的天气",
    story: "天气台收到三地的消息。先学天气，再听播报，找到地点，给它贴上正确的天气图标。",
    steps: [["哪里在播报？", "school home beach"], ["天气怎么样？", "sunny rainy cloudy"]],
    cues: [
      ["It's sunny at the beach.", "beach sunny"],
      ["It's rainy at school.", "school rainy"], ["It's sunny at home.", "home sunny"], ["It's cloudy at the beach.", "beach cloudy"],
      ["At the beach, it's rainy.", "beach rainy"], ["At school, it's sunny.", "school sunny"], ["At home, it's cloudy.", "home cloudy"]
    ],
    question: "What's the weather like?", say: "看天气图，做一次小播报",
    models: { sunny: ["It's sunny today.", "今天是晴天。"], rainy: ["It's rainy today.", "今天下雨。"], cloudy: ["It's cloudy today.", "今天多云。"] },
    family: "你来播报天气，请家人选天气图标。"
  },
  "beginner-day": {
    title: "修好小闹钟", success: "时间顺序排对啦！", scene: "room", goal: "听出一天中活动的先后顺序",
    story: "小闹钟把咕嘎的一天弄乱了。点亮三张图，听一听。再从咕嘎说的第一件事开始，按顺序排好。",
    steps: [["先做什么？", "wake eat sleep"], ["接着呢？", "wake eat sleep"], ["最后呢？", "wake eat sleep"]],
    cues: [
      ["I eat lunch. Then I eat dinner.", "eat eat"],
      ["I eat. Then I sleep.", "eat sleep"], ["I sleep. Then I wake up.", "sleep wake"], ["I wake up. Then I eat breakfast.", "wake eat"],
      ["I wake up, eat, and go to sleep.", "wake eat sleep"], ["I eat, go to sleep, and wake up.", "eat sleep wake"], ["I sleep, wake up, and eat breakfast.", "sleep wake eat"]
    ],
    question: "What do you do?", say: "看图说说你在做什么",
    models: { wake: ["I wake up.", "我醒来了。"], eat: ["I eat breakfast.", "我吃早饭。"], sleep: ["I go to sleep.", "我去睡觉。"] },
    family: "说一句你每天做的事，让家人来猜。"
  },
  "beginner-room": {
    title: "房间寻宝记", success: "找到啦，原来在这里！", scene: "room", goal: "听懂物品在哪件家具上",
    story: "咕嘎找不到东西啦！先认一认家具，再听线索，选出要找的东西，点一点它藏在哪儿。",
    steps: [["要找哪样东西？", "book ball doll"], ["它在哪里？", "bed chair desk"]],
    cues: [
      ["The ball is on the desk.", "ball desk"],
      ["The ball is on the chair.", "ball chair"], ["The doll is on the bed.", "doll bed"], ["The book is on the desk.", "book desk"],
      ["Look on the desk for the doll.", "doll desk"], ["Look on the bed for the ball.", "ball bed"], ["Look on the chair for the book.", "book chair"]
    ],
    question: "Where's the ball?", say: "看看球在哪儿，用英语告诉咕嘎",
    models: { bed: ["It's on the bed.", "它在床上。"], chair: ["It's on the chair.", "它在椅子上。"], desk: ["It's on the desk.", "它在书桌上。"] },
    family: "用英语说球在哪儿，请家人来找。"
  },
  "beginner-feelings": {
    title: "心情照相馆", success: "心情照拍好啦！", scene: "room", goal: "听懂谁在表达怎样的心情",
    story: "三位朋友来拍心情照。点一点，做出同样的表情。听听是谁在说话，帮它配上合适的表情。",
    steps: [["谁在说话？", "rabbit owl dolphin"], ["它是什么心情？", "happy sad tired"]],
    cues: [
      ["I'm Rabbit. I'm happy.", "rabbit happy"],
      ["I'm Owl. I'm tired.", "owl tired"], ["I'm Rabbit. I'm sad.", "rabbit sad"], ["I'm Dolphin. I'm happy.", "dolphin happy"],
      ["Look at Owl. He's happy.", "owl happy"], ["Look at Dolphin. She's sad.", "dolphin sad"], ["Look at Rabbit. He's tired.", "rabbit tired"]
    ],
    question: "How do you feel?", say: "演一演图里的表情，再说出心情",
    models: { happy: ["I feel happy.", "我很开心。"], sad: ["I feel sad.", "我很难过。"], tired: ["I feel tired.", "我很累。"] },
    family: "说出一个心情，让家人做出对应表情。"
  },
  "beginner-nature": {
    title: "小鸟去旅行", success: "小鸟到达终点啦！", scene: "forest", goal: "听指令在自然场景中依次找景物",
    story: "小鸟要去森林旅行。先认一认风景，再听它的飞行路线，按顺序点图，带它飞到终点。",
    board: "nature", steps: [["先飞去哪里？", "tree flower sky"], ["接着去哪里？", "tree flower sky"], ["最后呢？", "tree flower sky"]],
    cues: [
      ["Fly to the tree. Then fly to the flower.", "tree flower"],
      ["Fly to the flower. Then fly to the tree.", "flower tree"], ["Fly up to the sky. Then fly to the flower.", "sky flower"], ["Fly to the tree. Then fly up to the sky.", "tree sky"],
      ["First the sky, then the tree, then the flower.", "sky tree flower"], ["First the flower, then the sky, then the tree.", "flower sky tree"], ["First the tree, then the flower, then the sky.", "tree flower sky"]
    ],
    question: "What can you see?", say: "告诉小鸟，你看到了什么",
    models: { tree: ["I can see a tree.", "我看见一棵树。"], flower: ["I can see a flower.", "我看见一朵花。"], sky: ["I can see the sky.", "我看见天空。"] },
    family: "你用英语描述风景，请家人来找。"
  }
};

if (typeof module !== "undefined") module.exports = { missions };
