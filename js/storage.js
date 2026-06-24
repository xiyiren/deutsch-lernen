/**
 * localStorage 数据持久化模块
 * 管理学习进度、复习记录、每日统计
 */

const Storage = (function() {
  const KEYS = {
    WORD_PROGRESS: 'deutsch_word_progress',
    KNOWLEDGE_PROGRESS: 'deutsch_knowledge_progress',
    DAILY_STATS: 'deutsch_daily_stats',
    SETTINGS: 'deutsch_settings',
    QUIZ_RECORDS: 'deutsch_quiz_records',
    STARRED_WORDS: 'deutsch_starred_words'
  };

  function _get(key, defaultVal) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : defaultVal;
    } catch (e) {
      console.warn('Storage read error:', key, e);
      return defaultVal;
    }
  }

  function _set(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (e) {
      console.warn('Storage write error:', key, e);
      return false;
    }
  }

  // ---- 单词学习进度 ----
  function getWordProgress() {
    const defaultProgress = {};
    WORD_DATA.forEach(w => {
      defaultProgress[w.id] = {
        level: 0,            // 0=new, 1-5=SM-2 level
        nextReview: null,    // 下次复习时间戳
        lastReview: null,    // 上次复习时间戳
        correctCount: 0,     // 正确次数
        incorrectCount: 0,   // 错误次数
        isLearning: false,   // 是否正在学习
        learnedAt: null      // 初次学习时间
      };
    });
    const saved = _get(KEYS.WORD_PROGRESS, {});
    // 合并保存的进度到默认进度
    const result = { ...defaultProgress };
    Object.keys(saved).forEach(id => {
      if (result[id]) {
        result[id] = { ...result[id], ...saved[id] };
      }
    });
    return result;
  }

  function saveWordProgress(progress) {
    return _set(KEYS.WORD_PROGRESS, progress);
  }

  // ---- 知识点学习进度 ----
  function getKnowledgeProgress() {
    const defaultProgress = {};
    KNOWLEDGE_DATA.forEach(k => {
      defaultProgress[k.id] = {
        studied: false,
        studiedAt: null,
        correctCount: 0,
        incorrectCount: 0,
        quizResults: {}  // { quizIndex: true/false }
      };
    });
    const saved = _get(KEYS.KNOWLEDGE_PROGRESS, {});
    const result = { ...defaultProgress };
    Object.keys(saved).forEach(id => {
      if (result[id]) {
        result[id] = { ...result[id], ...saved[id] };
      }
    });
    return result;
  }

  function saveKnowledgeProgress(progress) {
    return _set(KEYS.KNOWLEDGE_PROGRESS, progress);
  }

  // ---- 每日统计 ----
  function getDailyStats() {
    return _get(KEYS.DAILY_STATS, {});
  }

  function saveDailyStats(stats) {
    return _set(KEYS.DAILY_STATS, stats);
  }

  function recordDailyAction(type, count = 1) {
    const today = new Date().toISOString().split('T')[0];
    const stats = getDailyStats();
    if (!stats[today]) {
      stats[today] = {
        wordsLearned: 0,
        wordsReviewed: 0,
        quizzesDone: 0,
        correctAnswers: 0,
        incorrectAnswers: 0,
        spellingDone: 0,
        studyMinutes: 0
      };
    }
    if (stats[today][type] !== undefined) {
      stats[today][type] += count;
    }
    saveDailyStats(stats);
    return stats[today];
  }

  // ---- 每日学习时长 ----
  let sessionStartTime = null;

  function startSession() {
    if (!sessionStartTime) {
      sessionStartTime = Date.now();
    }
  }

  function endSession() {
    if (sessionStartTime) {
      const minutes = Math.round((Date.now() - sessionStartTime) / 60000);
      if (minutes > 0) {
        recordDailyAction('studyMinutes', minutes);
      }
      sessionStartTime = null;
    }
  }

  // ---- 设置 ----
  function getSettings() {
    return _get(KEYS.SETTINGS, {
      dailyNewWords: 10,
      reviewLimit: 20,
      soundEnabled: true
    });
  }

  function saveSettings(settings) {
    return _set(KEYS.SETTINGS, settings);
  }

  // ---- 收藏单词 ----
  function getStarredWords() {
    return _get(KEYS.STARRED_WORDS, {});
  }

  function saveStarredWords(starred) {
    return _set(KEYS.STARRED_WORDS, starred);
  }

  function toggleStarWord(wordId) {
    const starred = getStarredWords();
    if (starred[wordId]) {
      delete starred[wordId];
    } else {
      starred[wordId] = Date.now();
    }
    saveStarredWords(starred);
    return !!starred[wordId];
  }

  function isWordStarred(wordId) {
    const starred = getStarredWords();
    return !!starred[wordId];
  }

  // ---- 数据重置 ----
  function resetAll() {
    Object.values(KEYS).forEach(key => localStorage.removeItem(key));
  }

  function exportData() {
    const data = {};
    Object.values(KEYS).forEach(key => {
      data[key] = _get(key, null);
    });
    data._words = WORD_DATA;
    data._knowledge = KNOWLEDGE_DATA;
    data._exportedAt = new Date().toISOString();
    return JSON.stringify(data, null, 2);
  }

  return {
    getWordProgress,
    saveWordProgress,
    getKnowledgeProgress,
    saveKnowledgeProgress,
    getDailyStats,
    saveDailyStats,
    recordDailyAction,
    getSettings,
    saveSettings,
    getStarredWords,
    saveStarredWords,
    toggleStarWord,
    isWordStarred,
    resetAll,
    exportData,
    startSession,
    endSession
  };
})();
