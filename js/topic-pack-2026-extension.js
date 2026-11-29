/* 30 new topic lessons: 15 Mathematics + 15 Physics.
   Every lesson has revision notes, a worked example and 20 generated,
   topic-specific practice questions. IDs are unique to this pack. */
(function () {
  "use strict";
  if (typeof TOPICS === "undefined") return;

  function q(question, answer, wrong, explanation) {
    return { question: question, options: [String(answer), ...wrong.map(String)], answer: 0, explanation: explanation };
  }
  function add(id, subject, level, title, summary, formulas, notes, example, makeQuestion) {
    if (TOPICS.some(function (t) { return t.id === id; })) return;
    var quiz = Array.from({ length: 20 }, function (_, i) { return makeQuestion(i); });
    TOPICS.push({
      id: id, subject: subject, level: level, title: title, summary: summary,
      formulas: formulas,
      notes: notes.map(function (n) { return { heading: n[0], body: n[1] }; }),
      examples: [{ question: example[0], steps: example[1], answer: example[2] }],
      quiz: quiz
    });
  }
  function near(value, offsets, suffix) {
    return offsets.map(function (n) { return (value + n) + (suffix || ""); });
  }

  /* ======================= MATHEMATICS ======================= */
  add("sets-venn-operations-2026","Mathematics","Form 2","Set Theory and Venn Diagrams",
    "Represent sets, use set notation and solve problems involving unions, intersections and complements.",
    ["n(A ∪ B) = n(A) + n(B) − n(A ∩ B)","n(A') = n(U) − n(A)","A ∩ B: elements common to both sets"],
    [["Set notation","A set is a well-defined collection. The symbol ∈ means 'is an element of'; ∉ means 'is not an element of'."],["Union and intersection","A ∪ B contains elements in A or B or both. A ∩ B contains only elements common to both."],["Complement","The complement A' contains elements in the universal set U that are not in A."],["Two-set counting","Add the two set totals, then subtract the intersection once to avoid counting common elements twice."]],
    ["In a class of 40 learners, 23 study Mathematics, 18 study Physics and 9 study both. Find the number studying at least one.",
     ["n(M ∪ P) = 23 + 18 − 9.","Add the two totals and subtract the overlap once."],"32 learners"],
    function(i){var a=20+i,b=15+(i%7),c=5+(i%5),u=45+i;var ans=a+b-c;var mode=i%4;
      if(mode===0)return q("If n(A) = "+a+", n(B) = "+b+" and n(A ∩ B) = "+c+", find n(A ∪ B).",ans,near(ans,[c,-c,1]),"Use n(A ∪ B) = n(A) + n(B) − n(A ∩ B).");
      if(mode===1)return q("A universal set has "+u+" elements and set A has "+a+" elements. How many elements are in A'?",u-a,near(u-a,[a,-1,1]),"The complement contains the elements outside A: n(A') = n(U) − n(A).");
      if(mode===2)return q("If  "+a+" learners are in A and "+c+" are in both A and B, how many in A are in A only?",a-c,near(a-c,[c,-1,1]),"A only = n(A) − n(A ∩ B).");
      return q("If n(A ∪ B) = "+ans+", n(A) = "+a+" and n(B) = "+b+", find n(A ∩ B).",a+b-ans,near(a+b-ans,[1,-1,2]),"Rearrange the union formula: intersection = n(A) + n(B) − union.");
    });

  add("linear-inequalities-2026","Mathematics","Form 2","Linear Inequalities",
    "Solve linear inequalities, represent solution sets on number lines and interpret inequality signs.",
    ["If a > 0, ax + b > c ⇒ x > (c−b)/a","Multiplying or dividing by a negative number reverses the inequality sign."],
    [["Meaning","An inequality compares expressions using <, >, ≤ or ≥. Its solution is usually a range of values."],["Solving","Use inverse operations as for equations, but reverse the inequality sign whenever you multiply or divide by a negative number."],["Number line","An open circle represents a strict inequality; a filled circle represents an inclusive endpoint."],["Checking","Test a value from the proposed interval in the original inequality."]],
    ["Solve 3x − 5 > 10.",["Add 5: 3x > 15.","Divide by positive 3; the sign stays the same."],"x > 5"],
    function(i){var a=2+(i%6),k=2+i,b=(i%5)-2,c=a*k+b,flip=i%2===1;
      if(!flip)return q("Solve "+a+"x "+(b<0?"− "+(-b):"+ "+b)+" > "+c+".", "x > "+k,["x < "+k,"x > "+(k+1),"x < "+(k-1)],"Subtract "+b+" from both sides and divide by the positive coefficient "+a+".");
      return q("Solve −"+a+"x + "+b+" ≤ "+(b-a*k)+".","x ≥ "+k,["x ≤ "+k,"x ≥ "+(k+1),"x ≤ "+(k-1)],"Subtract the constant and divide by −"+a+"; reverse the inequality sign.");
    });

  add("functions-inverse-2026","Mathematics","Form 3","Functions, Domain and Inverse Functions",
    "Evaluate functions, identify domain and range, and determine inverse functions for simple linear mappings.",
    ["f(x) = ax + b","If f(x)=ax+b, then f⁻¹(x)=(x−b)/a, a ≠ 0","f⁻¹(f(x)) = x"],
    [["Function notation","f(x) names the output produced by a rule when x is used as the input."],["Domain and range","The domain is the permitted set of inputs; the range is the set of outputs produced."],["Inverse","To find an inverse, write y=f(x), interchange x and y, then make y the subject."],["One-to-one condition","A function has an inverse function on its stated domain only when each output corresponds to exactly one input."]],
    ["If f(x)=3x−4, find f(5) and f⁻¹(x).",["f(5)=3(5)−4=11.","Write y=3x−4, interchange x and y, then solve for y."],"f(5)=11; f⁻¹(x)=(x+4)/3"],
    function(i){var a=2+(i%5),b=i%9-4,x=i+2,ans=a*x+b;
      if(i%2===0)return q("Given f(x) = "+a+"x "+(b<0?"− "+(-b):"+ "+b)+", find f("+x+").",ans,near(ans,[a,-a,1]),"Substitute x = "+x+": "+a+" × "+x+" + ("+b+") = "+ans+".");
      return q("If f(x) = "+a+"x "+(b<0?"− "+(-b):"+ "+b)+", what is the coefficient of x in f(x)?",a,near(a,[1,-1,2]),"The coefficient multiplying x is "+a+".");
    });

  add("polynomial-factor-theorem-2026","Mathematics","Form 3","Polynomial Remainder and Factor Theorems",
    "Evaluate polynomial remainders and use the factor theorem to test and factorise polynomial expressions.",
    ["Remainder on division by (x−a) is P(a)","(x−a) is a factor of P(x) iff P(a)=0"],
    [["Remainder theorem","When P(x) is divided by x−a, the remainder is P(a)."],["Factor theorem","If P(a)=0, then x−a is a factor. If P(a)≠0, it is not a factor."],["Finding factors","Test simple integer roots, then divide the polynomial by the corresponding linear factor."],["Verification","Multiply the factors to check that the original polynomial is recovered."]],
    ["Find the remainder when P(x)=x²+3x+2 is divided by x−2.",["By the remainder theorem, calculate P(2).","P(2)=4+6+2=12."],"12"],
    function(i){var a=1+(i%5),r=(i%7)-3,b=i%6-2,c=i%5+1;var val=a*r*r+b*r+c;
      if(i%2===0)return q("For P(x) = "+a+"x² "+(b<0?"− "+(-b):"+ "+b)+"x + "+c+", find the remainder when divided by x − ("+r+").",val,near(val,[a,-a,2]),"The remainder is P("+r+"): "+a+"("+r+")² + ("+b+")("+r+") + "+c+" = "+val+".");
      return q("For P(x) = "+a+"x² "+(b<0?"− "+(-b):"+ "+b)+"x + "+c+", is x − ("+r+") a factor?",val===0?"Yes":"No",["Yes","No","Cannot be determined"].filter(function(v){return v!==(val===0?"Yes":"No");}).concat(["Cannot be determined"]).slice(0,3),"By the factor theorem, x−a is a factor only when P(a)=0. Here P("+r+") = "+val+".");
    });

  add("straight-line-coordinate-geometry-2026","Mathematics","Form 3","Coordinate Geometry: Straight Lines",
    "Find gradients, intercepts and equations of straight lines using coordinates.",
    ["m = (y₂−y₁)/(x₂−x₁)","y = mx + c","Parallel lines have equal gradients."],
    [["Gradient","Gradient measures the change in y for each unit change in x."],["Equation","Use y=mx+c when the gradient and vertical intercept are known."],["Point-gradient form","A line through (x₁,y₁) with gradient m satisfies y−y₁=m(x−x₁)."],["Parallel and perpendicular","Parallel lines have equal gradients; non-vertical perpendicular lines have gradients whose product is −1."]],
    ["Find the equation of the line through (1,3) with gradient 2.",["Use y−3=2(x−1).","Expand and simplify."],"y = 2x + 1"],
    function(i){var m=(i%7)-3;if(m===0)m=2;var x1=i%5,y1=(i*3)%9-4,x2=x1+1+(i%4),y2=y1+m*(x2-x1),c=y1-m*x1;
      if(i%2===0)return q("Find the gradient of the line through ("+x1+","+y1+") and ("+x2+","+y2+").",m,near(m,[1,-1,2]),"Gradient = ("+y2+"−"+y1+")/("+x2+"−"+x1+") = "+m+".");
      return q("A line has gradient "+m+" and passes through ("+x1+","+y1+"). Find its y-intercept.",c,near(c,[m,-m,1]),"Use c = y−mx = "+y1+"−("+m+"×"+x1+") = "+c+".");
    });

  add("similarity-scale-factors-2026","Mathematics","Form 2","Similarity and Scale Factors",
    "Use corresponding sides, lengths, areas and volumes to solve similar-shape problems.",
    ["Length scale factor = k","Area scale factor = k²","Volume scale factor = k³"],
    [["Similar figures","Similar figures have equal corresponding angles and proportional corresponding lengths."],["Length","If the enlargement scale factor is k, every corresponding length is multiplied by k."],["Area and volume","Areas change by k² and volumes by k³. Do not use the length scale factor directly for area or volume."],["Correspondence","Match corresponding vertices and sides before setting up a proportion."]],
    ["Two similar triangles have corresponding sides 4 cm and 10 cm. Find the scale factor from the smaller to the larger.",["Divide the larger side by the smaller side.","10 ÷ 4 = 2.5."],"2.5"],
    function(i){var k=2+(i%4),small=3+i,large=small*k;
      if(i%3===0)return q("Similar shapes have corresponding lengths "+small+" cm and "+large+" cm. Find the length scale factor.",k,near(k,[1,-1,2]),"Scale factor = corresponding image length ÷ original length = "+large+" ÷ "+small+" = "+k+".");
      if(i%3===1)return q("The length scale factor is "+k+". Find the area scale factor.",k*k,near(k*k,[k,k*k+1,k*k-1]),"Area scale factor is k² = "+k+"² = "+(k*k)+".");
      return q("The length scale factor is "+k+". Find the volume scale factor.",k*k*k,near(k*k*k,[k*k,k*k*k+1,k*k*k-1]),"Volume scale factor is k³ = "+k+"³ = "+(k*k*k)+".");
    });

  add("mensuration-solids-2026","Mathematics","Form 2","Mensuration: Surface Area and Volume of Solids",
    "Calculate surface areas and volumes of cylinders, prisms and cones, using consistent units.",
    ["Cylinder: V=πr²h","Cylinder curved area=2πrh","Cone: V=⅓πr²h","Prism: V=area of cross-section × length"],
    [["Volume","Volume measures the space occupied. Use cubic units such as cm³ or m³."],["Surface area","Add the areas of all exposed faces. Curved surfaces require the appropriate curved-area formula."],["Units","Convert all dimensions to the same unit before substituting."],["Calculator accuracy","Keep π in the calculation and round only the final answer as instructed."]],
    ["Find the volume of a cylinder of radius 3 cm and height 5 cm.",["V=πr²h.","V=π×3²×5=45π."],"45π cm³ ≈ 141.4 cm³"],
    function(i){var r=2+(i%6),h=4+(i%8),v=Math.round(Math.PI*r*r*h*10)/10;
      if(i%2===0)return q("Find the volume of a cylinder of radius "+r+" cm and height "+h+" cm. Use π=3.14.",Math.round(3.14*r*r*h*100)/100,near(Math.round(3.14*r*r*h*100)/100,[Math.round(3.14*r*h*100)/100,Math.round(3.14*r*r*100)/100,Math.round(3.14*r*r*h*2*100)/100]),"V=πr²h=3.14×"+r+"²×"+h+"="+(3.14*r*r*h).toFixed(2)+" cm³.");
      return q("A prism has cross-sectional area "+(r*3)+" cm² and length "+h+" cm. Find its volume.",r*3*h,near(r*3*h,[r*3+h,r*3*h+3,r*3*h-3]),"Volume = cross-sectional area × length = "+(r*3)+"×"+h+" = "+(r*3*h)+" cm³.");
    });

  add("direct-inverse-variation-2026","Mathematics","Form 3","Direct, Inverse and Joint Variation",
    "Form variation equations, find constants and calculate unknown values in proportional relationships.",
    ["Direct: y=kx","Inverse: y=k/x","Joint: y=kxz"],
    [["Direct variation","If y varies directly as x, y/x is constant and y=kx."],["Inverse variation","If y varies inversely as x, xy is constant and y=k/x."],["Joint variation","If y varies jointly as x and z, y=kxz."],["Finding k","Use the known pair of values to calculate the constant before finding the unknown."]],
    ["y varies directly as x. If y=18 when x=6, find y when x=10.",["k=18/6=3.","y=3×10."],"30"],
    function(i){var k=2+(i%8),x=2+(i%6),z=3+(i%5);
      if(i%3===0)return q("y varies directly as x. If y="+(k*x)+" when x="+x+", find y when x="+(x+2)+".",k*(x+2),near(k*(x+2),[k*x,k*(x+2)+2,k*(x+2)-2]),"For direct variation k=y/x="+k+". Hence y="+k+"×"+(x+2)+"="+(k*(x+2))+".");
      if(i%3===1)return q("y varies inversely as x. If y="+(k*x)+" when x=1, find y when x="+x+".",k,near(k,[x,-1,k+1]),"For inverse variation xy=k. Here k="+(k*x)+"×1? Use the stated first pair y="+(k*x)+", x=1, so k="+(k*x)+". Then y=k/x="+(k*x)+"/"+x+"="+k+".");
      return q("y varies jointly as x and z. If k=2, x="+x+" and z="+z+", find y.",2*x*z,near(2*x*z,[x*z,2*x+z,2*x*z+2]),"y=kxz=2×"+x+"×"+z+"="+(2*x*z)+".");
    });

  add("rates-compound-measures-2026","Mathematics","Form 2","Rates and Compound Measures",
    "Solve problems involving speed, density, rates of work and unit conversion.",
    ["Speed=distance/time","Density=mass/volume","Rate=quantity/time"],
    [["Rate","A rate compares a quantity with time or another quantity. Identify the units before calculating."],["Speed","Speed is distance travelled divided by time taken."],["Unit conversion","Convert minutes to hours and kilometres to metres before combining quantities."],["Rearranging","Use distance=speed×time and time=distance/speed when the unknown changes."]],
    ["A car travels 150 km in 3 hours. Find its average speed.",["Speed=distance/time.","150÷3=50."],"50 km/h"],
    function(i){var speed=30+5*i, time=1+(i%5),dist=speed*time;
      if(i%2===0)return q("A vehicle travels "+dist+" km in "+time+" hours. Find its average speed.",speed,near(speed,[time,dist,speed+5]),"Average speed = distance ÷ time = "+dist+" ÷ "+time+" = "+speed+" km/h.");
      return q("A cyclist travels at "+speed+" km/h for "+time+" hours. How far does the cyclist travel?",dist,near(dist,[speed+time,speed-time,dist+time]),"Distance = speed × time = "+speed+" × "+time+" = "+dist+" km.");
    });

  add("geometrical-loci-2026","Mathematics","Form 3","Geometrical Loci and Constructions",
    "Describe and construct loci of points at fixed distances from points and lines, and use intersecting loci to solve geometry problems.",
    ["Fixed distance from a point → circle","Fixed distance from a straight line → parallel lines","Equidistant from two points → perpendicular bisector"],
    [["Locus","A locus is the path traced by a point that obeys a stated geometrical condition."],["Fixed distance from a point","All points a fixed distance r from a point form a circle of radius r."],["Equidistant from two points","The locus is the perpendicular bisector of the line segment joining the two points."],["Equidistant from two intersecting lines","The locus consists of the angle bisectors of the angles formed."],["Construction","Use a sharp pencil, ruler and compass; retain construction arcs where required."]],
    ["Describe the locus of points 4 cm from a fixed point O.",["Every point must be exactly 4 cm from O.","The path is a circle centred at O."],"A circle of radius 4 cm centred at O"],
    function(i){var r=2+i%8,mode=i%5;
      if(mode===0)return q("What is the locus of points "+r+" cm from a fixed point O?","A circle of radius "+r+" cm centred at O",["A straight line through O","A square of side "+r+" cm","Two parallel lines "+r+" cm apart"],"The distance from a fixed point is constant, so the locus is a circle centred at that point.");
      if(mode===1)return q("What is the locus of points equidistant from two fixed points A and B?","The perpendicular bisector of AB",["A circle through A and B","The line AB","A tangent to AB"],"Points equidistant from A and B lie on the perpendicular bisector of AB.");
      if(mode===2)return q("What is the locus of points at a fixed perpendicular distance from a straight line?","Two parallel lines, one on each side",["A circle","A perpendicular bisector only","A single point"],"A fixed distance from a line produces parallel offsets on both sides.");
      if(mode===3)return q("What construction gives points equidistant from the two arms of an angle?","The angle bisector",["The perpendicular bisector of one arm","A tangent","A median"],"Points equidistant from two intersecting lines lie on the angle bisectors.");
      return q("Which instrument is used to draw a circle of radius "+r+" cm accurately in a construction?","A pair of compasses",["A protractor only","A set square only","A divider without a pencil"],"Compasses maintain a fixed radius from the centre.");
    });

  add("congruence-geometric-proof-2026","Mathematics","Form 2","Congruence and Geometrical Proof",
    "Identify congruent triangles and justify equal lengths and angles using standard congruence tests.",
    ["SSS: three corresponding sides equal","SAS: two sides and included angle equal","ASA: two angles and included side equal","RHS: right angle, hypotenuse and one side equal"],
    [["Congruent figures","Congruent figures have the same shape and size; corresponding sides and angles are equal."],["SSS","Three pairs of corresponding sides are equal."],["SAS and ASA","SAS requires the included angle between the equal sides. ASA uses two angles and the included side."],["RHS","For right-angled triangles, equal hypotenuse and one corresponding side establish congruence."],["Proof","Name the matching vertices in the same order and state the test used."]],
    ["Two right-angled triangles have equal hypotenuse and one corresponding side. Which test proves congruence?",["Both are right-angled.","The hypotenuse and one side are equal."],"RHS"],
    function(i){var tests=[["SSS","three corresponding sides equal"],["SAS","two sides and the included angle equal"],["ASA","two angles and the included side equal"],["RHS","right angle, hypotenuse and one side equal"]],t=tests[i%4];
      if(i%2===0)return q("Which congruence test uses "+t[1]+"?",t[0],tests.filter(function(x){return x[0]!==t[0];}).map(function(x){return x[0];}),t[0]+" is the test defined by "+t[1]+".");
      return q("A pair of triangles satisfy the "+t[0]+" conditions. What does this establish?","The triangles are congruent",["The triangles are only similar","The triangles have equal area but different shapes","The triangles must be equilateral"],"A valid congruence test establishes equal shape and equal size.");
    });

  add("commercial-arithmetic-2026","Mathematics","Form 2","Commercial Arithmetic: Discounts, Tax and Hire Purchase",
    "Calculate trade discounts, sales tax, profit, loss and hire-purchase costs.",
    ["Discount = rate × marked price","Selling price = marked price − discount","Simple interest I=Prt"],
    [["Discount","A discount is subtracted from the marked price. Calculate the percentage using the original marked price."],["Sales tax","Tax is added to the taxable price; check whether a discount is applied before tax."],["Profit and loss","Profit=selling price−cost price; loss=cost price−selling price."],["Hire purchase","Total hire-purchase cost is the deposit plus all instalments. Compare it with the cash price."],["Percentage","Convert a percentage to a decimal before multiplying."]],
    ["A radio marked at KSh 8,000 is discounted by 10%. Find the sale price.",["Discount=0.10×8,000=800.","Sale price=8,000−800."],"KSh 7,200"],
    function(i){var price=1000+100*i,rate=5+(i%6)*5,disc=price*rate/100;
      if(i%3===0)return q("An item costs KSh "+price+" and receives a "+rate+"% discount. Find the discount amount.",disc,near(disc,[price-disc,rate,disc+price/10]),"Discount = "+rate+"/100 × "+price+" = KSh "+disc+".");
      if(i%3===1)return q("An item marked KSh "+price+" is discounted by "+rate+"%. Find the sale price.",price-disc,near(price-disc,[disc,price+disc,price-rate]),"Sale price = marked price − discount = "+price+" − "+disc+" = KSh "+(price-disc)+".");
      return q("A trader buys an item for KSh "+price+" and sells it for KSh "+(price+disc)+". Find the profit.",disc,near(disc,[price,price+disc,disc+rate]),"Profit = selling price − cost price = "+(price+disc)+" − "+price+" = KSh "+disc+".");
    });

  add("probability-counting-principles-2026","Mathematics","Form 3","Probability and Counting Principles",
    "Calculate probabilities of simple events and use complementary events and basic counting principles.",
    ["P(A)=n(A)/n(S)","P(A')=1−P(A)","For independent events: P(A∩B)=P(A)P(B)"],
    [["Sample space","The sample space is the complete set of possible outcomes."],["Probability","For equally likely outcomes, probability is favourable outcomes divided by total outcomes."],["Complement","The probability that an event does not occur is one minus the probability that it occurs."],["Independent events","For independent events, the probability that both occur is the product of their probabilities."],["Counting","Use the multiplication principle when a process has successive independent choices."]],
    ["A fair die is rolled. Find the probability of obtaining an even number.",["Even outcomes are 2, 4 and 6: three favourable outcomes.","There are six equally likely outcomes."],"3/6 = 1/2"],
    function(i){var n=6+(i%9),f=1+(i%(n-1)),mode=i%3;
      if(mode===0)return q("There are "+f+" favourable outcomes among "+n+" equally likely outcomes. Find the probability.",f+"/"+n,[(n-f)+"/"+n,"1/"+f,f+"/"+(n+1)],"Probability = favourable outcomes ÷ total outcomes = "+f+"/"+n+".");
      if(mode===1)return q("If P(A) = "+f+"/"+n+", find P(not A).",(n-f)+"/"+n,[f+"/"+n,"1/"+n,(n+f)+"/"+n],"P(A') = 1 − P(A) = "+(n-f)+"/"+n+".");
      return q("A fair spinner has "+n+" equal sectors, "+f+" of which are blue. Find the probability of blue.",f+"/"+n,[(n-f)+"/"+n,"1/"+f,f+"/"+(n+2)],"There are "+f+" blue sectors out of "+n+" equally likely sectors.");
    });

  add("map-scales-distance-2026","Mathematics","Form 1","Map Scales and Scale Drawings",
    "Use representative fractions and linear scales to convert distances between maps and real locations.",
    ["Scale = drawing distance : actual distance","Actual distance = map distance × scale denominator"],
    [["Scale notation","A scale of 1:50,000 means one unit on the map represents 50,000 of the same units on the ground."],["Unit consistency","Convert both distances to the same units before forming or using a scale."],["Map to ground","Multiply the map distance by the scale denominator."],["Ground to map","Divide the actual distance by the scale denominator."]],
    ["A map scale is 1:50,000. What ground distance is represented by 4 cm?",["Ground distance=4×50,000=200,000 cm.","Convert 200,000 cm to 2 km."],"2 km"],
    function(i){var d=2+i,scale=10000*(1+(i%9)),ground=d*scale/100000;
      if(i%2===0)return q("A map has scale 1:"+scale+". A road measures "+d+" cm on the map. Find the ground distance in metres.",d*scale/100,near(d*scale/100,[d*scale/1000,d*scale/10,d*scale]),"Ground distance = "+d+"×"+scale+" cm = "+(d*scale/100)+" m.");
      return q("A ground distance is "+(d*scale/100)+" m on a map with scale 1:"+scale+". Find its map length in cm.",d,near(d,[d+1,d-1,d*2]),"Convert ground distance to cm, then divide by "+scale+". The map length is "+d+" cm.");
    });

  add("rates-work-and-mixtures-2026","Mathematics","Form 2","Work Rates and Mixtures",
    "Solve problems involving combined work rates, sharing and simple mixture concentrations.",
    ["Work rate = fraction of task completed per unit time","Combined rate = rate₁ + rate₂"],
    [["Work rate","If a worker completes a job in t hours, the rate is 1/t of the job per hour."],["Combined work","Add rates, not times, when people or machines work together at constant rates."],["Mixtures","The amount of a component equals concentration multiplied by total volume or mass."],["Sharing","Divide a total in a ratio by adding the ratio parts and allocating each share proportionally."]],
    ["One tap fills a tank in 6 hours and another in 3 hours. Find the time taken together.",["Combined rate=1/6+1/3=1/2 tank per hour.","Time=1÷(1/2)."],"2 hours"],
    function(i){var a=2+(i%7),b=3+(i%5),total=a*b;
      if(i%2===0)return q("One worker completes a job in "+a+" hours and another in "+b+" hours. What fraction of the job do they complete together in one hour?",(a+b)+"/"+(a*b),["1/"+(a+b),a+"/"+b,b+"/"+a],"Combined rate = 1/"+a+" + 1/"+b+" = ("+a+"+"+b+")/("+a+"×"+b+") = "+(a+b)+"/"+(a*b)+".");
      return q("A total of "+total+" items is shared in the ratio 1:"+b+". Find the larger share.",b* a,near(b*a,[a,b,total]),"There are "+(b+1)+" parts; the larger share is "+b+"/"+(b+1)+" of "+total+".");
    });

  add("geometric-transformations-coordinates-2026","Mathematics","Form 2","Coordinate Transformations and Invariants",
    "Describe translations, reflections, rotations and enlargements using coordinate rules.",
    ["Translation by (a,b): (x,y)→(x+a,y+b)","Reflection in x-axis: (x,y)→(x,−y)","Rotation 180°: (x,y)→(−x,−y)"],
    [["Translation","A translation moves every point by the same vector and preserves lengths, angles and orientation."],["Reflection","A reflection reverses orientation but preserves lengths and angles."],["Rotation","A rotation turns a figure about a fixed centre through a stated angle."],["Enlargement","An enlargement changes lengths by a scale factor about a centre; angles are preserved."]],
    ["Translate point (2,−1) by vector (3,4).",["Add the vector components to the coordinates.","(2+3, −1+4)."],"(5,3)"],
    function(i){var x=(i%9)-4,y=(i%7)-3,a=1+(i%4),b=2+(i%3),mode=i%4;
      if(mode===0)return q("Translate ("+x+","+y+") by vector ("+a+","+b+").","("+(x+a)+","+(y+b)+")",["("+(x-a)+","+(y-b)+")","("+(x+b)+","+(y+a)+")","("+(-x)+","+(-y)+")"],"Add the vector components: ("+x+"+"+a+","+y+"+"+b+").");
      if(mode===1)return q("Reflect point ("+x+","+y+") in the x-axis.","("+x+","+(-y)+")",["("+(-x)+","+y+")","("+(-x)+","+(-y)+")","("+y+","+x+")"],"Reflection in the x-axis changes the sign of y only.");
      if(mode===2)return q("Rotate point ("+x+","+y+") through 180° about the origin.","("+(-x)+","+(-y)+")",["("+x+","+y+")","("+(-y)+","+x+")","("+y+","+(-x)+")"],"A 180° rotation maps (x,y) to (−x,−y).");
      return q("Which property is preserved by a reflection?","Lengths and angles",["Orientation","The coordinates","The position of every point"],"A reflection is an isometry: it preserves lengths and angles but reverses orientation.");
    });

  add("numerical-iteration-methods-2026","Mathematics","Form 4","Numerical Methods and Iteration",
    "Use repeated substitution and iteration tables to approximate roots of equations.",
    ["xₙ₊₁ = g(xₙ)","An iteration converges when successive values approach a fixed point."],
    [["Iteration","Choose an initial value x₀ and repeatedly substitute into the given iteration formula."],["Table","Show each successive value clearly and retain sufficient decimal places during calculation."],["Convergence","A convergent sequence approaches a fixed value; a divergent sequence does not settle."],["Accuracy","Round only the final approximation to the requested number of decimal places."]],
    ["Use xₙ₊₁=(10−xₙ)/2 with x₀=2. Find x₁ and x₂.",["x₁=(10−2)/2=4.","x₂=(10−4)/2=3."],"x₁=4, x₂=3"],
    function(i){var a=8+i,b=2+(i%5),x=1+(i%4),next=(a-x)/b;
      if(i%2===0)return q("One iteration is xₙ₊₁ = ("+a+" − xₙ)/"+b+". If xₙ = "+x+", find xₙ₊₁.",Number(next.toFixed(3)),near(Number(next.toFixed(3)),[Number((next+1).toFixed(3)),Number((next-1).toFixed(3)),Number((next*b).toFixed(3))]),"Substitute xₙ="+x+": ("+a+"−"+x+")/"+b+" = "+next+".");
      return q("In an iteration table, successive values are 2.4, 2.41, 2.409 and 2.4091. What does this suggest?","The iteration is converging",["The iteration is diverging","The values are constant from the start","The method has no fixed point"],"The values approach a stable value near 2.409, indicating convergence.");
    });

  add("sets-mapping-relations-2026","Mathematics","Form 3","Relations and Mappings",
    "Distinguish relations from functions and represent mappings using ordered pairs and mapping diagrams.",
    ["A relation is a set of ordered pairs.","A function assigns exactly one output to each permitted input."],
    [["Ordered pairs","A relation from A to B is a subset of A×B, written as ordered pairs (a,b)."],["Function","Every input in the domain must map to one and only one output."],["Many-to-one","Different inputs may share the same output; this is still a function."],["One-to-many","An input with two different outputs is not a function."]],
    ["Is {(1,2),(2,3),(3,3)} a function?",["Each input appears once and has exactly one output."],"Yes, it is a function"],
    function(i){var n=i+1,mode=i%4;
      if(mode===0)return q("A relation contains ("+n+",2), ("+(n+1)+",3) and ("+(n+2)+",4). Is it a function?","Yes",["No","Only if outputs differ","Cannot be determined"],"Each input has exactly one assigned output.");
      if(mode===1)return q("A relation contains ("+n+",2) and ("+n+",5). Is it a function?","No",["Yes","Only if 2=5","It is one-to-one"],"The same input has two different outputs, so the relation is not a function.");
      if(mode===2)return q("Can two different inputs have the same output in a function?","Yes",["No","Only for the zero function","Only if the domain is empty"],"A many-to-one mapping is allowed; each input still has exactly one output.");
      return q("What is the set of all permitted input values called?","Domain",["Range","Codomain only","Image"],"The domain is the set of permitted inputs.");
    });

  add("mathematical-modelling-word-problems-2026","Mathematics","Form 2","Mathematical Modelling and Word Problems",
    "Translate everyday situations into algebraic expressions and equations, solve them and interpret the result.",
    ["Unknown quantity → variable","Total = sum of parts","Form equation from stated relationship"],
    [["Define variables","State what each variable represents before forming an equation."],["Translate language","Words such as 'twice', 'at least', 'difference' and 'total' indicate mathematical operations or relationships."],["Solve and interpret","Solve the equation, then check that the result satisfies the original context."],["Units","Include units and reject values that are impossible in the stated situation."]],
    ["A number increased by 7 is 19. Find the number.",["Let the number be x.","x+7=19, so x=12."],"12"],
    function(i){var x=10+i*2,k=2+(i%5),b=3+(i%8),ans=k*x+b;
      if(i%2===0)return q("A number x is multiplied by "+k+" and then increased by "+b+" to give "+ans+". Find x.",x,near(x,[k,b,x+1]),"Form "+k+"x+"+b+"="+ans+". Subtract "+b+" and divide by "+k+" to obtain "+x+".");
      return q("The sum of two consecutive integers is "+(2*x+1)+". Find the smaller integer.",x,near(x,[x+1,x-1,2*x]),"Let the smaller be x; x+(x+1)="+(2*x+1)+", so x="+x+".");
    });

  /* ========================== PHYSICS ========================== */
  add("friction-inclined-planes-2026","Physics","Form 2","Friction and Inclined Planes",
    "Investigate friction, limiting friction and the forces acting on objects on horizontal and inclined surfaces.",
    ["Frictional force F=μR","On a slope: component of weight parallel to slope = mg sin θ","Normal component = mg cos θ"],
    [["Friction","Friction opposes relative motion or the tendency of relative motion between surfaces in contact."],["Limiting friction","The maximum static friction just before sliding begins is proportional to the normal reaction: F=μR."],["Coefficient","The coefficient of friction μ is the ratio of limiting friction to normal reaction and has no unit."],["Inclined plane","Resolve weight into components parallel and perpendicular to the plane; use the correct angle."]],
    ["A block has normal reaction 40 N and coefficient of friction 0.25. Find limiting friction.",["F=μR.","F=0.25×40."],"10 N"],
    function(i){var mu=0.1+(i%6)*0.05,R=20+5*i,F=mu*R;
      if(i%2===0)return q("A surface has coefficient of friction "+mu.toFixed(2)+" and normal reaction "+R+" N. Find limiting friction.",Number(F.toFixed(2)),[Number((F+R).toFixed(2)),Number((R/mu).toFixed(2)),Number((F/2).toFixed(2))],"Limiting friction F=μR="+mu.toFixed(2)+"×"+R+"="+F.toFixed(2)+" N.");
      return q("A block has limiting friction "+F.toFixed(2)+" N and normal reaction "+R+" N. Find μ.",Number(mu.toFixed(2)),[Number((mu*2).toFixed(2)),Number((R/F).toFixed(2)),Number((F+R).toFixed(2))],"μ=F/R="+F.toFixed(2)+"/"+R+"="+mu.toFixed(2)+".");
    });

  add("circular-motion-2026","Physics","Form 3","Circular Motion",
    "Describe uniform circular motion and calculate angular speed, centripetal acceleration and centripetal force.",
    ["v=2πr/T","a=v²/r","F=mv²/r"],
    [["Direction","In circular motion, velocity is tangential while centripetal acceleration is directed towards the centre."],["Centripetal force","The resultant inward force that keeps an object moving in a circle is called centripetal force."],["Period and frequency","Period T is time for one revolution; frequency f=1/T."],["Speed","For one revolution, distance travelled is circumference 2πr, so v=2πr/T."]],
    ["A 2 kg object moves at 3 m/s in a circle of radius 1.5 m. Find centripetal force.",["F=mv²/r.","F=2×3²/1.5."],"12 N"],
    function(i){var m=1+(i%6),v=2+(i%7),r=1+(i%5),F=m*v*v/r;
      if(i%2===0)return q("A mass of "+m+" kg moves at "+v+" m/s in a circle of radius "+r+" m. Find centripetal force.",Number(F.toFixed(2)),[Number((m*v/r).toFixed(2)),Number((m*v*v*r).toFixed(2)),Number((F/2).toFixed(2))],"F=mv²/r="+m+"×"+v+"²/"+r+"="+F.toFixed(2)+" N.");
      return q("An object moves at "+v+" m/s in a circle of radius "+r+" m. Find its centripetal acceleration.",Number((v*v/r).toFixed(2)),[Number((v/r).toFixed(2)),Number((v*v*r).toFixed(2)),Number((v*v/(2*r)).toFixed(2))],"a=v²/r="+v+"²/"+r+"="+(v*v/r).toFixed(2)+" m/s².");
    });

  add("gravitation-orbits-2026","Physics","Form 4","Gravitation and Orbital Motion",
    "Apply Newton's law of universal gravitation and explain gravitational fields and circular orbits.",
    ["F=Gm₁m₂/r²","g=GM/r²","Orbital speed v=√(GM/r)"],
    [["Universal gravitation","Every pair of masses attracts with a force along the line joining their centres."],["Inverse-square law","Gravitational force is proportional to the product of masses and inversely proportional to the square of their separation."],["Gravitational field strength","Field strength is force per unit mass and is measured in N/kg."],["Orbit","A satellite remains in circular orbit when gravitational attraction provides the required centripetal force."]],
    ["If the separation between two masses doubles, what happens to their gravitational force?",["F is proportional to 1/r².","Doubling r makes the force one quarter."],"It becomes one quarter"],
    function(i){var r=2+i,ratio=i%3===0?2:i%3===1?3:4;
      if(i%2===0)return q("Two masses attract with force F at separation r. If separation is multiplied by "+ratio+", the new force is what fraction of F?","1/"+(ratio*ratio),["1/"+ratio,""+ratio,"1/"+(ratio*ratio*ratio)],"Gravitational force follows the inverse-square law, so the factor is 1/"+ratio+"² = 1/"+(ratio*ratio)+".");
      return q("At a distance r from a planet's centre, gravitational field strength is g. At distance "+(2*r)+" when distance is doubled, the field strength is…","g/4",["g/2","2g","4g"],"Field strength follows the inverse-square law: doubling distance reduces it to one quarter.");
    });

  add("hookes-law-elasticity-2026","Physics","Form 3","Hooke's Law and Elasticity",
    "Relate extension to applied force, determine spring constants and interpret force-extension graphs.",
    ["F=kx","k=F/x","Elastic potential energy E=½kx²"],
    [["Hooke's law","For an elastic spring within its proportional limit, extension is directly proportional to applied force."],["Spring constant","The spring constant k measures stiffness; a larger k means more force is needed for the same extension."],["Limit of proportionality","Beyond this limit, extension is no longer directly proportional to force."],["Energy","Energy stored in an ideal spring is one half the force multiplied by extension."]],
    ["A spring extends 0.04 m under a force of 8 N. Find its spring constant.",["k=F/x.","k=8/0.04."],"200 N/m"],
    function(i){var k=50+25*i,x=0.02+(i%5)*0.01,F=k*x;
      if(i%2===0)return q("A spring of constant "+k+" N/m extends "+x.toFixed(2)+" m. Find the applied force.",Number(F.toFixed(2)),[Number((k/x).toFixed(2)),Number((F/2).toFixed(2)),Number((F+x).toFixed(2))],"F=kx="+k+"×"+x.toFixed(2)+"="+F.toFixed(2)+" N.");
      return q("A force of "+F.toFixed(2)+" N produces extension "+x.toFixed(2)+" m. Find the spring constant.",Number(k.toFixed(2)),[Number((F*x).toFixed(2)),Number((x/F).toFixed(2)),Number((2*k).toFixed(2))],"k=F/x="+F.toFixed(2)+"/"+x.toFixed(2)+"="+k.toFixed(2)+" N/m.");
    });

  add("simple-harmonic-motion-2026","Physics","Form 4","Simple Harmonic Motion",
    "Describe oscillatory motion and relate period, frequency, amplitude and restoring force.",
    ["f=1/T","ω=2πf","For a spring: T=2π√(m/k)"],
    [["Oscillation","One complete oscillation is one full to-and-fro movement about the equilibrium position."],["Amplitude","Amplitude is the maximum displacement from equilibrium."],["Period and frequency","Period is the time for one oscillation; frequency is the number of oscillations per second."],["Restoring force","In simple harmonic motion, restoring force is proportional to displacement and directed towards equilibrium."]],
    ["A body makes 20 oscillations in 10 seconds. Find its frequency and period.",["f=20/10=2 Hz.","T=1/f=0.5 s."],"2 Hz; 0.5 s"],
    function(i){var n=10+2*i,t=2+(i%8),f=n/t;
      if(i%2===0)return q("A vibrating body makes "+n+" oscillations in "+t+" s. Find its frequency.",Number(f.toFixed(2)),[Number((t/n).toFixed(2)),n*t,Number((f*2).toFixed(2))],"Frequency = number of oscillations/time = "+n+"/"+t+" = "+f.toFixed(2)+" Hz.");
      return q("A body oscillates at "+f.toFixed(2)+" Hz. Find its period.",Number((1/f).toFixed(3)),[Number(f.toFixed(3)),Number((2/f).toFixed(3)),Number((f/2).toFixed(3))],"Period T=1/f=1/"+f.toFixed(2)+"="+(1/f).toFixed(3)+" s.");
    });

  add("viscosity-terminal-velocity-2026","Physics","Form 4","Viscosity and Terminal Velocity",
    "Explain viscous drag and terminal velocity and apply Stokes' law to small spherical objects in fluids.",
    ["Stokes' law: F=6πηrv","At terminal velocity: resultant force = 0"],
    [["Viscosity","Viscosity is a measure of a fluid's resistance to flow."],["Drag","A body moving through a fluid experiences a resistive force opposing its motion."],["Terminal velocity","Terminal velocity is reached when the resultant force is zero and speed becomes constant."],["Stokes' law","For a small sphere moving slowly through a viscous fluid, drag is proportional to viscosity, radius and speed."]],
    ["A falling sphere reaches terminal velocity. What is the resultant force on it?",["Its weight is balanced by upthrust and viscous drag."],"Zero"],
    function(i){var eta=0.1+(i%5)*0.1,r=0.01*(1+i%4),v=0.2+(i%6)*0.1,F=6*Math.PI*eta*r*v;
      if(i%2===0)return q("Using F=6πηrv, calculate viscous drag for η="+eta.toFixed(2)+" Pa s, r="+r.toFixed(2)+" m and v="+v.toFixed(2)+" m/s. Use π=3.14.",Number((6*3.14*eta*r*v).toFixed(4)),[Number((3.14*eta*r*v).toFixed(4)),Number((6*eta*r/v).toFixed(4)),Number((6*3.14*eta*v).toFixed(4))],"F=6πηrv=6×3.14×"+eta.toFixed(2)+"×"+r.toFixed(2)+"×"+v.toFixed(2)+"="+(6*3.14*eta*r*v).toFixed(4)+" N.");
      return q("At terminal velocity, what is the resultant force on a falling sphere?", "0 N",["Equal to its weight","Equal to its mass","Increasing continuously"],"At terminal velocity, drag plus upthrust balance weight; resultant force is zero.");
    });

  add("stability-centre-gravity-2026","Physics","Form 2","Stability and Centre of Gravity",
    "Explain centre of gravity, base area and the conditions that determine whether an object is stable.",
    ["An object topples when the line of action of its weight falls outside its base."],
    [["Centre of gravity","The centre of gravity is the point through which the resultant weight of a body acts."],["Stable equilibrium","A body is more stable when it has a low centre of gravity and a wide base."],["Toppling","A body topples when the vertical line through its centre of gravity falls outside its base."],["Applications","Racing cars are designed low and wide; tall narrow objects are easier to topple."]],
    ["Why is a racing car designed with a low centre of gravity?",["A lower centre of gravity makes it harder for the line of action of weight to fall outside the base."],"To increase stability"],
    function(i){var mode=i%5;
      if(mode===0)return q("Which change generally increases the stability of an object?","Lowering its centre of gravity",["Raising its centre of gravity","Narrowing its base","Increasing its height"],"A low centre of gravity makes toppling less likely.");
      if(mode===1)return q("An object topples when the vertical line through its centre of gravity…","falls outside its base",["passes through the centre of its base","is vertical","passes through its centre of gravity"],"Toppling begins when the line of action of weight lies outside the support base.");
      if(mode===2)return q("Which object is generally more stable, if masses are comparable?","A wide-based object with a low centre of gravity",["A narrow tall object","An object balanced on a point","A tall object with a high centre of gravity"],"A wide base and low centre of gravity increase stability.");
      if(mode===3)return q("Through which point does the resultant weight of a body act?","Centre of gravity",["Geometrical centre in every case","Centre of pressure","Point of suspension"],"The resultant gravitational force acts through the centre of gravity.");
      return q("Why does a load become less stable when raised high on a vehicle?","Its centre of gravity rises",["Its mass becomes zero","Its base becomes wider","Its weight acts horizontally"],"Raising the load raises the centre of gravity and increases the risk of toppling.");
    });

  add("simple-machines-efficiency-2026","Physics","Form 2","Simple Machines and Mechanical Advantage",
    "Calculate mechanical advantage, velocity ratio and efficiency for common simple machines.",
    ["MA=Load/Effort","VR=distance moved by effort/distance moved by load","Efficiency=(MA/VR)×100%"],
    [["Purpose","A machine makes work more convenient by changing the size or direction of a force."],["Mechanical advantage","Mechanical advantage compares output load with input effort."],["Velocity ratio","Velocity ratio compares the distance moved by effort with the distance moved by load."],["Efficiency","Efficiency is useful output work divided by input work, expressed as a percentage."],["Real machines","Friction and other losses mean real machines usually have efficiency below 100%."]],
    ["A machine lifts a 300 N load using an effort of 60 N. Find its mechanical advantage.",["MA=load/effort.","MA=300/60."],"5"],
    function(i){var effort=20+5*i,ma=2+(i%6),load=effort*ma,vr=ma+2,eff=ma/vr*100;
      if(i%3===0)return q("A machine lifts a load of "+load+" N with effort "+effort+" N. Find its mechanical advantage.",ma,near(ma,[effort,load,ma+1]),"MA=load/effort="+load+"/"+effort+"="+ma+".");
      if(i%3===1)return q("A machine has MA="+ma+" and VR="+vr+". Find its efficiency.",Number(eff.toFixed(1)),[Number((ma*vr*100).toFixed(1)),Number((vr/ma*100).toFixed(1)),Number((100-eff).toFixed(1))],"Efficiency=(MA/VR)×100=("+ma+"/"+vr+")×100="+eff.toFixed(1)+"%.");
      return q("Effort moves "+(vr*2)+" m while load moves 2 m. Find velocity ratio.",vr,near(vr,[2,vr+1,vr-1]),"VR=distance moved by effort/distance moved by load = "+(vr*2)+"/2="+vr+".");
    });

  add("calorimetry-specific-heat-2026","Physics","Form 2","Calorimetry and Specific Heat Capacity",
    "Calculate heat energy transferred during temperature changes and interpret specific heat capacity.",
    ["Q=mcΔT","c=Q/(mΔT)"],
    [["Specific heat capacity","The specific heat capacity is the energy needed to raise the temperature of 1 kg of a substance by 1 K."],["Heat equation","Use Q=mcΔT for a temperature change without a change of state."],["Units","Q is in joules, m in kilograms, c in J kg⁻¹ K⁻¹ and ΔT in kelvin or °C intervals."],["Insulation","An insulated calorimeter reduces heat exchange with the surroundings."]],
    ["Find the energy needed to heat 2 kg of water by 5°C. Take c=4200 J kg⁻¹ °C⁻¹.",["Q=mcΔT.","Q=2×4200×5."],"42,000 J"],
    function(i){var m=1+(i%5),c=4200,dt=2+i,Q=m*c*dt;
      if(i%2===0)return q("Calculate heat needed to raise "+m+" kg of water by "+dt+"°C. Take c=4200 J kg⁻¹ °C⁻¹.",Q,near(Q,[m*c,m*c*dt*2,Q+4200]),"Q=mcΔT="+m+"×4200×"+dt+"="+Q+" J.");
      return q("A "+m+" kg sample receives "+Q+" J and its temperature rises by "+dt+"°C. Find its specific heat capacity.",c,near(c,[c/2,c*2,c+100]),"c=Q/(mΔT)="+Q+"/("+m+"×"+dt+")="+c+" J kg⁻¹ °C⁻¹.");
    });

  add("latent-heat-change-state-2026","Physics","Form 3","Latent Heat and Change of State",
    "Explain specific latent heat and calculate energy absorbed or released during melting and boiling.",
    ["Q=mL","Specific latent heat L=Q/m"],
    [["Change of state","During melting or boiling, energy changes the state without changing temperature while the change occurs."],["Specific latent heat","Specific latent heat is energy required to change the state of 1 kg of a substance without temperature change."],["Fusion and vaporisation","Specific latent heat of fusion applies to melting; specific latent heat of vaporisation applies to boiling."],["Calculation","Use Q=mL and keep mass in kilograms."]],
    ["How much energy is needed to melt 0.5 kg of ice if Lf=334,000 J/kg?",["Q=mL.","Q=0.5×334,000."],"167,000 J"],
    function(i){var m=0.1+(i%9)*0.1,L=334000,Q=m*L;
      if(i%2===0)return q("Find the energy needed to melt "+m.toFixed(1)+" kg of ice if Lf=334,000 J/kg.",Q,near(Q,[Q/2,Q*2,Q+334000]),"Q=mL="+m.toFixed(1)+"×334,000="+Q.toFixed(0)+" J.");
      return q("A sample absorbs "+Q.toFixed(0)+" J while changing state. If L=334,000 J/kg, find its mass.",Number(m.toFixed(2)),[Number((m*2).toFixed(2)),Number((m/2).toFixed(2)),Number((Q*L).toFixed(2))],"m=Q/L="+Q.toFixed(0)+"/334,000="+m.toFixed(2)+" kg.");
    });

  add("heat-transfer-mechanisms-2026","Physics","Form 2","Heat Transfer: Conduction, Convection and Radiation",
    "Distinguish the three mechanisms of heat transfer and explain their applications.",
    ["Conduction: energy transfer through particle interactions","Convection: bulk movement of a fluid","Radiation: transfer by electromagnetic waves"],
    [["Conduction","In solids, energy is transferred through particle vibrations and, in metals, mobile electrons."],["Convection","Convection occurs in liquids and gases when warmer, less dense fluid rises and cooler fluid sinks."],["Radiation","Thermal radiation is electromagnetic and can travel through a vacuum."],["Applications","Dull black surfaces are good absorbers and emitters; shiny surfaces are poor absorbers and emitters."]],
    ["Why can heat from the Sun reach Earth through space?",["Space is a vacuum, so conduction and convection cannot transfer heat across it."],"By radiation"],
    function(i){var facts=[
      ["Which process transfers heat through a vacuum?","Radiation",["Conduction","Convection","Evaporation"],"Radiation travels by electromagnetic waves and does not require a material medium."],
      ["Which heat-transfer process involves bulk movement of a fluid?","Convection",["Conduction","Radiation","Reflection"],"Convection transfers energy through the movement of a liquid or gas."],
      ["Why are metals generally good thermal conductors?","They contain mobile electrons",["They contain no particles","They are always liquids","They prevent energy transfer"],"Mobile electrons help transfer thermal energy rapidly through metals."],
      ["Which surface is generally the best emitter of thermal radiation?","Dull black",["Shiny silver","Polished white","Highly reflective"],"Dull black surfaces are good emitters and absorbers of thermal radiation."],
      ["In which state does convection normally occur?","Liquids and gases",["Only in solids","Only in a vacuum","Only in metals"],"Convection requires bulk movement, which occurs in fluids."]
    ];return (function(f){return q(f[0],f[1],f[2],f[3]);})(facts[i%facts.length]);});

  add("density-relative-density-2026","Physics","Form 1","Density and Relative Density",
    "Calculate density, compare materials and determine relative density using mass and volume.",
    ["ρ=m/V","Relative density= density of substance/density of water"],
    [["Density","Density is mass per unit volume and is measured in kg/m³ or g/cm³."],["Calculation","Convert mass and volume to compatible units before dividing."],["Relative density","Relative density is a ratio and therefore has no unit."],["Floating","An object less dense than the fluid can float; the upthrust balances its weight at equilibrium."]],
    ["A block has mass 240 g and volume 80 cm³. Find its density.",["ρ=m/V.","ρ=240/80."],"3 g/cm³"],
    function(i){var v=10+2*i,rho=2+(i%8),m=v*rho;
      if(i%2===0)return q("A material has mass "+m+" g and volume "+v+" cm³. Find its density.",rho,near(rho,[m+v,m/v*2,v/m]),"Density=mass/volume="+m+"/"+v+"="+rho+" g/cm³.");
      return q("A substance has density "+rho+" g/cm³. What is the mass of "+v+" cm³?",m,near(m,[rho+v,m+v,m/2]),"Mass=density×volume="+rho+"×"+v+"="+m+" g.");
    });

  add("electromagnetic-spectrum-applications-2026","Physics","Form 4","Electromagnetic Spectrum and Applications",
    "Compare electromagnetic waves by wavelength, frequency and energy, and identify their uses and hazards.",
    ["c=fλ","All electromagnetic waves travel at c≈3.0×10⁸ m/s in vacuum"],
    [["Spectrum order","From longest wavelength to shortest: radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays."],["Frequency and energy","Frequency and photon energy increase as wavelength decreases."],["Common uses","Radio waves carry broadcasts; microwaves support communications; infrared is used in thermal imaging; X-rays image bones."],["Safety","Excessive exposure to ultraviolet, X-rays and gamma rays can damage living tissue."]],
    ["Which electromagnetic wave has the shortest wavelength?",["Gamma rays lie at the short-wavelength, high-frequency end of the spectrum."],"Gamma rays"],
    function(i){var facts=[
      ["Which electromagnetic wave has the longest wavelength?","Radio waves",["Gamma rays","X-rays","Ultraviolet"],"Radio waves are at the long-wavelength end of the electromagnetic spectrum."],
      ["Which electromagnetic radiation is commonly used to image bones?","X-rays",["Radio waves","Infrared","Microwaves"],"X-rays penetrate soft tissue more readily than bone and are used in radiography."],
      ["Which radiation is commonly used in thermal imaging?","Infrared",["Gamma rays","Ultraviolet","X-rays"],"Warm objects emit infrared radiation, which thermal cameras detect."],
      ["As electromagnetic wavelength decreases, frequency…","increases",["decreases","becomes zero","remains unchanged"],"Since c=fλ and c is constant in vacuum, frequency increases as wavelength decreases."],
      ["Which part of the spectrum is associated with sterilising some medical equipment?","Gamma rays",["Radio waves","Visible light","Long-wave infrared"],"Gamma rays are highly penetrating ionising radiation and can be used for sterilisation."]
    ];return (function(f){return q(f[0],f[1],f[2],f[3]);})(facts[i%facts.length]);});

  add("logic-gates-digital-electronics-2026","Physics","Form 4","Logic Gates and Digital Electronics",
    "Interpret truth tables and determine outputs of AND, OR and NOT gates and simple combinations.",
    ["AND: output 1 only when all inputs are 1","OR: output 1 when at least one input is 1","NOT: output is the inverse of input"],
    [["Binary signals","Digital circuits use two logic levels, conventionally represented by 0 and 1."],["AND gate","An AND gate gives 1 only when every input is 1."],["OR gate","An OR gate gives 1 when at least one input is 1."],["NOT gate","A NOT gate reverses the input: 0 becomes 1 and 1 becomes 0."],["Combined gates","Evaluate the output of each stage in order, then use it as the input to the next gate."]],
    ["An AND gate receives inputs 1 and 0. Find its output.",["AND gives 1 only when both inputs are 1."],"0"],
    function(i){var facts=[
      ["An AND gate receives inputs 1 and 1. What is its output?","1",["0","2","Undefined"],"AND is 1 only when all inputs are 1."],
      ["An AND gate receives inputs 1 and 0. What is its output?","0",["1","2","Undefined"],"One input is 0, so the AND output is 0."],
      ["An OR gate receives inputs 0 and 1. What is its output?","1",["0","2","Undefined"],"OR is 1 when at least one input is 1."],
      ["An OR gate receives inputs 0 and 0. What is its output?","0",["1","2","Undefined"],"Neither input is 1, so the OR output is 0."],
      ["A NOT gate receives input 0. What is its output?","1",["0","2","Undefined"],"NOT reverses the binary input."],
      ["A NOT gate receives input 1. What is its output?","0",["1","2","Undefined"],"NOT reverses the binary input."],
      ["Which gate gives 1 only when all its inputs are 1?","AND",["OR","NOT","NAND only"],"The AND gate requires every input to be high."],
      ["Which gate gives 1 if at least one input is 1?","OR",["AND","NOT","NOR only"],"The OR gate responds to any high input."]
    ];return (function(f){return q(f[0],f[1],f[2],f[3]);})(facts[i%facts.length]);});

  add("emf-internal-resistance-2026","Physics","Form 4","EMF and Internal Resistance",
    "Distinguish electromotive force from terminal potential difference and calculate internal resistance.",
    ["V=E−Ir","E=V+Ir","r=(E−V)/I"],
    [["EMF","Electromotive force is the energy supplied by a source per unit charge."],["Internal resistance","A cell's internal resistance causes a voltage drop inside the cell when current flows."],["Terminal voltage","During discharge, terminal potential difference V is less than EMF E because of the internal drop Ir."],["Calculations","Use V=E−Ir and rearrange carefully for the unknown."]],
    ["A cell has EMF 1.5 V, internal resistance 0.2 Ω and current 2 A. Find terminal voltage.",["V=E−Ir.","V=1.5−(2×0.2)."],"1.1 V"],
    function(i){var E=1.5+(i%5)*0.5,r=0.1+(i%6)*0.1,I=1+(i%4),V=E-I*r;
      if(i%2===0)return q("A cell has E="+E.toFixed(1)+" V, r="+r.toFixed(1)+" Ω and supplies "+I+" A. Find terminal voltage.",Number(V.toFixed(2)),[Number((E+I*r).toFixed(2)),Number((I*r).toFixed(2)),Number((E-r).toFixed(2))],"V=E−Ir="+E.toFixed(1)+"−("+I+"×"+r.toFixed(1)+")="+V.toFixed(2)+" V.");
      return q("A cell has E="+E.toFixed(1)+" V, terminal voltage "+V.toFixed(2)+" V and current "+I+" A. Find internal resistance.",Number(r.toFixed(2)),[Number((r*I).toFixed(2)),Number((E-V).toFixed(2)),Number((V/I).toFixed(2))],"r=(E−V)/I=("+E.toFixed(1)+"−"+V.toFixed(2)+")/"+I+"="+r.toFixed(2)+" Ω.");
    });

  add("electrical-resistivity-materials-2026","Physics","Form 3","Electrical Resistivity and Conductors",
    "Relate resistance to resistivity, length and cross-sectional area, and compare conducting wires.",
    ["R=ρL/A","ρ=RA/L"],
    [["Resistance","Resistance opposes current and is measured in ohms."],["Resistivity","Resistivity is a material property; it depends on the material and temperature."],["Length","For a uniform wire, resistance increases with length."],["Area","Resistance decreases as cross-sectional area increases."],["Comparison","For the same material and temperature, compare wires using L/A."]],
    ["A wire has resistivity 2×10⁻⁶ Ωm, length 4 m and area 2×10⁻⁶ m². Find resistance.",["R=ρL/A.","R=(2×10⁻⁶×4)/(2×10⁻⁶)."],"4 Ω"],
    function(i){var rho=(1+i%5)*1e-6,L=2+i,A=(1+i%4)*1e-6,R=rho*L/A;
      if(i%2===0)return q("A wire has ρ="+rho.toExponential(0)+" Ωm, L="+L+" m and A="+A.toExponential(0)+" m². Find R.",Number(R.toFixed(2)),[Number((rho*A/L).toFixed(2)),Number((R*L).toFixed(2)),Number((R/A).toFixed(2))],"R=ρL/A = "+rho.toExponential(0)+"×"+L+"/"+A.toExponential(0)+" = "+R.toFixed(2)+" Ω.");
      return q("For the same material, if wire length is doubled and cross-sectional area is unchanged, its resistance…","doubles",["halves","becomes four times","does not change"],"R is directly proportional to length when material and area are unchanged.");
    });

  add("simple-machines-energy-loss-2026","Physics","Form 3","Work, Energy Losses and Machine Performance",
    "Compare input and useful output work and explain why practical machines are not perfectly efficient.",
    ["Work input=effort×distance moved by effort","Work output=load×distance moved by load","Efficiency=(output work/input work)×100%"],
    [["Work","Work is done when a force causes displacement in its direction."],["Input and output","A machine receives input work and delivers useful output work."],["Energy losses","Friction, sound and heating transfer some input energy to unwanted forms."],["Efficiency","Efficiency is the ratio of useful output work to input work; it cannot exceed 100% for a real machine."]],
    ["A machine receives 500 J and delivers 350 J useful work. Find efficiency.",["Efficiency=(350/500)×100.","=70%."],"70%"],
    function(i){var input=200+50*i,eff=40+(i%6)*10,out=input*eff/100;
      if(i%2===0)return q("A machine receives "+input+" J input work and gives "+out+" J useful output. Find efficiency.",eff+"%",[ (100-eff)+"%",(eff/2)+"%",(eff+10)+"%"],"Efficiency=(output/input)×100=("+out+"/"+input+")×100="+eff+"%.");
      return q("A machine has efficiency "+eff+"% and receives "+input+" J. Find useful output work.",out,near(out,[input-out,input+out,out+50]),"Useful output=(efficiency/100)×input = "+eff+"/100×"+input+" = "+out+" J.");
    });

  add("electromagnetic-induction-faraday-2026","Physics","Form 4","Electromagnetic Induction and Faraday's Law",
    "Explain induced emf and determine how rate of change of magnetic flux linkage affects induction.",
    ["ε=−N(ΔΦ/Δt)","Induced emf increases with turns and rate of flux change"],
    [["Induction","An emf is induced when magnetic flux linkage through a circuit changes."],["Faraday's law","The magnitude of induced emf is proportional to the rate of change of flux linkage."],["Lenz's law","The induced current acts in a direction that opposes the change producing it."],["Increasing emf","Increase the number of turns, magnetic field strength or speed of relative motion to increase the rate of flux change."]],
    ["A coil has 100 turns and flux per turn changes by 0.02 Wb in 0.1 s. Find the magnitude of induced emf.",["ε=NΔΦ/Δt.","ε=100×0.02/0.1."],"20 V"],
    function(i){var N=50+25*i,dphi=0.01*(1+i%5),dt=0.1*(1+i%4),emf=N*dphi/dt;
      if(i%2===0)return q("A coil of "+N+" turns experiences flux change "+dphi.toFixed(2)+" Wb per turn in "+dt.toFixed(1)+" s. Find induced emf magnitude.",Number(emf.toFixed(2)),[Number((N*dphi*dt).toFixed(2)),Number((dphi/(N*dt)).toFixed(2)),Number((emf/2).toFixed(2))],"ε=NΔΦ/Δt="+N+"×"+dphi.toFixed(2)+"/"+dt.toFixed(1)+"="+emf.toFixed(2)+" V.");
      return q("According to Lenz's law, the induced current flows in a direction that…","opposes the change in magnetic flux",["increases the change without limit","always flows clockwise","has no relation to the flux change"],"Lenz's law states that the induced effect opposes the change that produces it.");
    });

  add("thermal-insulation-applications-2026","Physics","Form 2","Thermal Insulation and Energy Conservation",
    "Explain how insulation reduces heat transfer and evaluate practical methods of reducing unwanted thermal energy loss.",
    ["Conduction, convection and radiation are the three main heat-transfer mechanisms."],
    [["Insulation","Insulating materials reduce the rate of energy transfer by conduction, convection or radiation."],["Trapped air","Still air is a poor conductor; small air pockets reduce conduction and suppress convection."],["Radiation control","Shiny surfaces reflect thermal radiation and reduce radiative exchange."],["Applications","Double glazing, cavity walls, loft insulation and vacuum flasks reduce unwanted heat transfer."]],
    ["Why does a vacuum flask have a vacuum between its walls?",["A vacuum prevents conduction and convection across the gap."],"To reduce conduction and convection"],
    function(i){var facts=[
      ["Why is a vacuum used between the walls of a vacuum flask?","It reduces conduction and convection",["It increases evaporation","It conducts heat rapidly","It creates a source of heat"],"A vacuum has no particles for conduction or convection across the gap."],
      ["Why is trapped air useful in loft insulation?","Still air is a poor conductor",["Air is a very good conductor","Air increases convection","Air emits no radiation"],"Small pockets of still air reduce conduction and limit convection currents."],
      ["Why are shiny surfaces used in a vacuum flask?","They reduce transfer by radiation",["They increase conduction","They absorb all radiation","They increase convection"],"Shiny surfaces are poor emitters and absorbers of thermal radiation."],
      ["Which method reduces heat loss through a window?","Double glazing",["A single thin pane only","Removing the window frame","Using a metal sheet"],"The air or gas gap between panes reduces conduction and convection."],
      ["Which material is commonly used to reduce heat transfer in walls?","A low-conductivity insulating material",["Copper sheet","Aluminium foil alone as a conductor","Steel plate"],"Insulators have low thermal conductivity and reduce heat flow."]
    ];return (function(f){return q(f[0],f[1],f[2],f[3]);})(facts[i%facts.length]);});

  add("radioactivity-detection-safety-2026","Physics","Form 4","Radioactivity: Detection and Safety",
    "Identify alpha, beta and gamma radiation and explain detection, shielding and safe handling.",
    ["Alpha: strongly ionising, weakly penetrating","Beta: moderately ionising and penetrating","Gamma: weakly ionising, highly penetrating"],
    [["Detection","A Geiger–Müller tube detects ionising radiation and produces counts."],["Alpha","Alpha particles are stopped by paper or a few centimetres of air."],["Beta","Beta radiation is more penetrating than alpha and can be reduced by thin aluminium."],["Gamma","Gamma rays are highly penetrating and require thick lead or concrete for substantial attenuation."],["Safety","Minimise exposure time, maximise distance and use suitable shielding."]],
    ["Which radiation is most penetrating?",["Gamma radiation passes through more material than alpha or beta radiation."],"Gamma"],
    function(i){var facts=[
      ["Which radiation is stopped by a sheet of paper?","Alpha",["Beta","Gamma","X-rays only"],"Alpha particles have low penetrating power and are stopped by paper."],
      ["Which material is commonly used to reduce beta radiation?","Thin aluminium",["Paper only","A sheet of glass only","Water vapour"],"Beta particles are more penetrating than alpha and can be absorbed by aluminium."],
      ["Which radiation is the most penetrating?","Gamma",["Alpha","Beta","Visible light"],"Gamma rays are highly penetrating electromagnetic radiation."],
      ["Which instrument detects ionising radiation and records counts?","Geiger–Müller tube",["Ammeter","Thermometer","Barometer"],"A Geiger–Müller tube produces electrical pulses in response to ionising events."],
      ["Which practice reduces radiation exposure?","Increase distance from the source",["Increase exposure time","Remove shielding","Handle the source directly"],"Distance, reduced exposure time and shielding reduce dose."]
    ];return (function(f){return q(f[0],f[1],f[2],f[3]);})(facts[i%facts.length]);});

  add("magnetic-fields-solenoids-2026","Physics","Form 3","Magnetic Fields, Solenoids and Electromagnets",
    "Describe magnetic fields around current-carrying conductors and explain how electromagnets are strengthened.",
    ["Field around straight wire: concentric circles","Field strength of solenoid increases with current and turns per unit length"],
    [["Current and field","A current-carrying conductor produces a magnetic field around it."],["Solenoid","A solenoid produces a field similar to that of a bar magnet, with north and south poles."],["Strength","Increasing current or the number of turns per unit length strengthens the field."],["Core","A soft iron core increases the magnetic field and is suitable for temporary electromagnets."]],
    ["State two ways of increasing the strength of a solenoid's magnetic field.",["Increase current and increase turns per unit length."],"Increase current; increase turns per unit length"],
    function(i){var facts=[
      ["What is the shape of the magnetic field around a long straight current-carrying wire?","Concentric circles",["Straight parallel lines","Radial lines","A single ellipse"],"The magnetic field forms concentric circles around the wire."],
      ["What happens to a solenoid's field when current increases?","It becomes stronger",["It becomes weaker","It disappears","Its direction must reverse"],"The magnetic field strength is proportional to current for a fixed solenoid."],
      ["Which core is commonly used to make a strong temporary electromagnet?","Soft iron",["Copper","Wood","Plastic"],"Soft iron is easily magnetised and demagnetised."],
      ["How can a solenoid's magnetic field be increased?","Increase turns per unit length",["Reduce current to zero","Remove all turns","Use a longer wire with fewer turns per unit length"],"More turns per unit length increase the magnetic field inside a solenoid."],
      ["What determines the direction of the magnetic field around a current-carrying wire?","The direction of current",["The wire's colour","Its mass only","The room temperature only"],"Reversing current reverses the magnetic field direction."]
    ];return (function(f){return q(f[0],f[1],f[2],f[3]);})(facts[i%facts.length]);});

  add("optical-dispersion-colour-2026","Physics","Form 3","Dispersion of Light and Colour",
    "Explain dispersion, identify the visible spectrum and describe colour mixing and filters.",
    ["White light disperses into red, orange, yellow, green, blue, indigo and violet."],
    [["Dispersion","Dispersion occurs because different wavelengths refract by different amounts in a prism."],["Spectrum","Red light is deviated least and violet most in a typical glass prism."],["Colour filters","A filter transmits its own colour and absorbs much of the other incident colours."],["Primary colours of light","Red, green and blue light combine additively to produce other colours; all three produce white light."]],
    ["Which colour is deviated most by a glass prism?",["Violet has a shorter wavelength in visible light and is refracted more strongly than red."],"Violet"],
    function(i){var facts=[
      ["Which colour is deviated least by a glass prism?","Red",["Violet","Blue","Indigo"],"Red light is deviated least in a typical glass prism."],
      ["Which colour is deviated most by a glass prism?","Violet",["Red","Orange","Yellow"],"Violet light is deviated most because it is refracted more strongly."],
      ["What causes white light to disperse in a prism?","Different colours refract by different amounts",["All colours have identical wavelength","The prism reflects all colours equally","Light stops inside the prism"],"The refractive index depends on wavelength, so colours separate."],
      ["What happens when red, green and blue light are combined at suitable intensities?","White light",["Black","Only yellow","Only violet"],"Red, green and blue are additive primary colours of light."],
      ["A red filter is illuminated by white light. Which colour is mainly transmitted?","Red",["Green","Blue","Violet"],"A red filter transmits red light and absorbs much of the other colours."]
    ];return (function(f){return q(f[0],f[1],f[2],f[3]);})(facts[i%facts.length]);});

  add("frictional-work-energy-2026","Physics","Form 3","Work Done Against Friction",
    "Calculate work done by friction and explain how mechanical energy is dissipated as thermal energy.",
    ["Work done W=Fs","Power P=W/t","Work done against friction is transferred mainly to internal energy"],
    [["Frictional work","When friction opposes motion, work must be done against it."],["Energy transfer","Mechanical energy is transferred mainly into internal energy of the surfaces and surroundings."],["Work equation","For a constant force parallel to displacement, W=Fs."],["Power","Power is the rate of doing work: P=W/t."]],
    ["A 15 N frictional force acts over 4 m. Find the work done against friction.",["W=Fs.","W=15×4."],"60 J"],
    function(i){var F=5+2*i,s=2+(i%7),W=F*s;
      if(i%2===0)return q("A frictional force of "+F+" N acts over "+s+" m. Find the work done against friction.",W,near(W,[F+s,F*s*2,W/2]),"W=Fs="+F+"×"+s+"="+W+" J.");
      return q("A machine does "+W+" J of work in "+s+" s against friction. Find the average power.",Number((W/s).toFixed(2)),[W*s,Number((s/W).toFixed(2)),Number((W/(s*2)).toFixed(2))],"P=W/t="+W+"/"+s+"="+(W/s).toFixed(2)+" W.");
    });

  add("pressure-atmosphere-barometers-2026","Physics","Form 2","Atmospheric Pressure and Barometers",
    "Explain atmospheric pressure and describe how barometers and pressure changes with altitude are used.",
    ["Pressure P=F/A","Atmospheric pressure decreases as altitude increases"],
    [["Atmospheric pressure","Air has weight and exerts pressure on surfaces in all directions."],["Barometer","A mercury barometer balances atmospheric pressure against the pressure due to a column of mercury."],["Altitude","Atmospheric pressure generally decreases with increasing altitude because less air lies above."],["Applications","Pressure differences explain suction cups, drinking straws and changes in boiling point with altitude."]],
    ["Why does atmospheric pressure decrease as altitude increases?",["There is less air above a higher location, so the weight of the air column is smaller."],"The air column above is shorter and lighter"],
    function(i){var facts=[
      ["Which instrument measures atmospheric pressure?","Barometer",["Ammeter","Hydrometer","Thermocouple"],"A barometer measures atmospheric pressure."],
      ["What generally happens to atmospheric pressure as altitude increases?","It decreases",["It increases","It remains exactly constant","It becomes zero immediately"],"There is less air above a higher location, so pressure is lower."],
      ["Why can a drinking straw draw liquid upwards?","Pressure in the mouth is reduced and atmospheric pressure pushes liquid up",["The straw creates liquid","Gravity acts upwards","The liquid has no weight"],"The pressure difference between the liquid surface and the mouth drives the liquid up."],
      ["What balances atmospheric pressure in a mercury barometer?","The pressure due to the mercury column",["The mass of the glass tube only","A vacuum pump","The temperature of the room only"],"The mercury column height adjusts until its hydrostatic pressure balances atmospheric pressure."],
      ["Pressure is defined as…","force per unit area",["area per unit force","mass per unit volume","work per unit time"],"Pressure P=F/A."]
    ];return (function(f){return q(f[0],f[1],f[2],f[3]);})(facts[i%facts.length]);});

  add("projectile-free-fall-energy-2026","Physics","Form 3","Free Fall and Gravitational Potential Energy",
    "Apply gravitational acceleration and energy conservation to falling objects.",
    ["W=mgh","v²=u²+2as","Near Earth's surface g≈9.8 m/s²"],
    [["Free fall","An object is in free fall when gravity is the only significant force acting on it."],["Acceleration","Near Earth's surface, free-falling objects accelerate downwards at approximately 9.8 m/s² if air resistance is negligible."],["Potential energy","Gravitational potential energy relative to a chosen level is mgh."],["Energy conversion","As an object falls, gravitational potential energy is converted into kinetic energy, neglecting losses."]],
    ["Find the gravitational potential energy of a 2 kg object 5 m above the ground. Take g=10 N/kg.",["GPE=mgh.","=2×10×5."],"100 J"],
    function(i){var m=1+(i%6),h=2+i,g=10,E=m*g*h;
      if(i%2===0)return q("Find the gravitational potential energy of a "+m+" kg object at height "+h+" m. Take g=10 N/kg.",E,near(E,[m*h,E/2,E+10]),"GPE=mgh="+m+"×10×"+h+"="+E+" J.");
      return q("A "+m+" kg object falls through "+h+" m. Neglecting air resistance, how much gravitational potential energy is lost? Take g=10 N/kg.",E,near(E,[m*h,E/2,E+20]),"Loss in GPE=mgh="+m+"×10×"+h+"="+E+" J; it is transferred to kinetic energy.");
    });

  add("pressure-fluids-buoyancy-2026","Physics","Form 2","Fluid Pressure and Buoyancy",
    "Calculate pressure in liquids and explain upthrust and floating using density and displaced fluid.",
    ["Liquid pressure P=ρgh","Upthrust=weight of displaced fluid"],
    [["Liquid pressure","Pressure in a liquid increases with depth, density and gravitational field strength."],["Pressure transmission","At the same depth in the same stationary liquid, pressure is equal in all directions."],["Upthrust","A fluid exerts an upward buoyant force equal to the weight of fluid displaced."],["Floating","A floating body displaces fluid whose weight equals the body's weight."]],
    ["Find the pressure 2 m below the surface of water. Take ρ=1000 kg/m³ and g=10 N/kg.",["P=ρgh.","P=1000×10×2."],"20,000 Pa"],
    function(i){var rho=1000,h=1+i%8,g=10,P=rho*g*h;
      if(i%2===0)return q("Find water pressure at depth "+h+" m. Take ρ=1000 kg/m³ and g=10 N/kg.",P,near(P,[rho*h,P/2,P+1000]),"P=ρgh=1000×10×"+h+"="+P+" Pa.");
      return q("A floating object displaces "+(h/10).toFixed(1)+" kg of water. Find the upthrust. Take g=10 N/kg.",h,near(h,[h*10,h/2,h+10]),"Upthrust=weight of displaced water=m g="+(h/10).toFixed(1)+"×10="+h+" N.");
    });

  add("electric-power-domestic-safety-2026","Physics","Form 3","Electrical Power, Energy and Domestic Safety",
    "Calculate electrical power and energy consumption and explain fuses, earthing and safe domestic wiring.",
    ["P=VI","P=I²R","E=Pt","Electrical energy in kWh = power in kW × time in hours"],
    [["Power","Electrical power is the rate at which electrical energy is transferred."],["Energy","Energy consumed is power multiplied by time."],["Fuse","A fuse melts and breaks the circuit when current exceeds its rated value."],["Earthing","The earth wire provides a low-resistance path for fault current, helping protective devices disconnect the supply."],["Domestic wiring","Appliances are connected in parallel so each receives the supply voltage and can operate independently."]],
    ["A 2 kW heater operates for 3 hours. Find the energy used.",["E=Pt.","E=2×3."],"6 kWh"],
    function(i){var V=10+10*(i%8),I=1+(i%5),P=V*I,t=1+i%6;
      if(i%3===0)return q("An appliance operates at "+V+" V and draws "+I+" A. Find its power.",P,near(P,[V+I,V/I,P*2]),"P=VI="+V+"×"+I+"="+P+" W.");
      if(i%3===1)return q("A "+P+" W appliance runs for "+t+" hours. Find the energy used in Wh.",P*t,near(P*t,[P+t,P*t*2,P/t]),"E=Pt="+P+"×"+t+"="+(P*t)+" Wh.");
      return q("Which device melts to break a circuit when excessive current flows?","Fuse",["Switch","Resistor only","Voltmeter"],"A fuse is a protective device that melts when current exceeds its rating.");
    });
})();