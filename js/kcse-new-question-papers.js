/* 200 new original KCSE-style full practice papers for the PDF Library.
   Mathematics: 50 Paper 1 + 50 Paper 2. Physics: 34 Paper 1 + 33 Paper 2 + 33 Paper 3 practical.
   Paper 3 tasks are candidate-led practical investigations with recording tables and model marking points.
   None of these documents is an official KNEC examination paper. */
(function () {
  "use strict";
  const generators = window.MPH_PAPER_GENERATORS || {};
  const papers = [];
  const pad = n => String(n).padStart(2, "0");

  function addTheory(subject, paperNo, setNo, collection) {
    const isMath = subject === "Mathematics";
    const generator = isMath ? generators.mathPaper : generators.physicsPaper;
    if (typeof generator !== "function") throw new Error("The KCSE practice-paper generator is unavailable.");
    const seed = (isMath ? 260 : 360) + paperNo * 31 + setNo * 7;
    const p = generator(seed, paperNo, 150 + (isMath ? 0 : 50) + paperNo * 10 + setNo);
    p.id = "newq-" + (isMath ? "math" : "physics") + "-p" + paperNo + "-" + pad(setNo);
    p.paper = collection + " — " + subject + " Paper " + paperNo + " — Set " + pad(setNo);
    p.year = collection;
    p.collection = collection;
    p.instructions = (p.instructions || []).concat(["Original MathPhysics Hub KCSE-style practice paper. Not an official KNEC paper."]);
    return p;
  }

  function makePart(label, prompt, marks, scheme, answer, dataTable) {
    const p = { label, prompt, marks, scheme, answer };
    if (dataTable) p.dataTable = dataTable;
    return p;
  }
  function makeQuestion(number, prompt, parts) {
    return { number, section: "PRACTICAL", prompt, marks: parts.reduce((n, p) => n + p.marks, 0), required: true, optional: false, parts };
  }
  const table = (head, rows) => [head].concat(rows);
  function pendulum(setNo) {
    const base = 35 + (setNo % 4) * 5, step = 10, count = setNo % 2 ? 20 : 10;
    const rows = Array.from({length:5}, (_,i) => [String(base + i * step), "________", "________", "________"]);
    return makeQuestion(1,
      "Determine the relationship between the length of a simple pendulum and its period. Set up a pendulum, measure the time for " + count + " complete oscillations at each length, and use your observations to estimate gravitational acceleration.",
      [
        makePart("(a)", "Describe the apparatus, how you set up the pendulum, and two precautions that improve timing accuracy.", 4,
          ["Suspend a small dense bob from a light inextensible string on a rigid support (1).","Measure length from the point of suspension to the centre of the bob (1).","Displace through a small angle and release without a push; time several oscillations (1).","Repeat timing / avoid parallax / keep amplitude small (1)."],
          "Use a small-angle pendulum; measure to the bob's centre and time several oscillations."),
        makePart("(b)", "Record the length l and measured time t for " + count + " oscillations. Complete the period and period-squared columns.", 4,
          ["Record five lengths with units (1).","Record repeatable measured times (1).","Calculate T=t/" + count + " for each length (1).","Calculate T² with units s² (1)."],
          "T=t/" + count + "; calculate T² for each observation.",
          table(["l (cm)", "t for " + count + " oscillations (s)", "T (s)", "T² (s²)"], rows)),
        makePart("(c)", "Plot a graph of T² (vertical axis) against l in metres (horizontal axis). Draw a best-fit straight line and determine its gradient.", 6,
          ["Convert length to metres correctly (1).","Choose suitable uniform scales and label axes with units (1).","Plot at least four points accurately (2).","Draw a best-fit line and calculate gradient using a large triangle (2)."],
          "A straight-line graph is expected; gradient has units s² m⁻¹."),
        makePart("(d)", "Use T²=4π²l/g to determine g from your graph. State one source of experimental error.", 6,
          ["Recognise gradient=4π²/g (2).","Rearrange g=4π²/gradient (2).","Substitute the measured gradient and give m s⁻² (1).","Valid error such as reaction time, length measurement or air resistance (1)."],
          "g=4π²/gradient; accept a reasonable experimental value near 9.8 m s⁻².")
      ]);
  }
  function hooke(setNo) {
    const masses = [50,100,150,200,250].map(v => v + (setNo%3)*10);
    const rows = masses.map(m => [String(m), "________", "________"]);
    return makeQuestion(2,
      "Investigate the extension of a spring as the applied load is increased. Determine the spring constant over the region where the spring obeys Hooke's law.",
      [
        makePart("(a)", "Describe how you suspend the spring, measure its original length and add the loads safely.", 4,
          ["Clamp spring vertically beside a metre rule (1).","Measure original length at eye level (1).","Add known masses gently and allow oscillations to stop (1).","Do not exceed elastic limit; read at eye level (1)."],
          "Use a vertical spring and ruler; add known masses gently and avoid parallax."),
        makePart("(b)", "Complete the table by recording the spring length and calculating extension for each mass.", 4,
          ["Record five spring lengths with units (2).","Calculate extension = loaded length − original length (1).","Convert extension to metres where needed (1)."],
          "Extension x = loaded length − original length.",
          table(["Mass (g)", "Spring length (cm)", "Extension (cm)"], rows)),
        makePart("(c)", "Convert the masses to loads in newtons using g=10 N kg⁻¹. Plot load F against extension x in metres.", 6,
          ["Convert mass to kg (1).","Calculate F=mg (1).","Use extension in metres (1).","Label axes and choose suitable scales (1).","Plot points accurately (1).","Draw best-fit line (1)."],
          "The graph should be approximately linear within the elastic limit."),
        makePart("(d)", "Determine the spring constant from the gradient and state whether the results support Hooke's law.", 6,
          ["Gradient=ΔF/Δx (2).","Spring constant k=gradient in N m⁻¹ (2).","State that F is proportional to x over the straight-line region (1).","Mention departure near elastic limit / experimental uncertainty (1)."],
          "k=gradient of F against x; Hooke's law holds where the graph is linear through the origin.")
      ]);
  }
  function moments(setNo) {
    const masses = [50,100,150,200,250].map(v => v + (setNo%2)*10);
    return makeQuestion(1,
      "Use the principle of moments to estimate the mass of a uniform metre rule. Balance the rule on a pivot at the 40 cm mark and suspend known masses on the opposite side until horizontal equilibrium is obtained.",
      [
        makePart("(a)", "Describe the arrangement and identify the pivot, the rule's centre of gravity and the line of action of each weight.", 4,
          ["Balance metre rule on a knife edge at 40 cm (1).","Identify centre of gravity near 50 cm for a uniform rule (1).","Suspend known mass on the other side (1).","Adjust position until rule is horizontal (1)."],
          "Take moments about the 40 cm pivot; the rule's weight acts at its centre of gravity."),
        makePart("(b)", "For each known mass, record its distance from the pivot and the balancing position/condition. Repeat readings carefully.", 4,
          ["Record five known masses with units (1).","Measure perpendicular distance of known load from pivot (1).","Measure distance from pivot to rule's centre of gravity (1).","Record a stable horizontal balance (1)."],
          "Use distances measured from the pivot.",
          table(["Known mass m (g)", "Load arm d₁ (cm)", "Rule weight arm d₂ (cm)"], masses.map(m => [String(m),"________","________"]))),
        makePart("(c)", "Apply the principle of moments to calculate the mass of the metre rule for each trial and obtain a mean.", 6,
          ["State clockwise moments=anticlockwise moments (1).","Use mgd₁=Mgd₂ (2).","Rearrange M=md₁/d₂ (1).","Calculate values consistently (1).","Find mean mass (1)."],
          "Mass of rule M=md₁/d₂; average the repeat values."),
        makePart("(d)", "State two precautions and explain why the pivot should be sharp and friction small.", 6,
          ["Ensure rule is horizontal before taking readings (1).","Read scale at eye level (1).","Repeat measurements (1).","Sharp low-friction pivot gives a well-defined balance and reduces moment error (2).","Avoid parallax / secure loads (1)."],
          "A low-friction sharp pivot reduces uncertainty in the balancing condition.")
      ]);
  }
  function lens(setNo) {
    const us = [20,25,30,35,40].map(v => v + (setNo%3)*2);
    return makeQuestion(1,
      "Determine the focal length of a converging lens by forming sharp real images of a distant illuminated object or screen target. Measure object distance u and image distance v for several positions.",
      [
        makePart("(a)", "Describe how you obtain a sharp image and measure u and v from the optical centre of the lens.", 4,
          ["Align object, lens and screen on the same principal axis (1).","Move screen to obtain a sharp image (1).","Measure u and v from optical centre (1).","Avoid parallax and keep apparatus upright (1)."],
          "Align the object, lens and screen; measure distances from the lens optical centre."),
        makePart("(b)", "Record five pairs of object and image distances and calculate 1/u and 1/v in cm⁻¹.", 4,
          ["Record five u values (1).","Record corresponding sharp-image v values (1).","Calculate reciprocals correctly (1).","Include units / consistent units (1)."],
          "Calculate reciprocals using the same distance unit.",
          table(["u (cm)", "v (cm)", "1/u (cm⁻¹)", "1/v (cm⁻¹)"], us.map(v => [String(v),"________","________","________"]))),
        makePart("(c)", "Use the lens formula 1/f=1/u+1/v to calculate f for each trial and determine the mean focal length.", 6,
          ["State correct lens formula (1).","Rearrange f=uv/(u+v) (1).","Substitute each pair (2).","Calculate at least three valid values (1).","Obtain mean f with unit (1)."],
          "f=uv/(u+v); mean the repeated focal-length values."),
        makePart("(d)", "State two characteristics of the image formed on the screen and one source of error.", 6,
          ["Image is real (1).","Image is inverted (1).","Image is generally diminished or magnified depending on distances (1).","Valid source of error such as judging sharp focus or measuring from lens edge (2).","One improvement (1)."],
          "A screen image is real and inverted; focus judgement and distance measurement are common errors.")
      ]);
  }
  function density(setNo) {
    const rows = Array.from({length:5}, (_,i) => [String(20+i*5+setNo%3), "________", "________"]);
    return makeQuestion(1,
      "Determine the density of an irregular solid using a balance and a measuring cylinder. Ensure the solid is fully submerged and that no air bubbles remain attached.",
      [
        makePart("(a)", "Describe how you measure the mass of the solid and its volume by water displacement.", 4,
          ["Measure mass using a balance (1).","Record initial water volume at eye level (1).","Lower solid fully into water without splashing (1).","Record final volume; volume of solid is the difference (1)."],
          "Volume = final cylinder reading − initial reading."),
        makePart("(b)", "Record repeated mass/volume observations and calculate the volume displaced in each trial.", 4,
          ["Record initial readings with units (1).","Record final readings with units (1).","Calculate displaced volume (1).","Repeat / tabulate clearly (1)."],
          "Use the difference between final and initial water levels.",
          table(["Trial", "Initial water volume (cm³)", "Final water volume (cm³)"], rows.map((r,i) => [String(i+1),r[1],r[2]]))),
        makePart("(c)", "Calculate the mean displaced volume and the density of the solid in g cm⁻³.", 6,
          ["Calculate each volume difference (2).","Find mean volume (1).","Use density=mass/volume (1).","Substitute measured mass and mean volume (1).","Give g cm⁻³ (1)."],
          "ρ=m/V; use the mean displaced volume."),
        makePart("(d)", "State two precautions and explain how an air bubble affects the result.", 6,
          ["Read meniscus at eye level (1).","Lower solid gently and ensure full immersion (1).","Dry solid before mass measurement (1).","Avoid water loss / use suitable cylinder (1).","Air bubble increases displaced volume reading (1).","Calculated density is therefore underestimated (1)."],
          "An attached bubble makes measured volume too large, so calculated density is too low.")
      ]);
  }
  function practicalPaper(setNo) {
    const taskBuilders = {
      pendulum: function () { return pendulum(setNo); },
      hooke: function () { return hooke(setNo); },
      moments: function () { return moments(setNo); },
      lens: function () { return lens(setNo); },
      density: function () { return density(setNo); }
    };
    const combinations = [
      ["pendulum","hooke"], ["moments","pendulum"], ["lens","density"],
      ["density","hooke"], ["pendulum","lens"], ["moments","hooke"],
      ["lens","hooke"], ["density","moments"], ["moments","lens"],
      ["density","pendulum"]
    ];
    const pair = combinations[(setNo-1) % combinations.length].map(function (task) { return taskBuilders[task](); });
    const p = {
      id:"newq-physics-p3-"+pad(setNo),
      subject:"Physics",
      paper:"New Questions — Physics Paper 3 Practical — Set "+pad(setNo),
      paperNumber:3,
      year:"New Questions",
      collection:"New Questions",
      duration:150,
      totalMarks:40,
      sectionInstructions:[
        "PHYSICS PAPER 3 — PRACTICAL — 2 hours 30 minutes — 40 marks.",
        "Answer BOTH practical questions. Each question carries 20 marks.",
        "Record actual observations in the spaces/tables provided. Do not invent readings.",
        "Show calculations, units and graph working. Use g=10 N kg⁻¹ unless otherwise stated.",
        "Apparatus is listed in each question. Follow laboratory safety instructions."
      ],
      instructions:["Original MathPhysics Hub KCSE-style practical examination. Not an official KNEC paper."],
      questions:pair
    };
    return p;
  }

  const previousPapers = [];
  const expandedPapers = [];
  // Preserve the original 50-paper pack with its original IDs and set numbers.
  for (const paperNo of [1,2]) for (let setNo=1;setNo<=10;setNo++) previousPapers.push(addTheory("Mathematics",paperNo,setNo,"New Questions"));
  for (let setNo=1;setNo<=10;setNo++) previousPapers.push(addTheory("Physics",1,setNo,"New Questions"));
  for (let setNo=1;setNo<=10;setNo++) previousPapers.push(addTheory("Physics",2,setNo,"New Questions"));
  for (let setNo=1;setNo<=10;setNo++) previousPapers.push(practicalPaper(setNo));

  // Add 200 further papers with non-overlapping IDs and set numbers.
  for (const paperNo of [1,2]) for (let setNo=11;setNo<=60;setNo++) expandedPapers.push(addTheory("Mathematics",paperNo,setNo,"Expanded Question Bank"));
  for (let setNo=11;setNo<=44;setNo++) expandedPapers.push(addTheory("Physics",1,setNo,"Expanded Question Bank"));
  for (let setNo=11;setNo<=43;setNo++) expandedPapers.push(addTheory("Physics",2,setNo,"Expanded Question Bank"));
  for (let setNo=11;setNo<=43;setNo++) {
    const p = practicalPaper(setNo);
    p.paper = "Expanded Question Bank — Physics Paper 3 Practical — Set " + pad(setNo);
    p.year = "Expanded Question Bank";
    p.collection = "Expanded Question Bank";
    expandedPapers.push(p);
  }
  window.MPH_PREVIOUS_QUESTION_PAPERS = previousPapers;
  window.MPH_EXPANDED_QUESTION_PAPERS = expandedPapers;
  window.MPH_NEW_QUESTION_PAPERS = previousPapers;
  window.KCSE_NEW_QUESTION_PAPERS = previousPapers.concat(expandedPapers);
})();