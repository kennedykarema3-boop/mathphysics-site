/* =========================================================
   subject-page.js — the dedicated Mathematics and Physics pages.
   Each page sets its subject in <body data-subject="...">. Only that
   subject's topics are listed, with search and a live count.
   ========================================================= */

(function () {
  const subject = document.body.dataset.subject;
  const grid = document.getElementById("subject-topic-grid");
  const emptyMsg = document.getElementById("subject-empty");
  const searchBox = document.getElementById("subject-search");
  const countLabel = document.getElementById("subject-count");

  if (!subject || !grid) return;

  function renderTopics() {
    if (typeof TOPICS === "undefined" || !Array.isArray(TOPICS)) {
      grid.innerHTML = '<p class="empty">The topic library could not be loaded. Please refresh the page or reconnect to the internet.</p>';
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

    countLabel.textContent = list.length === all.length
      ? all.length.toLocaleString() + " " + subject + " topics"
      : list.length.toLocaleString() + " of " + all.length.toLocaleString() + " " + subject + " topics shown";
    emptyMsg.hidden = list.length > 0;

    grid.innerHTML = list.map(function (topic) {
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
    }).join("");
  }

  searchBox.addEventListener("input", renderTopics);
  renderTopics();
})();
