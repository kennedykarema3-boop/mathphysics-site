/* =========================================================
   home.js — builds the topic cards on the home page, and
   handles search and the Mathematics / Physics filter.
   ========================================================= */

const grid = document.getElementById("topic-grid");
const emptyMsg = document.getElementById("empty");
const searchBox = document.getElementById("search");
const filterButtons = document.querySelectorAll(".filter");
const topicBrowser = document.getElementById("topic-browser");
const subjectHeading = document.getElementById("selected-subject-heading");

let activeSubject = "All";

function renderTopics() {
  const term = searchBox.value.trim().toLowerCase();

  const list = TOPICS.filter(function (t) {
    const subjectOk = activeSubject === "All" || t.subject === activeSubject;
    const text = (t.title + " " + t.summary + " " + t.subject + " " + t.level).toLowerCase();
    return subjectOk && text.includes(term);
  });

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

function renderStats() {
  const totalTopics = TOPICS.length;
  const totalQuestions = TOPICS.reduce(function (sum, topic) {
    return sum + (Array.isArray(topic.quiz) ? topic.quiz.length : 0);
  }, 0);
  const mathsTopics = TOPICS.filter(function (t) { return t.subject === "Mathematics"; });
  const physicsTopics = TOPICS.filter(function (t) { return t.subject === "Physics"; });

  const stats = document.getElementById("hero-stats");
  stats.innerHTML = `
    <div class="dashboard-metric"><b>${totalTopics.toLocaleString()}</b><span>Available topics</span></div>
    <div class="dashboard-metric"><b>${totalQuestions.toLocaleString()}</b><span>Topic quiz questions</span></div>
    <div class="dashboard-metric"><b>${mathsTopics.length.toLocaleString()}</b><span>Mathematics topics</span></div>
    <div class="dashboard-metric"><b>${physicsTopics.length.toLocaleString()}</b><span>Physics topics</span></div>
  `;
  stats.setAttribute("aria-busy", "false");

  document.querySelectorAll("[data-open-subject]").forEach(function (button) {
    if (button.dataset.boundSubject === "1") return;
    button.dataset.boundSubject = "1";
    button.addEventListener("click", function () {
      activeSubject = button.dataset.openSubject;
      filterButtons.forEach(function (filter) {
        const selected = filter.dataset.subject === activeSubject || (activeSubject === "All" && filter.dataset.subject === "All");
        filter.classList.toggle("active", selected);
      });
      subjectHeading.textContent = activeSubject === "All" ? "All topics" : activeSubject + " topics";
      topicBrowser.hidden = false;
      renderTopics();
      topicBrowser.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}
/* "Today" panel: study streak, this week, continue, quick practice */
function renderToday() {
  const streak = getStreak();
  const week = getLastSevenDays().map(function (d) {
    return `<span class="day${d.active ? " on" : ""}${d.today ? " today" : ""}" title="${d.active ? "Studied" : "No study"}">${d.label}</span>`;
  }).join("");

  const last = getTopicById(getLastTopicId());
  // Suggest: the last topic opened, otherwise the first topic not yet attempted
  const progress = loadProgress();
  const suggestion = last || TOPICS.find(function (t) { return !progress[t.id]; }) || TOPICS[0];
  const label = last ? "Continue where you left off" : "Start here";

  document.getElementById("today").innerHTML = `
    <div class="today-card streak">
      <div class="streak-top">
        <span class="flame">${streak > 0 ? "🔥" : "✨"}</span>
        <div>
          <b>${streak} day${streak === 1 ? "" : "s"}</b>
          <span>${streak > 0 ? "study streak, keep it going!" : "Study today to start a streak"}</span>
        </div>
      </div>
      <div class="week" aria-label="Days studied this week">${week}</div>
    </div>
    <a class="today-card continue" href="topic.html?id=${suggestion.id}">
      <span class="today-label">${label}</span>
      <b>${suggestion.title}</b>
      <span class="tag ${subjectClass(suggestion.subject)}">${suggestion.subject}</span>
    </a>
    <a class="today-card practice" href="quiz.html?id=mixed">
      <span class="today-label">Quick practice</span>
      <b>🎯 10 mixed questions</b>
      <span>All topics, shuffled</span>
    </a>`;
  document.getElementById("today").setAttribute("aria-busy", "false");
}

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");
    activeSubject = button.dataset.subject;
    renderTopics();
  });
});

searchBox.addEventListener("input", renderTopics);

const backToSubjects = document.getElementById("back-to-subjects");
backToSubjects.addEventListener("click", function () {
  topicBrowser.hidden = true;
  searchBox.value = "";
  activeSubject = "All";
  filterButtons.forEach(function (filter) { filter.classList.toggle("active", filter.dataset.subject === "All"); });
  renderTopics();
});

/* Initialise dashboard regions independently so one optional feature
   cannot leave the entire home screen stuck on loading placeholders. */
try {
  if (typeof TOPICS === "undefined" || !Array.isArray(TOPICS)) {
    throw new Error("The topic library did not load.");
  }
  renderStats();
  topicBrowser.hidden = true;
} catch (error) {
  console.error("Dashboard content initialisation failed:", error);
  const stats = document.getElementById("hero-stats");
  if (stats) {
    stats.innerHTML = '<div class="dashboard-metric"><b>Content unavailable</b><span>Refresh when your connection is stable.</span></div>';
    stats.setAttribute("aria-busy", "false");
  }
  if (grid) grid.innerHTML = '<p class="empty">The topic library could not be loaded. Please refresh the page or reconnect to the internet.</p>';
}

try {
  if (typeof getStreak !== "function" || typeof getLastSevenDays !== "function") {
    throw new Error("Study progress helpers are unavailable.");
  }
  renderToday();
} catch (error) {
  console.warn("Study summary could not be prepared:", error);
  const today = document.getElementById("today");
  if (today) {
    today.innerHTML = '<div class="today-card"><b>Your learning workspace is ready.</b><span>Study activity will appear here when progress data is available.</span></div>';
    today.setAttribute("aria-busy", "false");
  }
}


/* Load the large supplementary KCSE packs after the dashboard is already usable.
   Ordered dynamic scripts keep the topic bank deterministic while avoiding a
   long blank/placeholder period on the first screen. */
function setLibraryStatus(message, busy) {
  const status = document.getElementById("library-status");
  if (!status) return;
  status.textContent = message;
  status.setAttribute("aria-busy", String(Boolean(busy)));
  status.classList.toggle("is-ready", !busy);
}

async function loadSupplementaryTopicPacks() {
  if (typeof TOPICS === "undefined" || !Array.isArray(TOPICS)) {
    setLibraryStatus("The core topic library could not be loaded. Refresh the page when your connection is stable.", false);
    return;
  }

  const packs = [
    "js/topic-pack-2026.js",
    "js/form4-topic-pack.js",
    "js/extension-topic-pack.js",
    "js/question-expansion-pack.js",
    "js/question-expansion-pack-2.js",
    "js/topic-expansion-120.js",
    "js/advanced-topic-pack.js"
  ];
  let completed = 0;
  const failed = [];

  setLibraryStatus("Loading supplementary KCSE topics and questions (0 of " + packs.length + ")…", true);

  const jobs = packs.map(function (path) {
    return new Promise(function (resolve) {
      const script = document.createElement("script");
      script.async = false;
      script.src = new URL(path, document.baseURI).href;
      script.onload = function () {
        completed += 1;
        setLibraryStatus("Loading supplementary KCSE topics and questions (" + completed + " of " + packs.length + ")…", true);
        resolve(true);
      };
      script.onerror = function () {
        failed.push(path);
        completed += 1;
        setLibraryStatus("Loading supplementary KCSE topics and questions (" + completed + " of " + packs.length + ")…", true);
        script.remove();
        resolve(false);
      };
      document.head.appendChild(script);
    });
  });

  await Promise.all(jobs);

  try {
    renderStats();
    if (topicBrowser && !topicBrowser.hidden) renderTopics();
    renderToday();
  } catch (error) {
    console.warn("The extended topic library loaded, but the dashboard could not refresh all summaries:", error);
  }

  if (failed.length) {
    setLibraryStatus(
      "The core library is ready. " + failed.length + " supplementary file(s) could not load; reconnect and refresh to try again.",
      false
    );
  } else {
    setLibraryStatus("Learning library ready · " + TOPICS.length.toLocaleString() + " topics available.", false);
  }
}

document.body.classList.add("app-ready");
loadSupplementaryTopicPacks();
