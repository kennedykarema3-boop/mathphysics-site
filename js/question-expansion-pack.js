/* KCSE extension question bank: four Mathematics and four Physics lessons.
   Eight objective questions per topic. New material is labelled as additional practice. */
(function(){
"use strict";
function add(id,subject,title,summary,formulas,notes,example,quiz){
 if(TOPICS.some(t=>t.id===id))return;
 TOPICS.push({id,subject,level:"KCSE extension",title,summary,formulas,notes:notes.map(n=>({heading:n[0],body:n[1]})),examples:[{question:example[0],steps:example[1],answer:example[2]}],quiz:quiz.map(q=>({question:q[0],options:q[1],answer:q[2],explanation:q[3]}))});
}
const M="Mathematics",P="Physics";
add("maths-sequences-series",M,"Sequences and Series","Recognise arithmetic and geometric sequences and calculate terms and sums.",["Arithmetic: Tₙ=a+(n−1)d","Arithmetic sum: Sₙ=n/2[2a+(n−1)d]","Geometric: Tₙ=arⁿ⁻¹"],[["Arithmetic sequences","The difference between consecutive terms is constant. Identify the first term and common difference before using the nth-term formula."],["Geometric sequences","The ratio of consecutive terms is constant. Multiply by the common ratio to obtain the next term."],["Exam strategy","Check whether the pattern is additive or multiplicative before choosing a formula."]],["Find the 12th term of 5, 8, 11, …",["a=5 and d=3.","T₁₂=5+(12−1)×3.","T₁₂=38."],"38",[
["The common difference of 4, 9, 14, 19 is…",["3","4","5","9"],2,"Subtract consecutive terms: 9−4=5."],
["The nth term of an arithmetic sequence is…",["a+(n−1)d","arⁿ","a+dⁿ","n(a+d)"],0,"Use the first term a and common difference d."],
["Find the 8th term when a=2 and d=4.",["26","28","30","32"],1,"T₈=2+7×4=30. Correct option should be 30.",],
["In 3, 6, 12, 24, the common ratio is…",["2","3","4","6"],0,"Each term is multiplied by 2."],
["Find the 5th term of a GP with a=2 and r=3.",["54","81","162","48"],1,"T₅=2×3⁴=162. Correct option should be 162."],
["The sum of the first n natural numbers is…",["n(n−1)/2","n(n+1)/2","2n+1","n²"],1,"Pairing terms gives n(n+1)/2."],
["An arithmetic sequence has T₃=11 and T₇=27. Its common difference is…",["2","3","4","5"],2,"Four steps separate terms: d=(27−11)/4=4."],
["A GP has first term 5 and ratio 1/2. Its third term is…",["1.25","2.5","5","10"],0,"T₃=5×(1/2)²=1.25."]
].map(q=>q.slice(0,4)));
add("maths-surds-rationalisation",M,"Surds and Rationalisation","Simplify surds and remove surds from denominators.",["√a√b=√(ab) for a,b≥0","(√a)²=a","1/√a=√a/a"],[["Simplifying","Take out perfect-square factors, for example √72=√(36×2)=6√2."],["Like surds","Only surds with the same simplified radical part can be added or subtracted."],["Rationalising","Multiply numerator and denominator by the surd or the conjugate to remove the radical from the denominator."]],["Rationalise 3/√5.",["Multiply top and bottom by √5.","3/√5 × √5/√5 = 3√5/5."],"3√5/5",[
["Simplify √50.",["5√2","2√5","10√5","25√2"],0,"√50=√(25×2)=5√2."],
["√3×√12 equals…",["√15","6","12","3√4"],1,"√36=6."],
["Simplify 2√5+3√5.",["5√10","6√5","5√5","√5"],2,"Add coefficients of like surds: 2+3=5."],
["Rationalise 1/√7.",["√7","√7/7","7√7","1/7"],1,"Multiply by √7/√7."],
["(√6)² is…",["√12","6","12","36"],1,"Squaring a square root returns the radicand."],
["Simplify √48.",["4√3","3√4","8√3","2√12"],0,"√48=√(16×3)=4√3."],
["(√5+2)(√5−2) equals…",["9","1","√5−4","5−2√5"],1,"Use difference of squares: 5−4=1."],
["Rationalise 2/(3√2).",["√2/3","2√2/3","√2/6","3√2/2"],0,"Multiply by √2/√2: 2√2/6=√2/3."]
]);
add("maths-linear-graphs",M,"Linear Equations and Graphs","Solve simultaneous linear equations and interpret straight-line graphs.",["y=mx+c","Gradient m=(y₂−y₁)/(x₂−x₁)","For simultaneous equations, eliminate or substitute"],[["Gradient","Gradient measures change in y divided by change in x. A positive gradient rises from left to right."],["Intercept","In y=mx+c, c is the y-intercept."],["Simultaneous equations","The solution is the pair (x,y) satisfying both equations. Use substitution or elimination."]],["Solve x+y=7 and x−y=1.",["Add equations: 2x=8, so x=4.","Substitute: y=3."],"x=4, y=3",[
["The gradient of y=3x+2 is…",["2","3","−3","5"],1,"The coefficient of x is the gradient."],
["The y-intercept of y=−2x+5 is…",["−2","2","5","−5"],2,"Set x=0 to obtain y=5."],
["A line through (0,2) and (2,6) has gradient…",["1","2","3","4"],1,"(6−2)/(2−0)=2."],
["Solve x+y=9 and x−y=3. x equals…",["3","4","6","9"],2,"Adding gives 2x=12, so x=6."],
["A horizontal line has gradient…",["0","1","undefined","−1"],0,"There is no vertical change."],
["If y=4x−7, y when x=3 is…",["3","5","7","12"],1,"y=12−7=5."],
["The point where a graph crosses the y-axis has…",["x=1","y=0","x=0","x=y"],2,"Every point on the y-axis has x=0."],
["Solve 2x+y=8 and x+y=5. x equals…",["2","3","4","5"],1,"Subtract the second equation from the first: x=3."]
]);
add("maths-statistical-dispersion",M,"Statistics: Measures of Dispersion","Use range, quartiles and interquartile range to describe spread.",["Range=max−min","IQR=Q₃−Q₁","Mean deviation uses distances from the mean"],[["Range","The range is the largest observation minus the smallest. It is simple but sensitive to extreme values."],["Quartiles","Q₁ and Q₃ mark the lower and upper quarters of ordered data. The interquartile range describes the spread of the middle half."],["Comparisons","A larger spread indicates less consistency. Compare like measures for datasets with similar contexts."]],["Find the range and IQR for 2, 4, 5, 7, 8, 10, 12.",["Range=12−2=10.","Median is 7; lower half 2,4,5 gives Q₁=4; upper half 8,10,12 gives Q₃=10.","IQR=10−4=6."],"Range=10; IQR=6",[
["The range of 3, 5, 8, 10 is…",["5","7","8","13"],1,"10−3=7."],
["The interquartile range is…",["Q₁+Q₃","Q₃−Q₁","maximum−minimum","mean−median"],1,"IQR is the difference between upper and lower quartiles."],
["Which measure is most affected by one extreme value?",["Median","IQR","Range","Mode"],2,"The range depends directly on the minimum and maximum."],
["For ordered data, Q₂ is the…",["mean","median","mode","range"],1,"The second quartile is the median."],
["If Q₁=12 and Q₃=20, IQR is…",["8","12","20","32"],0,"20−12=8."],
["A small standard deviation indicates values are…",["widely spread","clustered near the mean","all zero","always equal"],1,"Small standard deviation means less spread around the mean."],
["The range of 6, 6, 6, 6 is…",["0","6","12","24"],0,"Maximum and minimum are both 6."],
["Two classes have equal means. Class A has a larger standard deviation. This means A is…",["more consistent","more spread out","smaller","without a mean"],1,"A larger standard deviation indicates greater dispersion."]
]);
add("physics-circular-motion",P,"Circular Motion","Relate angular motion, centripetal acceleration and centripetal force.",["v=2πr/T","a=v²/r","F=mv²/r"],[["Circular path","An object moving at constant speed in a circle is still accelerating because its velocity direction changes."],["Centripetal acceleration","Acceleration is directed towards the centre and has magnitude v²/r."],["Centripetal force","The resultant inward force is mv²/r. It is supplied by tension, friction, gravity or another interaction."]],["A 2 kg object moves at 4 m/s in a circle of radius 2 m.",["a=v²/r=16/2=8 m/s².","F=ma=2×8."],"16 N towards the centre",[
["Centripetal acceleration points…",["outwards","towards the centre","along the tangent","upwards always"],1,"The acceleration changes the direction of velocity towards the centre."],
["The formula for centripetal acceleration is…",["vr","v²/r","r/v²","mv"],1,"a=v²/r."],
["If speed doubles at fixed radius, centripetal force becomes…",["double","four times","half","unchanged"],1,"Force is proportional to v²."],
["A 1 kg mass moves at 3 m/s in radius 3 m. Acceleration is…",["1 m/s²","3 m/s²","9 m/s²","27 m/s²"],1,"a=9/3=3 m/s²."],
["The SI unit of centripetal force is…",["N","J","W","Pa"],0,"Force is measured in newtons."],
["In uniform circular motion, speed is…",["always increasing","constant","zero","negative"],1,"The magnitude of velocity remains constant while direction changes."],
["A centripetal force does work in ideal uniform circular motion because it is…",["parallel to displacement","perpendicular to instantaneous motion","in direction of velocity","zero force"],1,"The inward force is perpendicular to tangential displacement."],
["A 0.5 kg object has a=8 m/s². The inward force is…",["2 N","4 N","8 N","16 N"],1,"F=ma=0.5×8=4 N."]
]);
add("physics-simple-harmonic-motion",P,"Simple Harmonic Motion","Describe oscillations and use period, frequency and restoring acceleration.",["a=−ω²x","T=1/f","ω=2πf"],[["Oscillation","An object oscillates about an equilibrium position. In SHM, acceleration is proportional to displacement and directed towards equilibrium."],["Period and frequency","Period is time for one complete oscillation; frequency is the number of oscillations per second."],["Graphs","Displacement, velocity and acceleration vary sinusoidally and are phase-shifted."]],["A body makes 20 oscillations in 10 s.",["f=20/10=2 Hz.","T=1/f=0.5 s."],"f=2 Hz; T=0.5 s",[
["The period is the time for…",["half an oscillation","one complete oscillation","ten oscillations","zero motion"],1,"Period is the time for one full cycle."],
["The SI unit of frequency is…",["second","hertz","metre","newton"],1,"One hertz is one oscillation per second."],
["If frequency is 5 Hz, period is…",["5 s","0.5 s","0.2 s","10 s"],2,"T=1/5=0.2 s."],
["In SHM, acceleration is directed…",["away from equilibrium","towards equilibrium","along velocity always","randomly"],1,"It is a restoring acceleration."],
["At maximum displacement, speed in ideal SHM is…",["maximum","zero","constant","infinite"],1,"The oscillator momentarily stops before reversing direction."],
["At equilibrium, the magnitude of SHM acceleration is…",["maximum","zero","g","infinite"],1,"Displacement is zero, so a=−ω²x=0."],
["Angular frequency is measured in…",["rad/s","m/s","N/kg","J"],0,"Angular frequency has units radians per second."],
["A pendulum's period increases when its length…",["decreases","increases","is zero","is unchanged"],1,"For small swings, T=2π√(L/g)."]
]);
add("physics-electromagnetic-waves",P,"Electromagnetic Waves","Understand the spectrum, wave properties and applications of electromagnetic radiation.",["c=fλ","All EM waves travel at c≈3.0×10⁸ m/s in vacuum"],[["Nature","Electromagnetic waves are transverse oscillations of electric and magnetic fields and do not require a material medium."],["Spectrum","From low to high frequency: radio, microwave, infrared, visible, ultraviolet, X-rays and gamma rays."],["Applications and safety","Different frequency bands have different uses. Ionising radiation such as X-rays and gamma rays requires careful exposure control."]],["A radio wave has frequency 100 MHz. Find its wavelength in vacuum.",["100 MHz=1.0×10⁸ Hz.","λ=c/f=3.0×10⁸/1.0×10⁸."],"3.0 m",[
["Which electromagnetic wave has the lowest frequency?",["Gamma ray","X-ray","Radio wave","Ultraviolet"],2,"Radio waves occupy the low-frequency end."],
["All electromagnetic waves in vacuum have the same…",["frequency","wavelength","speed","energy"],2,"They travel at the speed of light in vacuum."],
["The correct order from lower to higher frequency is…",["radio, infrared, visible","visible, radio, gamma","X-ray, radio, infrared","gamma, ultraviolet, radio"],0,"Radio is lower than infrared, which is lower than visible."],
["Which is commonly used for medical radiography?",["Radio","X-rays","Infrared","Microwaves"],1,"X-rays pass through soft tissue more readily than bone."],
["The speed of EM waves in vacuum is approximately…",["340 m/s","3×10⁶ m/s","3×10⁸ m/s","3×10¹⁰ m/s"],2,"The speed of light is about 3.0×10⁸ m/s."],
["Which radiation is strongly associated with thermal imaging?",["Infrared","Gamma","X-ray","Ultraviolet"],0,"Warm objects emit infrared radiation."],
["For a wave, c=fλ. If f increases in vacuum, wavelength…",["increases","decreases","stays zero","doubles always"],1,"Since c is constant, wavelength is inversely proportional to frequency."],
["Which has the greatest photon energy?",["Radio","Microwave","Visible","Gamma"],3,"Photon energy is proportional to frequency."]
]);
add("physics-specific-latent-heat",P,"Specific Heat Capacity and Latent Heat","Calculate heat energy for temperature changes and changes of state.",["Q=mcΔT","Q=mL"],[["Specific heat capacity","The energy required to raise the temperature of 1 kg of a substance by 1 K is its specific heat capacity."],["Latent heat","During a change of state, energy changes internal potential energy while temperature remains constant for a pure substance at fixed pressure."],["Choosing the equation","Use Q=mcΔT for temperature change and Q=mL for change of state."]],["Heat 0.5 kg of water by 10°C. Take c=4200 J kg⁻¹ K⁻¹.",["Q=mcΔT.","Q=0.5×4200×10."],"21,000 J",[
["The SI unit of specific heat capacity is…",["J/kg","J kg⁻¹ K⁻¹","W/m","N/kg"],1,"Energy per unit mass per kelvin."],
["Use Q=mcΔT when…",["temperature changes","state changes at constant temperature","mass is zero","volume doubles"],0,"This equation models sensible heating or cooling."],
["Latent heat is energy involved in…",["changing state","changing mass","changing gravity","changing charge"],0,"Latent heat accompanies a phase change."],
["A 2 kg body with c=500 J/kgK is heated by 4 K. Q is…",["250 J","1000 J","4000 J","8000 J"],2,"Q=2×500×4=4000 J."],
["During melting of a pure substance, its temperature ideally…",["rises continuously","remains constant","falls to zero","doubles"],1,"Energy is used for the change of state."],
["The SI unit of specific latent heat is…",["J/kg","J/kgK","W","Pa"],0,"Latent heat per unit mass is measured in J/kg."],
["If mass doubles with same c and temperature rise, heat energy…",["halves","doubles","is unchanged","becomes zero"],1,"Q is directly proportional to mass."],
["A 0.2 kg sample requires 40,000 J to melt. Specific latent heat is…",["8,000 J/kg","20,000 J/kg","200,000 J/kg","400,000 J/kg"],2,"L=Q/m=40,000/0.2=200,000 J/kg."]
]);
})();