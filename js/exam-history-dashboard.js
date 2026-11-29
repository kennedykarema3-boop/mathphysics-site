/* Timed exam history dashboard. Data stays in this browser/device. */
(function(){
"use strict";
const KEY="mathphysics-question-exam-history-v1",root=document.getElementById("exam-performance");
if(!root)return;
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function read(){try{const x=JSON.parse(localStorage.getItem(KEY)||"[]");return Array.isArray(x)?x:[]}catch(e){return[]}}
function draw(){
 const all=read(),filter=document.getElementById("eh-filter")?.value||"All";
 const list=all.filter(x=>filter==="All"||x.subject===filter);
 const avg=list.length?Math.round(list.reduce((s,x)=>s+(Number(x.percent)||0),0)/list.length):0;
 const best=list.length?Math.max(...list.map(x=>Number(x.percent)||0)):0;
 const last=list[0],first=list[list.length-1],delta=last&&first?Math.round((last.percent||0)-(first.percent||0)):0;
 const ordered=list.slice(0,12).reverse();
 const W=760,H=230,L=42,R=18,T=18,B=38,plotW=W-L-R,plotH=H-T-B;
 const pts=ordered.map((x,i)=>({x:L+(ordered.length<2?plotW/2:i*plotW/(ordered.length-1)),y:T+plotH-(Math.max(0,Math.min(100,Number(x.percent)||0))/100)*plotH}));
 const poly=pts.map(p=>p.x+","+p.y).join(" ");
 const circles=pts.map((p,i)=>'<circle cx="'+p.x+'" cy="'+p.y+'" r="5" fill="#e89b32"><title>Attempt '+(i+1)+': '+(ordered[i].percent||0)+'%</title></circle>').join("");
 const grid=[0,25,50,75,100].map(v=>{const y=T+plotH-v/100*plotH;return '<line x1="'+L+'" y1="'+y+'" x2="'+(W-R)+'" y2="'+y+'" stroke="currentColor" opacity=".12"/><text x="'+(L-10)+'" y="'+(y+4)+'" text-anchor="end" font-size="11" fill="currentColor">'+v+'</text>'}).join("");
 const weak={};list.forEach(attempt=>(attempt.topics||[]).forEach(t=>{const x=weak[t.id]||(weak[t.id]={...t,correct:0,total:0,attempts:0});x.correct+=t.correct;x.total+=t.total;x.attempts++;}));
 const weaknesses=Object.values(weak).filter(x=>x.total).sort((a,b)=>a.correct/a.total-b.correct/b.total).slice(0,6);
 root.innerHTML='<div class="performance-head"><div><span class="exam-kicker">YOUR LEARNING ANALYTICS</span><h2>Timed exam performance</h2><p class="muted">Exam attempts saved on this device. Scores from different browsers or devices are not synchronised.</p></div><label class="eh-filter-label">Subject <select id="eh-filter"><option value="All">All subjects</option><option value="Mathematics">Mathematics</option><option value="Physics">Physics</option></select></label></div>'+
 '<div class="eh-stats"><div class="stat"><b>'+list.length+'</b><span>exams completed</span></div><div class="stat"><b>'+avg+'%</b><span>average score</span></div><div class="stat"><b>'+best+'%</b><span>best score</span></div><div class="stat"><b>'+(delta>0?"+":"")+delta+'%</b><span>change across recorded attempts</span></div></div>'+
 '<div class="eh-card"><div class="eh-card-head"><h3>Score trend</h3><span class="muted">Last 12 attempts · percentage</span></div>'+(pts.length?'<div class="eh-chart-wrap"><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Line chart of exam percentages over the last twelve attempts">'+grid+(pts.length>1?'<polyline points="'+poly+'" fill="none" stroke="#3d8cc9" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>':"")+circles+'</svg></div>':'<p class="muted">Complete a timed exam to begin your score trend.</p>')+'</div>'+
 '<div class="eh-two-col"><div class="eh-card"><h3>Topics to revise</h3>'+(weaknesses.length?weaknesses.map(x=>'<div class="eh-weak"><div><b>'+esc(x.title)+'</b><span>'+esc(x.subject)+' · '+x.attempts+' exam appearances</span></div><strong>'+Math.round(x.correct/x.total*100)+'%</strong><a href="topic.html?id='+encodeURIComponent(x.id)+'">Study</a></div>').join(""):'<p class="muted">Topic recommendations appear after an exam that records topic-level results.</p>')+'</div>'+
 '<div class="eh-card"><h3>Recent attempts</h3>'+(list.length?list.slice(0,8).map(x=>'<div class="eh-attempt"><div><b>'+esc(x.subject||"Mixed")+' · '+esc(x.paperName||x.difficulty||"All levels")+'</b><span>'+new Date(x.date).toLocaleString()+' · '+x.score+'/'+x.total+(x.examType==="structured-paper"?" marks":" questions")+'</span></div><strong>'+Number(x.percent||0)+'%</strong></div>').join(""):'<p class="muted">No timed exams recorded yet. Start with a 20-question test.</p><a class="btn btn-small" href="question-bank-exam.html">Start an exam</a>')+'</div></div>'+
 '<div class="eh-actions"><a class="btn" href="question-bank-exam.html">Take another timed exam</a><button class="btn btn-light" id="eh-clear">Clear exam history</button></div>';
 const select=document.getElementById("eh-filter");select.value=filter;select.addEventListener("change",draw);
 document.getElementById("eh-clear").addEventListener("click",()=>{if(confirm("Clear all timed exam history stored on this device? This does not delete topic quiz scores.")){localStorage.removeItem(KEY);draw();}});
}
draw();
})();