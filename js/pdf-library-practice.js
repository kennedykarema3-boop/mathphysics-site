/* Adds existing and new original KCSE-style papers to the public PDF Library.
   Each paper has separate MathPhysics Hub-branded question and worked-solution print exports. */
(function(){
 "use strict";
 const oldPapers=Array.isArray(window.KCSE_2024_PRACTICE_PAPERS)?window.KCSE_2024_PRACTICE_PAPERS:[];
 const newPapers=Array.isArray(window.MPH_NEW_QUESTION_PAPERS)?window.MPH_NEW_QUESTION_PAPERS:[];
 const library=Array.isArray(window.PDF_LIBRARY)?window.PDF_LIBRARY:[];
 oldPapers.forEach(function(p){
   library.push({id:"download-"+p.id,title:p.subject+" — "+p.paper,subject:p.subject,year:"2024-format practice",collection:"Existing Practice Papers",description:"Free downloadable question paper and worked solutions. Original KCSE-style practice material; not an official KNEC paper.",paperData:p});
 });
 newPapers.forEach(function(p){
   library.push({id:"download-"+p.id,title:p.subject+" — "+p.paper,subject:p.subject,year:"New Questions",collection:"New Questions",description:"New full-length KCSE-style practice paper with a separate worked-solutions and marking-scheme PDF. Original MathPhysics Hub material; not an official KNEC paper.",paperData:p});
 });
 window.PDF_LIBRARY=library;
})();