/* 同一标签页中的测验状态：课程导航、刷新恢复和计时共用这一份记录。 */
(() => {
  // 题目已调整；旧答案不沿用于本套题。
  const id = document.body.dataset.assessment || 'preservatives';
  const sessionKey = id => `label-notes-check-${id}-v5`;
  const key = sessionKey(id);
  const activeKey = 'label-notes-active-check-v4';
  let memory = null;
  const store = {
    read() {
      try { return JSON.parse(sessionStorage.getItem(key)) || memory; }
      catch { return memory; }
    },
    write(value) {
      memory = value;
      try {
        sessionStorage.setItem(key, JSON.stringify(value));
        if (value?.status === 'active') sessionStorage.setItem(activeKey, JSON.stringify({ id, page: location.pathname.split('/').pop() }));
        else if (JSON.parse(sessionStorage.getItem(activeKey) || 'null')?.id === id) sessionStorage.removeItem(activeKey);
      }
      catch { /* 存储不可用时，当前页面仍可完成作答。 */ }
    }
  };
  window.LabelNotesAssessment = store;
  function returnToAttempt() {
    try {
      const attempt = JSON.parse(sessionStorage.getItem(activeKey) || 'null');
      if (!attempt) return;
      const saved = JSON.parse(sessionStorage.getItem(sessionKey(attempt.id)) || 'null');
      if (saved?.status !== 'active') sessionStorage.removeItem(activeKey);
      else if (attempt.id !== 'pretest' && attempt.page !== location.pathname.split('/').pop())
        location.replace(new URL(attempt.page, location.href));
    } catch { /* Storage can be unavailable when moving between pages. */ }
  }
  returnToAttempt();
  window.addEventListener('pageshow', returnToAttempt);
})();
