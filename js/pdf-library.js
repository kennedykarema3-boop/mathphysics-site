/* Shows the PDF sections defined in js/pdf-library-data.js.
   All text comes from the data file and is written with textContent,
   so the data can hold plain text only and cannot inject markup. */
(function () {
  const sections = Array.isArray(window.PDF_LIBRARY) ? window.PDF_LIBRARY : [];
  const list = document.getElementById("pdf-library-list");
  const emptyNote = document.getElementById("pdf-library-empty");
  const buttons = document.querySelectorAll("#pdf-subjects .filter");
  let subject = "All";

  // Only https links and files inside the site's own pdfs folder get an "Open PDF" button.
  function isAllowedLink(url) {
    if (typeof url !== "string") return false;
    if (/^https:\/\//i.test(url)) return true;
    return /^pdfs\/[^"'<>]+$/i.test(url) && !url.includes("..");
  }

  function makeText(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    element.textContent = text;
    return element;
  }

  function buildSection(section) {
    const card = document.createElement("article");
    card.className = "past-paper-card pdf-section";

    const head = document.createElement("div");
    head.className = "past-paper-card-head";
    head.appendChild(makeText("span", "tag " + (section.subject === "Physics" ? "physics" : "maths"), section.subject || ""));
    if (section.year) head.appendChild(makeText("strong", "", String(section.year)));
    card.append(head, makeText("h2", "", section.title || "Untitled PDF"));

    if (section.description) card.appendChild(makeText("p", "pdf-note", section.description));

    const actions = document.createElement("div");
    actions.className = "past-paper-actions";
    if (isAllowedLink(section.pdf)) {
      const link = document.createElement("a");
      link.className = "btn";
      link.href = section.pdf;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Open PDF";
      actions.appendChild(link);
    } else {
      actions.appendChild(makeText("p", "pdf-note", "The PDF has not been linked yet."));
    }
    card.appendChild(actions);

    const answers = Array.isArray(section.answers) ? section.answers : [];
    if (answers.length) {
      const details = document.createElement("details");
      details.className = "pdf-answers";
      details.appendChild(makeText("summary", "", "Answers (" + answers.length + ")"));
      answers.forEach(function (item) {
        const row = document.createElement("div");
        row.className = "pdf-answer";
        row.appendChild(makeText("strong", "", item.label || ""));
        row.appendChild(makeText("p", "", item.answer || ""));
        details.appendChild(row);
      });
      card.appendChild(details);
    } else {
      card.appendChild(makeText("p", "pdf-note", "Answers for this PDF have not been added yet."));
    }

    return card;
  }

  function render() {
    const visible = sections.filter(function (section) {
      return subject === "All" || section.subject === subject;
    });
    list.innerHTML = "";
    visible.forEach(function (section) { list.appendChild(buildSection(section)); });
    emptyNote.textContent = sections.length
      ? "No PDF sections for this subject yet."
      : "No PDF sections have been added yet. Check back soon.";
    emptyNote.hidden = visible.length > 0;
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      subject = button.dataset.subject;
      buttons.forEach(function (item) { item.classList.toggle("active", item === button); });
      render();
    });
  });

  render();
})();
