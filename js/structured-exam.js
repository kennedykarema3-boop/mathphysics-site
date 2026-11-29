/* Timed structured examination and transparent self-marking workflow. */
(function(){
 const byId=id=>document.getElementById(id);
 const picker=byId("exam-picker"),workspace=byId("exam-workspace"),results=byId("exam-results");
 let paper=null,remaining=0,deadlineAt=0,timer=null,submitted=false,answers={};
 const draftKey=id=>"mathphysics-exam-draft:"+id;
 function persistDraft(){
  if(!paper||submitted)return;
  try{
   const selected=Array.from(byId("exam-questions").querySelectorAll(".optional-question:checked")).map(el=>Number(el.dataset.question));
   sessionStorage.setItem(draftKey(paper.id),JSON.stringify({remaining,deadlineAt:deadlineAt||Date.now()+remaining*1000,answers,selected}));
  }catch(e){/* storage may be unavailable; the exam remains usable */}
 }
 function clearDraft(id){try{sessionStorage.removeItem(draftKey(id));}catch(e){}}
 function recordStructuredExamResult(score){
  try{
   const key="mathphysics-question-exam-history-v1";
   const history=JSON.parse(localStorage.getItem(key)||"[]");
   history.unshift({examType:"structured-paper",subject:paper.subject,paperName:paper.paper,paperNumber:paper.paperNumber||null,date:new Date().toISOString(),score,total:paper.totalMarks,percent:Math.round(score/paper.totalMarks*100),topics:[]});
   localStorage.setItem(key,JSON.stringify(history.slice(0,100)));
  }catch(e){/* the exam result remains visible even if browser storage is blocked */}
 }
 function updateAttemptProgress(){
  if(!paper)return;
  const parts=paper.questions.reduce((n,q)=>n+q.parts.length,0);
  const answered=paper.questions.reduce((n,q)=>n+q.parts.filter((part,i)=>String(answers[q.number+"-"+i]||"").trim()).length,0);
  const answeredQuestions=paper.questions.filter(q=>q.parts.some((part,i)=>String(answers[q.number+"-"+i]||"").trim())).length;
  const selected=paper.choiceCount?byId("exam-questions").querySelectorAll(".optional-question:checked").length:0;
  const status=byId("exam-progress-status");
  if(status)status.textContent=answered+" of "+parts+" answer spaces completed · "+answeredQuestions+" of "+paper.questions.length+" questions attempted"+(paper.choiceCount?" · "+selected+" of "+paper.choiceCount+" optional questions selected":"");
  byId("exam-questions").querySelectorAll(".exam-question-jump").forEach(btn=>{
   const q=paper.questions.find(item=>item.number===Number(btn.dataset.question));
   const complete=q&&q.parts.some((part,i)=>String(answers[q.number+"-"+i]||"").trim());
   btn.classList.toggle("is-answered",!!complete);
   btn.classList.toggle("is-selected",!!(q&&q.optional&&byId("exam-questions").querySelector('.optional-question[data-question="'+q.number+'"]')?.checked));
  });
 }
 function guardActiveExam(event){
  if(paper&&!submitted){event.preventDefault();event.returnValue="";}
 }
 window.addEventListener("beforeunload",guardActiveExam);
 window.addEventListener("pagehide",persistDraft);
 document.addEventListener("visibilitychange",()=>{if(document.hidden)persistDraft();});
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const fmt=s=>{const h=Math.floor(s/3600),m=Math.floor(s%3600/60),v=s%60;return [h,m,v].map(n=>String(n).padStart(2,"0")).join(":");};
 function stopTimer(){if(timer){clearInterval(timer);timer=null;}}
 function start(id){
  stopTimer();paper=(window.EXAM_PAPERS||STRUCTURED_PAPERS).find(p=>p.id===id);if(!paper)return;
  let draft=null;
  try{draft=JSON.parse(sessionStorage.getItem(draftKey(id))||"null");}catch(e){draft=null;}
  remaining=draft&&Number.isFinite(draft.remaining)?Math.max(0,Math.min(paper.duration*60,draft.deadlineAt?Math.ceil((draft.deadlineAt-Date.now())/1000):draft.remaining)):paper.duration*60;
  deadlineAt=draft&&Number.isFinite(draft.deadlineAt)?draft.deadlineAt:Date.now()+remaining*1000;
  submitted=false;answers=draft&&draft.answers&&typeof draft.answers==="object"?draft.answers:{};
  picker.hidden=true;results.hidden=true;workspace.hidden=false;
  byId("exam-name").textContent=(paper.year?paper.year+" ":"")+paper.subject+" "+paper.paper;
  byId("exam-meta").textContent=paper.questions.length+" questions set · "+paper.totalMarks+" marks"+(paper.choiceCount?" · Answer all Section I and any "+paper.choiceCount+" Section II questions":"");
  byId("exam-clock").textContent=fmt(remaining);byId("exam-clock").classList.remove("time-low");
  byId("exam-instructions").innerHTML=(paper.sectionInstructions||paper.instructions).map(x=>"<li>"+esc(x)+"</li>").join("");
  byId("exam-questions").innerHTML=paper.questions.map((q,index)=>(index===0||paper.questions[index-1].section!==q.section?'<h3 class="exam-section-heading">SECTION '+q.section+'</h3>':'')+'<article class="exam-question" data-question-number="'+q.number+'"><div class="exam-qhead"><h2>Question '+q.number+'</h2><b>'+q.marks+' marks</b></div>'+(q.prompt?'<p class="exam-question-context">'+esc(q.prompt)+'</p>':'')+(q.optional?'<label class="exam-choice-toggle"><input type="checkbox" class="optional-question" data-question="'+q.number+'" '+(draft&&Array.isArray(draft.selected)?(draft.selected.includes(q.number)?'checked':''):(paper.questions.slice(0,index).filter(item=>item.optional).length<paper.choiceCount?'checked':''))+'> Include this Section II question</label>':'')+q.parts.map((part,i)=>'<div class="exam-part"><p><b>'+esc(part.label)+' </b>'+esc(part.prompt)+' <span class="mark-value">['+part.marks+' marks]</span></p>'+(part.diagram?'<div class="exam-diagram">'+part.diagram+'</div>':'')+'<textarea class="exam-answer" rows="4" data-key="'+q.number+'-'+i+'" placeholder="Write your working and final answer here..."></textarea></div>').join("")+'</article>').join("");
  byId("exam-questions").querySelectorAll("textarea").forEach(el=>{
   el.value=answers[el.dataset.key]||"";
   el.addEventListener("input",()=>{answers[el.dataset.key]=el.value;persistDraft();updateAttemptProgress();});
  });
  const progress=document.createElement("p");progress.id="exam-progress-status";progress.className="exam-progress-status";
  const nav=document.createElement("nav");nav.className="exam-question-nav";nav.setAttribute("aria-label","Jump to a question");
  paper.questions.forEach(q=>{
   const jump=document.createElement("button");jump.type="button";jump.className="exam-question-jump";jump.textContent=String(q.number);jump.dataset.question=String(q.number);
   jump.setAttribute("aria-label","Go to question "+q.number);
   jump.addEventListener("click",()=>{const target=byId("exam-questions").querySelector('[data-question-number="'+q.number+'"]');if(target){target.scrollIntoView({behavior:"smooth",block:"start"});target.querySelector("textarea")?.focus({preventScroll:true});}});
   nav.appendChild(jump);
  });
  byId("exam-questions").prepend(nav);byId("exam-questions").prepend(progress);
  if(paper.choiceCount){const status=document.createElement("p");status.id="exam-selection-status";status.className="exam-selection-status";status.textContent=paper.choiceCount+" of "+paper.questions.filter(q=>q.optional).length+" Section II questions selected.";byId("exam-questions").prepend(status);byId("exam-questions").querySelectorAll(".optional-question").forEach(el=>el.addEventListener("change",()=>{const count=byId("exam-questions").querySelectorAll(".optional-question:checked").length;status.textContent=count+" of "+paper.questions.filter(q=>q.optional).length+" Section II questions selected"+(count===paper.choiceCount?" — ready":" — select exactly "+paper.choiceCount);persistDraft();updateAttemptProgress();}));}
  updateAttemptProgress();
  byId("submit-exam").disabled=false;byId("submit-exam").textContent="Submit examination";
  persistDraft();
  timer=setInterval(()=>{if(submitted)return;remaining=Math.max(0,Math.ceil((deadlineAt-Date.now())/1000));byId("exam-clock").textContent=fmt(remaining);if(remaining<=300)byId("exam-clock").classList.add("time-low");if(remaining%5===0)persistDraft();if(remaining<=0){stopTimer();submit(true);}},1000);
  workspace.scrollIntoView({behavior:"smooth",block:"start"});
  if(remaining<=0){stopTimer();submit(true);}
 }
 function submit(auto){
  if(submitted||!paper)return;
  const filled=Object.values(answers).filter(v=>v.trim()).length;
  const selected=paper.choiceCount?byId("exam-questions").querySelectorAll(".optional-question:checked").length:paper.choiceCount;
  if(paper.choiceCount&&selected!==paper.choiceCount){if(auto){const choices=byId("exam-questions").querySelectorAll(".optional-question");choices.forEach((el,i)=>{el.checked=i<paper.choiceCount;});}else{alert("Select exactly "+paper.choiceCount+" questions from Section II before submitting.");return;}}
  if(!auto&&!confirm("Submit this paper now? You have entered answers in "+filled+" of "+paper.questions.reduce((n,q)=>n+q.parts.length,0)+" parts. You cannot edit answers after submission."))return;
  submitted=true;stopTimer();clearDraft(paper.id);byId("submit-exam").disabled=true;
  byId("exam-clock").textContent=auto?"TIME EXPIRED":fmt(remaining);deadlineAt=0;
  byId("exam-questions").querySelectorAll("textarea").forEach(el=>{el.disabled=true;});
  renderMarking(auto);
 }
 function renderMarking(auto){
  const activeQuestions=paper.choiceCount?paper.questions.filter(q=>!q.optional||byId("exam-questions").querySelector('.optional-question[data-question="'+q.number+'"]')?.checked):paper.questions;
  results.hidden=false;results.innerHTML='<div class="exam-result-head"><h2>'+(auto?"Time is up — examination submitted":"Examination submitted")+'</h2><p>Compare each response with the model marking points. Enter the marks you honestly earned for each part; the total updates automatically.</p><div class="self-score"><strong id="self-score">0</strong><span> / '+paper.totalMarks+' marks</span><b id="self-percent">0%</b></div></div><div id="marking-content">'+activeQuestions.map(q=>'<article class="marking-question"><h3>Question '+q.number+' <span>'+q.marks+' marks</span></h3>'+(q.prompt?'<p class="exam-question-context">'+esc(q.prompt)+'</p>':'')+q.parts.map((part,i)=>{const key=q.number+"-"+i;return '<div class="marking-part"><p><b>'+esc(part.label)+' </b>'+esc(part.prompt)+'</p><p class="your-answer-label">Your response</p><div class="your-answer">'+(answers[key]?esc(answers[key]).replace(/\n/g,"<br>"):"Not attempted")+'</div>'+(part.diagram?'<div class="exam-diagram">'+part.diagram+'</div>':'')+'<div class="marking-scheme"><b>Marking scheme</b><ol>'+part.scheme.map(s=>"<li>"+esc(s)+"</li>").join("")+'</ol><p class="model-answer"><b>Expected answer:</b> '+esc(part.answer)+'</p></div><label class="self-mark-label">Marks awarded (0–'+part.marks+')</label><input class="self-mark" type="number" min="0" max="'+part.marks+'" step="1" value="0" data-max="'+part.marks+'" aria-label="Marks awarded for question '+q.number+' '+esc(part.label)+'"></div>';}).join("")+'</article>').join("")+'</div><div class="exam-actions"><button class="btn" id="finish-marking">Finish marking</button><button class="btn btn-light" id="print-paper">Download / Print Marking Scheme (PDF)</button></div>';
  results.scrollIntoView({behavior:"smooth",block:"start"});
  results.querySelectorAll(".self-mark").forEach(el=>el.addEventListener("input",()=>{let v=Number(el.value);if(!Number.isFinite(v))v=0;v=Math.max(0,Math.min(Number(el.dataset.max),Math.floor(v)));el.value=String(v);updateScore();}));
  byId("finish-marking").addEventListener("click",()=>{
   const finish=byId("finish-marking");if(finish.disabled)return;
   updateScore();const score=Number(results.querySelector("#self-score").textContent);const pct=results.querySelector("#self-percent").textContent;
   if(typeof saveQuizResult==="function")saveQuizResult("exam-"+paper.id,score,paper.totalMarks);
   recordStructuredExamResult(score);
   const msg=document.createElement("p");msg.className="marking-complete";msg.textContent="Self-assessed result: "+score+" / "+paper.totalMarks+" ("+pct+"). This attempt has been added to your browser-based study progress.";results.querySelector(".exam-result-head").appendChild(msg);
   finish.disabled=true;finish.textContent="Marking saved";
  });
  byId("print-paper").addEventListener("click",()=>{document.body.classList.add("printing-marking-scheme");window.print();});
  updateScore();
 }
 function updateScore(){
  const inputs=results.querySelectorAll(".self-mark");let score=0;inputs.forEach(el=>score+=Number(el.value)||0);
  byId("self-score").textContent=score;byId("self-percent").textContent=Math.round(score/paper.totalMarks*100)+"%";
 }
 byId("exam-picker").querySelectorAll("[data-paper]").forEach(btn=>btn.addEventListener("click",()=>start(btn.dataset.paper)));
 byId("submit-exam").addEventListener("click",()=>submit(false));
 byId("back-papers").addEventListener("click",()=>{stopTimer();persistDraft();paper=null;workspace.hidden=true;results.hidden=true;picker.hidden=false;});
 window.addEventListener("afterprint",()=>document.body.classList.remove("printing-marking-scheme"));
})();