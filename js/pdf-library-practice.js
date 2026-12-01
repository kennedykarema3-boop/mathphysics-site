/* Adds the 33 original 2024-format KCSE-style practice papers to the public PDF library.
   The browser print dialog lets each visitor save a genuine PDF copy locally.
   Both question papers and worked marking schemes carry MathPhysics Hub branding. */
(function(){
 "use strict";
 const papers=Array.isArray(window.KCSE_2024_PRACTICE_PAPERS)?window.KCSE_2024_PRACTICE_PAPERS:[];
 const library=Array.isArray(window.PDF_LIBRARY)?window.PDF_LIBRARY:[];
 papers.forEach(function(p){
   library.push({id:"download-"+p.id,title:p.subject+" — "+p.paper,subject:p.subject,year:"2024-format practice",description:"Free downloadable question paper and worked solutions. Original KCSE-style practice material; not an official KNEC paper.",paperData:p});
 });
 window.PDF_LIBRARY=library;
})();