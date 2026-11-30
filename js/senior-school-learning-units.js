/* Senior School complete learning-unit layer.
   Adds objectives, expanded teaching guidance, written practice, structured
   assessment and marking guidance to the 30 Senior School topic records. */
(function () {
  "use strict";
  if (typeof TOPICS === "undefined") return;
  var IDS = TOPICS.filter(function(t){return /^senior-/.test(t.id);});
  var guidance = {
    Mathematics: [
      ["Learning approach","Start by defining every symbol and writing the conditions under which a rule applies. Keep algebraic working visible: exam marks are often awarded for a correct method even when an arithmetic slip occurs."],
      ["Developing a solution","Translate the wording into mathematical notation, choose a relevant identity or theorem, substitute carefully, simplify line by line and check the result in the original condition."],
      ["Reasoning and communication","State restrictions on variables, domains and intervals. Give exact values where possible, include units in applied problems, and explain why a method is valid rather than presenting an unsupported answer."],
      ["Common examination errors","Avoid premature rounding, sign errors, omitted constants, missing solutions and unexplained jumps. Check whether the question requests an exact value, decimal approximation, proof or interpretation."]
    ],
    Physics: [
      ["Physical model and assumptions","Identify the system, the quantities known and the quantity required. State assumptions such as negligible air resistance, uniform field, ideal components or steady flow before applying a model."],
      ["Choosing and applying equations","Write the governing law first, define symbols, convert all quantities to SI units, substitute with units and calculate. Rearrange algebraically before inserting numbers when this reduces errors."],
      ["Experimental and graphical reasoning","Identify independent and dependent variables, control relevant conditions, choose suitable instrument ranges and record units. A graph should have labelled axes, sensible scales, a best-fit line or curve and a gradient interpreted with units."],
      ["Common examination errors","Do not confuse scalar and vector quantities, mass and weight, energy and power, charge and current, or frequency and period. Include direction where required and check that the final unit matches the physical quantity."]
    ]
  };
  var diagram = {
    "senior-projectile-motion": '<svg viewBox="0 0 520 230" role="img" aria-label="Projectile trajectory with horizontal and vertical velocity components"><path d="M35 190 H490 M35 190 V18" stroke="currentColor" fill="none" stroke-width="2"/><path d="M55 175 Q245 -45 430 175" stroke="#2785d6" fill="none" stroke-width="3"/><path d="M55 175 L125 130 M55 175 H130 M55 175 V110" stroke="#d97706" stroke-width="2" fill="none"/><path d="M122 130 l-9 1 5 8 M130 175 l-9 -5 v10" stroke="#d97706" fill="none"/><text x="136" y="126" fill="currentColor" font-size="13">u</text><text x="135" y="180" fill="currentColor" font-size="13">u cos θ</text><text x="35" y="14" fill="currentColor" font-size="12">y</text><text x="490" y="210" fill="currentColor" font-size="12">x</text><text x="230" y="30" fill="currentColor" font-size="13">Trajectory</text></svg>',
    "senior-dc-circuits": '<svg viewBox="0 0 520 190" role="img" aria-label="Simple series circuit with cell, switch and resistor"><path d="M105 40 H385 V150 H105 Z" stroke="currentColor" fill="none" stroke-width="2.5"/><path d="M220 40 v-10 m20 20 v-30" stroke="#2785d6" stroke-width="3"/><path d="M105 88 l-20 0 m0 -14 v28" stroke="currentColor" stroke-width="2"/><rect x="250" y="28" width="72" height="24" rx="3" fill="none" stroke="#d97706" stroke-width="2"/><text x="286" y="20" text-anchor="middle" fill="currentColor" font-size="12">R</text><text x="135" y="30" fill="currentColor" font-size="12">Switch</text><text x="210" y="95" fill="currentColor" font-size="12">Cell</text><text x="390" y="100" fill="currentColor" font-size="12">I</text><path d="M375 95 l10 5 -10 5" fill="none" stroke="#16a078" stroke-width="2"/></svg>',
    "senior-wave-optics-interference": '<svg viewBox="0 0 520 190" role="img" aria-label="Double slit interference arrangement"><path d="M45 30 V160 M110 30 V78 M110 112 V160" stroke="currentColor" stroke-width="5"/><path d="M110 78 Q260 35 420 25 M110 112 Q260 130 420 160" fill="none" stroke="#2785d6" stroke-width="2"/><path d="M110 78 Q260 95 420 95 M110 112 Q260 95 420 95" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="5 4"/><path d="M430 20 V170" stroke="currentColor" stroke-width="3"/><text x="60" y="20" fill="currentColor" font-size="12">Barrier</text><text x="118" y="72" fill="currentColor" font-size="12">Slits</text><text x="440" y="100" fill="currentColor" font-size="12">Screen</text></svg>',
    "senior-electric-fields-capacitance": '<svg viewBox="0 0 520 170" role="img" aria-label="Parallel plate capacitor and electric field lines"><path d="M155 25 V145 M365 25 V145" stroke="#2785d6" stroke-width="7"/><g stroke="#16a078" stroke-width="2" fill="none"><path d="M170 45 H350 M170 85 H350 M170 125 H350"/><path d="M340 40 l10 5 -10 5 M340 80 l10 5 -10 5 M340 120 l10 5 -10 5"/></g><text x="130" y="18" fill="currentColor" font-size="13">+ plate</text><text x="350" y="18" fill="currentColor" font-size="13">− plate</text><text x="250" y="160" fill="currentColor" font-size="12">Uniform field (ideal interior)</text></svg>',
    "senior-electromagnetic-induction": '<svg viewBox="0 0 520 190" role="img" aria-label="Magnet moving towards a coil connected to a galvanometer"><rect x="80" y="68" width="110" height="48" rx="5" fill="#e8eef5" stroke="#2785d6" stroke-width="2"/><text x="108" y="98" fill="#1f4e79" font-size="16">N</text><text x="160" y="98" fill="#1f4e79" font-size="16">S</text><path d="M210 92 H250" stroke="#d97706" stroke-width="2"/><path d="M243 84 l10 8 -10 8" fill="none" stroke="#d97706" stroke-width="2"/><g stroke="#16a078" fill="none" stroke-width="3"><path d="M270 55 q-22 37 0 74 q22 37 44 0 q22 -37 0 -74 q-22 -37 -44 0"/></g><path d="M314 92 H400" stroke="currentColor" stroke-width="2"/><circle cx="430" cy="92" r="22" fill="none" stroke="currentColor" stroke-width="2"/><text x="430" y="97" text-anchor="middle" fill="currentColor" font-size="14">G</text></svg>',
    "senior-trigonometric-identities": '<svg viewBox="0 0 520 210" role="img" aria-label="Unit circle showing angle theta and sine and cosine components"><circle cx="220" cy="105" r="78" fill="none" stroke="currentColor" stroke-width="2"/><path d="M115 105 H325 M220 15 V195" stroke="currentColor" stroke-width="1.5"/><path d="M220 105 L281 56 L281 105 Z" fill="#2785d6" fill-opacity=".13" stroke="#2785d6" stroke-width="2"/><path d="M220 105 L281 56" stroke="#d97706" stroke-width="3"/><text x="290" y="55" fill="currentColor" font-size="13"> (cos θ, sin θ)</text><text x="245" y="120" fill="currentColor" font-size="13">θ</text><text x="330" y="109" fill="currentColor" font-size="12">x</text><text x="226" y="15" fill="currentColor" font-size="12">y</text></svg>',
    "senior-vectors-3d": '<svg viewBox="0 0 520 210" role="img" aria-label="Two vectors from a common origin with angle theta between them"><path d="M75 170 H460 M75 170 V20" stroke="currentColor" fill="none" stroke-width="2"/><path d="M75 170 L360 65 M75 170 L300 25" stroke="#2785d6" stroke-width="3" fill="none"/><path d="M360 65 l-12 0 5 10 M300 25 l-2 12 10 -6" stroke="#2785d6" fill="none"/><path d="M145 170 A70 70 0 0 0 140 146" fill="none" stroke="#d97706" stroke-width="2"/><text x="370" y="63" fill="currentColor" font-size="14">a</text><text x="310" y="24" fill="currentColor" font-size="14">b</text><text x="151" y="151" fill="currentColor" font-size="13">θ</text><text x="65" y="185" fill="currentColor" font-size="12">O</text></svg>',
    "senior-simple-harmonic-motion": '<svg viewBox="0 0 520 200" role="img" aria-label="Displacement against time sinusoidal graph for simple harmonic motion"><path d="M35 100 H495 M55 20 V180" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M55 100 C90 0 150 0 190 100 S290 200 330 100 S430 0 470 100" fill="none" stroke="#2785d6" stroke-width="3"/><path d="M55 30 H470" stroke="currentColor" stroke-dasharray="4 5" opacity=".35"/><path d="M55 170 H470" stroke="currentColor" stroke-dasharray="4 5" opacity=".35"/><text x="10" y="22" fill="currentColor" font-size="12">x</text><text x="490" y="115" fill="currentColor" font-size="12">t</text><text x="478" y="33" fill="currentColor" font-size="12">+A</text><text x="478" y="174" fill="currentColor" font-size="12">−A</text></svg>',
    "senior-fluid-mechanics": '<svg viewBox="0 0 520 210" role="img" aria-label="Liquid column showing pressure increasing with depth"><path d="M130 25 V180 H370 V25" fill="#2785d6" fill-opacity=".08" stroke="currentColor" stroke-width="2"/><path d="M132 70 H368" stroke="#2785d6" stroke-width="2"/><path d="M250 80 V160 M240 150 L250 162 L260 150" stroke="#d97706" stroke-width="3" fill="none"/><path d="M390 70 H425 M390 120 H445 M390 165 H465" stroke="#16a078" stroke-width="3"/><text x="435" y="65" fill="currentColor" font-size="12">p₁</text><text x="455" y="115" fill="currentColor" font-size="12">p₂</text><text x="475" y="160" fill="currentColor" font-size="12">p₃</text><text x="200" y="198" fill="currentColor" font-size="12">Pressure increases with depth</text></svg>',
    "senior-matrices-linear-systems": '<svg viewBox="0 0 520 180" role="img" aria-label="Two by two matrix multiplied by a vector equals another vector"><text x="25" y="95" fill="currentColor" font-size="25">[ a  b ]</text><text x="25" y="125" fill="currentColor" font-size="25">[ c  d ]</text><text x="175" y="110" fill="currentColor" font-size="26">×</text><text x="220" y="95" fill="currentColor" font-size="25">[ x ]</text><text x="220" y="125" fill="currentColor" font-size="25">[ y ]</text><text x="315" y="110" fill="currentColor" font-size="26">=</text><text x="370" y="95" fill="currentColor" font-size="25">[ p ]</text><text x="370" y="125" fill="currentColor" font-size="25">[ q ]</text></svg>'
  };
  IDS.forEach(function(t){
    if(t.learningUnit) return;
    var subjectGuidance=guidance[t.subject] || guidance.Mathematics;
    var sourceNotes=(t.notes||[]).map(function(n){return n.heading+": "+n.body;});
    var objectives=[
      "Define and use the central terms and symbols in "+t.title+".",
      "Select and apply the relevant laws, identities or formulae, stating any conditions.",
      "Solve unfamiliar questions using clear, logically ordered working.",
      "Interpret the result, check its reasonableness and communicate the answer accurately."
    ];
    var extraNotes=subjectGuidance.map(function(n,i){return {heading:n[0],body:n[1]+" In this unit, connect this guidance to "+t.title.toLowerCase()+": "+(sourceNotes[i%Math.max(sourceNotes.length,1)]||t.summary)};});
    var sourceExample=(t.examples&&t.examples[0])||{question:"Explain one important application of "+t.title+".",steps:["Identify the relevant principle.","Apply it to the stated situation.","Check that the conclusion follows from the principle."],answer:"A reasoned conclusion supported by the relevant principle."};
    var practice=[];
    (t.quiz||[]).forEach(function(q,i){
      practice.push({type:"Knowledge check",question:q.question,answer:q.options&&q.options[q.answer],marking:[{mark:1,point:"Correct answer: "+(q.options&&q.options[q.answer])},{mark:1,point:q.explanation||"A valid explanation of the principle."}],marks:2});
    });
    var prompts=[
      ["State the meaning of the principal terms used in "+t.title+".","Award one mark for each correctly defined term, with correct units or symbols where applicable."],
      ["Write down the governing formula or law for a typical problem in "+t.title+".","Award a mark for the correct relationship and a mark for defining symbols or stating conditions."],
      ["Explain why the main principle in "+t.title+" applies to the situation described in a question.","Award marks for identifying the principle, linking it to the stated conditions and giving a logically valid conclusion."],
      ["Describe a reliable step-by-step method for solving a structured problem in "+t.title+".","Award marks for a suitable model, correct substitution or logical steps, and a checked conclusion."],
      ["Identify two common errors a learner should avoid when answering questions on "+t.title+".","Award one mark for each relevant error and one mark for a suitable correction."],
      ["Give one practical, scientific or real-world application of "+t.title+" and explain the principle involved.","Award marks for a valid application and a correct explanation linking it to the topic."],
      ["State the assumptions that must hold before applying a standard model in "+t.title+".","Award marks for each relevant assumption and a brief statement of why it is needed."],
      ["Explain how changing one important variable affects the result in a problem on "+t.title+".","Award marks for identifying the variable, describing the direction or nature of the change and supporting it with a relationship."],
      ["Compare two methods or representations used in "+t.title+".","Award marks for a correct feature of each method and a valid comparison."],
      ["Describe how a graph, table or diagram can be used to communicate a result in "+t.title+".","Award marks for correct axes or labels, suitable scale or representation and correct interpretation."],
      ["Explain how you would check whether a calculated answer in "+t.title+" is reasonable.","Award marks for a suitable estimate, unit or dimensional check and comparison with the expected physical or mathematical behaviour."],
      ["Write a short conclusion for an investigation or problem involving "+t.title+".","Award marks for a conclusion that answers the question and is supported by the supplied evidence or working."],
      ["Identify the information that must be extracted from a question before solving a problem in "+t.title+".","Award marks for identifying relevant known values, the unknown quantity and any stated conditions."],
      ["Explain the significance of the units or notation used in "+t.title+".","Award marks for correct interpretation of the symbols and consistent units or notation."],
      ["Describe one way to improve the accuracy or reliability of work involving "+t.title+".","Award marks for a valid improvement and an explanation of how it reduces error."],
      ["Explain what would happen if a key condition of the model in "+t.title+" were not satisfied.","Award marks for identifying the violated condition and explaining why the model or conclusion may no longer apply."],
      ["Summarise the logical sequence from the initial information to a final result in "+t.title+".","Award marks for a coherent method, correct use of the governing principle and a justified conclusion."]
    ];
    prompts.forEach(function(p){practice.push({type:"Written practice",question:p[0],answer:p[1],marks:3,marking:[{mark:1,point:"Relevant idea or definition."},{mark:1,point:"Correct principle or method."},{mark:1,point:"Clear explanation or conclusion."}]});});
    var scheme=(sourceExample.steps||[]).map(function(s,i){return {mark:1,point:s};});
    scheme.push({mark:1,point:"Correct final answer with suitable units, notation or interpretation."});
    var total=scheme.reduce(function(s,x){return s+x.mark;},0);
    var structured=[
      {title:"Structured question 1 — worked application",question:sourceExample.question,parts:[{label:"(a)",prompt:"State the relevant principle or formula.",marks:2},{label:"(b)",prompt:"Show the method and working clearly.",marks:Math.max(1,(sourceExample.steps||[]).length-1)},{label:"(c)",prompt:"Give the final answer and interpret it where appropriate.",marks:1}],marking:scheme,marks:total}
    ];
    if(t.examples&&t.examples.length>1){
      var e=t.examples[1];
      structured.push({title:"Structured question 2 — further application",question:e.question,parts:[{label:"(a)",prompt:"Identify the relevant quantities or mathematical relationships.",marks:2},{label:"(b)",prompt:"Show a valid sequence of working.",marks:Math.max(1,(e.steps||[]).length-1)},{label:"(c)",prompt:"State the final result clearly.",marks:1}],marking:(e.steps||[]).map(function(s){return {mark:1,point:s};}).concat([{mark:1,point:"Correct final answer."}]),marks:(e.steps||[]).length+1});
    }
    var diagramMarkup=diagram[t.id]||"";
    t.learningUnit={
      level:"Senior School (Grades 10–12)",
      objectives:objectives,
      prerequisites:["Review the key definitions and symbols in the notes.","Be confident rearranging equations and handling units or algebraic notation.","Attempt the worked example before revealing its solution."],
      expandedNotes:extraNotes,
      practiceQuestions:practice,
      structuredAssessment:structured,
      diagram:diagramMarkup,
      studyAdvice:subjectGuidance[0][1]
    };
    // Preserve the existing topic quiz; append a written revision bank without
    // pretending generic recall prompts are numerical calculation questions.
  });
})();
