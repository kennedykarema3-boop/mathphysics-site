/* 60 additional original KCSE-style timed papers: 30 Mathematics + 30 Physics.
   Five structured questions per paper, detailed model marking points and answers.
   These are original practice papers, not official KNEC examinations. */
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
          const meta=document.createElement("span");meta.textContent=(p.duration===150?"2 hours 30 minutes":"2 hours")+" · "+p.totalMarks+" marks · "+p.questions.length+" questions";
          btn.append(title,meta);list.appendChild(btn);
        });
        sub.appendChild(list);section.appendChild(sub);
      });
      grid.appendChild(section);
    });
  }
})();
