/**
 * 德语单词数据
 * 来源：德语复习PDF标注 + A1-A2 常用词汇补充
 * 格式说明：
 *   german: 德语词
 *   chinese: 中文释义
 *   example: 例句（德语）
 *   exampleCn: 例句翻译
 *   preposition: 介词搭配
 *   case: 格位提示
 *   conjugation: 动词变位（现在时/过去时/完成时）
 *   wordType: 词性（verb/noun/adj/adv/prep/conj）
 */

const WORD_DATA = [
  // ===== 从PDF中提取的词汇 =====
  {
    id: 'w001',
    german: 'sich erholen',
    chinese: '恢复，休养',
    example: 'Ich muss mich nach der Prüfung erholen.',
    exampleCn: '考试后我必须休息恢复。',
    preposition: 'sich erholen von (+D.)',
    case: 'von + Dativ',
    conjugation: 'erholt, erholte, hat erholt',
    wordType: 'verb'
  },
  {
    id: 'w002',
    german: 'wieder',
    chinese: '再次，又',
    example: 'Ich komme wieder.',
    exampleCn: '我还会再来。',
    wordType: 'adv'
  },
  {
    id: 'w003',
    german: 'die Ingenieurwissenschaft',
    chinese: '工程学',
    example: 'Er studiert Ingenieurwissenschaft an der TU.',
    exampleCn: '他在工业大学学习工程学。',
    wordType: 'noun'
  },
  {
    id: 'w004',
    german: 'die Geisteswissenschaft',
    chinese: '人文学科，精神科学',
    example: 'Geisteswissenschaften sind sehr wichtig für die Gesellschaft.',
    exampleCn: '人文学科对社会非常重要。',
    wordType: 'noun'
  },
  {
    id: 'w005',
    german: 'die Entwicklung',
    chinese: '发展，研发',
    example: 'Die Entwicklung der Technologie geht schnell voran.',
    exampleCn: '技术的发展进展很快。',
    wordType: 'noun'
  },
  {
    id: 'w006',
    german: 'herstellen',
    chinese: '生产，制造',
    example: 'Diese Firma stellt Möbel her.',
    exampleCn: '这家公司生产家具。',
    conjugation: 'stellt her, stellte her, hat hergestellt',
    preposition: 'herstellen aus (+D.) / von (+D.)',
    wordType: 'verb'
  },
  {
    id: 'w007',
    german: 'ab',
    chinese: '从…开始（时间/地点）',
    example: 'Ab morgen habe ich Ferien.',
    exampleCn: '从明天开始我放假。',
    case: 'ab + Dativ (zeitlich)',
    wordType: 'prep'
  },
  {
    id: 'w008',
    german: 'seit',
    chinese: '自从…以来',
    example: 'Seit einem Jahr lerne ich Deutsch.',
    exampleCn: '一年以来我一直在学德语。',
    case: 'seit + Dativ',
    wordType: 'prep'
  },
  {
    id: 'w009',
    german: 'sich verstecken',
    chinese: '躲藏，隐藏',
    example: 'Die Kinder verstecken sich hinter dem Baum.',
    exampleCn: '孩子们躲在树后面。',
    conjugation: 'versteckt, versteckte, hat versteckt',
    wordType: 'verb'
  },
  {
    id: 'w010',
    german: 'veranstalten',
    chinese: '举办，举行',
    example: 'Die Universität veranstaltet ein Konzert.',
    exampleCn: '大学举办了一场音乐会。',
    conjugation: 'veranstaltet, veranstaltete, hat veranstaltet',
    wordType: 'verb'
  },
  {
    id: 'w011',
    german: 'halten für',
    chinese: '认为，把…看作',
    example: 'Ich halte ihn für einen guten Lehrer.',
    exampleCn: '我认为他是一位好老师。',
    preposition: 'halten für (+Akk.)',
    case: 'für + Akkusativ',
    conjugation: 'hält, hielt, hat gehalten',
    wordType: 'verb'
  },
  {
    id: 'w012',
    german: 'sich verspäten',
    chinese: '迟到',
    example: 'Der Zug verspätet sich wegen des Schnees.',
    exampleCn: '火车因为下雪晚点了。',
    conjugation: 'verspätet, verspätete, hat verspätet',
    wordType: 'verb'
  },
  {
    id: 'w013',
    german: 'sich interessieren für',
    chinese: '对…感兴趣',
    example: 'Ich interessiere mich für deutsche Literatur.',
    exampleCn: '我对德国文学感兴趣。',
    preposition: 'sich interessieren für (+Akk.)',
    case: 'für + Akkusativ',
    conjugation: 'interessiert, interessierte, hat interessiert',
    wordType: 'verb'
  },
  {
    id: 'w014',
    german: 'sich vorbereiten auf',
    chinese: '为…做准备',
    example: 'Ich bereite mich auf die Prüfung vor.',
    exampleCn: '我正在为考试做准备。',
    preposition: 'sich vorbereiten auf (+Akk.)',
    case: 'auf + Akkusativ',
    conjugation: 'bereitet vor, bereitete vor, hat vorbereitet',
    wordType: 'verb'
  },
  {
    id: 'w015',
    german: 'sich (D) vornehmen',
    chinese: '计划，打算',
    example: 'Ich nehme mir vor, mehr Deutsch zu sprechen.',
    exampleCn: '我打算说更多德语。',
    preposition: 'sich (D) vornehmen (+Akk.)',
    case: 'sich (Dativ) + Akkusativ',
    conjugation: 'nimmt vor, nahm vor, hat vorgenommen',
    wordType: 'verb'
  },
  {
    id: 'w016',
    german: 'auffallen',
    chinese: '引人注意，被注意到',
    example: 'Seine Aussprache fällt mir positiv auf.',
    exampleCn: '他的发音让我注意到了（很好）。',
    preposition: 'auffallen (+D.)',
    case: '+ Dativ',
    conjugation: 'fällt auf, fiel auf, ist aufgefallen',
    wordType: 'verb'
  },
  {
    id: 'w017',
    german: 'stolz auf',
    chinese: '为…感到自豪',
    example: 'Ich bin stolz auf meine Leistung.',
    exampleCn: '我为自己的成绩感到自豪。',
    preposition: 'stolz auf (+Akk.)',
    case: 'auf + Akkusativ',
    wordType: 'adj'
  },
  {
    id: 'w018',
    german: 'zufrieden mit',
    chinese: '对…满意',
    example: 'Der Lehrer ist mit meiner Arbeit zufrieden.',
    exampleCn: '老师对我的作业很满意。',
    preposition: 'zufrieden mit (+D.)',
    case: 'mit + Dativ',
    wordType: 'adj'
  },
  {
    id: 'w019',
    german: 'einverstanden mit',
    chinese: '同意，赞同',
    example: 'Ich bin mit deinem Vorschlag einverstanden.',
    exampleCn: '我同意你的建议。',
    preposition: 'einverstanden mit (+D.)',
    case: 'mit + Dativ',
    wordType: 'adj'
  },
  {
    id: 'w020',
    german: 'bekannt durch',
    chinese: '因…而闻名',
    example: 'Die Stadt ist bekannt durch ihr Schloss.',
    exampleCn: '这座城市因其城堡而闻名。',
    preposition: 'bekannt durch (+Akk.) / für (+Akk.)',
    wordType: 'adj'
  },
  {
    id: 'w021',
    german: 'die Fremdsprache',
    chinese: '外语',
    example: 'Deutsch ist eine schwierige Fremdsprache.',
    exampleCn: '德语是一门难学的外语。',
    wordType: 'noun'
  },
  {
    id: 'w022',
    german: 'verlängern',
    chinese: '延长',
    example: 'Ich möchte meinen Aufenthalt verlängern.',
    exampleCn: '我想延长我的停留时间。',
    conjugation: 'verlängert, verlängerte, hat verlängert',
    wordType: 'verb'
  },
  {
    id: 'w023',
    german: 'der Vorteil',
    chinese: '优点，优势',
    example: 'Jede Methode hat ihre Vor- und Nachteile.',
    exampleCn: '每种方法都有其优点和缺点。',
    wordType: 'noun'
  },
  {
    id: 'w024',
    german: 'der Nachteil',
    chinese: '缺点，劣势',
    example: 'Der Nachteil ist die hohe Kosten.',
    exampleCn: '缺点是成本高。',
    wordType: 'noun'
  },
  {
    id: 'w025',
    german: 'klappen',
    chinese: '成功，顺利',
    example: 'Die Prüfung hat gut geklappt.',
    exampleCn: '考试很顺利。',
    conjugation: 'klappt, klappte, hat geklappt',
    wordType: 'verb'
  },
  {
    id: 'w026',
    german: 'die Zukunft',
    chinese: '未来',
    example: 'In der Zukunft möchte ich in Deutschland arbeiten.',
    exampleCn: '将来我想在德国工作。',
    wordType: 'noun'
  },
  {
    id: 'w027',
    german: 'die Herkunft',
    chinese: '出身，来源',
    example: 'Seine Herkunft ist unbekannt.',
    exampleCn: '他的出身不明。',
    wordType: 'noun'
  },
  {
    id: 'w028',
    german: 'die Auskunft',
    chinese: '信息，咨询；问讯处',
    example: 'Kann ich eine Auskunft bekommen?',
    exampleCn: '我能得到一些信息吗？',
    wordType: 'noun'
  },
  {
    id: 'w029',
    german: 'die Ankunft',
    chinese: '到达，抵达',
    example: 'Die Ankunft des Zuges ist um 10 Uhr.',
    exampleCn: '火车10点到站。',
    wordType: 'noun'
  },
  {
    id: 'w030',
    german: 'der Schritt',
    chinese: '步骤，步伐',
    example: 'Der erste Schritt ist immer der schwerste.',
    exampleCn: '第一步总是最难的。',
    wordType: 'noun'
  },
  {
    id: 'w031',
    german: 'schön',
    chinese: '美丽的，好看的',
    example: 'Das Wetter ist heute sehr schön.',
    exampleCn: '今天天气很好。',
    wordType: 'adj'
  },
  {
    id: 'w032',
    german: 'sich befinden',
    chinese: '位于，处在',
    example: 'Das Museum befindet sich im Stadtzentrum.',
    exampleCn: '博物馆位于市中心。',
    conjugation: 'befindet, befand, hat befunden',
    wordType: 'verb'
  },
  {
    id: 'w033',
    german: 'die Bedeutung',
    chinese: '意义，含义',
    example: 'Was ist die Bedeutung dieses Wortes?',
    exampleCn: '这个词的含义是什么？',
    wordType: 'noun'
  },
  {
    id: 'w034',
    german: 'bedeuten',
    chinese: '意味着，意思是',
    example: 'Was bedeutet dieses Wort?',
    exampleCn: '这个词是什么意思？',
    conjugation: 'bedeutet, bedeutete, hat bedeutet',
    wordType: 'verb'
  },
  {
    id: 'w035',
    german: 'die Erfahrung',
    chinese: '经验，经历',
    example: 'Ich habe gute Erfahrungen mit diesem Kurs gemacht.',
    exampleCn: '我对这门课程有好的经验。',
    wordType: 'noun'
  },

  // ===== A1-A2 核心词汇补充 =====
  {
    id: 'w036',
    german: 'der Termin',
    chinese: '预约，日期',
    example: 'Ich habe einen Termin beim Arzt.',
    exampleCn: '我预约了看医生。',
    wordType: 'noun'
  },
  {
    id: 'w037',
    german: 'die Möglichkeit',
    chinese: '可能性，机会',
    example: 'Es gibt viele Möglichkeiten, Deutsch zu lernen.',
    exampleCn: '有很多种学习德语的可能性。',
    wordType: 'noun'
  },
  {
    id: 'w038',
    german: 'die Schwierigkeit',
    chinese: '困难，难度',
    example: 'Die Schwierigkeit ist die Grammatik.',
    exampleCn: '难点是语法。',
    wordType: 'noun'
  },
  {
    id: 'w039',
    german: 'der Unterschied',
    chinese: '区别，不同',
    example: 'Der Unterschied zwischen den Wörtern ist klein.',
    exampleCn: '这些词之间的区别很小。',
    preposition: 'Unterschied zwischen (+D.)',
    wordType: 'noun'
  },
  {
    id: 'w040',
    german: 'die Lösung',
    chinese: '解决方案；答案',
    example: 'Ich suche eine Lösung für das Problem.',
    exampleCn: '我在寻找这个问题的解决方案。',
    wordType: 'noun'
  },
  {
    id: 'w041',
    german: 'das Problem',
    chinese: '问题',
    example: 'Das ist ein großes Problem.',
    exampleCn: '这是一个大问题。',
    wordType: 'noun'
  },
  {
    id: 'w042',
    german: 'die Aufgabe',
    chinese: '任务，作业',
    example: 'Ich habe die Aufgabe schon gemacht.',
    exampleCn: '我已经完成了任务。',
    wordType: 'noun'
  },
  {
    id: 'w043',
    german: 'der Unterricht',
    chinese: '课，课程',
    example: 'Der Unterricht beginnt um acht Uhr.',
    exampleCn: '课程八点开始。',
    wordType: 'noun'
  },
  {
    id: 'w044',
    german: 'die Prüfung',
    chinese: '考试',
    example: 'Die Prüfung ist nächste Woche.',
    exampleCn: '考试在下周。',
    wordType: 'noun'
  },
  {
    id: 'w045',
    german: 'die Hausaufgabe',
    chinese: '家庭作业',
    example: 'Hast du die Hausaufgaben gemacht?',
    exampleCn: '你做完作业了吗？',
    wordType: 'noun'
  },
  {
    id: 'w046',
    german: 'der Satz',
    chinese: '句子',
    example: 'Bilden Sie bitte einen Satz.',
    exampleCn: '请您造一个句子。',
    wordType: 'noun'
  },
  {
    id: 'w047',
    german: 'die Übersetzung',
    chinese: '翻译',
    example: 'Die Übersetzung ist nicht leicht.',
    exampleCn: '翻译不容易。',
    wordType: 'noun'
  },
  {
    id: 'w048',
    german: 'die Aussprache',
    chinese: '发音',
    example: 'Deine Aussprache wird immer besser.',
    exampleCn: '你的发音越来越好了。',
    wordType: 'noun'
  },
  {
    id: 'w049',
    german: 'anfangen',
    chinese: '开始',
    example: 'Der Kurs fängt im September an.',
    exampleCn: '课程九月份开始。',
    preposition: 'anfangen mit (+D.)',
    case: 'mit + Dativ',
    conjugation: 'fängt an, fing an, hat angefangen',
    wordType: 'verb'
  },
  {
    id: 'w050',
    german: 'aufhören',
    chinese: '停止，结束',
    example: 'Hör bitte mit dem Lärm auf!',
    exampleCn: '请停止噪音！',
    preposition: 'aufhören mit (+D.)',
    wordType: 'verb'
  },
  {
    id: 'w051',
    german: 'besprechen',
    chinese: '讨论，商议',
    example: 'Wir besprechen das Problem morgen.',
    exampleCn: '我们明天讨论这个问题。',
    conjugation: 'bespricht, besprach, hat besprochen',
    wordType: 'verb'
  },
  {
    id: 'w052',
    german: 'die Besprechung',
    chinese: '讨论会，会议',
    example: 'Die Besprechung dauert zwei Stunden.',
    exampleCn: '讨论会持续两个小时。',
    wordType: 'noun'
  },
  {
    id: 'w053',
    german: 'die Arbeit',
    chinese: '工作；作业',
    example: 'Die Arbeit macht mir Spaß.',
    exampleCn: '工作让我感到快乐。',
    wordType: 'noun'
  },
  {
    id: 'w054',
    german: 'der Beruf',
    chinese: '职业',
    example: 'Was ist dein Beruf?',
    exampleCn: '你的职业是什么？',
    wordType: 'noun'
  },
  {
    id: 'w055',
    german: 'die Firma',
    chinese: '公司',
    example: 'Er arbeitet bei einer internationalen Firma.',
    exampleCn: '他在一家国际公司工作。',
    wordType: 'noun'
  },
  {
    id: 'w056',
    german: 'die Universität',
    chinese: '大学',
    example: 'Sie studiert an der Universität München.',
    exampleCn: '她在慕尼黑大学学习。',
    wordType: 'noun'
  },
  {
    id: 'w057',
    german: 'die Vorlesung',
    chinese: '（大学）讲座',
    example: 'Die Vorlesung beginnt um 10 Uhr.',
    exampleCn: '讲座十点开始。',
    wordType: 'noun'
  },
  {
    id: 'w058',
    german: 'das Seminar',
    chinese: '研讨课',
    example: 'Im Seminar diskutieren wir über Texte.',
    exampleCn: '在研讨课上我们讨论文章。',
    wordType: 'noun'
  },
  {
    id: 'w059',
    german: 'der Student / die Studentin',
    chinese: '男/女大学生',
    example: 'Die Studentin lernt fleißig.',
    exampleCn: '这位女大学生学习很努力。',
    wordType: 'noun'
  },
  {
    id: 'w060',
    german: 'der Professor / die Professorin',
    chinese: '男/女教授',
    example: 'Der Professor hält eine interessante Vorlesung.',
    exampleCn: '教授正在做一个有趣的讲座。',
    wordType: 'noun'
  },
  {
    id: 'w061',
    german: 'die Bibliothek',
    chinese: '图书馆',
    example: 'In der Bibliothek kann man ruhig lernen.',
    exampleCn: '在图书馆可以安静地学习。',
    wordType: 'noun'
  },
  {
    id: 'w062',
    german: 'das Studium',
    chinese: '（大学）学习',
    example: 'Das Studium macht mir viel Spaß.',
    exampleCn: '大学学习让我很快乐。',
    wordType: 'noun'
  },
  {
    id: 'w063',
    german: 'der Kurs',
    chinese: '课程',
    example: 'Der Deutschkurs ist sehr interessant.',
    exampleCn: '德语课程很有趣。',
    wordType: 'noun'
  },
  {
    id: 'w064',
    german: 'die Note',
    chinese: '分数，成绩',
    example: 'Ich habe eine gute Note in der Prüfung bekommen.',
    exampleCn: '我考试得到了好成绩。',
    wordType: 'noun'
  },
  {
    id: 'w065',
    german: 'das Zeugnis',
    chinese: '成绩单',
    example: 'Das Zeugnis bekomme ich im Februar.',
    exampleCn: '我二月份拿到成绩单。',
    wordType: 'noun'
  },
  {
    id: 'w066',
    german: 'bestehen',
    chinese: '通过（考试）',
    example: 'Ich habe die Prüfung bestanden!',
    exampleCn: '我通过了考试！',
    preposition: 'bestehen aus (+D.) 由…组成；bestehen auf (+D.) 坚持',
    conjugation: 'besteht, bestand, hat bestanden',
    wordType: 'verb'
  },
  {
    id: 'w067',
    german: 'das Ausland',
    chinese: '外国',
    example: 'Ich möchte im Ausland studieren.',
    exampleCn: '我想在国外学习。',
    wordType: 'noun'
  },
  {
    id: 'w068',
    german: 'die Sprache',
    chinese: '语言',
    example: 'Welche Sprachen sprichst du?',
    exampleCn: '你会说哪些语言？',
    wordType: 'noun'
  },
  {
    id: 'w069',
    german: 'die Muttersprache',
    chinese: '母语',
    example: 'Meine Muttersprache ist Chinesisch.',
    exampleCn: '我的母语是中文。',
    wordType: 'noun'
  },
  {
    id: 'w070',
    german: 'das Wörterbuch',
    chinese: '词典',
    example: 'Ich schlage das Wort im Wörterbuch nach.',
    exampleCn: '我在词典里查这个词。',
    wordType: 'noun'
  },
  {
    id: 'w071',
    german: 'die Grammatik',
    chinese: '语法',
    example: 'Deutsche Grammatik ist nicht einfach.',
    exampleCn: '德语语法不简单。',
    wordType: 'noun'
  },
  {
    id: 'w072',
    german: 'die Übung',
    chinese: '练习',
    example: 'Mit der Übung wird es besser.',
    exampleCn: '练习了就会更好。',
    wordType: 'noun'
  },
  {
    id: 'w073',
    german: 'die Bedeutung',
    chinese: '意义，意思',
    example: 'Können Sie mir die Bedeutung erklären?',
    exampleCn: '您能给我解释一下意思吗？',
    wordType: 'noun'
  },
  {
    id: 'w074',
    german: 'erklären',
    chinese: '解释',
    example: 'Kannst du mir das erklären?',
    exampleCn: '你能给我解释一下吗？',
    preposition: 'erklären (+D.) (+Akk.)',
    case: '人三物四 (jemandem etwas erklären)',
    conjugation: 'erklärt, erklärte, hat erklärt',
    wordType: 'verb'
  },
  {
    id: 'w075',
    german: 'verstehen',
    chinese: '理解，明白',
    example: 'Ich verstehe die Frage nicht.',
    exampleCn: '我不理解这个问题。',
    conjugation: 'versteht, verstand, hat verstanden',
    wordType: 'verb'
  },
  {
    id: 'w076',
    german: 'die Frage',
    chinese: '问题',
    example: 'Ich habe eine Frage.',
    exampleCn: '我有一个问题。',
    wordType: 'noun'
  },
  {
    id: 'w077',
    german: 'die Antwort',
    chinese: '回答，答案',
    example: 'Die Antwort ist richtig.',
    exampleCn: '这个回答是正确的。',
    preposition: 'Antwort auf (+Akk.)',
    wordType: 'noun'
  },
  {
    id: 'w078',
    german: 'antworten',
    chinese: '回答',
    example: 'Der Student antwortet richtig.',
    exampleCn: '这个学生回答正确。',
    preposition: 'antworten auf (+Akk.)',
    case: 'auf + Akkusativ',
    conjugation: 'antwortet, antwortete, hat geantwortet',
    wordType: 'verb'
  },
  {
    id: 'w079',
    german: 'fragen',
    chinese: '问，询问',
    example: 'Darf ich dich etwas fragen?',
    exampleCn: '我可以问你点事吗？',
    preposition: 'fragen nach (+D.) / nach (+D.) fragen',
    case: 'nach + Dativ',
    conjugation: 'fragt, fragte, hat gefragt',
    wordType: 'verb'
  },
  {
    id: 'w080',
    german: 'brauchen',
    chinese: '需要',
    example: 'Ich brauche Hilfe bei den Hausaufgaben.',
    exampleCn: '我作业需要帮助。',
    conjugation: 'braucht, brauchte, hat gebraucht',
    wordType: 'verb'
  },
  {
    id: 'w081',
    german: 'kosten',
    chinese: '花费，价格为',
    example: 'Wie viel kostet das Buch?',
    exampleCn: '这本书多少钱？',
    case: '+ Akkusativ (etwas kostet etwas)',
    conjugation: 'kostet, kostete, hat gekostet',
    wordType: 'verb'
  },
  {
    id: 'w082',
    german: 'das Geld',
    chinese: '钱',
    example: 'Ich habe nicht genug Geld.',
    exampleCn: '我没有足够的钱。',
    wordType: 'noun'
  },
  {
    id: 'w083',
    german: 'bezahlen',
    chinese: '支付',
    example: 'Ich bezahle das Essen mit Karte.',
    exampleCn: '我用卡支付餐费。',
    preposition: 'bezahlen für (+Akk.)',
    conjugation: 'bezahlt, bezahlte, hat bezahlt',
    wordType: 'verb'
  },
  {
    id: 'w084',
    german: 'sparen',
    chinese: '节省，储蓄',
    example: 'Ich spare für einen Sprachkurs.',
    exampleCn: '我在为语言课程攒钱。',
    conjugation: 'spart, sparte, hat gespart',
    wordType: 'verb'
  },
  {
    id: 'w085',
    german: 'die Wohnung',
    chinese: '住房，公寓',
    example: 'Ich suche eine neue Wohnung.',
    exampleCn: '我在找一套新公寓。',
    wordType: 'noun'
  },
  {
    id: 'w086',
    german: 'das Zimmer',
    chinese: '房间',
    example: 'Mein Zimmer ist nicht sehr groß.',
    exampleCn: '我的房间不是很大。',
    wordType: 'noun'
  },
  {
    id: 'w087',
    german: 'die Miete',
    chinese: '房租',
    example: 'Die Miete ist 500 Euro pro Monat.',
    exampleCn: '房租每月500欧元。',
    wordType: 'noun'
  },
  {
    id: 'w088',
    german: 'wohnen',
    chinese: '居住',
    example: 'Ich wohne in der Nähe der Universität.',
    exampleCn: '我住在大学附近。',
    conjugation: 'wohnt, wohnte, hat gewohnt',
    wordType: 'verb'
  },
  {
    id: 'w089',
    german: 'ziehen',
    chinese: '搬家；拉',
    example: 'Ich ziehe in eine neue Stadt.',
    exampleCn: '我要搬到一个新城市。',
    conjugation: 'zieht, zog, ist/hat gezogen',
    wordType: 'verb'
  },
  {
    id: 'w090',
    german: 'umziehen',
    chinese: '搬家',
    example: 'Nächste Woche ziehe ich um.',
    exampleCn: '下周我搬家。',
    conjugation: 'zieht um, zog um, ist umgezogen',
    wordType: 'verb'
  },
  {
    id: 'w091',
    german: 'die Reise',
    chinese: '旅行',
    example: 'Die Reise nach Deutschland war wunderbar.',
    exampleCn: '去德国的旅行很精彩。',
    wordType: 'noun'
  },
  {
    id: 'w092',
    german: 'reisen',
    chinese: '旅行',
    example: 'Ich reise gern in verschiedene Länder.',
    exampleCn: '我喜欢去不同的国家旅行。',
    conjugation: 'reist, reiste, ist gereist',
    wordType: 'verb'
  },
  {
    id: 'w093',
    german: 'der Urlaub',
    chinese: '度假，假期',
    example: 'In den Urlaub fahre ich ans Meer.',
    exampleCn: '假期我去海边。',
    wordType: 'noun'
  },
  {
    id: 'w094',
    german: 'die Ferien',
    chinese: '（学校）假期',
    example: 'In den Ferien mache ich ein Praktikum.',
    exampleCn: '假期我做一个实习。',
    wordType: 'noun'
  },
  {
    id: 'w095',
    german: 'das Hotel',
    chinese: '酒店',
    example: 'Das Hotel hat ein gutes Frühstück.',
    exampleCn: '这家酒店有好的早餐。',
    wordType: 'noun'
  },
  {
    id: 'w096',
    german: 'der Bahnhof',
    chinese: '火车站',
    example: 'Der Bahnhof ist weit von hier.',
    exampleCn: '火车站离这里很远。',
    wordType: 'noun'
  },
  {
    id: 'w097',
    german: 'der Flughafen',
    chinese: '机场',
    example: 'Wir fahren zum Flughafen mit dem Taxi.',
    exampleCn: '我们坐出租车去机场。',
    wordType: 'noun'
  },
  {
    id: 'w098',
    german: 'die Fahrkarte',
    chinese: '车票',
    example: 'Ich kaufe eine Fahrkarte nach Berlin.',
    exampleCn: '我买一张去柏林的车票。',
    wordType: 'noun'
  },
  {
    id: 'w099',
    german: 'abfahren',
    chinese: '出发（车/船等）',
    example: 'Der Zug fährt um 9 Uhr ab.',
    exampleCn: '火车9点出发。',
    conjugation: 'fährt ab, fuhr ab, ist abgefahren',
    wordType: 'verb'
  },
  {
    id: 'w100',
    german: 'ankommen',
    chinese: '到达',
    example: 'Der Zug kommt um 10 Uhr an.',
    exampleCn: '火车10点到达。',
    preposition: 'ankommen auf (+Akk.) 取决于',
    conjugation: 'kommt an, kam an, ist angekommen',
    wordType: 'verb'
  },
  {
    id: 'w101',
    german: 'die Gesundheit',
    chinese: '健康',
    example: 'Gesundheit ist das Wichtigste.',
    exampleCn: '健康是最重要的。',
    wordType: 'noun'
  },
  {
    id: 'w102',
    german: 'der Arzt / die Ärztin',
    chinese: '男/女医生',
    example: 'Ich muss zum Arzt gehen.',
    exampleCn: '我得去看医生。',
    wordType: 'noun'
  },
  {
    id: 'w103',
    german: 'das Krankenhaus',
    chinese: '医院',
    example: 'Er liegt im Krankenhaus.',
    exampleCn: '他躺在医院里。',
    wordType: 'noun'
  },
  {
    id: 'w104',
    german: 'die Schmerzen',
    chinese: '疼痛',
    example: 'Ich habe starke Kopfschmerzen.',
    exampleCn: '我头很痛。',
    wordType: 'noun'
  },
  {
    id: 'w105',
    german: 'die Medizin',
    chinese: '药；医学',
    example: 'Ich muss die Medizin dreimal am Tag nehmen.',
    exampleCn: '我每天必须吃三次药。',
    wordType: 'noun'
  },
  {
    id: 'w106',
    german: 'sich fühlen',
    chinese: '感觉',
    example: 'Wie fühlst du dich heute?',
    exampleCn: '你今天感觉怎么样？',
    conjugation: 'fühlt, fühlte, hat gefühlt',
    wordType: 'verb'
  },
  {
    id: 'w107',
    german: 'weh tun',
    chinese: '疼痛',
    example: 'Mein Kopf tut weh.',
    exampleCn: '我头疼。',
    case: '+ Dativ (jemandem weh tun)',
    conjugation: 'tut weh, tat weh, hat wehgetan',
    wordType: 'verb'
  },
  {
    id: 'w108',
    german: 'die Familie',
    chinese: '家庭，家人',
    example: 'Meine Familie wohnt in Shanghai.',
    exampleCn: '我的家人住在上海。',
    wordType: 'noun'
  },
  {
    id: 'w109',
    german: 'der Freund / die Freundin',
    chinese: '男/女朋友；朋友',
    example: 'Mein Freund studiert auch Deutsch.',
    exampleCn: '我的朋友也在学德语。',
    wordType: 'noun'
  },
  {
    id: 'w110',
    german: 'die Freizeit',
    chinese: '空闲时间，业余时间',
    example: 'In der Freizeit lese ich gern.',
    exampleCn: '业余时间我喜欢阅读。',
    wordType: 'noun'
  },
  {
    id: 'w111',
    german: 'das Hobby',
    chinese: '爱好',
    example: 'Mein Hobby ist Fotografieren.',
    exampleCn: '我的爱好是摄影。',
    wordType: 'noun'
  },
  {
    id: 'w112',
    german: 'lesen',
    chinese: '阅读',
    example: 'Ich lese gern deutsche Bücher.',
    exampleCn: '我喜欢读德语书。',
    conjugation: 'liest, las, hat gelesen',
    wordType: 'verb'
  },
  {
    id: 'w113',
    german: 'schreiben',
    chinese: '写',
    example: 'Ich schreibe einen Aufsatz über Deutschland.',
    exampleCn: '我在写一篇关于德国的文章。',
    case: '+ Dativ + Akkusativ (人三物四)',
    conjugation: 'schreibt, schrieb, hat geschrieben',
    wordType: 'verb'
  },
  {
    id: 'w114',
    german: 'sprechen',
    chinese: '说，讲',
    example: 'Sprechen Sie Deutsch?',
    exampleCn: '您说德语吗？',
    preposition: 'sprechen mit (+D.) 和…说话；sprechen über (+Akk.) 谈论',
    conjugation: 'spricht, sprach, hat gesprochen',
    wordType: 'verb'
  },
  {
    id: 'w115',
    german: 'hören',
    chinese: '听',
    example: 'Ich höre gern deutsche Musik.',
    exampleCn: '我喜欢听德语音乐。',
    conjugation: 'hört, hörte, hat gehört',
    wordType: 'verb'
  },
  {
    id: 'w116',
    german: 'sehen',
    chinese: '看见',
    example: 'Ich sehe einen Film auf Deutsch.',
    exampleCn: '我看了一部德语电影。',
    conjugation: 'sieht, sah, hat gesehen',
    wordType: 'verb'
  },
  {
    id: 'w117',
    german: 'kennen',
    chinese: '认识，知道',
    example: 'Kennst du den Weg zum Bahnhof?',
    exampleCn: '你知道去火车站的路吗？',
    conjugation: 'kennt, kannte, hat gekannt',
    wordType: 'verb'
  },
  {
    id: 'w118',
    german: 'wissen',
    chinese: '知道（事实性知识）',
    example: 'Ich weiß die Antwort nicht.',
    exampleCn: '我不知道答案。',
    conjugation: 'weiß, wusste, hat gewusst',
    wordType: 'verb'
  },
  {
    id: 'w119',
    german: 'lernen',
    chinese: '学习',
    example: 'Ich lerne jeden Tag Deutsch.',
    exampleCn: '我每天学德语。',
    conjugation: 'lernt, lernte, hat gelernt',
    wordType: 'verb'
  },
  {
    id: 'w120',
    german: 'verstehen',
    chinese: '理解，懂',
    example: 'Ich verstehe die Grammatik nicht.',
    exampleCn: '我不理解这个语法。',
    conjugation: 'versteht, verstand, hat verstanden',
    wordType: 'verb'
  },
  {
    id: 'w121',
    german: 'wiederholen',
    chinese: '重复，复习',
    example: 'Ich muss die Vokabeln wiederholen.',
    exampleCn: '我必须复习这些单词。',
    conjugation: 'wiederholt, wiederholte, hat wiederholt',
    wordType: 'verb'
  },
  {
    id: 'w122',
    german: 'der Tipp',
    chinese: '提示，建议',
    example: 'Kannst du mir einen Tipp geben?',
    exampleCn: '你能给我一个建议吗？',
    wordType: 'noun'
  },
  {
    id: 'w123',
    german: 'der Rat',
    chinese: '建议',
    example: 'Ich brauche deinen Rat.',
    exampleCn: '我需要你的建议。',
    wordType: 'noun'
  },
  {
    id: 'w124',
    german: 'raten',
    chinese: '建议；猜',
    example: 'Was rätst du mir?',
    exampleCn: '你有什么建议给我？',
    preposition: 'raten zu (+D.)',
    conjugation: 'rät, riet, hat geraten',
    wordType: 'verb'
  },
  {
    id: 'w125',
    german: 'der Anfang',
    chinese: '开始，开头',
    example: 'Am Anfang war Deutsch schwer für mich.',
    exampleCn: '一开始德语对我来说很难。',
    wordType: 'noun'
  },
  {
    id: 'w126',
    german: 'das Ende',
    chinese: '结束，终点',
    example: 'Am Ende des Kurses gibt es eine Prüfung.',
    exampleCn: '课程结束时有一个考试。',
    wordType: 'noun'
  },
  {
    id: 'w127',
    german: 'die Mitte',
    chinese: '中间',
    example: 'In der Mitte des Satzes steht das Verb.',
    exampleCn: '动词在句子中间。',
    wordType: 'noun'
  },
  {
    id: 'w128',
    german: 'langsam',
    chinese: '慢的，缓慢地',
    example: 'Bitte sprechen Sie langsam!',
    exampleCn: '请说慢一点！',
    wordType: 'adj'
  },
  {
    id: 'w129',
    german: 'schnell',
    chinese: '快的，快速地',
    example: 'Er spricht zu schnell.',
    exampleCn: '他说得太快了。',
    wordType: 'adj'
  },
  {
    id: 'w130',
    german: 'wichtig',
    chinese: '重要的',
    example: 'Das ist sehr wichtig für die Prüfung.',
    exampleCn: '这对考试很重要。',
    wordType: 'adj'
  },
  {
    id: 'w131',
    german: 'richtig',
    chinese: '正确的，对的',
    example: 'Ist die Antwort richtig?',
    exampleCn: '这个答案对吗？',
    wordType: 'adj'
  },
  {
    id: 'w132',
    german: 'falsch',
    chinese: '错误的',
    example: 'Das ist leider falsch.',
    exampleCn: '很可惜，这是错的。',
    wordType: 'adj'
  },
  {
    id: 'w133',
    german: 'leicht',
    chinese: '简单的；轻的',
    example: 'Diese Übung ist sehr leicht.',
    exampleCn: '这个练习很简单。',
    wordType: 'adj'
  },
  {
    id: 'w134',
    german: 'schwer',
    chinese: '困难的；重的',
    example: 'Deutsch ist schwer, aber interessant.',
    exampleCn: '德语很难，但很有趣。',
    wordType: 'adj'
  },
  {
    id: 'w135',
    german: 'früh',
    chinese: '早的',
    example: 'Ich stehe jeden Tag früh auf.',
    exampleCn: '我每天早起。',
    wordType: 'adj'
  },
  {
    id: 'w136',
    german: 'spät',
    chinese: '晚的，迟的',
    example: 'Entschuldigung, ich bin spät.',
    exampleCn: '对不起，我来晚了。',
    wordType: 'adj'
  },
  {
    id: 'w137',
    german: 'viel',
    chinese: '多的',
    example: 'Ich habe viel zu tun.',
    exampleCn: '我有很多事要做。',
    wordType: 'adj'
  },
  {
    id: 'w138',
    german: 'wenig',
    chinese: '少的',
    example: 'Ich habe wenig Zeit.',
    exampleCn: '我时间很少。',
    wordType: 'adj'
  },
  {
    id: 'w139',
    german: 'ganz',
    chinese: '全部的；非常',
    example: 'Das ist ganz toll!',
    exampleCn: '这真是太棒了！',
    wordType: 'adj'
  },
  {
    id: 'w140',
    german: 'alle',
    chinese: '所有的，全部的',
    example: 'Alle Studenten haben die Prüfung bestanden.',
    exampleCn: '所有学生都通过了考试。',
    wordType: 'adj'
  },
  {
    id: 'w141',
    german: 'manchmal',
    chinese: '有时候',
    example: 'Manchmal verstehe ich nichts.',
    exampleCn: '有时候我什么都听不懂。',
    wordType: 'adv'
  },
  {
    id: 'w142',
    german: 'oft',
    chinese: '经常',
    example: 'Ich höre oft deutsche Podcasts.',
    exampleCn: '我经常听德语播客。',
    wordType: 'adv'
  },
  {
    id: 'w143',
    german: 'immer',
    chinese: '总是，一直',
    example: 'Ich lerne immer am Abend.',
    exampleCn: '我总是在晚上学习。',
    wordType: 'adv'
  },
  {
    id: 'w144',
    german: 'nie',
    chinese: '从不',
    example: 'Ich gebe nie auf.',
    exampleCn: '我从不放弃。',
    wordType: 'adv'
  },
  {
    id: 'w145',
    german: 'deshalb',
    chinese: '因此，所以',
    example: 'Ich habe viel gelernt, deshalb habe ich die Prüfung bestanden.',
    exampleCn: '我学了很多，因此通过了考试。',
    wordType: 'adv'
  },
  {
    id: 'w146',
    german: 'trotzdem',
    chinese: '尽管如此',
    example: 'Es war schwer, trotzdem habe ich weitergemacht.',
    exampleCn: '虽然很难，但我还是继续了。',
    wordType: 'adv'
  },
  {
    id: 'w147',
    german: 'obwohl',
    chinese: '虽然，尽管',
    example: 'Obwohl es regnet, gehe ich spazieren.',
    exampleCn: '虽然下雨，我还是去散步。',
    wordType: 'conj'
  },
  {
    id: 'w148',
    german: 'weil',
    chinese: '因为',
    example: 'Ich lerne Deutsch, weil es mir Spaß macht.',
    exampleCn: '我学德语，因为它让我快乐。',
    wordType: 'conj'
  },
  {
    id: 'w149',
    german: 'dass',
    chinese: '（引出从句）',
    example: 'Ich denke, dass Deutsch eine schöne Sprache ist.',
    exampleCn: '我认为德语是一门优美的语言。',
    wordType: 'conj'
  },
  {
    id: 'w150',
    german: 'wenn',
    chinese: '如果；当…时',
    example: 'Wenn ich Zeit habe, lerne ich Deutsch.',
    exampleCn: '如果我有时间，我就学德语。',
    wordType: 'conj'
  },
  {
    id: 'w151',
    german: 'als',
    chinese: '当…时（过去一次）',
    example: 'Als ich in Deutschland war, habe ich viel gelernt.',
    exampleCn: '当我在德国时，我学了很多。',
    wordType: 'conj'
  },
  {
    id: 'w152',
    german: 'werden',
    chinese: '成为；将（将来时）',
    example: 'Ich werde Deutschlehrerin.',
    exampleCn: '我将成为一名德语老师。',
    conjugation: 'wird, wurde, ist geworden',
    wordType: 'verb'
  },
  {
    id: 'w153',
    german: 'können',
    chinese: '可以，能够',
    example: 'Ich kann schon Deutsch sprechen.',
    exampleCn: '我已经会说德语了。',
    conjugation: 'kann, konnte, hat gekonnt',
    wordType: 'verb'
  },
  {
    id: 'w154',
    german: 'müssen',
    chinese: '必须',
    example: 'Ich muss für die Prüfung lernen.',
    exampleCn: '我必须为考试学习。',
    conjugation: 'muss, musste, hat gemusst',
    wordType: 'verb'
  },
  {
    id: 'w155',
    german: 'dürfen',
    chinese: '允许',
    example: 'Hier darf man nicht rauchen.',
    exampleCn: '这里不允许吸烟。',
    conjugation: 'darf, durfte, hat gedurft',
    wordType: 'verb'
  },
  {
    id: 'w156',
    german: 'sollen',
    chinese: '应该',
    example: 'Du sollst mehr Deutsch sprechen.',
    exampleCn: '你应该多说德语。',
    conjugation: 'soll, sollte, hat gesollt',
    wordType: 'verb'
  },
  {
    id: 'w157',
    german: 'wollen',
    chinese: '想要',
    example: 'Ich will Deutsch lernen.',
    exampleCn: '我想要学德语。',
    conjugation: 'will, wollte, hat gewollt',
    wordType: 'verb'
  },
  {
    id: 'w158',
    german: 'mögen',
    chinese: '喜欢',
    example: 'Ich mag deutsche Musik.',
    exampleCn: '我喜欢德语音乐。',
    conjugation: 'mag, mochte, hat gemocht',
    wordType: 'verb'
  },
  {
    id: 'w159',
    german: 'möchten',
    chinese: '想要（礼貌/愿望）',
    example: 'Ich möchte Deutsch lernen.',
    exampleCn: '我想学德语。',
    wordType: 'verb'
  },
  {
    id: 'w160',
    german: 'gehen',
    chinese: '去；走',
    example: 'Ich gehe in die Bibliothek.',
    exampleCn: '我去图书馆。',
    conjugation: 'geht, ging, ist gegangen',
    wordType: 'verb'
  },
  {
    id: 'w161',
    german: 'kommen',
    chinese: '来',
    example: 'Kommst du aus China?',
    exampleCn: '你来自中国吗？',
    conjugation: 'kommt, kam, ist gekommen',
    wordType: 'verb'
  },
  {
    id: 'w162',
    german: 'bleiben',
    chinese: '停留，留下',
    example: 'Ich bleibe zu Hause.',
    exampleCn: '我待在家里。',
    conjugation: 'bleibt, blieb, ist geblieben',
    wordType: 'verb'
  },
  {
    id: 'w163',
    german: 'legen',
    chinese: '平放（放置）',
    example: 'Ich lege das Buch auf den Tisch.',
    exampleCn: '我把书放在桌子上。',
    case: '+ Akkusativ (wohin?)',
    conjugation: 'legt, legte, hat gelegt',
    wordType: 'verb'
  },
  {
    id: 'w164',
    german: 'liegen',
    chinese: '平放着（位置）',
    example: 'Das Buch liegt auf dem Tisch.',
    exampleCn: '书在桌子上放着。',
    case: '+ Dativ (wo?)',
    conjugation: 'liegt, lag, hat gelegen',
    wordType: 'verb'
  },
  {
    id: 'w165',
    german: 'stellen',
    chinese: '竖放（放置）',
    example: 'Ich stelle die Vase auf den Tisch.',
    exampleCn: '我把花瓶放在桌子上。',
    case: '+ Akkusativ (wohin?)',
    conjugation: 'stellt, stellte, hat gestellt',
    wordType: 'verb'
  },
  {
    id: 'w166',
    german: 'stehen',
    chinese: '竖放着（位置）',
    example: 'Die Vase steht auf dem Tisch.',
    exampleCn: '花瓶在桌子上放着。',
    case: '+ Dativ (wo?)',
    conjugation: 'steht, stand, hat gestanden',
    wordType: 'verb'
  },
  {
    id: 'w167',
    german: 'setzen',
    chinese: '坐下（放置）',
    example: 'Ich setze mich auf den Stuhl.',
    exampleCn: '我坐到椅子上。',
    case: '+ Akkusativ (wohin?)',
    conjugation: 'setzt, setzte, hat gesetzt',
    wordType: 'verb'
  },
  {
    id: 'w168',
    german: 'sitzen',
    chinese: '坐着（位置）',
    example: 'Ich sitze auf dem Stuhl.',
    exampleCn: '我坐在椅子上。',
    case: '+ Dativ (wo?)',
    conjugation: 'sitzt, saß, hat gesessen',
    wordType: 'verb'
  },
  {
    id: 'w169',
    german: 'das Mittagessen',
    chinese: '午餐',
    example: 'Das Mittagessen in der Mensa ist gut.',
    exampleCn: '食堂的午餐不错。',
    wordType: 'noun'
  },
  {
    id: 'w170',
    german: 'das Frühstück',
    chinese: '早餐',
    example: 'Zum Frühstück esse ich Brot und trinke Kaffee.',
    exampleCn: '早餐我吃面包喝咖啡。',
    wordType: 'noun'
  },
  {
    id: 'w171',
    german: 'das Abendessen',
    chinese: '晚餐',
    example: 'Zum Abendessen koche ich oft Nudeln.',
    exampleCn: '晚餐我经常做面条。',
    wordType: 'noun'
  },
  {
    id: 'w172',
    german: 'bestellen',
    chinese: '点餐；订购',
    example: 'Ich bestelle einen Kaffee.',
    exampleCn: '我点一杯咖啡。',
    conjugation: 'bestellt, bestellte, hat bestellt',
    wordType: 'verb'
  },
  {
    id: 'w173',
    german: 'empfehlen',
    chinese: '推荐',
    example: 'Kannst du mir ein gutes Restaurant empfehlen?',
    exampleCn: '你能推荐一家好餐厅吗？',
    case: '+ Dativ + Akkusativ',
    conjugation: 'empfiehlt, empfahl, hat empfohlen',
    wordType: 'verb'
  },
  {
    id: 'w174',
    german: 'schmecken',
    chinese: '尝起来，好吃',
    example: 'Das Essen schmeckt sehr gut.',
    exampleCn: '这食物很好吃。',
    case: '+ Dativ (jemandem schmecken)',
    conjugation: 'schmeckt, schmeckte, hat geschmeckt',
    wordType: 'verb'
  },
  {
    id: 'w175',
    german: 'probieren',
    chinese: '尝试',
    example: 'Probier mal die deutsche Wurst!',
    exampleCn: '尝尝这个德国香肠！',
    conjugation: 'probiert, probierte, hat probiert',
    wordType: 'verb'
  },

  // ===== "新编大学德语第二册" 核心词汇 + 补充 =====
  {
    id: 'w176',
    german: 'der Einfluss',
    chinese: '影响',
    example: 'Die Medien haben einen großen Einfluss auf die Gesellschaft.',
    exampleCn: '媒体对社会有巨大影响。',
    preposition: 'Einfluss auf (+Akk.)',
    wordType: 'noun'
  },
  {
    id: 'w177',
    german: 'die Meinung',
    chinese: '意见，看法',
    example: 'Meiner Meinung nach ist Deutsch eine schöne Sprache.',
    exampleCn: '在我看来，德语是一门优美的语言。',
    preposition: 'Meinung nach (+D.) 或 Meinung über (+Akk.)',
    wordType: 'noun'
  },
  {
    id: 'w178',
    german: 'die Gesellschaft',
    chinese: '社会',
    example: 'Die deutsche Gesellschaft ist multikulturell.',
    exampleCn: '德国社会是多元文化的。',
    wordType: 'noun'
  },
  {
    id: 'w179',
    german: 'das Mitglied',
    chinese: '成员',
    example: 'Ich bin Mitglied im Deutschclub.',
    exampleCn: '我是德语俱乐部的成员。',
    wordType: 'noun'
  },
  {
    id: 'w180',
    german: 'die Regierung',
    chinese: '政府',
    example: 'Die Regierung hat neue Gesetze erlassen.',
    exampleCn: '政府颁布了新法律。',
    wordType: 'noun'
  },
  {
    id: 'w181',
    german: 'das Gesetz',
    chinese: '法律',
    example: 'Das neue Gesetz tritt im Januar in Kraft.',
    exampleCn: '新法律一月份生效。',
    wordType: 'noun'
  },
  {
    id: 'w182',
    german: 'die Politik',
    chinese: '政治',
    example: 'Ich interessiere mich für Politik.',
    exampleCn: '我对政治感兴趣。',
    wordType: 'noun'
  },
  {
    id: 'w183',
    german: 'die Wirtschaft',
    chinese: '经济',
    example: 'Die deutsche Wirtschaft ist stark.',
    exampleCn: '德国经济强劲。',
    wordType: 'noun'
  },
  {
    id: 'w184',
    german: 'die Wissenschaft',
    chinese: '科学',
    example: 'Die Wissenschaft macht ständig Fortschritte.',
    exampleCn: '科学在不断进步。',
    wordType: 'noun'
  },
  {
    id: 'w185',
    german: 'die Forschung',
    chinese: '研究',
    example: 'Die Forschung an der Universität ist bekannt.',
    exampleCn: '这所大学的研究很有名。',
    wordType: 'noun'
  },
  {
    id: 'w186',
    german: 'die Erfindung',
    chinese: '发明',
    example: 'Das war eine wichtige Erfindung.',
    exampleCn: '那是一个重要的发明。',
    wordType: 'noun'
  },
  {
    id: 'w187',
    german: 'die Maschine',
    chinese: '机器',
    example: 'Die Maschine arbeitet automatisch.',
    exampleCn: '这台机器自动化工作。',
    wordType: 'noun'
  },
  {
    id: 'w188',
    german: 'die Technik',
    chinese: '技术',
    example: 'Die Technik entwickelt sich schnell.',
    exampleCn: '技术发展很快。',
    wordType: 'noun'
  },
  {
    id: 'w189',
    german: 'der Computer',
    chinese: '电脑',
    example: 'Ich arbeite jeden Tag am Computer.',
    exampleCn: '我每天都在电脑前工作。',
    wordType: 'noun'
  },
  {
    id: 'w190',
    german: 'das Internet',
    chinese: '互联网',
    example: 'Im Internet findet man viele Informationen.',
    exampleCn: '在互联网上可以找到很多信息。',
    wordType: 'noun'
  },
  {
    id: 'w191',
    german: 'die Information',
    chinese: '信息',
    example: 'Ich brauche mehr Informationen über den Kurs.',
    exampleCn: '我需要更多关于这个课程的信息。',
    wordType: 'noun'
  },
  {
    id: 'w192',
    german: 'die Nachricht',
    chinese: '消息，新闻',
    example: 'Ich lese jeden Morgen die Nachrichten.',
    exampleCn: '我每天早上看新闻。',
    wordType: 'noun'
  },
  {
    id: 'w193',
    german: 'der Artikel',
    chinese: '文章；冠词',
    example: 'Der Artikel ist sehr interessant.',
    exampleCn: '这篇文章很有趣。',
    wordType: 'noun'
  },
  {
    id: 'w194',
    german: 'die Zeitung',
    chinese: '报纸',
    example: 'Ich lese gern die Zeitung am Morgen.',
    exampleCn: '我喜欢早上读报纸。',
    wordType: 'noun'
  },
  {
    id: 'w195',
    german: 'die Zeitschrift',
    chinese: '杂志',
    example: 'Diese Zeitschrift erscheint einmal im Monat.',
    exampleCn: '这本杂志每月出一期。',
    wordType: 'noun'
  },
  {
    id: 'w196',
    german: 'die Kultur',
    chinese: '文化',
    example: 'Deutsche Kultur ist sehr vielfältig.',
    exampleCn: '德国文化非常多样。',
    wordType: 'noun'
  },
  {
    id: 'w197',
    german: 'die Geschichte',
    chinese: '历史；故事',
    example: 'Deutschland hat eine lange Geschichte.',
    exampleCn: '德国有悠久的历史。',
    wordType: 'noun'
  },
  {
    id: 'w198',
    german: 'die Literatur',
    chinese: '文学',
    example: 'Goethe und Schiller sind berühmte deutsche Literatur.',
    exampleCn: '歌德和席勒是著名的德国文学人物。',
    wordType: 'noun'
  },
  {
    id: 'w199',
    german: 'die Kunst',
    chinese: '艺术',
    example: 'Die moderne Kunst gefällt mir.',
    exampleCn: '我喜欢现代艺术。',
    wordType: 'noun'
  },
  {
    id: 'w200',
    german: 'die Musik',
    chinese: '音乐',
    example: 'Klassische Musik ist entspannend.',
    exampleCn: '古典音乐很放松。',
    wordType: 'noun'
  },
  {
    id: 'w201',
    german: 'der Film',
    chinese: '电影',
    example: 'Der Film läuft im Kino.',
    exampleCn: '这部电影正在电影院上映。',
    wordType: 'noun'
  },
  {
    id: 'w202',
    german: 'die Umwelt',
    chinese: '环境',
    example: 'Wir müssen die Umwelt schützen.',
    exampleCn: '我们必须保护环境。',
    wordType: 'noun'
  },
  {
    id: 'w203',
    german: 'die Natur',
    chinese: '自然',
    example: 'Die Natur in der Schweiz ist wunderschön.',
    exampleCn: '瑞士的自然风光非常美丽。',
    wordType: 'noun'
  },
  {
    id: 'w204',
    german: 'die Luft',
    chinese: '空气',
    example: 'Die Luft auf dem Land ist frischer.',
    exampleCn: '乡村的空气更新鲜。',
    wordType: 'noun'
  },
  {
    id: 'w205',
    german: 'das Wasser',
    chinese: '水',
    example: 'Hier kann man das Wasser trinken.',
    exampleCn: '这里的水可以喝。',
    wordType: 'noun'
  },
  {
    id: 'w206',
    german: 'die Sonne',
    chinese: '太阳',
    example: 'Die Sonne scheint heute sehr schön.',
    exampleCn: '今天阳光很好。',
    wordType: 'noun'
  },
  {
    id: 'w207',
    german: 'das Wetter',
    chinese: '天气',
    example: 'Das Wetter ist heute schlecht.',
    exampleCn: '今天天气不好。',
    wordType: 'noun'
  },
  {
    id: 'w208',
    german: 'der Regen',
    chinese: '雨',
    example: 'Der Regen hört um 5 Uhr auf.',
    exampleCn: '雨5点停。',
    wordType: 'noun'
  },
  {
    id: 'w209',
    german: 'der Schnee',
    chinese: '雪',
    example: 'Im Winter liegt überall Schnee.',
    exampleCn: '冬天到处是雪。',
    wordType: 'noun'
  },
  {
    id: 'w210',
    german: 'scheinen',
    chinese: '照耀；似乎',
    example: 'Die Sonne scheint.',
    exampleCn: '太阳在照耀。',
    conjugation: 'scheint, schien, hat geschienen',
    preposition: 'scheinen + zu + Inf. 似乎',
    wordType: 'verb'
  },
  {
    id: 'w211',
    german: 'der Wind',
    chinese: '风',
    example: 'Der Wind weht stark.',
    exampleCn: '风很大。',
    wordType: 'noun'
  },
  {
    id: 'w212',
    german: 'die Jahreszeit',
    chinese: '季节',
    example: 'Der Herbst ist meine Lieblingsjahreszeit.',
    exampleCn: '秋天是我最喜欢的季节。',
    wordType: 'noun'
  },
  {
    id: 'w213',
    german: 'die Richtung',
    chinese: '方向',
    example: 'In welche Richtung müssen wir gehen?',
    exampleCn: '我们必须往哪个方向走？',
    wordType: 'noun'
  },
  {
    id: 'w214',
    german: 'der Ort',
    chinese: '地点，地方',
    example: 'Das ist ein schöner Ort.',
    exampleCn: '这是一个美丽的地方。',
    wordType: 'noun'
  },
  {
    id: 'w215',
    german: 'der Platz',
    chinese: '位置；广场',
    example: 'Ist dieser Platz noch frei?',
    exampleCn: '这个位置还空着吗？',
    wordType: 'noun'
  },
  {
    id: 'w216',
    german: 'die Haltestelle',
    chinese: '（公交）车站',
    example: 'Die Haltestelle ist gleich um die Ecke.',
    exampleCn: '车站就在拐角处。',
    wordType: 'noun'
  },
  {
    id: 'w217',
    german: 'der Verkehr',
    chinese: '交通',
    example: 'Der Verkehr in der Stadt ist sehr stark.',
    exampleCn: '市区的交通很繁忙。',
    wordType: 'noun'
  },
  {
    id: 'w218',
    german: 'die Umleitung',
    chinese: '绕行，绕路',
    example: 'Wegen Bauarbeiten gibt es eine Umleitung.',
    exampleCn: '由于施工，需要绕行。',
    wordType: 'noun'
  },
  {
    id: 'w219',
    german: 'die Verbindung',
    chinese: '连接；联系',
    example: 'Die Verbindung zum Internet ist schlecht.',
    exampleCn: '互联网连接不好。',
    wordType: 'noun'
  },
  {
    id: 'w220',
    german: 'die Entscheidung',
    chinese: '决定',
    example: 'Ich habe eine wichtige Entscheidung getroffen.',
    exampleCn: '我做了一个重要的决定。',
    preposition: 'Entscheidung für (+Akk.) / gegen (+Akk.)',
    wordType: 'noun'
  },
  {
    id: 'w221',
    german: 'sich entscheiden für',
    chinese: '决定（做某事）',
    example: 'Ich habe mich für Deutsch entschieden.',
    exampleCn: '我选择了德语。',
    preposition: 'sich entscheiden für (+Akk.)',
    conjugation: 'entscheidet, entschied, hat entschieden',
    wordType: 'verb'
  },
  {
    id: 'w222',
    german: 'die Wahl',
    chinese: '选择；选举',
    example: 'Die Wahl fällt mir schwer.',
    exampleCn: '选择对我来说很难。',
    wordType: 'noun'
  },
  {
    id: 'w223',
    german: 'der Grund',
    chinese: '原因，理由',
    example: 'Der Grund für die Verspätung ist der Schnee.',
    exampleCn: '迟到的原因是下雪。',
    preposition: 'Grund für (+Akk.)',
    wordType: 'noun'
  },
  {
    id: 'w224',
    german: 'der Erfolg',
    chinese: '成功',
    example: 'Der Erfolg kommt mit der Übung.',
    exampleCn: '练习带来成功。',
    wordType: 'noun'
  },
  {
    id: 'w225',
    german: 'gelingen',
    chinese: '成功（做某事）',
    example: 'Die Prüfung ist mir gut gelungen.',
    exampleCn: '我考试很成功。',
    case: '+ Dativ (jemandem gelingt etwas)',
    conjugation: 'gelingt, gelang, ist gelungen',
    wordType: 'verb'
  },
  {
    id: 'w226',
    german: 'der Versuch',
    chinese: '尝试',
    example: 'Der Versuch war erfolgreich.',
    exampleCn: '尝试成功了。',
    wordType: 'noun'
  },
  {
    id: 'w227',
    german: 'die Gefahr',
    chinese: '危险',
    example: 'Das ist eine große Gefahr.',
    exampleCn: '这是一个很大的危险。',
    preposition: 'Gefahr für (+Akk.)',
    wordType: 'noun'
  },
  {
    id: 'w228',
    german: 'die Sicherheit',
    chinese: '安全',
    example: 'Die Sicherheit ist sehr wichtig.',
    exampleCn: '安全非常重要。',
    wordType: 'noun'
  },
  {
    id: 'w229',
    german: 'die Wahrheit',
    chinese: '真相，事实',
    example: 'Sag mir die Wahrheit!',
    exampleCn: '告诉我真相！',
    wordType: 'noun'
  },
  {
    id: 'w230',
    german: 'die Hilfe',
    chinese: '帮助',
    example: 'Vielen Dank für deine Hilfe.',
    exampleCn: '非常感谢你的帮助。',
    preposition: 'Hilfe bei (+D.)',
    wordType: 'noun'
  },
  {
    id: 'w231',
    german: 'unterstützen',
    chinese: '支持',
    example: 'Meine Eltern unterstützen mich sehr.',
    exampleCn: '我的父母非常支持我。',
    conjugation: 'unterstützt, unterstützte, hat unterstützt',
    wordType: 'verb'
  },
  {
    id: 'w232',
    german: 'leisten',
    chinese: '完成，做出',
    example: 'Sie hat gute Arbeit geleistet.',
    exampleCn: '她做出了很好的工作。',
    conjugation: 'leistet, leistete, hat geleistet',
    wordType: 'verb'
  },
  {
    id: 'w233',
    german: 'der Beitrag',
    chinese: '贡献；文章',
    example: 'Er hat einen wichtigen Beitrag geleistet.',
    exampleCn: '他做出了重要贡献。',
    wordType: 'noun'
  },
  {
    id: 'w234',
    german: 'die Leistung',
    chinese: '成绩，成就；性能',
    example: 'Seine Leistung in der Prüfung war sehr gut.',
    exampleCn: '他的考试成绩非常好。',
    wordType: 'noun'
  },
  {
    id: 'w235',
    german: 'die Verantwortung',
    chinese: '责任',
    example: 'Ich übernehme die Verantwortung dafür.',
    exampleCn: '我对此负责。',
    preposition: 'Verantwortung für (+Akk.)',
    wordType: 'noun'
  },
  {
    id: 'w236',
    german: 'die Pflicht',
    chinese: '义务，职责',
    example: 'Es ist meine Pflicht zu lernen.',
    exampleCn: '学习是我的义务。',
    wordType: 'noun'
  },
  {
    id: 'w237',
    german: 'der Vertrag',
    chinese: '合同',
    example: 'Ich habe den Vertrag unterschrieben.',
    exampleCn: '我签了合同。',
    wordType: 'noun'
  },
  {
    id: 'w238',
    german: 'das Ziel',
    chinese: '目标',
    example: 'Mein Ziel ist es, Deutsch zu lernen.',
    exampleCn: '我的目标是学德语。',
    wordType: 'noun'
  },
  {
    id: 'w239',
    german: 'erreichen',
    chinese: '达到，实现',
    example: 'Ich habe mein Ziel erreicht.',
    exampleCn: '我达到了目标。',
    conjugation: 'erreicht, erreichte, hat erreicht',
    wordType: 'verb'
  },
  {
    id: 'w240',
    german: 'die Schwäche',
    chinese: '弱点，薄弱',
    example: 'Jeder hat seine Stärken und Schwächen.',
    exampleCn: '每个人都有优点和缺点。',
    wordType: 'noun'
  },
  {
    id: 'w241',
    german: 'die Stärke',
    chinese: '优点；强度',
    example: 'Geduld ist meine Stärke.',
    exampleCn: '耐心是我的优点。',
    wordType: 'noun'
  },
  {
    id: 'w242',
    german: 'der Mut',
    chinese: '勇气',
    example: 'Habe Mut, Deutsch zu sprechen!',
    exampleCn: '勇敢地说德语！',
    wordType: 'noun'
  },
  {
    id: 'w243',
    german: 'die Angst',
    chinese: '害怕，恐惧',
    example: 'Ich habe Angst vor der Prüfung.',
    exampleCn: '我害怕考试。',
    preposition: 'Angst vor (+D.)',
    wordType: 'noun'
  },
  {
    id: 'w244',
    german: 'die Freude',
    chinese: '快乐，喜悦',
    example: 'Das Lernen macht mir große Freude.',
    exampleCn: '学习给我带来很大快乐。',
    preposition: 'Freude an (+D.) / über (+Akk.)',
    wordType: 'noun'
  },
  {
    id: 'w245',
    german: 'der Spaß',
    chinese: '乐趣',
    example: 'Es macht mir Spaß, Deutsch zu lernen.',
    exampleCn: '学德语对我来说很有趣。',
    wordType: 'noun'
  },
  {
    id: 'w246',
    german: 'die Laune',
    chinese: '情绪，心情',
    example: 'Ich bin guter Laune.',
    exampleCn: '我心情很好。',
    wordType: 'noun'
  },
  {
    id: 'w247',
    german: 'die Lust',
    chinese: '兴趣，兴致',
    example: 'Ich habe keine Lust zu lernen.',
    exampleCn: '我没有学习的兴致。',
    wordType: 'noun'
  },
  {
    id: 'w248',
    german: 'das Gefühl',
    chinese: '感觉，感受',
    example: 'Ich habe ein gutes Gefühl.',
    exampleCn: '我有个好感觉。',
    wordType: 'noun'
  },
  {
    id: 'w249',
    german: 'die Erwartung',
    chinese: '期待，期望',
    example: 'Meine Erwartungen wurden übertroffen.',
    exampleCn: '我的期望被超出了。',
    wordType: 'noun'
  },
  {
    id: 'w250',
    german: 'die Hoffnung',
    chinese: '希望',
    example: 'Ich habe die Hoffnung nicht aufgegeben.',
    exampleCn: '我没有放弃希望。',
    wordType: 'noun'
  },
  {
    id: 'w251',
    german: 'sich gewöhnen an',
    chinese: '习惯于',
    example: 'Ich habe mich an das deutsche Essen gewöhnt.',
    exampleCn: '我已经习惯了德国饮食。',
    preposition: 'sich gewöhnen an (+Akk.)',
    conjugation: 'gewohnt, gewöhnte, hat gewöhnt',
    wordType: 'verb'
  },
  {
    id: 'w252',
    german: 'sich kümmern um',
    chinese: '照顾，关心',
    example: 'Er kümmert sich um seine Großeltern.',
    exampleCn: '他照顾他的祖父母。',
    preposition: 'sich kümmern um (+Akk.)',
    conjugation: 'kümmert, kümmerte, hat gekümmert',
    wordType: 'verb'
  },
  {
    id: 'w253',
    german: 'sich handeln um',
    chinese: '涉及，是关于',
    example: 'Es handelt sich um ein wichtiges Problem.',
    exampleCn: '这涉及一个重要问题。',
    wordType: 'verb'
  },
  {
    id: 'w254',
    german: 'bestehen aus',
    chinese: '由…组成',
    example: 'Die Prüfung besteht aus drei Teilen.',
    exampleCn: '考试由三部分组成。',
    preposition: 'bestehen aus (+D.)',
    wordType: 'verb'
  },
  {
    id: 'w255',
    german: 'bestehen auf',
    chinese: '坚持',
    example: 'Er besteht auf seiner Meinung.',
    exampleCn: '他坚持他的意见。',
    preposition: 'bestehen auf (+D.)',
    wordType: 'verb'
  },
  {
    id: 'w256',
    german: 'verzichten auf',
    chinese: '放弃',
    example: 'Ich verzichte auf das Dessert.',
    exampleCn: '我放弃甜点。',
    preposition: 'verzichten auf (+Akk.)',
    conjugation: 'verzichtet, verzichtete, hat verzichtet',
    wordType: 'verb'
  },
  {
    id: 'w257',
    german: 'teilnehmen an',
    chinese: '参加',
    example: 'Ich nehme an dem Kurs teil.',
    exampleCn: '我参加这个课程。',
    preposition: 'teilnehmen an (+D.)',
    conjugation: 'nimmt teil, nahm teil, hat teilgenommen',
    wordType: 'verb'
  },
  {
    id: 'w258',
    german: 'sich beschäftigen mit',
    chinese: '从事，忙于',
    example: 'Ich beschäftige mich mit der Grammatik.',
    exampleCn: '我在研究语法。',
    preposition: 'sich beschäftigen mit (+D.)',
    conjugation: 'beschäftigt, beschäftigte, hat beschäftigt',
    wordType: 'verb'
  },
  {
    id: 'w259',
    german: 'sich unterhalten über',
    chinese: '谈论',
    example: 'Wir unterhalten uns über die Prüfung.',
    exampleCn: '我们在谈论考试。',
    preposition: 'sich unterhalten über (+Akk.)',
    conjugation: 'unterhält, unterhielt, hat unterhalten',
    wordType: 'verb'
  },
  {
    id: 'w260',
    german: 'diskutieren über',
    chinese: '讨论',
    example: 'Wir diskutieren über das Thema.',
    exampleCn: '我们讨论这个话题。',
    preposition: 'diskutieren über (+Akk.)',
    conjugation: 'diskutiert, diskutierte, hat diskutiert',
    wordType: 'verb'
  },
  {
    id: 'w261',
    german: 'nachdenken über',
    chinese: '思考，考虑',
    example: 'Ich denke über das Problem nach.',
    exampleCn: '我在思考这个问题。',
    preposition: 'nachdenken über (+Akk.)',
    conjugation: 'denkt nach, dachte nach, hat nachgedacht',
    wordType: 'verb'
  },
  {
    id: 'w262',
    german: 'warten auf',
    chinese: '等待',
    example: 'Ich warte auf den Bus.',
    exampleCn: '我在等公交车。',
    preposition: 'warten auf (+Akk.)',
    conjugation: 'wartet, wartete, hat gewartet',
    wordType: 'verb'
  },
  {
    id: 'w263',
    german: 'sich sehnen nach',
    chinese: '渴望，思念',
    example: 'Ich sehne mich nach meiner Familie.',
    exampleCn: '我想念我的家人。',
    preposition: 'sich sehnen nach (+D.)',
    wordType: 'verb'
  },
  {
    id: 'w264',
    german: 'sich freuen auf',
    chinese: '期待（未来）',
    example: 'Ich freue mich auf die Ferien.',
    exampleCn: '我期待假期。',
    preposition: 'sich freuen auf (+Akk.)',
    wordType: 'verb'
  },
  {
    id: 'w265',
    german: 'sich freuen über',
    chinese: '对…感到高兴（已发生）',
    example: 'Ich freue mich über deinen Besuch.',
    exampleCn: '我对你的来访感到高兴。',
    preposition: 'sich freuen über (+Akk.)',
    wordType: 'verb'
  },
  {
    id: 'w266',
    german: 'sich ärgern über',
    chinese: '对…生气',
    example: 'Er ärgert sich über den Fehler.',
    exampleCn: '他对这个错误很生气。',
    preposition: 'sich ärgern über (+Akk.)',
    wordType: 'verb'
  },
  {
    id: 'w267',
    german: 'sich wundern über',
    chinese: '对…感到惊讶',
    example: 'Ich wundere mich über seine Leistung.',
    exampleCn: '我对他的成绩感到惊讶。',
    preposition: 'sich wundern über (+Akk.)',
    wordType: 'verb'
  },
  {
    id: 'w268',
    german: 'sich bewerben um',
    chinese: '申请',
    example: 'Ich bewerbe mich um ein Stipendium.',
    exampleCn: '我申请一份奖学金。',
    preposition: 'sich bewerben um (+Akk.)',
    conjugation: 'bewirbt, bewarb, hat beworben',
    wordType: 'verb'
  },
  {
    id: 'w269',
    german: 'sich bedanken bei',
    chinese: '感谢',
    example: 'Ich bedanke mich bei dir für die Hilfe.',
    exampleCn: '我感谢你的帮助。',
    preposition: 'sich bedanken bei (+D.) für (+Akk.)',
    wordType: 'verb'
  },
  {
    id: 'w270',
    german: 'sich entschuldigen bei',
    chinese: '道歉',
    example: 'Ich entschuldige mich bei dir für den Fehler.',
    exampleCn: '我为这个错误向你道歉。',
    preposition: 'sich entschuldigen bei (+D.) für (+Akk.)',
    wordType: 'verb'
  },
  {
    id: 'w271',
    german: 'ab/hängen von',
    chinese: '取决于',
    example: 'Das hängt vom Wetter ab.',
    exampleCn: '这取决于天气。',
    preposition: 'abhängen von (+D.)',
    conjugation: 'hängt ab, hing ab, hat abgehangen',
    wordType: 'verb'
  },
  {
    id: 'w272',
    german: 'unterscheiden',
    chinese: '区分，区别',
    example: 'Kannst du die beiden Wörter unterscheiden?',
    exampleCn: '你能区分这两个词吗？',
    conjugation: 'unterscheidet, unterschied, hat unterschieden',
    wordType: 'verb'
  },
  {
    id: 'w273',
    german: 'vergleichen',
    chinese: '比较',
    example: 'Vergleiche die beiden Texte!',
    exampleCn: '比较这两篇文章！',
    conjugation: 'vergleicht, verglich, hat verglichen',
    wordType: 'verb'
  },
  {
    id: 'w274',
    german: 'der Vergleich',
    chinese: '比较',
    example: 'Im Vergleich zu Deutschland ist China größer.',
    exampleCn: '与德国相比，中国更大。',
    preposition: 'im Vergleich zu (+D.)',
    wordType: 'noun'
  },
  {
    id: 'w275',
    german: 'der Unterschied',
    chinese: '区别',
    example: 'Der Unterschied ist klein.',
    exampleCn: '区别很小。',
    preposition: 'Unterschied zwischen (+D.)',
    wordType: 'noun'
  },
  {
    id: 'w276',
    german: 'ähnlich',
    chinese: '相似的',
    example: 'Die beiden Wörter sind ähnlich.',
    exampleCn: '这两个词相似。',
    preposition: 'ähnlich (+D.)',
    wordType: 'adj'
  },
  {
    id: 'w277',
    german: 'selten',
    chinese: '很少的，罕见的',
    example: 'Ich gehe selten ins Kino.',
    exampleCn: '我很少去电影院。',
    wordType: 'adj'
  },
  {
    id: 'w278',
    german: 'regelmäßig',
    chinese: '定期的，有规律的',
    example: 'Ich lerne regelmäßig Deutsch.',
    exampleCn: '我定期学习德语。',
    wordType: 'adj'
  },
  {
    id: 'w279',
    german: 'ungefähr',
    chinese: '大约',
    example: 'Ich lerne ungefähr zwei Stunden pro Tag.',
    exampleCn: '我每天大约学两小时。',
    wordType: 'adv'
  },
  {
    id: 'w280',
    german: 'mindestens',
    chinese: '至少',
    example: 'Du sollst mindestens eine Stunde lernen.',
    exampleCn: '你至少应该学习一小时。',
    wordType: 'adv'
  },
  {
    id: 'w281',
    german: 'höchstens',
    chinese: '至多',
    example: 'Das dauert höchstens zehn Minuten.',
    exampleCn: '这最多需要十分钟。',
    wordType: 'adv'
  },
  {
    id: 'w282',
    german: 'fast',
    chinese: '几乎',
    example: 'Ich bin fast fertig.',
    exampleCn: '我几乎完成了。',
    wordType: 'adv'
  },
  {
    id: 'w283',
    german: 'besonders',
    chinese: '特别地',
    example: 'Besonders die Grammatik ist schwer.',
    exampleCn: '特别是语法很难。',
    wordType: 'adv'
  },
  {
    id: 'w284',
    german: 'eigentlich',
    chinese: '实际上，其实',
    example: 'Eigentlich wollte ich heute lernen.',
    exampleCn: '其实我今天本来想学习的。',
    wordType: 'adv'
  },
  {
    id: 'w285',
    german: 'allerdings',
    chinese: '不过，但是',
    example: 'Das ist gut. Allerdings ist es teuer.',
    exampleCn: '这很好。不过很贵。',
    wordType: 'adv'
  },
  {
    id: 'w286',
    german: 'jedenfalls',
    chinese: '无论如何',
    example: 'Jedenfalls habe ich es versucht.',
    exampleCn: '无论如何我试过了。',
    wordType: 'adv'
  },
  {
    id: 'w287',
    german: 'außerdem',
    chinese: '此外',
    example: 'Außerdem muss ich noch einkaufen.',
    exampleCn: '此外我还得买东西。',
    wordType: 'adv'
  },
  {
    id: 'w288',
    german: 'dagegen',
    chinese: '对此；相反',
    example: 'Ich habe nichts dagegen.',
    exampleCn: '我对此没有意见。',
    wordType: 'adv'
  },
  {
    id: 'w289',
    german: 'darum',
    chinese: '因此',
    example: 'Darum habe ich keine Zeit.',
    exampleCn: '因此我没有时间。',
    wordType: 'adv'
  },
  {
    id: 'w290',
    german: 'trotz',
    chinese: '尽管',
    example: 'Trotz des Regens ging ich spazieren.',
    exampleCn: '尽管下雨，我还是去散步了。',
    case: 'trotz + Genitiv (书面) / + Dativ (口语)',
    wordType: 'prep'
  },
  {
    id: 'w291',
    german: 'wegen',
    chinese: '因为，由于',
    example: 'Wegen des Schnees kommt der Zug zu spät.',
    exampleCn: '由于下雪，火车晚点了。',
    case: 'wegen + Genitiv / + Dativ (口语)',
    wordType: 'prep'
  },
  {
    id: 'w292',
    german: 'statt',
    chinese: '代替，而不是',
    example: 'Statt zu lernen, sieht er fern.',
    exampleCn: '他不学习，而是在看电视。',
    wordType: 'prep'
  },
  {
    id: 'w293',
    german: 'ohne',
    chinese: '没有',
    example: 'Ohne Fleiß kein Preis.',
    exampleCn: '不劳无获。',
    case: 'ohne + Akkusativ',
    wordType: 'prep'
  },
  {
    id: 'w294',
    german: 'gegen',
    chinese: '反对；大约；对着',
    example: 'Ich bin gegen diesen Plan.',
    exampleCn: '我反对这个计划。',
    case: 'gegen + Akkusativ',
    wordType: 'prep'
  },
  {
    id: 'w295',
    german: 'entlang',
    chinese: '沿着',
    example: 'Gehen Sie die Straße entlang!',
    exampleCn: '请沿着这条街走！',
    case: '+ Akkusativ (后置)',
    wordType: 'prep'
  },
  {
    id: 'w296',
    german: 'durch',
    chinese: '通过，穿过',
    example: 'Wir gehen durch den Park.',
    exampleCn: '我们穿过公园。',
    case: 'durch + Akkusativ',
    wordType: 'prep'
  },
  {
    id: 'w297',
    german: 'um',
    chinese: '围绕；在…时；为了',
    example: 'Um 8 Uhr beginnt der Unterricht.',
    exampleCn: '8点开始上课。',
    wordType: 'prep'
  },
  {
    id: 'w298',
    german: 'bis',
    chinese: '直到',
    example: 'Bis morgen!',
    exampleCn: '明天见！',
    wordType: 'prep'
  },
  {
    id: 'w299',
    german: 'entweder...oder',
    chinese: '要么…要么…',
    example: 'Entweder du lernst oder du gehst.',
    exampleCn: '要么你学习，要么你走。',
    wordType: 'conj'
  },
  {
    id: 'w300',
    german: 'nicht nur...sondern auch',
    chinese: '不仅…而且…',
    example: 'Ich lerne nicht nur Deutsch, sondern auch Französisch.',
    exampleCn: '我不但学德语，而且学法语。',
    wordType: 'conj'
  },
  {
    id: 'w301',
    german: 'zwar...aber',
    chinese: '虽然…但是…',
    example: 'Zwar ist Deutsch schwer, aber es macht Spaß.',
    exampleCn: '虽然德语难，但很有趣。',
    wordType: 'conj'
  },
  {
    id: 'w302',
    german: 'je...desto',
    chinese: '越…越…',
    example: 'Je mehr ich lerne, desto besser verstehe ich.',
    exampleCn: '我学得越多，理解得越好。',
    wordType: 'conj'
  },
  {
    id: 'w303',
    german: 'sowohl...als auch',
    chinese: '既…又…',
    example: 'Sowohl Deutsch als auch Englisch sind wichtig.',
    exampleCn: '德语和英语都很重要。',
    wordType: 'conj'
  },
  {
    id: 'w304',
    german: 'einerseits...andererseits',
    chinese: '一方面…另一方面…',
    example: 'Einerseits ist Deutsch schwer, andererseits interessant.',
    exampleCn: '一方面德语难，另一方面很有趣。',
    wordType: 'conj'
  },
  {
    id: 'w305',
    german: 'das Denken',
    chinese: '思维，思考',
    example: 'Das Denken hilft beim Lernen.',
    exampleCn: '思考有助于学习。',
    wordType: 'noun'
  },
  {
    id: 'w306',
    german: 'die Sicht',
    chinese: '视野；观点',
    example: 'Aus meiner Sicht ist das richtig.',
    exampleCn: '从我的角度看，这是对的。',
    wordType: 'noun'
  },
  {
    id: 'w307',
    german: 'der Standpunkt',
    chinese: '立场，观点',
    example: 'Das ist mein Standpunkt.',
    exampleCn: '这是我的立场。',
    wordType: 'noun'
  },
  {
    id: 'w308',
    german: 'das Ereignis',
    chinese: '事件',
    example: 'Das war ein wichtiges Ereignis.',
    exampleCn: '那是一个重要的事件。',
    wordType: 'noun'
  },
  {
    id: 'w309',
    german: 'die Tatsache',
    chinese: '事实',
    example: 'Das ist eine bekannte Tatsache.',
    exampleCn: '这是一个众所周知的事实。',
    wordType: 'noun'
  },
  {
    id: 'w310',
    german: 'der Fall',
    chinese: '情况；案件',
    example: 'In diesem Fall muss ich lernen.',
    exampleCn: '在这种情况下我必须学习。',
    wordType: 'noun'
  },
  {
    id: 'w311',
    german: 'der Zustand',
    chinese: '状态，状况',
    example: 'Der Zustand des Patienten ist gut.',
    exampleCn: '病人的状况良好。',
    wordType: 'noun'
  },
  {
    id: 'w312',
    german: 'die Eigenschaft',
    chinese: '特征，特性',
    example: 'Geduld ist eine wichtige Eigenschaft.',
    exampleCn: '耐心是一个重要的特征。',
    wordType: 'noun'
  },
  {
    id: 'w313',
    german: 'das Verhalten',
    chinese: '行为，表现',
    example: 'Sein Verhalten ist komisch.',
    exampleCn: '他的行为很奇怪。',
    wordType: 'noun'
  },
  {
    id: 'w314',
    german: 'das Angebot',
    chinese: '提供；报价；优惠',
    example: 'Das Angebot ist günstig.',
    exampleCn: '这个报价很划算。',
    wordType: 'noun'
  },
  {
    id: 'w315',
    german: 'die Nachfrage',
    chinese: '需求',
    example: 'Die Nachfrage nach Deutschkursen steigt.',
    exampleCn: '对德语课程的需求在上升。',
    preposition: 'Nachfrage nach (+D.)',
    wordType: 'noun'
  },
  {
    id: 'w316',
    german: 'erfolgreich',
    chinese: '成功的',
    example: 'Die Prüfung war erfolgreich.',
    exampleCn: '考试很成功。',
    wordType: 'adj'
  },
  {
    id: 'w317',
    german: 'gründen',
    chinese: '建立，创办',
    example: 'Die Universität wurde 1810 gegründet.',
    exampleCn: '这所大学建于1810年。',
    conjugation: 'gründet, gründete, hat gegründet',
    wordType: 'verb'
  },
  {
    id: 'w318',
    german: 'leiten',
    chinese: '领导，管理',
    example: 'Er leitet den Kurs.',
    exampleCn: '他领导这个课程。',
    conjugation: 'leitet, leitete, hat geleitet',
    wordType: 'verb'
  },
  {
    id: 'w319',
    german: 'der Leiter / die Leiterin',
    chinese: '男/女领导，负责人',
    example: 'Der Leiter des Kurses ist sehr nett.',
    exampleCn: '课程的负责人很好。',
    wordType: 'noun'
  },
  {
    id: 'w320',
    german: 'die Erfahrung sammeln',
    chinese: '积累经验',
    example: 'Ich habe viel Erfahrung im Deutschlernen gesammelt.',
    exampleCn: '我在德语学习上积累了很多经验。',
    wordType: 'verb'
  },
  {
    id: 'w321',
    german: 'Kenntnisse haben in',
    chinese: '在…方面有知识',
    example: 'Ich habe gute Kenntnisse in Deutsch.',
    exampleCn: '我有良好的德语知识。',
    preposition: 'Kenntnisse in (+D.)',
    wordType: 'noun'
  },
  {
    id: 'w322',
    german: 'die Fähigkeit',
    chinese: '能力',
    example: 'Die Fähigkeit, Deutsch zu sprechen, ist wichtig.',
    exampleCn: '说德语的能力很重要。',
    wordType: 'noun'
  },
  {
    id: 'w323',
    german: 'die Fertigkeit',
    chinese: '技能',
    example: 'Lesen und Schreiben sind wichtige Fertigkeiten.',
    exampleCn: '阅读和写作是重要的技能。',
    wordType: 'noun'
  },
  {
    id: 'w324',
    german: 'das Abitur',
    chinese: '德国高中毕业考试',
    example: 'Nach dem Abitur studiert er an der Universität.',
    exampleCn: '高中毕业后他在大学学习。',
    wordType: 'noun'
  },
  {
    id: 'w325',
    german: 'der Abschluss',
    chinese: '毕业；结束',
    example: 'Nach dem Abschluss möchte ich in Deutschland arbeiten.',
    exampleCn: '毕业后我想在德国工作。',
    wordType: 'noun'
  },
  {
    id: 'w326',
    german: 'das Stipendium',
    chinese: '奖学金',
    example: 'Ich habe ein Stipendium bekommen.',
    exampleCn: '我获得了一份奖学金。',
    wordType: 'noun'
  },
  {
    id: 'w327',
    german: 'der Studiengang',
    chinese: '专业，课程',
    example: 'Der Studiengang dauert vier Jahre.',
    exampleCn: '这个专业持续四年。',
    wordType: 'noun'
  },
  {
    id: 'w328',
    german: 'das Fach',
    chinese: '专业，学科',
    example: 'Mein Lieblingsfach ist Deutsch.',
    exampleCn: '我最喜欢的科目是德语。',
    wordType: 'noun'
  },
  {
    id: 'w329',
    german: 'der Dozent / die Dozentin',
    chinese: '男/女讲师',
    example: 'Der Dozent erklärt die Grammatik sehr gut.',
    exampleCn: '讲师语法讲解得很好。',
    wordType: 'noun'
  },
  {
    id: 'w330',
    german: 'der Lerner',
    chinese: '学习者',
    example: 'Als Deutschlerner macht man Fehler.',
    exampleCn: '作为德语学习者会犯错误。',
    wordType: 'noun'
  },
  {
    id: 'w331',
    german: 'der Anfänger / die Anfängerin',
    chinese: '初学者',
    example: 'Ich bin ein Anfänger in Deutsch.',
    exampleCn: '我是德语的初学者。',
    wordType: 'noun'
  },
  {
    id: 'w332',
    german: 'der Fortgeschrittene',
    chinese: '进阶者',
    example: 'Der Kurs ist für Fortgeschrittene.',
    exampleCn: '这门课是针对进阶学习者的。',
    wordType: 'noun'
  },
  {
    id: 'w333',
    german: 'die Stufe',
    chinese: '等级，级别',
    example: 'Ich bin auf der Stufe A2.',
    exampleCn: '我在A2级别。',
    wordType: 'noun'
  },
  {
    id: 'w334',
    german: 'das Niveau',
    chinese: '水平',
    example: 'Mein Deutsch-Niveau wird immer besser.',
    exampleCn: '我的德语水平越来越好了。',
    wordType: 'noun'
  },
  {
    id: 'w335',
    german: 'steigern',
    chinese: '提高，提升',
    example: 'Ich möchte mein Deutsch steigern.',
    exampleCn: '我想提高我的德语水平。',
    conjugation: 'steigert, steigerte, hat gesteigert',
    wordType: 'verb'
  },
  {
    id: 'w336',
    german: 'der Fortschritt',
    chinese: '进步',
    example: 'Ich mache täglich Fortschritte.',
    exampleCn: '我每天都在进步。',
    wordType: 'noun'
  },
  {
    id: 'w337',
    german: 'bemerken',
    chinese: '注意到，察觉',
    example: 'Ich bemerke den Fortschritt.',
    exampleCn: '我注意到了进步。',
    conjugation: 'bemerkt, bemerkte, hat bemerkt',
    wordType: 'verb'
  },
  {
    id: 'w338',
    german: 'merken',
    chinese: '记住；注意到',
    example: 'Ich kann mir die Vokabeln nicht merken.',
    exampleCn: '我记不住单词。',
    wordType: 'verb'
  },
  {
    id: 'w339',
    german: 'der Ausdruck',
    chinese: '表达；印刷',
    example: 'Das ist ein wichtiger Ausdruck.',
    exampleCn: '这是一个重要的表达。',
    wordType: 'noun'
  },
  {
    id: 'w340',
    german: 'ausdrücken',
    chinese: '表达',
    example: 'Kannst du das auf Deutsch ausdrücken?',
    exampleCn: '你能用德语表达这个吗？',
    wordType: 'verb'
  },
  {
    id: 'w341',
    german: 'die Zeile',
    chinese: '行（文字）',
    example: 'Lies die Zeile noch einmal!',
    exampleCn: '再读一遍这一行！',
    wordType: 'noun'
  },
  {
    id: 'w342',
    german: 'der Absatz',
    chinese: '段落',
    example: 'Der Absatz ist zu lang.',
    exampleCn: '这个段落太长了。',
    wordType: 'noun'
  },
  {
    id: 'w343',
    german: 'der Inhalt',
    chinese: '内容',
    example: 'Der Inhalt des Textes ist schwer.',
    exampleCn: '文章内容很难。',
    wordType: 'noun'
  },
  {
    id: 'w344',
    german: 'die Zusammenfassung',
    chinese: '总结，摘要',
    example: 'Schreibe eine Zusammenfassung des Textes!',
    exampleCn: '写一篇课文总结！',
    wordType: 'noun'
  },
  {
    id: 'w345',
    german: 'die Bedeutung',
    chinese: '意义，含义',
    example: 'Die Bedeutung dieses Wortes ist mir klar.',
    exampleCn: '这个词的意思我明白了。',
    wordType: 'noun'
  },
  {
    id: 'w346',
    german: 'der Zusammenhang',
    chinese: '上下文；关系',
    example: 'Im Zusammenhang mit der Prüfung...',
    exampleCn: '在考试的背景下…',
    wordType: 'noun'
  },
  {
    id: 'w347',
    german: 'die Tätigkeit',
    chinese: '活动，工作',
    example: 'Das ist eine interessante Tätigkeit.',
    exampleCn: '这是一个有趣的活动。',
    wordType: 'noun'
  },
  {
    id: 'w348',
    german: 'die Beschreibung',
    chinese: '描述',
    example: 'Die Beschreibung ist sehr genau.',
    exampleCn: '描述非常准确。',
    wordType: 'noun'
  },
  {
    id: 'w349',
    german: 'beschreiben',
    chinese: '描述',
    example: 'Kannst du das Bild beschreiben?',
    exampleCn: '你能描述这幅画吗？',
    conjugation: 'beschreibt, beschrieb, hat beschrieben',
    wordType: 'verb'
  },
  {
    id: 'w350',
    german: 'die Erklärung',
    chinese: '解释，说明',
    example: 'Ich brauche eine Erklärung.',
    exampleCn: '我需要一个解释。',
    wordType: 'noun'
  }
];

// 首字母大写辅助函数
function capitalizeWords() {
    // 不做自动处理，保持原始数据
}
