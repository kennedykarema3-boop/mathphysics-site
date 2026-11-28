/* Transparent question difficulty tagging.
   This is a rule-based first pass, not an examiner-verified KCSE grade.
   Each item receives Foundation, Standard or Challenge plus the reason. */
(function(){
"use strict";
const valid=["Foundation","Standard","Challenge"];
const basic=/^(what|which|state|define|name|identify|the si unit|the symbol|the meaning)|\b(is called|is defined as|equals|unit of)\b/i;
const demanding=/\b(prove|hence|deduce|derive|simultaneous|maximum|minimum|greatest|least|range of values|two stages|successive|compound|evaluate|determine all|show that|compare and explain)\b/i;
const advancedTopics=/\b(integration|differentiation|binomial|partial fractions|induction|normal distribution|complex numbers|electromagnetic induction|transformers|radioactivity|photoelectric|oscilloscope|circular motion|simple harmonic)\b/i;
function classify(q,t){
 if(valid.includes(q.difficulty))return {level:q.difficulty,reason:q.difficultyReason||"Manually assigned"};
 const s=String(q.question||"");
 let score=1,reason="Routine single-step application";
 if(basic.test(s)){score=0;reason="Recall or direct concept recognition";}
 if(/\d/.test(s)&&/(calculate|find|solve|evaluate|what is|equals)/i.test(s)){score=Math.max(score,1);reason="Direct numerical substitution or calculation";}
 if(demanding.test(s)){score=2;reason="Multi-step reasoning, proof or optimisation language";}
 if(advancedTopics.test(t.title+" "+s)&&score>0){score=Math.max(score,1);reason="Senior-level concept or application";}
 if((s.match(/\d/g)||[]).length>=5||/[²³√∫Σ]/.test(s)&&/(and|then|after|if)/i.test(s)){score=2;reason="Several values, stages or mathematical operations";}
 return {level:score===0?"Foundation":score===1?"Standard":"Challenge",reason};
}
let total=0,counts={Foundation:0,Standard:0,Challenge:0};
TOPICS.forEach(t=>(t.quiz||[]).forEach(q=>{const d=classify(q,t);q.difficulty=d.level;q.difficultyReason=d.reason;counts[d.level]++;total++;}));
window.MPH_DIFFICULTY_SUMMARY={total,counts,method:"Rule-based initial classification; review before treating as official exam difficulty."};
})();