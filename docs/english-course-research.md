# 咕嘎英语岛：一节课结束后，孩子能用英语做什么？

**建议先改第 3 课 Colors。** 保留红、蓝、黄，复用上一课的 mom、dad。让孩子听懂谁的帽子是什么颜色，把全家福涂对，再换孩子告诉别人怎么涂。先看孩子能否把学过的词用起来，再决定要不要加词。

范围：按[项目定位](../index.html#L7)看一年级英语启蒙。对照材料是公开样课、产品官方说明和开发者在应用商店的介绍，未实测付费课程，也不据此排名或断言学习效果。下文的咕嘎样课是设计建议，不是现有功能。

## 产品目标：超越对照产品，怎么验收？（建议方案）

**第一标准：同样的学习时间，第二天换个场景，更多孩子能独立听懂并用英语把事情办成。** 这是要验证的目标，还不是比较结论。

以 Colors 为例，课内修复全家福，隔天换成给家人分杯子。先确认孩子认识人物、听得懂分杯子的指令框架，不让新词句干扰测试。分两轮交换角色：

| 要验证什么 | 怎么测 | 怎样算成功 |
| --- | --- | --- |
| 听得懂 | 只听 “Give Dad the blue cup.” 桌上有三种颜色的杯子，面前有爸爸、妈妈两张照片。多轮更换颜色、人物和位置。 | 第一次就给对人、拿对颜色。重听或获得提示后成功的另记。 |
| 说得有用 | 反过来，只有孩子看到目标图。家长不知道答案，看不到孩子的手势，只按听到的英语分杯子。 | 家长能据此分对。允许 “Dad, blue.” 这样的简短表达，另记能否独立说出整句；跟读不算独立表达。 |
| 学得独立 | 课内记录哪一步需要成人解释操作或翻译，课后让孩子自由选择是否再玩一关。 | 分别报告求助次数和自愿再玩比例。家长作为听众不算帮忙，不能用星星数代替学习结果。 |

**公平比较：** 选有相同教学目标的课程，先测起点，再把基础相近的孩子随机分组，保持学习时间、设备和成人帮助规则一致。隔天用各组都没见过的任务，由不知道分组的人评分。事先约定题数和达标线，主要看听、说两项都达标的孩子占比，同时报告样本量和差异的不确定性。小规模试课用于找问题；只在证据充分的年龄、任务和实际对比过的产品范围内谈领先。

## 为什么现在像翻词卡

- **两端都能不听、不答就过关。** 用 Node 在内存里模拟页面和本地存储，调用两端实际的 Colors 翻页处理函数。进入后，网页点 3 次下一页再点完成，小程序点 2 次下一页再点完成，均新增 2 颗星、音频播放 0 次、新增答题 0 次。这是代码级复现，不是真机体验。见[网页课程](../app.js#L289)和[小程序课程](../miniprogram/pages/home/home.js#L112)。
- **“听一听”可以绕过听力。** 题面直接问“蓝色是哪一个？”，选项有色块和英文，播放是可选的。答对不代表听懂了 blue。见[网页题面](../app.js#L243)和[小程序题面](../miniprogram/pages/home/home.wxml#L44)。
- **主题换了，要求没变。** [网页两级各 8 课](../app.js#L1)，[小程序 4 课](../miniprogram/pages/home/home.js#L1)，均为每课 3 个词。网页有故事音频，但 Colors 写着要画画，课内没有上色操作；“初级”写着短句表达，完成条件仍是翻页。[跟读](../miniprogram/pages/home/home.wxml#L54)有口型提示和单词示范，没有需要孩子接话的角色。

## 最值得直接打开的对照：同一组颜色，三次用法

FredisaLearns 的三个不同级别都讲颜色，但孩子做的事变了：

| 官方课程 | 孩子要解决的问题 | 比只认颜色多了什么 |
| --- | --- | --- |
| [Starter 1 · Colors](https://www.fredisalearns.com/unit-4-colors/) | 别人问物品的颜色，回答 “It’s red.” 或描述一个红苹果。 | 听懂问题，把颜色和物品连起来。 |
| [Starter 2 · Clothes & Colors 免费样课](https://www.fredisalearns.com/unit-5-clothes-colors-free-lesson/) | 描述自己穿了什么、衣服是什么颜色。页面列出短对话与词句拆解、游戏练习、单元测验。 | 把同样的 red、blue、yellow 用到自己身上。 |
| [Level 1 · Colors – favorite](https://www.fredisalearns.com/unit-4-colors-favorite/) | 在果园聊喜欢的颜色，再说出朋友喜欢什么。 | 从描述眼前的东西，到表达偏好、转述别人。 |

**对咕嘎的启发：** 不必等到“初级”才给孩子完整的英语输入。可以从第一课就让角色说自然的短句，允许孩子先用动作或一个词回应，之后再独立说一句。

## 其他产品如何组织练习

| 产品与来源 | 官方材料里的做法 | 咕嘎可以借用的部分 |
| --- | --- | --- |
| [Studycat · Whose is it?](https://help.studycat.com/hc/en-us/articles/34931591533081-Whose-is-it) | 同一支笔，听到 “It’s my pen.” 和 “It’s your pen.” 要交给不同的人。 | 让选项里有两顶相同的帽子。只听见 hat 还不够，必须听懂是谁的。 |
| [Buddy.ai · 课程白皮书](https://buddy.ai/Buddy.ai%20in%20the%20Classroom,%20October%202024.pdf#page=4) | 先听角色念、孩子点卡，再亮卡让孩子自己说；短片后有问答。 | 同一份材料先练听，再交换说话的人。孩子卡住才给示范。 |
| [Lingokids · Lessons](https://help.lingokids.com/hc/en-us/articles/18982608761106-Lessons) | 先测、逐渐加难、再测，与自由探索分开。 | 保留自由点读，但课程需要一道能独立完成的新任务。 |
| [叽里呱啦](https://www.jiliguala.com/) | 用生活实景和动画帮助理解，安排互动练习，另有自然拼读和阅读。官网没给出每节课的固定顺序。 | 让孩子先看懂人物想做什么。配图有交际作用，不只装饰词卡。 |
| [伴鱼绘本](https://apps.apple.com/cn/app/id1203189645) | 分级有声绘本可以点图互动、回答问题，也可以给绘本配音。 | 同一个故事，第一遍听懂，第二遍留出一个角色让孩子接话。 |
| [多邻国 Adventures](https://blog.duolingo.com/adventures/) 与 [DuoRadio](https://blog.duolingo.com/duoradio-listening-practice/) | 前者把语言放进购物、问路等任务，出错时角色会追问确认；后者把近期词句放进新音频，穿插理解题。不同语种的功能开放情况不同。 | 拿错东西时由角色说清楚差在哪；新课复用旧句。借任务设计，不照搬成人场景。 |
| [洪恩英语·小学部分](https://apps.apple.com/cn/app/id1176835541) | 开发者描述了原题加变体的错题订正。 | 如果孩子混淆 red 和 blue，下次换物品、换位置再听；不把重复点中原位置算作进步。 |

## 怎么判断“学会了”：一个外部参照

[剑桥英语 Pre A1 Starters 题型说明](https://www.cambridgeenglish.org/exams-and-tests/qualifications/young-learners/paper/starters/format/)的听力第 4 部分让孩子在一幅有多个同类物品的图里听对话、找对物品并涂色；口语第 1、2 部分包括按指令摆卡片，以及回答物品是什么、什么颜色。这里只借用可观察的动作，不把考试难度当作一年级第一节课的要求。

## 改版样课：Colors · 谁的帽子掉色了？

**情境：** 海水打湿了全家福，帽子褪色了。咕嘎看得到原图，孩子只有一张待上色的照片。孩子得听咕嘎说，才能帮忙修好照片。目标是听懂“谁的帽子是什么颜色”，再把颜色告诉别人。

| 环节 | 屏幕和声音 | 孩子怎么做 |
| --- | --- | --- |
| 先示范 | 先指认 Mom、Dad，必要时重温；点亮帽子，播放 hat。咕嘎问 “What color is Mom’s hat?”，兔兔答 “It’s blue.”，画笔把妈妈的帽子涂蓝。 | 先看一个完整例子，不要求认字或马上说整句。 |
| 听懂再动手 | 换一张照片，爸爸妈妈都戴白帽子。听 “Dad’s hat is red.”，不显示中文答案，也不高亮目标。 | 选一顶帽子，再选颜色。可以重听；需要时再给图示或中文帮助。 |
| 分清错在哪 | 如果把爸爸的帽子涂蓝，咕嘎先肯定找对了人，再强调 “Red, please.”；如果把妈妈的帽子涂红，只提示 “Dad’s hat.” | 只改错的那一步。帮助后完成算练习，不算独立答对。 |
| 换孩子说 | 这次只有孩子看到新照片，爸爸戴着黄帽子。咕嘎问 “What color is Dad’s hat?”，先停下来等回答，再允许点开示范。 | 可以先说 “Yellow.”，再试 “It’s yellow.”。亲子一起玩时由家长根据孩子的话选色，最后揭开原图核对。 |
| 换图再试 | 换人物位置和配色。两轮分别改变人、改变颜色，避免记住“爸爸总是红色”。 | 不靠提示独立完成。下一课 Animals 学过 cat 和 dog 后，再给它们的帽子上色。 |

**记录方式：** 翻完页面只算“看过”；记录无答案提示时人物、颜色是否均正确，以及换图后能否再次完成。把“听懂”和“说出”分开：点选、播放示范都不能证明开口；没有可靠判断时只给口语练习机会，不自动打口语分。例如家长报告可以写：“3 次听指令，2 次独立完成，1 次提示后找对了人。口语未评估。”

**试课时看三件事：** 不听英文能否凭界面稳定猜对？换掉人物和配色后还能完成吗？把原图只给孩子看，家长能根据孩子的英语涂对吗？前两个问题检查听力任务，最后一个检查表达。先用这一课查清楚，再决定是否扩到其余主题。

## 前四课怎样接起来

| 主题 | 这次需要完成的事 | 示例回应 |
| --- | --- | --- |
| Hello! | 和新朋友打招呼，说自己的名字；离开时道别。 | “Hi, I’m Lin.” / “Bye!” |
| My Family | 先和新朋友打招呼。它指着照片问 “Who’s this?”，孩子介绍自己的家人。 | “My mom.” → “This is my mom.” |
| Colors | 继续用上节课的照片，按说明修复颜色，再自己描述。 | “Blue.” → “It’s blue.” |
| Animals | 从蓝猫、红猫、蓝狗三个玩偶里，听 “Find the blue cat.” 帮忙找玩偶，再告诉伙伴找到了谁。 | “The blue cat!” |

箭头表示可以逐步扩展的回答，不是唯一标准答案。这样每一课都在用上一课的英语做一件新事情。

## 附：三款儿童产品的具体练习与证据边界

以下三款的**实例**可在官方题例、动图或课表中核对；**产品说明**是厂商对流程和反馈的描述。未实测 App，不据此判断识别准确率或学习效果。

### Studycat English

- **课程与奖励（产品说明）**：[冒险模式](https://help.studycat.com/hc/en-us/articles/57371239459993-Adventure-Mode)每次约 5–7 分钟，孩子听音点物、选择或配对，再开口跟读或作答，任务末有理解检查。[星章规则](https://help.studycat.com/hc/en-us/articles/57614103032729-Stars-and-Medals)按完成计：每个游戏一颗星，一课 4–6 个游戏全部完成得一枚奖章。未说明检查的通过分数。
- **听词与选物（实例）**：[Touch](https://help.studycat.com/hc/en-us/articles/34782105747225-Touch) 是孩子点物、系统念名称；[Vending Machine](https://help.studycat.com/hc/en-us/articles/34826687212825-Vending-Machine) 则先报名称，孩子从售货机里点出对应物品，后续增加候选物。两者是不同游戏，不代表固定课序。
- **同一支笔该给谁（实例）**：红猫 Bob 说 “It's my pen” 就把笔拖给 Bob；说 “It's your pen” 则拖给代表自己的紫猫；“It's her pen” 要给粉猫 Ali。后续先省去物品名，再只说物主代词。孩子用拖放作答，考的是听懂指代，而非复述整句。[Whose is it?](https://help.studycat.com/hc/en-us/articles/34931591533081-Whose-is-it) · [官方动图](https://help.studycat.com/hc/article_attachments/54476626691609)
- **听懂喜恶与位置（实例）**：[喂怪物](https://help.studycat.com/hc/en-us/articles/34827003999897-Feeding-game)时，屏幕出现两个图标，怪物说想吃和不想吃什么。孩子把掉落的食物拖进它嘴里，喂错了怪物就把食物吐出来，下一轮换食物。[摆家具](https://help.studycat.com/hc/en-us/articles/59079765837721-Furniture-Placement)要按口令拖放，例如把浴缸放在椅子旁；第二级增加家具和更具体的位置要求。
- **口语反馈（产品说明）**：孩子可以[说出单词让气球爆开](https://studycat.com/blog/studycat-voiceplay-is-almost-here/#what-is-voiceplay)。[VoicePlay](https://studycat.com/about/voiceplay/#instant-feedback) 按音素标色，绿表示清楚，红提示再练这个音；发音接近就能继续，部分游戏可点物回听自己的声音。未公布判定阈值。

### Buddy.ai

- **从听选到开口（课程实例）**：2024 年 10 月官方白皮书列出：热身时角色示范 1–2 个常用表达让孩子跟说；Magic Box 用卡片、动画和声音呈现新词或短语。Memory Game 由 Sparky 念，孩子点对应卡；Card Game 反过来亮卡，让孩子用英语说出名称。看完短片还要回答 Buddy 的问题。[白皮书第 4–5 页](https://buddy.ai/Buddy.ai%20in%20the%20Classroom,%20October%202024.pdf#page=4)
- **词组与对话（课表实例）**：Pre-A1 分列颜色 `green`、形状 `square`，组合卡组列出 `green square`。另有功能对话 “How are you?” → “I'm great.”。两者是不同例子，未见把该色形词组用于问答的逐句脚本。[第 8 页词表](https://buddy.ai/Buddy.ai%20in%20the%20Classroom,%20October%202024.pdf#page=8) · [第 6 页对话](https://buddy.ai/Buddy.ai%20in%20the%20Classroom,%20October%202024.pdf#page=6)
- **轮到谁说、不会怎么办（产品说明）**：等 Buddy [把耳朵凑到屏幕前](https://buddy.ai/en/faq#Troubleshooting)再答；卡住可[点独角兽手偶 Sparky 听英文答案](https://buddy.ai/en/faq#Learning)。这是主动求助，不等于系统会逐音纠错。
- **复习与进阶（产品说明）**：[复习模式](https://buddy.ai/Buddy.ai%20in%20the%20Classroom,%20October%202024.pdf#page=5)要求说出学过的卡片，答对越多，救回的机器人越多；完成一组卡得一件装扮。[官网称难词会自动重现](https://buddy.ai/en/english-for-kids)，也可[手动调高等级](https://buddy.ai/en/faq#Learning)。同一组 Favourite pets，[Pre-A1](https://buddy.ai/Buddy.ai%20in%20the%20Classroom,%20October%202024.pdf#page=8) 是 `cat / dog / fish`，[A1](https://buddy.ai/Buddy.ai%20in%20the%20Classroom,%20October%202024.pdf#page=13) 换成 `rabbit / mouse / tortoise`。

### Lingokids

- **课程与反馈（产品说明）**：[Lessons](https://help.lingokids.com/hc/en-us/articles/18982608761106-Lessons) 与自由玩并列，先测、逐步加难、再测，完成后发证书。[英语课介绍](https://lingokids.com/blog/posts/new-english-lessons-with-content-from-oxford-university-press#Whats_included_in_the_new_Lessons)把颜色、家庭列入 First Words，形状、季节和天气列入 Beginner Words；未说明下列游戏是必经关卡。
- **App 内配对（实例）**：[Memory Cards: Weather](https://lingokids.com/our-content/weather_memory_game) 让孩子翻牌配对六种天气，包括 `sunny`、`rainy`、`snowy`；[Matching Game: Letter Blends](https://lingokids.com/blog/posts/new-interactive-games-for-kids-in-the-lingokids-app#Matching_Game_Letter_Blends) 要把相近词族中的单词配给对应图片。两页均未说明选错后的提示或是否要求开口。
- **天气词进入问答（仅限教师教案）**：[Weather 教案第 2–3 页](https://lingokids.com/wp-content/uploads/2025/01/Weather-Lesson.pdf#page=2)让教师带读天气词，再请孩子看窗外，问 “What’s the weather like?”，用英语描述当天的天气。不能据此认定 App 会提这个问题或判读口答。
