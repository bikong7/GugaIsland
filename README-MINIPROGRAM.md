# 咕嘎英语岛微信小程序

## 导入方式

1. 打开微信开发者工具。
2. 选择“导入项目”。
3. 项目目录选择 `C:\project\english`。
4. AppID 暂时选择测试号，或替换 `project.config.json` 中的 `appid`。
5. 开发者工具会读取 `miniprogramRoot` 并打开小程序页面。

## 当前版本

- 原生 WXML、WXSS、JavaScript 结构
- 首页学习旅程
- 课程卡片与锁定状态
- 听音练习交互反馈
- 学习地图弹窗
- 家长学习报告
- 底部导航
- 本地缓存连续学习天数
- 分享配置

目前“播放声音”使用练习反馈占位交互。接入真实英语音频时，把 `pages/home/home.js` 中练习题的 `audio` 字段替换为经过审核的音频文件地址，并在 `playWord` 中使用 `wx.createInnerAudioContext()` 播放即可。
