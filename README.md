# 🇩🇪 Deutsch Lernen - 德语学习助手

一个类似"不背单词"风格的德语学习 Web 应用，专为 **A1-A2 级别德语学习者** 设计。

## 功能特性

### 📖 单词学习
- **学习新词** — 翻转卡片模式，看德语回忆中文
- **间隔复习** — 基于 SM-2 算法的科学复习，到期自动提醒
- **拼写练习** — 听发音拼写单词，巩固拼写能力
- 包含 **介词搭配、格位提示、动词变位、例句** 等完整信息
- **发音功能** — 浏览器原生德语语音合成

### 📝 知识点学习
- 语法点图文讲解（含代副词、反身动词、形容词搭配、从句等 10 个专题）
- **三种题型**：选择题 / 填空题 / 汉德翻译题
- **自动批改纠错**：每道题都有详细解析，说明为什么对/错
- **词库联动**：翻译题从已学词库提供提示词
- 支持自我评分（翻译题）

### 📊 学习追踪
- 每日学习统计（新词/复习/练习/时长）
- 学习进度可视化（等级分布图）
- 连续打卡记录（30天日历）
- 所有数据存储在浏览器本地（localStorage）

## 技术栈

- 纯前端：**HTML5 + CSS3 + JavaScript (ES6)**
- 数据存储：**localStorage**
- 语音合成：**Web Speech API**
- 响应式设计：移动端 + 桌面端均可使用

## 使用方法

### 直接打开
用浏览器打开 `index.html` 即可开始学习（推荐 Chrome / Edge / Safari）

### 部署到 GitHub Pages
1. 创建 GitHub 仓库
2. 将 `德語App/` 目录下所有文件推送至仓库
3. 在仓库 Settings → Pages 中，选择 main 分支的根目录部署

## 项目结构

```
德語App/
├── index.html              # 入口页面
├── css/
│   └── style.css           # 样式表（移动端优先）
├── js/
│   ├── data/
│   │   ├── words.js        # 单词数据（A1-A2约175词）
│   │   └── knowledge.js    # 知识点数据（10个专题+练习题）
│   ├── storage.js          # localStorage 持久化模块
│   ├── spaced-repetition.js # SM-2 间隔重复算法
│   └── app.js              # 主应用逻辑与 UI
└── README.md
```

## 如何添加自己的单词

编辑 `js/data/words.js`，按以下格式添加：

```javascript
{
  id: 'w200',                    // 唯一 ID
  german: 'das Beispiel',        // 德语词
  chinese: '例子，示例',         // 中文释义
  example: 'Zum Beispiel...',    // 例句（可选）
  exampleCn: '例如...',           // 例句翻译（可选）
  preposition: 'zum Beispiel',   // 介词搭配（可选）
  case: '+ Dativ',              // 格位提示（可选）
  conjugation: '',              // 动词变位（可选）
  wordType: 'noun'              // 词性：verb/noun/adj/adv/prep/conj
}
```

## 待改进

- [ ] 导入/导出单词（CSV/JSON）
- [ ] 自定义知识点
- [ ] 夜间模式
- [ ] PWA 离线支持
- [ ] 数据云同步

---

Made with ❤️ for German learners
