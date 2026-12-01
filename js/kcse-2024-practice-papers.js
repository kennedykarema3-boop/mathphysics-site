/* 2024 KCSE-reference practice pack: 17 Mathematics + 16 Physics papers.
   Original questions, independently written model schemes; not official KNEC papers.
   Maths: 121/1 or 121/2, 2h30, 100 marks, 16 compulsory + any 5 of 8.
   Physics: 232/1 or 232/2, 2h, 80 marks, Section A 25 + Section B 55, all compulsory. */
(function(){
"use strict";
const fmt=n=>Number.isInteger(n)?String(n):String(Number(n.toFixed(3)));
const primeFactors=n=>{const out=[];for(let p=2;p*p<=n;p++){let e=0;while(n%p===0){n/=p;e++;}if(e)out.push(p+(e>1?"^"+e:""));}if(n>1)out.push(String(n));return out.join(" × ");};
const part=(label,prompt,marks,scheme,answer,diagram)=>({label,prompt,marks,scheme,answer,diagram:diagram||null});
const question=(number,section,parts,optional)=>({number,section,marks:parts.reduce((s,p)=>s+p.marks,0),required:!optional,optional:!!optional,parts});
const svg=(s)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 180" role="img" style="max-width:560px;width:100%;height:auto;background:#fff;border:1px solid #ccd5df;border-radius:8px">'+s+'</svg>';
const diagrams={
 triangle:svg('<path d="M90 145L260 25L440 145Z" fill="none" stroke="#234" stroke-width="3"/><path d="M260 25V145" stroke="#2674a8" stroke-dasharray="5 4"/><text x="250" y="165">D</text><text x="70" y="160">A</text><text x="445" y="160">B</text><text x="270" y="20">C</text><text x="285" y="90">h</text>'),
 circle:svg('<circle cx="270" cy="90" r="65" fill="none" stroke="#234" stroke-width="3"/><path d="M270 90L335 90M270 90L220 48" stroke="#2674a8" stroke-width="3"/><circle cx="270" cy="90" r="3" fill="#234"/><text x="280" y="82">O</text><text x="300" y="108">r</text><text x="350" y="90">A</text>'),
 lens:svg('<path d="M20 90H540" stroke="#234" stroke-width="2"/><path d="M280 12Q225 90 280 168Q335 90 280 12" fill="#dff3ff" stroke="#2674a8" stroke-width="3"/><path d="M90 90V38M80 51L90 35L100 51" stroke="#c33" stroke-width="3" fill="none"/><path d="M90 38L280 38L450 145M90 38L280 90L450 145" stroke="#2674a8" fill="none" stroke-width="2"/><text x="55" y="25">Object</text><text x="300" y="25">Lens</text>'),
 wave:svg('<path d="M20 90H540" stroke="#234"/><path d="M20 90Q60 15 100 90T180 90T260 90T340 90T420 90T500 90T580 90" fill="none" stroke="#2674a8" stroke-width="3"/><path d="M100 35V145M260 35V145" stroke="#999" stroke-dasharray="4 4"/><text x="115" y="28">λ</text><text x="38" y="18">Crest</text>'),
 circuit:svg('<path d="M70 35H245M295 35H485V145H70V35" fill="none" stroke="#234" stroke-width="3"/><path d="M245 15V55M260 25V45" stroke="#2674a8" stroke-width="3"/><path d="M295 35L315 15L335 55L355 15L375 55L395 35" fill="none" stroke="#c33" stroke-width="3"/><text x="225" y="12">Cell</text><text x="320" y="12">R</text><circle cx="125" cy="145" r="12" fill="white" stroke="#2674a8" stroke-width="2"/><text x="120" y="150">A</text>'),
 field:svg('<rect x="45" y="28" width="105" height="120" fill="#f5dddd" stroke="#a44"/><rect x="410" y="28" width="105" height="120" fill="#dceaff" stroke="#357"/><text x="86" y="95" font-size="25">N</text><text x="451" y="95" font-size="25">S</text><path d="M150 45Q280 0 410 45M150 88H410M150 130Q280 175 410 130" fill="none" stroke="#2674a8" stroke-width="2"/><text x="220" y="20">Magnetic field lines</text>'),
 transformer:svg('<rect x="55" y="30" width="180" height="115" fill="#f8fafc" stroke="#234" stroke-width="3"/><rect x="325" y="30" width="180" height="115" fill="#f8fafc" stroke="#234" stroke-width="3"/><path d="M235 40H325M235 65H325M235 90H325M235 115H325" stroke="#2674a8" stroke-width="3"/><text x="90" y="92">Primary coil</text><text x="360" y="92">Secondary coil</text><text x="105" y="165">Np</text><text x="385" y="165">Ns</text>')
};
function mathPaper(seed,paperNo,index){
 const k=seed, A=2+k%7,B=3+k%5, C=4+k%6, d=2+k%4, x=3+k%5, y=2+k%4;
 const short=[];
 const add=(prompt,scheme,answer,marks=3,diagram=null)=>short.push(question(short.length+1,"I",[part("",prompt,marks,scheme,answer,diagram)],false));
 add("Without using a calculator, evaluate ("+(12+k%8)+" − "+(5+k%3)+")² − "+(3+k%4)+"².",["Evaluate the first bracket (1 mark).","Square and subtract accurately (2 marks)."],fmt((12+k%8- (5+k%3))**2-(3+k%4)**2));
 const factorN=84+6*(k%5), factorText=primeFactors(factorN);
 add("Express "+factorN+" as a product of its prime factors.",["Divide by prime factors systematically (2 marks).",factorN+" = "+factorText+" (1 mark)."],factorText);
 add("Divide KSh "+(840+40*k)+" in the ratio "+A+":"+B+". Find the larger share.",["Total ratio parts = "+(A+B)+" (1 mark).","One part = "+fmt((840+40*k)/(A+B))+" (1 mark).","Larger share = "+fmt((840+40*k)*Math.max(A,B)/(A+B))+" (1 mark)."],"Larger share = KSh "+fmt((840+40*k)*Math.max(A,B)/(A+B)));
 add("Solve the equation "+A+"(x − "+B+") = "+(A*(C-B))+".",["Divide by "+A+" (1 mark).","x − "+B+" = "+(C-B)+" (1 mark).","x = "+C+" (1 mark)."],"x = "+C);
 add("A shop reduces an item marked KSh "+(1500+100*k)+" by "+(5+k%6)+"%. Find the sale price.",["Discount = marked price × rate/100 (1 mark).","Discount = KSh "+fmt((1500+100*k)*(5+k%6)/100)+" (1 mark).","Sale price = KSh "+fmt((1500+100*k)*(1-(5+k%6)/100))+" (1 mark)."],"KSh "+fmt((1500+100*k)*(1-(5+k%6)/100)));
 add("Find the simple interest on KSh "+(4000+250*k)+" at "+(4+k%7)+"% per annum for "+(2+k%4)+" years.",["I = PRT/100 (1 mark).","Substitute correctly (1 mark).","I = KSh "+fmt((4000+250*k)*(4+k%7)*(2+k%4)/100)+" (1 mark)."],"KSh "+fmt((4000+250*k)*(4+k%7)*(2+k%4)/100));
 add("Solve "+(2+k%4)+"x − "+(3+k%5)+" = "+(13+2*k)+".",["Transpose constant (1 mark).","Divide by coefficient (1 mark).","x = "+fmt((16+2*k)/(2+k%4))+" (1 mark)."],"x = "+fmt((16+2*k)/(2+k%4)));
 add("Expand and simplify (x + "+A+")(x − "+B+").",["Multiply first and outer terms (1 mark).","Multiply inner and last terms (1 mark).","Collect terms: x² + "+(A-B)+"x − "+(A*B)+" (1 mark)."],"x² + "+(A-B)+"x − "+(A*B));
 add("Find the 8th term of an arithmetic progression with first term "+A+" and common difference "+d+".",["Tₙ = a + (n−1)d (1 mark).","T₈ = "+A+" + 7 × "+d+" (1 mark).","T₈ = "+(A+7*d)+" (1 mark)."],String(A+7*d));
 add("A rectangle has length "+(8+k%9)+" cm and width "+(4+k%6)+" cm. Find its area and perimeter.",["Area = lw = "+((8+k%9)*(4+k%6))+" cm² (1 mark).","Perimeter = 2(l+w) (1 mark).","Perimeter = "+(2*((8+k%9)+(4+k%6)))+" cm (1 mark)."],"Area "+((8+k%9)*(4+k%6))+" cm²; perimeter "+(2*((8+k%9)+(4+k%6)))+" cm");
 add("The mean of "+(5+k%4)+" values is "+(9+k%6)+". Find their total.",["Mean = total ÷ number (1 mark).","Total = mean × number (1 mark).","Total = "+((5+k%4)*(9+k%6))+" (1 mark)."],String((5+k%4)*(9+k%6)));
 add("A bag contains "+(3+k%4)+" red and "+(4+k%5)+" blue counters. Find the probability of selecting a red counter.",["Total counters = "+(7+k%4+k%5)+" (1 mark).","Favourable outcomes = "+(3+k%4)+" (1 mark).","Probability = "+(3+k%4)+"/"+(7+k%4+k%5)+" (1 mark)."],fmt((3+k%4)/(7+k%4+k%5)));
 add("A car travels "+(120+10*k)+" km in "+(2+k%5)+" hours. Calculate its average speed in km/h.",["Speed = distance/time (1 mark).","Substitute values (1 mark).","Speed = "+fmt((120+10*k)/(2+k%5))+" km/h (1 mark)."],fmt((120+10*k)/(2+k%5))+" km/h");
 add("Find each interior angle of a regular "+(5+k%6)+"-sided polygon.",["Sum = (n−2) × 180° (1 mark).","Divide by number of sides (1 mark).","Angle = "+fmt((5+k%6-2)*180/(5+k%6))+"° (1 mark)."],fmt((5+k%6-2)*180/(5+k%6))+"°");
 add("A map scale is 1:"+(10000*(1+k%4))+". Find the actual distance represented by "+(3+k%6)+" cm, in metres.",["Actual distance in cm = map distance × scale (1 mark).","Convert cm to m (1 mark).","Distance = "+(3+k%6)*10000*(1+k%4)/100+" m (1 mark)."],((3+k%6)*10000*(1+k%4)/100)+" m");
 add("A right-angled triangle has perpendicular sides "+(6+k%5)+" cm and "+(8+k%4)+" cm. Find the hypotenuse.",["Use c² = a² + b² (2 marks).","c = √("+((6+k%5)**2)+" + "+((8+k%4)**2)+") = "+fmt(Math.sqrt((6+k%5)**2+(8+k%4)**2))+" cm (3 marks)."],fmt(Math.sqrt((6+k%5)**2+(8+k%4)**2))+" cm",5,diagrams.triangle);
 const long=[];
 const push=(n,prompt,parts,diagram)=>long.push(question(n,"II",diagram?parts.map(p=>({...p,diagram})):parts,true));
 const p1=5000+500*(k%9), rate=5+k%6, years=2+k%3, amount=p1*(1+rate/100)**years;
 push(17,"A trader invests KSh "+p1+" at "+rate+"% compound interest per annum for "+years+" years. Calculate (a) the amount after "+years+" years, (b) the compound interest, and (c) the simple interest for the same period.",[
 part("(a)","Calculate the compound amount.",4,["A=P(1+r/100)^n (1 mark).","Substitute values (1 mark).","A = KSh "+fmt(amount)+" (2 marks)."],"KSh "+fmt(amount)),
 part("(b)","Find compound interest.",2,["CI=A−P (1 mark).","CI = KSh "+fmt(amount-p1)+" (1 mark)."],"KSh "+fmt(amount-p1)),
 part("(c)","Find simple interest.",4,["SI=PRT/100 (2 marks).","SI = KSh "+fmt(p1*rate*years/100)+" (2 marks)."],"KSh "+fmt(p1*rate*years/100))
 ]);
 const sx=2+k%5, sy=3+k%4;
 push(18,"Solve simultaneously: "+sx+"x + "+sy+"y = "+(sx*4+sy*2)+" and "+sy+"x − "+sx+"y = "+(sy*4-sx*2)+".",[
 part("(a)","Eliminate one variable by a valid method.",4,["Multiply equations to obtain equal coefficients (2 marks).","Add/subtract to eliminate one variable (2 marks)."],"Elimination gives x or y."),
 part("(b)","Find x and y.",4,["x = 4 (2 marks).","y = 2 (2 marks)."],"x=4, y=2."),
 part("(c)","Verify both values in the original equations.",2,["Both equations are satisfied (1 mark each)."],"Both equations are satisfied.")
 ]);
 const rad=7+k%5, h=12+k%7, vol=22/7*rad*rad*h;
 push(19,"A closed cylindrical tank has radius "+rad+" cm and height "+h+" cm. Use π=22/7.",[
 part("(a)","Calculate its volume.",4,["V=πr²h (1 mark).","Substitute (1 mark).","V = "+fmt(vol)+" cm³ (2 marks)."],fmt(vol)+" cm³"),
 part("(b)","Find its total surface area.",4,["TSA=2πr(h+r) (2 marks).","TSA = "+fmt(2*22/7*rad*(h+rad))+" cm² (2 marks)."],fmt(2*22/7*rad*(h+rad))+" cm²"),
 part("(c)","Express the capacity in litres.",2,["Divide cm³ by 1000 (1 mark).","Capacity = "+fmt(vol/1000)+" litres (1 mark)."],fmt(vol/1000)+" litres")
 ]);
 const m=2+k%6, n=3+k%5;
 push(20,"The points P(1,2) and Q("+(1+m)+","+(2+n)+") lie on a straight line.",[
 part("(a)","Find the gradient of PQ.",3,["m=(y₂−y₁)/(x₂−x₁) (1 mark).","Substitute coordinates (1 mark).","Gradient = "+fmt(n/m)+" (1 mark)."],fmt(n/m)),
 part("(b)","Find the equation of PQ in the form y=mx+c.",4,["Use y−y₁=m(x−x₁) (2 marks).","Substitute P and simplify (2 marks)."],"y = "+fmt(n/m)+"x + "+fmt(2- n/m)),
 part("(c)","Find the x-intercept.",3,["Set y=0 (1 mark).","Solve for x (2 marks)."],fmt(1-2*m/n))
 ]);
 const first=3+k%7,diff=2+k%5;
 push(21,"An arithmetic progression has first term "+first+" and common difference "+diff+".",[
 part("(a)","Find the 15th term.",3,["Tₙ=a+(n−1)d (1 mark).","T₁₅="+first+"+14×"+diff+" (1 mark).","T₁₅="+(first+14*diff)+" (1 mark)."],String(first+14*diff)),
 part("(b)","Find the sum of the first 15 terms.",4,["Sₙ=n/2[2a+(n−1)d] (2 marks).","Substitute and evaluate (2 marks)."],String(15/2*(2*first+14*diff))),
 part("(c)","Determine whether "+(first+29*diff)+" is a term and state its position.",3,["Solve a+(n−1)d=value (2 marks).","n=30 (1 mark)."],"30th term")
 ]);
 push(22,"A sector of a circle has radius "+(7+k%6)+" cm and angle "+(40+10*(k%8))+"°. Use π=22/7.",[
 part("(a)","Calculate the arc length.",3,["L=θ/360×2πr (1 mark).","Substitute (1 mark).","Correct arc length (1 mark)."],fmt((40+10*(k%8))/360*2*22/7*(7+k%6))+" cm"),
 part("(b)","Calculate the area of the sector.",4,["A=θ/360×πr² (2 marks).","Substitute and evaluate (2 marks)."],fmt((40+10*(k%8))/360*22/7*(7+k%6)**2)+" cm²"),
 part("(c)","Find the perimeter of the sector.",3,["Perimeter=2r+arc length (2 marks).","Correct value (1 mark)."],fmt(2*(7+k%6)+(40+10*(k%8))/360*2*22/7*(7+k%6))+" cm")
 ],diagrams.circle);
 const aa=2+k%5, bb=3+k%4;
 push(23,"A quadratic function is f(x)=x²−"+(aa+bb)+"x+"+(aa*bb)+".",[
 part("(a)","Factorise f(x).",3,["Identify factors (1 mark).","f(x)=(x−"+aa+")(x−"+bb+") (2 marks)."],"(x−"+aa+")(x−"+bb+")"),
 part("(b)","Solve f(x)=0.",3,["Set each factor to zero (1 mark).","x="+aa+" or x="+bb+" (2 marks)."],"x="+aa+" or x="+bb),
 part("(c)","Find the coordinates of the turning point.",4,["x-coordinate = −b/2a = "+fmt((aa+bb)/2)+" (2 marks).","Substitute to find y-coordinate (2 marks)."],"Turning point ("+fmt((aa+bb)/2)+", "+fmt(-((aa-bb)**2)/4)+")")
 ]);
 push(24,"A right-angled triangular prism has triangular cross-section with perpendicular sides "+(6+k%5)+" cm and "+(8+k%4)+" cm. Its length is "+(10+k%6)+" cm.",[
 part("(a)","Calculate the area of the triangular cross-section.",3,["Area=½bh (1 mark).","Substitute (1 mark).","Correct area (1 mark)."],fmt(.5*(6+k%5)*(8+k%4))+" cm²"),
 part("(b)","Calculate the volume of the prism.",3,["V=area×length (1 mark).","Substitute (1 mark).","Correct volume (1 mark)."],fmt(.5*(6+k%5)*(8+k%4)*(10+k%6))+" cm³"),
 part("(c)","Find the length of the hypotenuse of the triangular cross-section.",4,["Apply Pythagoras (2 marks).","Substitute and evaluate (2 marks)."],fmt(Math.sqrt((6+k%5)**2+(8+k%4)**2))+" cm")
 ],diagrams.triangle);
 const qI=short; qI[15].marks=5; qI[15].parts[0].marks=5;
 const questions=qI.concat(long);
 return {id:"kcse24-math-"+String(index).padStart(2,"0"),subject:"Mathematics",paper:"2024-format Paper "+paperNo+" — Set "+String(index).padStart(2,"0"),paperNumber:paperNo,year:"2024-format practice",duration:150,totalMarks:100,choiceCount:5,sectionInstructions:["SECTION I (50 marks): Answer ALL questions 1–16. This section is compulsory.","SECTION II (50 marks): Answer ANY FIVE questions from Questions 17–24. Each question carries 10 marks.","Show all working. Marks may be awarded for correct method even where the final answer is incorrect."],instructions:["Mathematics Paper "+paperNo+" — 2½ hours — 100 marks.","Answer all Section I questions and any five Section II questions.","Use non-programmable calculator and mathematical tables where appropriate.","Original KCSE-style practice; not an official KNEC question paper."],questions};
}
function physicsPaper(seed,paperNo,index){
 const k=seed, isOne=paperNo===1;
 const short=isOne?[
 ["Define density and state its SI unit.",["Mass per unit volume (1).","kg m⁻³ (1)."],"Mass per unit volume; kg m⁻³."],
 ["State Newton's second law of motion.",["Rate of change of momentum is proportional to resultant force and occurs in its direction (2)."],"Rate of change of momentum is proportional to resultant force."],
 ["Distinguish between mass and weight.",["Mass is amount of matter and measured in kg (1).","Weight is gravitational force measured in N (1)."],"Mass is scalar/inertial quantity; weight is gravitational force."],
 ["State the principle of moments.",["For a body in equilibrium, sum of clockwise moments equals sum of anticlockwise moments about the same point (2)."],"Clockwise moments equal anticlockwise moments."],
 ["Define specific heat capacity.",["Heat required to raise temperature of 1 kg by 1 K (2)."],"Heat required to raise 1 kg by 1 K."],
 ["Give one reason why gaps are left between railway lines.",["Allow expansion in hot weather and prevent buckling (2)."],"To allow thermal expansion."],
 ["State two factors affecting pressure in a liquid.",["Depth below surface (1).","Density of liquid / gravitational field strength (1)."],"Depth and liquid density."],
 ["A force of "+(10+k%8)+" N acts on an area of "+(2+k%4)+" m². Calculate pressure.",["P=F/A (1).","P="+fmt((10+k%8)/(2+k%4))+" Pa (1)."],fmt((10+k%8)/(2+k%4))+" Pa"],
 ["State the function of a lubricant in a machine.",["Reduces friction/wear and heat generation (2)."],"Reduces friction and wear."],
 ["A body travels "+(60+5*k)+" m in "+(5+k%6)+" s. Find its average speed.",["v=s/t (1).","v="+fmt((60+5*k)/(5+k%6))+" m/s (1)."],fmt((60+5*k)/(5+k%6))+" m/s"],
 ["What is meant by latent heat of fusion?",["Heat required to change unit mass from solid to liquid without temperature change (2)."],"Heat to change unit mass from solid to liquid at constant temperature."],
 ["State the energy changes in a falling object, neglecting air resistance.",["Gravitational potential energy decreases (1).","Kinetic energy increases (1)."],"GPE changes into kinetic energy."],
 ["A spring extends by "+(2+k%4)+" cm under a force of "+(4+2*(k%5))+" N. Find its spring constant.",["Convert extension to metres (1).","k=F/x="+fmt((4+2*(k%5))/(.02+.01*(k%4)))+" N/m (1)."],fmt((4+2*(k%5))/(.02+.01*(k%4)))+" N/m"]
 ]:[
 ["Define electric current and state its SI unit.",["Rate of flow of electric charge (1).","Ampere (1)."],"Rate of flow of charge; ampere."],
 ["State Ohm's law.",["At constant temperature, current through a conductor is directly proportional to p.d. across it (2)."],"V=IR at constant temperature."],
 ["A charge of "+(20+2*k)+" C flows in "+(4+k%5)+" s. Find current.",["I=Q/t (1).","I="+fmt((20+2*k)/(4+k%5))+" A (1)."],fmt((20+2*k)/(4+k%5))+" A"],
 ["Distinguish between transverse and longitudinal waves.",["Transverse: vibrations perpendicular to propagation (1).","Longitudinal: vibrations parallel to propagation (1)."],"Perpendicular versus parallel vibrations."],
 ["State the two laws of reflection.",["Angle of incidence equals angle of reflection (1).","Incident ray, reflected ray and normal lie in one plane (1)."],"The two laws of reflection."],
 ["Define electromagnetic induction.",["Induced e.m.f. produced by change in magnetic flux linkage (2)."],"Induced e.m.f. due to changing flux linkage."],
 ["State one use of a convex lens.",["Magnifying glass, camera, projector, spectacles (2)."],"Any valid application."],
 ["A wave has frequency "+(2+k%6)+" Hz and wavelength "+fmt(.25+.1*(k%5))+" m. Find its speed.",["v=fλ (1).","v="+fmt((2+k%6)*(.25+.1*(k%5)))+" m/s (1)."],fmt((2+k%6)*(.25+.1*(k%5)))+" m/s"],
 ["What is the function of a fuse in an electrical circuit?",["Melts when excessive current flows (1).","Breaks circuit to protect wiring/appliances (1)."],"Disconnects circuit during overcurrent."],
 ["State one property of electromagnetic waves.",["Transverse; travel in vacuum at c; carry energy; no medium required (2)."],"Any valid property."],
 ["What is meant by half-life of a radioactive substance?",["Time for half the undecayed nuclei/activity to remain (2)."],"Time for half the nuclei/activity to decay/remain."],
 ["Name the majority charge carriers in p-type and n-type semiconductors.",["Holes in p-type (1).","Electrons in n-type (1)."],"Holes; electrons."],
 ["State one safety precaution when handling radioactive sources.",["Use tongs, shielding, distance, minimise exposure time or wear dosimeter (2)."],"Any valid radiation safety precaution."]
 ];
 const A=short.map((v,i)=>question(i+1,"A",[part("",v[0],i===12?1:2,v[1],v[2])],false));
 const structured=[];
 function addQ(num,prompt,parts,diagram){structured.push(question(num,"B",parts.map(p=>part(p[0],p[1],p[2],p[3],p[4],diagram||p[5])),false));}
 if(isOne){
  const mass=2+k%5, u=2+k%4, v=u+4+k%5, time=2+k%4, acc=(v-u)/time, dist=(u+v)*time/2;
  addQ(14,"A trolley of mass "+mass+" kg accelerates uniformly from "+u+" m/s to "+v+" m/s in "+time+" s.",[
   ["(a)","Calculate its acceleration.",3,["a=(v−u)/t (1 mark).","Substitute values (1 mark).","a="+fmt(acc)+" m/s² (1 mark)."],fmt(acc)+" m/s²"],
   ["(b)","Calculate the distance travelled during this time.",4,["s=(u+v)t/2 (2 marks).","s="+fmt(dist)+" m (2 marks)."],fmt(dist)+" m"],
   ["(c)","Determine the resultant force on the trolley.",4,["F=ma (2 marks).","F="+fmt(mass*acc)+" N (2 marks)."],fmt(mass*acc)+" N"]
  ]);
  const force=12+2*(k%8), displacement=5+k%7, seconds=2+k%4;
  addQ(15,"A constant force of "+force+" N moves a load through "+displacement+" m in "+seconds+" s.",[
   ["(a)","Calculate the work done.",4,["W=Fs (2 marks).","W="+(force*displacement)+" J (2 marks)."],(force*displacement)+" J"],
   ["(b)","Calculate the average power.",3,["P=W/t (1 mark).","P="+fmt(force*displacement/seconds)+" W (2 marks)."],fmt(force*displacement/seconds)+" W"],
   ["(c)","State the principle of conservation of energy.",4,["Energy cannot be created or destroyed (2 marks).","It changes from one form to another; total energy remains constant in an isolated system (2 marks)."],"Total energy remains constant." ]
  ]);
  const water=.5+.25*(k%5), rise=10+5*(k%6), heat=water*4200*rise;
  addQ(16,"A "+water+" kg sample of water is heated through "+rise+" °C. Take specific heat capacity as 4,200 J kg⁻¹ K⁻¹.",[
   ["(a)","Calculate the heat gained.",4,["Q=mcΔT (2 marks).","Q="+fmt(heat)+" J (2 marks)."],fmt(heat)+" J"],
   ["(b)","If the heater is 80% efficient, calculate the electrical energy supplied.",4,["Efficiency=useful/input (2 marks).","Input="+fmt(heat/.8)+" J (2 marks)."],fmt(heat/.8)+" J"],
   ["(c)","Explain why the temperature remains constant while a pure substance boils.",3,["Energy is used to overcome intermolecular forces/change state (2 marks).","No increase in average kinetic energy (1 mark)."],"Latent heat changes state rather than raising temperature."]
  ]);
  const rho=1000+100*(k%5), depth=2+k%4, area=.02+.01*(k%4), pressure=rho*10*depth, thrust=pressure*area;
  addQ(17,"A horizontal surface of area "+area+" m² is at a depth of "+depth+" m in a liquid of density "+rho+" kg/m³. Take g=10 N/kg.",[
   ["(a)","Calculate the liquid pressure at the surface.",4,["P=ρgh (2 marks).","P="+fmt(pressure)+" Pa (2 marks)."],fmt(pressure)+" Pa"],
   ["(b)","Calculate the thrust on the surface.",4,["F=PA (2 marks).","F="+fmt(thrust)+" N (2 marks)."],fmt(thrust)+" N"],
   ["(c)","State one factor other than depth that affects liquid pressure.",3,["Density of liquid or gravitational field strength (3 marks)."],"Density or gravitational field strength."]
  ]);
  addQ(18,"A simple machine lifts a load of "+(200+20*k)+" N through "+(1+k%4)+" m when an effort of "+(80+10*(k%5))+" N moves "+(20*(1+k%4))+" m.",[
   ["(a)","Calculate mechanical advantage.",3,["MA=load/effort (1 mark).","Correct substitution and answer (2 marks)."],fmt((200+20*k)/(80+10*(k%5)))],
   ["(b)","Calculate velocity ratio.",3,["VR=distance moved by effort/distance moved by load (2 marks).","Correct value (1 mark)."],fmt(20)],
   ["(c)","Calculate efficiency.",5,["η=MA/VR×100% (2 marks).","Substitute MA and VR=20 (1 mark).","Correct percentage (2 marks)."],fmt(((200+20*k)/(80+10*(k%5)))/20*100)+"%"]
  ]);
 }else{
  const f=2+k%5, wavelength=.4+.2*(k%4), speed=f*wavelength;
  const objectDistance=20+k%8, focalLength=10+k%4, lensImageDistance=focalLength*objectDistance/(objectDistance-focalLength);
  addQ(14,"A progressive wave has frequency "+f+" Hz and wavelength "+wavelength+" m.",[
   ["(a)","Calculate wave speed.",3,["v=fλ (1 mark).","Substitute (1 mark).","v="+fmt(speed)+" m/s (1 mark)."],fmt(speed)+" m/s",diagrams.wave],
   ["(b)","Find the period.",3,["T=1/f (1 mark).","T="+fmt(1/f)+" s (2 marks)."],fmt(1/f)+" s"],
   ["(c)","Calculate the distance travelled in 5 seconds.",5,["s=vt (2 marks).","s="+fmt(speed*5)+" m (3 marks)."],fmt(speed*5)+" m"]
  ]);
  const resistance=3+k%7, current=2+k%4, voltage=resistance*current;
  addQ(15,"A resistor of "+resistance+" Ω is connected to a "+voltage+" V supply.",[
   ["(a)","Calculate the current.",3,["I=V/R (1 mark).","I="+current+" A (2 marks)."],current+" A",diagrams.circuit],
   ["(b)","Calculate the electrical energy converted in 60 s.",4,["P=VI (2 marks).","E=Pt (2 marks)."],fmt(voltage*current*60)+" J"],
   ["(c)","State how an ammeter and voltmeter are connected.",4,["Ammeter in series (2 marks).","Voltmeter in parallel (2 marks)."],"Ammeter series; voltmeter parallel."]
  ]);
  const np=800, ns=200, vp=240;
  addQ(16,"A transformer has "+np+" turns in its primary coil and "+ns+" turns in its secondary coil. The primary voltage is "+vp+" V.",[
   ["(a)","Calculate the secondary voltage.",4,["Vs/Vp=Ns/Np (2 marks).","Vs="+fmt(vp*ns/np)+" V (2 marks)."],fmt(vp*ns/np)+" V",diagrams.transformer],
   ["(b)","State whether it is step-up or step-down.",3,["Ns is less than Np (1 mark).","Step-down transformer (2 marks)."],"Step-down."],
   ["(c)","Give two ways of reducing energy losses in a transformer.",4,["Laminated soft-iron core reduces eddy currents (2 marks).","Thick low-resistance windings / soft iron core reduces heating and hysteresis (2 marks)."],"Use laminated core and low-resistance windings."]
  ]);
  addQ(17,"An object is placed "+objectDistance+" cm from a converging lens of focal length "+focalLength+" cm.",[
   ["(a)","Use the lens formula to calculate image distance.",5,["Use 1/f=1/u+1/v with a consistent sign convention (2 marks).","Substitute f="+focalLength+" cm and u="+objectDistance+" cm (1 mark).","v=fu/(u−f)="+fmt(lensImageDistance)+" cm (2 marks)."],fmt(lensImageDistance)+" cm; real image.",diagrams.lens],
   ["(b)","For an object placed beyond 2F, state two characteristics of the image formed.",3,["Real (1 mark).","Inverted and diminished (2 marks)."],"Real, inverted and diminished."],
   ["(c)","Name one application of a converging lens.",3,["Camera, projector, magnifying glass or spectacles (3 marks)."],"Any valid application."]
  ]);
  addQ(18,"A radioactive sample has an initial activity of "+(800+100*(k%5))+" counts per second and a half-life of 6 hours.",[
   ["(a)","Find the activity after 18 hours.",4,["Number of half-lives=18/6=3 (2 marks).","Activity=initial/2³ (1 mark).","Correct activity (1 mark)."],fmt((800+100*(k%5))/8)+" counts/s"],
   ["(b)","Explain why radioactive decay is described as random.",3,["It is impossible to predict which nucleus decays or exactly when (3 marks)."],"Individual decay events are unpredictable."],
   ["(c)","State two precautions when handling radioactive sources.",4,["Use tongs / remote handling (2 marks).","Use shielding / minimise exposure time / maximise distance (2 marks)."],"Use tongs and shielding; minimise exposure."]
  ]);
 }
 const questions=A.concat(structured);
 return {id:"kcse24-physics-"+String(index).padStart(2,"0"),subject:"Physics",paper:"2024-format Paper "+paperNo+" — Set "+String(index).padStart(2,"0"),paperNumber:paperNo,year:"2024-format practice",duration:120,totalMarks:80,sectionInstructions:["SECTION A (25 marks): Answer ALL 13 compulsory short-answer questions.","SECTION B (55 marks): Answer ALL five compulsory structured questions, Questions 14–18.","Show formula, substitution, answer and SI unit in numerical questions."],instructions:["Physics Paper "+paperNo+" — 2 hours — 80 marks.","Answer all questions in Sections A and B.","Take g = 10 N/kg unless otherwise stated. Use SI units.","Original KCSE-style practice; not an official KNEC question paper."],questions};
}
const pack=[];
for(let i=1;i<=17;i++){const paperNo=i%2===1?1:2;pack.push(mathPaper(20+i,paperNo,i));}
for(let i=1;i<=16;i++){const paperNo=i%2===1?1:2;pack.push(physicsPaper(40+i,paperNo,i));}
const current=window.EXAM_PAPERS||[];
window.EXAM_PAPERS=current.concat(pack);
window.KCSE_2024_PRACTICE_PAPERS=pack;

/* The preceding 2025 pack builds the paper cards before this script runs.
   Append the 2024 cards to those groups so the new papers are actually selectable. */
const paperGrid=document.querySelector("#paper-buttons")||document.querySelector(".exam-grid");
if(paperGrid){
 for(const p of pack){
  let subjectGroup=Array.from(paperGrid.querySelectorAll(".exam-subject-group")).find(el=>(el.querySelector("h3")?.textContent||"").startsWith(p.subject));
  if(!subjectGroup){
   subjectGroup=document.createElement("section");subjectGroup.className="exam-subject-group";
   const heading=document.createElement("h3");heading.textContent=p.subject+" — 0 papers";subjectGroup.appendChild(heading);paperGrid.appendChild(subjectGroup);
  }
  let paperGroup=Array.from(subjectGroup.querySelectorAll(".exam-paper-group")).find(el=>(el.querySelector("h4")?.textContent||"").startsWith("Paper "+p.paperNumber+" "));
  if(!paperGroup){
   paperGroup=document.createElement("div");paperGroup.className="exam-paper-group";
   const heading=document.createElement("h4");heading.textContent="Paper "+p.paperNumber+" (0 papers)";paperGroup.appendChild(heading);
   const list=document.createElement("div");list.className="exam-grid exam-grid-expanded";paperGroup.appendChild(list);subjectGroup.appendChild(paperGroup);
  }
  const list=paperGroup.querySelector(".exam-grid-expanded");
  const button=document.createElement("button");button.type="button";button.className="exam-choice";
  button.dataset.paper=p.id;button.dataset.subject=p.subject;button.dataset.paperNumber=String(p.paperNumber);
  const title=document.createElement("b");title.textContent=p.paper;
  const meta=document.createElement("span");
  meta.textContent=(p.duration===150?"2 hours 30 minutes":"2 hours")+" · "+p.totalMarks+" marks · "+p.questions.length+" questions"+(p.choiceCount?" listed · answer 21":" · answer all");
  button.append(title,meta);list.appendChild(button);
 }
 for(const subjectGroup of paperGrid.querySelectorAll(".exam-subject-group")){
  const subject=(subjectGroup.querySelector("h3")?.textContent||"").split(" — ")[0];
  const subjectCount=subjectGroup.querySelectorAll("button[data-paper]").length;
  subjectGroup.querySelector("h3").textContent=subject+" — "+subjectCount+" papers";
  for(const paperGroup of subjectGroup.querySelectorAll(".exam-paper-group")){
   const paperMatch=(paperGroup.querySelector("h4")?.textContent||"").match(/Paper (\d+)/);
   if(paperMatch)paperGroup.querySelector("h4").textContent="Paper "+paperMatch[1]+" ("+paperGroup.querySelectorAll("button[data-paper]").length+" papers)";
  }
 }
}
window.MPH_PAPER_GENERATORS={mathPaper:mathPaper,physicsPaper:physicsPaper};

})();