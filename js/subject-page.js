/* =========================================================
   subject-page.js — the dedicated Mathematics and Physics pages.
   Each page sets its subject in <body data-subject="...">. Topics for
   that subject are split into one section per form, followed by the
   KCSE practice sets and the senior-school topics. Search and the live
   count apply across every section.
   ========================================================= */

(function () {
  const subject = document.body.dataset.subject;
  const container = document.getElementById("subject-topic-groups");
  const emptyMsg = document.getElementById("subject-empty");
  const searchBox = document.getElementById("subject-search");
  const countLabel = document.getElementById("subject-count");

  if (!subject || !container) return;

  // Each section lists the topic levels it holds, in display order.
  // Sections with more than one level show each level as a sub-heading.
  const SECTIONS = [
    { title: "Form 1", levels: ["Form 1"] },
    { title: "Form 2", levels: ["Form 2"] },
    { title: "Form 3", levels: ["Form 3"] },
    { title: "Form 4", levels: ["Form 4"] },
    { title: "KCSE practice", levels: ["KCSE extension", "KCSE supplementary", "KCSE additional practice"] },
    { title: "Senior school", levels: ["Senior secondary", "Senior School (Grades 10–12)"] }
  ];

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

  function sectionHtml(title, levels, topics) {
    if (!topics.length) return "";

    const blocks = levels.length > 1
      ? levels.map(function (level) {
          const cards = topics.filter(function (t) { return t.level === level; }).map(cardHtml).join("");
          return cards
            ? `<h4 class="subject-level-heading">${level}</h4><section class="topic-grid">${cards}</section>`
            : "";
        }).join("")
      : `<section class="topic-grid">${topics.map(cardHtml).join("")}</section>`;

    return `<section class="subject-group"><h3>${title}</h3>${blocks}</section>`;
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

    countLabel.textContent = list.length === all.length
      ? all.length.toLocaleString() + " " + subject + " topics"
      : list.length.toLocaleString() + " of " + all.length.toLocaleString() + " " + subject + " topics shown";
    emptyMsg.hidden = list.length > 0;

    // Any level not named in a section still appears, under "Other topics".
    const named = SECTIONS.reduce(function (levels, s) { return levels.concat(s.levels); }, []);
    const sections = SECTIONS.concat([{
      title: "Other topics",
      levels: Array.from(new Set(list.map(function (t) { return t.level; }).filter(function (l) { return !named.includes(l); })))
    }]);

    container.innerHTML = sections.map(function (section) {
      const topics = list.filter(function (t) { return section.levels.includes(t.level); });
      return sectionHtml(section.title, section.levels, topics);
    }).join("");
  }

  searchBox.addEventListener("input", renderTopics);
  renderTopics();
})();
