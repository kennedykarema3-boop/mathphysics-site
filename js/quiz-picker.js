/* Builds the paper buttons on past-quiz.html from PAST_PAPER_QUIZZES, and opens a
   paper straight away when the link supplies its id (past-quiz.html?id=math-2024-p1).
   Loaded with defer after the data scripts and before structured-exam.js, so the
   buttons exist before the timed-test script attaches its click handlers. */
(function () {
  const params = new URLSearchParams(window.location.search);
  const year = params.get("year");
  const subject = params.get("subject");
  const id = params.get("id");
  window.EXAM_PAPERS = PAST_PAPER_QUIZZES;

  const list = PAST_PAPER_QUIZZES.filter(function (p) {
    return (!year || String(p.year) === year) && (!subject || p.subject === subject);
  });

  const heading = document.getElementById("quiz-heading");
  const title = document.getElementById("picker-title");
  if (year && subject) {
    heading.textContent = "KCSE " + year + " " + subject;
    title.textContent = "Choose a paper";
  }

  const grid = document.getElementById("paper-buttons");
  if (!list.length) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = "No quizzes are published for this selection yet.";
    grid.appendChild(empty);
    return;
  }

  list.forEach(function (p) {
    const button = document.createElement("button");
    button.className = "exam-choice";
    button.dataset.paper = p.id;
    const name = document.createElement("b");
    name.textContent = p.subject + " " + p.paper + (p.year ? " · " + p.year : "");
    const meta = document.createElement("span");
    const hours = Math.floor(p.duration / 60);
    const mins = p.duration % 60;
    const time = hours + " hour" + (hours === 1 ? "" : "s") + (mins ? " " + mins + " minutes" : "");
    meta.textContent = time + " · " + p.totalMarks + " marks";
    button.append(name, meta);
    grid.appendChild(button);
  });

  /* structured-exam.js binds its handlers after this file runs, so open the
     linked paper once the whole page has loaded. */
  if (id) {
    document.addEventListener("DOMContentLoaded", function () {
      const button = document.querySelector('[data-paper="' + id + '"]');
      if (button) button.click();
    });
  }
})();
