/**
 * 德语学习 App - 主应用逻辑
 */
const App = (function() {
  // ---- 状态 ----
  let currentView = 'home';
  let wordProgress = {};
  let knowledgeProgress = {};
  let dailyStats = {};
  let settings = {};
  let currentWords = [];       // 当前学习的单词列表
  let currentWordIndex = 0;
  let reviewQueue = [];        // 待复习单词队列
  let reviewIndex = 0;
  let currentWordFlipped = false;
  let learnHistory = [];       // 学习历史（用于回溯）
  let reviewHistory = [];      // 复习历史（用于回溯）
  let awaitingNext = false;    // 是否已评价、等待进入下一词

  // DOM 缓存
  let dom = {};

  function init() {
    // 初始化数据
    wordProgress = Storage.getWordProgress();
    knowledgeProgress = Storage.getKnowledgeProgress();
    dailyStats = Storage.getDailyStats();
    settings = Storage.getSettings();
    Storage.startSession();

    // 缓存 DOM
    cacheDom();

    // 注册事件
    bindEvents();

    // 渲染首页
    renderHome();

    // 设置导航激活状态
    setActiveNav('nav-home');
  }

  function cacheDom() {
    dom = {
      app: document.getElementById('app'),
      nav: document.querySelectorAll('.nav-btn'),
      navHome: document.getElementById('nav-home'),
      navWords: document.getElementById('nav-words'),
      navKnowledge: document.getElementById('nav-knowledge'),
      navStats: document.getElementById('nav-stats')
    };
  }

  function bindEvents() {
    dom.nav.forEach(btn => {
      btn.addEventListener('click', function(e) {
        const view = this.dataset.view;
        e.preventDefault();
        navigateTo(view);
      });
    });
  }

  function setActiveNav(id) {
    dom.nav.forEach(btn => btn.classList.remove('active'));
    const el = document.getElementById(id);
    if (el) el.classList.add('active');
  }

  function navigateTo(view) {
    currentView = view;
    switch (view) {
      case 'home': renderHome(); setActiveNav('nav-home'); break;
      case 'words': renderWordSection(); setActiveNav('nav-words'); break;
      case 'knowledge': renderKnowledgeList(); setActiveNav('nav-knowledge'); break;
      case 'stats': renderStats(); setActiveNav('nav-stats'); break;
    }
    window.scrollTo(0, 0);
  }

  // =============================================
  // 视图渲染
  // =============================================

  // ---- 首页 ----
  function renderHome() {
    const todayStats = SpacedRepetition.getTodayStats(dailyStats);
    const dueIds = SpacedRepetition.getDueWords(wordProgress);
    const newIds = SpacedRepetition.getNewWords(wordProgress);
    const progressPct = SpacedRepetition.getProgressPercentage(wordProgress);
    const totalWords = Object.keys(wordProgress).length;
    const learnedWords = Object.values(wordProgress).filter(p => p.isLearning).length;
    const masteredWords = Object.values(wordProgress).filter(p => p.level >= 3).length;

    // 选择一张随机背景风格
    const bgStyle = getRandomBgStyle();

    dom.app.innerHTML = `
      <!-- 欢迎横幅 -->
      <div class="hero-banner" style="background: ${bgStyle};">
        <div class="hero-content">
          <h1 class="hero-title">🇩🇪 德语学习</h1>
          <p class="hero-subtitle">每天进步一点点</p>
          <div class="daily-quote">Übung macht den Meister!</div>
        </div>
      </div>

      <!-- 今日概览 -->
      <div class="section">
        <h2 class="section-title">📊 今日概览</h2>
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-value">${todayStats.studyMinutes || 0}</div>
            <div class="stat-label">学习时长<br><small>分钟</small></div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${todayStats.wordsLearned || 0}</div>
            <div class="stat-label">新学单词</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${todayStats.wordsReviewed || 0}</div>
            <div class="stat-label">复习单词</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${todayStats.quizzesDone || 0}</div>
            <div class="stat-label">练习题</div>
          </div>
        </div>
      </div>

      <!-- 学习进度 -->
      <div class="section">
        <h2 class="section-title">📈 学习进度</h2>
        <div class="progress-card">
          <div class="progress-header">
            <span>总进度</span>
            <span>${learnedWords}/${totalWords} 词</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${progressPct}%"></div>
          </div>
          <div class="progress-sub">
            <span>已掌握: ${masteredWords} 词</span>
            <span>待复习: ${dueIds.length} 词</span>
            <span>新词: ${newIds.length} 词</span>
          </div>
        </div>
      </div>

      <!-- 快捷操作 -->
      <div class="section">
        <h2 class="section-title">🎯 继续学习</h2>
        <div class="action-cards">
          ${dueIds.length > 0 ? `
          <div class="action-card action-card-primary" onclick="App.quickReview()">
            <div class="action-icon">🔄</div>
            <div class="action-text">
              <div class="action-title">复习单词</div>
              <div class="action-desc">${dueIds.length} 个词待复习</div>
            </div>
          </div>
          ` : ''}
          <div class="action-card" onclick="App.quickLearn()">
            <div class="action-icon">📖</div>
            <div class="action-text">
              <div class="action-title">学习新词</div>
              <div class="action-desc">今天新学 10 个词</div>
            </div>
          </div>
          <div class="action-card" onclick="App.quickSpelling()">
            <div class="action-icon">✏️</div>
            <div class="action-text">
              <div class="action-title">拼写练习</div>
              <div class="action-desc">拼写巩固记忆</div>
            </div>
          </div>
          <div class="action-card" onclick="App.navigateTo('knowledge')">
            <div class="action-icon">📝</div>
            <div class="action-text">
              <div class="action-title">知识点练习</div>
              <div class="action-desc">复习语法知识</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 学习打卡 -->
      <div class="section">
        <h2 class="section-title">🔥 学习打卡</h2>
        <div class="streak-card">
          ${renderStreak(dailyStats)}
        </div>
      </div>
    `;
  }

  // ---- 单词板块 ----
  function renderWordSection() {
    dom.app.innerHTML = `
      <div class="section-header">
        <h1 class="page-title">📖 单词学习</h1>
      </div>
      <div class="sub-nav">
        <button class="sub-nav-btn active" onclick="App.showWordLearn()">学习新词</button>
        <button class="sub-nav-btn" onclick="App.showWordReview()">复习</button>
        <button class="sub-nav-btn" onclick="App.showWordSpelling()">拼写</button>
      </div>
      <div id="word-content">
        <!-- 由子视图填充 -->
      </div>
    `;
    showWordLearn();
  }

  // ---- 学习新词（改进版） ----
  function showWordLearn() {
    document.querySelectorAll('.sub-nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.sub-nav-btn')[0].classList.add('active');

    const newIds = SpacedRepetition.getNewWords(wordProgress);
    if (newIds.length === 0) {
      document.getElementById('word-content').innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🎉</div>
          <p>所有单词都已学习过！</p>
          <p>去复习或拼写练习吧</p>
        </div>
      `;
      return;
    }

    const wordsToLearn = newIds.slice(0, 10);
    currentWords = wordsToLearn.map(id => WORD_DATA.find(w => w.id === id)).filter(Boolean);
    currentWordIndex = 0;
    currentWordFlipped = false;
    awaitingNext = false;
    learnHistory = [];

    renderWordLearnCard();
  }

  /** 渲染学习卡片：先看到德语词，判断后自动翻转看释义，再手动前进 */
  function renderWordLearnCard() {
    const word = currentWords[currentWordIndex];
    if (!word) {
      document.getElementById('word-content').innerHTML = `
        <div class="completion-card">
          <div class="completion-icon">🎉</div>
          <h3>本轮学习完成！</h3>
          <p>已学习 ${currentWords.length} 个新词</p>
          <button class="btn btn-primary" onclick="App.showWordReview()">去复习</button>
          <button class="btn btn-outline" onclick="App.showWordLearn()">继续学新词</button>
        </div>
      `;
      return;
    }

    const container = document.getElementById('word-content');
    const hasPrev = currentWordIndex > 0;

    container.innerHTML = `
      <div class="word-card-container">
        <!-- 进度指示 -->
        <div class="learn-progress">
          <span>${currentWordIndex + 1} / ${currentWords.length}</span>
          <div class="progress-bar thin">
            <div class="progress-fill" style="width: ${(currentWordIndex / currentWords.length) * 100}%"></div>
          </div>
        </div>

        <!-- 单词卡片：点击"认识"后自动翻转，再点卡片或"下一个"前进 -->
        <div class="flashcard ${awaitingNext ? 'flipped' : ''}"
             onclick="${awaitingNext ? "App.goNextWord()" : ""}">
          <div class="flashcard-inner">
            <div class="flashcard-front">
              <div class="word-display">
                <h2 class="word-german">${word.german}</h2>
                <button class="sound-btn" onclick="event.stopPropagation(); App.speak('${word.german}')" title="听发音">🔊</button>
              </div>
              ${word.wordType ? `<span class="word-type-badge">${getWordTypeLabel(word.wordType)}</span>` : ''}
              ${!awaitingNext ? '<p class="flip-hint">想想这个词的意思</p>' : ''}
            </div>
            <div class="flashcard-back">
              <div class="word-details">
                <h2 class="word-german">${word.german}</h2>
                <div class="word-chinese">${word.chinese}</div>
                ${word.preposition ? `<div class="word-info"><span class="info-label">搭配：</span>${word.preposition}</div>` : ''}
                ${word.case ? `<div class="word-info"><span class="info-label">格位：</span>${word.case}</div>` : ''}
                ${word.conjugation ? `<div class="word-info"><span class="info-label">变位：</span>${word.conjugation}</div>` : ''}
                ${word.example ? `
                <div class="word-example">
                  <div class="example-de">${word.example}</div>
                  <div class="example-cn">${word.exampleCn || ''}</div>
                </div>` : ''}
              </div>
              ${awaitingNext ? '<p class="flip-hint" style="margin-top:16px;">👆 点击卡片或下方按钮继续</p>' : ''}
            </div>
          </div>
        </div>

        <!-- 底部按钮：视 awaitNext 状态显示评价按钮或导航按钮 -->
        <div id="learn-actions" class="word-actions">
          ${!awaitingNext ? `
            <button class="action-btn action-unknown" onclick="App.judgeWord(false, 0)">
              <span>😵</span><span>不认识</span>
            </button>
            <button class="action-btn action-known" onclick="App.judgeWord(true, 3)">
              <span>👍</span><span>认识</span>
            </button>
            <button class="action-btn action-easy" onclick="App.judgeWord(true, 5)">
              <span>🌟</span><span>很简单</span>
            </button>
          ` : `
            <div class="nav-actions-row">
              ${hasPrev ? `<button class="nav-back-btn" onclick="App.goBackWord()">← 上一步</button>` : ''}
              <button class="nav-next-btn" onclick="App.goNextWord()">下一个 →</button>
            </div>
          `}
        </div>
      </div>
    `;
  }

  /** 评价当前单词：记录等级并翻转卡片显示释义 */
  function judgeWord(isCorrect, quality) {
    if (awaitingNext) return;
    const word = currentWords[currentWordIndex];
    if (!word) return;

    // 记录进度
    if (!wordProgress[word.id].isLearning) {
      wordProgress[word.id] = SpacedRepetition.startLearning();
    }

    const result = SpacedRepetition.calculateNextReview(wordProgress[word.id].level, quality);
    wordProgress[word.id] = {
      ...wordProgress[word.id],
      level: result.newLevel,
      nextReview: result.nextReview,
      lastReview: Date.now(),
      correctCount: wordProgress[word.id].correctCount + (isCorrect ? 1 : 0),
      incorrectCount: wordProgress[word.id].incorrectCount + (isCorrect ? 0 : 1),
      isLearning: true,
      learnedAt: wordProgress[word.id].learnedAt || Date.now()
    };

    // 保存到历史（用于回溯）
    learnHistory.push({ wordId: word.id, isCorrect, quality, index: currentWordIndex });

    Storage.saveWordProgress(wordProgress);
    Storage.recordDailyAction('wordsLearned');

    // 标记为已评价，翻转卡片显示释义
    awaitingNext = true;
    renderWordLearnCard();
    // 触发发音，帮助加深记忆
    speak(word.german);
  }

  /** 前进到下一词 */
  function goNextWord() {
    if (!awaitingNext) return;
    awaitingNext = false;
    currentWordIndex++;
    currentWordFlipped = false;
    renderWordLearnCard();
  }

  /** 回溯到上一步 */
  function goBackWord() {
    if (learnHistory.length === 0) return;

    // 弹出历史记录
    const last = learnHistory.pop();
    // 回退进度
    const word = currentWords[last.index];
    if (word && wordProgress[word.id]) {
      wordProgress[word.id].correctCount = Math.max(0, wordProgress[word.id].correctCount - (last.isCorrect ? 1 : 0));
      wordProgress[word.id].incorrectCount = Math.max(0, wordProgress[word.id].incorrectCount - (last.isCorrect ? 0 : 1));
      // 还原到上一个等级（简单处理：降到0）
      wordProgress[word.id].level = 0;
      wordProgress[word.id].isLearning = false;
      wordProgress[word.id].learnedAt = null;
      wordProgress[word.id].nextReview = null;
      wordProgress[word.id].lastReview = null;
      Storage.saveWordProgress(wordProgress);
    }

    awaitingNext = false;
    currentWordIndex = last.index;
    renderWordLearnCard();
  }

  // ---- 复习单词（改进版：先评价→看释义→手动下一个）----
  function showWordReview() {
    document.querySelectorAll('.sub-nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.sub-nav-btn')[1].classList.add('active');

    const dueIds = SpacedRepetition.getDueWords(wordProgress);

    if (dueIds.length === 0) {
      document.getElementById('word-content').innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">✅</div>
          <p>暂无待复习的单词！</p>
          <p>学些新词吧</p>
          <button class="btn btn-primary" onclick="App.showWordLearn()">学习新词</button>
        </div>
      `;
      return;
    }

    // 打乱顺序
    reviewQueue = shuffleArray(dueIds);
    reviewIndex = 0;
    currentWordFlipped = false;
    awaitingNext = false;
    reviewHistory = [];

    renderReviewCard();
  }

  function renderReviewCard() {
    if (reviewIndex >= reviewQueue.length) {
      document.getElementById('word-content').innerHTML = `
        <div class="completion-card">
          <div class="completion-icon">🎉</div>
          <h3>复习完成！</h3>
          <p>已复习 ${reviewQueue.length} 个词</p>
          <button class="btn btn-primary" onclick="App.quickLearn()">继续学新词</button>
          <button class="btn btn-outline" onclick="App.showWordReview()">再复习一轮</button>
        </div>
      `;
      return;
    }

    const wordId = reviewQueue[reviewIndex];
    const word = WORD_DATA.find(w => w.id === wordId);
    if (!word) { reviewIndex++; renderReviewCard(); return; }

    const progress = wordProgress[wordId] || {};
    const container = document.getElementById('word-content');
    const hasPrev = reviewIndex > 0;

    container.innerHTML = `
      <div class="word-card-container">
        <div class="learn-progress">
          <span>复习 ${reviewIndex + 1} / ${reviewQueue.length}</span>
          <div class="progress-bar thin">
            <div class="progress-fill" style="width: ${(reviewIndex / reviewQueue.length) * 100}%"></div>
          </div>
          <span class="level-badge">等级 ${progress.level || 0}</span>
        </div>

        <div class="flashcard ${awaitingNext ? 'flipped' : ''}"
           onclick="${awaitingNext ? "App.goNextReview()" : ""}">
          <div class="flashcard-inner">
            <div class="flashcard-front">
              <div class="word-display">
                <h2 class="word-german">${word.german}</h2>
                <button class="sound-btn" onclick="event.stopPropagation(); App.speak('${word.german}')">🔊</button>
              </div>
              ${word.wordType ? `<span class="word-type-badge">${getWordTypeLabel(word.wordType)}</span>` : ''}
              ${!awaitingNext ? '<p class="flip-hint">想想这个词的意思</p>' : ''}
            </div>
            <div class="flashcard-back">
              <div class="word-details">
                <h2 class="word-german">${word.german}</h2>
                <div class="word-chinese">${word.chinese}</div>
                ${word.preposition ? `<div class="word-info"><span class="info-label">搭配：</span>${word.preposition}</div>` : ''}
                ${word.case ? `<div class="word-info"><span class="info-label">格位：</span>${word.case}</div>` : ''}
                ${word.conjugation ? `<div class="word-info"><span class="info-label">变位：</span>${word.conjugation}</div>` : ''}
                ${word.example ? `
                <div class="word-example">
                  <div class="example-de">${word.example}</div>
                  <div class="example-cn">${word.exampleCn || ''}</div>
                </div>` : ''}
              </div>
              ${awaitingNext ? '<p class="flip-hint" style="margin-top:16px;">👆 点击卡片或下方按钮继续</p>' : ''}
            </div>
          </div>
        </div>

        <div id="review-actions" class="word-actions">
          ${!awaitingNext ? `
            <button class="action-btn action-unknown" onclick="App.reviewResult(false, 0)">
              <span>😵</span><span>忘了</span>
            </button>
            <button class="action-btn action-known" onclick="App.reviewResult(true, 3)">
              <span>🤔</span><span>想起来了</span>
            </button>
            <button class="action-btn action-easy" onclick="App.reviewResult(true, 5)">
              <span>✅</span><span>轻松答对</span>
            </button>
          ` : `
            <div class="nav-actions-row">
              ${hasPrev ? `<button class="nav-back-btn" onclick="App.goBackReview()">← 上一步</button>` : ''}
              <button class="nav-next-btn" onclick="App.goNextReview()">下一个 →</button>
            </div>
          `}
        </div>
      </div>
    `;
  }

  function reviewResult(isCorrect, quality) {
    if (awaitingNext) return;
    const wordId = reviewQueue[reviewIndex];
    if (!wordId) return;

    const progress = wordProgress[wordId];
    const result = SpacedRepetition.calculateNextReview(progress.level, quality);
    wordProgress[wordId] = {
      ...progress,
      level: result.newLevel,
      nextReview: result.nextReview,
      lastReview: Date.now(),
      correctCount: progress.correctCount + (isCorrect ? 1 : 0),
      incorrectCount: progress.incorrectCount + (isCorrect ? 0 : 1)
    };
    Storage.saveWordProgress(wordProgress);
    Storage.recordDailyAction('wordsReviewed');

    // 保存到历史
    reviewHistory.push({ wordId, isCorrect, index: reviewIndex });

    awaitingNext = true;
    renderReviewCard();
    speak(WORD_DATA.find(w => w.id === wordId)?.german || '');
  }

  function goNextReview() {
    if (!awaitingNext) return;
    awaitingNext = false;
    reviewIndex++;
    renderReviewCard();
  }

  function goBackReview() {
    if (reviewHistory.length === 0) return;
    const last = reviewHistory.pop();
    const word = WORD_DATA.find(w => w.id === last.wordId);
    if (word && wordProgress[last.wordId]) {
      wordProgress[last.wordId].correctCount = Math.max(0, wordProgress[last.wordId].correctCount - (last.isCorrect ? 1 : 0));
      wordProgress[last.wordId].incorrectCount = Math.max(0, wordProgress[last.wordId].incorrectCount - (last.isCorrect ? 0 : 1));
      const oldLevel = Math.max(0, (wordProgress[last.wordId].level || 1) - 1);
      wordProgress[last.wordId].level = oldLevel;
      wordProgress[last.wordId].lastReview = null;
      Storage.saveWordProgress(wordProgress);
    }
    awaitingNext = false;
    reviewIndex = last.index;
    renderReviewCard();
  }

  // ---- 拼写练习 ----
  function showWordSpelling() {
    document.querySelectorAll('.sub-nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.sub-nav-btn')[2].classList.add('active');

    // 选择已学习但等级不高的词
    const reviewIds = Object.keys(wordProgress).filter(id =>
      wordProgress[id].isLearning && wordProgress[id].level < 3
    );
    const pool = reviewIds.length > 0 ? reviewIds : Object.keys(wordProgress);
    const selected = shuffleArray(pool).slice(0, 10);

    currentWords = selected.map(id => WORD_DATA.find(w => w.id === id)).filter(Boolean);
    currentWordIndex = 0;
    renderSpellingCard();
  }

  function renderSpellingCard() {
    const word = currentWords[currentWordIndex];
    if (!word || currentWordIndex >= currentWords.length) {
      document.getElementById('word-content').innerHTML = `
        <div class="completion-card">
          <div class="completion-icon">🎉</div>
          <h3>拼写练习完成！</h3>
          <button class="btn btn-primary" onclick="App.showWordSpelling()">再来一轮</button>
        </div>
      `;
      return;
    }

    const container = document.getElementById('word-content');
    container.innerHTML = `
      <div class="word-card-container">
        <div class="learn-progress">
          <span>拼写 ${currentWordIndex + 1} / ${currentWords.length}</span>
          <div class="progress-bar thin">
            <div class="progress-fill" style="width: ${(currentWordIndex / currentWords.length) * 100}%"></div>
          </div>
        </div>

        <div class="spelling-card">
          <div class="spelling-prompt">
            <button class="sound-btn large" onclick="App.speak('${word.german}')">🔊 听发音</button>
            <div class="spelling-hint">请拼写这个德语词</div>
            ${word.wordType ? `<span class="word-type-badge">${getWordTypeLabel(word.wordType)}</span>` : ''}
          </div>

          <div class="spelling-chinese">
            ${word.chinese}
            ${word.preposition ? `<br><small style="color: #888;">搭配: ${word.preposition}</small>` : ''}
          </div>

          <input type="text" class="spelling-input" id="spelling-input"
            placeholder="在此输入德语..." autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
            onkeydown="if(event.key==='Enter') App.checkSpelling()">

          <div id="spelling-result" class="spelling-result"></div>

          <button class="btn btn-primary" id="check-btn" onclick="App.checkSpelling()">检查</button>
          <button class="btn btn-outline" onclick="App.skipSpelling()" style="margin-top: 8px;">跳过 →</button>
        </div>
      </div>
    `;

    setTimeout(() => {
      const input = document.getElementById('spelling-input');
      if (input) input.focus();
    }, 100);
  }

  function checkSpelling() {
    const word = currentWords[currentWordIndex];
    if (!word) return;

    const input = document.getElementById('spelling-input');
    const result = document.getElementById('spelling-result');
    const checkBtn = document.getElementById('check-btn');

    if (!input || !result) return;

    const userAnswer = input.value.trim().toLowerCase();
    const correctAnswer = word.german.toLowerCase();
    const isCorrect = userAnswer === correctAnswer;

    if (isCorrect) {
      result.innerHTML = `<div class="result-correct">✅ 正确！</div>`;
      Storage.recordDailyAction('spellingDone');

      // 更新进度
      if (wordProgress[word.id]) {
        wordProgress[word.id].correctCount++;
        Storage.saveWordProgress(wordProgress);
      }

      setTimeout(() => {
        currentWordIndex++;
        renderSpellingCard();
      }, 1200);
    } else {
      result.innerHTML = `
        <div class="result-incorrect">❌ 不正确</div>
        <div class="result-correction">
          <div>正确写法: <strong>${word.german}</strong></div>
          ${word.chinese ? `<div style="color:#666;margin-top:4px;">${word.chinese}</div>` : ''}
        </div>
        <button class="btn btn-sm btn-primary" onclick="App.nextSpelling()">下一个</button>
      `;
      checkBtn.disabled = true;

      if (wordProgress[word.id]) {
        wordProgress[word.id].incorrectCount++;
        Storage.saveWordProgress(wordProgress);
      }
    }
  }

  function skipSpelling() {
    const word = currentWords[currentWordIndex];
    const result = document.getElementById('spelling-result');
    if (result && word) {
      result.innerHTML = `
        <div class="result-correction">
          <div>正确写法: <strong>${word.german}</strong></div>
          <div style="color:#888;margin-top:4px;">${word.chinese}</div>
        </div>
        <button class="btn btn-sm btn-primary" onclick="App.nextSpelling()">下一个</button>
      `;
      const checkBtn = document.getElementById('check-btn');
      if (checkBtn) checkBtn.disabled = true;
    }
  }

  function nextSpelling() {
    currentWordIndex++;
    renderSpellingCard();
  }

  // ---- 知识点列表 ----
  function renderKnowledgeList() {
    dom.app.innerHTML = `
      <div class="section-header">
        <h1 class="page-title">📝 知识点学习</h1>
        <p style="color: #888; font-size: 14px;">${KNOWLEDGE_DATA.length} 个知识点</p>
      </div>
      <div id="knowledge-list" class="knowledge-list">
        ${KNOWLEDGE_DATA.map(k => {
          const progress = knowledgeProgress[k.id] || {};
          const total = k.quizzes ? k.quizzes.length : 0;
          const done = progress.quizResults ? Object.keys(progress.quizResults).length : 0;
          return `
          <div class="knowledge-card" onclick="App.showKnowledgeDetail('${k.id}')">
            <div class="knowledge-header">
              <h3 class="knowledge-title">${k.title}</h3>
              <span class="knowledge-badge ${progress.studied ? 'studied' : ''}">
                ${progress.studied ? '已学' : '未学'}
              </span>
            </div>
            <p class="knowledge-summary">${k.summary}</p>
            ${total > 0 ? `
            <div class="knowledge-progress-row">
              <div class="progress-bar thin" style="flex:1;">
                <div class="progress-fill" style="width: ${total > 0 ? (done/total)*100 : 0}%"></div>
              </div>
              <span class="knowledge-stats">${done}/${total} 题</span>
            </div>` : ''}
          </div>`;
        }).join('')}
      </div>
    `;
  }

  // ---- 知识点详情 ----
  function showKnowledgeDetail(kId) {
    const kp = KNOWLEDGE_DATA.find(k => k.id === kId);
    if (!kp) return;

    const progress = knowledgeProgress[kp.id] || {};

    dom.app.innerHTML = `
      <div class="detail-view">
        <button class="back-btn" onclick="App.renderKnowledgeList()">← 返回</button>

        <div class="knowledge-detail-card">
          <h2 class="detail-title">${kp.title}</h2>
          <p class="detail-summary">${kp.summary}</p>
          <div class="detail-content markdown-body">${renderMarkdown(kp.content)}</div>
        </div>

        <!-- 例句 -->
        ${kp.examples ? `
        <div class="knowledge-detail-card">
          <h3 class="detail-subtitle">📌 例句</h3>
          <div class="example-list">
            ${kp.examples.map(ex => `
            <div class="example-item">
              <div class="example-de">${ex.german}</div>
              <div class="example-cn">${ex.chinese}</div>
            </div>`).join('')}
          </div>
        </div>` : ''}

        <!-- 练习题 -->
        ${kp.quizzes && kp.quizzes.length > 0 ? `
        <div class="knowledge-detail-card">
          <h3 class="detail-subtitle">📝 练习</h3>
          <p style="color:#888;font-size:14px;margin-bottom:16px;">请完成以下练习来巩固所学知识</p>
          <div class="quiz-container" id="quiz-container">
            ${renderQuiz(0, kp)}
          </div>
        </div>` : ''}
      </div>
    `;

    // 标记为已学
    knowledgeProgress[kp.id] = knowledgeProgress[kp.id] || {};
    knowledgeProgress[kp.id].studied = true;
    knowledgeProgress[kp.id].studiedAt = knowledgeProgress[kp.id].studiedAt || Date.now();
    Storage.saveKnowledgeProgress(knowledgeProgress);

    // 保存当前知识点索引用于下一题
    dom._currentKp = kp;
    dom._currentQuizIndex = 0;
  }

  function renderQuiz(index, kp) {
    if (!kp || !kp.quizzes || index >= kp.quizzes.length) {
      const correct = Object.values(knowledgeProgress[kp.id]?.quizResults || {}).filter(Boolean).length;
      const total = kp.quizzes.length;
      return `
        <div class="quiz-complete">
          <div class="quiz-complete-icon">🎉</div>
          <h3>练习完成！</h3>
          <p>正确: ${correct}/${total}</p>
          <button class="btn btn-primary" onclick="App.resetQuiz('${kp.id}')">重新练习</button>
          <button class="btn btn-outline" onclick="App.renderKnowledgeList()">返回列表</button>
        </div>
      `;
    }

    const quiz = kp.quizzes[index];
    const progress = knowledgeProgress[kp.id] || {};
    const alreadyAnswered = progress.quizResults && progress.quizResults[index] !== undefined;

    if (alreadyAnswered) {
      return renderNextQuiz(index, kp);
    }

    switch (quiz.type) {
      case 'multiple-choice':
        return renderMultipleChoice(quiz, index, kp);
      case 'fill-blank':
        return renderFillBlank(quiz, index, kp);
      case 'translation':
        return renderTranslation(quiz, index, kp);
      default:
        return '<p>未知题型</p>';
    }
  }

  function renderMultipleChoice(quiz, index, kp) {
    const letters = ['A', 'B', 'C', 'D'];
    return `
      <div class="quiz-card">
        <div class="quiz-header">
          <span class="quiz-type-badge">选择题</span>
          <span class="quiz-number">${index + 1}/${kp.quizzes.length}</span>
        </div>
        <div class="quiz-question">${quiz.question}</div>
        <div class="quiz-options" id="quiz-options-${index}">
          ${quiz.options.map((opt, oi) => `
          <div class="quiz-option" onclick="App.checkQuizAnswer(${index}, ${oi})">
            <span class="option-letter">${letters[oi]}</span>
            <span class="option-text">${opt}</span>
          </div>`).join('')}
        </div>
        <div id="quiz-feedback-${index}" class="quiz-feedback"></div>
      </div>
    `;
  }

  function renderFillBlank(quiz, index, kp) {
    return `
      <div class="quiz-card">
        <div class="quiz-header">
          <span class="quiz-type-badge">填空题</span>
          <span class="quiz-number">${index + 1}/${kp.quizzes.length}</span>
        </div>
        <div class="quiz-question">${quiz.question}</div>
        <div class="quiz-input-area">
          <input type="text" class="spelling-input quiz-input" id="fill-input-${index}"
            placeholder="请输入答案..." autocomplete="off">
          <button class="btn btn-primary" onclick="App.checkFillBlank(${index})">提交</button>
        </div>
        <div id="quiz-feedback-${index}" class="quiz-feedback"></div>
      </div>
    `;
  }

  function renderTranslation(quiz, index, kp) {
    // 检查是否包含 wordBank
    let wordHint = '';
    if (quiz.wordBank && quiz.relatedWords) {
      wordHint = `<div class="word-bank">
        <span class="wb-label">词库提示：</span>
        ${quiz.relatedWords.map(w => `<span class="wb-word">${w}</span>`).join(' ')}
      </div>`;
    }

    return `
      <div class="quiz-card">
        <div class="quiz-header">
          <span class="quiz-type-badge">翻译题</span>
          <span class="quiz-number">${index + 1}/${kp.quizzes.length}</span>
        </div>
        <div class="quiz-question">${quiz.question}</div>
        ${quiz.hint ? `<div class="quiz-hint">💡 提示：${quiz.hint}</div>` : ''}
        ${wordHint}
        <div class="quiz-input-area">
          <textarea class="quiz-textarea" id="translation-input-${index}"
            placeholder="在此输入德语翻译..." rows="3"></textarea>
          <button class="btn btn-primary" onclick="App.checkTranslation(${index})">提交</button>
        </div>
        <div id="quiz-feedback-${index}" class="quiz-feedback"></div>
      </div>
    `;
  }

  function renderNextQuiz(index, kp) {
    const progress = knowledgeProgress[kp.id];
    const isCorrect = progress.quizResults[index];
    const quiz = kp.quizzes[index];
    return `
      <div class="quiz-card">
        <div class="quiz-result-display ${isCorrect ? 'correct' : 'incorrect'}">
          ${isCorrect ? '✅ 回答正确' : '❌ 回答错误'}
        </div>
        <div class="quiz-explanation">
          <strong>解析：</strong>${quiz.explanation}
        </div>
        <button class="btn btn-primary" onclick="App.nextQuiz(${index + 1})">
          ${index + 1 >= kp.quizzes.length ? '查看结果' : '下一题'}
        </button>
      </div>
    `;
  }

  // ---- 答题逻辑 ----
  function checkQuizAnswer(index, selected) {
    const kp = dom._currentKp;
    if (!kp) return;

    const quiz = kp.quizzes[index];
    const isCorrect = selected === quiz.answer;

    // 记录结果
    if (!knowledgeProgress[kp.id].quizResults) {
      knowledgeProgress[kp.id].quizResults = {};
    }
    knowledgeProgress[kp.id].quizResults[index] = isCorrect;
    knowledgeProgress[kp.id].correctCount = (knowledgeProgress[kp.id].correctCount || 0) + (isCorrect ? 1 : 0);
    knowledgeProgress[kp.id].incorrectCount = (knowledgeProgress[kp.id].incorrectCount || 0) + (isCorrect ? 0 : 1);
    Storage.saveKnowledgeProgress(knowledgeProgress);
    Storage.recordDailyAction('quizzesDone');
    if (isCorrect) Storage.recordDailyAction('correctAnswers');
    else Storage.recordDailyAction('incorrectAnswers');

    // 显示反馈
    const feedback = document.getElementById(`quiz-feedback-${index}`);
    const options = document.getElementById(`quiz-options-${index}`);
    if (!feedback) return;

    if (options) {
      options.querySelectorAll('.quiz-option').forEach((el, oi) => {
        el.style.pointerEvents = 'none';
        if (oi === quiz.answer) el.classList.add('correct');
        if (oi === selected && !isCorrect) el.classList.add('incorrect');
      });
    }

    feedback.innerHTML = `
      <div class="feedback-answer ${isCorrect ? 'correct' : 'incorrect'}">
        ${isCorrect ? '✅ 正确！' : '❌ 错误'}
        ${!isCorrect ? `<div>正确答案: ${quiz.options[quiz.answer]}</div>` : ''}
      </div>
      <div class="feedback-explanation">
        <strong>解析：</strong>${quiz.explanation}
      </div>
      <button class="btn btn-primary btn-sm" onclick="App.nextQuiz(${index + 1})">
        ${index + 1 >= kp.quizzes.length ? '查看结果' : '下一题'}
      </button>
    `;
  }

  function checkFillBlank(index) {
    const kp = dom._currentKp;
    if (!kp) return;

    const quiz = kp.quizzes[index];
    const input = document.getElementById(`fill-input-${index}`);
    if (!input) return;

    const userAnswer = input.value.trim().toLowerCase();
    const correctAnswers = quiz.answer.toLowerCase().split('/').map(a => a.trim());
    const isCorrect = correctAnswers.some(a => userAnswer === a);

    if (!knowledgeProgress[kp.id].quizResults) {
      knowledgeProgress[kp.id].quizResults = {};
    }
    knowledgeProgress[kp.id].quizResults[index] = isCorrect;
    knowledgeProgress[kp.id].correctCount = (knowledgeProgress[kp.id].correctCount || 0) + (isCorrect ? 1 : 0);
    knowledgeProgress[kp.id].incorrectCount = (knowledgeProgress[kp.id].incorrectCount || 0) + (isCorrect ? 0 : 1);
    Storage.saveKnowledgeProgress(knowledgeProgress);
    Storage.recordDailyAction('quizzesDone');
    if (isCorrect) Storage.recordDailyAction('correctAnswers');
    else Storage.recordDailyAction('incorrectAnswers');

    const feedback = document.getElementById(`quiz-feedback-${index}`);
    if (!feedback) return;

    feedback.innerHTML = `
      <div class="feedback-answer ${isCorrect ? 'correct' : 'incorrect'}">
        ${isCorrect ? '✅ 正确！' : '❌ 错误'}
        ${!isCorrect ? `<div>正确答案: <strong>${quiz.answer}</strong></div>` : ''}
      </div>
      <div class="feedback-explanation">
        <strong>解析：</strong>${quiz.explanation}
      </div>
      <button class="btn btn-primary btn-sm" onclick="App.nextQuiz(${index + 1})">
        ${index + 1 >= kp.quizzes.length ? '查看结果' : '下一题'}
      </button>
    `;
  }

  function checkTranslation(index) {
    const kp = dom._currentKp;
    if (!kp) return;

    const quiz = kp.quizzes[index];
    const textarea = document.getElementById(`translation-input-${index}`);
    if (!textarea) return;

    const userAnswer = textarea.value.trim();
    if (!userAnswer) {
      alert('请先输入翻译内容！');
      return;
    }

    const feedback = document.getElementById(`quiz-feedback-${index}`);

    // 翻译题展示参考答案
    feedback.innerHTML = `
      <div class="feedback-answer info">
        <div>📝 你的答案：${userAnswer}</div>
        <div style="margin-top:8px;">💡 参考答案：<strong>${quiz.answer}</strong></div>
      </div>
      <div class="feedback-explanation">
        <strong>解析：</strong>${quiz.explanation}
      </div>
      <div class="self-eval">
        <span>自我评分：</span>
        <button class="eval-btn" onclick="App.evalTranslation(${index}, true)">✅ 我对了</button>
        <button class="eval-btn" onclick="App.evalTranslation(${index}, false)">❌ 我还不会</button>
      </div>
    `;
  }

  function evalTranslation(index, isCorrect) {
    const kp = dom._currentKp;
    if (!kp) return;

    if (!knowledgeProgress[kp.id].quizResults) {
      knowledgeProgress[kp.id].quizResults = {};
    }
    knowledgeProgress[kp.id].quizResults[index] = isCorrect;
    knowledgeProgress[kp.id].correctCount = (knowledgeProgress[kp.id].correctCount || 0) + (isCorrect ? 1 : 0);
    knowledgeProgress[kp.id].incorrectCount = (knowledgeProgress[kp.id].incorrectCount || 0) + (isCorrect ? 0 : 1);
    Storage.saveKnowledgeProgress(knowledgeProgress);
    Storage.recordDailyAction('quizzesDone');
    if (isCorrect) Storage.recordDailyAction('correctAnswers');
    else Storage.recordDailyAction('incorrectAnswers');

    const feedback = document.getElementById(`quiz-feedback-${index}`);
    if (feedback) {
      feedback.innerHTML += `
        <div style="margin-top:8px;padding:8px;background:#f0f9ff;border-radius:8px;">
          ${isCorrect ? '✅ 已记录为正确' : '❌ 已记录，下次再来'}
        </div>
        <button class="btn btn-primary btn-sm" onclick="App.nextQuiz(${index + 1})" style="margin-top:12px;">
          ${index + 1 >= kp.quizzes.length ? '查看结果' : '下一题'}
        </button>
      `;
    }
  }

  function nextQuiz(nextIndex) {
    dom._currentQuizIndex = nextIndex;
    const container = document.getElementById('quiz-container');
    if (container) {
      container.innerHTML = renderQuiz(nextIndex, dom._currentKp);
    }
  }

  function resetQuiz(kId) {
    if (knowledgeProgress[kId]) {
      knowledgeProgress[kId].quizResults = {};
      knowledgeProgress[kId].correctCount = 0;
      knowledgeProgress[kId].incorrectCount = 0;
      Storage.saveKnowledgeProgress(knowledgeProgress);
    }
    showKnowledgeDetail(kId);
  }

  // ---- 统计页面 ----
  function renderStats() {
    const levelStats = SpacedRepetition.getLevelStats(wordProgress);
    const totalWords = Object.keys(wordProgress).length;
    const learnedWords = Object.values(wordProgress).filter(p => p.isLearning).length;
    const masteredWords = Object.values(wordProgress).filter(p => p.level >= 3).length;

    // 计算连续打卡天数
    const streak = calculateStreak(dailyStats);

    dom.app.innerHTML = `
      <div class="section-header">
        <h1 class="page-title">📊 学习统计</h1>
      </div>

      <div class="section">
        <h2 class="section-title">单词统计</h2>
        <div class="stats-grid-2">
          <div class="stat-card large">
            <div class="stat-value">${totalWords}</div>
            <div class="stat-label">总词汇量</div>
          </div>
          <div class="stat-card large">
            <div class="stat-value">${learnedWords}</div>
            <div class="stat-label">已学习</div>
          </div>
          <div class="stat-card large">
            <div class="stat-value">${masteredWords}</div>
            <div class="stat-label">已掌握 (Lv3+)</div>
          </div>
          <div class="stat-card large">
            <div class="stat-value">${Math.round((learnedWords / (totalWords || 1)) * 100)}%</div>
            <div class="stat-label">学习进度</div>
          </div>
        </div>
      </div>

      <div class="section">
        <h2 class="section-title">等级分布</h2>
        <div class="level-distribution">
          ${[0,1,2,3,4,5].map(lv => `
          <div class="level-bar-row">
            <span class="level-label">Lv${lv}</span>
            <div class="progress-bar thin">
              <div class="progress-fill level-color-${lv}" style="width: ${(levelStats[lv] / (totalWords || 1)) * 100}%"></div>
            </div>
            <span class="level-count">${levelStats[lv] || 0}</span>
          </div>`).join('')}
        </div>
      </div>

      <div class="section">
        <h2 class="section-title">🔥 连续打卡</h2>
        <div class="streak-display">
          <div class="streak-number">${streak}</div>
          <div class="streak-label">天连续学习</div>
        </div>
        <div class="streak-calendar">
          ${renderStreakCalendar(dailyStats)}
        </div>
      </div>

      <div class="section">
        <h2 class="section-title">⚙️ 设置</h2>
        <div class="settings-card">
          <div class="setting-row">
            <span>每日新词数</span>
            <input type="number" class="setting-input" id="setting-new-words"
              value="${settings.dailyNewWords || 10}" min="5" max="50"
              onchange="App.updateSetting('dailyNewWords', parseInt(this.value) || 10)">
          </div>
          <div class="setting-row">
            <span>语音开关</span>
            <label class="switch">
              <input type="checkbox" ${settings.soundEnabled !== false ? 'checked' : ''}
                onchange="App.updateSetting('soundEnabled', this.checked)">
              <span class="slider"></span>
            </label>
          </div>
          <div class="setting-row">
            <span>导出数据</span>
            <button class="btn btn-sm btn-outline" onclick="App.exportData()">导出</button>
          </div>
          <div class="setting-row">
            <span>重置所有数据</span>
            <button class="btn btn-sm btn-danger" onclick="App.confirmReset()">重置</button>
          </div>
        </div>
      </div>
    `;
  }

  // =============================================
  // 工具函数
  // =============================================

  function renderMarkdown(text) {
    if (!text) return '';
    let html = text
      .replace(/### (.+)/g, '<h4>$1</h4>')
      .replace(/## (.+)/g, '<h3>$1</h3>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`(.+?)`/g, '<code>$1</code>')
      .replace(/\|(.+)\|/g, (match) => {
        if (match.includes('---')) return '';
        const cells = match.split('|').filter(c => c.trim()).map(c => c.trim());
        if (cells.length > 0) {
          return `<div class="table-row">${cells.map(c => `<span class="table-cell">${c}</span>`).join('')}</div>`;
        }
        return match;
      })
      .replace(/(\d+\.\s)(.+)/g, '<li>$2</li>')
      .replace(/\n\n/g, '</p><p>')
      .replace(/^- (.+)/gm, '<li>$1</li>')
      .replace(/\n/g, '<br>');
    return `<p>${html}</p>`;
  }

  function getWordTypeLabel(type) {
    const labels = {
      'verb': '动词', 'noun': '名词', 'adj': '形容词',
      'adv': '副词', 'prep': '介词', 'conj': '连词'
    };
    return labels[type] || type;
  }

  function getRandomBgStyle() {
    const gradients = [
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'linear-gradient(135deg, #6B73FF 0%, #000DFF 100%)',
      'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
      'linear-gradient(135deg, #fccb90 0%, #d57eeb 100%)'
    ];
    return gradients[Math.floor(Math.random() * gradients.length)];
  }

  function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function renderStreak(dailyStats) {
    const today = new Date();
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      const stats = dailyStats[key];
      const hasActivity = stats && (stats.wordsLearned > 0 || stats.wordsReviewed > 0 || stats.quizzesDone > 0);
      days.push({ key, hasActivity, isToday: i === 0 });
    }
    return `
      <div class="streak-row">
        ${days.map(d => `
        <div class="streak-day ${d.hasActivity ? 'active' : ''} ${d.isToday ? 'today' : ''}">
          <div class="day-dot ${d.hasActivity ? 'active' : ''}"></div>
          <div class="day-label">${['一','二','三','四','五','六','日'][new Date(d.key).getDay() === 0 ? 6 : new Date(d.key).getDay() - 1]}</div>
        </div>`).join('')}
      </div>
      <div class="streak-info">最近7天学习记录</div>
    `;
  }

  function renderStreakCalendar(dailyStats) {
    const today = new Date();
    const days = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      const stats = dailyStats[key];
      const hasActivity = stats && (stats.wordsLearned > 0 || stats.wordsReviewed > 0 || stats.quizzesDone > 0);
      days.push({ key, hasActivity, isToday: i === 0 });
    }
    return `
      <div class="calendar-grid">
        ${days.map(d => `
        <div class="cal-day ${d.hasActivity ? 'active' : ''} ${d.isToday ? 'today' : ''}"
          title="${d.key}${d.hasActivity ? ' ✓' : ''}"></div>`).join('')}
      </div>
    `;
  }

  function calculateStreak(dailyStats) {
    let streak = 0;
    const today = new Date();
    for (let i = 0; i < 365; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      const stats = dailyStats[key];
      if (stats && (stats.wordsLearned > 0 || stats.wordsReviewed > 0 || stats.quizzesDone > 0)) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }
    return streak;
  }

  // ---- 语音朗读 ----
  function speak(text) {
    if (settings.soundEnabled === false) return;
    try {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.9;
      speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('Speech synthesis error:', e);
    }
  }

  // ---- 公共方法 ----
  return {
    init,
    navigateTo,
    renderHome,
    renderKnowledgeList,
    showKnowledgeDetail,

    // Word section methods
    showWordLearn,
    showWordReview,
    showWordSpelling,
    renderWordLearnCard,
    judgeWord,
    goNextWord,
    goBackWord,
    goNextReview,
    goBackReview,
    checkSpelling,
    skipSpelling,
    nextSpelling,

    // Quiz methods
    checkQuizAnswer,
    checkFillBlank,
    checkTranslation,
    evalTranslation,
    nextQuiz,
    resetQuiz,

    // Quick actions
    quickReview() { navigateTo('words'); showWordReview(); },
    quickLearn() { navigateTo('words'); showWordLearn(); },
    quickSpelling() { navigateTo('words'); showWordSpelling(); },

    // Settings
    updateSetting(key, value) {
      settings[key] = value;
      Storage.saveSettings(settings);
    },

    exportData() {
      const data = Storage.exportData();
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `deutsch-lernen-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
    },

    confirmReset() {
      if (confirm('确定要重置所有学习数据吗？此操作不可恢复！')) {
        Storage.resetAll();
        wordProgress = Storage.getWordProgress();
        knowledgeProgress = Storage.getKnowledgeProgress();
        dailyStats = Storage.getDailyStats();
        renderStats();
      }
    },

    speak
  };
})();

// 页面加载后初始化
document.addEventListener('DOMContentLoaded', function() {
  App.init();
});
