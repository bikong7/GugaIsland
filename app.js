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
      { id: 8, title: "My Toys", subtitle: "玩具派对", reward: 4, mission: "starter-toys", art: "🧸", words: [{ word: "ball", meaning: "球", art: "⚽" }, { word: "car", meaning: "小汽车", art: "🚗" }, { word: "doll", meaning: "娃娃", art: "🪆" }] },
      { id: 9, title: "Shapes", subtitle: "彩色贴纸坊", reward: 3, mission: "starter-shapes", art: "🔷", words: [{ word: "circle", meaning: "圆形", art: sticker("circle") }, { word: "square", meaning: "正方形", art: sticker("square") }, { word: "triangle", meaning: "三角形", art: sticker("triangle") }] },
      { id: 10, title: "Clothes", subtitle: "整理小衣橱", reward: 3, mission: "starter-clothes", art: "👚", words: [{ word: "hat", meaning: "帽子", art: "👒" }, { word: "shirt", meaning: "衬衫", art: "👕" }, { word: "socks", meaning: "袜子", art: "🧦" }] },
      { id: 11, title: "Fruit", subtitle: "水果小摊", reward: 3, mission: "starter-fruit", art: "🧺", words: [{ word: "pear", meaning: "梨", art: "🍐" }, { word: "banana", meaning: "香蕉", art: "🍌" }, { word: "orange", meaning: "橙子", art: "🍊" }] },
      { id: 12, title: "Travel", subtitle: "动物出游啦", reward: 4, mission: "starter-travel", art: "🚏", words: [{ word: "bus", meaning: "公交车", art: "🚌" }, { word: "train", meaning: "火车", art: "🚂" }, { word: "boat", meaning: "小船", art: "⛵" }] },
      { id: 13, title: "On the Farm", subtitle: "农场点点名", reward: 3, mission: "starter-farm", art: "🚜", words: [{ word: "cow", meaning: "奶牛", art: "🐮" }, { word: "pig", meaning: "小猪", art: "🐷" }, { word: "duck", meaning: "鸭子", art: "🦆" }] },
      { id: 14, title: "Veggies", subtitle: "菜园丰收啦", reward: 3, mission: "starter-garden", art: "🌽", words: [{ word: "carrot", meaning: "胡萝卜", art: "🥕" }, { word: "corn", meaning: "玉米", art: "🌽" }, { word: "tomato", meaning: "西红柿", art: "🍅" }] },
      { id: 15, title: "Tableware", subtitle: "彩虹餐具店", reward: 3, mission: "starter-table", art: "🥣", words: [{ word: "cup", meaning: "杯子", art: tableware("cup") }, { word: "bowl", meaning: "碗", art: tableware("bowl") }, { word: "spoon", meaning: "勺子", art: tableware("spoon") }] },
      { id: 16, title: "Sea Life", subtitle: "海底照相馆", reward: 4, mission: "starter-sea", art: "🐳", words: [{ word: "fish", meaning: "鱼", art: "🐠" }, { word: "crab", meaning: "螃蟹", art: "🦀" }, { word: "whale", meaning: "鲸", art: "🐋" }] },
      { id: 17, title: "More Colors", subtitle: "海边彩旗队", reward: 3, mission: "starter-flags", art: "🚩", words: [{ word: "green", meaning: "绿色", art: flag("green") }, { word: "pink", meaning: "粉色", art: flag("pink") }, { word: "purple", meaning: "紫色", art: flag("purple") }] },
      { id: 18, title: "Tiny Pals", subtitle: "草丛观察员", reward: 3, mission: "starter-tiny", art: "🔎", words: [{ word: "ant", meaning: "蚂蚁", art: "🐜" }, { word: "bee", meaning: "蜜蜂", art: "🐝" }, { word: "snail", meaning: "蜗牛", art: "🐌" }] },
      { id: 19, title: "Camping", subtitle: "露营装备站", reward: 3, mission: "starter-camp", art: "⛺", words: [{ word: "tent", meaning: "帐篷", art: illustration("tent") }, { word: "map", meaning: "地图", art: "🗺️" }, { word: "lamp", meaning: "灯", art: illustration("lamp") }] },
      { id: 20, title: "Night Sky", subtitle: "星空观测站", reward: 4, mission: "starter-sky", art: "🔭", words: [{ word: "moon", meaning: "月亮", art: "🌙" }, { word: "star", meaning: "星星", art: "⭐" }, { word: "rocket", meaning: "火箭", art: "🚀" }] },
      { id: 21, title: "Stationery", subtitle: "装好文具盒", reward: 3, mission: "starter-supplies", art: "✏️", words: [{ word: "pencil", meaning: "铅笔", art: "✏️" }, { word: "ruler", meaning: "尺子", art: "📏" }, { word: "eraser", meaning: "橡皮", art: illustration("eraser") }] },
      { id: 22, title: "Paper Art", subtitle: "手工小课堂", reward: 3, mission: "starter-crafts", art: "✂️", words: [{ word: "cut", meaning: "剪", art: "✂️" }, { word: "fold", meaning: "折", art: illustration("fold") }, { word: "glue", meaning: "粘", art: illustration("glue") }] },
      { id: 23, title: "My Face", subtitle: "机器人醒醒", reward: 3, mission: "starter-face", art: "🤖", words: [{ word: "ear", meaning: "耳朵", art: "👂" }, { word: "nose", meaning: "鼻子", art: "👃" }, { word: "mouth", meaning: "嘴巴", art: "👄" }] },
      { id: 24, title: "Art Show", subtitle: "彩纸作品展", reward: 4, mission: "starter-show", art: "🪁", words: [{ word: "kite", meaning: "风筝", art: paperArt("kite") }, { word: "crown", meaning: "王冠", art: paperArt("crown") }, { word: "robot", meaning: "机器人", art: paperArt("robot") }] }
    ],
    questions: [
      { prompt: "听一听，找出 cat", chinese: "小猫在哪里？", answer: "cat", options: [{ label: "cat", art: "🐱" }, { label: "dog", art: "🐶" }, { label: "bird", art: "🐦" }] },
      { prompt: "听一听，找出 blue", chinese: "蓝色是哪一个？", answer: "blue", options: [{ label: "red", art: "🔴" }, { label: "blue", art: "🔵" }, { label: "yellow", art: "🟡" }] },
      { prompt: "听一听，找出 mom", chinese: "妈妈是哪一个？", answer: "mom", options: [{ label: "dad", art: "👨" }, { label: "mom", art: "👩" }, { label: "baby", art: "👶" }] },
      { prompt: "听一听，找出 three", chinese: "数字 3 是哪一个？", answer: "three", options: [{ label: "one", art: "1️⃣" }, { label: "three", art: "3️⃣" }, { label: "two", art: "2️⃣" }] },
      { prompt: "听一听，找出 eye", chinese: "眼睛是哪一个？", answer: "eye", options: [{ label: "hand", art: "✋" }, { label: "foot", art: "🦶" }, { label: "eye", art: "👀" }] },
      { prompt: "听一听，找出 ball", chinese: "球是哪一个？", answer: "ball", options: [{ label: "doll", art: "🪆" }, { label: "ball", art: "⚽" }, { label: "car", art: "🚗" }] },
      { prompt: "听一听，找出 square", chinese: "听一听，是哪种形状？", answer: "square", options: [{ label: "circle", art: sticker("circle") }, { label: "square", art: sticker("square") }, { label: "triangle", art: sticker("triangle") }] },
      { prompt: "听一听，找出 socks", chinese: "听一听，是哪样衣物？", answer: "socks", options: [{ label: "socks", art: "🧦" }, { label: "hat", art: "👒" }, { label: "shirt", art: "👕" }] },
      { prompt: "听一听，找出 pear", chinese: "听一听，买哪种水果？", answer: "pear", options: [{ label: "banana", art: "🍌" }, { label: "orange", art: "🍊" }, { label: "pear", art: "🍐" }] },
      { prompt: "听一听，找出 train", chinese: "听一听，怎么去？", answer: "train", options: [{ label: "boat", art: "⛵" }, { label: "train", art: "🚂" }, { label: "bus", art: "🚌" }] },
      { prompt: "听一听，找出 duck", chinese: "听一听，谁在农场里？", answer: "duck", options: [{ label: "duck", art: "🦆" }, { label: "pig", art: "🐷" }, { label: "cow", art: "🐮" }] },
      { prompt: "听一听，找出 carrot", chinese: "听一听，收到了什么菜？", answer: "carrot", options: [{ label: "corn", art: "🌽" }, { label: "tomato", art: "🍅" }, { label: "carrot", art: "🥕" }] },
      { prompt: "听一听，找出 spoon", chinese: "听一听，要拿哪样餐具？", answer: "spoon", options: [{ label: "bowl", art: tableware("bowl") }, { label: "spoon", art: tableware("spoon") }, { label: "cup", art: tableware("cup") }] },
      { prompt: "听一听，找出 whale", chinese: "听一听，拍到谁了？", answer: "whale", options: [{ label: "fish", art: "🐠" }, { label: "crab", art: "🦀" }, { label: "whale", art: "🐋" }] },
      { prompt: "听一听，找出 purple", chinese: "听一听，要哪面旗子？", answer: "purple", options: [{ label: "pink", art: flag("pink") }, { label: "purple", art: flag("purple") }, { label: "green", art: flag("green") }] },
      { prompt: "听一听，找出 snail", chinese: "听一听，草丛里有谁？", answer: "snail", options: [{ label: "snail", art: "🐌" }, { label: "ant", art: "🐜" }, { label: "bee", art: "🐝" }] },
      { prompt: "听一听，找出 lamp", chinese: "听一听，露营要带什么？", answer: "lamp", options: [{ label: "map", art: "🗺️" }, { label: "tent", art: illustration("tent") }, { label: "lamp", art: illustration("lamp") }] },
      { prompt: "听一听，找出 moon", chinese: "听一听，夜空里有什么？", answer: "moon", options: [{ label: "star", art: "⭐" }, { label: "moon", art: "🌙" }, { label: "rocket", art: "🚀" }] },
      { prompt: "听一听，找出 eraser", chinese: "听一听，装进哪样文具？", answer: "eraser", options: [{ label: "ruler", art: "📏" }, { label: "pencil", art: "✏️" }, { label: "eraser", art: illustration("eraser") }] },
      { prompt: "听一听，找出 fold", chinese: "听一听，纸片怎么做？", answer: "fold", options: [{ label: "fold", art: illustration("fold") }, { label: "glue", art: illustration("glue") }, { label: "cut", art: "✂️" }] },
      { prompt: "听一听，找出 mouth", chinese: "听一听，指一指哪里？", answer: "mouth", options: [{ label: "ear", art: "👂" }, { label: "mouth", art: "👄" }, { label: "nose", art: "👃" }] },
      { prompt: "听一听，找出 crown", chinese: "听一听，展示哪件作品？", answer: "crown", options: [{ label: "crown", art: paperArt("crown") }, { label: "robot", art: paperArt("robot") }, { label: "kite", art: paperArt("kite") }] }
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
      { id: 8, title: "Nature", subtitle: "小鸟去旅行", reward: 4, mission: "beginner-nature", art: "🌳", words: [{ word: "tree", meaning: "树", art: "🌳" }, { word: "flower", meaning: "花", art: "🌸" }, { word: "sky", meaning: "天空", art: "🌤️" }] },
      { id: 9, title: "Places", subtitle: "小岛售票员", reward: 3, mission: "beginner-places", art: "🎟️", words: [{ word: "park", meaning: "公园", art: illustration("park") }, { word: "zoo", meaning: "动物园", art: illustration("zoo") }, { word: "shop", meaning: "商店", art: illustration("shop") }] },
      { id: 10, title: "At the Zoo", subtitle: "动物最爱榜", reward: 3, mission: "beginner-zoo", art: "🦁", words: [{ word: "monkey", meaning: "猴子", art: "🐵" }, { word: "bear", meaning: "熊", art: "🐻" }, { word: "elephant", meaning: "大象", art: "🐘" }] },
      { id: 11, title: "Where Is It?", subtitle: "玩具捉迷藏", reward: 3, mission: "beginner-positions", art: "📦", words: [{ word: "in", meaning: "在里面", art: boxPicture("in") }, { word: "on", meaning: "在上面", art: boxPicture("on") }, { word: "under", meaning: "在下面", art: boxPicture("under") }] },
      { id: 12, title: "Birthday", subtitle: "生日派对", reward: 4, mission: "beginner-birthday", art: "🎂", words: [{ word: "balloon", meaning: "气球", art: "🎈" }, { word: "candle", meaning: "蜡烛", art: "🕯️" }, { word: "gift", meaning: "礼物", art: "🎁" }] },
      { id: 13, title: "Lunch", subtitle: "农场小餐厅", reward: 3, mission: "beginner-lunch", art: "🍴", words: [{ word: "soup", meaning: "汤", art: "🍲" }, { word: "salad", meaning: "沙拉", art: "🥗" }, { word: "pizza", meaning: "披萨", art: "🍕" }] },
      { id: 14, title: "I Can!", subtitle: "运动会报名", reward: 3, mission: "beginner-sports", art: "🏅", words: [{ word: "run", meaning: "跑步", art: "🏃" }, { word: "jump", meaning: "跳跃", art: illustration("jump") }, { word: "swim", meaning: "游泳", art: "🏊" }] },
      { id: 15, title: "Hobbies", subtitle: "兴趣小队", reward: 3, mission: "beginner-hobbies", art: "🎨", words: [{ word: "paint", meaning: "画画", art: "🎨" }, { word: "sing", meaning: "唱歌", art: "🎤" }, { word: "dance", meaning: "跳舞", art: "💃" }] },
      { id: 16, title: "Directions", subtitle: "小船寻宝记", reward: 4, mission: "beginner-directions", art: "🧭", words: [{ word: "left", meaning: "向左", art: "⬅️" }, { word: "right", meaning: "向右", art: "➡️" }, { word: "up", meaning: "向上", art: "⬆️" }] },
      { id: 17, title: "Camp Day", subtitle: "营地的一天", reward: 3, mission: "beginner-dayparts", art: "🌄", words: [{ word: "morning", meaning: "早上", art: campSky("morning") }, { word: "afternoon", meaning: "下午", art: campSky("afternoon") }, { word: "night", meaning: "夜里", art: campSky("night") }] },
      { id: 18, title: "What Time?", subtitle: "整点出发啦", reward: 3, mission: "beginner-clock", art: "⏰", words: [{ word: "pack", meaning: "收拾行李", art: illustration("pack") }, { word: "cook", meaning: "做饭", art: "🍳" }, { word: "hike", meaning: "徒步", art: illustration("hike") }] },
      { id: 19, title: "Hide & Seek", subtitle: "帐篷躲猫猫", reward: 3, mission: "beginner-hide", art: "🐰", words: [{ word: "beside", meaning: "在旁边", art: hidingSpot("beside") }, { word: "behind", meaning: "在后面", art: hidingSpot("behind") }, { word: "between", meaning: "在两者之间", art: hidingSpot("between") }] },
      { id: 20, title: "Space Mail", subtitle: "星际快递站", reward: 4, mission: "beginner-space", art: "🚀", words: [{ word: "Earth", meaning: "地球", art: "🌍" }, { word: "Mars", meaning: "火星", art: illustration("mars") }, { word: "Saturn", meaning: "土星", art: "🪐" }] },
      { id: 21, title: "At School", subtitle: "校园失物招领", reward: 3, mission: "beginner-campus", art: "🏫", words: [{ word: "classroom", meaning: "教室", art: illustration("classroom") }, { word: "gym", meaning: "体育馆", art: illustration("gym") }, { word: "library", meaning: "图书馆", art: illustration("library") }] },
      { id: 22, title: "Sizes", subtitle: "作品订制铺", reward: 3, mission: "beginner-sizes", art: "📐", words: [{ word: "small", meaning: "小号", art: sizeSample("small") }, { word: "medium", meaning: "中号", art: sizeSample("medium") }, { word: "large", meaning: "大号", art: sizeSample("large") }] },
      { id: 23, title: "The Race", subtitle: "小岛颁奖台", reward: 3, mission: "beginner-race", art: "🏆", words: [{ word: "first", meaning: "第一名", art: "🥇" }, { word: "second", meaning: "第二名", art: "🥈" }, { word: "third", meaning: "第三名", art: "🥉" }] },
      { id: 24, title: "School Fair", subtitle: "校园义卖会", reward: 4, mission: "beginner-fair", art: "🛍️", words: [{ word: "badge", meaning: "徽章", art: illustration("badge") }, { word: "card", meaning: "贺卡", art: illustration("card") }, { word: "sticker", meaning: "贴纸", art: illustration("sticker") }] }
    ],
    questions: [
      { prompt: "听一听，找出 stand", chinese: "站起来是哪一个？", answer: "stand", options: [{ label: "stand", art: "🙆" }, { label: "sit", art: "🧘" }, { label: "clap", art: "👏" }] },
      { prompt: "听一听，找出 apple", chinese: "苹果是哪一个？", answer: "apple", options: [{ label: "apple", art: "🍎" }, { label: "milk", art: "🥛" }, { label: "bread", art: "🍞" }] },
      { prompt: "听一听，找出 book", chinese: "书是哪一个？", answer: "book", options: [{ label: "book", art: "📖" }, { label: "pen", art: "🖊️" }, { label: "school", art: "🏫" }] },
      { prompt: "听一听，找出 sunny", chinese: "晴天是哪一个？", answer: "sunny", options: [{ label: "rainy", art: "🌧️" }, { label: "cloudy", art: "☁️" }, { label: "sunny", art: "☀️" }] },
      { prompt: "听一听，找出 happy", chinese: "开心是哪一个表情？", answer: "happy", options: [{ label: "sad", art: "😢" }, { label: "happy", art: "😄" }, { label: "tired", art: "🥱" }] },
      { prompt: "听一听，找出 tree", chinese: "树是哪一个？", answer: "tree", options: [{ label: "sky", art: "🌤️" }, { label: "flower", art: "🌸" }, { label: "tree", art: "🌳" }] },
      { prompt: "听一听，找出 park", chinese: "听一听，去哪儿？", answer: "park", options: [{ label: "shop", art: illustration("shop") }, { label: "park", art: illustration("park") }, { label: "zoo", art: illustration("zoo") }] },
      { prompt: "听一听，找出 monkey", chinese: "听一听，是哪种动物？", answer: "monkey", options: [{ label: "bear", art: "🐻" }, { label: "elephant", art: "🐘" }, { label: "monkey", art: "🐵" }] },
      { prompt: "听一听，找出 under", chinese: "听一听，球在哪里？", answer: "under", options: [{ label: "under", art: boxPicture("under") }, { label: "on", art: boxPicture("on") }, { label: "in", art: boxPicture("in") }] },
      { prompt: "听一听，找出 balloon", chinese: "听一听，派对需要什么？", answer: "balloon", options: [{ label: "gift", art: "🎁" }, { label: "balloon", art: "🎈" }, { label: "candle", art: "🕯️" }] },
      { prompt: "听一听，找出 soup", chinese: "听一听，午餐点了什么？", answer: "soup", options: [{ label: "salad", art: "🥗" }, { label: "pizza", art: "🍕" }, { label: "soup", art: "🍲" }] },
      { prompt: "听一听，找出 jump", chinese: "听一听，做哪个动作？", answer: "jump", options: [{ label: "jump", art: illustration("jump") }, { label: "run", art: "🏃" }, { label: "swim", art: "🏊" }] },
      { prompt: "听一听，找出 sing", chinese: "听一听，喜欢做什么？", answer: "sing", options: [{ label: "dance", art: "💃" }, { label: "sing", art: "🎤" }, { label: "paint", art: "🎨" }] },
      { prompt: "听一听，找出 left", chinese: "听一听，小船往哪儿走？", answer: "left", options: [{ label: "up", art: "⬆️" }, { label: "right", art: "➡️" }, { label: "left", art: "⬅️" }] },
      { prompt: "听一听，找出 afternoon", chinese: "听一听，什么时候出发？", answer: "afternoon", options: [{ label: "morning", art: campSky("morning") }, { label: "afternoon", art: campSky("afternoon") }, { label: "night", art: campSky("night") }] },
      { prompt: "听一听，找出 hike", chinese: "听一听，明早要做什么？", answer: "hike", options: [{ label: "cook", art: "🍳" }, { label: "pack", art: illustration("pack") }, { label: "hike", art: illustration("hike") }] },
      { prompt: "听一听，找出 behind", chinese: "听一听，兔兔躲在哪儿？", answer: "behind", options: [{ label: "behind", art: hidingSpot("behind") }, { label: "between", art: hidingSpot("between") }, { label: "beside", art: hidingSpot("beside") }] },
      { prompt: "听一听，找出 Mars", chinese: "听一听，飞往哪颗行星？", answer: "Mars", options: [{ label: "Saturn", art: "🪐" }, { label: "Mars", art: illustration("mars") }, { label: "Earth", art: "🌍" }] },
      { prompt: "听一听，找出 library", chinese: "听一听，去哪里领文具？", answer: "library", options: [{ label: "gym", art: illustration("gym") }, { label: "classroom", art: illustration("classroom") }, { label: "library", art: illustration("library") }] },
      { prompt: "听一听，找出 medium", chinese: "听一听，顾客要多大的？", answer: "medium", options: [{ label: "medium", art: sizeSample("medium") }, { label: "large", art: sizeSample("large") }, { label: "small", art: sizeSample("small") }] },
      { prompt: "听一听，找出 third", chinese: "听一听，得了第几名？", answer: "third", options: [{ label: "second", art: "🥈" }, { label: "first", art: "🥇" }, { label: "third", art: "🥉" }] },
      { prompt: "听一听，找出 badge", chinese: "听一听，买哪样纪念品？", answer: "badge", options: [{ label: "sticker", art: illustration("sticker") }, { label: "badge", art: illustration("badge") }, { label: "card", art: illustration("card") }] }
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

function sticker(shape, color = "teal") {
  return `<span class="sticker ${shape} ink-${color}"></span>`;
}

function paperArt(item, color = "teal") {
  const fill = { teal: "#15ac9c", red: "#f74e54", blue: "#3081ed", yellow: "#ffd428" }[color];
  const designs = {
    kite: `<path d="M48 72q-28 25 4 23t33-10" fill="none" stroke="#26516e" stroke-width="4"/>
      <path d="M48 3 89 30 48 80 7 30Z"/><path d="M48 3v27H7ZM48 80V30h41Z" fill="#182e532e"/>
      <path d="M48 5v71M10 30h76" stroke="#fff9" stroke-width="3"/><path d="M58 85l22 13V82l-22 16Z"/>`,
    crown: `<path d="M5 22l24 21 21-30 21 30 24-21-11 61H16Z"/>
      <path d="M17 69h66" stroke="#fff8" stroke-width="6"/><path d="M50 35l10 12-10 12-10-12Z" fill="#fff"/>
      <circle cx="6" cy="22" r="5"/><circle cx="94" cy="22" r="5"/><circle cx="50" cy="12" r="6"/>`,
    robot: `<path d="M50 8v21M5 46v20m90-20v20" stroke="#26486b" stroke-width="8" stroke-linecap="round"/>
      <circle cx="50" cy="9" r="8"/><rect x="9" y="23" width="82" height="66" rx="17"/>
      <g fill="#193954"><circle cx="32" cy="49" r="7"/><circle cx="68" cy="49" r="7"/></g>
      <path d="M35 66q15 16 30 0" fill="none" stroke="white" stroke-width="6" stroke-linecap="round"/>`
  };
  return `<svg class="paper-art" viewBox="0 0 100 100" fill="${fill}" aria-hidden="true">${designs[item]}</svg>`;
}

function sizeSample(size, item = "kite") {
  return `<span class="size-sample ${size}">${paperArt(item)}</span>`;
}

function flag(color) {
  return `<svg class="camp-icon ${color}" viewBox="0 0 100 100" aria-hidden="true">
    <path d="M17 11v81" stroke="#30516b" stroke-width="7" stroke-linecap="round"/>
    <path fill="currentColor" d="M20 15C45 0 61 31 92 14v46C61 77 45 46 20 61Z"/>
    <circle cx="17" cy="10" r="7" fill="#f6b634"/></svg>`;
}

function rocket(color) {
  return `<svg class="camp-icon ${color}" viewBox="0 0 100 100" aria-hidden="true">
    <g transform="rotate(40 50 50)"><path fill="#ff993a" d="M38 73Q37 88 50 100 63 88 62 73Z"/>
    <path fill="#355172" d="M37 43Q14 52 18 85l21-16h22l21 16Q86 52 63 43Z"/>
    <path fill="currentColor" d="M50 1Q18 25 34 75h32Q82 25 50 1"/>
    <circle cx="50" cy="36" r="11" fill="#205388" stroke="white" stroke-width="4"/>
    <path stroke="#ffffffa0" stroke-width="5" d="M34 63h32"/></g></svg>`;
}

function campSky(time) {
  const sky = { morning: "#ffb16a", afternoon: "#60c9f4", night: "#353579" }[time];
  return `<svg class="camp-icon" viewBox="0 0 100 100" aria-hidden="true">
    <rect width="100" height="100" rx="20" fill="${sky}"/>
    ${time === "night" ? '<path fill="#fff2ac" d="M63 12a23 23 0 1 0 18 32Q53 45 63 12M22 19l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z"/>' :
      `<circle cx="50" cy="${time === "morning" ? 68 : 29}" r="22" fill="#ffeb59" stroke="#fff4ad" stroke-width="4"/>`}
    <path fill="#238777" d="M0 59Q32 57 72 82L89 98H18Q0 97 0 80Z"/>
    <path fill="${time === "night" ? "#14605e" : "#75bf56"}" d="M100 58Q64 59 13 98L20 100H80Q100 100 100 80Z"/>
  </svg>`;
}

function hidingSpot(position, friend = "🐰") {
  return `<span class="hideout ${position}"><span>${friend}</span></span>`;
}

function clockFace(hour) {
  return `<svg class="camp-icon" viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="45" r="40" fill="#fff" stroke="#158a83" stroke-width="8"/>
    <path d="M50 45V13" stroke="#224669" stroke-width="6" stroke-linecap="round"/>
    <path d="M50 45V23" transform="rotate(${hour * 30} 50 45)" stroke="#f26848" stroke-width="8" stroke-linecap="round"/>
    <rect x="13" y="70" width="74" height="30" rx="10" fill="#224669"/>
    <text x="50" y="94" text-anchor="middle" font-size="26" fill="white">${hour}:00</text></svg>`;
}

function tableware(item, color = "teal") {
  const fill = { teal: "#15ac9c", red: "#f74e54", blue: "#3081ed", yellow: "#ffd428" }[color];
  const shapes = {
    cup: `<path d="M68 30h9a15 15 0 0 1 0 30H66" fill="none" stroke="${fill}" stroke-width="10"/>
      <path d="M9 22h65l-5 46q-2 14-15 14H29Q16 82 14 68Z"/><ellipse cx="41.5" cy="22" rx="32.5" ry="9"/>
      <ellipse cx="41.5" cy="22" rx="26" ry="5" fill="#16374d55"/><path d="M21 37l3 25"/>`,
    bowl: `<rect x="28" y="74" width="44" height="9" rx="4"/><path d="M3 34h94a47 47 0 0 1-94 0"/>
      <ellipse cx="50" cy="34" rx="47" ry="13"/><ellipse cx="50" cy="34" rx="39" ry="8" fill="#16374d55"/><path d="M18 48q4 11 17 17"/>`,
    spoon: `<g transform="rotate(38 50 50)"><path d="M45 42h10l3 48a8 8 0 0 1-16 0Z"/>
      <ellipse cx="50" cy="25" rx="19" ry="24"/><ellipse cx="50" cy="25" rx="14" ry="18" fill="#16374d33"/><path d="M42 24q0-6 6-11"/></g>`
  };
  return `<svg class="tableware" viewBox="0 0 100 100" fill="${fill}" aria-hidden="true">${shapes[item]}</svg>`;
}

function boxPicture(position, toy = "⚽") {
  const y = { in: 64, on: 44, under: 91 }[position];
  return `<svg class="toy-box" viewBox="0 0 100 100" aria-hidden="true">
    ${position === "in" ? '<rect x="9" y="29" width="82" height="47" rx="9" fill="#91532d" stroke="#eea348" stroke-width="5"/>' : ""}
    <text x="50" y="${y}" text-anchor="middle" font-size="43" font-weight="400">${toy}</text>
    <g transform="translate(0 ${position === "under" ? 4 : 50})">
      <rect x="9" width="82" height="44" rx="6" fill="#e48b3a"/>
      <rect x="5" width="90" height="12" rx="4" fill="#ffc460"/>
      <path d="M41 0h18v22l-9-4-9 4z" fill="#fff2c9"/>
    </g>
  </svg>`;
}

function illustration(key) {
  return `<img src="images/${key}.svg" alt="" />`;
}

function picture(key, script) {
  if (script === missions["beginner-clock"] && ["seven", "eight", "nine"].includes(key)) return clockFace(pictureWords[key].art);
  if (script === missions["beginner-space"] && ["green", "pink", "purple"].includes(key)) return rocket(key);
  if (script === missions["beginner-fair"] && ["four", "five", "six"].includes(key)) {
    return `<span class="coins">${"<span></span>".repeat(Number(pictureWords[key].art))}</span>`;
  }
  if (["desk", "mom", "dad"].includes(key)) return illustration(key);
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
  const [first, second, third] = view.picked;
  const a = picture(first, missions[id]);
  const b = second ? picture(second, missions[id]) : "";
  switch (id) {
    case "starter-animals":
      return `<span class="dressed">${a}<i class="scarf ink-${second}"></i></span>`;
    case "starter-numbers":
      return `<span class="shell-group">${(view.round === 4 ? "⭐" : "🐚").repeat(Number(a))}</span>`;
    case "starter-toys":
      return `<span class="toy-set">${a.repeat(Number(b))}</span>`;
    case "starter-shapes":
      return sticker(first, second);
    case "starter-fruit":
      return `<span class="tray">${b.repeat(Number(a))}</span>`;
    case "starter-farm":
      return `<span class="herd">${`<span>${a}</span>`.repeat(Number(b))}</span>`;
    case "starter-tiny":
      return `<span class="herd tiny-pals">${`<span>${b}</span>`.repeat(Number(a))}</span>`;
    case "starter-supplies":
      return `<span class="friends-pair pencil-case">${b.repeat(Number(a))}</span>`;
    case "starter-show":
      return `<span class="toy-set">${paperArt(first, second).repeat(third ? Number(picture(third)) : 1)}</span>`;
    case "beginner-sizes":
      return sizeSample(second, first);
    case "beginner-race":
      return `<span class="podium">${["second", "first", "third"].map(place =>
        `<span class="${place}">${place === second ? a : ""}<b>${picture(place)}</b></span>`).join("")}</span>`;
    case "beginner-fair":
      return `<span class="delivery">${a} ${b}${third ? `<small>→ ${picture(third)}</small>` : ""}</span>`;
    case "beginner-hide":
      return hidingSpot(second, a);
    case "beginner-space":
      return `<span class="delivery">${a} → ${b}${third ? `<small>${"🎁".repeat(Number(picture(third)))}</small>` : ""}</span>`;
    case "starter-garden":
      return `<span class="friends-pair">${a}🧺${b}</span>`;
    case "starter-table":
      return tableware(first, second);
    case "beginner-sports":
      return `<span class="slot can">${a}</span><span class="slot cannot">${b}</span>`;
    case "beginner-zoo":
      return `<span class="friends-pair">${a}❤️${b}</span>`;
    case "beginner-positions":
      return boxPicture(second, a);
    case "beginner-birthday":
      return `<span class="party-set">${a} · ${b.repeat(third ? Number(picture(third)) : 1)}</span>`;
    case "starter-food":
    case "beginner-food":
    case "beginner-lunch":
      return `<span class="tray">${a}${b}</span>`;
    case "beginner-room":
      return `<span class="on-top">${a}</span>${b}`;
    case "beginner-weather":
      return `<span class="forecast">${b}</span>${a}`;
    case "beginner-feelings":
    case "starter-flags":
    case "starter-camp":
    case "starter-crafts":
    case "beginner-campus":
    case "beginner-clock":
    case "beginner-dayparts":
    case "starter-hello":
      return `<span class="friends-pair">${a}${b}</span>`;
    default:
      return view.picked.map(key => `<span class="slot">${picture(key)}</span>`).join("<i>›</i>");
  }
}

function seaChart(view) {
  const cells = Array(15).fill("");
  let boat = 12;
  for (const direction of view.picked) {
    cells[boat] = picture(direction);
    boat += { left: -1, right: 1, up: -5 }[direction];
  }
  cells[boat] = view.mode === "listen" ? "⛵" : "💎";
  return `<div class="sea-chart">${cells.map(cell => `<span>${cell}</span>`).join("")}</div>`;
}

function missionScene(view, lesson, script) {
  if (lesson.mission === "beginner-directions" && view.picked) return seaChart(view);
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
      `<span class="slot ${i === view.picked.length ? "current" : ""}">${view.picked[i] ? picture(view.picked[i], script) : "?"}</span>`).join("<i>›</i>");
  } else if (view.focus) {
    display = picture(view.focus, script);
    if (lesson.mission === "beginner-room" && script.models[view.focus]) display = `<span class="on-top">⚽</span>${display}`;
    if (script.count && ["say", "model"].includes(view.mode)) display = `<span class="shell-group">${"🐚".repeat(Number(display))}</span>`;
  }
  if (board) {
    const spot = key => `<button class="spot ${key} ${view.reveal && view.hint === key ? "suggested" : ""}" data-act="${key}" aria-label="${pictureWords[key].meaning}">${board === "sea" || board === "sky-map" ? picture(key) : ""}</button>`;
    let actor = view.options.map(spot).join("");
    if (board === "body") actor = `<div class="body-map">${guga}${actor}</div>`;
    if (board === "nature") actor += `<span class="flying ${view.picked.at(-1) || ""}">🐦</span>`;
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
    let art = collect ? (view.round === 4 ? "⭐" : "🐚") : picture(key, script);
    if (script === missions["beginner-positions"] && view.picked?.length) art = boxPicture(key, picture(view.picked[0]));
    if (script === missions["beginner-hide"] && view.picked?.length) art = hidingSpot(key, picture(view.picked[0]));
    if (script === missions["beginner-sizes"] && view.picked?.length) art = sizeSample(key, view.picked[0]);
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
