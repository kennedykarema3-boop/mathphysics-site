/* KCSE-format timed practice papers. Mathematics: 16 compulsory + 5 of 8 optional.
   Physics: five Section A short-answer + five Section B structured questions.
   Physics Paper 2 includes labelled schematic diagrams. These are original practice papers, not official KNEC exams. */
(function () {
  "use strict";
  const fmt = n => Number.isInteger(n) ? String(n) : String(Number(n.toFixed(2)));
  const part = (prompt, marks, scheme, answer) => ({label:"",prompt,marks,scheme,answer});
  const paper = (id, subject, number, paperNo, duration, totalMarks, questions, instructions) =>
    ({id,subject,paper:"Paper "+paperNo+" — Practice Set "+String(number).padStart(2,"0"),paperNumber:paperNo,duration,totalMarks,year:"Practice Set",instructions,questions:questions.map((p,i)=>({number:i+1,marks:p.marks,parts:[p]}))});

  function mathSet(n) {
    const a=2+(n%7), b=3+(n%5), price=40+5*(n%9), qty=24+2*(n%8), sold=Math.floor(qty*0.75), sell=price+15+(n%5)*5;
    const principal=5000+500*(n%10), rate=5+(n%6), years=2+(n%3);
    const seqA=2+n%8, diff=2+n%5, term=seqA+9*diff, sum=5*(2*seqA+9*diff);
    const radius=7+(n%4), height=10+(n%6), pi=22/7, volume=pi*radius*radius*height;
    const x1=1+n%4, y1=2+n%5, x2=x1+3+(n%4), y2=y1+6+(n%5), gradient=(y2-y1)/(x2-x1);
    const profit=(sold*sell+(qty-sold)*(price-5))-qty*price;
    const amount=principal*Math.pow(1+rate/100,years);
    return [
      part("A trader buys "+qty+" items at KSh "+price+" each. "+sold+" items are sold at KSh "+sell+" each and the remainder at KSh "+(price-5)+" each. Calculate (i) total buying cost, (ii) total sales, and (iii) percentage profit or loss.",20,[
        "Buying cost = "+qty+" × "+price+" = KSh "+fmt(qty*price)+" (4 marks).",
        "Sales = "+sold+" × "+sell+" + "+(qty-sold)+" × "+(price-5)+" = KSh "+fmt(sold*sell+(qty-sold)*(price-5))+" (6 marks).",
        "Profit/loss = sales − cost = KSh "+fmt(profit)+" (5 marks).",
        "Percentage = |"+fmt(profit)+"| ÷ "+fmt(qty*price)+" × 100 = "+fmt(Math.abs(profit)/(qty*price)*100)+"%; state profit or loss correctly (5 marks)."
      ],"Cost KSh "+fmt(qty*price)+"; sales KSh "+fmt(sold*sell+(qty-sold)*(price-5))+"; "+(profit>=0?"profit ":"loss ")+"KSh "+fmt(Math.abs(profit))+" ("+fmt(Math.abs(profit)/(qty*price)*100)+"%)."),
      part("Solve the simultaneous equations: "+a+"x + "+b+"y = "+(a*3+b*2)+" and "+b+"x − "+a+"y = "+(b*3-a*2)+". Show the elimination steps and verify your solution.",20,[
        "Multiply equations as needed to eliminate one unknown (5 marks).",
        "Elimination gives x = 3 (5 marks).",
        "Substitute into either original equation to obtain y = 2 (5 marks).",
        "Check both equations: first gives "+(a*3+b*2)+" and second gives "+(b*3-a*2)+" (5 marks)."
      ],"x = 3, y = 2."),
      part("An investment of KSh "+principal+" earns compound interest at "+rate+"% per annum for "+years+" years. Calculate (i) the final amount, (ii) the compound interest earned, and (iii) the equivalent simple interest for the same period.",20,[
        "A = P(1 + r/100)^n (4 marks).",
        "A = "+principal+"(1 + "+rate+"/100)^"+years+" = KSh "+fmt(amount)+" (6 marks).",
        "Compound interest = "+fmt(amount)+" − "+principal+" = KSh "+fmt(amount-principal)+" (5 marks).",
        "Simple interest = PRT/100 = "+fmt(principal*rate*years/100)+" (5 marks)."
      ],"Amount KSh "+fmt(amount)+"; compound interest KSh "+fmt(amount-principal)+"; simple interest KSh "+fmt(principal*rate*years/100)+"."),
      part("An arithmetic progression has first term "+seqA+" and common difference "+diff+". Find (i) the 10th term, (ii) the sum of the first 10 terms, and (iii) which term is "+(seqA+19*diff)+".",20,[
        "Tₙ = a + (n−1)d (4 marks).",
        "T₁₀ = "+seqA+" + 9 × "+diff+" = "+term+" (5 marks).",
        "S₁₀ = 10/2[2("+seqA+") + 9("+diff+")] = "+sum+" (6 marks).",
        "Solve "+seqA+" + (n−1)"+diff+" = "+(seqA+19*diff)+", giving n = 20 (5 marks)."
      ],"10th term = "+term+"; sum = "+sum+"; the stated value is the 20th term."),
      part("A cylinder has radius "+radius+" cm and height "+height+" cm. Using π = 22/7, calculate (i) its volume, (ii) its curved surface area, and (iii) the capacity in litres.",20,[
        "Volume V = πr²h = 22/7 × "+radius+"² × "+height+" = "+fmt(volume)+" cm³ (8 marks).",
        "Curved surface area = 2πrh = "+fmt(2*pi*radius*height)+" cm² (6 marks).",
        "1,000 cm³ = 1 litre; capacity = "+fmt(volume/1000)+" litres (6 marks)."
      ],"Volume "+fmt(volume)+" cm³; curved surface area "+fmt(2*pi*radius*height)+" cm²; capacity "+fmt(volume/1000)+" L.")
    ];
  }

  function physicsSet(n) {
    const mass=2+n%5, u=3+n%4, v=u+4+n%5, time=2+n%3, force=10+2*(n%8);
    const resistance=3+n%6, current=2+n%4, voltage=resistance*current;
    const freq=2+n%5, wavelength=0.5+0.25*(n%5), speed=freq*wavelength;
    const waterMass=0.2+0.1*(n%4), deltaT=10+5*(n%6), heat=waterMass*4200*deltaT;
    const distance=(u+v)*time/2, acceleration=(v-u)/time, work=force*distance, power=work/time;
    return [
      part("A vehicle of mass "+mass+" × 100 kg increases its speed uniformly from "+u+" m/s to "+v+" m/s in "+time+" s. Calculate (i) acceleration, (ii) distance travelled, (iii) resultant force, and (iv) final kinetic energy.",16,[
        "a = (v − u)/t = ("+v+" − "+u+")/"+time+" = "+fmt(acceleration)+" m/s² (4 marks).",
        "s = (u + v)t/2 = ("+u+" + "+v+") × "+time+"/2 = "+fmt(distance)+" m (4 marks).",
        "Mass = "+mass*100+" kg; F = ma = "+fmt(mass*100*acceleration)+" N (4 marks).",
        "KE = ½mv² = ½ × "+mass*100+" × "+v+"² = "+fmt(0.5*mass*100*v*v)+" J (4 marks)."
      ],"Acceleration "+fmt(acceleration)+" m/s²; distance "+fmt(distance)+" m; force "+fmt(mass*100*acceleration)+" N; KE "+fmt(0.5*mass*100*v*v)+" J."),
      part("A constant force of "+force+" N moves a "+mass+" kg load through "+distance+" m in "+time+" s. Calculate (i) work done, (ii) power, (iii) acceleration, and (iv) state the energy transfer.",16,[
        "Work W = Fs = "+force+" × "+fmt(distance)+" = "+fmt(work)+" J (4 marks).",
        "Power P = W/t = "+fmt(work)+"/"+time+" = "+fmt(power)+" W (4 marks).",
        "From F = ma, a = "+force+"/"+mass+" = "+fmt(force/mass)+" m/s² (4 marks).",
        "Energy is transferred to the load's kinetic or potential energy; some may dissipate as heat and sound (4 marks)."
      ],"Work "+fmt(work)+" J; power "+fmt(power)+" W; acceleration "+fmt(force/mass)+" m/s²."),
      part("A "+voltage+" V supply is connected to a "+resistance+" Ω resistor. Calculate (i) current, (ii) charge flowing in "+time*10+" s, (iii) electrical power, and (iv) energy used in that time.",16,[
        "I = V/R = "+voltage+"/"+resistance+" = "+current+" A (4 marks).",
        "Q = It = "+current+" × "+time*10+" = "+current*time*10+" C (4 marks).",
        "P = VI = "+voltage+" × "+current+" = "+voltage*current+" W (4 marks).",
        "E = Pt = "+voltage*current+" × "+time*10+" = "+voltage*current*time*10+" J (4 marks)."
      ],"Current "+current+" A; charge "+current*time*10+" C; power "+voltage*current+" W; energy "+voltage*current*time*10+" J."),
      part("A wave has frequency "+freq+" Hz and wavelength "+wavelength+" m. Calculate (i) wave speed, (ii) period, (iii) the distance travelled in "+time+" s, and (iv) state whether sound can travel through a vacuum, giving a reason.",16,[
        "v = fλ = "+freq+" × "+wavelength+" = "+fmt(speed)+" m/s (4 marks).",
        "T = 1/f = 1/"+freq+" = "+fmt(1/freq)+" s (4 marks).",
        "Distance = speed × time = "+fmt(speed)+" × "+time+" = "+fmt(speed*time)+" m (4 marks).",
        "No. Sound is a mechanical wave and requires a material medium to transmit vibrations (4 marks)."
      ],"Speed "+fmt(speed)+" m/s; period "+fmt(1/freq)+" s; distance "+fmt(speed*time)+" m; sound cannot travel in a vacuum."),
      part("A "+fmt(waterMass)+" kg sample of water is heated through "+deltaT+" °C. Take the specific heat capacity of water as 4,200 J kg⁻¹ K⁻¹. Calculate (i) heat gained, (ii) energy required if the heater is 80% efficient, (iii) the temperature rise if half the useful heat is supplied, and (iv) explain thermal equilibrium.",16,[
        "Q = mcΔT = "+fmt(waterMass)+" × 4,200 × "+deltaT+" = "+fmt(heat)+" J (4 marks).",
        "Input energy = useful energy/efficiency = "+fmt(heat)+"/0.8 = "+fmt(heat/0.8)+" J (4 marks).",
        "Half the useful energy gives half the temperature rise = "+fmt(deltaT/2)+" °C (4 marks).",
        "Thermal equilibrium occurs when bodies in thermal contact reach the same temperature and there is no net heat flow (4 marks)."
      ],"Heat "+fmt(heat)+" J; input energy "+fmt(heat/0.8)+" J; half-energy rise "+fmt(deltaT/2)+" °C.")
    ];
  }

  const added=[];
  // Keep the first 30 practice sets and add 30 more per subject.
  // Even-numbered sets are Paper 2; odd-numbered sets are Paper 1.
  for(let n=1;n<=60;n++) {
    const paperNo=n%2===1?1:2;
    const labelNo=Math.ceil(n/2);
    const idNo=String(n).padStart(2,"0");
    added.push(paper("math-full-"+idNo,"Mathematics",labelNo,paperNo,150,100,mathSet(n),[
      "Mathematics Paper "+paperNo+" — answer all five structured questions.",
      "Show all working; unsupported answers may not earn full marks.",
      "Use π = 22/7 where necessary and give units where appropriate.",
      "Original KCSE-style practice paper; not an official KNEC paper."
    ]));
    added.push(paper("physics-full-"+idNo,"Physics",labelNo,paperNo,120,80,physicsSet(n),[
      "Physics Paper "+paperNo+" — answer all five structured questions.",
      "Show formula, substitution, answer and SI unit for each calculation.",
      "Take g = 10 N/kg unless otherwise stated.",
      "Original KCSE-style practice paper; not an official KNEC paper."
    ]));
  }
  const basePapers = typeof STRUCTURED_PAPERS !== "undefined" ? STRUCTURED_PAPERS : [];
  window.EXAM_PAPERS = basePapers.concat(added);


  // Replace the five-question prototype sets with full KCSE-format practice papers.
  const makeQuestion=(number,section,marks,prompt,scheme,answer,diagram)=>({
    number,section,marks,required:section!=="II",optional:section==="II",
    parts:[{label:"",prompt,marks,scheme,answer,diagram:diagram||null}]
  });
  function makeMathPaper(old,paperNo,n){
    const k=n+paperNo*3, a=2+k%7, b=3+k%5, price=40+5*(k%9), qty=24+2*(k%8);
    const short=[
      "Simplify "+(12+k)+"/"+(18+k%4)+".",
      "Divide KSh "+(840+20*k)+" in the ratio "+(2+k%3)+":"+(3+k%4)+". Find the larger share.",
      "Evaluate "+(2+k%4)+"² × "+(2+k%3)+"³ ÷ "+(2+k%3)+"².",
      "Find the HCF of "+(36+2*k)+" and "+(60+2*k)+".",
      "A shirt marked KSh "+(1200+25*k)+" is discounted by "+(5+k%6)+"%. Find its sale price.",
      "Find simple interest on KSh "+(3000+100*k)+" at "+(4+k%7)+"% p.a. for "+(2+k%3)+" years.",
      "Solve "+(2+k%4)+"x + "+(4+k%5)+" = "+(18+2*k)+".",
      "Expand and simplify (x + "+(2+k%5)+")(x + "+(3+k%4)+").",
      "Solve x + y = "+(7+k%8)+" and x − y = "+(1+k%4)+".",
      "Find the 8th term of an arithmetic progression with first term "+(2+k%6)+" and common difference "+(2+k%4)+".",
      "Find each interior angle of a regular "+(5+k%5)+"-sided polygon.",
      "A map scale is 1:"+((k%4+1)*10000)+". Find the actual distance represented by "+(3+k%5)+" cm, in metres.",
      "A rectangle measures "+(8+k%7)+" cm by "+(5+k%6)+" cm. Find its area and perimeter.",
      "A car covers "+(120+10*k)+" km in "+(2+k%5)+" hours. Find its average speed.",
      "A bag has "+(3+k%4)+" red and "+(4+k%5)+" blue counters. Find the probability of selecting red.",
      "The mean of "+(4+k%4)+" numbers is "+(8+k%5)+". Find their total sum."
    ];
    const sectionI=short.map((prompt,i)=>makeQuestion(i+1,"I",(i===0||i===7)?4:3,prompt,["State the relevant rule or formula (1 mark).","Show correct substitution or working (1 mark).","Obtain the correct answer (1 mark)."],"Correct numerical or algebraic result."));
    sectionI[0].parts[0].scheme.push("Present answer in simplest form (1 mark).");
    sectionI[7].parts[0].scheme.push("Collect like terms correctly (1 mark).");
    const P=5000+500*(k%10),r=5+k%6,t=2+k%3,amount=P*Math.pow(1+r/100,t),sold=Math.floor(qty*.75),sell=price+15+5*(k%5),cost=qty*price,sales=sold*sell+(qty-sold)*(price-5),profit=sales-cost,rad=6+k%4,height=10+k%5;
    const topics=paperNo===1?[
      ["A trader buys "+qty+" items at KSh "+price+" each. "+sold+" are sold at KSh "+sell+" each and the rest at KSh "+(price-5)+". Calculate total cost, total sales and percentage profit/loss.",["Cost = KSh "+cost+" (3).","Sales = KSh "+sales+" (3).","Profit/loss = KSh "+profit+" (2).","Percentage = "+fmt(Math.abs(profit)/cost*100)+"% (2)."],"Cost KSh "+cost+"; sales KSh "+sales+"; percentage "+fmt(Math.abs(profit)/cost*100)+"%."],
      ["KSh "+P+" is invested at "+r+"% compound interest for "+t+" years. Find amount and interest.",["A=P(1+r/100)^n (2).","Substitute values (3).","Amount KSh "+fmt(amount)+" (3).","Interest KSh "+fmt(amount-P)+" (2)."],"Amount KSh "+fmt(amount)+"; interest KSh "+fmt(amount-P)+"."],
      ["Solve simultaneously: "+(a+1)+"x + "+b+"y = "+((a+1)*3+b*2)+" and "+b+"x − "+(a+1)+"y = "+(b*3-(a+1)*2)+".",["Eliminate one variable (3).","Obtain x=3 (3).","Obtain y=2 (2).","Verify (2)."],"x=3, y=2."],
      ["An arithmetic progression has first term "+(2+k%7)+" and common difference "+(2+k%5)+". Find the 10th term and sum of first 10 terms.",["Use Tₙ=a+(n−1)d (3).","Find T₁₀ (2).","Use Sₙ=n/2[2a+(n−1)d] (3).","Find S₁₀ (2)."],"Use arithmetic progression formulae."],
      ["A cylinder has radius "+rad+" cm and height "+height+" cm. Find its volume and curved surface area using π=22/7.",["V=πr²h (2).","Substitute and evaluate volume (3).","CSA=2πrh (2).","Substitute and evaluate area (3)."],"Use cylinder volume and curved surface area formulae."],
      ["The points A(2,3) and B("+(5+k%4)+","+(8+k%5)+") lie on a line. Find its gradient and equation.",["Use gradient formula (3).","Calculate gradient (2).","Use point-gradient equation (2).","Obtain line equation (3)."],"Find gradient and substitute a point."],
      ["A right-angled triangle has perpendicular sides "+(6+k%5)+" cm and "+(8+k%4)+" cm. Find hypotenuse and an acute angle.",["Apply Pythagoras (3).","Calculate hypotenuse (3).","Use trigonometric ratio (2).","Calculate angle (2)."],"Use Pythagoras and trigonometry."],
      ["A box contains "+(4+k%4)+" red, "+(3+k%4)+" blue and "+(2+k%3)+" green counters. Two are drawn without replacement. Find probability of two red and one red/one blue.",["Total counters (2).","Probability of two red (3).","Red then blue (2).","Blue then red and add (3)."],"Multiply successive probabilities; add the two orders."]
    ]:[
      ["Simplify a surd expression involving √"+(4+k%7)+" and state the exact answer.",["Simplify each radical (3).","Collect like surds (3).","Give exact simplest form (4)."],"Exact surd form."],
      ["KSh "+P+" earns compound interest at "+r+"% for "+t+" years. Find amount and interest.",["State formula (2).","Substitute (3).","Amount (3).","Interest (2)."],"Amount KSh "+fmt(amount)+"; interest KSh "+fmt(amount-P)+"."],
      ["Given a 2×2 matrix with entries "+a+", 2, "+b+" and "+(b+2)+", find its determinant and inverse where it exists.",["Use ad−bc (3).","Calculate determinant (3).","State inverse condition (2).","Find inverse or state no inverse (2)."],"Determine determinant and inverse."],
      ["For f(x)=x²−"+(5+k%4)+"x+"+(4+k%5)+", find f(2) and solve f(x)=0.",["Substitute x=2 (2).","Evaluate (2).","Factorise or use quadratic formula (4).","State roots (2)."],"Evaluate and solve quadratic."],
      ["A circle has centre ("+(2+k%4)+",−"+(1+k%5)+") and radius "+(4+k%3)+". Write its equation and find diameter.",["Use circle equation (4).","Substitute centre/radius (3).","Diameter=2r (3)."],"Circle equation and diameter."],
      ["Differentiate y=2x³−3x²+5x and find gradient at x=2.",["Apply power rule (4).","Correct derivative (3).","Substitute x=2 (2).","Correct gradient (1)."],"Differentiate and evaluate derivative at x=2."],
      ["Vectors a=("+a+","+b+") and b=("+b+","+a+") are given. Find a+b and |a|.",["Add components (3).","Correct vector (2).","Use magnitude formula (3).","Correct magnitude (2)."],"Vector sum and magnitude."],
      ["A population of "+(1200+10*k)+" grows by "+(3+k%5)+"% annually. Estimate population after three years.",["Identify multiplier (2).","Use compound growth (3).","Substitute (2).","Correct rounded population (3)."],"Apply compound growth formula."]
    ];
    const sectionII=topics.map((v,i)=>makeQuestion(17+i,"II",10,v[0],v[1],v[2]));
    Object.assign(old,{questions:sectionI.concat(sectionII),choiceCount:5,totalMarks:100,duration:150,paperNumber:paperNo,sectionInstructions:["SECTION I (50 marks): Answer all 16 compulsory short-answer questions.","SECTION II (50 marks): Answer any FIVE of the eight open-ended questions, Questions 17–24."]});
  }
  function diagram(type){
    const start='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 170" role="img" style="width:100%;max-width:600px;height:auto;background:#fff;border:1px solid #ccd5df;border-radius:8px">';
    const stop='</svg>';
    if(type==="lens")return start+'<path d="M20 85H580" stroke="#263b53" stroke-width="2"/><path d="M300 15Q250 85 300 155Q350 85 300 15" fill="#d5efff" stroke="#1769aa" stroke-width="3"/><path d="M85 85V35M76 47L85 34L94 47" stroke="#c33" stroke-width="3" fill="none"/><path d="M85 35L300 35L300 85" stroke="#c33" stroke-dasharray="5 4" fill="none"/><path d="M85 35L300 85L500 135" stroke="#1769aa" fill="none" stroke-width="2"/><text x="60" y="20">Object</text><text x="315" y="20">Convex lens</text><text x="500" y="150">Image</text>'+stop;
    if(type==="wave")return start+'<path d="M20 85H580" stroke="#263b53"/><path d="M20 85Q60 5 100 85T180 85T260 85T340 85T420 85T500 85T580 85" fill="none" stroke="#1769aa" stroke-width="3"/><text x="35" y="20">Crest</text><text x="240" y="160">Trough</text><text x="410" y="20">Wavelength</text>'+stop;
    if(type==="circuit")return start+'<path d="M80 40H250M300 40H510V135H80V40" fill="none" stroke="#263b53" stroke-width="3"/><path d="M250 20V60M265 30V50" stroke="#1769aa" stroke-width="3"/><path d="M300 40L320 20L340 60L360 20L380 60L400 40" fill="none" stroke="#c33" stroke-width="3"/><text x="225" y="15">Cell</text><text x="330" y="15">Resistor</text><circle cx="120" cy="135" r="11" fill="white" stroke="#1769aa" stroke-width="2"/><text x="115" y="140">A</text>'+stop;
    if(type==="field")return start+'<rect x="55" y="30" width="115" height="110" fill="#f5dada" stroke="#a44"/><rect x="430" y="30" width="115" height="110" fill="#dceaff" stroke="#357"/><text x="95" y="95" font-size="24">N</text><text x="470" y="95" font-size="24">S</text><path d="M170 50Q300 0 430 50M170 85H430M170 120Q300 170 430 120" stroke="#1769aa" fill="none" stroke-width="2"/><text x="225" y="20">Magnetic field</text>'+stop;
    return start+'<rect x="45" y="30" width="175" height="110" fill="#f5f7fa" stroke="#263b53" stroke-width="2"/><rect x="380" y="30" width="175" height="110" fill="#f5f7fa" stroke="#263b53" stroke-width="2"/><path d="M220 85H380" stroke="#1769aa" stroke-width="3"/><text x="80" y="90">Primary coil</text><text x="415" y="90">Secondary coil</text><text x="260" y="70">Flux</text><text x="90" y="160">Np turns</text><text x="430" y="160">Ns turns</text>'+stop;
  }
  function makePhysicsPaper(old,paperNo,n){
    const k=n+paperNo*4,R=3+k%6,I=2+k%4,V=R*I,f=2+k%5,wl=.5+.25*(k%5),m=2+k%5,u=3+k%4,v=u+4+k%5,t=2+k%3;
    const short=paperNo===1?[
      ["Define density and state its SI unit.",["Mass per unit volume (3).","kg m⁻³ (2)."],"Density is mass per unit volume."],
      ["Distinguish distance from displacement.",["Distance is scalar path length (3).","Displacement is directed change in position (2)."],"Distance is scalar; displacement is vector."],
      ["State Newton's second law and its equation for constant mass.",["Rate of change of momentum is proportional to resultant force (3).","F=ma (2)."],"F=ma."],
      ["Define specific heat capacity.",["Heat needed to raise 1 kg by 1 K (5)."],"Heat required to raise 1 kg by 1 K."],
      ["State the principle of conservation of energy.",["Energy cannot be created or destroyed (3).","Total energy remains constant in an isolated system (2)."],"Energy is conserved."]
    ]:[
      ["Define electric current and state its SI unit.",["Rate of flow of charge (3).","Ampere (2)."],"Current is charge flow per unit time."],
      ["Distinguish transverse and longitudinal waves.",["Transverse vibrations perpendicular to propagation (3).","Longitudinal vibrations parallel to propagation (2)."],"Perpendicular versus parallel vibrations."],
      ["State the two laws of reflection.",["Angle of incidence equals angle of reflection (3).","Incident ray, reflected ray and normal lie in one plane (2)."],"The laws of reflection."],
      ["Define electromagnetic induction.",["An e.m.f. is induced in a conductor (3).","Due to changing magnetic flux linkage (2)."],"Induced e.m.f. due to changing flux."],
      ["State one application of an electron beam.",["Valid application such as oscilloscope display (5)."],"Displaying electrical waveforms."]
    ];
    const questions=short.map((v,i)=>makeQuestion(i+1,"A",5,v[0],v[1],v[2]));
    const structured=paperNo===1?[
      ["A vehicle of mass "+(m*100)+" kg accelerates from "+u+" m/s to "+v+" m/s in "+t+" s. Find acceleration, distance and resultant force.",["a=(v−u)/t (3).","s=(u+v)t/2 (4).","F=ma (4)."],"Use equations of uniformly accelerated motion."],
      ["A force of "+(10+2*k%8)+" N moves a load through "+(8+k%9)+" m in "+t+" s. Calculate work and power.",["W=Fs (4).","P=W/t (3).","Correct answers with units (4)."],"Work and power calculated using W=Fs and P=W/t."],
      ["A "+(m*2)+" kg object falls through "+(4+k%7)+" m. Take g=10 N/kg. Find its GPE and impact speed.",["GPE=mgh (3).","Correct GPE (3).","mgh=½mv² (3).","Correct speed (2)."],"Use conservation of mechanical energy."],
      ["A "+(.2+.1*(k%4)).toFixed(1)+" kg water sample is heated through "+(10+5*(k%6))+" °C. Take c=4200 J kg⁻¹ K⁻¹. Calculate heat gained.",["Q=mcΔT (3).","Correct substitution (3).","Correct heat in joules (5)."],"Q=mcΔT."],
      ["A machine receives 800 J and gives 600 J useful output. Find efficiency and two methods of reducing friction.",["Efficiency formula (3).","75% (2).","Lubrication (3).","Ball bearings/smoother surfaces (3)."],"Efficiency 75%; lubricate and use bearings."]
    ]:[
      ["An object is placed "+(15+k%8)+" cm from a converging lens of focal length "+(10+k%4)+" cm. Find image distance and state image nature.",["State lens formula/sign convention (3).","Substitute values (3).","Calculate image distance (3).","State image nature (2)."],"Use the lens formula with a consistent sign convention.",diagram("lens")],
      ["A wave has frequency "+f+" Hz and wavelength "+wl+" m. Find speed, period and distance travelled in 4 s.",["v=fλ (3).","Speed = "+fmt(f*wl)+" m/s (3).","T=1/f (2).","Distance = "+fmt(4*f*wl)+" m (3)."],"Speed "+fmt(f*wl)+" m/s; period "+fmt(1/f)+" s; distance "+fmt(4*f*wl)+" m.",diagram("wave")],
      ["A "+V+" V supply is connected to a "+R+" Ω resistor. Find current, charge in 20 s and power. State ammeter and voltmeter connections.",["I=V/R = "+I+" A (3).","Q=It = "+I*20+" C (2).","P=VI = "+V*I+" W (3).","Ammeter series; voltmeter parallel (3)."],"Current "+I+" A; charge "+I*20+" C; power "+V*I+" W.",diagram("circuit")],
      ["Describe the field between unlike magnetic poles and state Lenz's law.",["Field lines run N to S (3).","Line spacing indicates strength (2).","State Lenz's law (3).","Induced current opposes the change producing it (3)."],"Field runs N to S; induced current opposes flux change.",diagram("field")],
      ["A transformer has 1,200 primary turns and 300 secondary turns. Primary voltage is 240 V. Find secondary voltage, type and one way to reduce energy loss.",["Vs/Vp=Ns/Np (3).","Vs=60 V (3).","Step-down transformer (2).","Laminated core reduces eddy currents (3)."],"Secondary voltage 60 V; step-down transformer.",diagram("transformer")]
    ];
    structured.forEach((v,i)=>questions.push(makeQuestion(i+6,"B",11,v[0],v[1],v[2],v[3])));
    Object.assign(old,{questions,totalMarks:80,duration:120,paperNumber:paperNo,sectionInstructions:["SECTION A (25 marks): Answer all five compulsory short-answer questions.","SECTION B (55 marks): Answer all five compulsory structured questions."]});
  }
  window.EXAM_PAPERS.forEach(p=>{
    const pNo=p.paperNumber||Number((p.paper.match(/Paper (\d)/)||[])[1]);
    if(p.subject==="Mathematics"&&(pNo===1||pNo===2)){p.paperNumber=pNo;makeMathPaper(p,pNo,Number((p.id.match(/(\d+)$/)||[])[1]||1));}
    if(p.subject==="Physics"&&(pNo===1||pNo===2)){p.paperNumber=pNo;makePhysicsPaper(p,pNo,Number((p.id.match(/(\d+)$/)||[])[1]||1));}
  });

  // Render exam cards only after every prototype has been expanded into its full paper.
  const grid=document.querySelector(".exam-grid");
  if(grid) {
    grid.innerHTML="";
    ["Mathematics","Physics"].forEach(subject=>{
      const papers=window.EXAM_PAPERS.filter(p=>p.subject===subject);
      const section=document.createElement("section");section.className="exam-subject-group";
      const heading=document.createElement("h3");heading.textContent=subject+" — "+papers.length+" papers";section.appendChild(heading);
      [1,2,3].forEach(paperNo=>{
        const group=papers.filter(p=>p.paperNumber===paperNo || (!p.paperNumber && p.paper==="Paper "+paperNo));
        if(!group.length)return;
        const sub=document.createElement("div");sub.className="exam-paper-group";
        const subhead=document.createElement("h4");subhead.textContent="Paper "+paperNo+" ("+group.length+" papers)";sub.appendChild(subhead);
        const list=document.createElement("div");list.className="exam-grid exam-grid-expanded";
        group.forEach(p=>{
          const btn=document.createElement("button");btn.type="button";btn.className="exam-choice";btn.dataset.paper=p.id;
          const title=document.createElement("b");title.textContent=p.paper;
          const optionalCount=p.questions.filter(q=>q.optional).length;
          const answerCount=p.choiceCount ? p.questions.length-optionalCount+p.choiceCount : p.questions.length;
          const questionLabel=p.choiceCount
            ? p.questions.length+" questions listed · answer "+answerCount
            : p.questions.length+" questions · answer all";
          const meta=document.createElement("span");meta.textContent=(p.duration===150?"2 hours 30 minutes":"2 hours")+" · "+p.totalMarks+" marks · "+questionLabel;
          btn.append(title,meta);list.appendChild(btn);
        });
        sub.appendChild(list);section.appendChild(sub);
      });
      grid.appendChild(section);
    });
  }

})();
