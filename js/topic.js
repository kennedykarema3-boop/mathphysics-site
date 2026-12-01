/* Topic page renderer — supports complete Senior School learning units. */
const params = new URLSearchParams(window.location.search);
const topic = getTopicById(params.get("id"));
function escapeTopicText(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});
}
if (!topic) {
  document.getElementById("topic-header").innerHTML = "<h1>Topic not found</h1><p>Go back to <a href='index.html'>all topics</a> and choose one.</p>";
  document.getElementById("notes-section").hidden = true;
  document.getElementById("examples-section").hidden = true;
} else {
  document.title = topic.title + " — MathPhysics Hub";
  recordActivity(topic.id);
  const best = getBestScore(topic.id);
  document.getElementById("breadcrumb").innerHTML = `<a href="index.html">Topics</a> › ${escapeTopicText(topic.subject)} › <span>${escapeTopicText(topic.title)}</span>`;
  document.getElementById("topic-header").innerHTML = `
    <span class="tag ${subjectClass(topic.subject)}">${escapeTopicText(topic.subject)}</span>
    <h1>${escapeTopicText(topic.title)}</h1>
    <p class="lead">${escapeTopicText(topic.summary)}</p>
    ${best ? `<p class="score-badge">Your best quiz score: ${best.score}/${best.total}</p>` : ""}
    ${topic.learningUnit ? '<p class="senior-unit-label">Senior School learning unit · Grades 10–12</p>' : ""}`;
  if (topic.formulas && topic.formulas.length) {
    document.getElementById("key-formulas").innerHTML = `<h2>Key formulas</h2><ul>${topic.formulas.map(function(f){return `<li>${f}</li>`;}).join("")}</ul>`;
  }
  document.getElementById("notes").innerHTML = topic.notes.map(function(note){
    return `<div class="note"><h3>${escapeTopicText(note.heading)}</h3><div>${note.body}</div></div>`;
  }).join("");
  if (topic.diagrams && topic.diagrams.length) {
    document.getElementById("notes").insertAdjacentHTML("beforeend", `<div class="topic-diagrams"><h3>Diagrams and sketches</h3>${topic.diagrams.map(function(d){return `<figure class="unit-diagram">${d.svg}<figcaption class="topic-diagram-caption"><b>${escapeTopicText(d.title)}.</b> ${escapeTopicText(d.caption)}</figcaption></figure>`;}).join("")}</div>`);
  }
  document.getElementById("examples").innerHTML = topic.examples.map(function(ex,i){
    return `<div class="example"><p class="example-q"><b>Example ${i+1}:</b> ${escapeTopicText(ex.question)}</p><p class="hint">Try it yourself first, then check the working.</p><button class="btn btn-light toggle-steps" type="button">Show solution</button><div class="solution" hidden><ol>${ex.steps.map(function(s){return `<li>${escapeTopicText(s)}</li>`;}).join("")}</ol><p class="answer">Answer: ${escapeTopicText(ex.answer)}</p></div></div>`;
  }).join("");
  document.querySelectorAll(".toggle-steps").forEach(function(button){
    button.addEventListener("click",function(){const solution=button.nextElementSibling;solution.hidden=!solution.hidden;button.textContent=solution.hidden?"Show solution":"Hide solution";});
  });
  const unit=topic.learningUnit;
  if(unit){
    const section=document.createElement("section");
    section.className="senior-learning-unit";
    section.innerHTML=`
      <section class="unit-panel"><h2>Learning objectives</h2><ul>${unit.objectives.map(function(x){return `<li>${escapeTopicText(x)}</li>`;}).join("")}</ul></section>
      <section class="unit-panel"><h2>Prerequisite knowledge</h2><ul>${unit.prerequisites.map(function(x){return `<li>${escapeTopicText(x)}</li>`;}).join("")}</ul></section>
      <section class="unit-panel"><h2>Extended teaching notes</h2>${unit.expandedNotes.map(function(n){return `<article class="unit-note"><h3>${escapeTopicText(n.heading)}</h3><p>${escapeTopicText(n.body)}</p></article>`;}).join("")}</section>
      ${unit.detailedSubtopics&&unit.detailedSubtopics.length?'<section class="unit-panel detailed-subtopics"><h2>Detailed subtopic notes</h2>'+unit.detailedSubtopics.map(function(n,i){return '<article class="unit-note detailed-subtopic"><h3>'+escapeTopicText(n.heading)+'</h3>'+escapeTopicText(n.body).split(/\n\n/).map(function(p){return '<p>'+p+'</p>';}).join('')+'</article>';}).join('')+'</section>':''}
      ${unit.diagram?`<section class="unit-panel"><h2>Concept diagram</h2><div class="unit-diagram">${unit.diagram}</div><p class="hint">Schematic illustration — use the labels and directions as a guide, not as a scale drawing.</p></section>`:""}
      <section class="unit-panel"><h2>Written practice and marking guidance</h2><p class="hint">These questions assess definitions, reasoning and method. They are supplementary to the topic quiz.</p><div class="unit-question-list">${unit.practiceQuestions.map(function(q,i){return `<details class="unit-question"><summary>Question ${i+1} · ${escapeTopicText(q.type)} · ${q.marks} marks</summary><p>${escapeTopicText(q.question)}</p><details class="unit-marking"><summary>View answer and marking guidance</summary><p>${escapeTopicText(q.answer)}</p><ul>${q.marking.map(function(m){return `<li>${m.mark} mark — ${escapeTopicText(m.point)}</li>`;}).join("")}</ul></details></details>`;}).join("")}</div></section>
      <section class="unit-panel"><h2>Structured examination practice</h2><p class="hint">Original practice questions in an examination-style format. These are not reproduced official examination papers.</p>${unit.structuredAssessment.map(function(q,i){return `<article class="structured-question"><h3>${escapeTopicText(q.title)} <span class="unit-mark-total">${q.marks} marks</span></h3><p><b>Question:</b> ${escapeTopicText(q.question)}</p><ol>${q.parts.map(function(p){return `<li><b>${escapeTopicText(p.label)}</b> ${escapeTopicText(p.prompt)} <span class="unit-mark-total">[${p.marks}]</span></li>`;}).join("")}</ol><details class="unit-marking"><summary>Open step-by-step marking scheme</summary><ol>${q.marking.map(function(m){return `<li><b>[${m.mark} mark]</b> ${escapeTopicText(m.point)}</li>`;}).join("")}</ol></details></article>`;}).join("")}</section>
      <section class="unit-panel"><h2>Study and examination advice</h2><p>${escapeTopicText(unit.studyAdvice)}</p><p>In a calculation, show the formula, substitution, intermediate working and final answer. In a proof or explanation, make each logical step explicit.</p></section>`;
    document.getElementById("examples-section").after(section);
  }
  document.getElementById("cta").innerHTML=`<p>Ready to test yourself?</p><a class="btn" href="quiz.html?id=${encodeURIComponent(topic.id)}">Take the ${escapeTopicText(topic.title)} quiz →</a>`;
  const index=TOPICS.indexOf(topic),prev=TOPICS[index-1],next=TOPICS[index+1];
  document.getElementById("pager").innerHTML=`${prev?`<a class="pager-link" href="topic.html?id=${encodeURIComponent(prev.id)}"><span>← Previous</span>${escapeTopicText(prev.title)}</a>`:"<span></span>"}${next?`<a class="pager-link next" href="topic.html?id=${encodeURIComponent(next.id)}"><span>Next →</span>${escapeTopicText(next.title)}</a>`:"<span></span>"}`;
}
