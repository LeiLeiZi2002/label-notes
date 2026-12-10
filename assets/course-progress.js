/* 首次成绩、完成状态和阅读位置共用一份本地记录。 */
(() => {
  const schemaVersion = 4;
  const key = `label-notes-course-v${schemaVersion}`;
  const introduction = 'label-basics';
  const chapters = ['preservatives', 'antioxidants', 'texture', 'sweeteners-flavors', 'colors'];
  let memory = { version: schemaVersion, assessments: {}, visits: {}, practice: {}, warmups: {} };
  let persistent = true;
  let storage;
  try { storage = localStorage; storage.setItem(`${key}-check`, '1'); storage.removeItem?.(`${key}-check`); }
  catch {
    persistent = false;
    try { storage = sessionStorage; storage.setItem(`${key}-check`, '1'); storage.removeItem(`${key}-check`); }
    catch { storage = null; }
  }
  function read() {
    try {
      const snapshot = storage?.getItem(key) || storage?.getItem('label-notes-course-v3')
        || storage?.getItem('label-notes-course-v2');
      const saved = JSON.parse(snapshot || 'null');
      if ([2, 3, schemaVersion].includes(saved?.version) && saved.assessments && saved.visits) {
        memory = { ...saved, version: schemaVersion, practice: saved.practice || {}, warmups: saved.warmups || {} };
      }
    } catch { /* 无有效记录时允许重新学习。 */ }
    return memory;
  }
  function write() {
    try { storage?.setItem(key, JSON.stringify(memory)); }
    catch { persistent = false; storage = null; }
    render();
  }
  const finished = (attempt) => attempt?.finishReason === 'submit' && attempt.outcomes?.length
    && attempt.outcomes.every((outcome) => outcome.answered);
  const firstCompleted = record => record?.firstCompleted || [record?.first, record?.latest].find(finished);
  const completedVersions = record => [...(record?.history || []), record].map(firstCompleted).filter(finished);
  const firstCompleteScore = record => completedVersions(record)[0];
  const completion = record => record?.completion || firstCompleted(record);
  const completionScore = ({ earned, total }) => ({ earned, total });
  function isPostCourseAttempt(attempt, data = read()) {
    if (!finished(attempt) || !Number.isFinite(attempt.startedAt)) return false;
    return chapters.every(id => completedVersions(data.assessments[id]).some(first =>
      Number.isFinite(first.submittedAt) && first.submittedAt <= attempt.startedAt));
  }
  function firstPostCourse(data = read()) {
    const record = data.assessments.capstone;
    return [firstCompleted(record), record?.firstPostCourse, record?.latest]
      .find(attempt => isPostCourseAttempt(attempt, data)) ?? null;
  }
  function baseline(data = read()) {
    const record = data.assessments.pretest;
    return [record, ...(record?.history || [])].map(firstCompleted)
      .find(attempt => attempt?.validBaseline === true) ?? null;
  }
  const startedChapters = data => chapters.some(id => data.visits[id] || data.assessments[id]);
  const startedLearning = data => data.visits[introduction] || startedChapters(data)
    || Object.keys(data.readSteps || {}).length || Object.keys(data.practice).length
    || Object.keys(data.warmups).length || data.assessments.capstone;
  function canEstablishBaseline(data = read()) {
    const record = data.assessments.pretest;
    // Existing scores are kept, but a legacy record cannot tell us if its answers were revealed.
    return !startedLearning(data) && !baseline(data) && (!record || record.answersReviewed === false);
  }
  function complete(id, result) {
    const data = read();
    const previous = data.assessments[id];
    if (previous?.latest.submittedAt === result.submittedAt) return;
    const revised = previous && previous.latest.assessmentVersion !== result.assessmentVersion;
    const history = previous?.history || [];
    if (revised) {
      const { history: older, ...archived } = previous;
      history.push(archived);
    }
    const completeAttempt = finished(result);
    if (id === 'pretest') {
      const { baselineCandidate, ...attempt } = result;
      result = {
        ...attempt,
        validBaseline: baselineCandidate === true && canEstablishBaseline(data)
          && Boolean(completeAttempt) && result.outcomes.length === 9,
      };
    }
    const previousCompletion = completion(previous);
    const done = (!revised && previousCompletion) || (completeAttempt ? result : previousCompletion);
    const firstFull = (!revised && firstCompleted(previous)) || (completeAttempt ? result : null);
    // Keep the eligible final attempt only if the ordinary first complete record is earlier.
    const postCourse = id === 'capstone' && !isPostCourseAttempt(firstFull, data)
      ? (!revised && firstPostCourse(data)) || (isPostCourseAttempt(result, data) ? result : null)
      : null;
    data.assessments[id] = {
      first: !revised && previous?.first || result,
      latest: result,
      firstCompleted: firstFull,
      completion: done ? completionScore(done) : null,
      attempts: (revised ? 0 : previous?.attempts || 0) + 1,
      history,
      ...(postCourse ? { firstPostCourse: postCourse } : {}),
      ...(id === 'pretest' ? { answersReviewed: previous ? previous.answersReviewed : false } : {}),
    };
    write();
  }
  function entry(id, data) {
    return `${id}.html${data.visits[id] ? `#${data.visits[id]}` : ''}`;
  }
  function nextTask(data) {
    if (!data.assessments.pretest && !data.pretestSkipped && !startedLearning(data))
      return ['pretest.html', 'Start the quick check →'];

    const unfinished = chapters.filter(id => !completion(data.assessments[id]));
    if (!unfinished.length) return completion(data.assessments.capstone)
      ? ['summary.html', 'View progress & calibration →']
      : ['capstone.html', 'Open the final label check →'];
    if (!data.readSteps?.[introduction]?.includes('read-basics') && !startedChapters(data))
      return ['label-basics.html', 'Read the introduction →'];

    const last = data.lastVisit?.chapter;
    const lastIndex = chapters.indexOf(last);
    const next = unfinished.includes(last) ? last
      : unfinished.find(id => chapters.indexOf(id) > lastIndex) || unfinished[0];
    const number = String(chapters.indexOf(next) + 1).padStart(2, '0');
    return [entry(next, data), `${data.visits[next] ? 'Continue' : 'Start'} Chapter ${number} →`];
  }
  function render() {
    const data = read();
    document.querySelectorAll('[data-resume-link]').forEach(link => {
      [link.href, link.textContent] = nextTask(data);
    });
    document.querySelectorAll('[data-chapter-entry]').forEach(link => {
      const id = link.dataset.chapterEntry;
      link.href = entry(id, data);
      link.textContent = completion(data.assessments[id]) ? 'Revisit chapter'
        : data.visits[id] ? 'Continue chapter' : 'Open chapter';
    });
    document.querySelectorAll('[data-chapter-status]').forEach(label => {
      const id = label.dataset.chapterStatus;
      const result = data.assessments[id];
      const done = completion(result);
      const item = label.closest?.('.chapter');
      if (item) item.dataset.learningState = done ? 'completed'
        : result ? 'ended' : data.visits[id] ? 'in-progress' : 'ready';
      label.textContent = done ? `Completed · ${done.earned}/${done.total}`
        : result ? 'Ended early' : data.visits[id] ? 'In progress' : 'Not started';
    });
    document.querySelectorAll('[data-progress-note]').forEach(note => {
      note.textContent = !storage ? 'Browser storage is blocked. Progress cannot be saved between pages. Allow site storage to keep your results.' : !persistent ? 'Progress is saved for this tab only. Allow local storage to keep it after closing the browser.' : 'Your progress is saved in this browser.';
    });
    const summary = document.getElementById('course-progress-summary');
    if (summary) {
      const startingScore = baseline(data);
      const count = chapters.filter(id => completion(data.assessments[id])).length;
      const chapterCount = `${count} of ${chapters.length} chapters completed.`;
      summary.textContent = startingScore ? `Starting score: ${startingScore.earned}/${startingScore.total}. ${chapterCount}`
        : data.assessments.pretest || data.pretestSkipped || startedLearning(data)
          ? chapterCount : 'Nine short questions before you begin. No time limit and no pass mark.';
    }
  }
  function countRatings(ratings, attempt) {
    for (const outcome of attempt?.outcomes || []) {
      const confidence = outcome.confidence || attempt.confidence;
      if (!outcome.answered || !['sure', 'think', 'guess'].includes(confidence)) continue;
      const counts = { rated: 0, sureRight: 0, sureMissed: 0, guessRight: 0, ...ratings[outcome.id] };
      counts.rated += 1;
      if (confidence === 'sure') counts[outcome.correct ? 'sureRight' : 'sureMissed'] += 1;
      if (confidence === 'guess' && outcome.correct) counts.guessRight += 1;
      ratings[outcome.id] = counts;
    }
    return ratings;
  }
  function practiceRatings(record) {
    if (record?.ratings) return { ...record.ratings };
    const ratings = countRatings({}, record?.first);
    if (record?.latest?.submittedAt !== record?.first?.submittedAt) countRatings(ratings, record?.latest);
    return ratings;
  }
  window.LabelNotesProgress = {
    read, complete, firstCompleted, firstCompleteScore, firstPostCourse, isPostCourseAttempt,
    practiceRatings, baseline, canEstablishBaseline,
    reviewPretestAnswers() {
      const record = read().assessments.pretest;
      if (!record || record.answersReviewed === true) return;
      record.answersReviewed = true;
      write();
    },
    saveWarmup(chapter, question, answer) {
      const data = read();
      data.warmups[chapter] ||= {};
      const previous = data.warmups[chapter][question];
      data.warmups[chapter][question] = { first: previous?.first || [...answer], latest: [...answer] };
      write();
    },
    savePractice(id, current, result) {
      const data=read(); data.practice ||= {}; const previous=data.practice[id] || {};
      data.practice[id]={...previous,current};
      if(result) {
        const first=previous.first || result;
        result.outcomes=result.outcomes.map(o=>({...o,firstCorrect:first.outcomes.find(p=>p.id===o.id)?.correct ?? o.correct}));
        data.practice[id] = {
          current, first, latest: result, attempts: (previous.attempts || 0) + 1,
          ratings: countRatings(practiceRatings(previous), result),
        };
      }
      write();
    },
    isPersistent: () => persistent,
    completeStep(chapter, section) {
      const data = read();
      data.readSteps ||= {};
      data.readSteps[chapter] ||= [];
      if (data.readSteps[chapter].includes(section)) return;
      data.readSteps[chapter].push(section);
      write();
    },
    visit(chapter, section) {
      const data = read();
      data.visits[chapter] = section;
      if (chapters.includes(chapter) && !completion(data.assessments[chapter])) data.lastVisit = { chapter, section };
      write();
    },
  };
  const data = read();
  const skipped = document.body.dataset.chapter === introduction
    && new URL(location.href).searchParams.get('quick-check') === 'skipped';
  if (skipped && !data.pretestSkipped) {
    data.pretestSkipped = true;
    write();
  } else render();
  window.addEventListener('pageshow', render);
  window.addEventListener('storage', render);
})();
