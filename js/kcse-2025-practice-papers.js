/* Ten additional KCSE-2025-format practice papers per subject (five per theory paper).
   Original questions; the 2025 KNEC structure is used as a reference, not copied. */
(function(){
"use strict";
const $=(n)=>String(n), f=n=>Number.isInteger(n)?String(n):String(Number(n.toFixed(2)));
const part=(label,prompt,marks,scheme,answer,diagram)=>({label,prompt,marks,scheme,answer,diagram:diagram||null});
const q=(number,section,parts,optional)=>({number,section,marks:parts.reduce((s,p)=>s+p.marks,0),required:!optional,optional:!!optional,parts});
const svg=(body)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 190" role="img" style="width:100%;max-width:600px;height:auto;background:#fff;border:1px solid #ccd5df;border-radius:8px">'+body+'</svg>';
const diagrams={
 lever:svg('<path d="M65 145H535" stroke="#263b53" stroke-width="3"/><path d="M300 145L270 175H330Z" fill="#dce8f5" stroke="#263b53" stroke-width="2"/><path d="M130 145V55M120 67L130 52L140 67" stroke="#c33" stroke-width="3" fill="none"/><path d="M450 145V35M440 47L450 32L460 47" stroke="#1769aa" stroke-width="3" fill="none"/><text x="95" y="35">Load</text><text x="425" y="20">Effort</text><text x="280" y="188">Pivot</text>'),
 lens:svg('<path d="M25 95H575" stroke="#263b53" stroke-width="2"/><path d="M300 15Q250 95 300 175Q350 95 300 15" fill="#d5efff" stroke="#1769aa" stroke-width="3"/><path d="M95 95V35M85 48L95 32L105 48" stroke="#c33" stroke-width="3" fill="none"/><path d="M95 35L300 35L490 145" stroke="#1769aa" stroke-width="2" fill="none"/><text x="60" y="20">Object</text><text x="315" y="22">Convex lens</text><text x="490" y="165">Image</text>'),
 wave:svg('<path d="M20 95H580" stroke="#263b53"/><path d="M20 95Q60 15 100 95T180 95T260 95T340 95T420 95T500 95T580 95" fill="none" stroke="#1769aa" stroke-width="3"/><path d="M100 28V95M260 28V95" stroke="#c33" stroke-dasharray="4 3"/><text x="120" y="22">Wavelength</text><text x="8" y="115">Equilibrium</text>'),
 circuit:svg('<path d="M80 45H230M280 45H510V150H80V45" fill="none" stroke="#263b53" stroke-width="3"/><path d="M230 25V65M245 33V57" stroke="#1769aa" stroke-width="3"/><path d="M280 45L300 25L320 65L340 25L360 65L380 45" fill="none" stroke="#c33" stroke-width="3"/><circle cx="125" cy="150" r="11" fill="white" stroke="#1769aa" stroke-width="2"/><text x="215" y="18">Cell</text><text x="300" y="18">Resistor</text><text x="110" y="178">A</text>'),
 magnet:svg('<rect x="55" y="35" width="115" height="120" fill="#f5dada" stroke="#a44"/><rect x="430" y="35" width="115" height="120" fill="#dceaff" stroke="#357"/><text x="100" y="105" font-size="26">N</text><text x="475" y="105" font-size="26">S</text><path d="M170 55Q300 0 430 55M170 95H430M170 135Q300 190 430 135" stroke="#1769aa" fill="none" stroke-width="2"/><text x="235" y="22">Field lines</text>'),
 ray:svg('<path d="M30 130H570" stroke="#263b53" stroke-width="2"/><path d="M300 25V165" stroke="#1769aa" stroke-width="5"/><path d="M80 30L300 95L500 30" fill="none" stroke="#c33" stroke-width="3"/><path d="M80 30L300 95L500 150" fill="none" stroke="#1769aa" stroke-width="3"/><text x="315" y="45">Mirror</text><text x="40" y="20">Incident ray</text><text x="485" y="20">Reflected ray</text>'),
 transformer:svg('<rect x="55" y="38" width="175" height="105" fill="#f5f7fa" stroke="#263b53" stroke-width="2"/><rect x="370" y="38" width="175" height="105" fill="#f5f7fa" stroke="#263b53" stroke-width="2"/><path d="M230 90H370" stroke="#1769aa" stroke-width="4"/><path d="M90 50Q60 90 90 130M110 50Q80 90 110 130M130 50Q100 90 130 130M150 50Q120 90 150 130M170 50Q140 90 170 130" fill="none" stroke="#c33" stroke-width="3"/><path d="M410 50Q380 90 410 130M450 50Q420 90 450 130" fill="none" stroke="#1769aa" stroke-width="3"/><text x="85" y="25">Primary coil</text><text x="390" y="25">Secondary coil</text><text x="260" y="75">Core</text>'),
 triangle:svg('<path d="M120 150H440V40Z" fill="#eaf3fb" stroke="#1769aa" stroke-width="3"/><path d="M420 150V130H440" fill="none" stroke="#c33" stroke-width="2"/><text x="250" y="172">base</text><text x="70" y="90">height</text><text x="445" y="95">hypotenuse</text>'),
 circle:svg('<circle cx="300" cy="95" r="65" fill="#edf5ff" stroke="#1769aa" stroke-width="3"/><path d="M300 95H365M300 95V30" stroke="#c33" stroke-width="2"/><circle cx="300" cy="95" r="3" fill="#263b53"/><text x="305" y="88">C</text><text x="330" y="85">r</text><text x="370" y="30">radius</text>'),
 cylinder:svg('<ellipse cx="300" cy="40" rx="100" ry="25" fill="#eaf3fb" stroke="#1769aa" stroke-width="2"/><path d="M200 40V145M400 40V145" stroke="#1769aa" stroke-width="3"/><path d="M200 145Q300 195 400 145" fill="none" stroke="#1769aa" stroke-width="3"/><ellipse cx="300" cy="145" rx="100" ry="25" fill="none" stroke="#1769aa" stroke-width="2"/><path d="M300 40V145" stroke="#c33" stroke-dasharray="4 3"/><text x="310" y="95">h</text><text x="320" y="35">r</text>'),
 vernier:svg('<path d="M60 45H490M60 70H490" stroke="#263b53" stroke-width="3"/><path d="M90 35V80M130 35V80M170 35V80M210 35V80M250 35V80M290 35V80M330 35V80M370 35V80M410 35V80" stroke="#1769aa" stroke-width="2"/><path d="M180 110H520M180 95V125M210 95V125M240 95V125M270 95V125M300 95V125M330 95V125M360 95V125M390 95V125M420 95V125M450 95V125" stroke="#c33" stroke-width="2"/><text x="60" y="20">Main scale</text><text x="180" y="155">Vernier scale (schematic)</text>')
};
function mathShort(seed,paperNo){
 const n=seed*3+paperNo, a=2+n%7,b=3+n%5;
 const bank=[
  ()=>[part("(a)","Without using a calculator, evaluate "+(1+n%4)+"/"+(2+n%5)+" + "+(2+n%3)+"/"+(3+n%4)+".",3,["Find a common denominator (1).","Add the fractions correctly (1).","Give the answer in its simplest form (1)."],"Simplify the resulting fraction.")],
  ()=>[part("(a)","A worker earns KSh "+(180+10*n)+" per hour. The hourly rate is increased in the ratio "+(7+n%3)+":"+(6+n%3)+". Find the new hourly rate.",3,["Identify the multiplier from the ratio (1).","Multiply the old rate by the correct factor (1).","State the new rate in KSh (1)."],"New rate = old rate × new:old ratio.")],
  ()=>[part("(a)","Solve for x: "+a+"(x − "+b+") = "+(a*(b+4))+".",3,["Expand the bracket (1).","Collect terms and divide by the coefficient of x (1).","State x (1)."],"x = "+(b+4)+".")],
  ()=>[part("(a)","A shop gives a discount of "+(5+n%16)+"% on an item marked KSh "+(900+25*n)+". Calculate the discount and sale price.",3,["Discount = rate/100 × marked price (1).","Calculate discount (1).","Subtract from marked price (1)."],"Calculate the stated percentage of the marked price and subtract it.")],
  ()=>[part("(a)","Find the gradient of the line joining A( "+(1+n%4)+", "+(2+n%5)+") and B("+(5+n%4)+", "+(8+n%5)+").",3,["Use m=(y₂−y₁)/(x₂−x₁) (1).","Substitute coordinates (1).","Evaluate gradient (1)."],"Gradient = change in y ÷ change in x.")],
  ()=>[part("(a)","A regular polygon has an exterior angle of "+[24,30,40,45,60,72,90,120][n%8]+"°. Find the number of sides.",3,["Sum of exterior angles = 360° (1).","Divide 360° by the exterior angle (1).","State the number of sides (1)."],"Number of sides = 360° ÷ exterior angle.")],
  ()=>[part("(a)","The first four values are "+(4+n%5)+", "+(6+n%5)+", "+(8+n%5)+" and x. If their mean is "+(7+n%5)+", find x.",3,["Use mean = sum ÷ number (1).","Find the required total (1).","Subtract known values to obtain x (1)."],"x = 4 × mean − sum of the three known values.")],
  ()=>[part("(a)","A bag contains "+(3+n%4)+" red and "+(4+n%5)+" blue counters. One counter is selected at random. Find the probability that it is red.",3,["Find total number of counters (1).","Identify favourable outcomes (1).","Write probability in simplest form (1)."],"Probability = red counters ÷ total counters.")]
 ];
 return bank[(seed+paperNo)%bank.length]();
}
function mathLong(seed,paperNo,index){
 const n=seed*5+paperNo*7+index, a=2+n%6,b=3+n%5,r1=2+n%4,r2=3+n%4;
 const templates=paperNo===1?[
  ()=>({prompt:"A trader buys "+(30+n%20)+" cartons at KSh "+(500+20*n)+" each. He sells "+(20+n%10)+" cartons at KSh "+(650+10*n)+" each and the remainder at KSh "+(480+10*n)+" each.",parts:[
   part("(a)","Calculate the total buying cost.",2,["Multiply number of cartons by cost per carton (2)."],"Quantity × buying price."),
   part("(b)","Calculate the total sales revenue.",3,["Calculate revenue from first group (1).","Calculate revenue from remaining group (1).","Add both amounts (1)."],"Add the two sales amounts."),
   part("(c)","Determine the profit or loss.",2,["Subtract buying cost from sales revenue (2)."],"Sales revenue − buying cost."),
   part("(d)","Express the profit or loss as a percentage of the buying cost.",3,["Use profit/loss ÷ cost × 100 (1).","Substitute values (1).","State percentage and whether profit or loss (1)."],"Percentage = absolute profit/loss ÷ cost × 100.")
  ]}),
  ()=>({prompt:"A sum of KSh "+(8000+500*n)+" is invested at "+(5+n%6)+"% compound interest per annum for "+(2+n%3)+" years.",parts:[
   part("(a)","Write the formula for compound amount.",2,["A=P(1+r/100)^t (2)."],"A=P(1+r/100)^t."),
   part("(b)","Calculate the amount after the stated period.",3,["Substitute P, r and t (1).","Evaluate the multiplier (1).","Give amount to 2 decimal places (1)."],"Substitute the values in the compound amount formula."),
   part("(c)","Find the compound interest earned.",2,["Subtract principal from amount (2)."],"Interest = amount − principal."),
   part("(d)","Calculate the simple interest that would have been earned at the same rate and period.",3,["Use I=PRT/100 (1).","Substitute values (1).","Evaluate interest (1)."],"I=PRT/100.")
  ]}),
  ()=>({prompt:"A straight line passes through A("+a+","+b+") and B("+(a+2+n%4)+","+(b+3+n%5)+").",parts:[
   part("(a)","Calculate the gradient of AB.",2,["Use change in y/change in x (1).","Evaluate gradient (1)."],"m=(y₂−y₁)/(x₂−x₁)."),
   part("(b)","Determine the equation of AB in the form y=mx+c.",3,["Use y−y₁=m(x−x₁) (1).","Substitute a point and gradient (1).","Simplify to y=mx+c (1)."],"Use point-gradient form."),
   part("(c)","Find the x-intercept of the line.",2,["Set y=0 (1).","Solve for x (1)."],"Set y=0 in the line equation."),
   part("(d)","Find the perpendicular distance in gradient terms by stating the gradient of a line perpendicular to AB.",3,["Perpendicular gradients multiply to −1 (2).","State negative reciprocal (1)."],"Perpendicular gradient = −1/m.")
  ]}),
  ()=>({prompt:"A solid cylinder has radius "+(5+n%5)+" cm and height "+(12+n%8)+" cm. Use π=22/7.",parts:[
   part("(a)","Calculate the diameter of the cylinder.",2,["d=2r (2)."],"Twice the radius."),
   part("(b)","Calculate its volume.",3,["V=πr²h (1).","Substitute values (1).","Evaluate in cm³ (1)."],"V=πr²h.",diagrams.cylinder),
   part("(c)","Calculate its curved surface area.",2,["CSA=2πrh (2)."],"CSA=2πrh."),
   part("(d)","Convert its volume into litres.",3,["Use 1000 cm³=1 litre (1).","Divide volume by 1000 (1).","State capacity in litres (1)."],"Litres = volume in cm³ ÷ 1000.")
  ]}),
  ()=>({prompt:"A right-angled triangle has perpendicular sides "+(6+n%5)+" cm and "+(8+n%6)+" cm.",parts:[
   part("(a)","State Pythagoras' theorem.",2,["Square of hypotenuse equals sum of squares of other two sides (2)."],"c²=a²+b²."),
   part("(b)","Calculate the hypotenuse.",3,["Substitute in Pythagoras' theorem (1).","Evaluate sum of squares (1).","Find square root (1)."],"Hypotenuse = √(a²+b²).",diagrams.triangle),
   part("(c)","If the angle θ is opposite the shorter perpendicular side, write the appropriate trigonometric ratio.",2,["Identify opposite and hypotenuse (1).","Use sine ratio (1)."],"sin θ = opposite/hypotenuse."),
   part("(d)","Calculate θ to one decimal place.",3,["Substitute the ratio (1).","Use inverse sine (1).","Give angle to 1 d.p. (1)."],"θ=sin⁻¹(opposite/hypotenuse).")
  ]})
 ]:[
  ()=>({prompt:"Given the matrix M = [[ "+a+", "+b+" ],[ "+(b+1)+", "+(a+2)+" ]].",parts:[
   part("(a)","Find the determinant of M.",2,["Use ad−bc (1).","Substitute and evaluate (1)."],"det(M)=ad−bc."),
   part("(b)","State whether M is singular.",3,["A matrix is singular when determinant is zero (1).","Evaluate determinant (1).","State conclusion (1)."],"M is singular only if det(M)=0."),
   part("(c)","Write the general formula for the inverse of a non-singular 2×2 matrix.",2,["State inverse formula correctly (2)."],"M⁻¹=1/(ad−bc)[[d,−b],[−c,a]]."),
   part("(d)","Find M⁻¹ where it exists.",3,["Interchange diagonal entries (1).","Change signs of off-diagonal entries (1).","Divide by determinant (1)."],"Apply the 2×2 inverse formula.")
  ]}),
  ()=>({prompt:"The function f(x)=x²−"+(r1+r2)+"x+"+(r1*r2)+".",parts:[
   part("(a)","Calculate f(2).",2,["Substitute x=2 (1).","Evaluate f(2) = "+(4-2*(r1+r2)+r1*r2)+" (1)."],"f(2) = "+(4-2*(r1+r2)+r1*r2)+"."),
   part("(b)","Factorise f(x).",3,["Find two numbers with sum "+(r1+r2)+" and product "+(r1*r2)+" (1).","Write the factors (1).","Obtain (x−"+r1+")(x−"+r2+") (1)."],"(x−"+r1+")(x−"+r2+")."),
   part("(c)","Solve f(x)=0.",2,["Set each factor to zero (1).","State x="+r1+" or x="+r2+" (1)."],"x="+r1+" or x="+r2+"."),
   part("(d)","Find the x-coordinate of the turning point.",3,["Use x=−b/(2a) (1).","Substitute the coefficient of x (1).","Evaluate x = "+((r1+r2)/2)+" (1)."],"Turning point x-coordinate = "+((r1+r2)/2)+".")
  ]}),
  ()=>({prompt:"A circle has centre C("+(2+n%4)+", "+(-1-n%4)+") and radius "+(4+n%3)+" units.",parts:[
   part("(a)","State the general equation of a circle with centre (h,k) and radius r.",2,["(x−h)²+(y−k)²=r² (2)."],"(x−h)²+(y−k)²=r²."),
   part("(b)","Write the equation of the given circle.",3,["Substitute centre coordinates (1).","Substitute radius squared (1).","Simplify equation (1)."],"Substitute h, k and r.",diagrams.circle),
   part("(c)","Calculate the diameter.",2,["d=2r (2)."],"Diameter = 2r."),
   part("(d)","Determine whether the point ("+(2+n%4)+", "+(3+n%4)+") lies on the circle.",3,["Substitute point into circle equation (1).","Evaluate left-hand side (1).","Compare with r² and conclude (1)."],"A point lies on the circle if its substitution satisfies the equation.")
  ]}),
  ()=>({prompt:"A particle moves along a straight line with displacement s=2t³−"+(3+n%4)+"t²+5t metres.",parts:[
   part("(a)","Differentiate s with respect to t to obtain velocity.",2,["Apply power rule (1).","Write correct derivative (1)."],"v=ds/dt."),
   part("(b)","Obtain the acceleration function.",3,["Differentiate velocity (1).","Simplify (1).","Include m/s² unit (1)."],"a=d²s/dt²."),
   part("(c)","Find the velocity at t=2 s.",2,["Substitute t=2 (1).","Evaluate (1)."],"Substitute t=2 in v."),
   part("(d)","Find the acceleration at t=2 s.",3,["Substitute t=2 (1).","Evaluate correctly (1).","State m/s² (1)."],"Substitute t=2 in a.")
  ]}),
  ()=>({prompt:"Vectors a=("+a+","+b+") and b=("+b+","+a+") are given.",parts:[
   part("(a)","Find a+b.",2,["Add corresponding components (2)."],"Add the x- and y-components."),
   part("(b)","Find 2a−b.",3,["Multiply vector a by 2 (1).","Subtract corresponding components (1).","Write resulting vector (1)."],"Perform scalar multiplication then subtraction."),
   part("(c)","Calculate the magnitude of a.",2,["Use √(x²+y²) (1).","Evaluate (1)."],"|a|=√(a₁²+a₂²)."),
   part("(d)","Find a unit vector in the direction of a.",3,["Divide each component by |a| (2).","Write unit vector (1)."],"Unit vector = a/|a|.")
  ]})
 ];
 const v=templates[index%templates.length]();
 return q(17+index,"II",v.parts,true);
}
function makeMath(seed,paperNo){
 const qs=[];
 const marks=[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,5];
 for(let i=0;i<16;i++){
  let ps=mathShort(seed+i,paperNo);
  if(i===15) ps=[part("(a)","A rectangular garden is "+(12+seed)+" m long and "+(7+seed)+" m wide. Calculate its perimeter.",2,["Use P=2(l+w) (1).","Substitute and evaluate in metres (1)."],"Perimeter = 2(length + width)."),part("(b)","Calculate the area of the garden and state the correct unit.",3,["Use A=lw (1).","Substitute dimensions (1).","Evaluate in m² (1)."],"Area = length × width.")];
  qs.push(q(i+1,"I",ps,false));
 }
 for(let i=0;i<8;i++)qs.push(mathLong(seed,paperNo,i));
 return {questions:qs,choiceCount:5,totalMarks:100,duration:150,sectionInstructions:["SECTION I (50 marks): Answer ALL questions 1–16.","SECTION II (50 marks): Answer ANY FIVE questions from Questions 17–24. Each question carries 10 marks.","Show all working. Marks may be awarded for correct method even where the final answer is incorrect."]};
}
function physicsA(seed,paperNo,index){
 const n=seed*7+index*3+paperNo;
 const mechanics=[
  ["A vernier callipers has a main-scale reading of "+(2+n%4)+"."+((n%8)*10)+" cm and a vernier coincidence of "+(2+n%8)+" divisions. If one division is 0.01 cm, determine the reading.",2,["Main-scale reading identified (1).","Add vernier contribution (1)."],"Main-scale reading + (coincidence × least count)."],
  ["A body of mass "+(2+n%7)+" kg is acted on by a resultant force of "+(10+2*n%20)+" N. Determine its acceleration.",2,["Use F=ma (1).","a=F/m with unit m/s² (1)."],"a=F/m."],
  ["State one reason why a body moving at constant speed in a circular path is accelerating.",1,["Its direction/velocity changes continuously (1)."],"Its velocity direction changes."],
  ["A block has mass "+(2+n%8)+" kg and volume "+(200+50*n%500)+" cm³. Calculate its density in kg m⁻³.",2,["Convert volume to m³ (1).","Density=mass/volume (1)."],"ρ=m/V after converting cm³ to m³."],
  ["State the principle of moments for a body in equilibrium.",1,["Clockwise moments equal anticlockwise moments about the same point (1)."],"Sum clockwise moments = sum anticlockwise moments."],
  ["A force of "+(20+5*n%40)+" N moves an object "+(3+n%8)+" m in its direction. Calculate work done.",2,["W=Fs (1).","Substitute and state joules (1)."],"W=Fs."],
  ["A stone is released from rest. State its initial velocity and name the acceleration acting on it if air resistance is negligible.",2,["Initial velocity is zero (1).","Acceleration is gravitational acceleration g (1)."],"u=0; acceleration=g downward."],
  ["Explain why a clinical thermometer has a constriction near the bulb.",2,["Constriction prevents mercury from flowing back immediately (1).","It retains the maximum reading for reading after removal (1)."],"It prevents immediate return of the mercury column."],
  ["State the SI unit of specific heat capacity and what it represents.",2,["J kg⁻¹ K⁻¹ (1).","Energy to raise 1 kg by 1 K (1)."],"J kg⁻¹ K⁻¹; energy required per kilogram per kelvin."],
  ["A liquid has mass "+(0.2+0.1*(n%5)).toFixed(1)+" kg and is heated by "+(10+5*(n%6))+" K. If c=4200 J kg⁻¹ K⁻¹, calculate heat gained.",2,["Q=mcΔT (1).","Correct substitution and joules (1)."],"Q=mcΔT."],
  ["Name the mode of heat transfer that can occur through a vacuum and explain why it can do so.",2,["Radiation (1).","It does not require a material medium (1)."],"Radiation transfers energy through electromagnetic waves and needs no material medium."],
  ["State one method of reducing heat loss from a hot-water tank.",1,["Insulation / lagging / reflective surface (1)."],"Insulation or lagging."],
  ["A spring extends by "+(2+n%5)+" cm under a force of "+(4+2*n%8)+" N. Calculate its spring constant in N/m.",2,["Convert extension to metres (1).","k=F/x (1)."],"k=F/x."],
  ["Give one difference between mass and weight.",2,["Mass is amount of matter; weight is gravitational force (1).","Mass in kg; weight in N (1)."],"Mass is scalar/in kg; weight is force/in N."]
 ];
 const optics=[
  ["State the two laws of reflection.",2,["Angle of incidence equals angle of reflection (1).","Incident ray, reflected ray and normal lie in one plane (1)."],"Both laws of reflection."],
  ["A wave has frequency "+(2+n%8)+" Hz and wavelength "+(0.2+0.1*(n%6)).toFixed(1)+" m. Calculate its speed.",2,["Use v=fλ (1).","Substitute and give m/s (1)."],"v=fλ."],
  ["State one property of the image formed by a plane mirror.",1,["Virtual / upright / same size / laterally inverted (1)."],"Virtual and upright, same size."],
  ["Define the principal focus of a converging lens.",2,["Point where rays parallel to principal axis converge after refraction (2)."],"Point where parallel rays converge after refraction."],
  ["State the SI unit of electric charge.",1,["Coulomb (C) (1)."],"Coulomb."],
  ["A charge of "+(10+5*n)+" C flows in "+(2+n%6)+" s. Calculate current.",2,["I=Q/t (1).","Substitute and give A (1)."],"I=Q/t."],
  ["State two factors that affect the resistance of a wire.",2,["Any two: length, cross-sectional area, material or temperature (1 each)."],"Length, cross-sectional area, material and temperature affect resistance."],
  ["Name the rule used to determine the direction of force on a current-carrying conductor in a magnetic field and state what it predicts.",2,["Fleming's left-hand rule (1).","It relates the directions of field, current and force/motion (1)."],"Fleming's left-hand rule gives the force direction from field and current directions."],
  ["State one use of a step-up transformer.",2,["Increases alternating voltage (1).","Valid use e.g. power transmission (1)."],"Raises voltage for efficient transmission."],
  ["What is meant by the half-life of a radioactive substance?",2,["Time taken for half the radioactive nuclei/activity to decay (2)."],"Time for activity or undecayed nuclei to halve."],
  ["State the function of a correctly rated fuse and explain why its rating matters.",2,["It melts and breaks the circuit when excessive current flows (1).","The rating must be above normal operating current but low enough to break an unsafe excess current (1)."],"A fuse protects against excessive current; its rating must suit the appliance."],
  ["State the function of a lubricant in a machine and give one resulting benefit.",2,["Reduces friction between moving surfaces (1).","Reduces wear or heat loss (1)."],"Lubrication reduces friction and wear."],
  ["Give two differences between evaporation and boiling.",2,["Evaporation occurs at the surface; boiling occurs throughout the liquid (1).","Evaporation can occur at many temperatures; boiling occurs at a fixed boiling point for a given pressure (1)."],"Evaporation is a surface process at a range of temperatures; boiling occurs throughout at the boiling point."],
  ["State the energy change in a falling object when air resistance is negligible.",1,["Gravitational potential energy changes to kinetic energy (1)."],"GPE to KE."]
 ];
 const [prompt,marks,scheme,answer]= (paperNo===1?mechanics:optics)[index% (paperNo===1?mechanics.length:optics.length)];
 return q(index+1,"A",[part("(a)",prompt,marks,scheme,answer,index===0?(paperNo===1?diagrams.vernier:diagrams.ray):null)],false);
}
function physicsB(seed,paperNo,index){
 const n=seed*11+index*5+paperNo, m=2+n%6, u=3+n%5, finalV=u+4+n%7, t=2+n%4, R=3+n%6, I=2+n%4, V=R*I, freq=2+n%6, lam=(0.4+0.2*(n%5)), temp=20+5*(n%8);
 const data=paperNo===1?[
  {title:"Motion and forces",diagram:null,parts:[
   part("(a)","Define acceleration and state its SI unit.",2,["Rate of change of velocity (1).","m/s² (1)."],"Acceleration is change in velocity per unit time, m/s²."),
   part("(b)","A vehicle of mass "+(m*100)+" kg changes velocity from "+u+" m/s to "+finalV+" m/s in "+t+" s. Calculate acceleration.",3,["a=(v−u)/t (1).","Substitute values (1).","Evaluate with unit (1)."],"a=(v−u)/t."),
   part("(c)","Calculate the distance travelled assuming uniform acceleration.",3,["s=(u+finalV)t/2 (1).","Substitute (1).","Evaluate in metres (1)."],"s=(u+v)t/2."),
   part("(d)","Calculate the resultant force and state the direction of the force.",3,["F=ma (1).","Substitute mass and acceleration (1).","State magnitude and direction (1)."],"F=ma, in direction of acceleration.")
  ]},
  {title:"Moments and equilibrium",diagram:diagrams.lever,parts:[
   part("(a)","State the principle of moments.",2,["Clockwise moments equal anticlockwise moments for equilibrium (2)."],"Clockwise moments = anticlockwise moments."),
   part("(b)","A force of "+(10+2*n%15)+" N acts "+(20+5*(n%5))+" cm from a pivot. Calculate its moment.",3,["Moment=force×perpendicular distance (1).","Convert distance to metres (1).","Calculate N m (1)."],"Moment=Fd."),
   part("(c)","A load of "+(20+5*n%30)+" N is placed "+(15+5*(n%4))+" cm from a pivot. Find the force needed at "+(30+5*(n%4))+" cm on the opposite side to balance it.",3,["State moment balance (1).","Form equation (1).","Calculate force (1)."],"Balance clockwise and anticlockwise moments."),
   part("(d)","Give two ways of increasing the turning effect of a force.",3,["Increase force magnitude (1).","Increase perpendicular distance from pivot (2)."],"Increase force or moment arm.")
  ]},
  {title:"Heat energy",diagram:null,parts:[
   part("(a)","Define specific heat capacity.",2,["Energy required to raise temperature of 1 kg by 1 K (2)."],"Energy required to raise 1 kg by 1 K."),
   part("(b)","A "+(0.2+0.1*(n%5)).toFixed(1)+" kg sample of water is heated from 20°C to "+temp+"°C. Take c=4200 J kg⁻¹ K⁻¹. Calculate heat gained.",3,["Q=mcΔT (1).","Substitute values (1).","Calculate joules (1)."],"Q=mcΔT."),
   part("(c)","If the heater is 75% efficient, calculate the electrical energy supplied.",3,["Efficiency=useful/input (1).","Rearrange input=useful/efficiency (1).","Substitute and calculate (1)."],"Input energy = heat gained ÷ 0.75."),
   part("(d)","Explain why the temperature of water does not rise while it is boiling at constant pressure.",3,["Energy supplied is latent heat (1).","It is used to overcome intermolecular forces/change state (1).","Temperature remains constant during change of state (1)."],"Energy is used for vaporisation, not temperature rise.")
  ]},
  {title:"Pressure and density",diagram:null,parts:[
   part("(a)","Define pressure and state its SI unit.",2,["Normal force per unit area (1).","Pascal (Pa) (1)."],"P=F/A; pascal."),
   part("(b)","A block of weight "+(80+10*n)+" N rests on a face of area "+(0.02+0.01*(n%4)).toFixed(2)+" m². Calculate pressure.",3,["P=F/A (1).","Substitute (1).","Calculate Pa (1)."],"P=F/A."),
   part("(c)","Explain why liquid pressure increases with depth.",3,["Height of liquid column increases (1).","Weight of liquid above increases (1).","Force per unit area increases (1)."],"Greater depth means greater liquid head and pressure."),
   part("(d)","State two factors that determine pressure at a point in a liquid.",3,["Density of liquid (1).","Depth below surface (1).","Gravitational field strength (1)."],"Density, depth and g.")
  ]},
  {title:"Work, energy and power",diagram:null,parts:[
   part("(a)","Define work done by a constant force.",2,["Product of force and displacement in direction of force (2)."],"W=Fs."),
   part("(b)","A force of "+(15+5*n)+" N moves a load through "+(4+n%8)+" m in "+t+" s. Calculate work done.",3,["W=Fs (1).","Substitute (1).","Calculate J (1)."],"W=Fs."),
   part("(c)","Calculate the power developed.",3,["P=W/t (1).","Substitute work and time (1).","Calculate watts (1)."],"P=W/t."),
   part("(d)","State the principle of conservation of energy and give one example.",3,["Energy cannot be created or destroyed (1).","It changes from one form to another (1).","Relevant example (1)."],"Total energy remains constant; e.g. falling body GPE to KE.")
  ]}
 ]:[
  {title:"Refraction and lenses",diagram:diagrams.lens,parts:[
   part("(a)","Define refraction of light.",2,["Change in direction of light when it passes between media due to change in speed (2)."],"Change in direction due to change of speed between media."),
   part("(b)","An object is placed "+(15+n%10)+" cm from a converging lens of focal length "+(8+n%5)+" cm. State the lens formula and calculate image distance using 1/f=1/u+1/v.",3,["State lens formula (1).","Substitute values (1).","Solve for v (1)."],"Use 1/f=1/u+1/v with consistent sign convention."),
   part("(c)","State two characteristics of the image when the object is beyond 2F.",3,["Real (1).","Inverted (1).","Diminished and between F and 2F (1)."],"Real, inverted, diminished; between F and 2F."),
   part("(d)","Draw a labelled ray diagram for the stated object position.",3,["Principal axis and lens (1).","Two principal rays (1).","Correct image position and labels (1)."],"Use the supplied convex-lens schematic as a guide.",diagrams.lens)
  ]},
  {title:"Waves and sound",diagram:diagrams.wave,parts:[
   part("(a)","Distinguish between transverse and longitudinal waves.",2,["Transverse: vibration perpendicular to propagation (1).","Longitudinal: vibration parallel to propagation (1)."],"Perpendicular versus parallel vibration."),
   part("(b)","A wave has frequency "+freq+" Hz and wavelength "+lam+" m. Calculate its speed.",3,["v=fλ (1).","Substitute (1).","Calculate m/s (1)."],"v=fλ."),
   part("(c)","Calculate the period of the wave.",3,["T=1/f (1).","Substitute frequency (1).","Calculate seconds (1)."],"T=1/f."),
   part("(d)","Explain why sound cannot travel through a vacuum.",3,["Sound is a mechanical wave (1).","It requires particles/medium (1).","No particles in vacuum to transmit vibrations (1)."],"Sound needs a material medium.")
  ]},
  {title:"Electric circuits",diagram:diagrams.circuit,parts:[
   part("(a)","Define electric current.",2,["Rate of flow of electric charge (2)."],"I=Q/t."),
   part("(b)","A resistor of "+R+" Ω is connected across a "+V+" V supply. Calculate current.",3,["V=IR (1).","Rearrange I=V/R (1).","Calculate amperes (1)."],"I=V/R."),
   part("(c)","Calculate the charge passing a point in "+(10+5*(n%5))+" s.",3,["Q=It (1).","Substitute current and time (1).","Calculate coulombs (1)."],"Q=It."),
   part("(d)","State how an ammeter and a voltmeter are connected in a circuit.",3,["Ammeter in series (1).","Voltmeter in parallel (1).","Correct reason or polarity (1)."],"Ammeter series; voltmeter parallel.")
  ]},
  {title:"Magnetism and electromagnetic induction",diagram:diagrams.magnet,parts:[
   part("(a)","State the direction of magnetic field lines outside a bar magnet.",2,["From north pole to south pole (2)."],"N to S outside the magnet."),
   part("(b)","State Faraday's law of electromagnetic induction.",3,["An e.m.f. is induced when magnetic flux linkage changes (2).","Magnitude depends on rate of change of flux linkage (1)."],"Induced e.m.f. is proportional to rate of change of flux linkage."),
   part("(c)","State Lenz's law.",3,["Induced current flows in a direction that opposes the change producing it (3)."],"The induced effect opposes the change causing it."),
   part("(d)","Give two ways of increasing induced e.m.f. in a coil.",3,["Increase rate of relative motion / flux change (1).","Increase number of turns or magnetic field strength (2)."],"Increase rate of flux change, turns or field strength.")
  ]},
  {title:"Transformers and modern physics",diagram:diagrams.transformer,parts:[
   part("(a)","State the principle on which a transformer operates.",2,["Mutual electromagnetic induction (2)."],"Mutual induction."),
   part("(b)","A transformer has 1200 primary turns and 300 secondary turns. If primary voltage is 240 V, calculate secondary voltage.",3,["Vs/Vp=Ns/Np (1).","Substitute values (1).","Calculate Vs (1)."],"Vs=Vp×Ns/Np."),
   part("(c)","Identify the type of transformer and give a reason.",3,["Step-down transformer (1).","Secondary turns fewer than primary (1).","Output voltage lower (1)."],"Step-down because Ns<Np."),
   part("(d)","State two safety precautions when handling radioactive sources.",3,["Use tongs/remote handling (1).","Use shielding (1).","Minimise exposure time / maximise distance (1)."],"Use shielding, tongs, distance and short exposure.")
  ]}
 ];
 const v=data[index%data.length];
 if(v.diagram&&!v.parts.some(p=>p.diagram))v.parts[0].diagram=v.diagram;
 return q(15+index,"B",v.parts,false);
}
function makePhysics(seed,paperNo){
 const shortMarks=paperNo===1?[2,2,1,2,1,2,2,2,2,2,2,1,2,2]:[2,2,1,2,1,2,2,2,2,2,2,2,2,1]; // 25 marks in either paper
 const questions=[];
 for(let i=0;i<14;i++){
  const qi=physicsA(seed+i,paperNo,i);
  qi.number=i+1;qi.parts[0].marks=shortMarks[i];qi.marks=shortMarks[i];
  questions.push(qi);
 }
 for(let i=0;i<5;i++)questions.push(physicsB(seed,paperNo,i));
 return {questions,totalMarks:80,duration:120,sectionInstructions:["SECTION A (25 marks): Answer ALL questions 1–14. These are compulsory short-answer questions.","SECTION B (55 marks): Answer ALL questions 15–19. These are compulsory structured questions.","Show formulae, substitutions, working and SI units. Take g=10 m/s² unless otherwise stated."]};
}
const added=[];
for(let i=1;i<=5;i++){
 for(const pNo of [1,2]){
  const math=makeMath(i,pNo);
  added.push({id:"kcse25-math-p"+pNo+"-"+String(i).padStart(2,"0"),subject:"Mathematics",paper:"Paper "+pNo+" — KCSE 2025 Style Set "+String(i).padStart(2,"0"),paperNumber:pNo,year:"Practice Set",duration:math.duration,totalMarks:math.totalMarks,choiceCount:5,sectionInstructions:math.sectionInstructions,questions:math.questions,instructions:math.sectionInstructions});
  const phy=makePhysics(i,pNo);
  added.push({id:"kcse25-physics-p"+pNo+"-"+String(i).padStart(2,"0"),subject:"Physics",paper:"Paper "+pNo+" — KCSE 2025 Style Set "+String(i).padStart(2,"0"),paperNumber:pNo,year:"Practice Set",duration:phy.duration,totalMarks:phy.totalMarks,sectionInstructions:phy.sectionInstructions,questions:phy.questions,instructions:phy.sectionInstructions});
 }
}
window.EXAM_PAPERS=(window.EXAM_PAPERS||[]).concat(added);
window.EXAM_PAPERS.forEach(p=>{if(!p.paperNumber){const match=String(p.paper||"").match(/Paper\\s+(\\d+)/);if(match)p.paperNumber=Number(match[1]);}});
const grid=document.querySelector(".exam-grid");
if(grid){
 grid.innerHTML="";
 ["Mathematics","Physics"].forEach(subject=>{
  const papers=window.EXAM_PAPERS.filter(p=>p.subject===subject);
  const group=document.createElement("section");group.className="exam-subject-group";
  const h=document.createElement("h3");h.textContent=subject+" — "+papers.length+" papers";group.appendChild(h);
  [1,2,3].forEach(no=>{
   const listP=papers.filter(p=>p.paperNumber===no);
   if(!listP.length)return;
   const wrap=document.createElement("div");wrap.className="exam-paper-group";
   const sh=document.createElement("h4");sh.textContent="Paper "+no+" ("+listP.length+" papers)";wrap.appendChild(sh);
   const list=document.createElement("div");list.className="exam-grid exam-grid-expanded";
   listP.forEach(p=>{
    const b=document.createElement("button");b.type="button";b.className="exam-choice";b.dataset.paper=p.id;b.dataset.subject=p.subject;b.dataset.paperNumber=String(p.paperNumber||((p.paper.match(/Paper\s+(\d+)/)||[])[1]||""));
    const title=document.createElement("b");title.textContent=p.paper;
    const meta=document.createElement("span");
    meta.textContent=(p.duration===150?"2 hours 30 minutes":"2 hours")+" · "+p.totalMarks+" marks · "+p.questions.length+" questions"+(p.choiceCount?" listed · answer 21":" · answer all");
    b.append(title,meta);list.appendChild(b);
   });
   wrap.appendChild(list);group.appendChild(wrap);
  });
  grid.appendChild(group);
 });
 const filters=document.createElement("div");filters.className="exam-library-filters";
 filters.innerHTML='<label><span>Search papers</span><input id="exam-search" type="search" placeholder="Search subject, paper or set..." autocomplete="off"></label><label><span>Subject</span><select id="exam-subject-filter"><option value="">All subjects</option><option value="Mathematics">Mathematics</option><option value="Physics">Physics</option></select></label><label><span>Paper</span><select id="exam-paper-filter"><option value="">All papers</option><option value="1">Paper 1</option><option value="2">Paper 2</option><option value="3">Paper 3 / Practical</option></select></label>';
 const count=document.createElement("p");count.id="exam-filter-count";count.className="exam-filter-count";count.setAttribute("aria-live","polite");
 grid.parentElement.insertBefore(filters,grid);grid.parentElement.insertBefore(count,grid);
 const search=filters.querySelector("#exam-search"),subjectFilter=filters.querySelector("#exam-subject-filter"),paperFilter=filters.querySelector("#exam-paper-filter");
 const cards=Array.from(grid.querySelectorAll(".exam-choice[data-paper]")),total=cards.length;
 function filterPapers(){
  const term=search.value.trim().toLowerCase(),subject=subjectFilter.value,paperNo=paperFilter.value;
  let visible=0;
  cards.forEach(card=>{
   const matches=(!term||card.textContent.toLowerCase().includes(term)||card.dataset.paper.toLowerCase().includes(term))&&(!subject||card.dataset.subject===subject)&&(!paperNo||card.dataset.paperNumber===paperNo);
   card.hidden=!matches;if(matches)visible++;
  });
  grid.querySelectorAll(".exam-paper-group").forEach(group=>{group.hidden=!Array.from(group.querySelectorAll(".exam-choice")).some(card=>!card.hidden);});
  grid.querySelectorAll(".exam-subject-group").forEach(group=>{group.hidden=!Array.from(group.querySelectorAll(".exam-choice")).some(card=>!card.hidden);});
  count.textContent="Showing "+visible+" of "+total+" papers";
 }
 search.addEventListener("input",filterPapers);subjectFilter.addEventListener("change",filterPapers);paperFilter.addEventListener("change",filterPapers);filterPapers();
}
})();