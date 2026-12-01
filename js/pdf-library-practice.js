/* Adds the original 33-paper pack, the preserved 50-paper pack and 200 expanded papers.
   Each entry has separate MathPhysics Hub question-paper and worked-solution print exports. */
(function(){
 "use strict";
 const existing=Array.isArray(window.KCSE_2024_PRACTICE_PAPERS)?window.KCSE_2024_PRACTICE_PAPERS:[];
 const previous=Array.isArray(window.MPH_PREVIOUS_QUESTION_PAPERS)?window.MPH_PREVIOUS_QUESTION_PAPERS:[];
 const expanded=Array.isArray(window.MPH_EXPANDED_QUESTION_PAPERS)?window.MPH_EXPANDED_QUESTION_PAPERS:[];
 const library=Array.isArray(window.PDF_LIBRARY)?window.PDF_LIBRARY:[];
 existing.forEach(function(p){
   library.push({id:"download-"+p.id,title:p.subject+" — "+p.paper,subject:p.subject,year:"2024-format practice",collection:"Existing Practice Papers",description:"Original KCSE-style practice material with question paper and worked solutions; not an official KNEC paper.",paperData:p});
 });
 previous.forEach(function(p){
   library.push({id:"download-"+p.id,title:p.subject+" — "+p.paper,subject:p.subject,year:"New Questions",collection:"New Questions",description:"Original MathPhysics Hub KCSE-style practice paper with a separate worked-solutions and marking-scheme export; not an official KNEC paper.",paperData:p});
 });
 expanded.forEach(function(p){
   library.push({id:"download-"+p.id,title:p.subject+" — "+p.paper,subject:p.subject,year:"Expanded Question Bank",collection:"Expanded Question Bank",description:"Additional original MathPhysics Hub KCSE-style practice paper with a separate worked-solutions and marking-scheme export; not an official KNEC paper.",paperData:p});
 });
 window.PDF_LIBRARY=library;
})();