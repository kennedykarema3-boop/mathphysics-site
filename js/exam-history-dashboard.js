/* =========================================================
   exam-history-dashboard.js — the "Timed exam performance"
   panel on progress.html. Reads timed exam attempts saved in
   this browser (localStorage). Nothing is sent anywhere.
   ========================================================= */
(function () {
  "use strict";

  const KEY = "mathphysics-question-exam-history-v1";
  const root = document.getElementById("exam-performance");
  if (!root) return;

  const TARGET = 80; // the target line drawn on the trend chart
  const COLOURS = { good: "#2e9d68", mid: "#e0962b", bad: "#d64545", line: "#3d8cc9" };

  const esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  const clampPercent = function (v) { return Math.max(0, Math.min(100, Number(v) || 0)); };
  // Colour band: green at the target or above, amber 50–79, red below 50
  const bandFor = function (p) { return p >= TARGET ? "good" : p >= 50 ? "mid" : "bad"; };
  const dateLabel = function (value) {
    const d = new Date(value);
    return isNaN(d) ? "" : d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  };

  function readHistory() {
    try {
      const data = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(data) ? data : [];
    } catch (e) {
      return [];
    }
  }

  function statCard(tone, icon, value, label) {
    return '<div class="pro-stat ' + tone + '"><span class="pro-icon" aria-hidden="true">' + icon +
      '</span><div><b>' + value + '</b><span>' + label + '</span></div></div>';
  }

  // Score trend: coloured bands, gradient area, target line and coloured points
  function trendChart(ordered) {
    const W = 760, H = 250, L = 46, R = 18, T = 18, B = 40;
    const plotW = W - L - R, plotH = H - T - B;
    const yFor = function (v) { return T + plotH - (clampPercent(v) / 100) * plotH; };
    const xFor = function (i) {
      return L + (ordered.length < 2 ? plotW / 2 : (i * plotW) / (ordered.length - 1));
    };
    const points = ordered.map(function (item, i) {
      const p = clampPercent(item.percent);
      return { x: xFor(i), y: yFor(p), p: p, item: item, n: i + 1 };
    });

    const bands = [
      { from: 0, to: 50, fill: COLOURS.bad },
      { from: 50, to: TARGET, fill: COLOURS.mid },
      { from: TARGET, to: 100, fill: COLOURS.good }
    ].map(function (b) {
      const top = yFor(b.to), bottom = yFor(b.from);
      return '<rect x="' + L + '" y="' + top + '" width="' + plotW + '" height="' + (bottom - top) +
        '" fill="' + b.fill + '" opacity=".08"/>';
    }).join("");

    const grid = [0, 25, 50, 75, 100].map(function (v) {
      const y = yFor(v);
      return '<line x1="' + L + '" y1="' + y + '" x2="' + (W - R) + '" y2="' + y + '" stroke="currentColor" opacity=".14"/>' +
        '<text x="' + (L - 10) + '" y="' + (y + 4) + '" text-anchor="end" font-size="11" fill="currentColor">' + v + '</text>';
    }).join("");

    const targetY = yFor(TARGET);
    const target = '<line x1="' + L + '" y1="' + targetY + '" x2="' + (W - R) + '" y2="' + targetY +
      '" stroke="' + COLOURS.good + '" stroke-width="1.5" stroke-dasharray="6 5"/>' +
      '<text x="' + (W - R - 4) + '" y="' + (targetY - 6) + '" text-anchor="end" font-size="11" font-weight="700" fill="' +
      COLOURS.good + '">Target ' + TARGET + '%</text>';

    const baseY = T + plotH;
    const area = points.length > 1
      ? 'M' + points[0].x + ',' + baseY + ' ' +
        points.map(function (p) { return 'L' + p.x + ',' + p.y; }).join(' ') +
        ' L' + points[points.length - 1].x + ',' + baseY + ' Z'
      : '';
    const line = points.length > 1
      ? '<polyline points="' + points.map(function (p) { return p.x + ',' + p.y; }).join(' ') +
        '" fill="none" stroke="' + COLOURS.line + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'
      : '';
    const dots = points.map(function (p) {
      return '<circle cx="' + p.x + '" cy="' + p.y + '" r="6" fill="' + COLOURS[bandFor(p.p)] +
        '" style="stroke:var(--card)" stroke-width="2.5"><title>Attempt ' + p.n + ' · ' +
        esc(dateLabel(p.item.date)) + ' · ' + p.p + '%</title></circle>';
    }).join("");

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Line chart of exam percentages over the last twelve attempts">' +
      '<defs><linearGradient id="eh-area" x1="0" x2="0" y1="0" y2="1">' +
      '<stop offset="0" stop-color="' + COLOURS.line + '" stop-opacity=".30"/>' +
      '<stop offset="1" stop-color="' + COLOURS.line + '" stop-opacity="0"/></linearGradient></defs>' +
      bands + grid + target +
      (area ? '<path d="' + area + '" fill="url(#eh-area)"/>' : '') +
      line + dots + '</svg>';
  }

  function draw() {
    const all = readHistory();
    const previousSelect = document.getElementById("eh-filter");
    const filter = previousSelect ? previousSelect.value : "All";
    const list = all.filter(function (x) { return filter === "All" || x.subject === filter; });

    const percents = list.map(function (x) { return clampPercent(x.percent); });
    const average = percents.length ? Math.round(percents.reduce(function (a, b) { return a + b; }, 0) / percents.length) : 0;
    const best = percents.length ? Math.max.apply(null, percents) : 0;
    const newest = list[0], oldest = list[list.length - 1];
    const delta = newest && oldest ? Math.round(clampPercent(newest.percent) - clampPercent(oldest.percent)) : 0;
    const deltaTone = delta > 0 ? "pro-green" : delta < 0 ? "pro-red" : "pro-blue";
    const deltaIcon = delta > 0 ? "📈" : delta < 0 ? "📉" : "➖";
    const ordered = list.slice(0, 12).reverse();

    const weak = {};
    list.forEach(function (attempt) {
      (attempt.topics || []).forEach(function (t) {
        const x = weak[t.id] || (weak[t.id] = Object.assign({}, t, { correct: 0, total: 0, attempts: 0 }));
        x.correct += t.correct;
        x.total += t.total;
        x.attempts++;
      });
    });
    const weaknesses = Object.keys(weak).map(function (id) { return weak[id]; })
      .filter(function (x) { return x.total; })
      .sort(function (a, b) { return a.correct / a.total - b.correct / b.total; })
      .slice(0, 6);

    const weakRows = weaknesses.length
      ? weaknesses.map(function (x) {
          const pct = Math.round((x.correct / x.total) * 100);
          return '<div class="eh-weak"><div><b>' + esc(x.title) + '</b><span>' + esc(x.subject) + ' · ' +
            x.attempts + ' exam appearance' + (x.attempts === 1 ? '' : 's') + '</span></div>' +
            '<strong style="color:' + COLOURS[bandFor(pct)] + '">' + pct + '%</strong>' +
            '<a href="topic.html?id=' + encodeURIComponent(x.id) + '">Study</a></div>';
        }).join("")
      : '<p class="muted">Topic recommendations appear after an exam that records topic-level results.</p>';

    const recentRows = list.length
      ? list.slice(0, 8).map(function (x) {
          const pct = clampPercent(x.percent);
          return '<div class="eh-attempt"><div><b>' + esc(x.subject || 'Mixed') + ' · ' + esc(x.difficulty || 'All levels') +
            '</b><span>' + esc(new Date(x.date).toLocaleString()) + ' · ' + esc(x.score) + '/' + esc(x.total) +
            ' questions</span></div><strong style="color:' + COLOURS[bandFor(pct)] + '">' + pct + '%</strong></div>';
        }).join("")
      : '<p class="muted">No timed exams recorded yet. Start with a 20-question test.</p><a class="btn btn-small" href="question-bank-exam.html">Start an exam</a>';

    const chart = ordered.length ? trendChart(ordered) : "";

    root.innerHTML =
      '<div class="performance-head"><div><span class="exam-kicker">YOUR LEARNING ANALYTICS</span>' +
      '<h2>Timed exam performance</h2><p class="muted">Exam attempts saved on this device. Scores from different browsers or devices are not synchronised.</p></div>' +
      '<label class="eh-filter-label">Subject <select id="eh-filter"><option value="All">All subjects</option>' +
      '<option value="Mathematics">Mathematics</option><option value="Physics">Physics</option></select></label></div>' +
      '<div class="eh-stats">' +
        statCard('pro-blue', '📝', list.length, 'exams completed') +
        statCard('pro-purple', '📊', average + '%', 'average score') +
        statCard('pro-green', '🏅', best + '%', 'best score') +
        statCard(deltaTone, deltaIcon, (delta > 0 ? '+' : '') + delta + '%', 'change across recorded attempts') +
      '</div>' +
      '<div class="eh-card"><div class="eh-card-head"><h3>Score trend</h3><span class="muted">Last 12 attempts · percentage</span></div>' +
        (ordered.length
          ? '<div class="eh-chart-wrap">' + chart + '</div>' +
            '<div class="eh-legend"><span><i style="background:' + COLOURS.good + '"></i>' + TARGET + '%+ on target</span>' +
            '<span><i style="background:' + COLOURS.mid + '"></i>50–79% developing</span>' +
            '<span><i style="background:' + COLOURS.bad + '"></i>Below 50% needs work</span></div>'
          : '<p class="muted">Complete a timed exam to begin your score trend.</p>') +
      '</div>' +
      '<div class="eh-two-col">' +
        '<div class="eh-card"><h3>Topics to revise</h3>' + weakRows + '</div>' +
        '<div class="eh-card"><h3>Recent attempts</h3>' + recentRows + '</div>' +
      '</div>' +
      '<div class="eh-actions"><a class="btn" href="question-bank-exam.html">Take another timed exam</a>' +
      '<button class="btn btn-light" id="eh-clear">Clear exam history</button></div>';

    const select = document.getElementById("eh-filter");
    select.value = filter;
    select.addEventListener("change", draw);

    document.getElementById("eh-clear").addEventListener("click", function () {
      if (confirm("Clear all timed exam history stored on this device? This does not delete topic quiz scores.")) {
        try { localStorage.removeItem(KEY); } catch (e) { /* storage blocked: nothing to clear */ }
        draw();
      }
    });
  }

  draw();
})();
