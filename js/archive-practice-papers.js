/* Generated original KCSE-style timed practice for archive years 2009–2021.
   These are NOT official KNEC papers. They fill the app's formerly empty year cards
   with useful practice while official papers remain linked separately in the Exam Room. */
(function () {
  const has = new Set(PAST_PAPER_QUIZZES.map(p => p.id));
  function part(label,prompt,scheme,answer) {
    return {label,prompt,marks:10,scheme,answer};
  }
  function question(number,a,b) { return {number,marks:20,parts:[a,b]}; }
  function mathsP1(seed) {
    const a=3+(seed%5), b=2+((seed+2)%5), n=10+(seed%6), d=2+(seed%4);
    const r=7, h=8+(seed%7), red=3+(seed%4), blue=2+((seed+1)%4);
    const price=80+(seed%5)*10, qty=20+(seed%6)*5, rate=5+(seed%4);
    const principal=10000+(seed%5)*2000;
    const x=a, y=b;
    const sum=(n*(2*a+(n-1)*d))/2, term=a+(n-1)*d;
    const vol=154*h;
    const prob=red*(red-1)/((red+blue)*(red+blue-1));
    return [
      question(1,part("(a)","A trader buys "+qty+" exercise books at KSh "+price+" each and sells each at KSh "+(price+20)+". Calculate the total cost and total sales.",["Cost = "+qty+" × "+price+" = KSh "+(qty*price)+" (5).","Sales = "+qty+" × "+(price+20)+" = KSh "+(qty*(price+20))+" (5)."],"Cost KSh "+(qty*price)+"; sales KSh "+(qty*(price+20))+"."),part("(b)","Calculate the percentage profit made by the trader.",["Profit = "+(qty*20)+" (4).","Percentage profit = "+(qty*20)+"/"+(qty*price)+" × 100 (4).","= "+(20/price*100).toFixed(2)+"% (2)."],(20/price*100).toFixed(2)+"%.")),
      question(2,part("(a)","Solve simultaneously: x + y = "+(x+y)+" and 2x − y = "+(2*x-y)+".",["Add the equations: 3x = "+(3*x)+" (4).","x = "+x+" (2).","Substitute to get y = "+y+" (4)."],"x = "+x+", y = "+y+"."),part("(b)","Solve the inequality 3(2t − 1) ≤ 4t + "+(2*seed+5)+".",["6t − 3 ≤ 4t + "+(2*seed+5)+" (3).","2t ≤ "+(2*seed+8)+" (4).","t ≤ "+(seed+4)+" (3)."],"t ≤ "+(seed+4)+".")),
      question(3,part("(a)","An arithmetic progression has first term "+a+" and common difference "+d+". Find its "+n+"th term.",["Tₙ = a + (n−1)d (3).","Tₙ = "+a+" + "+(n-1)+" × "+d+" (4).","Tₙ = "+term+" (3)."],String(term)+"."),part("(b)","Find the sum of the first "+n+" terms of the progression.",["Sₙ = n/2[2a+(n−1)d] (3).","Sₙ = "+n+"/2["+((2*a)+(n-1)*d)+"] (4).","Sₙ = "+sum+" (3)."],String(sum)+".")),
      question(4,part("(a)","A cylinder has radius 7 cm and height "+h+" cm. Calculate its volume. Use π = 22/7.",["V = πr²h (3).","V = 22/7 × 7² × "+h+" (4).","V = "+vol+" cm³ (3)."],vol+" cm³."),part("(b)","A circle has radius 14 cm. Calculate its circumference and area using π = 22/7.",["C = 2πr = 2 × 22/7 × 14 = 88 cm (5).","A = πr² = 22/7 × 14² = 616 cm² (5)."],"Circumference 88 cm; area 616 cm².")),
      question(5,part("(a)","A bag contains "+red+" red and "+blue+" blue counters. Two are drawn without replacement. Find the probability that both are red.",["P(first red) = "+red+"/"+(red+blue)+" (4).","P(second red) = "+(red-1)+"/"+(red+blue-1)+" (3).","Multiply to obtain "+prob.toFixed(4)+" (3)."],"("+red+"/"+(red+blue)+") × ("+(red-1)+"/"+(red+blue-1)+") = "+prob.toFixed(4)+"."),part("(b)","The marks of five learners are "+[42+seed,50+seed,58+seed,50+seed,65+seed].join(", ")+". Find the mean and mode.",["Sum = "+(265+5*seed)+" (4).","Mean = "+(265+5*seed)+"/5 = "+(53+seed)+" (3).","Mode = "+(50+seed)+" (3)."],"Mean "+(53+seed)+"; mode "+(50+seed)+"." ))
    ];
  }
  function mathsP2(seed) {
    const p=3+(seed%4), q=4+((seed+1)%4), det=2*p-1, n=2+(seed%4), m=3+(seed%5);
    const x1=1+seed%3, y1=2+seed%4, x2=x1+3, y2=y1+2*m;
    return [
      question(1,part("(a)","A right-angled triangle has perpendicular sides "+p+" cm and "+q+" cm. Find its hypotenuse.",["c² = "+p+"² + "+q+"² = "+(p*p+q*q) +" (5).","c = √"+(p*p+q*q)+" (3).","c ≈ "+Math.sqrt(p*p+q*q).toFixed(2)+" cm (2)."],"√"+(p*p+q*q)+" cm."),part("(b)","Find the angle opposite the "+p+" cm side, correct to 1 decimal place.",["tan θ = "+p+"/"+q+" (4).","θ = tan⁻¹("+p+"/"+q+") (3).","θ ≈ "+(Math.atan(p/q)*180/Math.PI).toFixed(1)+"° (3)."],(Math.atan(p/q)*180/Math.PI).toFixed(1)+"°.")),
      question(2,part("(a)","Vectors a = ("+p+", "+q+") and b = ("+(seed%3+1)+", −2). Find 2a − b.",["2a = ("+(2*p)+", "+(2*q)+") (3).","2a−b = ("+(2*p-(seed%3+1))+", "+(2*q+2)+") (4).","State both components (3)."],"("+(2*p-(seed%3+1))+", "+(2*q+2)+")."),part("(b)","Find the magnitude of vector a = ("+p+", "+q+").",["|a| = √("+p+"² + "+q+"²) (4).","= √"+(p*p+q*q)+" (3).","≈ "+Math.sqrt(p*p+q*q).toFixed(2)+" (3)."],"√"+(p*p+q*q)+".")),
      question(3,part("(a)","For matrix A = [["+p+",1],[1,2]], find its determinant.",["det(A) = ad − bc (3).","= ("+p+" × 2) − (1 × 1) (4).","= "+det+" (3)."],String(det)+"."),part("(b)","Find the inverse of A = [["+p+",1],[1,2]].",["A⁻¹ = 1/det(A) [[d,−b],[−c,a]] (4).","= 1/"+det+" [[2,−1],[−1,"+p+"]] (4).","Determinant is non-zero, so inverse exists (2)."],"1/"+det+" [[2,−1],[−1,"+p+"]].")),
      question(4,part("(a)","Differentiate y = x³ − "+m+"x² + "+n+"x − 4.",["d(x³)/dx = 3x² (3).","d(−"+m+"x²)/dx = −"+(2*m)+"x (3).","d("+n+"x)/dx = "+n+"; constant differentiates to zero (4)."],"dy/dx = 3x² − "+(2*m)+"x + "+n+"."),part("(b)","Evaluate ∫(3x² − "+(2*m)+"x + "+n+") dx.",["∫3x² dx = x³ (3).","∫−"+(2*m)+"x dx = −"+m+"x² (3).","∫"+n+" dx = "+n+"x; include C (4)."],"x³ − "+m+"x² + "+n+"x + C.")),
      question(5,part("(a)","A straight line passes through ("+x1+", "+y1+") and ("+x2+", "+y2+"). Find its gradient.",["m = (y₂−y₁)/(x₂−x₁) (4).","= ("+y2+"−"+y1+")/("+x2+"−"+x1+") (3).","= "+m+" (3)."],String(m)+"."),part("(b)","Find the equation of the line through ("+x1+", "+y1+") with gradient "+m+".",["Use y−y₁=m(x−x₁) (4).","y−"+y1+" = "+m+"(x−"+x1+") (4).","Simplify (2).","y = "+m+"x + "+(y1-m*x1)+"."],"y = "+m+"x + "+(y1-m*x1)+"."))
    ];
  }
  function physicsP1(seed) {
    const u=2+seed%4,t=4+seed%3,a=2+seed%3,m=2+seed%4,F=20+seed*2,A=0.02;
    const v=u+a*t, s=u*t+0.5*a*t*t, pressure=F/A, heatMass=0.2+(seed%3)*0.1, dt=10+seed*5, heat=heatMass*4200*dt, arm=0.2+(seed%4)*0.1, moment=F*arm;
    return [
      question(1,part("(a)","A trolley starts at "+u+" m/s and accelerates uniformly at "+a+" m/s² for "+t+" s. Find its final velocity.",["v = u + at (4).","v = "+u+" + "+a+" × "+t+" (3).","v = "+v+" m/s (3)."],v+" m/s."),part("(b)","Calculate the distance travelled during the same interval.",["s = ut + ½at² (4).","s = "+u+"×"+t+" + ½×"+a+"×"+t+"² (4).","s = "+s+" m (2)."],s+" m.")),
      question(2,part("(a)","A resultant force of "+F+" N acts on a body of mass "+m+" kg. Calculate its acceleration.",["F = ma (4).","a = F/m = "+F+"/"+m+" (4).","a = "+(F/m).toFixed(2)+" m/s² (2)."],(F/m).toFixed(2)+" m/s²."),part("(b)","State Newton's second law and explain the meaning of the resultant force.",["Rate of change of momentum is proportional to resultant force (5).","For constant mass, F = ma (3).","Resultant force is the vector sum of all forces (2)."],"F = ma for constant mass; resultant force is the net force.")),
      question(3,part("(a)","A force of "+F+" N acts normally on an area of 0.02 m². Calculate the pressure.",["P = F/A (4).","P = "+F+"/0.02 (4).","P = "+pressure.toFixed(0)+" Pa (2)."],pressure.toFixed(0)+" Pa."),part("(b)","Explain why a sharp knife cuts more easily than a blunt knife when the same force is applied.",["Pressure = force/area (4).","Sharp edge has a smaller contact area (3).","Therefore it produces greater pressure (3)."],"Smaller contact area produces greater pressure.")),
      question(4,part("(a)","Calculate the heat required to raise "+heatMass+" kg of water by "+dt+" °C. Take c = 4,200 J kg⁻¹ K⁻¹.",["Q = mcΔT (4).","Q = "+heatMass+" × 4200 × "+dt+" (4).","Q = "+heat.toFixed(0)+" J (2)."],heat.toFixed(0)+" J."),part("(b)","Explain why convection occurs in a liquid when it is heated from below.",["Liquid near the heat source expands (3).","Its density decreases (3).","It rises while cooler, denser liquid sinks, forming convection currents (4)."],"Heating causes density differences that set up convection currents.")),
      question(5,part("(a)","A force of "+F+" N acts perpendicular to a pivot at a distance of "+arm+" m. Calculate its moment.",["Moment = force × perpendicular distance (4).","M = "+F+" × "+arm+" (4).","M = "+moment.toFixed(2)+" N m (2)."],moment.toFixed(2)+" N m."),part("(b)","State the principle of moments for a body in rotational equilibrium.",["Sum of clockwise moments equals sum of anticlockwise moments about the same point (7).","Net moment is zero (3)."],"Clockwise moments equal anticlockwise moments."))
    ];
  }
  function physicsP2(seed) {
    const f=200+seed*10, lambda=0.5+(seed%4)*0.1, speed=f*lambda, voltage=6+seed%5, resistance=2+seed%4, current=voltage/resistance, turns=500+seed*20, secondary=100+seed*10, vs=240*secondary/turns, initial=800+seed*20, halves=2+(seed%3), remaining=initial/Math.pow(2,halves);
    return [
      question(1,part("(a)","A wave has frequency "+f+" Hz and wavelength "+lambda.toFixed(1)+" m. Calculate its speed.",["v = fλ (4).","v = "+f+" × "+lambda.toFixed(1)+" (4).","v = "+speed.toFixed(1)+" m/s (2)."],speed.toFixed(1)+" m/s."),part("(b)","State two differences between transverse and longitudinal waves.",["Transverse vibrations are perpendicular to wave travel (5).","Longitudinal vibrations are parallel to wave travel (5)."],"Transverse: perpendicular; longitudinal: parallel.")),
      question(2,part("(a)","A "+voltage+" V supply is connected across a "+resistance+" Ω resistor. Calculate the current.",["V = IR (4).","I = V/R = "+voltage+"/"+resistance+" (4).","I = "+current.toFixed(2)+" A (2)."],current.toFixed(2)+" A."),part("(b)","Calculate the electrical power dissipated in the resistor.",["P = VI (4).","P = "+voltage+" × "+current.toFixed(2)+" (4).","P = "+(voltage*current).toFixed(2)+" W (2)."],(voltage*current).toFixed(2)+" W.")),
      question(3,part("(a)","A transformer has "+turns+" turns in its primary and "+secondary+" turns in its secondary. If the primary voltage is 240 V, calculate the secondary voltage.",["Vs/Vp = Ns/Np (4).","Vs = 240 × "+secondary+"/"+turns+" (4).","Vs = "+vs.toFixed(2)+" V (2)."],vs.toFixed(2)+" V."),part("(b)","State whether the transformer is step-up or step-down and give one reason.",["Secondary turns are fewer than primary turns (5).","Secondary voltage is lower than primary voltage (5)."],"Step-down transformer because Ns < Np.")),
      question(4,part("(a)","A radioactive sample has an initial count rate of "+initial+" counts/min. Its half-life is 4 hours. Find the count rate after "+(halves*4)+" hours.",["Number of half-lives = "+halves+" (3).","After each half-life the count rate halves (3).","Remaining = "+initial+"/2^"+halves+" = "+remaining+" counts/min (4)."],remaining+" counts/min."),part("(b)","State two properties of gamma radiation and one safety precaution when handling radioactive sources.",["Gamma is electromagnetic radiation with no charge (3).","It is highly penetrating and weakly ionising (4).","Use shielding, minimise exposure time or maximise distance (3)."],"Gamma is uncharged and highly penetrating; minimise exposure and use shielding."))
    ];
  }
  for (let year=2009; year<=2021; year++) {
    const seed=year-2009;
    const specs=[
      {subject:"Mathematics",paper:"Paper 1",id:"math-"+year+"-p1",duration:150,totalMarks:100,questions:mathsP1(seed),instructions:["Answer ALL questions.","Show all working clearly.","These are original KCSE-style practice questions, not official KNEC papers."]},
      {subject:"Mathematics",paper:"Paper 2",id:"math-"+year+"-p2",duration:150,totalMarks:100,questions:mathsP2(seed),instructions:["Answer ALL questions.","Give answers to a suitable degree of accuracy.","These are original KCSE-style practice questions, not official KNEC papers."]},
      {subject:"Physics",paper:"Paper 1",id:"phy-"+year+"-p1",duration:120,totalMarks:80,questions:physicsP1(seed).slice(0,4),instructions:["Answer ALL questions.","Use SI units and show calculations.","These are original KCSE-style practice questions, not official KNEC papers."]},
      {subject:"Physics",paper:"Paper 2",id:"phy-"+year+"-p2",duration:120,totalMarks:80,questions:physicsP2(seed),instructions:["Answer ALL questions.","Draw labelled diagrams where appropriate.","These are original KCSE-style practice questions, not official KNEC papers."]}
    ];
    specs.forEach(p=>{if(!has.has(p.id)){PAST_PAPER_QUIZZES.push({year,...p});has.add(p.id);}});
  }
})();