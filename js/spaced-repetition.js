/**
 * 间隔重复算法 (SM-2 简化版)
 * 基于 SuperMemo SM-2 算法调整
 */

const SpacedRepetition = (function() {
  // 复习间隔（天）：level 0-5
  const INTERVALS = [0, 1, 3, 7, 14, 30];

  // 最低复习间隔（小时）- 新学的词在几小时后首次复习
  const FIRST_REVIEW_HOURS = 4;

  /**
   * 计算下次复习时间
   * @param {number} level 当前等级 (0-5)
   * @param {number} quality 回答质量 (0=完全忘记, 1=困难, 2=犹豫, 3=正确, 4=轻松, 5=完美)
   * @returns {{ newLevel: number, nextReview: number, interval: number }}
   */
  function calculateNextReview(level, quality) {
    let newLevel;
    let intervalDays;

    if (quality <= 1) {
      // 完全忘记或困难 → 重置到 level 0
      newLevel = 0;
      intervalDays = 1; // 1天后复习
    } else if (quality === 2) {
      // 犹豫 → 降级或不提升
      if (level > 1) {
        newLevel = Math.max(level - 1, 1);
      } else {
        newLevel = 0;
        intervalDays = FIRST_REVIEW_HOURS / 24;
        return { newLevel, nextReview: Date.now() + intervalDays * 86400000, interval: intervalDays };
      }
    } else if (quality >= 3 && quality < 5) {
      // 正确但不太确定 → 提升一级
      newLevel = Math.min(level + 1, 5);
    } else {
      // quality >= 5 (完美) → 提升两级
      newLevel = Math.min(level + 2, 5);
    }

    // 确定间隔
    if (newLevel <= 1) {
      intervalDays = FIRST_REVIEW_HOURS / 24; // 几小时后
    } else {
      intervalDays = INTERVALS[Math.min(newLevel, INTERVALS.length - 1)];
      // 添加少量随机抖动 (±10%)
      const jitter = 0.9 + Math.random() * 0.2;
      intervalDays = Math.round(intervalDays * jitter * 10) / 10;
    }

    const nextReview = Date.now() + intervalDays * 86400000;
    return { newLevel, nextReview, interval: intervalDays };
  }

  /**
   * 基于用户回答计算新进度
   * @param {object} progress 单词当前进度对象
   * @param {boolean} isCorrect 用户回答是否正确
   * @returns {object} 更新后的进度
   */
  function reviewWord(progress, isCorrect) {
    const quality = isCorrect ? 4 : 0;
    const { newLevel, nextReview } = calculateNextReview(progress.level || 0, quality);

    return {
      ...progress,
      level: newLevel,
      nextReview,
      lastReview: Date.now(),
      correctCount: (progress.correctCount || 0) + (isCorrect ? 1 : 0),
      incorrectCount: (progress.incorrectCount || 0) + (isCorrect ? 0 : 1),
      isLearning: true,
      learnedAt: progress.learnedAt || Date.now()
    };
  }

  /**
   * 初始化新词的学习
   */
  function startLearning() {
    const nextReview = Date.now() + FIRST_REVIEW_HOURS * 3600000;
    return {
      level: 0,
      nextReview,
      lastReview: null,
      correctCount: 0,
      incorrectCount: 0,
      isLearning: true,
      learnedAt: Date.now()
    };
  }

  /**
   * 获取待复习的单词列表
   * @param {object} progress 所有单词的进度对象
   * @returns {string[]} 需要复习的单词ID列表
   */
  function getDueWords(progress) {
    const now = Date.now();
    const due = [];
    Object.keys(progress).forEach(id => {
      const p = progress[id];
      if (!p.isLearning) return;
      // 到期复习（nextReview <= now）
      const isDue = p.nextReview && p.nextReview <= now;
      // 24小时内刚学的、还没掌握（level < 3）的词也可以复习
      const isRecent = p.level < 3 && p.learnedAt && (now - p.learnedAt < 86400000);
      if (isDue || isRecent) {
        due.push(id);
      }
    });
    return due;
  }

  /**
   * 获取未学习的单词
   */
  function getNewWords(progress) {
    return Object.keys(progress).filter(id => !progress[id].isLearning);
  }

  /**
   * 获取今天的学习统计
   */
  function getTodayStats(dailyStats) {
    const today = new Date().toISOString().split('T')[0];
    return dailyStats[today] || {
      wordsLearned: 0,
      wordsReviewed: 0,
      quizzesDone: 0,
      correctAnswers: 0,
      incorrectAnswers: 0,
      spellingDone: 0,
      studyMinutes: 0
    };
  }

  /**
   * 计算复习进度百分比
   */
  function getProgressPercentage(wordProgress) {
    const total = Object.keys(wordProgress).length;
    if (total === 0) return 0;
    const learned = Object.values(wordProgress).filter(p => p.isLearning).length;
    return Math.round((learned / total) * 100);
  }

  /**
   * 统计各等级的单词数量
   */
  function getLevelStats(wordProgress) {
    const stats = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, unknown: 0 };
    Object.values(wordProgress).forEach(p => {
      const lvl = p.level !== undefined ? p.level : 'unknown';
      stats[lvl] = (stats[lvl] || 0) + 1;
    });
    return stats;
  }

  return {
    calculateNextReview,
    reviewWord,
    startLearning,
    getDueWords,
    getNewWords,
    getTodayStats,
    getProgressPercentage,
    getLevelStats,
    INTERVALS
  };
})();
