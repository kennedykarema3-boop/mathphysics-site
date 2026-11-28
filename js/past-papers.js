/* Year-by-year list of the timed past-paper quizzes stored in js/past-paper-quizzes.js.
   Each year shows its papers as buttons that open past-quiz.html. */
(function () {
  const buttons = document.querySelectorAll("#past-paper-subjects .filter");
  const yearSelect = document.getElementById("past-year");
  const grid = document.getElementById("past-paper-grid");
  const params = new URLSearchParams(window.location.search);
  const requestedSubject = params.get("subject");
  let subject = requestedSubject === "Physics" ? "Physics" : "Mathematics";

  const years = [];
  for (let year = 2026; year >= 2009; year--) years.push(year);

  years.forEach(function (year) {
    const option = document.createElement("option");
    option.value = String(year);
    option.textContent = String(year);
    yearSelect.appendChild(option);
  });

  function render() {
    const selected = yearSelect.value;
    grid.innerHTML = "";

    years
      .filter(function (year) { return selected === "all" || String(year) === selected; })
      .forEach(function (year) {
        const papers = PAST_PAPER_QUIZZES.filter(function (p) {
          return p.year === year && p.subject === subject;
        });

        const card = document.createElement("article");
        card.className = "past-paper-card" + (year === 2026 ? " current-year-paper" : "");

        const head = document.createElement("div");
        head.className = "past-paper-card-head";
        const tag = document.createElement("span");
        tag.className = "tag " + (subject === "Physics" ? "physics" : "math");
        tag.textContent = subject;
        const yearLabel = document.createElement("strong");
        yearLabel.textContent = String(year);
        head.append(tag, yearLabel);

        const title = document.createElement("h2");
        title.textContent = "KCSE " + year + " " + subject;

        card.append(head, title);
        if (year === 2026) {
          const status = document.createElement("p");
          status.className = "muted small";
          status.textContent = "2026 practice papers · original KCSE-style questions, not official KNEC papers.";
          card.appendChild(status);
        }

        if (!papers.length) {
          const note = document.createElement("p");
          note.textContent = "No in-app paper is available for this selection. Try the Exam Room for source-paper access.";
          card.appendChild(note);
        } else {
          const actions = document.createElement("div");
          actions.className = "past-paper-actions";
          papers.forEach(function (p, index) {
            const link = document.createElement("a");
            link.className = index === 0 ? "btn" : "btn btn-light";
            link.href = "past-quiz.html?id=" + encodeURIComponent(p.id);
            link.textContent = "Timed " + p.paper;
            actions.appendChild(link);
          });
          card.appendChild(actions);
        }

        grid.appendChild(card);
      });
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      subject = button.dataset.subject;
      buttons.forEach(function (item) { item.classList.toggle("active", item === button); });
      yearSelect.value = "all";
      render();
    });
  });
  yearSelect.addEventListener("change", render);
  buttons.forEach(function (button) {
    button.classList.toggle("active", button.dataset.subject === subject);
  });
  const requestedYear = params.get("year");
  if (requestedYear && years.includes(Number(requestedYear))) yearSelect.value = requestedYear;
  render();
})();
