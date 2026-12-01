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
    if (section.paperData) {\n      const paperButton = document.createElement("button");\n      paperButton.type = "button"; paperButton.className = "btn"; paperButton.textContent = "Download question paper PDF";\n      paperButton.addEventListener("click", function () { downloadPrintable(section.paperData, "question"); });\n      const solutionButton = document.createElement("button");\n      solutionButton.type = "button"; solutionButton.className = "btn btn-light"; solutionButton.textContent = "Download worked solutions PDF";\n      solutionButton.addEventListener("click", function () { downloadPrintable(section.paperData, "solutions"); });\n      actions.append(paperButton, solutionButton);\n    } else if (isAllowedLink(section.pdf)) {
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
    } else if (!section.paperData) {
      card.appendChild(makeText("p", "pdf-note", "Answers for this PDF have not been added yet."));
    }

    return card;
  }


  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
    });
  }
  function downloadPrintable(paper, mode) {
    const popup = window.open("", "_blank");
    if (!popup) { window.alert("Allow pop-ups for this site to create your PDF."); return; }
    const title = mode === "solutions" ? "Worked Solutions and Marking Scheme" : "Question Paper";
    const allInstructions = (paper.instructions || []).concat(paper.sectionInstructions || []);
    const sections = allInstructions.map(function (line) { return "<p class='instruction'>" + escapeHtml(line) + "</p>"; }).join("");
    function renderDataTable(rows) {
      if (!Array.isArray(rows) || !rows.length) return "";
      return "<div class='table-wrap'><table class='exam-data-table'><tbody>" + rows.map(function (row, index) {
        const cells = Array.isArray(row) ? row : [row];
        const tag = index === 0 ? "th" : "td";
        return "<tr>" + cells.map(function (cell) { return "<" + tag + ">" + escapeHtml(cell) + "</" + tag + ">"; }).join("") + "</tr>";
      }).join("") + "</tbody></table></div>";
    }
    const questions = (paper.questions || []).map(function (q) {
      const scenario = q.prompt ? "<p class='scenario'>" + escapeHtml(q.prompt) + "</p>" : "";
      const parts = (q.parts || []).map(function (part) {
        const scheme = mode === "solutions" ? "<div class='solution'><b>Marking scheme:</b><ul>" + (part.scheme || []).map(function (line) { return "<li>" + escapeHtml(line) + "</li>"; }).join("") + "</ul><p><b>Answer:</b> " + escapeHtml(part.answer || "") + "</p></div>" : "";
        const diagram = part.diagram ? "<div class='diagram'>" + part.diagram + "</div>" : "";
        return "<div class='part'><b>" + escapeHtml(part.label || "") + "</b> " + escapeHtml(part.prompt || "") + " <span class='marks'>[" + escapeHtml(part.marks || 0) + " marks]</span>" + diagram + renderDataTable(part.dataTable) + scheme + "</div>";
      }).join("");
      return "<section class='question'><h3>Question " + escapeHtml(q.number) + " <small>(" + escapeHtml(q.marks) + " marks)</small></h3>" + scenario + parts + "</section>";
    }).join("");
    const html = "<!doctype html><html><head><meta charset='utf-8'><title>" + escapeHtml(paper.paper) + " — MathPhysics Hub</title><style>body{font:11pt Arial,sans-serif;color:#172536;line-height:1.45;margin:22mm 18mm}header{text-align:center;border-bottom:3px solid #1f4e79;padding-bottom:12px;margin-bottom:18px}header h1{color:#1f4e79;margin:0;font-size:22pt}header p{margin:4px}.brand{font-weight:bold;letter-spacing:2px;color:#1f4e79}.meta{font-weight:bold}.instruction{margin:4px 0}.question{break-inside:avoid;margin:18px 0;border-bottom:1px solid #ccd5df;padding-bottom:10px}.question h3{font-size:12pt;margin:0 0 8px}.question h3 small{font-weight:normal}.part{margin:9px 0}.marks{font-weight:bold;white-space:nowrap}.solution{background:#f2f6fa;border-left:3px solid #1f4e79;padding:7px 12px;margin:8px 0}.solution ul{margin:5px 0}.diagram{margin:8px 0;max-width:520px}.diagram svg{max-width:100%;height:auto}.scenario{font-weight:600;margin:8px 0}.table-wrap{overflow:visible;margin:9px 0}.exam-data-table{border-collapse:collapse;width:100%;font-size:9pt}.exam-data-table th,.exam-data-table td{border:1px solid #68798a;padding:6px;text-align:center}.exam-data-table th{background:#edf2f7}.pdf-library-group-title{margin:28px 0 12px;color:#1f4e79}.pdf-library-group{margin-bottom:18px}footer{border-top:1px solid #1f4e79;margin-top:25px;padding-top:8px;text-align:center;color:#526477;font-size:9pt}@media print{body{margin:14mm}button{display:none}}</style></head><body><header><div class='brand'>MATHPHYSICS HUB</div><h1>" + escapeHtml(paper.subject) + "</h1><h2>" + escapeHtml(paper.paper) + "</h2><p class='meta'>" + escapeHtml(title) + " | " + escapeHtml(paper.duration) + " minutes | " + escapeHtml(paper.totalMarks) + " marks</p><p>MathPhysics Hub — Free learning and examination practice resource</p></header>" + (mode === "question" ? sections : "<h2>Worked solutions and examiner-style marking guide</h2><p>Solutions are model answers prepared for this MathPhysics Hub practice paper. Award marks for equivalent valid methods where appropriate.</p>") + questions + "<footer>© MathPhysics Hub | " + escapeHtml(paper.subject) + " | Original KCSE-style practice material — not an official KNEC examination paper.</footer><script>window.addEventListener('load',function(){setTimeout(function(){window.print();},300);});<\/script></body></html>";
    popup.document.open(); popup.document.write(html); popup.document.close();
  }
\n  function render() {
    const visible = sections.filter(function (section) {
      return subject === "All" || section.subject === subject;
    });
    list.innerHTML = "";
    const collections = [];
    visible.forEach(function (section) {
      const name = section.collection || "PDF Resources";
      let group = collections.find(function (item) { return item.name === name; });
      if (!group) { group = { name: name, items: [] }; collections.push(group); }
      group.items.push(section);
    });
    collections.forEach(function (group) {
      const wrapper = document.createElement("section");
      wrapper.className = "pdf-library-collection";
      wrapper.appendChild(makeText("h2", "pdf-library-group-title", group.name + " (" + group.items.length + ")"));
      const cards = document.createElement("div");
      cards.className = "past-paper-grid pdf-library-group";
      group.items.forEach(function (section) { cards.appendChild(buildSection(section)); });
      wrapper.appendChild(cards);
      list.appendChild(wrapper);
    });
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
