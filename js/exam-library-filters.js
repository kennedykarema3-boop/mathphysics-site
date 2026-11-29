/* Search and filter the complete structured-paper library. */
(function(){
 "use strict";
 const picker=document.getElementById("exam-picker");
 const search=document.getElementById("exam-library-search");
 const subject=document.getElementById("exam-library-subject");
 const paper=document.getElementById("exam-library-paper");
 const clear=document.getElementById("clear-exam-filters");
 const count=document.getElementById("exam-filter-count");
 const empty=document.getElementById("exam-filter-empty");
 if(!picker||!search||!subject||!paper||!count||!empty)return;

 const buttons=Array.from(picker.querySelectorAll("button[data-paper]"));
 buttons.forEach(function(button){
  const subjectGroup=button.closest(".exam-subject-group");
  const paperGroup=button.closest(".exam-paper-group");
  const subjectHeading=subjectGroup&&subjectGroup.querySelector("h3");
  const paperHeading=paperGroup&&paperGroup.querySelector("h4");
  const subjectText=subjectHeading?subjectHeading.textContent:"";
  const paperText=paperHeading?paperHeading.textContent:"";
  button.dataset.subject=/^Mathematics/i.test(subjectText)?"Mathematics":/^Physics/i.test(subjectText)?"Physics":"";
  const match=paperText.match(/Paper\s+(\d+)/i);
  button.dataset.paperNumber=match?match[1]:"";
 });

 function applyFilters(){
  const term=search.value.trim().toLowerCase();
  let visible=0;
  buttons.forEach(function(button){
   const matchesSubject=subject.value==="all"||button.dataset.subject===subject.value;
   const matchesPaper=paper.value==="all"||button.dataset.paperNumber===paper.value;
   const searchable=(button.textContent+" "+button.dataset.subject+" paper "+button.dataset.paperNumber).toLowerCase();
   const matchesSearch=!term||searchable.includes(term);
   button.hidden=!(matchesSubject&&matchesPaper&&matchesSearch);
   if(!button.hidden)visible++;
  });
  picker.querySelectorAll(".exam-paper-group").forEach(function(group){
   group.hidden=!Array.from(group.querySelectorAll("button[data-paper]")).some(function(button){return !button.hidden;});
  });
  picker.querySelectorAll(".exam-subject-group").forEach(function(group){
   group.hidden=!Array.from(group.querySelectorAll(".exam-paper-group")).some(function(paperGroup){return !paperGroup.hidden;});
  });
  count.textContent="Showing "+visible+" of "+buttons.length+" examination papers.";
  empty.hidden=visible!==0;
 }
 search.addEventListener("input",applyFilters);
 subject.addEventListener("change",applyFilters);
 paper.addEventListener("change",applyFilters);
 if(clear)clear.addEventListener("click",function(){
  search.value="";subject.value="all";paper.value="all";applyFilters();search.focus();
 });
 applyFilters();
})();