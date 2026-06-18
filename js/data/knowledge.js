/**
 * 知识点数据
 * 包含语法点讲解 + 练习题（选择题/填空题/翻译题）
 *
 * 题目类型：
 *   multiple-choice: 选择题，options包含选项
 *   fill-blank: 填空题，用___表示空格
 *   translation: 汉德翻译题
 *
 * 翻译题使用 wordBank: true 表示从词库选词出题
 */

const KNOWLEDGE_DATA = [
  // ===== 1. 代副词 (Pronominaladverbien) =====
  {
    id: 'k001',
    title: '代副词 (Pronominaladverbien)',
    summary: '代副词用来代替"介词 + 名词/代词"结构，避免重复。',
    content: `## 什么是代副词？

代副词用来代替 **介词 + 名词（或代词）** 的结构，使表达更简洁。

### 构成规则：
- **人/物** → 用 \`da(r)- + 介词\`（指物）
- **人** → 用 \`介词 + 代词\`（指人）

### 常见代副词：

| 介词 | da(r)- 形式 | 含义 |
|------|------------|------|
| für | \`dafür\` | 为此 |
| mit | \`damit\` | 以此 |
| von | \`davon\` | 由此，从那时起 |
| zu | \`dazu\` | 对此，此外 |
| auf | \`darauf\` | 对此，在上面 |
| über | \`darüber\` | 对此，关于 |
| an | \`daran\` | 对此 |
| aus | \`daraus\` | 从此，从中 |

> ⚠️ **注意**：介词以元音开头时（an, auf, aus, über 等），加 \`r\` 变成 \`dar-\`。

### 例句对比：
- Ich warte auf **den Bus**. → Ich warte **darauf**.
- Ich denke an **meine Reise**. → Ich denke **daran**.
- Wir sprechen über **das Problem**. → Wir sprechen **darüber**.`,
    examples: [
      { german: 'Ich warte auf den Bus. → Ich warte darauf.', chinese: '我等公交车。→ 我等它。' },
      { german: 'Ich denke an meine Zukunft. → Ich denke daran.', chinese: '我想着我的未来。→ 我想着它。' },
      { german: 'Wir freuen uns auf die Ferien. → Wir freuen uns darauf.', chinese: '我们期待着假期。→ 我们期待着它。' }
    ],
    quizzes: [
      {
        type: 'multiple-choice',
        question: '"Ich interessiere mich für Musik." 替换为代副词应为？',
        options: ['Ich interessiere mich dafür.', 'Ich interessiere mich damit.', 'Ich interessiere mich darauf.', 'Ich interessiere mich davon.'],
        answer: 0,
        explanation: 'für + 物(Musik) → dafür。für 不以元音开头，所以直接加 da-。'
      },
      {
        type: 'multiple-choice',
        question: '"Wir bereiten uns auf die Prüfung vor." 替换为代副词应为？',
        options: ['Wir bereiten uns darauf vor.', 'Wir bereiten uns dafür vor.', 'Wir bereiten uns daran vor.', 'Wir bereiten uns darüber vor.'],
        answer: 0,
        explanation: 'auf + 物(Prüfung) → darauf。auf 以元音开头，所以加 dar-。'
      },
      {
        type: 'fill-blank',
        question: '"Er denkt an seine Familie." → 用代副词：Er denkt ___.',
        answer: 'daran',
        explanation: 'an + 物(Familie 当作整体概念) → daran。介词 an 以元音开头用 dar-。'
      },
      {
        type: 'fill-blank',
        question: '"Ich freue mich auf den Urlaub." → 用代副词：Ich freue mich ___.',
        answer: 'darauf',
        explanation: 'auf + 物(Urlaub) → darauf。auf 元音开头 → dar-。'
      },
      {
        type: 'translation',
        question: '请用代副词翻译：我对它（指结果）感到高兴。',
        hint: 'sich freuen über (+Akk.) → 对…感到高兴',
        answer: 'Ich freue mich darüber.',
        explanation: 'sich freuen über + Akk. → 指物用 darüber（über 元音开头加 r）。',
        wordBank: true,
        relatedWords: ['sich freuen', 'das Ergebnis']
      },
      {
        type: 'translation',
        question: '请用代副词翻译：他在为此（指项目）工作。',
        hint: 'arbeiten an (+D.) → 从事，致力于',
        answer: 'Er arbeitet daran.',
        explanation: 'arbeiten an + D. → 指物用 daran（an 元音开头加 r）。',
        wordBank: true,
        relatedWords: ['arbeiten', 'das Projekt']
      }
    ]
  },

  // ===== 2. 反身动词 (Reflexive Verben) =====
  {
    id: 'k002',
    title: '反身动词 (Reflexive Verben)',
    summary: '动作返回到主语本身，使用反身代词 sich。',
    content: `## 反身动词

反身动词是指动词的动作**返回到主语本身**，必须与反身代词 \`sich\` 连用。

### 反身代词变化：

| 人称 | 第四格 (Akk.) | 第三格 (Dat.) |
|------|:------------:|:------------:|
| ich | mich | mir |
| du | dich | dir |
| er/sie/es | **sich** | **sich** |
| wir | uns | uns |
| ihr | euch | euch |
| sie/Sie | **sich** | **sich** |

### 常见反身动词：

**真正反身动词（必须带 sich）：**
- \`sich verspäten\` - 迟到
- \`sich erholen\` - 恢复，休养
- \`sich befinden\` - 位于
- \`sich verstecken\` - 躲藏

**带介词搭配的反身动词：**
- \`sich interessieren **für** (+Akk.)\` - 对…感兴趣
- \`sich freuen **auf** (+Akk.)\` - 期待（未来）
- \`sich freuen **über** (+Akk.)\` - 对…感到高兴（已发生）
- \`sich vorbereiten **auf** (+Akk.)\` - 为…做准备
- \`sich kümmern **um** (+Akk.)\` - 照顾，关心

### 人三物四：
有些动词用第三格反身代词 + 第四格宾语：
- \`sich (D) etwas vornehmen\` - 计划做某事
- \`sich (D) etwas ansehen\` - 观看某物`,
    examples: [
      { german: 'Ich interessiere mich für deutsche Literatur.', chinese: '我对德国文学感兴趣。' },
      { german: 'Der Zug verspätet sich wegen des Schnees.', chinese: '火车因为下雪晚点了。' },
      { german: 'Ich muss mich nach der Prüfung erholen.', chinese: '考试后我必须休息恢复。' }
    ],
    quizzes: [
      {
        type: 'fill-blank',
        question: 'Ich interessiere ___ für Musik.',
        answer: 'mich',
        explanation: 'ich 的反身代词第四格是 mich。sich interessieren für = 对…感兴趣。'
      },
      {
        type: 'fill-blank',
        question: 'Er verspätet ___ wegen des Verkehrs.',
        answer: 'sich',
        explanation: 'er 的反身代词是 sich（单数第三人称）。sich verspäten = 迟到。'
      },
      {
        type: 'multiple-choice',
        question: '"Wir freuen uns auf die Ferien." 中 uns 是？',
        options: ['第一格', '第二格', '第三格', '第四格'],
        answer: 3,
        explanation: 'sich freuen auf 后跟第四格。wir → uns（第四格反身代词）。'
      },
      {
        type: 'translation',
        question: '请翻译：我们对德语课程感兴趣。',
        hint: 'sich interessieren für (+Akk.)',
        answer: 'Wir interessieren uns für den Deutschkurs.',
        explanation: 'sich interessieren für + Akk.，wir 的反身代词是 uns，den Deutschkurs 是第四格。',
        wordBank: true,
        relatedWords: ['sich interessieren für', 'der Kurs']
      }
    ]
  },

  // ===== 3. 形容词搭配介词 (Adjektiv + Präposition) =====
  {
    id: 'k003',
    title: '形容词搭配介词 (Adjektiv + Präposition)',
    summary: '许多形容词有固定的介词搭配，需要牢记。',
    content: `## 形容词 + 介词

德语中很多形容词有**固定的介词搭配**，不同的介词可能表达不同的含义。

### 常见搭配：

| 形容词 + 介词 | 格 | 中文含义 |
|--------------|:-:|---------|
| \`stolz **auf**\` | +Akk. | 为…自豪 |
| \`zufrieden **mit**\` | +Dat. | 对…满意 |
| \`einverstanden **mit**\` | +Dat. | 同意… |
| \`bekannt **durch**\` | +Akk. | 因…闻名 |
| \`froh **über**\` | +Akk. | 对…高兴 |
| \`traurig **über**\` | +Akk. | 对…悲伤 |
| \`fertig **mit**\` | +Dat. | 完成… |

### 例句：
- Ich bin **stolz auf** meine Leistung. (我为我的成绩自豪。)
- Bist du **zufrieden mit** dem Ergebnis? (你对结果满意吗？)
- Die Stadt ist **bekannt durch** ihr Schloss. (这座城市因城堡闻名。)`,
    examples: [
      { german: 'Ich bin stolz auf meine Leistung.', chinese: '我为我的成绩感到自豪。' },
      { german: 'Der Lehrer ist mit meiner Arbeit zufrieden.', chinese: '老师对我的工作很满意。' },
      { german: 'Ich bin mit deinem Vorschlag einverstanden.', chinese: '我同意你的建议。' }
    ],
    quizzes: [
      {
        type: 'fill-blank',
        question: 'Ich bin stolz ___ meine Leistung.',
        answer: 'auf',
        explanation: 'stolz auf + Akk. = 为…感到自豪。auf 后跟第四格。'
      },
      {
        type: 'fill-blank',
        question: 'Bist du zufrieden ___ dem Ergebnis?',
        answer: 'mit',
        explanation: 'zufrieden mit + D. = 对…满意。mit 后跟第三格。'
      },
      {
        type: 'multiple-choice',
        question: '"Die Stadt ist ___ ihr Schloss bekannt." 填入正确的介词？',
        options: ['mit', 'durch', 'auf', 'über'],
        answer: 1,
        explanation: 'bekannt durch + Akk. = 因…而闻名。'
      },
      {
        type: 'translation',
        question: '请翻译：我对我的德语进步感到自豪。',
        hint: 'stolz auf (+Akk.) — der Fortschritt = 进步',
        answer: 'Ich bin stolz auf meinen Fortschritt in Deutsch.',
        explanation: 'stolz auf + Akk.。meinen Fortschritt 是第四格。',
        wordBank: true,
        relatedWords: ['stolz auf', 'der Fortschritt']
      }
    ]
  },

  // ===== 4. 静三动四 (Wechselpräpositionen) =====
  {
    id: 'k004',
    title: '静三动四 (Wechselpräpositionen)',
    summary: '介词 an, auf, hinter, in, neben, über, unter, vor, zwischen 表示位置时，静态用第三格，动态用第四格。',
    content: `## 静三动四

某些介词（wechsel Präpositionen / 变化介词）既可以表示**位置**（在哪儿），也可以表示**方向**（到哪儿去）。

### 规律：
- **静态（wo?）** → 第三格 **Dativ**（位置不变）
- **动态（wohin?）** → 第四格 **Akkusativ**（位置变化）

### 常见此类介词：
\`an\`, \`auf\`, \`hinter\`, \`in\`, \`neben\`, \`über\`, \`unter\`, \`vor\`, \`zwischen\`

### 重要成对动词：

| 静态 (wo? + D.) | 动态 (wohin? + A.) |
|:--------------:|:----------------:|
| **liegen** 平放着 | **legen** 平放 |
| **stehen** 竖放着 | **stellen** 竖放 |
| **sitzen** 坐着 | **setzen** 坐下 |
| **hängen** 挂着 | **hängen** 挂上 |
| **sein** 在 | **kommen/gehen** 去/来 |

### 例句对比：
- Das Buch **liegt auf dem Tisch**. (书在桌子上。→ 静态，Dativ)
- Ich **lege** das Buch **auf den Tisch**. (我把书放到桌子上。→ 动态，Akkusativ)
- Die Vase **steht auf dem Tisch**. (花瓶在桌上。→ 静态，Dativ)
- Ich **stelle** die Vase **auf den Tisch**. (我把花瓶放到桌上。→ 动态，Akkusativ)`,
    examples: [
      { german: 'Das Buch liegt auf dem Tisch. (wo? + D.)', chinese: '书在桌子上放着。' },
      { german: 'Ich lege das Buch auf den Tisch. (wohin? + A.)', chinese: '我把书放到桌子上。' },
      { german: 'Er sitzt auf dem Stuhl. (wo? + D.)', chinese: '他坐在椅子上。' }
    ],
    quizzes: [
      {
        type: 'fill-blank',
        question: 'Das Buch liegt auf ___ Tisch. (der)',
        answer: 'dem',
        explanation: 'liegen = 平放着（静态），用第三格。der Tisch → dem Tisch。'
      },
      {
        type: 'fill-blank',
        question: 'Ich lege das Buch auf ___ Tisch. (der)',
        answer: 'den',
        explanation: 'legen = 平放（动态），用第四格。der Tisch → den Tisch。'
      },
      {
        type: 'multiple-choice',
        question: '"Die Vase steht auf ___ Tisch." 填入正确的冠词形式？',
        options: ['der', 'dem', 'den', 'des'],
        answer: 1,
        explanation: 'stehen = 竖放着（静态），用第三格。der Tisch → dem Tisch。'
      },
      {
        type: 'multiple-choice',
        question: '"Ich setze mich auf ___ Stuhl." 填入正确的冠词形式？',
        options: ['der', 'dem', 'den', 'des'],
        answer: 2,
        explanation: 'sich setzen = 坐下（动态，wohin?），用第四格。der Stuhl → den Stuhl。'
      },
      {
        type: 'translation',
        question: '请翻译：我把书包放到椅子上。',
        hint: 'der Rucksack = 双肩包，der Stuhl = 椅子，stellen (竖放)',
        answer: 'Ich stelle den Rucksack auf den Stuhl.',
        explanation: 'stellen = 竖放（动态 → wohin?）→ 第四格。Stuhl: der → den。',
        wordBank: true,
        relatedWords: ['stellen', 'der Rucksack', 'der Stuhl']
      }
    ]
  },

  // ===== 5. weil / dass 从句 (Nebensätze) =====
  {
    id: 'k005',
    title: '从句：weil / dass (Nebensätze)',
    summary: 'weil 和 dass 引导从句时，动词要放到句尾。',
    content: `## weil / dass 从句

德语从句中，**动词放在句尾**。这是最重要的规则！

### weil（因为）：
- 主句 + **weil** + 从句（动词在句尾）
- 表示原因

> Ich lerne Deutsch, **weil** es mir Spaß **macht**.

### dass（引出事实/观点）：
- 主句 + **dass** + 从句（动词在句尾）
- 用于表达想法、认知、陈述

> Ich denke, **dass** Deutsch eine schöne Sprache **ist**.

### 语序对比：

| 句子类型 | 动词位置 |
|---------|:-------:|
| 主句 | 第二位 |
| **weil/dass 从句** | **句尾** ✅ |

### 例句：
- Ich bin müde, **weil** ich viel gelernt **habe**.
- Er sagt, **dass** er morgen kommt.`,
    examples: [
      { german: 'Ich lerne Deutsch, weil es mir Spaß macht.', chinese: '我学德语，因为它让我快乐。' },
      { german: 'Ich denke, dass Deutsch eine schöne Sprache ist.', chinese: '我认为德语是一门优美的语言。' },
      { german: 'Er ist glücklich, weil er die Prüfung bestanden hat.', chinese: '他很高兴，因为他通过了考试。' }
    ],
    quizzes: [
      {
        type: 'fill-blank',
        question: 'Ich bin müde, weil ich viel ___. (lernen)',
        answer: 'gelernt habe',
        explanation: 'weil 从句动词放句尾。完成时：habe gelernt → gelernt habe。'
      },
      {
        type: 'fill-blank',
        question: 'Ich glaube, dass er morgen ___. (kommen)',
        answer: 'kommt',
        explanation: 'dass 从句动词放句尾：er kommt → dass er kommt。'
      },
      {
        type: 'multiple-choice',
        question: '"Ich lerne Deutsch. Deutsch macht mir Spaß." 合并为一个复合句？',
        options: [
          'Ich lerne Deutsch, weil Deutsch mir Spaß macht.',
          'Weil Deutsch mir Spaß macht, lerne ich Deutsch.',
          'Ich lerne Deutsch, denn Deutsch macht mir Spaß.',
          'Alle drei sind richtig.'
        ],
        answer: 3,
        explanation: '三种表达都正确！① weil 从句放句尾，② weil 从句放句首时主句动词提前，③ denn 不改变语序（但 denn 不用于句首）。'
      },
      {
        type: 'translation',
        question: '请翻译：我认为德语语法不简单。',
        hint: 'Ich denke, dass... / die Grammatik',
        answer: 'Ich denke, dass die deutsche Grammatik nicht einfach ist.',
        explanation: 'dass 从句动词 ist 在句尾。注意：dass 引导的从句动词放句末。',
        wordBank: true,
        relatedWords: ['denken', 'die Grammatik']
      }
    ]
  },

  // ===== 6. 动词配价 (Verben mit Präpositionen) =====
  {
    id: 'k006',
    title: '动词 + 介词搭配 (Verben mit Präpositionen)',
    summary: '许多德语动词有固定的介词搭配和格位要求。',
    content: `## 动词 + 介词搭配

每个动词都有特定的介词和格位要求，必须一起记忆。

### 常见搭配：

**+ Akkusativ（第四格）：**
| 动词 | 介词 | 含义 |
|-----|------|:----:|
| sich freuen | **über** + A. | 对…高兴（已发生） |
| sich freuen | **auf** + A. | 期待（未来） |
| sich interessieren | **für** + A. | 对…感兴趣 |
| sich kümmern | **um** + A. | 照顾 |
| bitten | **um** + A. | 请求 |
| denken | **an** + A. | 想起，想着 |

**+ Dativ（第三格）：**
| 动词 | 介词 | 含义 |
|-----|------|:----:|
| sich freuen | **über** + A. | 对…高兴 |
| sprechen | **mit** + D. | 和…说话 |
| helfen | **bei** + D. | 在…方面帮助 |
| teilnehmen | **an** + D. | 参加 |

### 记忆技巧：
- **für, um, durch** → 总是 + Akkusativ
- **mit, nach, aus, von, zu, bei** → 总是 + Dativ
- **an, auf, in, über, unter, vor, zwischen** → 静三动四`,
    examples: [
      { german: 'Ich warte auf den Bus. (warten auf + A.)', chinese: '我等公交车。(auf + 第四格)' },
      { german: 'Er dankt mir für die Hilfe. (danken für + A.)', chinese: '他感谢我的帮助。(danken jm. für + 第四格)' },
      { german: 'Sie denkt an ihre Familie. (denken an + A.)', chinese: '她想着她的家人。(an + 第四格)' }
    ],
    quizzes: [
      {
        type: 'multiple-choice',
        question: '"Ich warte ___ den Bus." 应填入？',
        options: ['für', 'auf', 'an', 'mit'],
        answer: 1,
        explanation: 'warten auf + Akk. = 等待。固定搭配。'
      },
      {
        type: 'fill-blank',
        question: 'Er bedankt sich ___ die Hilfe.',
        answer: 'für',
        explanation: 'sich bedanken für (+Akk.) = 为…感谢。für 后跟第四格。'
      },
      {
        type: 'translation',
        question: '请翻译：她期待着假期。',
        hint: 'sich freuen auf (+Akk.)',
        answer: 'Sie freut sich auf den Urlaub.',
        explanation: 'sich freuen auf + Akk.，sich 随主语变化（sie → sich），Urlaub 阳性第四格 den。',
        wordBank: true,
        relatedWords: ['sich freuen', 'der Urlaub']
      }
    ]
  },

  // ===== 7. 形容词词尾变化 (Adjektivendungen) =====
  {
    id: 'k007',
    title: '形容词词尾变化 (Adjektivendungen)',
    summary: '德语形容词在名词前需要根据冠词、格、性数加词尾。',
    content: `## 形容词词尾变化

德语中，形容词放在名词前作定语时，要根据**冠词类型（定/不定/零冠词）**、**格**、**性数**变化词尾。

### 一、定冠词后（der, die, das, dieser, jener, jeder, welcher）

| 格 | 阳性 | 中性 | 阴性 | 复数 |
|:-:|:---:|:---:|:---:|:---:|
| N | -e | -e | -e | -en |
| A | -en | -e | -e | -en |
| D | -en | -en | -en | -en |
| G | -en | -en | -en | -en |

> 规律：一格/四格阴性、中性、阳性一格 → **-e**，其余 **-en**

### 二、不定冠词后（ein, mein, dein, sein, kein...）

| 格 | 阳性 | 中性 | 阴性 | 复数 |
|:-:|:---:|:---:|:---:|:---:|
| N | -er | -es | -e | -en |
| A | -en | -es | -e | -en |
| D | -en | -en | -en | -en |
| G | -en | -en | -en | -en |

### 例句：
- **der** groß**e** Tisch（那张大桌子）
- **ein** groß**er** Tisch（一张大桌子）
- **die** schön**e** Blume（那朵美丽的花）
- **eine** schön**e** Blume（一朵美丽的花）`,
    examples: [
      { german: 'der große Tisch / ein großer Tisch', chinese: '那张大桌子 / 一张大桌子' },
      { german: 'die schöne Blume / eine schöne Blume', chinese: '那朵美丽的花 / 一朵美丽的花' },
      { german: 'das neue Auto / ein neues Auto', chinese: '那辆新车 / 一辆新车' }
    ],
    quizzes: [
      {
        type: 'fill-blank',
        question: 'der klein___ Hund (der Hund, 阳性)',
        answer: 'e',
        explanation: '定冠词后，阳性一格 → -e。der kleine Hund。'
      },
      {
        type: 'fill-blank',
        question: 'ein klein___ Hund (der Hund, 阳性)',
        answer: 'er',
        explanation: '不定冠词后，阳性一格 → -er。ein kleiner Hund。'
      },
      {
        type: 'multiple-choice',
        question: '"Ich sehe ___ alten Mann." 填入正确的冠词？',
        options: ['der', 'den', 'dem', 'des'],
        answer: 1,
        explanation: 'sehen + A.，Mann 阳性第四格 → den alten Mann。alten 是因为定冠词后第四格阳性词尾 -en。'
      },
      {
        type: 'translation',
        question: '请翻译：这是一本有趣的书。',
        hint: 'interessant, das Buch',
        answer: 'Das ist ein interessantes Buch.',
        explanation: '不定冠词后中性一格 → -es。ein interessantes Buch。',
        wordBank: true,
        relatedWords: ['interessant', 'das Buch']
      }
    ]
  },

  // ===== 8. 介词搭配总结 (Präpositionen) =====
  {
    id: 'k008',
    title: '重要介词搭配总结',
    summary: 'A1-A2 阶段最重要的介词搭配总结。',
    content: `## 重要介词搭配总结

### 时间介词

| 介词 | 格 | 用法 | 例句 |
|:----:|:-:|:----|:-----|
| **am** | Dat. | 星期/日期/时间段 | am Montag, am Wochenende |
| **um** | Akk. | 钟点 | um 8 Uhr |
| **im** | Dat. | 月份/季节/年份 | im Januar, im Sommer |
| **ab** | Dat. | 从…开始 | ab morgen |
| **seit** | Dat. | 自从 | seit einem Jahr |
| **bis** | Akk. | 直到 | bis morgen |

### 地点介词

| 介词 | 格 | 用法 | 例句 |
|:----:|:-:|:----|:-----|
| **aus** | Dat. | 从…来 | aus China kommen |
| **nach** | Dat. | 去（国家/城市） | nach Deutschland |
| **in** | D/A | 在…里/到…里 | in der Stadt / in die Stadt |
| **zu** | Dat. | 去（人/场所） | zum Arzt, zur Schule |
| **bei** | Dat. | 在…附近/在…处 | bei der Arbeit |
| **von** | Dat. | 从… | von zu Hause |

### 固定搭配示例：
- **aus** der Türkei kommen（来自土耳其）
- **nach** Hause gehen（回家）
- **zu** Hause sein（在家）
- **bei** der Firma arbeiten（在公司工作）`,
    examples: [
      { german: 'Ich komme aus China.', chinese: '我来自中国。' },
      { german: 'Ich fahre nach Deutschland.', chinese: '我去德国。' },
      { german: 'Am Montag habe ich einen Termin.', chinese: '周一我有个预约。' }
    ],
    quizzes: [
      {
        type: 'fill-blank',
        question: 'Ich komme ___ China.',
        answer: 'aus',
        explanation: 'aus + D. = 从…（国家/地方）来。固定搭配。'
      },
      {
        type: 'fill-blank',
        question: 'Ich fahre ___ Deutschland.',
        answer: 'nach',
        explanation: 'nach + D. = 去（国家/城市，无冠词）。nach Deutschland。'
      },
      {
        type: 'multiple-choice',
        question: '"Ich wohne ___ Berlin." 应填入？',
        options: ['nach', 'in', 'zu', 'aus'],
        answer: 1,
        explanation: '在某个城市内用 in + D.。Ich wohne in Berlin。'
      },
      {
        type: 'translation',
        question: '请用正确的介词翻译：我来自中国，但现在住在德国。',
        hint: 'aus (来自) / in (在)',
        answer: 'Ich komme aus China, aber jetzt wohne ich in Deutschland.',
        explanation: 'aus + D. = 来自，in + D. = 在（大地点）。注意 aber 在句中位置。',
        wordBank: true,
        relatedWords: ['kommen', 'wohnen', 'Deutschland']
      }
    ]
  },

  // ===== 9. 带 zu 的不定式 (Infinitiv mit zu) =====
  {
    id: 'k009',
    title: '带 zu 的不定式 (Infinitiv mit zu)',
    summary: '某些动词后接带 zu 的不定式结构。',
    content: `## 带 zu 的不定式

### 什么时候用？

某些动词、形容词或名词后，需要用 \`zu + 动词原形\` 结构。

### 常见用法：

**1. 动词 + zu + Infinitiv：**
| 动词 | 例句 |
|:----|:-----|
| \`beginnen\` | Er beginnt, Deutsch **zu lernen**. |
| \`versuchen\` | Ich versuche, pünktlich **zu kommen**. |
| \`vergessen\` | Vergiss nicht, mich **anzurufen**. |
| \`planen\` | Ich plane, nach Deutschland **zu reisen**. |
| \`sich entscheiden\` | Ich entscheide mich, Deutsch **zu studieren**. |

**2. 形容词 + zu + Infinitiv：**
- Es ist wichtig, viel **zu üben**.
- Es ist schwer, Deutsch **zu lernen**.

### 可分动词：
带 zu 时，zu 插入前缀和词干之间：
- anrufen → **anzurufen**
- aufräumen → **aufzuräumen**
- einkaufen → **einzukaufen**

### 例句：
- Ich versuche, jeden Tag Deutsch **zu sprechen**.
- Es ist wichtig, die Vokabeln **zu wiederholen**.
- Vergiss nicht, deine Hausaufgaben **zu machen**!`,
    examples: [
      { german: 'Ich versuche, jeden Tag Deutsch zu sprechen.', chinese: '我试着每天说德语。' },
      { german: 'Es ist wichtig, viel zu üben.', chinese: '多练习是很重要的。' },
      { german: 'Vergiss nicht, mich anzurufen!', chinese: '别忘了给我打电话！' }
    ],
    quizzes: [
      {
        type: 'fill-blank',
        question: 'Ich versuche, Deutsch ___. (lernen)',
        answer: 'zu lernen',
        explanation: 'versuchen + zu + Inf. 不定式：zu lernen，放在句尾。'
      },
      {
        type: 'fill-blank',
        question: 'Vergiss nicht, mich ___. (anrufen)',
        answer: 'anzurufen',
        explanation: 'vergessen + zu + Inf.，可分动词 anrufen → anzurufen（zu 在 an 和 rufen 之间）。'
      },
      {
        type: 'translation',
        question: '请翻译：我计划明年去德国。',
        hint: 'planen + zu + Inf. / nächstes Jahr / nach Deutschland',
        answer: 'Ich plane, nächstes Jahr nach Deutschland zu reisen.',
        explanation: 'planen + zu + Inf.，带 zu 不定式放在句尾。',
        wordBank: true,
        relatedWords: ['planen', 'reisen']
      }
    ]
  },

  // ===== 10. 关系从句 (Relativsätze) =====
  {
    id: 'k010',
    title: '关系从句 (Relativsätze)',
    summary: '关系从句用来进一步描述人或物，关系代词性数看先行词，格看从句。',
    content: `## 关系从句

关系从句用来补充说明主句中的某个人或物。

### 核心规则：
> **性数看先行词，格看从句**

### 关系代词：

| 格 | 阳性 | 中性 | 阴性 | 复数 |
|:-:|:---:|:---:|:---:|:---:|
| N | der | das | die | die |
| A | den | das | die | die |
| D | dem | dem | der | denen |
| G | dessen | dessen | deren | deren |

### 例句分析：

> Der Mann, **der** dort steht, ist mein Lehrer.
- der 指 Mann（阳性单数）
- der 是从句主语（第一格）

> Das Buch, **das** ich lese, ist interessant.
- das 指 Buch（中性单数）
- das 是 lesen 的宾语（第四格）

> Die Frau, **der** ich helfe, ist meine Nachbarin.
- der 指 Frau（阴性单数）
- der 是 helfen 的宾语（第三格，helfen + D.）`,
    examples: [
      { german: 'Der Mann, der dort steht, ist mein Lehrer.', chinese: '站在那边的那个男人是我的老师。' },
      { german: 'Das Buch, das ich lese, ist interessant.', chinese: '我正在读的这本书很有趣。' },
      { german: 'Die Studentin, der ich helfe, lernt fleißig.', chinese: '我帮助的那个女学生学习很努力。' }
    ],
    quizzes: [
      {
        type: 'fill-blank',
        question: 'Der Mann, ___ dort steht, ist mein Professor.',
        answer: 'der',
        explanation: 'Mann = 阳性单数。关系代词在从句中作主语 → 第一格 → der。'
      },
      {
        type: 'fill-blank',
        question: 'Das Buch, ___ ich lese, ist sehr interessant.',
        answer: 'das',
        explanation: 'Buch = 中性单数。关系代词在从句中作 lesen 的宾语 → 第四格 → das（中性四格同中性一格）。'
      },
      {
        type: 'multiple-choice',
        question: '"Die Frau, ___ ich geholfen habe, ist meine Lehrerin." 填入正确的关系代词？',
        options: ['der', 'die', 'den', 'dem'],
        answer: 0,
        explanation: 'helfen + D.，Frau = 阴性单数，第三格 → der。'
      },
      {
        type: 'translation',
        question: '请翻译：我读的那本书很有趣。',
        hint: 'das Buch, das ich lese / interessant',
        answer: 'Das Buch, das ich lese, ist interessant.',
        explanation: 'Buch 中性 → 关系代词 das（从句中作lesen的宾语，第四格）。主句动词在第二位。',
        wordBank: true,
        relatedWords: ['das Buch', 'lesen', 'interessant']
      }
    ]
  },

  // ===== 11. 被动态 (Passiv) — 现在时 =====
  {
    id: 'k011',
    title: '被动态·现在时 (Passiv Präsens)',
    summary: '被动语态强调动作本身而非施动者。现在时被动态：werden + Partizip II。',
    content: `## 被动态基础 (Passiv)

被动态强调 **动作本身** 或 **动作的结果**，而不强调谁在做这件事。

### 构成：
> \`werden（按人称变位） + Partizip II（过去分词）\`

### 现在时被动态变位：

| 人称 | 被动态 |
|:----:|:-------:|
| ich | werde gefragt |
| du | wirst gefragt |
| er/sie/es | **wird** gefragt |
| wir | werden gefragt |
| ihr | werdet gefragt |
| sie/Sie | werden gefragt |

### 主动 ↔ 被动对比：
- **Aktiv:** Der Lehrer **fragt** den Studenten.（老师问学生。）
- **Passiv:** Der Student **wird** (vom Lehrer) **gefragt**.（学生被（老师）问。）

### von / durch 的区别：
- **von + D.** → 动作来自人/组织（der Lehrer, der Firma）
- **durch + A.** → 动作来自媒介/途径（der Krieg, das Ereignis）

### 什么时候用被动？
1. 施动者不重要或未知
   > Hier **wird** Deutsch **gesprochen**.（这里说德语。）
2. 强调动作本身
   > Die Prüfung **wird** im Juni **gemacht**.（考试在六月进行。）`,
    examples: [
      { german: 'Hier wird Deutsch gesprochen.', chinese: '这里说德语。（被动：德语被说）' },
      { german: 'Der Student wird vom Lehrer gefragt.', chinese: '学生被老师提问。' },
      { german: 'Das Fenster wird geöffnet.', chinese: '窗户被打开了。' }
    ],
    quizzes: [
      {
        type: 'fill-blank',
        question: 'Hier ___ Deutsch gesprochen. (werden)',
        answer: 'wird',
        explanation: '现在时被动态，es/单数用 wird。Hier wird Deutsch gesprochen.'
      },
      {
        type: 'fill-blank',
        question: 'Die Studenten ___ vom Professor geprüft. (werden)',
        answer: 'werden',
        explanation: '复数用 werden。Die Studenten werden geprüft.'
      },
      {
        type: 'multiple-choice',
        question: '"Der Lehrer fragt den Studenten." 的被动语态是？',
        options: [
          'Der Student wird vom Lehrer gefragt.',
          'Der Student wird durch den Lehrer gefragt.',
          'Der Student fragt den Lehrer.',
          'Der Lehrer wird vom Studenten gefragt.'
        ],
        answer: 0,
        explanation: '主动句的第四格宾语(den Studenten)变为主语(Der Student)。主动句主语(der Lehrer)变为 von + D. (vom Lehrer)。'
      },
      {
        type: 'translation',
        question: '请用被动态翻译：这里说德语。',
        hint: 'Passiv: werden + gesprochen',
        answer: 'Hier wird Deutsch gesprochen.',
        explanation: '被动态强调"被说"这个动作，而不强调谁在说。wird 是 werden 的单数第三人称。',
        wordBank: true,
        relatedWords: ['sprechen']
      }
    ]
  },

  // ===== 12. 被动态 — 其他时态 & 情态动词 =====
  {
    id: 'k012',
    title: '被动态·完成时/将来时/情态动词',
    summary: '被动态在完成时、将来时以及带情态助动词时的构成。',
    content: `## 被动态的其他时态

### 1. 现在完成时 (Perfekt Passiv)
> **sein + Partizip II + worden**

\`\`\`
Aktiv:   Der Lehrer **hat** den Studenten **gefragt**.
Passiv:  Der Student **ist** (vom Lehrer) **gefragt worden**.
\`\`\`

⚠️ **worden** 不是 **geworden**！ 在被动完成时中，werden 的 Partizip II 是 **worden**。

### 2. 过去完成时 (Plusquamperfekt Passiv)
> **war + Partizip II + worden**

\`\`\`
Aktiv:   Der Lehrer **hatte** den Studenten **gefragt**.
Passiv:  Der Student **war** (vom Lehrer) **gefragt worden**.
\`\`\`

### 3. 将来时 (Futur Passiv)
> **werden + Partizip II + werden**

\`\`\`
Aktiv:   Der Lehrer **wird** den Studenten **fragen**.
Passiv:  Der Student **wird** (vom Lehrer) **gefragt werden**.
\`\`\`

### 4. 带情态动词的被动态
> **Modalverb + Partizip II + werden**

\`\`\`
Aktiv:   Man **muss** die Tür **schließen**.
Passiv:  Die Tür **muss geschlossen werden**.
\`\`\`

### 总结表：

| 时态 | 构成 | 例句 |
|:----:|:----|:-----|
| Präsens | wird + PII | Das wird gemacht. |
| Perfekt | ist + PII + worden | Das ist gemacht worden. |
| Plusquamperfekt | war + PII + worden | Das war gemacht worden. |
| Futur | wird + PII + werden | Das wird gemacht werden. |
| mit Modalverb | muss/kann + PII + werden | Das muss gemacht werden. |`,
    examples: [
      { german: 'Das Fenster ist geöffnet worden.', chinese: '窗户已经被打开了。' },
      { german: 'Die Prüfung wird im Juni gemacht werden.', chinese: '考试将在六月进行。' },
      { german: 'Die Hausaufgaben müssen gemacht werden.', chinese: '作业必须被完成。' }
    ],
    quizzes: [
      {
        type: 'fill-blank',
        question: 'Das Fenster ___ geöffnet worden. (sein, Perfekt Passiv)',
        answer: 'ist',
        explanation: 'Perfekt Passiv: sein + PII + worden。Das Fenster ist geöffnet worden.'
      },
      {
        type: 'fill-blank',
        question: 'Die Tür muss geschlossen ___. (werden, Modalverb Passiv)',
        answer: 'werden',
        explanation: '情态动词被动态：Modalverb + PII + werden。muss geschlossen werden。'
      },
      {
        type: 'multiple-choice',
        question: '"Man hat das Problem gelöst." 的被动态是？',
        options: [
          'Das Problem hat gelöst worden.',
          'Das Problem ist gelöst worden.',
          'Das Problem wird gelöst worden.',
          'Das Problem war gelöst worden.'
        ],
        answer: 1,
        explanation: 'Perfekt Passiv: sein + PII + worden。hat gelöst → ist gelöst worden。'
      },
      {
        type: 'translation',
        question: '请用被动态翻译：作业必须交。',
        hint: 'die Hausaufgaben / abgeben (交出) → abgegeben',
        answer: 'Die Hausaufgaben müssen abgegeben werden.',
        explanation: '带情态动词被动态：müssen + PII + werden。主语 die Hausaufgaben 复数。',
        wordBank: true,
        relatedWords: ['die Hausaufgabe', 'müssen']
      }
    ]
  },

  // ===== 13. obwohl 让步从句 =====
  {
    id: 'k013',
    title: 'obwohl — 让步从句 (Konzessivsatz)',
    summary: 'obwohl 引导让步从句，表示"虽然…但是…"，动词放在句尾。',
    content: `## obwohl — 虽然，尽管

\`obwohl\` 引导**让步从句**，表示一种"矛盾的因果关系"。主句和从句之间有一种"意外的转折"。

### 语序：
> **主句 + obwohl + 从句（动词在句尾）**

或者：
> **Obwohl + 从句（动词在句尾），+ 主句（动词在第二位）**

### 对比：obwohl vs trotzdem

| 词 | 功能 | 语序 |
|:--:|:----|:----:|
| **obwohl** | 连词，引导从句 | 从句动词放句尾 |
| **trotzdem** | 副词，在主句 | 主句动词第二位 |

### 例句：
- Ich gehe spazieren, **obwohl** es regnet.
  （虽然下雨，我还是去散步。）
- **Obwohl** Deutsch schwer **ist**, lerne ich es gern.
  （虽然德语很难，但我是学它。）

### 与 weil 的区别：
- **weil** → 原因：Ich lerne Deutsch, **weil** es mir Spaß macht.（因为…所以…）
- **obwohl** → 让步：Ich lerne Deutsch, **obwohl** es schwer **ist**.（虽然…但是…）`,
    examples: [
      { german: 'Ich gehe spazieren, obwohl es regnet.', chinese: '虽然下雨，我还是去散步。' },
      { german: 'Obwohl Deutsch schwer ist, lerne ich es gern.', chinese: '虽然德语很难，但我喜欢学它。' },
      { german: 'Obwohl er müde ist, macht er die Hausaufgaben.', chinese: '虽然他累了，但他还在做作业。' }
    ],
    quizzes: [
      {
        type: 'fill-blank',
        question: 'Ich gehe spazieren, ___ es regnet.',
        answer: 'obwohl',
        explanation: 'obwohl 表示"虽然"——虽然下雨还是去了，这是一种转折关系。'
      },
      {
        type: 'multiple-choice',
        question: '"Obwohl es regnet, gehe ich spazieren." 中 obwohl 引导的是？',
        options: ['原因从句', '时间从句', '让步从句', '条件从句'],
        answer: 2,
        explanation: 'obwohl 引导让步从句（Konzessivsatz），表示"虽然…但是…"的转折关系。'
      },
      {
        type: 'translation',
        question: '请翻译：虽然德语很难，但我很喜欢它。',
        hint: 'obwohl 从句动词放句尾',
        answer: 'Obwohl Deutsch schwer ist, mag ich es sehr. / Ich mag Deutsch sehr, obwohl es schwer ist.',
        explanation: 'obwohl 从句动词放句尾。两种语序都可以：obwohl 放句首（主句动词在第二位）或 obwohl 从句放主句之后。',
        wordBank: true,
        relatedWords: ['schwer', 'mögen']
      }
    ]
  },

  // ===== 14. haben...zu / sein...zu / scheinen...zu =====
  {
    id: 'k014',
    title: '不定式结构: haben...zu / sein...zu / scheinen...zu',
    summary: 'haben/sein/scheinen + zu + Infinitiv 表示"必须/能够/似乎"等情态含义。',
    content: `## haben...zu / sein...zu / scheinen...zu

这三种结构都是 **动词 + zu + 不定式** 的固定搭配，表达情态含义。

### 1. haben...zu = müssen / sollen（必须，应该）
> **haben + zu + Infinitiv**

表示"必须做某事"，相当于 \`müssen\` 或 \`sollen\`。

> Ich **habe** viel **zu lernen**. = Ich **muss** viel lernen.
> （我必须学很多东西。）

> Du **hast** die Hausaufgaben **zu machen**. = Du **sollst** die Hausaufgaben machen.
> （你应该做作业。）

### 2. sein...zu = können / müssen（能够/必须）
> **sein + zu + Infinitiv**

表示"可以被做"或"必须被做"，有被动态含义。

> Das Problem **ist** leicht **zu lösen**. = Das Problem **kann** leicht gelöst **werden**.
> （这个问题容易解决。）

> Die Tür **ist** um 22 Uhr **zu schließen**. = Die Tür **muss** um 22 Uhr geschlossen **werden**.
> （门必须在22点关闭。）

### 3. scheinen...zu（似乎，看起来）
> **scheinen + zu + Infinitiv**

表示"看起来…"、"似乎…"。

> Er **scheint** Deutsch gut **zu sprechen**.
> （他看起来德语说得很好。）

> Sie **scheint** die Prüfung **bestanden zu haben**.
> （她似乎通过了考试。）

### 总结：

| 结构 | 含义 | 相当于 |
|:----:|:----|:------:|
| haben...zu | 必须做 | müssen / sollen |
| sein...zu | 可以被做/必须被做 | können / müssen + Passiv |
| scheinen...zu | 似乎 | es sieht so aus, als ob |`,
    examples: [
      { german: 'Ich habe heute viel zu tun.', chinese: '我今天有很多事要做。' },
      { german: 'Der Text ist leicht zu verstehen.', chinese: '这篇课文容易理解。' },
      { german: 'Sie scheint sehr nett zu sein.', chinese: '她看起来人很好。' }
    ],
    quizzes: [
      {
        type: 'fill-blank',
        question: 'Ich ___ viel zu tun. (haben)',
        answer: 'habe',
        explanation: 'haben...zu = 必须做。Ich habe viel zu tun. = Ich muss viel tun.'
      },
      {
        type: 'fill-blank',
        question: 'Das Problem ist leicht ___. (lösen)',
        answer: 'zu lösen',
        explanation: 'sein...zu 有被动含义。Das Problem ist leicht zu lösen. = Das Problem kann leicht gelöst werden.'
      },
      {
        type: 'multiple-choice',
        question: '"Sie scheint die Prüfung bestanden zu haben." 这句话的意思是？',
        options: [
          '她必须通过考试。',
          '她通过了考试。',
          '她似乎通过了考试。',
          '她应该通过考试。'
        ],
        answer: 2,
        explanation: 'scheinen...zu = 似乎，看起来。这里用 haben 完成时：bestanden zu haben（似乎已经通过了）。'
      },
      {
        type: 'translation',
        question: '请翻译：我今天有很多事要做。',
        hint: 'haben...zu + Infinitiv / viel',
        answer: 'Ich habe heute viel zu tun.',
        explanation: 'haben...zu = müssen。habe 是 haben 的第一人称变位。',
        wordBank: true,
        relatedWords: ['haben', 'viel']
      }
    ]
  },

  // ===== 15. so...dass / so dass 结果从句 =====
  {
    id: 'k015',
    title: '结果从句: so...dass / so dass (Konsekutivsatz)',
    summary: 'so...dass 引导结果从句，表示"如此…以至于…"，dass 从句动词在句尾。',
    content: `## 结果从句 (Konsekutivsatz)

### 1. so + 形容词/副词 + dass（如此…以至于…）

> Er ist **so** müde, **dass** er nicht mehr arbeiten **kann**.
> （他如此累，以至于不能再工作了。）

> Das Buch ist **so** interessant, **dass** ich es nicht aus der Hand legen **kann**.
> （这本书如此有趣，以至于我爱不释手。）

### 2. so dass / sodass（因此，以至于）

\`so dass\` 连接两个句子，表示前句导致的结果。

> Er hat viel gelernt, **so dass** er die Prüfung bestanden **hat**.
> （他学了很多，因此他通过了考试。）

### 语序：
> \`so dass\` 或 \`so...dass\` 引导的是 **从句** → **动词在句尾** ✅

### 对比：

| 结构 | 用途 | 例句 |
|:----:|:----|:-----|
| **so + Adj. + dass** | 强调程度→结果 | so müde, **dass**... |
| **so dass** | 强调因果结果 | ..., **so dass**... |
| **weil** | 强调原因 | ..., **weil**...（因为） |
| **deshalb** | 强调结果 | ..., **deshalb**...（因此）——副词，第二位 |

### 例句：
- Es war **so** kalt, **dass** wir zu Hause blieben.
- Sie spricht **so** schnell, **dass** ich sie nicht verstehen kann.`,
    examples: [
      { german: 'Er ist so müde, dass er nicht mehr arbeiten kann.', chinese: '他如此累，以至于不能再工作了。' },
      { german: 'Das Buch war so interessant, dass ich es in einem Tag gelesen habe.', chinese: '这本书如此有趣，以至于我一天就看完了。' },
      { german: 'Sie spricht schnell, so dass ich sie kaum verstehen kann.', chinese: '她说得很快，因此我几乎听不懂。' }
    ],
    quizzes: [
      {
        type: 'fill-blank',
        question: 'Es war ___ kalt, dass wir zu Hause blieben.',
        answer: 'so',
        explanation: 'so + Adj. + dass（如此…以至于）。so kalt, dass...'
      },
      {
        type: 'fill-blank',
        question: 'Er hat viel gelernt, so ___ er die Prüfung bestanden hat.',
        answer: 'dass',
        explanation: 'so dass = 因此，连接结果从句。dass 从句动词在句尾。'
      },
      {
        type: 'multiple-choice',
        question: '"Das Buch ist so interessant, dass ich es nicht aus der Hand legen kann." 中 dass 引导的是什么从句？',
        options: ['原因从句', '结果从句', '让步从句', '关系从句'],
        answer: 1,
        explanation: 'so...dass 引导结果从句(Konsekutivsatz)，表示前句的程度导致后句的结果。'
      },
      {
        type: 'translation',
        question: '请翻译：她说得如此快，以至于我听不懂。',
        hint: 'so...dass + 从句动词放句尾',
        answer: 'Sie spricht so schnell, dass ich sie nicht verstehen kann.',
        explanation: 'so + 副词(schnell) + dass 从句。从句动词在句尾：kann verstehen → verstehen kann。',
        wordBank: true,
        relatedWords: ['sprechen', 'schnell', 'verstehen']
      }
    ]
  },

  // ===== 16. 时间从句: bevor, während, seitdem =====
  {
    id: 'k016',
    title: '时间从句: bevor / während / seitdem',
    summary: 'bevor(在…之前), während(在…期间), seitdem(自从…) 引导时间状语从句，动词在句尾。',
    content: `## 时间从句 (Temporalsätze)

时间从句用来说明主句动作发生的时间。

### 1. bevor — 在…之前

表示从句的动作**晚于**主句的动作。

> **Bevor** ich Deutsch lerne, habe ich Englisch gelernt.
> （在我学德语之前，我学了英语。）

> Ruf mich an, **bevor** du kommst!
> （你来之前给我打电话！）

### 2. während — 在…期间

表示从句的动作**与**主句的动作**同时进行**。

> **Während** ich Deutsch lerne, höre ich Musik.
> （我学德语的时候听音乐。）

> **Während** der Lehrer spricht, machen die Studenten Notizen.
> （老师讲话时，学生做笔记。）

### 3. seitdem — 自从…以来

表示从句的动作**从某个时间点开始**，主句的动作从那时一直延续。

> **Seitdem** ich Deutsch lerne, habe ich neue Freunde gefunden.
> （自从我学德语以来，我交到了新朋友。）

> **Seitdem** er in Deutschland wohnt, spricht er besser Deutsch.
> （自从他住在德国以来，他说德语说得更好了。）

### 语序规则：
以上三个词都是 **从句连词** → 从句动词 **放在句尾** ✅

### 对比总结：

| 连词 | 时间关系 | 例句 |
|:----:|:--------:|:-----|
| **bevor** | 从句在后 | Bevor ich esse, wasche ich die Hände. |
| **während** | 同时 | Während er arbeitet, hört er Musik. |
| **seitdem** | 从某时起 | Seitdem ich hier wohne, geht es mir gut. |`,
    examples: [
      { german: 'Bevor ich zur Uni gehe, frühstücke ich.', chinese: '我去大学之前先吃早餐。' },
      { german: 'Während der Lehrer spricht, machen wir Notizen.', chinese: '老师讲话时，我们做笔记。' },
      { german: 'Seitdem ich Deutsch lerne, habe ich viel gelernt.', chinese: '自从我学德语以来，我学到了很多。' }
    ],
    quizzes: [
      {
        type: 'fill-blank',
        question: 'Ruf mich an, ___ du kommst!',
        answer: 'bevor',
        explanation: 'bevor = 在…之前。你来之前给我打电话。'
      },
      {
        type: 'fill-blank',
        question: '___ ich Deutsch lerne, höre ich Musik.',
        answer: 'Während',
        explanation: 'während = 在…期间。两个动作同时进行。注意句首大写。'
      },
      {
        type: 'multiple-choice',
        question: '"Seitdem ich Deutsch lerne" 中 seitdem 的意思是？',
        options: ['在…之前', '自从', '在…期间', '因为'],
        answer: 1,
        explanation: 'seitdem = 自从…以来。表示从过去某个时间点开始一直持续。'
      },
      {
        type: 'translation',
        question: '请翻译：自从我学德语以来，我认识了很多新朋友。',
        hint: 'seitdem 从句动词放句尾 / kennenlernen (认识)',
        answer: 'Seitdem ich Deutsch lerne, habe ich viele neue Freunde kennengelernt.',
        explanation: 'seitdem 从句动词 lerne 在句尾。主句现在完成时：habe kennengelernt。',
        wordBank: true,
        relatedWords: ['lernen', 'der Freund']
      }
    ]
  },

  // ===== 17. während 对照从句 =====
  {
    id: 'k017',
    title: 'während — 对照从句 (Adversativsatz)',
    summary: 'während 不仅表示"在…期间"，还可以表示"而、却"的对照关系。',
    content: `## während 的两种用法

### ① 时间从句 — "在…期间"（Temporalsatz）
> **Während** ich lerne, höre ich Musik.
> （我学习的时候听音乐。）

### ② 对照从句 — "而、却"（Adversativsatz）
während 连接两个**互相对比**的句子，表示一种转折/对照关系。

> **Während** ich Deutsch lerne, **lernt** mein Bruder Englisch.
> （我学德语，而我弟弟学英语。——形成对照）

> **Während** die eine Mensa gut ist, **schmeckt** das Essen in der anderen nicht.
> （一个食堂很好，而另一个食堂的饭菜不好吃。）

### 如何区分？

| 特征 | 时间从句 | 对照从句 |
|:----|:--------:|:--------:|
| 含义 | 同时发生 | 对比、转折 |
| 替换测试 | 可用 "als" 替换？✅ | 可用 "aber" 替换？✅ |
| 主从句主语 | 通常相同 | 通常不同 |

### 更多例句：
- **Während** es in Deutschland kalt ist, ist es in China warm.
  （德国冷，而中国暖。）
- **Während** ich Fußball mag, mag mein Bruder Basketball.
  （我喜欢足球，而我弟弟喜欢篮球。）`,
    examples: [
      { german: 'Während ich Deutsch lerne, lernt mein Bruder Englisch.', chinese: '我学德语，而我弟弟学英语。（对照）' },
      { german: 'Während es in Deutschland regnet, scheint in China die Sonne.', chinese: '德国下雨，而中国出太阳。（对照）' },
      { german: 'Während der Lehrer spricht, machen wir Notizen.', chinese: '老师讲话时，我们做笔记。（时间）' }
    ],
    quizzes: [
      {
        type: 'multiple-choice',
        question: '"Während ich Deutsch lerne, lernt mein Bruder Englisch." 这里的 während 表示什么关系？',
        options: ['时间关系', '对照关系', '原因关系', '让步关系'],
        answer: 1,
        explanation: '这里 während 连接两个对比的动作（学德语 vs 学英语），表示"而"。主语不同（ich vs mein Bruder），是典型的对照从句。'
      },
      {
        type: 'fill-blank',
        question: '"___ die eine Mensa gut ist, schmeckt das Essen in der anderen nicht."——这里用während表示对照',
        answer: 'Während',
        explanation: 'während 表示"而"，对比两个食堂。注意句首大写。'
      },
      {
        type: 'translation',
        question: '请用 während 翻译：我喜欢德语，而我朋友喜欢英语。（表示对照）',
        hint: 'mögen + Akk. / der Freund',
        answer: 'Während ich Deutsch mag, mag mein Freund Englisch.',
        explanation: '这里 während 表示"而"的对照关系。注意主从句的对比结构（Deutsch vs Englisch）。',
        wordBank: true,
        relatedWords: ['mögen', 'der Freund']
      }
    ]
  },

  // ===== 18. 第二虚拟式 (Konjunktiv II) =====
  {
    id: 'k018',
    title: '第二虚拟式 (Konjunktiv II)',
    summary: '第二虚拟式用来表达非现实的愿望、假设、礼貌请求等。',
    content: `## 第二虚拟式 (Konjunktiv II)

### 用法：
1. **非现实愿望** — "要是…就好了"
2. **非现实条件** — "如果…就会…"
3. **礼貌请求** — "请问…"、"能不能…"
4. **委婉建议** — "我建议…"

### 构成：

**规则动词** → 用 **würde + Infinitiv**（口语中几乎都用这种）

| 人称 | würde + Inf. |
|:----:|:------------:|
| ich | **würde** kommen |
| du | **würdest** kommen |
| er/sie/es | **würde** kommen |
| wir | **würden** kommen |
| ihr | **würdet** kommen |
| sie/Sie | **würden** kommen |

**情态动词/助动词/常用动词** → 有特殊形式：

| 动词 | Konjunktiv II |
|:----:|:-------------:|
| **haben** | **hätte** |
| **sein** | **wäre** |
| **werden** | **würde** |
| **können** | **könnte** |
| **müssen** | **müsste** |
| **dürfen** | **dürfte** |
| **sollen** | **sollte** |
| **wollen** | **wollte** |

### 例句：

**非现实愿望：**
> **Wenn** ich doch mehr Zeit **hätte**!
> （我要是有更多时间就好了！）

**非现实条件：**
> **Wenn** ich Geld **hätte**, **würde** ich nach Deutschland **reisen**.
> （如果我有钱，我就去德国旅行。）

**礼貌请求：**
> **Könnten** Sie mir bitte **helfen**?
> （您能帮我吗？）

> **Würden** Sie mir bitte **sagen**, wo der Bahnhof ist?
> （您能告诉我车站在哪儿吗？）`,
    examples: [
      { german: 'Wenn ich mehr Zeit hätte, würde ich mehr Deutsch lernen.', chinese: '如果我有更多时间，我就会学更多德语。' },
      { german: 'Ich würde gern nach Deutschland reisen.', chinese: '我很想去德国旅行。' },
      { german: 'Könnten Sie mir bitte helfen?', chinese: '您能帮我一下吗？' }
    ],
    quizzes: [
      {
        type: 'fill-blank',
        question: 'Wenn ich Zeit ___, würde ich mehr Deutsch lernen. (haben)',
        answer: 'hätte',
        explanation: 'haben 的第二虚拟式是 hätte。条件从句中表示非现实情况（实际没时间）。'
      },
      {
        type: 'fill-blank',
        question: 'Ich ___ gern nach Deutschland reisen. (werden → würde)',
        answer: 'würde',
        explanation: 'würde + Inf. = 非现实愿望/假设。Ich würde gern... = 我很想…'
      },
      {
        type: 'multiple-choice',
        question: '"Könnten Sie mir bitte helfen?" 中的 Könnten 表达的是？',
        options: ['过去时', '礼貌请求', '非现实愿望', '被动语态'],
        answer: 1,
        explanation: 'könnten 是 können 的第二虚拟式，这里用来表达礼貌请求，比 Können Sie... 更客气。'
      },
      {
        type: 'translation',
        question: '请翻译：如果我有钱，我就去德国。',
        hint: 'wenn + Konjunktiv II / würde + Infinitiv',
        answer: 'Wenn ich Geld hätte, würde ich nach Deutschland fahren.',
        explanation: 'wenn 从句用 Konjunktiv II（hätte），主句用 würde + fahren。表示非现实条件（实际没钱）。',
        wordBank: true,
        relatedWords: ['das Geld', 'haben', 'Deutschland']
      }
    ]
  },

  // ===== 19. um...zu 目的不定式 =====
  {
    id: 'k019',
    title: 'um...zu — 目的不定式 (Final infinitiv)',
    summary: 'um...zu 表示"为了…"，说明做某事的目的。',
    content: `## um...zu — 为了

\`um...zu\` 用来表达做某事的 **目的**（"为了……"），相当于英语的 "in order to"。

### 构成：
> **um + zu + Infinitiv**

### 规则：
1. 主句和不定式句的**主语必须一致**
2. 如果主语不一致，用 \`damit\` 引导从句
3. \`um...zu\` 不定式放在句尾

### 例句：
> Ich lerne Deutsch, **um** in Deutschland **zu studieren**.
> （我学德语，为了在德国学习。）

> Er spart Geld, **um** nach Europa **zu reisen**.
> （他攒钱，为了去欧洲旅行。）

### um...zu vs damit：

| 结构 | 主语要求 | 语序 |
|:----:|:--------:|:----:|
| **um...zu** | 主语必须一致 | 不定式放句尾 |
| **damit** | 主语可以不ー样 | 从句动词放句尾 |

### 对比：
- **Ich** spare Geld, **um** **zu** reisen. ✓（主语一致：ich — ich）
- **Ich** spare Geld, **damit** **mein Bruder** reisen **kann**. ✓（主语不同：ich — mein Bruder）

### 更多例句：
- Ich übe viel, **um** die Prüfung **zu bestehen**.
- Man liest Texte, **um** den Wortschatz **zu erweitern**.
- Sie fährt nach Berlin, **um** Deutsch **zu lernen**.`,
    examples: [
      { german: 'Ich lerne Deutsch, um in Deutschland zu studieren.', chinese: '我学德语，为了在德国学习。' },
      { german: 'Er spart Geld, um ein neues Auto zu kaufen.', chinese: '他攒钱，为了买一辆新车。' },
      { german: 'Sie übt viel, um die Prüfung zu bestehen.', chinese: '她练了很多，为了通过考试。' }
    ],
    quizzes: [
      {
        type: 'fill-blank',
        question: 'Ich lerne Deutsch, ___ in Deutschland zu studieren.',
        answer: 'um',
        explanation: 'um...zu = 为了。目的不定式。主句和不定式主语都是 ich。'
      },
      {
        type: 'fill-blank',
        question: 'Er spart Geld, ___ nach Europa zu reisen.',
        answer: 'um',
        explanation: 'um...zu = 为了。sparen + um...zu + reisen（为了旅行而攒钱）。'
      },
      {
        type: 'multiple-choice',
        question: '"Man liest Texte, um den Wortschatz zu erweitern." 这里的 um...zu 表示什么？',
        options: ['结果', '原因', '目的', '让步'],
        answer: 2,
        explanation: 'um...zu 引导目的不定式（Finalangabe），说明阅读文章的目的是扩大词汇量。'
      },
      {
        type: 'translation',
        question: '请翻译：我练习很多，为了通过考试。',
        hint: 'um...zu / die Prüfung / bestehen（通过）',
        answer: 'Ich übe viel, um die Prüfung zu bestehen.',
        explanation: 'um...zu + Infinitiv。üben（练习），bestehen（通过），um...zu bestehen 放在句尾。',
        wordBank: true,
        relatedWords: ['üben', 'die Prüfung', 'bestehen']
      }
    ]
  },

  // ===== 20. 比较级与最高级 (Komparativ & Superlativ) =====
  {
    id: 'k020',
    title: '比较级与最高级 (Komparativ & Superlativ)',
    summary: '形容词/副词的比较级和最高级的构成和用法。',
    content: `## 比较级 (Komparativ) 与最高级 (Superlativ)

### 一、构成规则

**比较级**: 形容词/副词词干 + **-er**
**最高级**: \`am\` + 形容词/副词词干 + **-(e)sten**（作状语）或 \`der/die/das + -ste\`（作定语）

| 原级 | 比较级 | 最高级 |
|:----:|:------:|:------:|
| **schnell** | schnell**er** | am schnell**sten** |
| **langsam** | langsam**er** | am langsam**sten** |
| **wichtig** | wichtig**er** | am wichtig**sten** |
| **groß** | größ**er** (变音) | am größ**ten** |
| **klein** | klein**er** | am klein**sten** |
| **jung** | jüng**er** (变音) | am jüng**sten** |

### 二、特殊变化

| 原级 | 比较级 | 最高级 |
|:----:|::------:|:------:|
| **gut** | **besser** | **am besten** |
| **viel** | **mehr** | **am meisten** |
| **gern** | **lieber** | **am liebsten** |
| **hoch** | **höher** | **am höchsten** |
| **nah** | **näher** | **am nächsten** |

### 三、比较句型

**1. 同级比较 (positiv):**
> \`so + 形容词原级 + wie\`
> Er ist **so** groß **wie** ich.（他和我一样高。）

**2. 不同级比较 (komparativ):**
> \`形容词比较级 + als\`
> Er ist größ**er als** ich.（他比我高。）

**3. 最高级:**
> \`am + 形容词最高级 + -sten\`
> Er ist **am größten**.（他是最大的。）

### 四、常用表达
- **je...desto/umso** + 比较级：越…越…
  > **Je** mehr ich lerne, **desto** besser werde ich.
  > （我学得越多，就变得越好。）
- **immer** + 比较级：越来越…
  > Das Wetter wird **immer besser**.（天气越来越好。）`,
    examples: [
      { german: 'Deutsch wird immer besser.', chinese: '德语越来越好了。' },
      { german: 'Je mehr ich übe, desto besser verstehe ich.', chinese: '我练得越多，理解得越好。' },
      { german: 'Er ist der größte Student in der Klasse.', chinese: '他是班里最高的学生。' }
    ],
    quizzes: [
      {
        type: 'fill-blank',
        question: 'Deutsch wird ___ besser. (immer)',
        answer: 'immer',
        explanation: 'immer + 比较级 = 越来越…。immer besser = 越来越好。'
      },
      {
        type: 'fill-blank',
        question: 'Er läuft ___ (schnell) als sein Bruder.',
        answer: 'schneller',
        explanation: '比较级 + als = 比…更。schnell → schneller。'
      },
      {
        type: 'fill-blank',
        question: 'Das ist der ___ (gut) Tag meines Lebens.',
        answer: 'beste',
        explanation: '最高级作定语。gut → beste（定冠词后最高级词尾 -e）。'
      },
      {
        type: 'multiple-choice',
        question: '"Je mehr ich lerne, desto besser verstehe ich." 中"Je...desto"表示？',
        options: ['虽然…但是…', '越…越…', '不仅…而且…', '要么…要么…'],
        answer: 1,
        explanation: 'je + 比较级 + desto + 比较级 = 越…越…。Je mehr, desto besser。'
      },
      {
        type: 'multiple-choice',
        question: '"___ am liebsten" 中"liebsten"是什么形式？',
        options: ['原级', '比较级', '最高级', '否定形式'],
        answer: 2,
        explanation: 'am + -sten = 最高级。gern → lieber → am liebsten（特殊变化）。'
      },
      {
        type: 'translation',
        question: '请翻译：德语越来越有趣了。',
        hint: 'immer + 比较级 / interessant',
        answer: 'Deutsch wird immer interessanter.',
        explanation: 'immer + 比较级 = 越来越…。interessant → interessanter。',
        wordBank: true,
        relatedWords: ['interessant', 'werden']
      }
    ]
  }
];
