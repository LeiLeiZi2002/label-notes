/* Present course-check comparisons and final-check review topics. */
(() => {
  const progress = window.LabelNotesProgress;
  const course = window.LabelNotesCourse;
  const dimensions = window.LabelNotesDimensions;
  const note = 'These checks use different questions and contexts. The scores are intended for reflection, not as a standardized measure of improvement.';

  function scores(attempt) {
    if (!attempt?.outcomes) return null;
    return dimensions.map(({ title, objectives }) => {
      const rows = attempt.outcomes.filter((outcome) => objectives.includes(outcome.objective));
      return {
        title,
        earned: rows.reduce((total, row) => total + row.earned, 0),
        total: rows.reduce((total, row) => total + row.total, 0),
      };
    });
  }

  function currentAttempt(data, id) {
    const attempt = id === 'pretest' ? progress.baseline(data) : progress.firstPostCourse(data);
    return attempt?.assessmentVersion === course[id].assessmentVersion ? attempt : null;
  }

  function renderComparison(host, data, viewedAttempt) {
    host.replaceChildren();
    host.hidden = true;
    const before = currentAttempt(data, 'pretest');
    const after = currentAttempt(data, 'capstone');
    if (!before || !after || before.submittedAt > after.startedAt) return;
    if (viewedAttempt && !progress.isPostCourseAttempt(viewedAttempt, data)) return;

    const prior = scores(before);
    const final = scores(after);
    if ([...prior, ...final].some(score => score.total !== 3)) return;

    const heading = document.createElement('h2');
    heading.textContent = 'Check scores side by side';
    const table = document.createElement('table');
    table.className = 'course-score-comparison';
    table.setAttribute('aria-label', heading.textContent);
    table.createCaption().textContent = 'Starting quick check and first complete final check after the five chapters.';
    const headers = table.createTHead().insertRow();
    for (const label of ['Learning dimension', 'Quick check', 'Final label check']) {
      const cell = document.createElement('th');
      cell.scope = 'col';
      cell.textContent = label;
      headers.append(cell);
    }
    const body = table.createTBody();
    prior.forEach((previous, index) => {
      const row = body.insertRow();
      const name = document.createElement('th');
      name.scope = 'row';
      name.textContent = previous.title;
      row.append(name);
      for (const score of [previous, final[index]]) {
        row.insertCell().textContent = score.earned + '/' + score.total;
      }
    });
    const caveat = document.createElement('p');
    caveat.className = 'source-note';
    caveat.textContent = note;
    host.append(heading, table, caveat);
    host.hidden = false;
  }

  function renderRevisit(host, questions, answers) {
    const E = window.LabelNotesQuestions;
    const sources = questions.flatMap(({ review, references }) => [review, ...(references || [])]).filter(Boolean);
    const byHref = new Map(sources.map((source) => [source.href, source]));
    const topics = new Map();

    for (const question of questions) {
      const result = E.grade(question, answers[question.id]);
      if (!result.answered || result.correct) continue;
      const options = E.options(question);
      const selected = options.filter((option) => !option.correct && result.values.includes(option.id));
      const missed = question.type === 'label-select'
        ? options.filter((option) => option.correct && !result.values.includes(option.id)) : [];
      const issue = selected.find((option) => option.reviewHref) || selected[0] || missed[0];
      const source = byHref.get(issue?.reviewHref) || question.review;
      if (!source || !issue?.feedback) continue;

      const existing = topics.get(source.href);
      if (existing) {
        existing.count += 1;
        existing.objectives.add(result.objective);
        continue;
      }
      const names = (items) => items.map((option) => option.text).join(', ');
      const observations = question.type === 'label-select'
        ? [missed.length && `left out ${names(missed)}`, selected.length && `selected ${names(selected)}`].filter(Boolean)
        : [];
      const description = observations.length
        ? `You ${observations.join(' and ')}. ${issue.feedback}` : issue.feedback;
      topics.set(source.href, { source, description, count: 1, objectives: new Set([result.objective]) });
    }

    const priorities = [...topics.values()]
      .sort((a, b) => b.count - a.count || b.objectives.size - a.objectives.size)
      .slice(0, 2);
    const list = host.querySelector('ul');
    list.replaceChildren(...priorities.map(({ source, description }) => {
      const title = source.label.replace(/^Read:\s*/i, '');
      const item = E.el('li');
      const link = E.el('a', 'Review lesson →', 'text-link');
      link.href = source.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', `Review ${title} (opens in a new tab)`);
      item.append(E.el('h3', title), E.el('p', description), link);
      return item;
    }));
    host.hidden = !priorities.length;
  }

  window.LabelNotesResults = { scores, currentAttempt, renderComparison, renderRevisit };
})();
