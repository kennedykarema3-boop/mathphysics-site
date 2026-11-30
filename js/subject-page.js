/* =========================================================
   subject-page.js — the dedicated Mathematics and Physics pages.
   Each page sets its subject in <body data-subject="...">. Topics for
   that subject are placed into the sections below, followed by the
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

  // Sections, in display order.
  //   title:       the label students see
  //   levels:      the topic levels from the data files that go in the section
  //   subheadings: true shows each level as a sub-heading inside the section
  // To relabel a section, change its title here. To move topics, change its levels.
  const SECTIONS = [
    { title: "Grade 9", levels: ["Form 1"], subheadings: false },
    { title: "Grade 10", levels: ["Form 2"], subheadings: false },
    { title: "Grade 11", levels: ["Form 3"], subheadings: false },
    { title: "Form 4", levels: ["Form 4"], subheadings: false },
    { title: "KCSE practice", levels: ["KCSE extension", "KCSE supplementary", "KCSE additional practice"], subheadings: true },
    { title: "Senior school", levels: ["Senior secondary", "Senior School (Grades 10–12)"], subheadings: true }
  ];

  // Search also matches the section label, so "grade 10" finds Form 2 topics.
  const SECTION_TITLE_FOR_LEVEL = {};
  SECTIONS.forEach(function (section) {
    section.levels.forEach(function (level) { SECTION_TITLE_FOR_LEVEL[level] = section.title; });
  });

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

  function sectionHtml(section, topics) {
    if (!topics.length) return "";

    let body;
    if (section.subheadings) {
      body = section.levels.map(function (level) {
        const cards = topics.filter(function (t) { return t.level === level; }).map(cardHtml).join("");
        return cards
          ? `<h4 class="subject-level-heading">${level}</h4><section class="topic-grid">${cards}</section>`
          : "";
      }).join("");
    } else {
      body = `<section class="topic-grid">${topics.map(cardHtml).join("")}</section>`;
    }

    return `<section class="subject-group"><h3>${section.title}</h3>${body}</section>`;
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
      const label = SECTION_TITLE_FOR_LEVEL[t.level] || "";
      const text = (t.title + " " + t.summary + " " + t.level + " " + label).toLowerCase();
      return text.includes(term);
    });

    countLabel.textContent = list.length === all.length
      ? all.length.toLocaleString() + " " + subject + " topics"
      : list.length.toLocaleString() + " of " + all.length.toLocaleString() + " " + subject + " topics shown";
    emptyMsg.hidden = list.length > 0;

    // Any level not named in a section still appears, under "Other topics".
    const named = SECTIONS.reduce(function (levels, s) { return levels.concat(s.levels); }, []);
    const otherLevels = Array.from(new Set(list.map(function (t) { return t.level; })))
      .filter(function (level) { return !named.includes(level); });
    const sections = SECTIONS.concat([{ title: "Other topics", levels: otherLevels, subheadings: true }]);

    container.innerHTML = sections.map(function (section) {
      const topics = list.filter(function (t) { return section.levels.includes(t.level); });
      return sectionHtml(section, topics);
    }).join("");
  }

  searchBox.addEventListener("input", renderTopics);
  renderTopics();
})();
