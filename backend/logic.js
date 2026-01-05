/**
 * クイズの正解定義
 */
const CORRECT_ANSWERS = ["Tokyo", "Apple", "2"];

/**
 * データの集計を行い、大学別の成績を計算する
 * @param {Array} data - 回答データの配列
 * @returns {Array} 大学別の成績リスト（得点率降順）
 */
function calculateUniversityScores(data) {
  const stats = {};

  // 1. 大学ごとに集計
  data.forEach(entry => {
    const uni = entry.university;
    const answers = entry.answers;

    if (!stats[uni]) {
      stats[uni] = {
        correctCount: 0,
        totalQuestions: 0,
        participantCount: 0
      };
    }

    stats[uni].participantCount += 1;

    // 各問題の正誤判定
    answers.forEach((ans, index) => {
      // 問題数が正解定義より多い場合は無視、あるいは範囲内で判定
      if (index < CORRECT_ANSWERS.length) {
        stats[uni].totalQuestions += 1;
        if (ans === CORRECT_ANSWERS[index]) {
          stats[uni].correctCount += 1;
        }
      }
    });
  });

  // 2. 得点率を計算して配列に整形
  const result = Object.keys(stats).map(uni => {
    const s = stats[uni];
    const rate = s.totalQuestions > 0 ? (s.correctCount / s.totalQuestions) * 100 : 0;
    return {
      university: uni,
      rate: parseFloat(rate.toFixed(1)), // 小数点第1位まで
      participantCount: s.participantCount
    };
  });

  // 3. 得点率の高い順にソート
  result.sort((a, b) => b.rate - a.rate);

  return result;
}

// Node.js環境でのみエクスポート
if (typeof module !== 'undefined') {
  module.exports = {
    calculateUniversityScores,
    CORRECT_ANSWERS
  };
}
