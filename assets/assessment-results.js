/* Compare the starting score with the first complete final check taken after the chapters. */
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

  window.LabelNotesResults = { scores, currentAttempt, renderComparison };
})();
