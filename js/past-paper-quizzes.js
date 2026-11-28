/* Timed KCSE-style past-paper quizzes, stored in the app itself.
   Students open them from past-papers.html. No PDFs or outside links are needed.

   HOW TO ADD A PAPER
   Copy one whole block between { and }, paste it above the closing ], then change:
   - id:        unique, lowercase, e.g. "math-2024-p1" or "phy-2024-p2"
   - year:      the year, e.g. 2024
   - subject:   "Mathematics" or "Physics"
   - paper:     "Paper 1" or "Paper 2"
   - duration:  minutes allowed (150 for Maths, 120 for Physics)
   - totalMarks: the marks for the whole paper
   - questions: each question has number, marks and parts.
     Each part has label, prompt, marks, scheme (marking points, each with its marks in brackets) and answer.

   Check the numbers: the part marks in a question must add up to the question's marks,
   and the question marks must add up to totalMarks.

   These questions are original practice written in KCSE format. They are not official KNEC papers. */
const PAST_PAPER_QUIZZES = [
{
 id:"math-2025-p1",year:2025,subject:"Mathematics",paper:"Paper 1",duration:150,totalMarks:100,
 instructions:["Answer ALL questions.","Show all working clearly. Unsupported answers may not earn full marks.","Give fractions in their lowest terms unless told otherwise."],
 questions:[
 {number:1,marks:20,parts:[
  {label:"(a)",prompt:"Evaluate (3/4 − 1/6) ÷ 1⅓, giving your answer as a fraction in its lowest terms.",marks:8,scheme:["Common denominator 12: 9/12 − 2/12 = 7/12 (3).","Write 1⅓ as 4/3 and multiply by its reciprocal: 7/12 × 3/4 (3).","= 21/48 = 7/16 (2)."],answer:"7/16."},
  {label:"(b)",prompt:"Wanjiru buys 3 kg of rice at KSh 150 per kg and 2.5 litres of cooking oil at KSh 180 per litre. She pays with a KSh 1,000 note. Calculate her change.",marks:6,scheme:["Cost of rice = 3 × 150 = KSh 450 (2).","Cost of oil = 2.5 × 180 = KSh 450 (2).","Change = 1,000 − 900 = KSh 100 (2)."],answer:"KSh 100."},
  {label:"(c)",prompt:"Without using a calculator, evaluate 2⁻³ × 4² ÷ 8^(1/3).",marks:6,scheme:["2⁻³ = 1/8 (2).","4² = 16, so 1/8 × 16 = 2 (2).","8^(1/3) = 2, so 2 ÷ 2 = 1 (2)."],answer:"1."}
 ]},
 {number:2,marks:20,parts:[
  {label:"(a)",prompt:"Solve the simultaneous equations 3x + 2y = 16 and x − y = 2.",marks:8,scheme:["Make x the subject of the second equation: x = y + 2 (2).","Substitute into the first equation: 3(y + 2) + 2y = 16 (2).","5y + 6 = 16, so y = 2 (2).","x = 4 (2)."],answer:"x = 4, y = 2."},
  {label:"(b)",prompt:"Solve the inequality 5 − 2(x − 3) > 3x − 4.",marks:6,scheme:["Expand: 5 − 2x + 6 > 3x − 4 (2).","Collect terms: 15 > 5x (2).","x < 3 (2)."],answer:"x < 3."},
  {label:"(c)",prompt:"Factorise completely 2x² − 18.",marks:6,scheme:["Common factor 2: 2(x² − 9) (2).","Difference of two squares: x² − 9 = (x − 3)(x + 3) (3).","Answer 2(x − 3)(x + 3) (1)."],answer:"2(x − 3)(x + 3)."}
 ]},
 {number:3,marks:20,parts:[
  {label:"(a)",prompt:"A cylinder has radius 7 cm and height 10 cm. Calculate its volume. Use π = 22/7.",marks:6,scheme:["Volume = πr²h (2).","22/7 × 7² × 10 (2).","= 1 540 cm³ (2)."],answer:"1 540 cm³."},
  {label:"(b)",prompt:"In triangle ABC, AB = 8 cm, BC = 10 cm and angle ABC = 60°. Calculate the length of AC, correct to 2 decimal places.",marks:7,scheme:["AC² = 8² + 10² − 2 × 8 × 10 × cos 60° (2).","= 64 + 100 − 80 = 84 (2).","AC = √84 = 9.17 cm (3)."],answer:"9.17 cm."},
  {label:"(c)",prompt:"A sector of a circle has radius 14 cm and an angle of 90° at the centre. Calculate its arc length and its area. Use π = 22/7.",marks:7,scheme:["Arc length = 90/360 × 2 × 22/7 × 14 (2).","= 22 cm (1).","Area = 90/360 × 22/7 × 14² (2).","= 154 cm² (1).","Units given correctly (1)."],answer:"Arc length = 22 cm; area = 154 cm²."}
 ]},
 {number:4,marks:20,parts:[
  {label:"(a)",prompt:"A bag contains 5 red, 3 blue and 2 green balls. Two balls are taken at random, one after another, without replacement. Find the probability that both are red.",marks:7,scheme:["Total balls = 10 (1).","P(first red) = 5/10 (2).","P(second red) = 4/9 (2).","P(both red) = 5/10 × 4/9 = 2/9 (2)."],answer:"2/9."},
  {label:"(b)",prompt:"The marks of 8 students are 45, 52, 60, 52, 38, 71, 52 and 60. Calculate the mean mark and state the mode.",marks:7,scheme:["Sum of marks = 430 (3).","Mean = 430 ÷ 8 = 53.75 (2).","Mode = 52 (2)."],answer:"Mean = 53.75; mode = 52."},
  {label:"(c)",prompt:"Find the median and the range of the marks in part (b).",marks:6,scheme:["Ordered marks: 38, 45, 52, 52, 52, 60, 60, 71 (1).","Median = (52 + 52) ÷ 2 = 52 (3).","Range = 71 − 38 = 33 (2)."],answer:"Median = 52; range = 33."}
 ]},
 {number:5,marks:20,parts:[
  {label:"(a)",prompt:"Given f(x) = 2x − 3 and g(x) = x² + 1, find f(g(2)) and g(f(2)).",marks:6,scheme:["g(2) = 5, so f(5) = 7 (3).","f(2) = 1, so g(1) = 2 (3)."],answer:"f(g(2)) = 7; g(f(2)) = 2."},
  {label:"(b)",prompt:"Find f(g(x)) in its simplest form.",marks:2,scheme:["f(x² + 1) = 2(x² + 1) − 3 (1).","= 2x² − 1 (1)."],answer:"2x² − 1."},
  {label:"(c)",prompt:"Solve the quadratic equation 2x² − 5x − 3 = 0 by factorisation.",marks:6,scheme:["Find two numbers with product −6 and sum −5: −6 and 1 (2).","Split the middle term: 2x² − 6x + x − 3 = 0 (2).","(x − 3)(2x + 1) = 0 (1).","x = 3 or x = −1/2 (1)."],answer:"x = 3 or x = −1/2."},
  {label:"(d)",prompt:"Given A = [[2, 1], [0, 3]] and B = [[1, 2], [1, 0]], find the product AB.",marks:6,scheme:["First row of AB: (2 × 1 + 1 × 1), (2 × 2 + 1 × 0) = (3, 4) (3).","Second row of AB: (0 × 1 + 3 × 1), (0 × 2 + 3 × 0) = (3, 0) (3)."],answer:"AB = [[3, 4], [3, 0]]."}
 ]}
]},
{
 id:"math-2025-p2",year:2025,subject:"Mathematics",paper:"Paper 2",duration:150,totalMarks:100,
 instructions:["Answer ALL questions.","Show all working clearly. Give exact answers where appropriate.","Diagrams are not drawn to scale."],
 questions:[
 {number:1,marks:20,parts:[
  {label:"(a)",prompt:"Differentiate y = 4x³ − 6x² + 5x − 7 with respect to x.",marks:4,scheme:["4x³ differentiates to 12x² (1).","−6x² differentiates to −12x (1).","5x differentiates to 5 (1).","The constant term becomes 0 (1)."],answer:"dy/dx = 12x² − 12x + 5."},
  {label:"(b)",prompt:"Find the equation of the tangent to the curve y = x² − 4x + 3 at the point where x = 3.",marks:8,scheme:["dy/dx = 2x − 4 (2).","At x = 3, dy/dx = 2 (2).","At x = 3, y = 9 − 12 + 3 = 0 (2).","Tangent: y − 0 = 2(x − 3), so y = 2x − 6 (2)."],answer:"y = 2x − 6."},
  {label:"(c)",prompt:"Find the stationary points of y = x³ − 3x² and determine the nature of each.",marks:8,scheme:["dy/dx = 3x² − 6x (2).","3x(x − 2) = 0, so x = 0 or x = 2 (2).","At x = 0, y = 0; at x = 2, y = 8 − 12 = −4 (2).","d²y/dx² = 6x − 6: at x = 0 it is −6 < 0, a maximum (1); at x = 2 it is 6 > 0, a minimum (1)."],answer:"Maximum at (0, 0); minimum at (2, −4)."}
 ]},
 {number:2,marks:20,parts:[
  {label:"(a)",prompt:"Solve sin θ = 0.5 for 0° ≤ θ ≤ 360°.",marks:6,scheme:["θ = sin⁻¹(0.5) = 30° (3).","Second solution θ = 180° − 30° = 150° (3)."],answer:"θ = 30° or 150°."},
  {label:"(b)",prompt:"In triangle ABC, angle A = 50°, angle B = 70° and side a = 12 cm, where a is opposite angle A. Calculate the length of side b, correct to 2 decimal places.",marks:7,scheme:["Angle C = 180° − 50° − 70° = 60° (1).","Sine rule: b / sin B = a / sin A (2).","b = 12 × sin 70° / sin 50° (2).","b = 12 × 0.9397 / 0.7660 = 14.72 cm (2)."],answer:"14.72 cm."},
  {label:"(c)",prompt:"A tower is 30 m high. Calculate the angle of elevation of its top from a point on the ground 40 m from its base. Give your answer correct to 1 decimal place.",marks:7,scheme:["tan θ = 30 / 40 = 0.75 (3).","θ = tan⁻¹ 0.75 (2).","θ = 36.9° (2)."],answer:"36.9°."}
 ]},
 {number:3,marks:20,parts:[
  {label:"(a)",prompt:"Vectors a = (3, −1) and b = (−2, 4). Find 2a − b.",marks:6,scheme:["2a = (6, −2) (2).","2a − b = (6 − (−2), −2 − 4) (2).","= (8, −6) (2)."],answer:"(8, −6)."},
  {label:"(b)",prompt:"Find the magnitude of vector a, correct to 2 decimal places.",marks:6,scheme:["|a| = √(3² + (−1)²) (3).","= √10 (1).","= 3.16 (2)."],answer:"3.16."},
  {label:"(c)",prompt:"Points P(1, 2), Q(4, 6) and R(7, 10). (i) Show that P, Q and R lie on a straight line. (ii) Find the ratio PQ : QR.",marks:8,scheme:["PQ = (4 − 1, 6 − 2) = (3, 4) (2).","QR = (7 − 4, 10 − 6) = (3, 4) (2).","PQ and QR are equal and share point Q, so P, Q and R are collinear (2).","PQ : QR = 1 : 1 (2)."],answer:"P, Q and R are collinear; PQ : QR = 1 : 1."}
 ]},
 {number:4,marks:20,parts:[
  {label:"(a)",prompt:"Given that log 2 = 0.3010 and log 3 = 0.4771, find (i) log 6 and (ii) log 12.",marks:6,scheme:["log 6 = log 2 + log 3 (2).","= 0.7781 (1).","log 12 = log 4 + log 3 = 2 log 2 + log 3 (2).","= 1.0791 (1)."],answer:"log 6 = 0.7781; log 12 = 1.0791."},
  {label:"(b)",prompt:"Solve log₂(x + 1) + log₂(x − 1) = 3.",marks:7,scheme:["Combine: log₂[(x + 1)(x − 1)] = 3 (2).","(x + 1)(x − 1) = 2³ = 8 (2).","x² − 1 = 8, so x² = 9 (1).","x = 3 (x = −3 is rejected because x − 1 must be positive) (2)."],answer:"x = 3."},
  {label:"(c)",prompt:"Solve 2^(x + 1) = 4^(x − 1).",marks:7,scheme:["Write 4 as 2²: 4^(x−1) = 2^(2x − 2) (3).","Equate the indices: x + 1 = 2x − 2 (2).","x = 3 (2)."],answer:"x = 3."}
 ]},
 {number:5,marks:20,parts:[
  {label:"(a)",prompt:"Calculate the simple interest earned on KSh 50,000 invested for 3 years at 6% per annum.",marks:8,scheme:["I = PRT / 100 (3).","= 50,000 × 6 × 3 / 100 (3).","Interest = KSh 9,000 (2)."],answer:"KSh 9,000."},
  {label:"(b)",prompt:"KSh 20,000 is invested at 10% per annum compound interest for 2 years. Calculate the total interest earned.",marks:6,scheme:["A = P(1 + r/100)ⁿ (2).","A = 20,000 × 1.1² = 24,200 (2).","Interest = 24,200 − 20,000 = KSh 4,200 (2)."],answer:"KSh 4,200."},
  {label:"(c)",prompt:"A trader buys a phone for KSh 12,000 and sells it for KSh 14,400. Calculate the percentage profit.",marks:6,scheme:["Profit = 14,400 − 12,000 = KSh 2,400 (2).","Percentage profit = 2,400 / 12,000 × 100 (2).","= 20% (2)."],answer:"20%."}
 ]}
]},
{
 id:"phy-2025-p1",year:2025,subject:"Physics",paper:"Paper 1",duration:120,totalMarks:80,
 instructions:["Answer ALL questions.","Show all working and state units clearly.","Take g = 10 m/s² where needed."],
 questions:[
 {number:1,marks:20,parts:[
  {label:"(a)",prompt:"A car accelerates uniformly from rest to 20 m/s in 8 seconds. Calculate its acceleration and the distance it travels in this time.",marks:6,scheme:["a = (v − u) / t = (20 − 0) / 8 (2).","a = 2.5 m/s² (1).","s = ½at² = ½ × 2.5 × 8² (2).","s = 80 m (1)."],answer:"Acceleration = 2.5 m/s²; distance = 80 m."},
  {label:"(b)",prompt:"A stone is dropped from rest from the top of a cliff. Calculate its speed after 3 seconds and the distance it has fallen by then.",marks:6,scheme:["v = u + gt = 0 + 10 × 3 (2).","v = 30 m/s (1).","s = ½gt² = ½ × 10 × 9 (2).","s = 45 m (1)."],answer:"Speed = 30 m/s; distance = 45 m."},
  {label:"(c)",prompt:"A ball of mass 0.4 kg moving at 6 m/s hits a wall and rebounds at 4 m/s. It is in contact with the wall for 0.02 s. Taking the initial direction as positive, calculate (i) the change in momentum of the ball and (ii) the average force the wall exerts on the ball.",marks:8,scheme:["Momentum before = 0.4 × 6 = 2.4 kg m/s (2).","Momentum after = 0.4 × (−4) = −1.6 kg m/s (2).","Change in momentum = −1.6 − 2.4 = −4.0 kg m/s, magnitude 4.0 kg m/s (2).","Force = change in momentum / time = 4.0 / 0.02 = 200 N (2)."],answer:"Change in momentum = 4.0 kg m/s (opposite to the initial direction); average force = 200 N."}
 ]},
 {number:2,marks:20,parts:[
  {label:"(a)",prompt:"A spring of natural length 10 cm stretches to 14 cm when a 2 N load hangs from it. Assuming Hooke's law applies, calculate (i) the spring constant and (ii) the length of the spring when the load is 5 N.",marks:6,scheme:["Extension = 14 − 10 = 4 cm = 0.04 m (1).","k = F / e = 2 / 0.04 = 50 N/m (2).","Extension for 5 N = 5 / 50 = 0.10 m (2).","Length = 10 cm + 10 cm = 20 cm (1)."],answer:"k = 50 N/m; length = 20 cm."},
  {label:"(b)",prompt:"A block of mass 6 kg rests on a horizontal table. The area of its base in contact with the table is 0.02 m². Calculate the pressure it exerts on the table.",marks:6,scheme:["Weight = mg = 6 × 10 = 60 N (2).","Pressure = F / A = 60 / 0.02 (2).","= 3,000 Pa (2)."],answer:"3,000 Pa."},
  {label:"(c)",prompt:"A 2 kg object is lifted vertically through 5 m at constant speed. (a) Calculate its gain in gravitational potential energy. (b) State the work done in lifting it and explain your answer. (c) The object is then released and falls freely from rest through 5 m. Calculate its speed just before it lands.",marks:8,scheme:["(a) PE = mgh = 2 × 10 × 5 (2).","(a) = 100 J (1).","(b) Speed is constant, so the work done equals the gain in PE (1).","(b) Work done = 100 J (1).","(c) v² = 2gh = 2 × 10 × 5 (2).","(c) v = 10 m/s (1)."],answer:"(a) 100 J; (b) 100 J, equal to the gain in PE; (c) 10 m/s."}
 ]},
 {number:3,marks:20,parts:[
  {label:"(a)",prompt:"A 12 Ω resistor and a 6 Ω resistor are connected in series across a 36 V supply. Calculate the total resistance and the current in the circuit.",marks:6,scheme:["R = 12 + 6 = 18 Ω (2).","I = V / R = 36 / 18 (2).","I = 2 A (2)."],answer:"R = 18 Ω; I = 2 A."},
  {label:"(b)",prompt:"A 6 Ω resistor and a 3 Ω resistor are connected in parallel. Calculate their combined resistance.",marks:6,scheme:["1/R = 1/6 + 1/3 (3).","1/R = 1/2, so R = 2 Ω (3)."],answer:"2 Ω."},
  {label:"(c)",prompt:"An electric kettle rated at 2.0 kW operates at 240 V for 3 minutes. (a) Calculate the current. (b) Calculate the energy used in kWh. (c) Calculate the energy used in joules.",marks:8,scheme:["(a) I = P / V = 2,000 / 240 (2).","(a) I = 8.3 A (1).","(b) Time = 3 min = 0.05 h (1).","(b) Energy = 2 kW × 0.05 h = 0.1 kWh (2).","(c) 1 kWh = 3.6 × 10⁶ J, so 0.1 kWh = 3.6 × 10⁵ J (2)."],answer:"(a) 8.3 A; (b) 0.1 kWh; (c) 3.6 × 10⁵ J."}
 ]},
 {number:4,marks:20,parts:[
  {label:"(a)",prompt:"A wave has a frequency of 50 Hz and a wavelength of 4 m. Calculate the speed of the wave.",marks:6,scheme:["v = fλ (2).","v = 50 × 4 (2).","v = 200 m/s (2)."],answer:"200 m/s."},
  {label:"(b)",prompt:"A ray of light travels from air into glass of refractive index 1.5. The angle of incidence is 30°. Calculate the angle of refraction, correct to 1 decimal place.",marks:6,scheme:["sin i / sin r = n (2).","sin r = sin 30° / 1.5 = 0.5 / 1.5 = 0.333 (2).","r = 19.5° (2)."],answer:"19.5°."},
  {label:"(c)",prompt:"A converging lens has a focal length of 10 cm. An object is placed 15 cm from the lens. Using 1/f = 1/u + 1/v, calculate (a) the image distance and (b) the linear magnification.",marks:8,scheme:["(a) 1/v = 1/f − 1/u (2).","(a) 1/v = 1/10 − 1/15 = 1/30 (2).","(a) v = 30 cm (1).","(b) Magnification m = v / u (1).","(b) m = 30 / 15 (1).","(b) m = 2 (1)."],answer:"(a) 30 cm; (b) magnification = 2."}
 ]}
]},
{
 id:"phy-2025-p2",year:2025,subject:"Physics",paper:"Paper 2",duration:120,totalMarks:80,
 instructions:["Answer ALL questions.","Show all working and state units clearly.","Take g = 10 m/s² where needed."],
 questions:[
 {number:1,marks:20,parts:[
  {label:"(a)",prompt:"A 0.5 kg block of metal cools from 90°C to 30°C. The specific heat capacity of the metal is 400 J/kg°C. Calculate the heat lost by the block.",marks:6,scheme:["Change in temperature = 90 − 30 = 60°C (1).","Q = mcΔθ (2).","Q = 0.5 × 400 × 60 = 12,000 J (3)."],answer:"12,000 J."},
  {label:"(b)",prompt:"Calculate the energy needed to melt 0.2 kg of ice at 0°C. The specific latent heat of fusion of ice is 3.3 × 10⁵ J/kg.",marks:6,scheme:["Q = mL (3).","Q = 0.2 × 3.3 × 10⁵ = 66,000 J (3)."],answer:"66,000 J."},
  {label:"(c)",prompt:"(a) Explain why metals are good conductors of heat. (b) State two ways heat loss is reduced in a vacuum flask. (c) Explain how loft insulation reduces heat loss from a house.",marks:8,scheme:["(a) Metals contain free electrons (1).","(a) These electrons carry energy through the metal (1).","(a) by colliding with atoms and transferring kinetic energy (1).","(b) The vacuum prevents conduction and convection (1).","(b) Silvered walls reduce heat loss by radiation (1).","(c) Trapped air is a poor conductor of heat (2).","(c) Air cannot circulate, so convection is reduced (1)."],answer:"(a) Free electrons carry energy; (b) vacuum and silvered walls; (c) trapped air is a poor conductor and limits convection."}
 ]},
 {number:2,marks:20,parts:[
  {label:"(a)",prompt:"A sample contains 800 g of a radioactive isotope with a half-life of 6 days. Calculate the mass remaining after 18 days.",marks:6,scheme:["18 days = 3 half-lives (2).","Mass remaining = 800 / 2³ (2).","= 100 g (2)."],answer:"100 g."},
  {label:"(b)",prompt:"Identify the radiation that (i) is stopped by a sheet of paper and (ii) can pass through thick lead. Then state the charge on a beta particle.",marks:6,scheme:["Alpha radiation is stopped by a sheet of paper (2).","Gamma radiation can pass through thick lead (2).","A beta particle is negatively charged (2)."],answer:"Alpha; gamma; negative."},
  {label:"(c)",prompt:"Uranium-238 (²³⁸₉₂U) decays by emitting an alpha particle (⁴₂He). (i) Complete the nuclear equation: ²³⁸₉₂U → ? + ⁴₂He. (ii) Explain why alpha particles are highly ionising but have a short range.",marks:8,scheme:["(i) Mass number: 238 − 4 = 234 (1).","(i) Atomic number: 92 − 2 = 90 (1).","(i) The element with atomic number 90 is thorium, Th (2).","(ii) Alpha particles are heavy and carry a large +2 charge (2).","(ii) They strongly ionise the atoms they pass, losing energy quickly, so the range is short (2)."],answer:"(i) ²³⁴₉₀Th; (ii) heavy, highly charged, and they lose energy quickly."}
 ]},
 {number:3,marks:20,parts:[
  {label:"(a)",prompt:"A transformer has 400 turns on its primary coil and 1,600 turns on its secondary coil. The input voltage is 30 V. Calculate the output voltage and state whether the transformer is step-up or step-down.",marks:6,scheme:["Vs / Vp = Ns / Np (2).","Vs = 30 × 1,600 / 400 (2).","Vs = 120 V; step-up transformer (2)."],answer:"120 V; step-up."},
  {label:"(b)",prompt:"A straight wire of length 0.2 m carrying a current of 5 A lies at right angles to a magnetic field of flux density 0.4 T. Calculate the force on the wire and state how its direction is found.",marks:6,scheme:["F = BIL (2).","F = 0.4 × 5 × 0.2 = 0.4 N (2).","Direction is found using Fleming's left-hand rule (2)."],answer:"0.4 N; Fleming's left-hand rule."},
  {label:"(c)",prompt:"A 3.0 kW electric heater is connected to a 240 V mains supply. (a) Explain the purpose of the earth wire. (b) Calculate the current in the heater. (c) State the fuse rating that should be used and justify your answer.",marks:8,scheme:["(a) It carries current to earth if a fault occurs (1).","(a) This makes the fuse blow so the appliance case does not stay live (1).","(b) I = P / V = 3,000 / 240 (2).","(b) I = 12.5 A (1).","(c) The current is 12.5 A, so a 13 A fuse is chosen (2).","(c) The fuse must be just above the normal current (1)."],answer:"(a) Safety path to earth; (b) 12.5 A; (c) 13 A fuse."}
 ]},
 {number:4,marks:20,parts:[
  {label:"(a)",prompt:"A lever has a 300 N load placed 0.25 m from the pivot. An effort is applied 1.25 m from the pivot on the opposite side. Calculate the effort needed to balance the lever.",marks:6,scheme:["Moment of load = 300 × 0.25 = 75 N m (2).","Moment of effort = F × 1.25 (2).","F = 75 / 1.25 = 60 N (2)."],answer:"60 N."},
  {label:"(b)",prompt:"Explain why a dam wall is thicker at the base than at the top.",marks:3,scheme:["Pressure in a liquid increases with depth (1).","The base experiences the greatest pressure (1).","so the wall must be thicker there to withstand the greater force (1)."],answer:"Pressure increases with depth, so the base must be stronger."},
  {label:"(c)",prompt:"Calculate the pressure at the base of a water tank that is 3 m deep. (Density of water = 1,000 kg/m³, g = 10 m/s².)",marks:3,scheme:["P = hρg (1).","= 3 × 1,000 × 10 (1).","= 30,000 Pa (1)."],answer:"30,000 Pa."},
  {label:"(d)",prompt:"A block of wood of volume 0.002 m³ has a mass of 1.2 kg. (i) Calculate its density. (ii) State and explain whether the block floats in water. (iii) Calculate the volume of water displaced when the block floats. (Density of water = 1,000 kg/m³, g = 10 m/s².)",marks:8,scheme:["(i) Density = mass / volume = 1.2 / 0.002 = 600 kg/m³ (3).","(ii) Its density is less than 1,000 kg/m³, so it floats (2).","(iii) Weight = 12 N = upthrust = ρgV (2).","(iii) V displaced = 12 / (1,000 × 10) = 0.0012 m³ (1)."],answer:"(i) 600 kg/m³; (ii) it floats; (iii) 0.0012 m³."}
 ]}
]},
{
 id:"math-2026-p1",year:2026,subject:"Mathematics",paper:"Paper 1",duration:150,totalMarks:100,
 instructions:["Answer ALL questions.","Show all working clearly. Unsupported answers may not earn full marks.","Give fractions in their lowest terms unless told otherwise."],
 questions:[
 {number:1,marks:20,parts:[
  {label:"(a)",prompt:"Simplify (2/5 + 3/10) × 4 ÷ 1.4, giving your answer as a whole number.",marks:8,scheme:["2/5 = 4/10, so 4/10 + 3/10 = 7/10 (2).","7/10 × 4 = 28/10 = 2.8 (3).","2.8 ÷ 1.4 = 2 (3)."],answer:"2."},
  {label:"(b)",prompt:"A shopkeeper buys 40 exercise books at KSh 35 each. He sells 34 of them at KSh 50 each and cannot sell the other 6. Calculate his profit.",marks:6,scheme:["Cost price = 40 × 35 = KSh 1,400 (2).","Sales = 34 × 50 = KSh 1,700 (2).","Profit = 1,700 − 1,400 = KSh 300 (2)."],answer:"KSh 300."},
  {label:"(c)",prompt:"Without using a calculator, evaluate (5³ × 25²) ÷ 125.",marks:6,scheme:["Write 25² as 5⁴, so the expression is 5³ × 5⁴ ÷ 5³ (2).","= 5⁴ (2).","= 625 (2)."],answer:"625."}
 ]},
 {number:2,marks:20,parts:[
  {label:"(a)",prompt:"Solve the simultaneous equations 3x + 2y = 13 and x − y = 1.",marks:8,scheme:["x = y + 1 (2).","3(y + 1) + 2y = 13 (2).","5y = 10, so y = 2 (2).","x = 3 (2)."],answer:"x = 3, y = 2."},
  {label:"(b)",prompt:"Solve the inequality 3(x + 2) ≥ 2x + 9.",marks:6,scheme:["Expand: 3x + 6 ≥ 2x + 9 (2).","Collect terms: x ≥ 3 (2).","Answer x ≥ 3 (2)."],answer:"x ≥ 3."},
  {label:"(c)",prompt:"Make y the subject of the formula 2y/3 − x = 5.",marks:6,scheme:["Add x to both sides: 2y/3 = x + 5 (2).","Multiply by 3: 2y = 3x + 15 (2).","y = (3x + 15) / 2 (2)."],answer:"y = (3x + 15) / 2."}
 ]},
 {number:3,marks:20,parts:[
  {label:"(a)",prompt:"A rectangular tank is 1.2 m long, 0.8 m wide and 0.5 m deep. Calculate its volume in litres when full. (1 m³ = 1,000 litres.)",marks:6,scheme:["Volume = l × w × h (2).","1.2 × 0.8 × 0.5 = 0.48 m³ (2).","= 480 litres (2)."],answer:"480 litres."},
  {label:"(b)",prompt:"Triangle PQR has PQ = 9 cm, QR = 12 cm and PR = 15 cm. Show that angle PQR = 90°.",marks:7,scheme:["9² + 12² = 81 + 144 = 225 (3).","15² = 225, so the triangle satisfies Pythagoras' theorem (2).","Therefore angle PQR = 90° (2)."],answer:"Angle PQR = 90°."},
  {label:"(c)",prompt:"The interior angle of a regular polygon is 150°. Find (i) the number of sides and (ii) the sum of all its interior angles.",marks:7,scheme:["Exterior angle = 180° − 150° = 30° (2).","Number of sides n = 360° / 30° = 12 (2).","Sum of interior angles = (12 − 2) × 180° = 1,800° (3)."],answer:"(i) 12 sides; (ii) 1,800°."}
 ]},
 {number:4,marks:20,parts:[
  {label:"(a)",prompt:"A fair die is rolled once. Find the probability of getting (i) a prime number and (ii) a number greater than 4.",marks:7,scheme:["Prime numbers on a die: 2, 3 and 5 (2).","P(prime) = 3/6 = 1/2 (2).","P(greater than 4) = 2/6 = 1/3 (3)."],answer:"(i) 1/2; (ii) 1/3."},
  {label:"(b)",prompt:"The number of pupils absent over five days was: Monday 4, Tuesday 6, Wednesday 3, Thursday 5 and Friday 2. Calculate the mean and the median.",marks:7,scheme:["Total = 4 + 6 + 3 + 5 + 2 = 20 (2).","Mean = 20 ÷ 5 = 4 (2).","Ordered: 2, 3, 4, 5, 6, so the median = 4 (3)."],answer:"Mean = 4; median = 4."},
  {label:"(c)",prompt:"A pie chart shows the favourite fruits of 360 pupils. The sector for mango has an angle of 75°. Calculate the number of pupils who chose mango.",marks:6,scheme:["Fraction of pupils = 75/360 (2).","Number = 75/360 × 360 (2).","= 75 pupils (2)."],answer:"75 pupils."}
 ]},
 {number:5,marks:20,parts:[
  {label:"(a)",prompt:"Points A(1, 2) and B(4, 6) lie on a straight line. (i) Find the gradient of AB. (ii) Find the equation of the line AB.",marks:6,scheme:["Gradient = (6 − 2) / (4 − 1) = 4/3 (2).","y − 2 = 4/3(x − 1) (2).","y = 4/3 x + 2/3, or 3y − 4x − 2 = 0 (2)."],answer:"(i) 4/3; (ii) y = 4/3 x + 2/3."},
  {label:"(b)",prompt:"Given the matrix M = [[3, 1], [2, 4]], find the inverse of M.",marks:6,scheme:["Determinant = 3 × 4 − 1 × 2 = 10 (2).","Swap the leading diagonal and change the signs of the other two entries (2).","M⁻¹ = (1/10) [[4, −1], [−2, 3]] (2)."],answer:"M⁻¹ = (1/10) [[4, −1], [−2, 3]]."},
  {label:"(c)",prompt:"Rationalise the denominator of 5 / (2 + √3) and simplify.",marks:8,scheme:["Multiply top and bottom by the conjugate 2 − √3 (2).","Denominator = 4 − 3 = 1 (3).","Answer = 10 − 5√3 (3)."],answer:"10 − 5√3."}
 ]}
]},
{
 id:"math-2026-p2",year:2026,subject:"Mathematics",paper:"Paper 2",duration:150,totalMarks:100,
 instructions:["Answer ALL questions.","Show all working clearly. Give exact answers where appropriate.","Diagrams are not drawn to scale."],
 questions:[
 {number:1,marks:20,parts:[
  {label:"(a)",prompt:"Differentiate y = 3x⁴ − 2x³ + x − 5 with respect to x.",marks:4,scheme:["3x⁴ differentiates to 12x³ (1).","−2x³ differentiates to −6x² (1).","x differentiates to 1 (1).","The constant term becomes 0 (1)."],answer:"dy/dx = 12x³ − 6x² + 1."},
  {label:"(b)",prompt:"A curve has equation y = x³ − 6x² + 9x + 1. Find the coordinates of its stationary points and determine the nature of each.",marks:8,scheme:["dy/dx = 3x² − 12x + 9 (2).","3(x − 1)(x − 3) = 0, so x = 1 or x = 3 (2).","At x = 1, y = 5; at x = 3, y = 1 (2).","d²y/dx² = 6x − 12: at (1, 5) it is −6 < 0, a maximum (1); at (3, 1) it is 6 > 0, a minimum (1)."],answer:"Maximum at (1, 5); minimum at (3, 1)."},
  {label:"(c)",prompt:"A rectangle has a perimeter of 40 cm. Find the maximum possible area of the rectangle.",marks:8,scheme:["Let the length be x, so the width is 20 − x (1).","Area A = x(20 − x) = 20x − x² (2).","dA/dx = 20 − 2x = 0, so x = 10 (2).","Maximum area = 10 × 10 = 100 cm², when the rectangle is a square (3)."],answer:"100 cm²."}
 ]},
 {number:2,marks:20,parts:[
  {label:"(a)",prompt:"Solve cos θ = −0.5 for 0° ≤ θ ≤ 360°.",marks:6,scheme:["cos⁻¹(0.5) = 60° (2).","θ = 180° − 60° = 120° (2).","θ = 180° + 60° = 240° (2)."],answer:"θ = 120° or 240°."},
  {label:"(b)",prompt:"In triangle XYZ, XY = 8 cm, angle X = 40° and angle Y = 75°. Calculate the length of YZ, correct to 2 decimal places.",marks:7,scheme:["Angle Z = 180° − 40° − 75° = 65° (1).","Sine rule: YZ / sin 40° = XY / sin 65° (2).","YZ = 8 × sin 40° / sin 65° (2).","YZ = 5.67 cm (2)."],answer:"5.67 cm."},
  {label:"(c)",prompt:"A ladder 6.5 m long leans against a vertical wall with its foot 2.5 m from the wall. Calculate the angle the ladder makes with the ground, correct to 1 decimal place.",marks:7,scheme:["cos θ = 2.5 / 6.5 (3).","θ = cos⁻¹(0.3846) (2).","θ = 67.4° (2)."],answer:"67.4°."}
 ]},
 {number:3,marks:20,parts:[
  {label:"(a)",prompt:"Vectors p = (4, −2) and q = (1, 5). Find 3p + 2q.",marks:6,scheme:["3p = (12, −6) (2).","2q = (2, 10) (2).","3p + 2q = (14, 4) (2)."],answer:"(14, 4)."},
  {label:"(b)",prompt:"Using the vectors p and q in part (a), find the magnitude of p − q in surd form.",marks:6,scheme:["p − q = (3, −7) (2).","|p − q|² = 3² + (−7)² = 58 (2).","|p − q| = √58 (2)."],answer:"√58."},
  {label:"(c)",prompt:"Points A(2, 1), B(8, 5) and C(5, 9) are given. M is the midpoint of AB. (i) Find the coordinates of M. (ii) Find the length of CM.",marks:8,scheme:["(i) x-coordinate = (2 + 8) / 2 = 5 and y-coordinate = (1 + 5) / 2 = 3 (2).","(i) M(5, 3) (1).","(ii) CM = (5 − 5, 3 − 9) = (0, −6) (2).","(ii) |CM| = √(0² + 6²) = 6 (3)."],answer:"(i) M(5, 3); (ii) CM = 6."}
 ]},
 {number:4,marks:20,parts:[
  {label:"(a)",prompt:"Evaluate 27^(2/3) × 9^(−1/2) without using a calculator.",marks:6,scheme:["27^(2/3) = (27^(1/3))² = 3² = 9 (3).","9^(−1/2) = 1/3 (2).","Product = 9 × 1/3 = 3 (1)."],answer:"3."},
  {label:"(b)",prompt:"Solve log₃ x + log₃ (x − 2) = 1.",marks:7,scheme:["Combine: log₃ [x(x − 2)] = 1 (2).","x(x − 2) = 3, so x² − 2x − 3 = 0 (2).","(x − 3)(x + 1) = 0 (1).","x = 3; x = −1 is rejected because x − 2 must be positive (2)."],answer:"x = 3."},
  {label:"(c)",prompt:"The first term of an arithmetic sequence is 7 and the common difference is 4. The sum of the first n terms is 348. Find n.",marks:7,scheme:["Sₙ = n/2 [2a + (n − 1)d] (2).","348 = n/2 (14 + 4n − 4), so 2n² + 5n = 348 (2).","2n² + 5n − 348 = (n − 12)(2n + 29) = 0 (2).","n = 12; n = −14.5 is rejected (1)."],answer:"n = 12."}
 ]},
 {number:5,marks:20,parts:[
  {label:"(a)",prompt:"A loan of KSh 80,000 is repaid after 2 years with simple interest at 12% per annum. Calculate the total amount repaid.",marks:8,scheme:["Interest = PRT / 100 (2).","Interest = 80,000 × 12 × 2 / 100 (3).","Total repaid = 80,000 + 19,200 = KSh 99,200 (3)."],answer:"KSh 99,200."},
  {label:"(b)",prompt:"KSh 50,000 is invested for 3 years at 8% per annum, compounded annually. Calculate its value after 3 years, to the nearest shilling.",marks:6,scheme:["A = P(1 + r/100)ⁿ (2).","1.08³ = 1.259712 (2).","A = 50,000 × 1.259712 = KSh 62,986 (2)."],answer:"KSh 62,986."},
  {label:"(c)",prompt:"A dealer sells a television for KSh 27,500 at a loss of 12%. Find the cost price.",marks:6,scheme:["88% of the cost price = 27,500 (2).","Cost price = 27,500 ÷ 0.88 (2).","= KSh 31,250 (2)."],answer:"KSh 31,250."}
 ]}
]},
{
 id:"phy-2026-p1",year:2026,subject:"Physics",paper:"Paper 1",duration:120,totalMarks:80,
 instructions:["Answer ALL questions.","Show all working and state units clearly.","Take g = 10 m/s² where needed."],
 questions:[
 {number:1,marks:20,parts:[
  {label:"(a)",prompt:"A 1,500 kg bus accelerates from rest at 2 m/s² on a level road. Calculate the resultant force on the bus and its speed after 5 seconds.",marks:6,scheme:["F = ma (2).","F = 1,500 × 2 = 3,000 N (1).","v = u + at = 0 + 2 × 5 (2).","v = 10 m/s (1)."],answer:"F = 3,000 N; v = 10 m/s."},
  {label:"(b)",prompt:"A constant force of 12 N acts on a trolley for 4 seconds. Calculate the impulse of the force and the change in momentum of the trolley.",marks:6,scheme:["Impulse = F × t = 12 × 4 (3).","= 48 N s (1).","Change in momentum equals the impulse = 48 kg m/s (2)."],answer:"Impulse = 48 N s; change in momentum = 48 kg m/s."},
  {label:"(c)",prompt:"A 5 kg block is pulled along a rough horizontal floor by a 30 N force. The frictional force is 8 N. (i) Calculate the resultant force. (ii) Calculate the acceleration. (iii) State the direction of the frictional force.",marks:8,scheme:["Resultant force = 30 − 8 = 22 N (3).","a = F / m = 22 / 5 (2).","a = 4.4 m/s² (1).","Friction acts opposite to the direction of motion (2)."],answer:"(i) 22 N; (ii) 4.4 m/s²; (iii) opposite to the motion."}
 ]},
 {number:2,marks:20,parts:[
  {label:"(a)",prompt:"A 5 kg box is pushed 6 m along a horizontal floor by a 40 N force acting in the direction of motion. Calculate the work done.",marks:6,scheme:["Work done = F × d (2).","= 40 × 6 (2).","= 240 J (2)."],answer:"240 J."},
  {label:"(b)",prompt:"A pump raises 600 kg of water through a height of 10 m in 60 seconds. Calculate (i) the work done and (ii) the power output of the pump.",marks:6,scheme:["(i) W = mgh (2).","(i) W = 600 × 10 × 10 = 60,000 J (1).","(ii) P = W / t (2).","(ii) P = 60,000 / 60 = 1,000 W (1)."],answer:"(i) 60,000 J; (ii) 1,000 W."},
  {label:"(c)",prompt:"A pendulum bob of mass 0.2 kg is released from a height of 0.5 m above its lowest point. Assuming no energy is lost, calculate (i) its potential energy at the release point and (ii) its speed at the lowest point.",marks:8,scheme:["(i) PE = mgh = 0.2 × 10 × 0.5 (2).","(i) PE = 1 J (1).","(ii) All the potential energy becomes kinetic energy, so ½mv² = 1 J (2).","(ii) v² = 10, so v = 3.16 m/s (3)."],answer:"(i) 1 J; (ii) 3.16 m/s."}
 ]},
 {number:3,marks:20,parts:[
  {label:"(a)",prompt:"Three resistors of 4 Ω, 6 Ω and 12 Ω are connected in parallel across a 12 V battery. Calculate the total resistance and the total current from the battery.",marks:6,scheme:["1/R = 1/4 + 1/6 + 1/12 (2).","R = 2 Ω (2).","I = V / R = 12 / 2 = 6 A (2)."],answer:"R = 2 Ω; I = 6 A."},
  {label:"(b)",prompt:"A current of 0.5 A flows through a lamp for 2 minutes. Calculate the charge that flows and the number of electrons that pass. (e = 1.6 × 10⁻¹⁹ C.)",marks:6,scheme:["Q = It (2).","Q = 0.5 × 120 = 60 C (1).","n = Q / e (2).","n = 60 / 1.6 × 10⁻¹⁹ = 3.75 × 10²⁰ electrons (1)."],answer:"60 C; 3.75 × 10²⁰ electrons."},
  {label:"(c)",prompt:"(a) State two factors that increase the e.m.f. induced in a coil. (b) A 0.2 m wire moves at 5 m/s at right angles to a magnetic field of flux density 0.4 T. Calculate the e.m.f. induced across the wire. (c) State Lenz's law.",marks:8,scheme:["(a) More turns on the coil (1).","(a) A stronger magnetic field or faster relative motion (1).","(b) e = Blv (2).","(b) e = 0.4 × 0.2 × 5 (1).","(b) e = 0.4 V (1).","(c) The induced current flows in a direction that opposes the change producing it (2)."],answer:"(a) more turns; stronger field or faster motion; (b) 0.4 V; (c) induced current opposes the change."}
 ]},
 {number:4,marks:20,parts:[
  {label:"(a)",prompt:"A sound wave has a frequency of 340 Hz and travels at 340 m/s in air. Calculate its wavelength.",marks:6,scheme:["λ = v / f (2).","λ = 340 / 340 (2).","λ = 1 m (2)."],answer:"1 m."},
  {label:"(b)",prompt:"State two differences between transverse and longitudinal waves, and give one example of each.",marks:6,scheme:["Transverse: particles vibrate perpendicular to the direction of energy transfer (1).","Longitudinal: particles vibrate parallel to the direction of energy transfer (1).","Example of a transverse wave: light or water waves (2).","Example of a longitudinal wave: sound (2)."],answer:"Transverse waves vibrate at right angles to travel; longitudinal waves vibrate along it. Examples: light (transverse), sound (longitudinal)."},
  {label:"(c)",prompt:"An object is placed 20 cm in front of a plane mirror. (i) State the distance of the image from the mirror. (ii) Give two characteristics of the image. (iii) Explain why the image is described as virtual.",marks:8,scheme:["(i) The image is 20 cm behind the mirror (2).","(ii) Upright, virtual, same size and laterally inverted: any two (4).","(iii) Light rays appear to come from the image but do not actually pass through it (2)."],answer:"(i) 20 cm behind the mirror; (ii) upright, virtual, same size, laterally inverted; (iii) rays only appear to come from it."}
 ]}
]},
{
 id:"phy-2026-p2",year:2026,subject:"Physics",paper:"Paper 2",duration:120,totalMarks:80,
 instructions:["Answer ALL questions.","Show all working and state units clearly.","Take g = 10 m/s² where needed."],
 questions:[
 {number:1,marks:20,parts:[
  {label:"(a)",prompt:"A 2 kg block of aluminium is heated from 20°C to 80°C. The specific heat capacity of aluminium is 900 J/kg°C. Calculate the energy supplied.",marks:6,scheme:["Change in temperature = 80 − 20 = 60°C (1).","Q = mcΔθ (2).","Q = 2 × 900 × 60 = 108,000 J (3)."],answer:"108,000 J."},
  {label:"(b)",prompt:"Calculate the energy needed to change 0.5 kg of water at 100°C into steam at 100°C. The specific latent heat of vaporisation of water is 2.26 × 10⁶ J/kg.",marks:6,scheme:["Q = mL (3).","Q = 0.5 × 2.26 × 10⁶ = 1.13 × 10⁶ J (3)."],answer:"1.13 × 10⁶ J."},
  {label:"(c)",prompt:"(a) Define specific heat capacity. (b) Explain why a sea breeze blows during the day, referring to specific heat capacity. (c) Name the energy transfer process by which hot air rises.",marks:8,scheme:["(a) The energy needed to raise the temperature of 1 kg of a substance by 1°C (2).","(b) Land has a lower specific heat capacity than water (1).","(b) so land heats up faster during the day (1).","(b) Air above the land becomes warmer and rises, and cooler air from the sea moves in (2).","(c) Convection (2)."],answer:"(a) energy to raise 1 kg by 1°C; (b) land heats faster than water, so air rises over land; (c) convection."}
 ]},
 {number:2,marks:20,parts:[
  {label:"(a)",prompt:"A radioactive source has a half-life of 4 hours. Calculate the fraction of the sample remaining after 12 hours.",marks:6,scheme:["Number of half-lives = 12 ÷ 4 = 3 (2).","Fraction remaining = (1/2)³ (2).","= 1/8 (2)."],answer:"1/8."},
  {label:"(b)",prompt:"State the nature of each of the following: alpha radiation, beta radiation and gamma radiation.",marks:6,scheme:["Alpha: a helium nucleus, which is positively charged (2).","Beta: a fast-moving electron emitted from the nucleus (2).","Gamma: electromagnetic radiation with no charge and no mass (2)."],answer:"Alpha: helium nucleus; beta: fast electron; gamma: electromagnetic wave."},
  {label:"(c)",prompt:"(i) Complete the nuclear equation for the beta decay of carbon-14: ¹⁴₆C → ? + ⁰₋₁e. (ii) Explain why beta particles are less ionising than alpha particles but more penetrating.",marks:8,scheme:["(i) The mass number stays 14 (1).","(i) The atomic number increases from 6 to 7 (2).","(i) The element with atomic number 7 is nitrogen, N (1).","(ii) Beta particles are smaller and carry a smaller charge (1).","(ii) so they ionise less (1).","(ii) They travel further through matter, so they are more penetrating (2)."],answer:"(i) ¹⁴₇N; (ii) smaller charge means less ionisation but greater penetration."}
 ]},
 {number:3,marks:20,parts:[
  {label:"(a)",prompt:"A step-down transformer has 2,000 turns on its primary coil and 100 turns on its secondary coil. The primary voltage is 4,000 V. Calculate the secondary voltage.",marks:6,scheme:["Vs / Vp = Ns / Np (2).","Vs = 4,000 × 100 / 2,000 (2).","Vs = 200 V (2)."],answer:"200 V."},
  {label:"(b)",prompt:"Explain why high voltages are used to transmit electricity over long distances.",marks:6,scheme:["For the same power, a high voltage gives a low current (2).","Power lost in the cables is I²R, so it is reduced (2).","Less energy is wasted as heat in the cables (2)."],answer:"High voltage means low current, which reduces power lost as heat."},
  {label:"(c)",prompt:"A 1.5 kW electric iron is used for 2 hours each day. (i) Calculate the energy used per day in kWh. (ii) Calculate the cost per day at KSh 20 per kWh. (iii) State the unit in which the electricity meter records energy.",marks:8,scheme:["(i) E = P × t (2).","(i) E = 1.5 × 2 = 3 kWh (1).","(ii) Cost = 3 × 20 (2).","(ii) Cost = KSh 60 (1).","(iii) The kilowatt-hour, kWh (2)."],answer:"(i) 3 kWh; (ii) KSh 60; (iii) kWh."}
 ]},
 {number:4,marks:20,parts:[
  {label:"(a)",prompt:"A 500 N load is placed 0.4 m from a pivot. How far from the pivot, on the other side, must a 200 N weight be placed to balance the beam?",marks:6,scheme:["Anticlockwise moment = 500 × 0.4 = 200 N m (2).","Clockwise moment = 200 × d (2).","d = 200 / 200 = 1 m (2)."],answer:"1 m."},
  {label:"(b)",prompt:"(i) Define pressure and state its SI unit. (ii) Calculate the pressure exerted by a force of 240 N acting on an area of 0.8 m².",marks:6,scheme:["(i) Pressure is force per unit area (1).","(i) Its SI unit is the pascal, Pa, or N/m² (1).","(ii) P = F / A (2).","(ii) P = 240 / 0.8 = 300 Pa (2)."],answer:"(i) Force per unit area, pascal; (ii) 300 Pa."},
  {label:"(c)",prompt:"A stone of mass 2 kg is whirled in a horizontal circle of radius 0.5 m at a speed of 4 m/s. (i) Calculate the centripetal force. (ii) State what provides this force.",marks:8,scheme:["(i) F = mv² / r (2).","(i) F = 2 × 4² / 0.5 (2).","(i) F = 64 N (2).","(ii) The tension in the string (2)."],answer:"(i) 64 N; (ii) tension in the string."}
 ]}
]},
{
 id:"math-2024-p1",year:2024,subject:"Mathematics",paper:"Paper 1",duration:150,totalMarks:100,
 instructions:["Answer ALL questions.","Show all working clearly. Unsupported answers may not earn full marks.","Give fractions in their lowest terms unless told otherwise."],
 questions:[
 {number:1,marks:20,parts:[
  {label:"(a)",prompt:"Evaluate (3/5 + 1/2) ÷ 1 3/10, giving your answer as a fraction in its lowest terms.",marks:8,scheme:["Common denominator 10: 6/10 + 5/10 = 11/10 (3).","Write 1 3/10 as 13/10 (2).","11/10 ÷ 13/10 = 11/13 (3)."],answer:"11/13."},
  {label:"(b)",prompt:"A water tank holds 2,400 litres and is empty. Water flows in at 45 litres per minute and flows out at 15 litres per minute at the same time. How many minutes does it take to fill the tank?",marks:6,scheme:["Net rate of filling = 45 − 15 = 30 litres per minute (2).","Time = 2,400 ÷ 30 (2).","= 80 minutes (2)."],answer:"80 minutes."},
  {label:"(c)",prompt:"Simplify (x³y⁻²)² ÷ (x⁴y), expressing your answer with positive indices.",marks:6,scheme:["(x³y⁻²)² = x⁶y⁻⁴ (2).","Divide: x^(6 − 4) = x² (2).","y^(−4 − 1) = y⁻⁵, so the answer is x²/y⁵ (2)."],answer:"x²/y⁵."}
 ]},
 {number:2,marks:20,parts:[
  {label:"(a)",prompt:"Solve the simultaneous equations 2x + 3y = 7 and x + 2y = 4.",marks:8,scheme:["x = 4 − 2y (2).","2(4 − 2y) + 3y = 7 (2).","y = 1 (2).","x = 2 (2)."],answer:"x = 2, y = 1."},
  {label:"(b)",prompt:"Solve the inequality (x − 1)/2 − (x + 3)/3 < 1.",marks:6,scheme:["Multiply every term by 6: 3(x − 1) − 2(x + 3) < 6 (2).","3x − 3 − 2x − 6 < 6 (2).","x < 15 (2)."],answer:"x < 15."},
  {label:"(c)",prompt:"Factorise completely 3x³ − 12x.",marks:6,scheme:["Common factor 3x: 3x(x² − 4) (2).","Difference of two squares: x² − 4 = (x − 2)(x + 2) (2).","Answer 3x(x − 2)(x + 2) (2)."],answer:"3x(x − 2)(x + 2)."}
 ]},
 {number:3,marks:20,parts:[
  {label:"(a)",prompt:"A cuboid measures 8 cm by 5 cm by 3 cm. Calculate its total surface area.",marks:6,scheme:["Surface area = 2(lw + lh + wh) (2).","= 2(40 + 24 + 15) (2).","= 158 cm² (2)."],answer:"158 cm²."},
  {label:"(b)",prompt:"A chord AB of a circle is 16 cm long. The perpendicular distance from the centre O to the chord is 6 cm. Calculate the radius of the circle.",marks:7,scheme:["Half of the chord = 8 cm (2).","r² = 8² + 6² (3).","r = 10 cm (2)."],answer:"10 cm."},
  {label:"(c)",prompt:"A cone has a base radius of 6 cm and a slant height of 10 cm. Calculate its curved surface area. Use π = 3.14.",marks:7,scheme:["Curved surface area = πrl (2).","3.14 × 6 × 10 (3).","= 188.4 cm² (2)."],answer:"188.4 cm²."}
 ]},
 {number:4,marks:20,parts:[
  {label:"(a)",prompt:"Two fair coins are tossed. Find the probability of getting at least one head.",marks:7,scheme:["Sample space: HH, HT, TH, TT (2).","Outcomes with at least one head: HH, HT, TH, so 3 (2).","P(at least one head) = 3/4 (3)."],answer:"3/4."},
  {label:"(b)",prompt:"The heights of six seedlings, in cm, are 12, 15, 9, 15, 18 and 11. Calculate the mean height and the range.",marks:7,scheme:["Sum of heights = 80 (2).","Mean = 80 ÷ 6 = 13.33 cm (3).","Range = 18 − 9 = 9 cm (2)."],answer:"Mean = 13.33 cm; range = 9 cm."},
  {label:"(c)",prompt:"The frequency table of marks for 20 pupils shows: 0–9: 4 pupils; 10–19: 6 pupils; 20–29: 8 pupils; 30–39: 2 pupils. State the modal class.",marks:6,scheme:["The modal class is the class with the highest frequency (2).","The highest frequency is 8, for the class 20–29 (2).","Modal class = 20–29 (2)."],answer:"20–29."}
 ]},
 {number:5,marks:20,parts:[
  {label:"(a)",prompt:"f(x) = 3x + 2 and g(x) = x² − 4. Find (i) g(f(1)) and (ii) the inverse function f⁻¹(x).",marks:6,scheme:["f(1) = 5 (1).","g(5) = 25 − 4 = 21 (2).","y = 3x + 2 gives x = (y − 2)/3 (2).","f⁻¹(x) = (x − 2)/3 (1)."],answer:"(i) 21; (ii) f⁻¹(x) = (x − 2)/3."},
  {label:"(b)",prompt:"Solve the quadratic equation x² − 6x + 4 = 0, giving your answers correct to 2 decimal places.",marks:7,scheme:["Use x = (−b ± √(b² − 4ac)) / 2a (2).","√(36 − 16) = √20 = 4.472 (2).","x = (6 ± 4.472) / 2 (2).","x = 5.24 or x = 0.76 (1)."],answer:"x = 5.24 or x = 0.76."},
  {label:"(c)",prompt:"The points A(−2, 1) and B(4, 9) are given. Find the midpoint of AB and the length of AB.",marks:7,scheme:["Midpoint = ((−2 + 4)/2, (1 + 9)/2) (2).","Midpoint = (1, 5) (1).","AB = √((4 + 2)² + (9 − 1)²) (2).","AB = √100 = 10 (2)."],answer:"Midpoint (1, 5); AB = 10."}
 ]}
]},
{
 id:"math-2024-p2",year:2024,subject:"Mathematics",paper:"Paper 2",duration:150,totalMarks:100,
 instructions:["Answer ALL questions.","Show all working clearly. Give exact answers where appropriate.","Diagrams are not drawn to scale."],
 questions:[
 {number:1,marks:20,parts:[
  {label:"(a)",prompt:"Differentiate y = 5x⁴ − 3x² + 2x − 1 with respect to x.",marks:4,scheme:["5x⁴ differentiates to 20x³ (1).","−3x² differentiates to −6x (1).","2x differentiates to 2 (1).","The constant term becomes 0 (1)."],answer:"dy/dx = 20x³ − 6x + 2."},
  {label:"(b)",prompt:"Find the equation of the normal to the curve y = x² − 6x + 8 at the point where x = 4.",marks:8,scheme:["dy/dx = 2x − 6 (2).","At x = 4, the gradient of the curve is 2 (2).","At x = 4, y = 16 − 24 + 8 = 0, so the point is (4, 0) (2).","The normal has gradient −1/2, so y = −x/2 + 2 (2)."],answer:"y = −x/2 + 2."},
  {label:"(c)",prompt:"Find the minimum value of y = x² − 8x + 20 and the value of x at which it occurs.",marks:8,scheme:["dy/dx = 2x − 8 (2).","dy/dx = 0 gives x = 4 (2).","At x = 4, y = 16 − 32 + 20 = 4 (2).","d²y/dx² = 2 > 0, so this is a minimum (2)."],answer:"Minimum value 4 at x = 4."}
 ]},
 {number:2,marks:20,parts:[
  {label:"(a)",prompt:"Solve tan θ = −1 for 0° ≤ θ ≤ 360°.",marks:6,scheme:["tan⁻¹(1) = 45° (2).","Second-quadrant solution: 180° − 45° = 135° (2).","Fourth-quadrant solution: 360° − 45° = 315° (2)."],answer:"θ = 135° or 315°."},
  {label:"(b)",prompt:"In triangle PQR, PQ = 7 cm, QR = 9 cm and PR = 12 cm. Calculate angle PQR, correct to 1 decimal place.",marks:7,scheme:["cos Q = (7² + 9² − 12²) / (2 × 7 × 9) (3).","= −14 / 126 = −0.1111 (2).","Angle PQR = 96.4° (2)."],answer:"96.4°."},
  {label:"(c)",prompt:"A man stands 50 m from the foot of a building. The angle of elevation of the top of the building from where he stands is 25°. Calculate the height of the building, correct to 1 decimal place.",marks:7,scheme:["tan 25° = h / 50 (3).","h = 50 × 0.4663 (2).","h = 23.3 m (2)."],answer:"23.3 m."}
 ]},
 {number:3,marks:20,parts:[
  {label:"(a)",prompt:"Vectors p = (2, 5) and q = (−1, 3). Find the vector p + q and its magnitude, giving the magnitude correct to 2 decimal places.",marks:6,scheme:["p + q = (1, 8) (2).","|p + q|² = 1 + 64 = 65 (2).","|p + q| = √65 = 8.06 (2)."],answer:"(1, 8); 8.06."},
  {label:"(b)",prompt:"The point P(3, −2) is translated by the vector (−4, 5). Find the image P′.",marks:6,scheme:["Image = P + (−4, 5) (2).","P′ = (3 − 4, −2 + 5) (2).","P′ = (−1, 3) (2)."],answer:"P′(−1, 3)."},
  {label:"(c)",prompt:"Triangle ABC has vertices A(1, 1), B(3, 1) and C(1, 4). Find the coordinates of its image after reflection in the y-axis, and state the rule for this reflection.",marks:8,scheme:["A′(−1, 1) (2).","B′(−3, 1) (2).","C′(−1, 4) (2).","Rule: (x, y) → (−x, y) (2)."],answer:"A′(−1, 1), B′(−3, 1), C′(−1, 4); rule (x, y) → (−x, y)."}
 ]},
 {number:4,marks:20,parts:[
  {label:"(a)",prompt:"Given that log 5 = 0.6990 and log 2 = 0.3010, find (i) log 10 and (ii) log 20.",marks:6,scheme:["log 10 = log 2 + log 5 (2).","= 1 (1).","log 20 = log 2 + log 10 (2).","= 1.3010 (1)."],answer:"(i) 1; (ii) 1.3010."},
  {label:"(b)",prompt:"Solve 5^(x − 1) = 125.",marks:7,scheme:["125 = 5³ (3).","Equate the indices: x − 1 = 3 (2).","x = 4 (2)."],answer:"x = 4."},
  {label:"(c)",prompt:"A geometric progression has first term 3 and common ratio 2. The sum of the first n terms is 765. Find n.",marks:7,scheme:["Sₙ = a(rⁿ − 1) / (r − 1) (2).","3(2ⁿ − 1) = 765, so 2ⁿ = 256 (3).","n = 8 (2)."],answer:"n = 8."}
 ]},
 {number:5,marks:20,parts:[
  {label:"(a)",prompt:"A car travels 180 km at 60 km/h and then 120 km at 80 km/h. Calculate its average speed for the whole journey, correct to 1 decimal place.",marks:6,scheme:["Total time = 3 + 1.5 = 4.5 hours (2).","Average speed = 300 ÷ 4.5 (2).","= 66.7 km/h (2)."],answer:"66.7 km/h."},
  {label:"(b)",prompt:"A man deposits KSh 40,000 in a bank that pays 10% per annum simple interest. After how many years will the amount reach KSh 52,000?",marks:7,scheme:["Interest needed = 52,000 − 40,000 = 12,000 (2).","I = PRT / 100 (2).","12,000 = 40,000 × 10 × t / 100 (2).","t = 3 years (1)."],answer:"3 years."},
  {label:"(c)",prompt:"Convert a speed of 75 km/h to metres per second, correct to 1 decimal place.",marks:7,scheme:["75 km = 75,000 m (2).","1 hour = 3,600 seconds (2).","75,000 ÷ 3,600 = 20.8 m/s (3)."],answer:"20.8 m/s."}
 ]}
]},
{
 id:"phy-2024-p1",year:2024,subject:"Physics",paper:"Paper 1",duration:120,totalMarks:80,
 instructions:["Answer ALL questions.","Show all working and state units clearly.","Take g = 10 m/s² where needed."],
 questions:[
 {number:1,marks:20,parts:[
  {label:"(a)",prompt:"A 2 kg trolley is pulled by a 10 N force against a frictional force of 4 N. Calculate its acceleration.",marks:6,scheme:["Resultant force = 10 − 4 = 6 N (2).","a = F / m (2).","a = 3 m/s² (2)."],answer:"3 m/s²."},
  {label:"(b)",prompt:"A car travelling at 15 m/s brakes uniformly to rest in 6 seconds. Calculate its deceleration and the distance it travels while braking.",marks:6,scheme:["a = (v − u) / t (2).","Deceleration = 2.5 m/s² (1).","s = (u + v)t / 2 (2).","s = 45 m (1)."],answer:"Deceleration = 2.5 m/s²; distance = 45 m."},
  {label:"(c)",prompt:"A 0.6 kg ball is dropped from a height of 20 m. (i) Calculate its potential energy at the top. (ii) Calculate its speed just before it hits the ground, assuming no air resistance.",marks:8,scheme:["(i) PE = mgh = 0.6 × 10 × 20 (2).","(i) PE = 120 J (1).","(ii) All the potential energy becomes kinetic energy: ½mv² = 120 J (2).","(ii) v² = 400 (2).","(ii) v = 20 m/s (1)."],answer:"(i) 120 J; (ii) 20 m/s."}
 ]},
 {number:2,marks:20,parts:[
  {label:"(a)",prompt:"Calculate the heat needed to raise the temperature of 2 kg of water from 15°C to 65°C. The specific heat capacity of water is 4,200 J/kg°C.",marks:6,scheme:["Change in temperature = 50°C (1).","Q = mcΔθ (2).","Q = 2 × 4,200 × 50 = 420,000 J (3)."],answer:"420,000 J."},
  {label:"(b)",prompt:"A spring has a spring constant of 80 N/m. Calculate the energy stored in the spring when it is stretched by 0.15 m.",marks:6,scheme:["E = ½kx² (2).","= ½ × 80 × 0.15² (2).","= 0.9 J (2)."],answer:"0.9 J."},
  {label:"(c)",prompt:"(a) State Newton's first law of motion. (b) A bus of mass 4,000 kg moves at a constant speed of 20 m/s. Explain why the resultant force on the bus is zero. (c) State the SI unit of momentum.",marks:8,scheme:["(a) A body stays at rest or keeps moving at constant velocity (2).","(a) unless acted on by a resultant external force (1).","(b) Constant speed means no acceleration (2).","(b) so the resultant force is zero (1).","(c) kg m/s, which is the same as N s (2)."],answer:"(a) Inertia law; (b) no acceleration; (c) kg m/s."}
 ]},
 {number:3,marks:20,parts:[
  {label:"(a)",prompt:"A 60 Ω resistor and a 30 Ω resistor are connected in series with a 9 V battery. Calculate the current in the circuit and the voltage across the 60 Ω resistor.",marks:6,scheme:["R = 60 + 30 = 90 Ω (2).","I = 9 / 90 = 0.1 A (2).","V = IR = 0.1 × 60 = 6 V (2)."],answer:"I = 0.1 A; V = 6 V."},
  {label:"(b)",prompt:"A heater has a resistance of 40 Ω and operates on a 200 V supply. Calculate its power.",marks:6,scheme:["P = V² / R (2).","= 200² / 40 (2).","= 1,000 W (2)."],answer:"1,000 W."},
  {label:"(c)",prompt:"(a) State Ohm's law. (b) A graph of current against voltage for a conductor is a straight line through the origin. Explain what this shows. (c) State the purpose of a fuse in a circuit.",marks:8,scheme:["(a) Current through a conductor is directly proportional to the voltage across it (2).","(b) The resistance is constant (2).","(b) so the conductor obeys Ohm's law (1).","(c) A fuse melts when the current exceeds a safe value (2).","(c) to protect the circuit from overheating or fire (1)."],answer:"(a) I ∝ V; (b) constant resistance; (c) protects the circuit."}
 ]},
 {number:4,marks:20,parts:[
  {label:"(a)",prompt:"A water wave has a wavelength of 0.8 m and a frequency of 5 Hz. Calculate its speed.",marks:6,scheme:["v = fλ (2).","v = 5 × 0.8 (2).","v = 4 m/s (2)."],answer:"4 m/s."},
  {label:"(b)",prompt:"Explain the difference between reflection and refraction of light.",marks:6,scheme:["Reflection: light bounces off a surface, and the angle of incidence equals the angle of reflection (2).","Refraction: light changes speed and direction when it passes from one medium into another (2).","Refraction occurs because the two media have different optical densities (2)."],answer:"Reflection bounces light back; refraction changes its speed and direction at a boundary."},
  {label:"(c)",prompt:"A concave mirror has a focal length of 20 cm. An object is placed 30 cm in front of the mirror. Calculate the image distance and state the nature of the image.",marks:8,scheme:["1/f = 1/u + 1/v (2).","1/v = 1/20 − 1/30 = 1/60 (2).","v = 60 cm (1).","The image is real, inverted and magnified (3)."],answer:"v = 60 cm; the image is real, inverted and magnified."}
 ]}
]},
{
 id:"phy-2024-p2",year:2024,subject:"Physics",paper:"Paper 2",duration:120,totalMarks:80,
 instructions:["Answer ALL questions.","Show all working and state units clearly.","Take g = 10 m/s² where needed."],
 questions:[
 {number:1,marks:20,parts:[
  {label:"(a)",prompt:"A sealed gas has a volume of 2 m³ at a pressure of 100 kPa. Calculate the pressure when the gas is compressed to 0.5 m³ at constant temperature.",marks:6,scheme:["P₁V₁ = P₂V₂ (2).","100 × 2 = P₂ × 0.5 (2).","P₂ = 400 kPa (2)."],answer:"400 kPa."},
  {label:"(b)",prompt:"Explain why the pressure of a gas increases when its temperature rises at constant volume.",marks:6,scheme:["The average kinetic energy of the particles increases (2).","The particles hit the walls more often and with greater force (2).","so the pressure increases (2)."],answer:"Higher temperature means faster particles, which hit the walls harder and more often."},
  {label:"(c)",prompt:"(a) Define the specific latent heat of fusion. (b) Calculate the energy absorbed when 0.3 kg of ice at 0°C melts. The specific latent heat of fusion of ice is 3.3 × 10⁵ J/kg.",marks:8,scheme:["(a) The energy needed to change the state of 1 kg of a substance without a change in temperature (2).","(b) Q = mL (3).","(b) Q = 0.3 × 3.3 × 10⁵ (2).","(b) Q = 9.9 × 10⁴ J (1)."],answer:"(a) Energy per kg for a change of state; (b) 9.9 × 10⁴ J."}
 ]},
 {number:2,marks:20,parts:[
  {label:"(a)",prompt:"A radioactive sample has an activity of 800 counts per minute. After 3 hours its activity is 100 counts per minute. Calculate the half-life of the sample.",marks:6,scheme:["800 to 100 is a reduction by a factor of 8 (2).","Factor of 8 = 2³, so 3 half-lives (2).","Half-life = 3 hours ÷ 3 = 1 hour (2)."],answer:"1 hour."},
  {label:"(b)",prompt:"Describe the composition of the nucleus, and explain the terms nucleon number and proton number.",marks:6,scheme:["The nucleus contains protons and neutrons (2).","Nucleon number is the total number of protons and neutrons (2).","Proton number is the number of protons, which equals the atomic number (2)."],answer:"Protons and neutrons; nucleon number = protons + neutrons; proton number = protons."},
  {label:"(c)",prompt:"A uranium-235 nucleus absorbs a neutron and undergoes fission. (i) State two products of the fission. (ii) Explain why a chain reaction is needed in a nuclear reactor. (iii) Name the material used to control the reaction and state its function.",marks:8,scheme:["(i) Two smaller nuclei (fission fragments) (1).","(i) Two or three neutrons (1).","(ii) Each fission releases neutrons (1).","(ii) These neutrons cause further fissions (1).","(ii) so that energy is released at a steady rate (1).","(iii) Control rods such as boron or cadmium absorb neutrons (2).","(iii) This keeps the reaction at a steady rate (1)."],answer:"(i) Two smaller nuclei and neutrons; (ii) sustained fission; (iii) control rods absorb neutrons."}
 ]},
 {number:3,marks:20,parts:[
  {label:"(a)",prompt:"A straight wire of length 0.15 m carries a current of 4 A at right angles to a magnetic field of flux density 0.6 T. Calculate the force on the wire and state the rule used to find its direction.",marks:6,scheme:["F = BIL (2).","= 0.6 × 4 × 0.15 (2).","F = 0.36 N, direction given by Fleming's left-hand rule (2)."],answer:"0.36 N; Fleming's left-hand rule."},
  {label:"(b)",prompt:"A transformer has 500 turns on its primary coil and 2,000 turns on its secondary coil. The input is 60 V at 2 A. Assuming 100% efficiency, calculate the output voltage and the output current.",marks:6,scheme:["Vs = 60 × 2,000 / 500 (2).","Vs = 240 V (1).","Power in = power out: 60 × 2 = 240 × Is (2).","Is = 0.5 A (1)."],answer:"240 V; 0.5 A."},
  {label:"(c)",prompt:"(a) Describe what happens to a compass needle placed near a current-carrying wire. (b) State two ways of increasing the strength of an electromagnet. (c) Explain why soft iron rather than steel is used as the core of an electromagnet.",marks:8,scheme:["(a) The needle deflects (1).","(a) because the wire's magnetic field acts on it (1).","(b) Increase the current (1).","(b) Increase the number of turns on the coil (1).","(c) Soft iron is easily magnetised and demagnetised (2).","(c) Steel stays magnetised, so it acts as a permanent magnet (2)."],answer:"(a) Deflects; (b) more current or more turns; (c) soft iron loses its magnetism when the current stops."}
 ]},
 {number:4,marks:20,parts:[
  {label:"(a)",prompt:"Sound travels at 340 m/s. An echo from a wall is heard 2 seconds after the sound is made. Calculate the distance from the source to the wall.",marks:6,scheme:["Total distance travelled = 340 × 2 = 680 m (2).","The sound travels to the wall and back (2).","Distance to the wall = 680 ÷ 2 = 340 m (2)."],answer:"340 m."},
  {label:"(b)",prompt:"A motor with an input power of 1.6 kW lifts a 60 kg load through 10 m in 5 seconds. Calculate the useful power output and the efficiency of the motor.",marks:6,scheme:["Useful power = mgh / t = 60 × 10 × 10 / 5 (2).","Useful power = 1,200 W (1).","Efficiency = useful power / input power × 100 (2).","Efficiency = 1,200 / 1,600 × 100 = 75% (1)."],answer:"1,200 W; 75%."},
  {label:"(c)",prompt:"A car of mass 1,000 kg travels at 20 m/s. (i) Calculate its kinetic energy. (ii) State the energy change when the car brakes to rest. (iii) Explain why the brakes become hot.",marks:8,scheme:["(i) KE = ½mv² (2).","(i) KE = ½ × 1,000 × 20² = 200,000 J (2).","(ii) Kinetic energy is converted to thermal energy (1).","(ii) in the brakes and tyres (1).","(iii) Friction between the brake pads and the disc converts kinetic energy into thermal energy (2)."],answer:"(i) 200,000 J; (ii) kinetic to thermal energy; (iii) friction heats the brakes."}
 ]}
]},
{
 id:"math-2023-p1",year:2023,subject:"Mathematics",paper:"Paper 1",duration:150,totalMarks:100,
 instructions:["Answer ALL questions.","Show all working clearly. Unsupported answers may not earn full marks.","Give fractions in their lowest terms unless told otherwise."],
 questions:[
 {number:1,marks:20,parts:[
  {label:"(a)",prompt:"Evaluate (5/6 − 1/3) ÷ 1 1/4, giving your answer as a fraction in its lowest terms.",marks:8,scheme:["5/6 − 2/6 = 1/2 (3).","Write 1 1/4 as 5/4 (2).","1/2 × 4/5 = 2/5 (3)."],answer:"2/5."},
  {label:"(b)",prompt:"A farmer harvested 480 kg of maize. He sold 3/8 of it at KSh 45 per kg and the rest at KSh 60 per kg. Calculate his total income.",marks:6,scheme:["3/8 × 480 = 180 kg sold at KSh 45 (2).","180 × 45 = KSh 8,100 (2).","300 × 60 + 8,100 = KSh 26,100 (2)."],answer:"KSh 26,100."},
  {label:"(c)",prompt:"Simplify 2⁻² × 8^(2/3) ÷ 4^(1/2), giving your answer as a fraction.",marks:6,scheme:["2⁻² = 1/4 (2).","8^(2/3) = 4 (2).","4^(1/2) = 2, so the result is 1/4 × 4 ÷ 2 = 1/2 (2)."],answer:"1/2."}
 ]},
 {number:2,marks:20,parts:[
  {label:"(a)",prompt:"Solve the simultaneous equations 5x − 2y = 17 and x + 3y = 0.",marks:8,scheme:["x = −3y (2).","5(−3y) − 2y = 17 (2).","−17y = 17, so y = −1 (2).","x = 3 (2)."],answer:"x = 3, y = −1."},
  {label:"(b)",prompt:"Solve the inequality 2(3x − 1) < 5x + 4.",marks:6,scheme:["Expand: 6x − 2 < 5x + 4 (2).","Collect terms: x < 6 (2).","Answer x < 6 (2)."],answer:"x < 6."},
  {label:"(c)",prompt:"Factorise completely 4x² − 16y².",marks:6,scheme:["Common factor 4: 4(x² − 4y²) (2).","Difference of two squares: (x − 2y)(x + 2y) (2).","Answer 4(x − 2y)(x + 2y) (2)."],answer:"4(x − 2y)(x + 2y)."}
 ]},
 {number:3,marks:20,parts:[
  {label:"(a)",prompt:"A cylindrical tin has radius 5 cm and height 12 cm. Calculate its total surface area. Use π = 3.14.",marks:6,scheme:["Total surface area = 2πr(r + h) (2).","= 2 × 3.14 × 5 × (5 + 12) (2).","= 533.8 cm² (2)."],answer:"533.8 cm²."},
  {label:"(b)",prompt:"In triangle ABC, AB = 10 cm, AC = 14 cm and angle A = 60°. Calculate BC, correct to 2 decimal places.",marks:7,scheme:["Use the cosine rule (2).","BC² = 10² + 14² − 2 × 10 × 14 × cos 60° (2).","BC² = 156 (2).","BC = 12.49 cm (1)."],answer:"12.49 cm."},
  {label:"(c)",prompt:"Calculate the area of a sector of a circle of radius 9 cm and angle 120°. Use π = 3.14 and give your answer correct to 1 decimal place.",marks:7,scheme:["Area = θ/360 × πr² (2).","= 120/360 × 3.14 × 9² (3).","= 84.8 cm² (2)."],answer:"84.8 cm²."}
 ]},
 {number:4,marks:20,parts:[
  {label:"(a)",prompt:"A bag contains 3 red, 4 blue and 5 green marbles. One marble is picked and not replaced, then a second marble is picked. Find the probability that the first is blue and the second is green.",marks:7,scheme:["Total marbles = 12 (1).","P(first blue) = 4/12 (2).","P(second green) = 5/11 (2).","P = 4/12 × 5/11 = 5/33 (2)."],answer:"5/33."},
  {label:"(b)",prompt:"The scores of 10 students are: 5, 7, 8, 6, 9, 7, 5, 8, 7 and 10. Find the mode, the median and the mean.",marks:7,scheme:["Ordered: 5, 5, 6, 7, 7, 7, 8, 8, 9, 10 (1).","Mode = 7 (2).","Median = (7 + 7) ÷ 2 = 7 (2).","Mean = 72 ÷ 10 = 7.2 (2)."],answer:"Mode = 7; median = 7; mean = 7.2."},
  {label:"(c)",prompt:"In a pie chart of 630 students, the sector for mathematics has an angle of 84°. Calculate the number of students who chose mathematics.",marks:6,scheme:["Fraction = 84/360 (2).","Number = 84/360 × 630 (2).","= 147 students (2)."],answer:"147 students."}
 ]},
 {number:5,marks:20,parts:[
  {label:"(a)",prompt:"The points P(−1, 4) and Q(3, −2) lie on a straight line. (i) Find the gradient of PQ. (ii) Find the equation of PQ in the form y = mx + c.",marks:6,scheme:["(i) Gradient = (−2 − 4) / (3 + 1) = −3/2 (2).","(ii) Use y = mx + c with P(−1, 4): 4 = (−3/2)(−1) + c (2).","(ii) c = 5/2 (1).","(ii) y = −3x/2 + 5/2 (1)."],answer:"(i) −3/2; (ii) y = −3x/2 + 5/2."},
  {label:"(b)",prompt:"Solve 2x² + 3x − 5 = 0 by factorisation.",marks:7,scheme:["Find two numbers with product −10 and sum 3: 5 and −2 (2).","Split the middle term: 2x² + 5x − 2x − 5 = 0 (2).","(2x + 5)(x − 1) = 0 (2).","x = 1 or x = −5/2 (1)."],answer:"x = 1 or x = −5/2."},
  {label:"(c)",prompt:"Make x the subject of the formula y = (2x − 3) / (x + 4).",marks:7,scheme:["Cross-multiply: y(x + 4) = 2x − 3 (2).","Expand: xy + 4y = 2x − 3 (2).","Collect the x terms: x(y − 2) = −3 − 4y (2).","x = (3 + 4y) / (2 − y) (1)."],answer:"x = (3 + 4y) / (2 − y)."}
 ]}
]},
{
 id:"math-2023-p2",year:2023,subject:"Mathematics",paper:"Paper 2",duration:150,totalMarks:100,
 instructions:["Answer ALL questions.","Show all working clearly. Give exact answers where appropriate.","Diagrams are not drawn to scale."],
 questions:[
 {number:1,marks:20,parts:[
  {label:"(a)",prompt:"Differentiate y = 6x³ + 4x − 9 with respect to x.",marks:4,scheme:["6x³ differentiates to 18x² (2).","4x differentiates to 4 (1).","The constant term becomes 0 (1)."],answer:"dy/dx = 18x² + 4."},
  {label:"(b)",prompt:"Find the coordinates of the turning points of y = 2x³ − 9x² + 12x + 3 and determine the nature of each.",marks:8,scheme:["dy/dx = 6x² − 18x + 12 (2).","6(x − 1)(x − 2) = 0, so x = 1 or x = 2 (2).","At x = 1, y = 8; at x = 2, y = 7 (2).","d²y/dx² = 12x − 18: at (1, 8) it is −6 < 0, a maximum; at (2, 7) it is 6 > 0, a minimum (2)."],answer:"Maximum at (1, 8); minimum at (2, 7)."},
  {label:"(c)",prompt:"The displacement of a particle is s = t³ − 6t² + 9t metres. (i) Find its velocity at t = 2 seconds. (ii) Find the times when the particle is momentarily at rest.",marks:8,scheme:["v = ds/dt = 3t² − 12t + 9 (2).","v(2) = 12 − 24 + 9 = −3 m/s (2).","Set v = 0: t² − 4t + 3 = 0 (2).","(t − 1)(t − 3) = 0, so t = 1 s or t = 3 s (2)."],answer:"(i) −3 m/s; (ii) t = 1 s and t = 3 s."}
 ]},
 {number:2,marks:20,parts:[
  {label:"(a)",prompt:"Solve 2 sin θ = √3 for 0° ≤ θ ≤ 360°.",marks:6,scheme:["sin θ = √3 / 2 (2).","θ = 60° (2).","θ = 120° (2)."],answer:"θ = 60° or 120°."},
  {label:"(b)",prompt:"A vertical pole stands on level ground. The angle of elevation of its top from a point P is 35°. From a point 20 m closer to the pole, the angle of elevation is 55°. Calculate the height of the pole, correct to 1 decimal place.",marks:7,scheme:["h = d tan 35° and h = (d − 20) tan 55° (3).","d = 39.24 m (2).","h = 27.5 m (2)."],answer:"27.5 m."},
  {label:"(c)",prompt:"Given that cos x = 3/5 and x is acute, find sin x and tan x, and hence x in degrees correct to 1 decimal place.",marks:7,scheme:["sin x = √(1 − 9/25) = 4/5 (3).","tan x = (4/5) / (3/5) = 4/3 (2).","x = 53.1° (2)."],answer:"sin x = 4/5; tan x = 4/3; x = 53.1°."}
 ]},
 {number:3,marks:20,parts:[
  {label:"(a)",prompt:"Vectors u = (3, 2) and v = (−1, 4). Find 2u − 3v.",marks:6,scheme:["2u = (6, 4) (2).","3v = (−3, 12) (2).","2u − 3v = (9, −8) (2)."],answer:"(9, −8)."},
  {label:"(b)",prompt:"Find the unit vector in the direction of u, giving its components in surd form.",marks:6,scheme:["|u| = √(9 + 4) = √13 (3).","Unit vector = (1/√13)(3, 2) (2).","= (3/√13, 2/√13) (1)."],answer:"(3/√13, 2/√13)."},
  {label:"(c)",prompt:"OABC is a parallelogram with O(0, 0), A(4, 1) and B(7, 5). (i) Find the coordinates of C. (ii) Find the length of OB, correct to 2 decimal places.",marks:8,scheme:["AB = B − A = (3, 4) (2).","C = (3, 4) (2).","OB = √(7² + 5²) (2).","OB = √74 = 8.60 (2)."],answer:"(i) C(3, 4); (ii) OB = 8.60."}
 ]},
 {number:4,marks:20,parts:[
  {label:"(a)",prompt:"Given that log 3 = 0.4771 and log 7 = 0.8451, find log 21 and log(7/3).",marks:6,scheme:["log 21 = log 3 + log 7 (2).","= 1.3222 (1).","log(7/3) = log 7 − log 3 (2).","= 0.3680 (1)."],answer:"log 21 = 1.3222; log(7/3) = 0.3680."},
  {label:"(b)",prompt:"Solve log₁₀(x + 3) − log₁₀(x − 1) = 1.",marks:7,scheme:["Combine: log₁₀[(x + 3)/(x − 1)] = 1 (2).","x + 3 = 10(x − 1) (2).","9x = 13 (2).","x = 13/9 = 1.44 (1)."],answer:"x = 13/9."},
  {label:"(c)",prompt:"The 4th term of a geometric progression is 24 and the 7th term is 192. Find the common ratio and the first term.",marks:7,scheme:["ar³ = 24 and ar⁶ = 192 (2).","r³ = 8, so r = 2 (3).","a = 24 ÷ 8 = 3 (2)."],answer:"r = 2; a = 3."}
 ]},
 {number:5,marks:20,parts:[
  {label:"(a)",prompt:"Akinyi buys a phone for KSh 18,000 and sells it for KSh 15,300. Calculate the percentage loss.",marks:8,scheme:["Loss = 18,000 − 15,300 = KSh 2,700 (3).","Percentage loss = 2,700 / 18,000 × 100 (3).","= 15% (2)."],answer:"15%."},
  {label:"(b)",prompt:"KSh 25,000 is invested at 8% per annum simple interest. How many years does it take for the investment to double?",marks:6,scheme:["Interest needed = 25,000 (2).","I = PRT / 100 (2).","25,000 = 25,000 × 8 × t / 100, so t = 12.5 years (2)."],answer:"12.5 years."},
  {label:"(c)",prompt:"A journey of 300 km takes 2 hours 30 minutes. Calculate the average speed in km/h.",marks:6,scheme:["Time = 2.5 hours (2).","Average speed = distance ÷ time (2).","= 120 km/h (2)."],answer:"120 km/h."}
 ]}
]},
{
 id:"phy-2023-p1",year:2023,subject:"Physics",paper:"Paper 1",duration:120,totalMarks:80,
 instructions:["Answer ALL questions.","Show all working and state units clearly.","Take g = 10 m/s² where needed."],
 questions:[
 {number:1,marks:20,parts:[
  {label:"(a)",prompt:"A cyclist accelerates uniformly from 2 m/s to 8 m/s in 12 seconds. Calculate the acceleration and the distance travelled.",marks:6,scheme:["a = (v − u) / t (2).","a = 0.5 m/s² (1).","s = (u + v)t / 2 (2).","s = 60 m (1)."],answer:"Acceleration = 0.5 m/s²; distance = 60 m."},
  {label:"(b)",prompt:"A stone is thrown vertically upwards at 15 m/s. Calculate the maximum height reached and the time taken to reach it.",marks:6,scheme:["At maximum height, v = 0 (1).","h = u² / 2g = 225 / 20 (3).","h = 11.25 m (1).","t = u / g = 1.5 s (1)."],answer:"Maximum height = 11.25 m; time = 1.5 s."},
  {label:"(c)",prompt:"A 1,200 kg car moving at 20 m/s brakes and comes to rest in 8 seconds. (i) Calculate the deceleration. (ii) Calculate the braking force. (iii) State the change in momentum of the car.",marks:8,scheme:["(i) a = (v − u) / t (2).","(i) a = 2.5 m/s² (1).","(ii) F = ma (2).","(ii) F = 3,000 N (1).","(iii) Change in momentum = 0 − 1,200 × 20 = −24,000 kg m/s (2)."],answer:"(i) 2.5 m/s²; (ii) 3,000 N; (iii) −24,000 kg m/s."}
 ]},
 {number:2,marks:20,parts:[
  {label:"(a)",prompt:"A 5 kg box is lifted at constant speed through 4 m. (i) Calculate the work done against gravity. (ii) State the force needed to lift it at constant speed.",marks:6,scheme:["(i) W = mgh (2).","(i) W = 5 × 10 × 4 = 200 J (2).","(ii) Force = weight = mg = 50 N (2)."],answer:"(i) 200 J; (ii) 50 N."},
  {label:"(b)",prompt:"A machine has an efficiency of 60%. It receives 500 J of energy. Calculate the useful energy output and the energy wasted.",marks:6,scheme:["Efficiency = useful output / input (2).","Useful output = 0.6 × 500 = 300 J (2).","Energy wasted = 500 − 300 = 200 J (2)."],answer:"Useful output = 300 J; wasted = 200 J."},
  {label:"(c)",prompt:"(a) State the principle of conservation of momentum. (b) A 2 kg trolley moving at 3 m/s collides with a stationary 1 kg trolley and they stick together. Calculate their common velocity.",marks:8,scheme:["(a) In a closed system, the total momentum before a collision equals the total momentum after it (2).","(b) Momentum before = 2 × 3 = 6 kg m/s (2).","(b) Total mass after collision = 3 kg (2).","(b) Common velocity = 6 / 3 = 2 m/s (2)."],answer:"(a) Momentum is conserved; (b) 2 m/s."}
 ]},
 {number:3,marks:20,parts:[
  {label:"(a)",prompt:"A 4 Ω resistor and a 12 Ω resistor are connected in parallel across a 6 V supply. Calculate the combined resistance and the total current.",marks:6,scheme:["1/R = 1/4 + 1/12 (2).","R = 3 Ω (2).","I = V / R = 6 / 3 = 2 A (2)."],answer:"R = 3 Ω; I = 2 A."},
  {label:"(b)",prompt:"An electric cooker operates at 240 V and has a power rating of 4 kW. Calculate the current and the resistance of the cooker.",marks:6,scheme:["I = P / V = 4,000 / 240 (2).","I = 16.7 A (1).","R = V² / P = 240² / 4,000 (2).","R = 14.4 Ω (1)."],answer:"I = 16.7 A; R = 14.4 Ω."},
  {label:"(c)",prompt:"A kettle is rated at 2.2 kW and 220 V. (a) Explain the function of a fuse. (b) Calculate the current in the kettle and state the suitable fuse rating from 3 A, 5 A and 13 A. (c) Explain why the fuse must be connected in the live wire.",marks:8,scheme:["(a) A fuse melts if the current exceeds its rating (1).","(a) so that the wiring is protected from overheating (1).","(b) I = P / V = 2,200 / 220 = 10 A (2).","(b) Choose a 13 A fuse, just above the normal current (1).","(c) If the fuse blows, the appliance is disconnected from the live supply (2).","(c) so the appliance is safe to touch (1)."],answer:"(a) Protects wiring; (b) 10 A, 13 A fuse; (c) disconnects the live supply."}
 ]},
 {number:4,marks:20,parts:[
  {label:"(a)",prompt:"A wave has a frequency of 40 Hz and a speed of 320 m/s. Calculate its wavelength.",marks:6,scheme:["λ = v / f (2).","= 320 / 40 (2).","λ = 8 m (2)."],answer:"8 m."},
  {label:"(b)",prompt:"State the law of reflection, and state two properties of the image formed by a plane mirror.",marks:6,scheme:["The angle of incidence equals the angle of reflection (2).","The image is virtual (2).","The image is the same size as the object and laterally inverted (2)."],answer:"Angle of incidence = angle of reflection; image is virtual, same size, laterally inverted."},
  {label:"(c)",prompt:"A converging lens of focal length 12 cm forms an image of an object placed 20 cm from the lens. (i) Calculate the image distance. (ii) Calculate the magnification. (iii) State whether the image is real or virtual.",marks:8,scheme:["(i) 1/v = 1/f − 1/u = 1/12 − 1/20 (2).","(i) 1/v = 1/30, so v = 30 cm (1).","(ii) m = v / u = 30 / 20 (2).","(ii) m = 1.5 (1).","(iii) The image is real (2)."],answer:"(i) 30 cm; (ii) magnification = 1.5; (iii) real."}
 ]}
]},
{
 id:"phy-2023-p2",year:2023,subject:"Physics",paper:"Paper 2",duration:120,totalMarks:80,
 instructions:["Answer ALL questions.","Show all working and state units clearly.","Take g = 10 m/s² where needed."],
 questions:[
 {number:1,marks:20,parts:[
  {label:"(a)",prompt:"A 0.8 kg block of copper is heated from 20°C to 120°C. The specific heat capacity of copper is 390 J/kg°C. Calculate the energy supplied.",marks:6,scheme:["Change in temperature = 100°C (1).","Q = mcΔθ (2).","Q = 0.8 × 390 × 100 = 31,200 J (3)."],answer:"31,200 J."},
  {label:"(b)",prompt:"State two assumptions of the kinetic theory of gases and use them to explain why gases are easily compressed.",marks:6,scheme:["Gas particles are far apart and their volume is negligible compared with the container (2).","There are large spaces between the particles (2).","so the particles can be pushed closer together when compressed (2)."],answer:"Particles are far apart with negligible volume, so gases compress easily."},
  {label:"(c)",prompt:"(a) Define absolute zero. (b) Convert 27°C to kelvin. (c) Explain why a gas exerts pressure on the walls of its container.",marks:8,scheme:["(a) The lowest possible temperature, at which particles have minimum kinetic energy (2).","(b) T = 27 + 273 = 300 K (2).","(c) Gas particles collide with the walls of the container (2).","(c) Each collision exerts a force, and pressure is force per unit area (2)."],answer:"(a) Lowest possible temperature; (b) 300 K; (c) particle collisions with the walls."}
 ]},
 {number:2,marks:20,parts:[
  {label:"(a)",prompt:"A radioactive sample has an initial count rate of 1,600 counts per second and a half-life of 2 minutes. Calculate the count rate after 6 minutes.",marks:6,scheme:["6 ÷ 2 = 3 half-lives (2).","1,600 ÷ 2³ (2).","= 200 counts per second (2)."],answer:"200 counts per second."},
  {label:"(b)",prompt:"State what is meant by background radiation and name two of its sources.",marks:6,scheme:["Radiation that is always present in the environment (2).","Cosmic rays from space (2).","Radon gas or radioactive rocks in the ground (2)."],answer:"Always-present radiation; sources: cosmic rays and radon."},
  {label:"(c)",prompt:"A radium-226 nucleus emits an alpha particle: ²²⁶₈₈Ra → ? + ⁴₂He. (i) Identify the product nucleus. (ii) Explain why a sheet of paper stops alpha particles, and state which type of radiation is most penetrating.",marks:8,scheme:["(i) Mass number = 226 − 4 = 222 (1).","(i) Atomic number = 88 − 2 = 86 (1).","(i) The element is radon, Rn (2).","(ii) Alpha particles have a short range and are stopped by paper (2).","(ii) Gamma radiation is the most penetrating (2)."],answer:"(i) ²²²₈₆Rn; (ii) short range; gamma is most penetrating."}
 ]},
 {number:3,marks:20,parts:[
  {label:"(a)",prompt:"A coil of 200 turns has a magnetic flux change of 0.05 Wb in 0.5 seconds. Calculate the induced e.m.f.",marks:6,scheme:["e = N × ΔΦ / Δt (2).","= 200 × 0.05 / 0.5 (2).","e = 20 V (2)."],answer:"20 V."},
  {label:"(b)",prompt:"A straight conductor of length 0.3 m carrying a current of 2.5 A is placed at 30° to a magnetic field of flux density 0.2 T. Calculate the force on the conductor.",marks:6,scheme:["F = BIL sin θ (2).","sin 30° = 0.5 (2).","F = 0.2 × 2.5 × 0.3 × 0.5 = 0.075 N (2)."],answer:"0.075 N."},
  {label:"(c)",prompt:"(a) State the function of a transformer. (b) State Faraday's law of electromagnetic induction. (c) State two ways of reducing energy losses in a transformer core and explain how each helps.",marks:8,scheme:["(a) It changes the voltage of an alternating supply (2).","(b) The induced e.m.f. is proportional to the rate of change of magnetic flux linkage (3).","(c) Laminating the core reduces eddy currents, since the layers are thin and insulated (2).","(c) Soft iron cores reduce hysteresis losses (1)."],answer:"(a) Changes voltage; (b) e.m.f. ∝ rate of change of flux; (c) laminated, soft iron cores."}
 ]},
 {number:4,marks:20,parts:[
  {label:"(a)",prompt:"A uniform beam is pivoted at its centre. A 100 N load hangs 1 m to the left of the pivot. Calculate the distance to the right of the pivot where an 80 N weight must be placed to balance the beam.",marks:6,scheme:["Moment of the 100 N load = 100 × 1 = 100 N m (2).","Balance: 80 × d = 100 (2).","d = 1.25 m (2)."],answer:"1.25 m."},
  {label:"(b)",prompt:"Explain why a knife is sharpened to a thin edge before it is used to cut food.",marks:6,scheme:["A thin edge has a small contact area (2).","For the same force, pressure = F / A is increased (2).","so the knife cuts through the food more easily (2)."],answer:"Small area gives high pressure for the same force."},
  {label:"(c)",prompt:"A block of metal of mass 2.7 kg has a volume of 1.0 × 10⁻³ m³. (i) Calculate its density. (ii) State whether it sinks in water. (iii) Calculate the weight of water displaced when the block is fully submerged. (Density of water = 1,000 kg/m³.)",marks:8,scheme:["(i) Density = mass / volume (1).","(i) = 2.7 / 0.001 = 2,700 kg/m³ (2).","(ii) 2,700 > 1,000, so it sinks (2).","(iii) Weight of water displaced = ρVg (1).","(iii) = 1,000 × 0.001 × 10 = 10 N (2)."],answer:"(i) 2,700 kg/m³; (ii) it sinks; (iii) 10 N."}
 ]}
]},
{
 id:"math-2022-p1",year:2022,subject:"Mathematics",paper:"Paper 1",duration:150,totalMarks:100,
 instructions:["Answer ALL questions.","Show all working clearly. Unsupported answers may not earn full marks.","Give fractions in their lowest terms unless told otherwise."],
 questions:[
 {number:1,marks:20,parts:[
  {label:"(a)",prompt:"Evaluate (2/3 + 1/4) × 3 3/5 ÷ 1 1/2, giving your answer as a fraction in its lowest terms.",marks:8,scheme:["2/3 + 1/4 = 11/12 (2).","3 3/5 = 18/5 (2).","11/12 × 18/5 = 33/10 (2).","33/10 ÷ 3/2 = 33/10 × 2/3 = 11/5 (2)."],answer:"11/5."},
  {label:"(b)",prompt:"A trader buys 250 kg of potatoes at KSh 40 per kg. He loses 12% of them through spoilage and sells the rest at KSh 55 per kg. Calculate his profit.",marks:6,scheme:["Cost price = 250 × 40 = KSh 10,000 (2).","Spoilage = 12% of 250 = 30 kg, so 220 kg is sold (2).","Profit = 220 × 55 − 10,000 = KSh 2,100 (2)."],answer:"KSh 2,100."},
  {label:"(c)",prompt:"Without using a calculator, evaluate 5⁻¹ × 25^(3/2).",marks:6,scheme:["5⁻¹ = 1/5 (2).","25^(3/2) = 5³ = 125 (2).","1/5 × 125 = 25 (2)."],answer:"25."}
 ]},
 {number:2,marks:20,parts:[
  {label:"(a)",prompt:"Solve the simultaneous equations 2x + y = 11 and 3x − 2y = 6.",marks:8,scheme:["y = 11 − 2x (2).","3x − 2(11 − 2x) = 6 (2).","7x = 28, so x = 4 (2).","y = 3 (2)."],answer:"x = 4, y = 3."},
  {label:"(b)",prompt:"Solve the inequality (2x − 1)/3 ≥ (x + 4)/2.",marks:6,scheme:["Multiply every term by 6: 2(2x − 1) ≥ 3(x + 4) (2).","4x − 2 ≥ 3x + 12 (2).","x ≥ 14 (2)."],answer:"x ≥ 14."},
  {label:"(c)",prompt:"Factorise completely 6x² + 7x − 3.",marks:6,scheme:["Find two numbers with product −18 and sum 7: 9 and −2 (2).","Split the middle term: 6x² + 9x − 2x − 3 (2).","(3x − 1)(2x + 3) (2)."],answer:"(3x − 1)(2x + 3)."}
 ]},
 {number:3,marks:20,parts:[
  {label:"(a)",prompt:"A rectangular field measures 45 m by 28 m. Calculate its area in hectares. (1 hectare = 10,000 m².)",marks:6,scheme:["Area = 45 × 28 = 1,260 m² (2).","1 hectare = 10,000 m² (2).","Area = 0.126 hectares (2)."],answer:"0.126 hectares."},
  {label:"(b)",prompt:"Two sides of a triangle are 8 cm and 11 cm, and the angle between them is 40°. Calculate the area of the triangle, correct to 1 decimal place.",marks:7,scheme:["Area = ½ab sin C (2).","= ½ × 8 × 11 × sin 40° (3).","= 28.3 cm² (2)."],answer:"28.3 cm²."},
  {label:"(c)",prompt:"A cone has a perpendicular height of 12 cm and a base radius of 5 cm. Calculate its volume. Use π = 22/7.",marks:7,scheme:["Volume = 1/3 πr²h (2).","= 1/3 × 22/7 × 5² × 12 (3).","= 314.3 cm³ (2)."],answer:"314.3 cm³."}
 ]},
 {number:4,marks:20,parts:[
  {label:"(a)",prompt:"A box contains 4 white balls and 6 black balls. A ball is drawn, its colour noted, and replaced, then a second ball is drawn. Find the probability that the two balls are different colours.",marks:7,scheme:["P(white then black) = 0.4 × 0.6 (2).","P(black then white) = 0.6 × 0.4 (2).","Total = 0.48 = 12/25 (3)."],answer:"12/25."},
  {label:"(b)",prompt:"The masses, in kg, of six bags of maize are 52, 48, 55, 50, 53 and 48. Calculate the mean and the median, and state the range.",marks:7,scheme:["Sum = 306, so mean = 306 ÷ 6 = 51 kg (2).","Ordered: 48, 48, 50, 52, 53, 55, so median = (50 + 52) ÷ 2 = 51 kg (2).","Range = 55 − 48 = 7 kg (1)."],answer:"Mean = 51 kg; median = 51 kg; range = 7 kg."},
  {label:"(c)",prompt:"In a pie chart representing 60 pupils, the sector for football has an angle of 120°. Calculate the number of pupils who chose football.",marks:6,scheme:["Fraction = 120/360 (2).","Number = 120/360 × 60 (2).","= 20 pupils (2)."],answer:"20 pupils."}
 ]},
 {number:5,marks:20,parts:[
  {label:"(a)",prompt:"Find the gradient of the line through A(−3, 5) and B(1, −3), and state whether the line is increasing or decreasing.",marks:6,scheme:["Gradient = (−3 − 5) / (1 + 3) (2).","= −8 / 4 = −2 (2).","The gradient is negative, so the line is decreasing (2)."],answer:"Gradient = −2; decreasing."},
  {label:"(b)",prompt:"Solve x² − 4x − 7 = 0, giving your answers correct to 2 decimal places.",marks:7,scheme:["Use x = (−b ± √(b² − 4ac)) / 2a (2).","√(16 + 28) = √44 = 6.63 (2).","x = (4 ± 6.63) / 2 (2).","x = 5.32 or x = −1.32 (1)."],answer:"x = 5.32 or x = −1.32."},
  {label:"(c)",prompt:"P = {1, 2, 3, 4, 5, 6} and Q = {2, 4, 6, 8}. Find (i) P ∩ Q, (ii) P ∪ Q and (iii) n(P ∪ Q).",marks:7,scheme:["P ∩ Q = {2, 4, 6} (2).","P ∪ Q = {1, 2, 3, 4, 5, 6, 8} (3).","n(P ∪ Q) = 7 (2)."],answer:"P ∩ Q = {2, 4, 6}; P ∪ Q = {1, 2, 3, 4, 5, 6, 8}; n = 7."}
 ]}
]},
{
 id:"math-2022-p2",year:2022,subject:"Mathematics",paper:"Paper 2",duration:150,totalMarks:100,
 instructions:["Answer ALL questions.","Show all working clearly. Give exact answers where appropriate.","Diagrams are not drawn to scale."],
 questions:[
 {number:1,marks:20,parts:[
  {label:"(a)",prompt:"Differentiate y = 7x² − 4x³ + 3x − 2 with respect to x.",marks:4,scheme:["14x (1).","−12x² (1).","+3 (1).","The constant term becomes 0 (1)."],answer:"dy/dx = 14x − 12x² + 3."},
  {label:"(b)",prompt:"Find the equation of the tangent to the curve y = x³ − 2x² + 4 at the point where x = 2.",marks:8,scheme:["dy/dx = 3x² − 4x (2).","At x = 2, the gradient is 4 (2).","At x = 2, y = 4 (2).","Tangent: y − 4 = 4(x − 2), so y = 4x − 4 (2)."],answer:"y = 4x − 4."},
  {label:"(c)",prompt:"A rectangular garden has an area of 64 m². Find its minimum possible perimeter.",marks:8,scheme:["Let the length be L, so the width is 64 / L (2).","Perimeter P = 2L + 128 / L (2).","dP/dL = 2 − 128 / L² = 0, so L = 8 (2).","Minimum perimeter = 32 m (2)."],answer:"32 m."}
 ]},
 {number:2,marks:20,parts:[
  {label:"(a)",prompt:"Solve 2cos²θ − cosθ − 1 = 0 for 0° ≤ θ ≤ 360°.",marks:6,scheme:["Factorise: (2cosθ + 1)(cosθ − 1) = 0 (2).","cosθ = −1/2 gives θ = 120° and 240° (2).","cosθ = 1 gives θ = 0° and 360° (2)."],answer:"θ = 0°, 120°, 240°, 360°."},
  {label:"(b)",prompt:"The angle of depression of a boat from the top of a 40 m cliff is 28°. Calculate the horizontal distance from the foot of the cliff to the boat, correct to 1 decimal place.",marks:7,scheme:["The angle of elevation from the boat is also 28° (1).","tan 28° = 40 / d (3).","d = 75.2 m (3)."],answer:"75.2 m."},
  {label:"(c)",prompt:"In triangle ABC, CA = 8 cm, CB = 5 cm and angle ACB = 60°. Calculate the length of AB.",marks:7,scheme:["AB² = 8² + 5² − 2 × 8 × 5 × cos 60° (2).","= 64 + 25 − 40 (2).","= 49 (1).","AB = 7 cm (2)."],answer:"7 cm."}
 ]},
 {number:3,marks:20,parts:[
  {label:"(a)",prompt:"Vectors a = (1, 4) and b = (3, −2). Find the scalar product a · b.",marks:6,scheme:["a · b = 1 × 3 + 4 × (−2) (3).","a · b = −5 (3)."],answer:"−5."},
  {label:"(b)",prompt:"Matrices M = [[2, 3], [1, 4]] and N = [[1, 0], [2, −1]] are given. Find the product MN.",marks:6,scheme:["First row: (2 × 1 + 3 × 2), (2 × 0 + 3 × (−1)) (3).","Second row: (1 × 1 + 4 × 2), (1 × 0 + 4 × (−1)) (3)."],answer:"MN = [[8, −3], [9, −4]]."},
  {label:"(c)",prompt:"The matrix T = [[0, −1], [1, 0]] transforms points. (i) Find the image of P(3, 2). (ii) Describe the transformation fully.",marks:8,scheme:["Image = T(3, 2) = (0 × 3 − 1 × 2, 1 × 3 + 0 × 2) (4).","Image of P is (−2, 3) (2).","Transformation: rotation through 90° anticlockwise about the origin (2)."],answer:"(i) (−2, 3); (ii) rotation of 90° anticlockwise about the origin."}
 ]},
 {number:4,marks:20,parts:[
  {label:"(a)",prompt:"Given log 2 = 0.3010 and log 7 = 0.8451, find log 14 and log 28.",marks:6,scheme:["log 14 = log 2 + log 7 (2).","= 1.1461 (1).","log 28 = 2 log 2 + log 7 (2).","= 1.4471 (1)."],answer:"log 14 = 1.1461; log 28 = 1.4471."},
  {label:"(b)",prompt:"Solve 3^(2x − 1) = 27.",marks:7,scheme:["27 = 3³ (3).","Equate the indices: 2x − 1 = 3 (2).","x = 2 (2)."],answer:"x = 2."},
  {label:"(c)",prompt:"The third term of an arithmetic sequence is 11 and the seventh term is 27. Find the first term and the common difference.",marks:7,scheme:["a + 2d = 11 (2).","a + 6d = 27 (2).","4d = 16, so d = 4 (2).","a = 3 (1)."],answer:"a = 3; d = 4."}
 ]},
 {number:5,marks:20,parts:[
  {label:"(a)",prompt:"A deposit of KSh 60,000 earns 9% per annum compound interest. Calculate the amount after 2 years, to the nearest shilling.",marks:8,scheme:["A = P(1 + r/100)ⁿ (2).","1.09² = 1.1881 (2).","A = 60,000 × 1.1881 (2).","A = KSh 71,286 (2)."],answer:"KSh 71,286."},
  {label:"(b)",prompt:"An item is sold for KSh 6,900 at a profit of 15%. Find its cost price.",marks:6,scheme:["Selling price = 115% of cost price (2).","Cost price = 6,900 ÷ 1.15 (2).","= KSh 6,000 (2)."],answer:"KSh 6,000."},
  {label:"(c)",prompt:"A train travels 240 km at 80 km/h and then 150 km at 100 km/h. Calculate its average speed for the whole journey, correct to 1 decimal place.",marks:6,scheme:["Total time = 240 / 80 + 150 / 100 = 3 + 1.5 = 4.5 hours (2).","Total distance = 390 km (2).","Average speed = 390 ÷ 4.5 = 86.7 km/h (2)."],answer:"86.7 km/h."}
 ]}
]},
{
 id:"phy-2022-p1",year:2022,subject:"Physics",paper:"Paper 1",duration:120,totalMarks:80,
 instructions:["Answer ALL questions.","Show all working and state units clearly.","Take g = 10 m/s² where needed."],
 questions:[
 {number:1,marks:20,parts:[
  {label:"(a)",prompt:"A van of mass 800 kg accelerates uniformly from rest at 1.5 m/s². Calculate the resultant force on the van and the distance it travels in 4 seconds.",marks:6,scheme:["F = ma (2).","F = 800 × 1.5 = 1,200 N (1).","s = ½at² (2).","s = 12 m (1)."],answer:"F = 1,200 N; s = 12 m."},
  {label:"(b)",prompt:"A 0.5 kg ball is dropped from rest from a height of 5 m. Calculate its speed just before it hits the ground and its kinetic energy at that moment.",marks:6,scheme:["v² = 2gh (2).","v = 10 m/s (1).","KE = ½mv² (2).","KE = 25 J (1)."],answer:"v = 10 m/s; KE = 25 J."},
  {label:"(c)",prompt:"(i) A 2 kg block moving at 5 m/s strikes a stationary 3 kg block. Calculate the momentum before the collision. (ii) The blocks stick together after the collision. Calculate their common velocity. (iii) Name the principle used to find the velocity.",marks:8,scheme:["(i) Momentum = 2 × 5 = 10 kg m/s (2).","(ii) Total mass = 5 kg (1).","(ii) v = 10 / 5 (2).","(ii) v = 2 m/s (1).","(iii) The principle of conservation of momentum (2)."],answer:"(i) 10 kg m/s; (ii) 2 m/s; (iii) conservation of momentum."}
 ]},
 {number:2,marks:20,parts:[
  {label:"(a)",prompt:"A spring obeys Hooke's law. A force of 15 N extends it by 6 cm. Calculate the spring constant, and the energy stored when a force of 25 N is applied.",marks:6,scheme:["k = F / x (2).","k = 250 N/m (1).","E = ½Fx (2).","E = 1.25 J (1)."],answer:"k = 250 N/m; E = 1.25 J."},
  {label:"(b)",prompt:"A heater of power 1,500 W operates for 4 hours. Calculate the energy used in kWh and in joules.",marks:6,scheme:["E = P × t (2).","E = 1.5 × 4 = 6 kWh (2).","6 × 3.6 × 10⁶ = 2.16 × 10⁷ J (2)."],answer:"6 kWh; 2.16 × 10⁷ J."},
  {label:"(c)",prompt:"(a) Define power. (b) A crane lifts a 500 kg load through 12 m in 20 seconds. Calculate the work done and the power output. (c) The crane's input power is 4,000 W. Calculate its efficiency.",marks:8,scheme:["(a) Power is the rate of doing work, or of transferring energy (2).","(b) Work done = mgh = 500 × 10 × 12 = 60,000 J (2).","(b) Power output = 60,000 / 20 = 3,000 W (2).","(c) Efficiency = 3,000 / 4,000 × 100 = 75% (2)."],answer:"(a) Rate of doing work; (b) 60,000 J and 3,000 W; (c) 75%."}
 ]},
 {number:3,marks:20,parts:[
  {label:"(a)",prompt:"Resistors of 6 Ω, 3 Ω and 2 Ω are connected in series across a 22 V supply. Calculate the total resistance and the current.",marks:6,scheme:["R = 6 + 3 + 2 = 11 Ω (3).","I = V / R = 22 / 11 (2).","I = 2 A (1)."],answer:"R = 11 Ω; I = 2 A."},
  {label:"(b)",prompt:"Two identical 10 Ω resistors are connected (i) in series and (ii) in parallel across a 12 V supply. Calculate the total current in each case.",marks:6,scheme:["(i) Series: R = 20 Ω, I = 12 / 20 = 0.6 A (3).","(ii) Parallel: R = 5 Ω, I = 12 / 5 = 2.4 A (3)."],answer:"(i) 0.6 A; (ii) 2.4 A."},
  {label:"(c)",prompt:"(a) State Ohm's law. (b) Explain why the resistance of a metal wire increases when it is heated. (c) State two factors that affect the resistance of a wire and how each affects it.",marks:8,scheme:["(a) At constant temperature, current is directly proportional to voltage (2).","(b) Heating makes the metal ions vibrate more (1).","(b) Electrons collide with the ions more often (1).","(b) so the resistance increases (1).","(c) Length: resistance increases with length (1).","(c) Cross-sectional area: resistance decreases as the area increases (1)."],answer:"(a) I ∝ V at constant temperature; (b) more collisions; (c) length and area."}
 ]},
 {number:4,marks:20,parts:[
  {label:"(a)",prompt:"A sound wave travels at 330 m/s and has a wavelength of 0.5 m. Calculate its frequency.",marks:6,scheme:["v = fλ (2).","f = v / λ = 330 / 0.5 (2).","f = 660 Hz (2)."],answer:"660 Hz."},
  {label:"(b)",prompt:"State two differences between sound waves and light waves.",marks:6,scheme:["Sound is a longitudinal wave; light is a transverse wave (2).","Sound needs a medium to travel; light can travel through a vacuum (2).","Light travels much faster than sound (2)."],answer:"Sound is longitudinal and needs a medium; light is transverse and travels through a vacuum."},
  {label:"(c)",prompt:"A ray of light travels from water into air. The refractive index of water is 1.33. (i) Calculate the critical angle. (ii) State whether total internal reflection occurs when the angle of incidence in water is 30°.",marks:8,scheme:["(i) sin c = 1 / n (2).","(i) sin c = 1 / 1.33 = 0.752 (1).","(i) c = 48.8° (1).","(ii) 30° is less than the critical angle (2).","(ii) so the light refracts into the air and total internal reflection does not occur (2)."],answer:"(i) 48.8°; (ii) no total internal reflection at 30°."}
 ]}
]},
{
 id:"phy-2022-p2",year:2022,subject:"Physics",paper:"Paper 2",duration:120,totalMarks:80,
 instructions:["Answer ALL questions.","Show all working and state units clearly.","Take g = 10 m/s² where needed."],
 questions:[
 {number:1,marks:20,parts:[
  {label:"(a)",prompt:"A 4 kg block of iron cools from 100°C to 40°C. The specific heat capacity of iron is 460 J/kg°C. Calculate the energy released.",marks:6,scheme:["Change in temperature = 60°C (1).","Q = mcΔθ (2).","Q = 4 × 460 × 60 = 110,400 J (3)."],answer:"110,400 J."},
  {label:"(b)",prompt:"Calculate the energy needed to melt 0.25 kg of ice at 0°C. The specific latent heat of fusion of ice is 3.3 × 10⁵ J/kg.",marks:6,scheme:["Q = mL (3).","Q = 0.25 × 3.3 × 10⁵ (2).","Q = 82,500 J (1)."],answer:"82,500 J."},
  {label:"(c)",prompt:"(a) Define thermal equilibrium. (b) Explain why a metal spoon feels colder than a wooden spoon at the same temperature. (c) Describe how energy is transferred through a fluid by convection.",marks:8,scheme:["(a) Two bodies at the same temperature, so there is no net flow of heat between them (2).","(b) Metal is a better conductor of heat than wood (1).","(b) so it takes heat from the hand faster (1).","(b) which makes it feel colder (1).","(c) Warm fluid expands and becomes less dense (1).","(c) It rises, and cooler, denser fluid sinks to take its place (2)."],answer:"(a) No net heat flow; (b) metal conducts heat away faster; (c) warm fluid rises and cooler fluid sinks."}
 ]},
 {number:2,marks:20,parts:[
  {label:"(a)",prompt:"A radioactive isotope has a half-life of 5 days. A sample initially has a mass of 640 g. Calculate the mass remaining after 15 days.",marks:6,scheme:["15 ÷ 5 = 3 half-lives (2).","640 ÷ 2³ (2).","= 80 g (2)."],answer:"80 g."},
  {label:"(b)",prompt:"Explain what is meant by ionisation, and why alpha particles are highly ionising.",marks:6,scheme:["Ionisation is the removal of electrons from atoms (2).","Alpha particles are heavy and highly charged, so they collide often with atoms (2).","so they produce many ion pairs along their path (2)."],answer:"Ionisation removes electrons; alpha particles are heavy and highly charged, so they ionise strongly."},
  {label:"(c)",prompt:"Polonium-210 undergoes alpha decay: ²¹⁰₈₄Po → ? + ⁴₂He. (i) Calculate the mass number and atomic number of the product and name it. (ii) State what an alpha particle is. (iii) Explain why gamma emission does not change the mass number.",marks:8,scheme:["(i) Mass number = 210 − 4 = 206 (2).","(i) Atomic number = 84 − 2 = 82, which is lead, Pb (2).","(ii) An alpha particle is a helium-4 nucleus, with 2 protons and 2 neutrons (2).","(iii) Gamma rays have no mass or charge, so the nucleon and proton numbers are unchanged (2)."],answer:"(i) ²⁰⁶₈₂Pb; (ii) helium nucleus; (iii) gamma has no mass or charge."}
 ]},
 {number:3,marks:20,parts:[
  {label:"(a)",prompt:"A straight conductor 0.4 m long carries a current of 3 A at right angles to a magnetic field of flux density 0.25 T. Calculate the force on the conductor and state the rule used to find its direction.",marks:6,scheme:["F = BIL (2).","F = 0.25 × 3 × 0.4 = 0.3 N (2).","Direction is found using Fleming's left-hand rule (2)."],answer:"0.3 N; Fleming's left-hand rule."},
  {label:"(b)",prompt:"A transformer has 300 turns on the primary coil and 60 turns on the secondary coil. The primary voltage is 240 V and the primary current is 1.5 A. Assuming 100% efficiency, calculate the secondary voltage and current.",marks:6,scheme:["Vs = 240 × 60 / 300 (2).","Vs = 48 V (1).","Power conserved: 240 × 1.5 = 48 × Is (2).","Is = 7.5 A (1)."],answer:"48 V; 7.5 A."},
  {label:"(c)",prompt:"(a) Explain how the split-ring commutator keeps a DC motor turning in one direction. (b) State two ways of increasing the turning effect of a motor. (c) State the role of the soft iron core in the motor.",marks:8,scheme:["(a) The commutator reverses the current direction every half turn (2).","(a) so the turning force keeps the coil rotating in the same direction (1).","(b) Increase the current (1).","(b) Increase the number of turns or the strength of the magnetic field (1).","(c) The soft iron concentrates the magnetic field (1).","(c) and increases the force on the coil; it loses its magnetism when the current stops (2)."],answer:"(a) Commutator reverses current; (b) more current or turns; (c) concentrates the field."}
 ]},
 {number:4,marks:20,parts:[
  {label:"(a)",prompt:"A rectangular block 0.5 m by 0.2 m by 0.1 m has a mass of 15 kg. Calculate its density, and the greatest pressure it can exert on a horizontal surface.",marks:6,scheme:["Volume = 0.5 × 0.2 × 0.1 = 0.01 m³ (1).","Density = 15 / 0.01 = 1,500 kg/m³ (2).","Smallest face = 0.2 × 0.1 = 0.02 m² (1).","P = 150 / 0.02 = 7,500 Pa (2)."],answer:"1,500 kg/m³; 7,500 Pa."},
  {label:"(b)",prompt:"Explain why a steel boat floats on water even though steel is denser than water.",marks:6,scheme:["The boat displaces a volume of water whose weight equals the boat's weight (2).","The upthrust balances the weight of the boat (2).","The average density of the boat, including the air inside, is less than that of water (2)."],answer:"The boat's average density is less than water, and upthrust balances its weight."},
  {label:"(c)",prompt:"A 20 N load is placed 0.3 m from a fulcrum on a lever. (i) Calculate the moment of the load. (ii) Calculate the effort needed at 1.2 m from the fulcrum on the other side. (iii) State the principle of moments.",marks:8,scheme:["(i) Moment = F × d = 20 × 0.3 = 6 N m (2).","(ii) Effort × 1.2 = 6 (2).","(ii) Effort = 5 N (2).","(iii) For equilibrium, the total clockwise moment equals the total anticlockwise moment (2)."],answer:"(i) 6 N m; (ii) 5 N; (iii) principle of moments."}
 ]}
]}
];
