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
  "starter-shapes": {
    title: "彩色贴纸坊", success: "新贴纸印好啦！", scene: "room", goal: "听懂图形和颜色，配出贴纸",
    story: "玩具派对还缺几张彩色贴纸。点亮三种形状，再听听客人想要什么。先选形状，再给它涂上颜色吧！",
    steps: [["要哪种形状？", "circle square triangle"], ["涂什么颜色？", "red blue yellow"]],
    cues: [
      ["Make the circle yellow.", "circle yellow"],
      ["Make the circle red.", "circle red"], ["Make the square blue.", "square blue"], ["Make the triangle yellow.", "triangle yellow"],
      ["A blue circle, please.", "circle blue"], ["A yellow square, please.", "square yellow"], ["A red triangle, please.", "triangle red"]
    ],
    question: "What shape is it?", say: "告诉客人，这是什么形状",
    models: { circle: ["It's a circle.", "这是圆形。"], square: ["It's a square.", "这是正方形。"], triangle: ["It's a triangle.", "这是三角形。"] },
    family: "用英语说出贴纸的形状，请家人来找。"
  },
  "starter-clothes": {
    title: "整理小衣橱", success: "衣物找到主人啦！", scene: "room", goal: "听懂衣物是谁的",
    story: "全家准备出门，衣服却混在一起了。点一点，认识三样衣物。听听是谁的，再选出那件衣物。",
    steps: [["这是谁的？", "mom dad baby"], ["是哪样衣物？", "hat shirt socks"]],
    cues: [
      ["These are Mom's socks.", "mom socks"],
      ["This is Mom's hat.", "mom hat"], ["This is Dad's shirt.", "dad shirt"], ["These are the baby's socks.", "baby socks"],
      ["The shirt is Mom's.", "mom shirt"], ["The socks are Dad's.", "dad socks"], ["The hat is the baby's.", "baby hat"]
    ],
    question: "What are you wearing?", say: "假装穿戴好图里的衣物，说一说",
    models: { hat: ["I'm wearing a hat.", "我戴着帽子。"], shirt: ["I'm wearing a shirt.", "我穿着衬衫。"], socks: ["I'm wearing socks.", "我穿着袜子。"] },
    family: "说说你穿戴了什么，请家人找出那张图。"
  },
  "starter-fruit": {
    title: "水果小摊", success: "水果装好啦！", scene: "forest", goal: "听懂要买几个、哪种水果",
    story: "出门路过水果摊，咕嘎来帮忙啦！先点亮三种水果。再听客人的订单，选好数量和水果，看看装得对不对。",
    steps: [["客人要几个？", "one two three"], ["要哪种水果？", "pear banana orange"]],
    cues: [
      ["One orange, please.", "one orange"],
      ["One pear, please.", "one pear"], ["Two bananas, please.", "two banana"], ["Three oranges, please.", "three orange"],
      ["I'd like one banana.", "one banana"], ["I'd like two oranges.", "two orange"], ["I'd like three pears.", "three pear"]
    ],
    question: "What would you like?", say: "现在你来买水果，记得说 please",
    models: { pear: ["A pear, please.", "请给我一个梨。"], banana: ["A banana, please.", "请给我一根香蕉。"], orange: ["An orange, please.", "请给我一个橙子。"] },
    family: "用英语买一种水果，请家人递给你。"
  },
  "starter-travel": {
    title: "动物出游啦", success: "小乘客出发啦！", scene: "beach", goal: "听懂小动物坐哪种交通工具",
    story: "动物朋友们要去旅行啦！点一点，听听三种交通工具的名字。再听车站广播，先找出小乘客，再看它坐了什么车，或是上了船。",
    steps: [["哪位小乘客？", "cat dog bird"], ["它坐的是什么？", "bus train boat"]],
    cues: [
      ["The cat is on the boat.", "cat boat"],
      ["The cat is on the bus.", "cat bus"], ["The dog is on the train.", "dog train"], ["The bird is on the boat.", "bird boat"],
      ["I see a cat on the train.", "cat train"], ["I see a dog on the boat.", "dog boat"], ["I see a bird on the bus.", "bird bus"]
    ],
    question: "How do you get there?", say: "看图告诉朋友，你怎么去",
    models: { bus: ["I go by bus.", "我坐公交车去。"], train: ["I go by train.", "我坐火车去。"], boat: ["I go by boat.", "我坐船去。"] },
    family: "用英语说出你的出行方式，请家人帮你找车或船。"
  },
  "starter-farm": {
    title: "农场点点名", success: "数对啦，大家都到齐了！", scene: "forest", goal: "听出农场动物和四到六的数量",
    story: "咕嘎坐车来到了农场。先点亮三种动物，再听农场主点名。先选哪种动物，再选有几只，最后一起数一数。",
    steps: [["哪种动物？", "cow pig duck"], ["一共有几只？", "four five six"]],
    cues: [
      ["I see five cows.", "cow five"],
      ["I see four cows.", "cow four"], ["I see five pigs.", "pig five"], ["I see six ducks.", "duck six"],
      ["There are six cows.", "cow six"], ["There are four pigs.", "pig four"], ["There are five ducks.", "duck five"]
    ],
    question: "What can you see?", say: "看图说说你在农场看到了什么",
    models: { cow: ["I see a cow.", "我看见一头奶牛。"], pig: ["I see a pig.", "我看见一头小猪。"], duck: ["I see a duck.", "我看见一只鸭子。"] },
    family: "用英语说出你看到的动物，请家人找出来。"
  },
  "starter-garden": {
    title: "菜园丰收啦", success: "蔬菜装进篮子啦！", scene: "forest", goal: "听懂哪只动物收了什么蔬菜",
    story: "农场的菜园丰收啦！奶牛、小猪和鸭子各带了一个篮子。点亮三种蔬菜，再听听谁的篮子里装了什么。",
    steps: [["谁的篮子？", "cow pig duck"], ["装了什么？", "carrot corn tomato"]],
    cues: [
      ["The duck has a tomato.", "duck tomato"],
      ["The cow has some corn.", "cow corn"], ["The pig has a tomato.", "pig tomato"], ["The duck has a carrot.", "duck carrot"],
      ["A carrot for the pig, please.", "pig carrot"], ["A tomato for the cow, please.", "cow tomato"], ["Some corn for the duck, please.", "duck corn"]
    ],
    question: "What do you have?", say: "轮到你收菜了，说说篮子里有什么",
    models: { carrot: ["I have a carrot.", "我有一根胡萝卜。"], corn: ["I have some corn.", "我有一些玉米。"], tomato: ["I have a tomato.", "我有一个西红柿。"] },
    family: "说说你收到了什么，请家人找出这种蔬菜。"
  },
  "starter-table": {
    title: "彩虹餐具店", success: "餐具的颜色配对啦！", scene: "room", goal: "听懂餐具名称和颜色",
    story: "丰收大餐要开饭啦！点一点，认识三样餐具。听咕嘎说需要哪一样，先选餐具，再帮它挑对颜色。",
    steps: [["需要哪样餐具？", "cup bowl spoon"], ["要什么颜色？", "red blue yellow"]],
    cues: [
      ["I need a yellow cup.", "cup yellow"],
      ["I need a blue cup.", "cup blue"], ["I need a red bowl.", "bowl red"], ["I need a yellow spoon.", "spoon yellow"],
      ["The spoon is blue.", "spoon blue"], ["The cup is red.", "cup red"], ["The bowl is yellow.", "bowl yellow"]
    ],
    question: "What do you need?", say: "看着图，向店员说出你需要的餐具",
    models: { cup: ["I need a cup.", "我需要一个杯子。"], bowl: ["I need a bowl.", "我需要一个碗。"], spoon: ["I need a spoon.", "我需要一把勺子。"] },
    family: "你当顾客，用英语请家人拿一样餐具。"
  },
  "starter-sea": {
    title: "海底照相馆", success: "海底照片拍好啦！", scene: "ocean", goal: "按顺序找到两到三位海洋朋友",
    story: "咕嘎带着相机潜到海底啦！先点亮三位海洋朋友。听完指令，按顺序点它们拍照。最后一轮要拍三张哦！",
    board: "sea", steps: [["先拍谁？", "fish crab whale"], ["接着拍谁？", "fish crab whale"], ["最后拍谁？", "fish crab whale"]],
    cues: [
      ["Find the fish, then the crab.", "fish crab"],
      ["Find the crab, then the fish.", "crab fish"], ["Find the fish, then the whale.", "fish whale"], ["Find the whale, then the crab.", "whale crab"],
      ["First the fish, then the crab, then the whale.", "fish crab whale"], ["First the whale, then the fish, then the crab.", "whale fish crab"], ["First the crab, then the whale, then the fish.", "crab whale fish"]
    ],
    question: "What's in the photo?", say: "给朋友介绍你拍到的海洋动物",
    models: { fish: ["It's a fish.", "这是一条鱼。"], crab: ["It's a crab.", "这是一只螃蟹。"], whale: ["It's a whale.", "这是一头鲸。"] },
    family: "用英语描述一张照片，让家人猜猜你拍到了谁。"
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
  },
  "beginner-places": {
    title: "小岛售票员", success: "车船票选对啦！", scene: "beach", goal: "听懂目的地和出行方式",
    story: "小岛售票处开门了！点亮三个地方，再听旅客的计划。先选他们要去的地方，再选车票或船票。",
    steps: [["旅客去哪儿？", "park zoo shop"], ["怎么去？", "bus train boat"]],
    cues: [
      ["Let's go to the park by boat.", "park boat"],
      ["Let's go to the park by bus.", "park bus"], ["Let's go to the zoo by train.", "zoo train"], ["Let's go to the shop by boat.", "shop boat"],
      ["Take the train to the park.", "park train"], ["Take the boat to the zoo.", "zoo boat"], ["Take the bus to the shop.", "shop bus"]
    ],
    question: "Where are we going?", say: "轮到你带路了，说说我们要去哪儿",
    models: { park: ["We're going to the park.", "我们要去公园。"], zoo: ["We're going to the zoo.", "我们要去动物园。"], shop: ["We're going to the shop.", "我们要去商店。"] },
    family: "说出目的地，请家人找出我们要去的地方。"
  },
  "beginner-zoo": {
    title: "动物最爱榜", success: "最爱的水果贴对啦！", scene: "forest", goal: "听懂动物喜欢什么，分清喜欢和不喜欢",
    story: "动物园在做最爱水果榜。点亮三位动物朋友，听听它们喜欢什么水果。最后一关还会说不喜欢什么，仔细听哦！",
    steps: [["说的是谁？", "monkey bear elephant"], ["它喜欢什么？", "pear orange banana"]],
    cues: [
      ["The monkey likes bananas.", "monkey banana"],
      ["The monkey likes pears.", "monkey pear"], ["The bear likes oranges.", "bear orange"], ["The elephant likes bananas.", "elephant banana"],
      ["The monkey likes oranges, not pears.", "monkey orange"], ["The bear doesn't like oranges. It likes bananas.", "bear banana"], ["The elephant likes pears, not bananas.", "elephant pear"]
    ],
    question: "What animals do you like?", say: "看看这张图，试着说你喜欢这种动物",
    models: { monkey: ["I like monkeys.", "我喜欢猴子。"], bear: ["I like bears.", "我喜欢熊。"], elephant: ["I like elephants.", "我喜欢大象。"] },
    family: "说说你喜欢哪种动物，请家人猜图。"
  },
  "beginner-positions": {
    title: "玩具捉迷藏", success: "藏得再好也被你找到啦！", scene: "room", goal: "听懂玩具在盒子里、上面还是下面",
    story: "玩具们和盒子玩起了捉迷藏。先点图看看球藏在哪儿。再听线索，找出玩具，选对它和盒子的位置。",
    steps: [["找哪个玩具？", "ball car doll"], ["它藏在哪儿？", "in on under"]],
    cues: [
      ["The ball is under the box.", "ball under"],
      ["The ball is in the box.", "ball in"], ["The car is on the box.", "car on"], ["The doll is under the box.", "doll under"],
      ["Put the ball on the box.", "ball on"], ["Put the car under the box.", "car under"], ["Put the doll in the box.", "doll in"]
    ],
    question: "Where's the ball?", say: "试试不指图，用英语告诉咕嘎球在哪儿",
    models: { in: ["It's in the box.", "它在盒子里。"], on: ["It's on the box.", "它在盒子上。"], under: ["It's under the box.", "它在盒子下面。"] },
    family: "悄悄选个藏球的地方，用英语告诉家人。"
  },
  "beginner-birthday": {
    title: "生日派对", success: "派对用品送到啦！", scene: "room", goal: "听懂谁需要什么，最后加上数量",
    story: "今天是咕嘎的生日！点亮三样派对用品，再听谁需要什么，帮忙送过去。最后一次别忘了听清数量哦！",
    steps: [["谁需要帮忙？", "rabbit owl dolphin"], ["要送什么？", "balloon candle gift"], ["需要几个？", "one two three"]],
    cues: [
      ["Rabbit needs a gift.", "rabbit gift"],
      ["Rabbit needs a balloon.", "rabbit balloon"], ["Owl needs a candle.", "owl candle"], ["Dolphin needs a gift.", "dolphin gift"],
      ["Give Rabbit two candles.", "rabbit candle two"], ["Give Owl three gifts.", "owl gift three"], ["Give Dolphin one balloon.", "dolphin balloon one"]
    ],
    question: "What do you need?", say: "轮到你布置派对了，说出你需要的东西",
    models: { balloon: ["I need a balloon.", "我需要一个气球。"], candle: ["I need a candle.", "我需要一支蜡烛。"], gift: ["I need a gift.", "我需要一份礼物。"] },
    family: "用英语请家人帮你找一样派对用品。"
  },
  "beginner-lunch": {
    title: "农场小餐厅", success: "厨师收到你的菜单啦！", scene: "room", goal: "听懂菜名和做菜用的蔬菜",
    story: "农场送来了新鲜蔬菜。今天咕嘎当厨师，你来帮忙记菜单。先选客人点的菜，再选做这道菜需要的蔬菜。",
    steps: [["点了哪道菜？", "soup salad pizza"], ["要用哪种蔬菜？", "carrot corn tomato"]],
    cues: [
      ["I'd like corn soup.", "soup corn"],
      ["I'd like tomato soup.", "soup tomato"], ["I'd like carrot salad.", "salad carrot"], ["I'd like corn pizza.", "pizza corn"],
      ["Put a carrot in the soup.", "soup carrot"], ["Put some corn in the salad.", "salad corn"], ["Put a tomato on the pizza.", "pizza tomato"]
    ],
    question: "What would you like for lunch?", say: "现在你是客人，试着点一份午餐",
    models: { soup: ["I'd like some soup.", "我想要一些汤。"], salad: ["I'd like some salad.", "我想要一些沙拉。"], pizza: ["I'd like some pizza.", "我想要一些披萨。"] },
    family: "用英语点一道菜，请家人当服务员来上菜。"
  },
  "beginner-sports": {
    title: "运动会报名", success: "会和不会，你都听清啦！", scene: "forest", goal: "区分能做和还不会做的动作",
    story: "小岛运动会开始报名啦！点亮三个动作，听一听。每位选手都会说两件事，先选他会的，再选他还不会的。注意听，顺序会变哦！",
    steps: [["选手会做什么？", "run jump swim"], ["还不会做什么？", "run jump swim"]],
    cues: [
      ["I can jump, but I can't swim yet.", "jump swim"],
      ["I can run. I can't swim.", "run swim"], ["I can jump. I can't run.", "jump run"], ["I can swim. I can't jump.", "swim jump"],
      ["I can't jump, but I can run.", "run jump"], ["I can't swim, but I can jump.", "jump swim"], ["I can't run, but I can swim.", "swim run"]
    ],
    question: "What can you do?", say: "假装你是图中的选手，说说你会什么",
    models: { run: ["I can run.", "我会跑步。"], jump: ["I can jump.", "我会跳。"], swim: ["I can swim.", "我会游泳。"] },
    family: "说一个你会做的动作，请家人找出对应的图。"
  },
  "beginner-hobbies": {
    title: "兴趣小队", success: "活动地点记对啦！", scene: "forest", goal: "听懂喜欢做的事和活动地点",
    story: "放学啦！朋友们想去不同的地方做喜欢的事。点亮三种活动，再听他们的计划，先选做什么，再选在哪里。",
    steps: [["喜欢做什么？", "paint sing dance"], ["在哪里？", "home school park"]],
    cues: [
      ["I like to sing at school.", "sing school"],
      ["I like to paint in the park.", "paint park"], ["I like to sing at home.", "sing home"], ["I like to dance at school.", "dance school"],
      ["At school, I like to paint.", "paint school"], ["In the park, I like to sing.", "sing park"], ["At home, I like to dance.", "dance home"]
    ],
    question: "What do you like to do?", say: "看图说一句，再说说你自己的爱好",
    models: { paint: ["I like to paint.", "我喜欢画画。"], sing: ["I like to sing.", "我喜欢唱歌。"], dance: ["I like to dance.", "我喜欢跳舞。"] },
    family: "用英语说出一项爱好，让家人做动作或选图。"
  },
  "beginner-directions": {
    title: "小船寻宝记", success: "小船到达藏宝点啦！", scene: "beach", goal: "听懂向左、向右、向上，按路线移动小船",
    story: "海上藏着宝物！点亮三个箭头，听听方向。小船从海图下方出发，每按一次走一格。先听完指令，再指挥小船寻宝吧！",
    steps: [["第一步往哪儿？", "left right up"], ["下一步呢？", "left right up"], ["最后一步呢？", "left right up"]],
    cues: [
      ["Go up. Then go left.", "up left"],
      ["Go left. Then go up.", "left up"], ["Go up. Then go right.", "up right"], ["Go right. Then go up.", "right up"],
      ["Go left, then up, then left again.", "left up left"], ["Go right, then up, then right again.", "right up right"], ["Go up, then left, then up again.", "up left up"]
    ],
    question: "Which way should I go?", say: "你来当船长，告诉咕嘎往哪儿走",
    models: { left: ["Go left.", "向左走。"], right: ["Go right.", "向右走。"], up: ["Go up.", "向上走。"] },
    family: "用英语发出方向指令，请家人找出箭头。"
  }
};

if (typeof module !== "undefined") module.exports = { missions };
