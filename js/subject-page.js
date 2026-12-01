/* =========================================================
   subject-page.js — the dedicated Mathematics and Physics pages.
   Each page sets its subject in <body data-subject="...">.
   The page opens on a grade chooser. Choosing a grade (for example
   "#grade-10") shows only that grade's topics, with a link back to the
   chooser. Searching looks across every grade and ignores the chooser;
   clearing the search returns to the grade the student had chosen.
   ========================================================= */

(function () {
  const subject = document.body.dataset.subject;
  const container = document.getElementById("subject-topic-groups");
  const emptyMsg = document.getElementById("subject-empty");
  const searchBox = document.getElementById("subject-search");
  const countLabel = document.getElementById("subject-count");

  if (!subject || !container) return;

  // Grades, in display order.
  //   id:          used in the page address, e.g. #grade-10
  //   title:       the label students see
  //   hint:        a short line under the title on the chooser
  //   levels:      the topic levels from the data files that belong to the grade
  //   subheadings: true shows each level as a sub-heading inside the grade
  // To relabel a grade, change its title here. To move topics, change its levels.
  const SECTIONS = [
    { id: "grade-9", title: "Grade 9", hint: "Form 1 syllabus", levels: ["Form 1"], subheadings: false },
    { id: "grade-10", title: "Grade 10", hint: "Form 2 syllabus", levels: ["Form 2"], subheadings: false },
    { id: "grade-11", title: "Grade 11", hint: "Form 3 syllabus", levels: ["Form 3"], subheadings: false },
    { id: "form-4", title: "Form 4", hint: "Form 4 syllabus", levels: ["Form 4"], subheadings: false },
    { id: "kcse-practice", title: "KCSE practice", hint: "Extension, supplementary and additional practice", levels: ["KCSE extension", "KCSE supplementary", "KCSE additional practice"], subheadings: true },
    { id: "senior-school", title: "Senior school", hint: "Grades 10–12 learning units", levels: ["Senior secondary", "Senior School (Grades 10–12)"], subheadings: true }
  ];

  // Search also matches the grade label, so "grade 10" finds Form 2 topics.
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

  // Topics whose level is not in any grade above still appear, under "Other topics".
  function otherSection(all) {
    const named = SECTIONS.reduce(function (levels, s) { return levels.concat(s.levels); }, []);
    const levels = Array.from(new Set(all.map(function (t) { return t.level; })))
      .filter(function (level) { return !named.includes(level); });
    return { id: "other-topics", title: "Other topics", hint: "Topics not yet placed in a grade", levels: levels, subheadings: true };
  }

  function topicsIn(section, topics) {
    return topics.filter(function (t) { return section.levels.includes(t.level); });
  }

  function chooserHtml(grades, all) {
    const cards = grades.map(function (grade) {
      const count = topicsIn(grade, all).length;
      if (!count) {
        return `<div class="dashboard-card grade-card is-empty" aria-disabled="true"><b>${grade.title}</b><span>${grade.hint}</span><span class="grade-card-count">No ${subject} topics yet</span></div>`;
      }
      const label = count === 1 ? "1 topic" : count.toLocaleString() + " topics";
      return `<a class="dashboard-card grade-card" href="#${grade.id}"><b>${grade.title}</b><span>${grade.hint}</span><span class="grade-card-count">${label}</span><span class="card-link-label">Open ${grade.title} →</span></a>`;
    }).join("");

    return `<p class="muted grade-chooser-intro">Choose a grade to see its ${subject} topics.</p><div class="grade-chooser">${cards}</div>`;
  }

  // The grade named in the page address (for example #grade-10), or null.
  function chosenGrade(grades) {
    let id = "";
    try { id = decodeURIComponent(window.location.hash.replace(/^#/, "")); } catch (e) { id = ""; }
    return grades.find(function (g) { return g.id === id; }) || null;
  }

  function renderTopics() {
    if (typeof TOPICS === "undefined" || !Array.isArray(TOPICS)) {
      container.innerHTML = '<p class="empty">The topic library could not be loaded. Please refresh the page or reconnect to the internet.</p>';
      emptyMsg.hidden = true;
      countLabel.textContent = "";
      return;
    }

    const all = TOPICS.filter(function (t) { return t.subject === subject; });
    const other = otherSection(all);
    const grades = other.levels.length ? SECTIONS.concat([other]) : SECTIONS.slice();
    const term = searchBox.value.trim().toLowerCase();

    // Searching looks across every grade and ignores the chooser.
    if (term) {
      const list = all.filter(function (t) {
        const label = SECTION_TITLE_FOR_LEVEL[t.level] || "";
        const text = (t.title + " " + t.summary + " " + t.level + " " + label).toLowerCase();
        return text.includes(term);
      });
      countLabel.textContent = list.length === all.length
        ? all.length.toLocaleString() + " " + subject + " topics"
        : list.length.toLocaleString() + " of " + all.length.toLocaleString() + " " + subject + " topics shown";
      emptyMsg.textContent = "No " + subject + " topics match your search.";
      emptyMsg.hidden = list.length > 0;
      container.innerHTML = `<p class="muted grade-view-bar">Search results from all grades. Clear the search to return to the grade view.</p>`
        + grades.map(function (grade) { return sectionHtml(grade, topicsIn(grade, list)); }).join("");
      return;
    }

    const grade = chosenGrade(grades);
    if (!grade) {
      countLabel.textContent = all.length.toLocaleString() + " " + subject + " topics";
      emptyMsg.hidden = true;
      container.innerHTML = chooserHtml(grades, all);
      return;
    }

    const list = topicsIn(grade, all);
    countLabel.textContent = list.length.toLocaleString() + " " + subject + " topics in " + grade.title;
    emptyMsg.textContent = "No " + subject + " topics in " + grade.title + " yet.";
    emptyMsg.hidden = list.length > 0;
    container.innerHTML = `<div class="grade-view-bar"><a class="btn btn-light" href="#">← Choose another grade</a></div>`
      + sectionHtml(grade, list);
  }

  searchBox.addEventListener("input", renderTopics);
  window.addEventListener("hashchange", function () {
    renderTopics();
    if (window.location.hash && container.scrollIntoView) {
      container.scrollIntoView({ block: "start" });
    }
  });
  renderTopics();
})();
