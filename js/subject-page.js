/* =========================================================
   subject-page.js — the dedicated Mathematics and Physics pages.
   Each page sets its subject in <body data-subject="...">. Topics for
   that subject are split into Junior secondary (Forms 1–2) and Normal
   KCSE (everything else), with each topic's own level as a sub-heading.
   Search and the live count apply across both groups.
   ========================================================= */

(function () {
  const subject = document.body.dataset.subject;
  const container = document.getElementById("subject-topic-groups");
  const emptyMsg = document.getElementById("subject-empty");
  const searchBox = document.getElementById("subject-search");
  const countLabel = document.getElementById("subject-count");

  if (!subject || !container) return;

  const JUNIOR_LEVELS = ["Form 1", "Form 2"];
  const LEVEL_ORDER = [
    "Form 1", "Form 2", "Form 3", "Form 4",
    "KCSE extension", "KCSE supplementary", "KCSE additional practice",
    "Senior secondary", "Senior School (Grades 10–12)"
  ];

  function levelRank(level) {
    const index = LEVEL_ORDER.indexOf(level);
    return index === -1 ? LEVEL_ORDER.length : index;
  }

  function cardHtml(topic) {
    const best = getBestScore(topic.id);
    const percent = best ? Math.round((best.score / best.total) * 100) : 0;
    const badge = best
      ? `<span class="score-badge">Best: ${best.score}/${best.total}</span>`
      : `<span class="score-badge none">Not attempted</span>`;

    return `
      <article class="topic-card">
        <div class="card-top">
          <span class="tag ${subjectClass(topic.subject)}">${topic.subject}</span>
        </div>
        <h2><a href="topic.html?id=${topic.id}">${topic.title}</a></h2>
        <p>${topic.summary}</p>
        <div class="mini-bar"><div style="width:${percent}%"></div></div>
        <div class="card-bottom">
          ${badge}
          <div class="card-actions">
            <a class="btn btn-light" href="topic.html?id=${topic.id}">Learn</a>
            <a class="btn" href="quiz.html?id=${topic.id}">Quiz</a>
          </div>
        </div>
      </article>`;
  }

  function groupHtml(title, note, topics) {
    if (!topics.length) return "";

    const levels = Array.from(new Set(topics.map(function (t) { return t.level; })))
      .sort(function (a, b) { return levelRank(a) - levelRank(b); });

    const blocks = levels.map(function (level) {
      const cards = topics
        .filter(function (t) { return t.level === level; })
        .map(cardHtml)
        .join("");
      return `<h4 class="subject-level-heading">${level}</h4><section class="topic-grid">${cards}</section>`;
    }).join("");

    return `<section class="subject-group"><h3>${title}</h3><p class="muted">${note}</p>${blocks}</section>`;
  }

  function renderTopics() {
    if (typeof TOPICS === "undefined" || !Array.isArray(TOPICS)) {
      container.innerHTML = '<p class="empty">The topic library could not be loaded. Please refresh the page or reconnect to the internet.</p>';
      emptyMsg.hidden = true;
      countLabel.textContent = "";
      return;
    }

    const all = TOPICS.filter(function (t) { return t.subject === subject; });
    const term = searchBox.value.trim().toLowerCase();
    const list = all.filter(function (t) {
      const text = (t.title + " " + t.summary + " " + t.level).toLowerCase();
      return text.includes(term);
    });

    const junior = list.filter(function (t) { return JUNIOR_LEVELS.includes(t.level); });
    const kcse = list.filter(function (t) { return !JUNIOR_LEVELS.includes(t.level); });

    countLabel.textContent = list.length === all.length
      ? all.length.toLocaleString() + " " + subject + " topics"
      : list.length.toLocaleString() + " of " + all.length.toLocaleString() + " " + subject + " topics shown";
    emptyMsg.hidden = list.length > 0;

    container.innerHTML =
      groupHtml("Junior secondary", "Forms 1 and 2.", junior) +
      groupHtml("Normal KCSE", "Forms 3 and 4, KCSE practice and senior-school topics.", kcse);
  }

  searchBox.addEventListener("input", renderTopics);
  renderTopics();
})();
