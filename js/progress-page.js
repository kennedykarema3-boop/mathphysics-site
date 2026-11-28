/* =========================================================
   progress-page.js — the "My Progress" dashboard.
   Shows headline stats, a mastery ring, a status breakdown,
   subject totals, and every topic with its best score.
   All data is read from this device (see js/progress.js).
   ========================================================= */

const MASTERY_PASS = 80; // percent needed to count as "mastered"

function progressPercent(p) {
  return Math.round((p.score / p.total) * 100);
}

function progressStatCard(tone, icon, value, label) {
  return `
    <div class="pro-stat ${tone}">
      <span class="pro-icon" aria-hidden="true">${icon}</span>
      <div><b>${value}</b><span>${label}</span></div>
    </div>`;
}

function renderProgressPage() {
  const progress = loadProgress();
  const total = TOPICS.length;
  const attempted = TOPICS.filter(function (t) { return progress[t.id]; });
  const mastered = attempted.filter(function (t) {
    return progressPercent(progress[t.id]) >= MASTERY_PASS;
  });
  const practising = attempted.length - mastered.length;
  const notStarted = total - attempted.length;
  const average = attempted.length
    ? Math.round(attempted.reduce(function (sum, t) {
        return sum + progressPercent(progress[t.id]);
      }, 0) / attempted.length)
    : 0;

  // Headline stats
  document.getElementById("summary").innerHTML = `<div class="pro-stats">
    ${progressStatCard("pro-blue", "📘", attempted.length + "/" + total, "topics attempted")}
    ${progressStatCard("pro-green", "🏆", mastered.length, "mastered (80%+)")}
    ${progressStatCard("pro-purple", "📈", average + "%", "average best score")}
    ${progressStatCard("pro-orange", "🔥", getStreak(), "day study streak")}
  </div>`;

  // Mastery ring, status breakdown and subject totals
  const overview = document.getElementById("progress-overview");
  if (overview) {
    const radius = 52;
    const circumference = 2 * Math.PI * radius;
    const masteredShare = total ? mastered.length / total : 0;
    const share = function (count) { return total ? (count / total) * 100 : 0; };

    const subjectRows = ["Mathematics", "Physics"].map(function (subject) {
      const list = TOPICS.filter(function (t) { return t.subject === subject; });
      const done = list.filter(function (t) { return progress[t.id]; });
      const scores = done.map(function (t) { return progressPercent(progress[t.id]); });
      const subjectAverage = scores.length
        ? Math.round(scores.reduce(function (a, b) { return a + b; }, 0) / scores.length)
        : 0;
      const subjectMastered = done.filter(function (t) {
        return progressPercent(progress[t.id]) >= MASTERY_PASS;
      }).length;
      const coverage = list.length ? Math.round((done.length / list.length) * 100) : 0;

      return `
        <div class="pro-subject ${subjectClass(subject)}">
          <div class="pro-subject-head">
            <b>${subject}</b>
            <span class="pro-subject-meta">${done.length} of ${list.length} topics started</span>
          </div>
          <div class="pro-subject-bar" aria-hidden="true"><div style="width:${coverage}%"></div></div>
          <div class="pro-subject-scores">
            <span>Average best <b>${subjectAverage}%</b></span>
            <span>Mastered <b>${subjectMastered}</b></span>
          </div>
        </div>`;
    }).join("");

    overview.innerHTML = `
      <div class="pro-overview">
        <div class="pro-card">
          <h3>Mastery overview</h3>
          <div class="pro-ring-wrap">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle class="pro-ring-track" cx="60" cy="60" r="${radius}"></circle>
              <circle class="pro-ring-value" cx="60" cy="60" r="${radius}"
                stroke-dasharray="${(circumference * masteredShare).toFixed(1)} ${circumference.toFixed(1)}"></circle>
            </svg>
            <div class="pro-ring-label">
              <b>${Math.round(masteredShare * 100)}%</b>
              <span>mastered</span>
            </div>
          </div>
          <div class="pro-stack" aria-hidden="true">
            <span class="pro-seg-good" style="width:${share(mastered.length)}%"></span>
            <span class="pro-seg-mid" style="width:${share(practising)}%"></span>
            <span class="pro-seg-none" style="width:${share(notStarted)}%"></span>
          </div>
          <div class="pro-legend">
            <div><i style="background:var(--good)"></i>Mastered<b>${mastered.length}</b></div>
            <div><i style="background:var(--mid)"></i>Keep practising<b>${practising}</b></div>
            <div><i style="background:#9aa6b5"></i>Not started<b>${notStarted}</b></div>
          </div>
        </div>
        <div class="pro-card">
          <h3>By subject</h3>
          ${subjectRows}
        </div>
      </div>`;
  }

  // Mixed practice summary (only shown once the student has tried it)
  const mixed = progress.mixed;
  document.getElementById("mixed-summary").innerHTML = mixed
    ? `<div class="progress-item mixed-item">
        <div class="progress-item-top"><b>🎯 Mixed Practice</b>
        <a class="btn btn-small" href="quiz.html?id=mixed">Practise again</a></div>
        <span class="muted">Best ${mixed.score}/${mixed.total} · Last ${mixed.last}/${mixed.total} · ${mixed.attempts} round${mixed.attempts === 1 ? "" : "s"}</span>
      </div>`
    : "";

  // Every topic, with a coloured edge showing its status
  document.getElementById("progress-list").innerHTML = TOPICS.map(function (t) {
    const p = progress[t.id];
    const percent = p ? progressPercent(p) : 0;
    let status = "Not started";
    let statusClass = "none";
    if (p && percent >= MASTERY_PASS) { status = "Mastered"; statusClass = "good"; }
    else if (p) { status = "Keep practising"; statusClass = "mid"; }

    return `
      <div class="progress-item is-${statusClass}">
        <div class="progress-item-top">
          <div>
            <span class="tag ${subjectClass(t.subject)}">${t.subject}</span>
            <a href="topic.html?id=${t.id}" class="progress-title">${t.title}</a>
          </div>
          <span class="status ${statusClass}">${status}</span>
        </div>
        <div class="mini-bar" role="img" aria-label="${percent}% best score"><div style="width:${percent}%"></div></div>
        <div class="progress-item-bottom">
          <span>${p ? `Best ${p.score}/${p.total} (${percent}%) · Last ${p.last}/${p.total} · ${p.attempts} attempt${p.attempts === 1 ? "" : "s"}` : "No attempts yet"}</span>
          <a class="btn btn-small" href="quiz.html?id=${t.id}">${p ? "Retry quiz" : "Start quiz"}</a>
        </div>
      </div>`;
  }).join("");
}

document.getElementById("reset").addEventListener("click", function () {
  if (confirm("Delete all your saved quiz scores on this device?")) {
    resetProgress();
    renderProgressPage();
  }
});

renderProgressPage();
