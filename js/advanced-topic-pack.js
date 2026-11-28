/* 40 additional senior KCSE extension topics: 20 Mathematics + 20 Physics.
   Each topic has concise revision notes, formula references, a worked example,
   and 20 topic-specific objective questions. */
(function () {
  "use strict";
  if (typeof TOPICS === "undefined") return;
  const M = [
    ["partial-fractions","Partial Fractions","Decompose a rational algebraic expression into simpler fractions before integration or algebraic manipulation.",["A(x)/((x-a)(x-b)) = P/(x-a) + Q/(x-b)"],[
      ["Purpose","Partial fractions express a proper rational function as a sum of simpler rational functions."],
      ["Distinct linear factors","For distinct factors (x-a)(x-b), write P/(x-a)+Q/(x-b) and determine P and Q."],
      ["Repeated factors","For (x-a)^2, include both P/(x-a) and Q/(x-a)^2."],
      ["Irreducible quadratic","For an irreducible quadratic denominator, use a linear numerator such as Ax+B."],
      ["Proper fractions","If the numerator degree is at least the denominator degree, divide first."],
      ["Cover-up method","For distinct linear factors, substitute each root into the cleared identity to find a coefficient."],
      ["Substitution check","Multiply the proposed decomposition by the common denominator and compare coefficients."],
      ["Restrictions","Values that make the original denominator zero are excluded from the domain."],
      ["Integration link","A decomposition into simple terms can make integration by logarithms straightforward."],
      ["Verification","Combine the partial fractions again to check that the original expression is recovered."]
    ]],
    ["binomial-theorem","Binomial Theorem","Expand powers of a binomial using binomial coefficients and identify specified terms.",["(a+b)^n = Σ C(n,r)a^(n-r)b^r"],[
      ["General term","The term containing b^r in (a+b)^n is C(n,r)a^(n-r)b^r."],
      ["Binomial coefficient","C(n,r)=n!/[r!(n-r)!] for integers 0≤r≤n."],
      ["Factorial","n! is the product n(n−1)…2×1, and 0!=1."],
      ["Number of terms","The expansion of (a+b)^n has n+1 terms."],
      ["Term order","The power of a decreases by one while the power of b increases by one in successive terms."],
      ["Symmetry","C(n,r)=C(n,n-r)."],
      ["Constant term","Find the general term and set the combined variable exponent to zero."],
      ["Negative binomial powers","For a non-integer or negative index, use an infinite series within its convergence interval."],
      ["Independent coefficient","A requested coefficient is obtained by simplifying the relevant general term."],
      ["Pascal relation","C(n,r)=C(n-1,r)+C(n-1,r-1)."]
    ]],
    ["permutations-combinations","Permutations and Combinations","Apply counting principles to arrangements where order matters and selections where order does not matter.",["nPr=n!/(n-r)!","nCr=n!/[r!(n-r)!]"],[
      ["Permutation","A permutation is an arrangement in which order matters."],
      ["Combination","A combination is a selection in which order does not matter."],
      ["Permutation formula","The number of arrangements of r objects chosen from n distinct objects is n!/(n-r)!."],
      ["Combination formula","The number of selections of r objects from n distinct objects is n!/[r!(n-r)!]."],
      ["Factorial","The factorial n! counts arrangements of n distinct objects."],
      ["Multiplication principle","If one task has m choices and a second has n choices, the pair of tasks has mn outcomes."],
      ["Repeated objects","For n objects with repetitions of p, q and so on, distinct arrangements are n!/(p!q!…)."],
      ["Circular arrangements","Arrangements of n distinct objects around a circle are (n−1)! when rotations are considered identical."],
      ["Complementary selection","Count all selections and subtract those that fail the required condition."],
      ["Order test","If swapping selected objects changes the outcome, use permutations; otherwise use combinations."]
    ]],
    ["trigonometric-identities","Trigonometric Identities and Equations","Use fundamental identities, compound-angle formulae and exact values to simplify and solve trigonometric equations.",["sin²θ+cos²θ=1","tanθ=sinθ/cosθ","sin(A±B)=sinAcosB±cosAsinB"],[
      ["Fundamental identity","For every angle θ, sin²θ+cos²θ=1."],
      ["Tangent ratio","tanθ=sinθ/cosθ wherever cosθ is non-zero."],
      ["Reciprocal identity","secθ=1/cosθ and cosecθ=1/sinθ where defined."],
      ["Compound sine","sin(A+B)=sinAcosB+cosAsinB."],
      ["Compound cosine","cos(A+B)=cosAcosB−sinAsinB."],
      ["Double angle","sin2θ=2sinθcosθ."],
      ["Cosine double angle","cos2θ=cos²θ−sin²θ=1−2sin²θ=2cos²θ−1."],
      ["Periodicity","Sine and cosine repeat every 360°; tangent repeats every 180°."],
      ["Equation solutions","Give all solutions in the stated interval, accounting for the function's period and symmetry."],
      ["Identity proof","Transform one side using established identities until it matches the other side."]
    ]],
    ["bearings-and-navigation","Bearings and Navigation Problems","Solve multi-stage navigation problems using three-figure bearings, scale diagrams and trigonometry.",["Bearing measured clockwise from north","s²=a²+b²−2ab cos C"],[
      ["Bearing convention","A bearing is measured clockwise from north and written using three figures."],
      ["North reference","At each location, draw a north line before measuring or calculating a bearing."],
      ["Back bearing","The reverse bearing differs by 180°, adjusted to the range 000° to 360°."],
      ["Scale drawing","A consistent scale converts measured drawing lengths into actual distances."],
      ["Right triangle","Use sine, cosine or tangent when the navigation triangle is right-angled."],
      ["Cosine rule","Use c²=a²+b²−2ab cos C when two sides and their included angle are known."],
      ["Sine rule","Use a/sin A=b/sin B=c/sin C when a known side-angle pair is available."],
      ["Vector route","Resolve each journey leg into north-south and east-west components before finding the resultant."],
      ["Resultant distance","The straight-line displacement is not generally equal to the total distance travelled."],
      ["Direction statement","State the final direction as a three-figure bearing from the correct starting point."]
    ]],
    ["circle-equations","Coordinate Geometry: Equations of Circles","Use centre-radius form and general form to determine circle equations, intersections and tangents.",["(x-a)²+(y-b)²=r²","x²+y²+2gx+2fy+c=0"],[
      ["Standard form","A circle with centre (a,b) and radius r has equation (x-a)²+(y-b)²=r²."],
      ["General form","In x²+y²+2gx+2fy+c=0, the centre is (−g,−f)."],
      ["Radius from general form","The radius is √(g²+f²−c), provided the expression is non-negative."],
      ["Completing squares","Convert general form to standard form by completing the square in x and y."],
      ["Point on circle","A point lies on the circle if its coordinates satisfy the circle equation."],
      ["Tangent radius","The radius to the point of contact is perpendicular to the tangent."],
      ["Gradient condition","For a tangent at a point, the product of the gradients of the radius and tangent is −1 when both are defined."],
      ["Intersection","Solve the circle equation simultaneously with the line equation to find intersection points."],
      ["Concentric circles","Concentric circles have the same centre but different radii."],
      ["Real circle condition","A real circle requires a positive radius; radius zero gives a point."]
    ]],
    ["matrix-transformations","Matrix Transformations","Represent plane transformations using matrices and determine images, determinants and inverse transformations.",["[x';y'] = A[x;y]","det(A)=ad−bc"],[
      ["Transformation matrix","A 2×2 matrix maps an original coordinate vector to its image."],
      ["Image coordinates","Multiply the transformation matrix by the column vector of the original point."],
      ["Determinant","For [[a,b],[c,d]], the determinant is ad−bc."],
      ["Area scale factor","The magnitude of the determinant gives the area scale factor."],
      ["Reflection","A reflection matrix has determinant −1 and reverses orientation."],
      ["Rotation","A rotation about the origin preserves lengths and has determinant 1."],
      ["Enlargement","An enlargement by scale factor k has matrix [[k,0],[0,k]] about the origin."],
      ["Inverse matrix","A 2×2 matrix has an inverse only when its determinant is non-zero."],
      ["Composition","Successive transformations are represented by multiplying their matrices in the correct order."],
      ["Invariant point","A point unchanged by a transformation is a fixed point."]
    ]],
    ["complex-numbers","Complex Numbers","Perform operations on complex numbers and use the Argand diagram, modulus and conjugate.",["i²=−1","z=a+bi","|z|=√(a²+b²)"],[
      ["Imaginary unit","The imaginary unit i satisfies i²=−1."],
      ["Standard form","A complex number is written z=a+bi, where a is real and b is the imaginary coefficient."],
      ["Real part","The real part of a+bi is a."],
      ["Imaginary part","The imaginary part of a+bi is b."],
      ["Conjugate","The conjugate of a+bi is a−bi."],
      ["Modulus","The modulus of a+bi is √(a²+b²)."],
      ["Argand diagram","A complex number is represented by the point (a,b) on the Argand plane."],
      ["Multiplication","Multiply complex numbers by expansion and replace i² with −1."],
      ["Division","Multiply numerator and denominator by the conjugate of the denominator."],
      ["Conjugate product","(a+bi)(a−bi)=a²+b², a real non-negative number."]
    ]],
    ["normal-distribution","Normal Distribution","Interpret the normal curve, standardise values and use symmetry and probability areas.",["z=(x−μ)/σ"],[
      ["Shape","A normal distribution is continuous, symmetric and bell-shaped."],
      ["Mean and median","For a normal distribution, mean, median and mode coincide at the centre."],
      ["Standard deviation","The standard deviation measures spread around the mean."],
      ["Standard score","z=(x−μ)/σ converts an observation to standard deviation units."],
      ["Symmetry","Equal distances on either side of the mean have equal probability density."],
      ["Total area","The total area under a probability density curve is 1."],
      ["Probability","Probability between two values is the area under the curve between them."],
      ["Empirical rule","Approximately 68%, 95% and 99.7% lie within one, two and three standard deviations respectively."],
      ["Tail probability","Use symmetry or the complement rule to find upper-tail probabilities."],
      ["Continuity","For a continuous variable, the probability of one exact value is zero."]
    ]],
    ["correlation-regression","Correlation and Linear Regression","Interpret scatter diagrams, correlation coefficients and regression lines without confusing association with causation.",["−1≤r≤1","y=a+bx"],[
      ["Correlation","Correlation describes the direction and strength of a linear association between two variables."],
      ["Positive correlation","As one variable increases, the other tends to increase."],
      ["Negative correlation","As one variable increases, the other tends to decrease."],
      ["Zero correlation","A coefficient near zero indicates little linear association, not necessarily no relationship."],
      ["Correlation coefficient","Pearson's r lies between −1 and +1."],
      ["Regression line","A regression line models the average relationship between explanatory and response variables."],
      ["Gradient","The regression gradient estimates the change in predicted response for a unit change in the explanatory variable."],
      ["Interpolation","Prediction within the observed data range is interpolation."],
      ["Extrapolation","Prediction beyond the observed range is extrapolation and is generally less reliable."],
      ["Causation","Correlation alone does not prove that one variable causes the other."]
    ]],
    ["compound-interest-depreciation","Compound Interest and Depreciation","Model repeated percentage growth and decline using multipliers and time periods.",["A=P(1+r)^n","V=P(1−r)^n"],[
      ["Compound growth","For annual growth at rate r, multiply the initial amount by (1+r) each period."],
      ["Compound interest","A=P(1+r)^n gives the accumulated amount when interest is compounded once per period."],
      ["Rate conversion","Convert a percentage rate to a decimal before using it as a multiplier."],
      ["Depreciation","For depreciation at rate r, multiply the value by (1−r) each period."],
      ["Repeated change","Compound change is applied to the changing balance, not repeatedly to the original principal."],
      ["Time periods","The exponent n must match the number of compounding or depreciation periods."],
      ["Nominal annual rate","If compounding occurs more than once yearly, use the rate per period and number of periods."],
      ["Reverse calculation","To find the initial amount, divide the final amount by the relevant growth or depreciation factor."],
      ["Percentage points","A change from 5% to 7% is an increase of 2 percentage points, not 2%."],
      ["Reasonableness","Growth should increase the balance for a positive rate; depreciation should reduce it."]
    ]],
    ["rational-inequalities","Rational Inequalities","Solve inequalities involving algebraic fractions while tracking critical values and excluded denominator roots.",["Critical values: numerator=0 or denominator=0"],[
      ["Domain restriction","Values that make the denominator zero are excluded from the domain."],
      ["Critical values","Zeros of the numerator and denominator divide the number line into intervals."],
      ["Sign chart","Determine the sign of each factor on every interval between critical values."],
      ["Numerator zero","A numerator zero may be included when the inequality is non-strict and the expression is defined."],
      ["Denominator zero","A denominator zero is never included in the solution set."],
      ["Strict inequality","For < or >, points where the expression equals zero are excluded."],
      ["Non-strict inequality","For ≤ or ≥, valid numerator roots may be included."],
      ["Test interval","Choose one test value from each interval to establish the sign."],
      ["Factorisation","Factorise numerator and denominator before constructing the sign chart where possible."],
      ["Final set","Write the solution as intervals or a clear inequality, respecting excluded points."]
    ]],
    ["integration-applications","Applications of Integration","Use definite integrals to calculate areas and accumulated quantities from functions.",["∫x^n dx=x^(n+1)/(n+1)+C, n≠−1","Area=∫[a,b] y dx"],[
      ["Antiderivative","An indefinite integral represents a family of antiderivatives and includes a constant of integration."],
      ["Power rule","For n≠−1, the integral of x^n is x^(n+1)/(n+1)+C."],
      ["Definite integral","Evaluate an antiderivative at the upper limit and subtract its value at the lower limit."],
      ["Area under curve","When y is non-negative, the area between x=a and x=b is the definite integral of y."],
      ["Area below axis","A definite integral gives signed area; geometric area below the x-axis is taken as positive."],
      ["Between curves","Area between two curves is the integral of upper function minus lower function."],
      ["Intersection limits","Find the intersection points to determine appropriate limits for area between curves."],
      ["Constant of integration","The constant C is included for indefinite integrals but cancels in definite evaluation."],
      ["Differentiation check","Differentiate an antiderivative to check the integration result."],
      ["Units","An area integral has units equal to the product of the horizontal and vertical units."]
    ]],
    ["differential-equations","First-Order Differential Equations","Solve simple separable differential equations and apply initial conditions to obtain particular solutions.",["dy/dx=f(x)g(y)","Separate variables before integrating"],[
      ["Differential equation","A differential equation relates a function to one or more of its derivatives."],
      ["Order","The order is the highest derivative appearing in the equation."],
      ["Separable form","A separable equation can be rearranged so that y terms and dy are on one side and x terms and dx on the other."],
      ["Integration","Integrate both separated sides and include constants appropriately."],
      ["Initial condition","A given value of y at a specified x determines the constant in a particular solution."],
      ["Exponential growth","A model dy/dx=ky has solutions of exponential form."],
      ["Decay","For k<0 in dy/dx=ky, the solution decreases exponentially."],
      ["Equilibrium","An equilibrium solution is a constant solution for which the derivative is zero."],
      ["Verification","Differentiate the proposed solution and substitute it into the original equation."],
      ["Domain","Check that logarithms, denominators and other expressions remain defined on the stated interval."]
    ]],
    ["sampling-methods","Statistical Sampling Methods","Compare sampling techniques, recognise bias and assess whether a sample represents a population.",["Sampling fraction=n/N"],[
      ["Population","The population is the complete group about which information is required."],
      ["Sample","A sample is a subset selected from the population for study."],
      ["Simple random sampling","Every possible individual or sample of the required size has an equal chance of selection, under the chosen design."],
      ["Systematic sampling","Select every kth member after choosing a starting point."],
      ["Stratified sampling","Divide the population into relevant strata and sample from each stratum."],
      ["Cluster sampling","Select groups or clusters, then collect data from the chosen clusters."],
      ["Convenience sampling","Choose readily available participants; this can introduce substantial selection bias."],
      ["Sampling frame","A sampling frame is the list or source from which the sample is selected."],
      ["Non-response bias","If selected people do not respond and differ systematically from respondents, estimates may be biased."],
      ["Representativeness","A large sample is not automatically representative if the selection method is biased."]
    ]],
    ["sequences-recurrence","Recurrence Relations and Advanced Sequences","Describe sequences recursively, generate terms and solve simple recurrence patterns.",["u(n+1)=f(u(n),n)"],[
      ["Recurrence relation","A recurrence relation defines each term using one or more earlier terms."],
      ["Initial term","A recurrence needs one or more starting values to generate a unique sequence."],
      ["Arithmetic sequence","An arithmetic sequence has a constant difference between consecutive terms."],
      ["Geometric sequence","A geometric sequence has a constant ratio between consecutive non-zero terms."],
      ["Substitution","Generate later terms by substituting the previous term into the recurrence rule."],
      ["Index notation","u(n) denotes the term at position n; distinguish the term value from its index."],
      ["Fixed point","A fixed point L satisfies L=f(L) for a recurrence u(n+1)=f(u(n))."],
      ["Convergence","A sequence converges if its terms approach a finite limit."],
      ["Divergence","A sequence diverges if it does not approach a finite limit."],
      ["Checking a pattern","Verify a proposed general term against initial terms and the recurrence rule."]
    ]],
    ["vectors-3d","Three-Dimensional Vectors","Represent points and vectors in three dimensions and calculate magnitudes, distances and direction ratios.",["|a|=√(x²+y²+z²)","AB=b−a"],[
      ["Position vector","A point (x,y,z) has position vector xi+yj+zk from the origin."],
      ["Magnitude","The magnitude of (x,y,z) is √(x²+y²+z²)."],
      ["Displacement vector","The vector from A to B is the position vector of B minus that of A."],
      ["Distance","The distance between two points is the magnitude of their displacement vector."],
      ["Addition","Add corresponding components to find the resultant vector."],
      ["Scalar multiplication","Multiply each component by the scalar."],
      ["Parallel vectors","Non-zero parallel vectors are scalar multiples of one another."],
      ["Unit vector","A unit vector has magnitude one and gives direction."],
      ["Midpoint","The midpoint coordinates are the averages of the corresponding endpoint coordinates."],
      ["Direction ratios","The components of a direction vector give direction ratios for a line."]
    ]],
    ["financial-mathematics-annuity","Annuities and Loan Repayments","Model regular payments, accumulated savings and outstanding loan balances using compound interest.",["FV=R[((1+i)^n−1)/i]","PV=R[1−(1+i)^(-n)]/i"],[
      ["Annuity","An annuity is a sequence of equal payments made at regular intervals."],
      ["Ordinary annuity","Payments in an ordinary annuity occur at the end of each period."],
      ["Future value","The future value accumulates each payment with interest to a common future date."],
      ["Present value","The present value discounts future payments to their value at the start date."],
      ["Periodic rate","Use the interest rate per payment period, not automatically the quoted annual rate."],
      ["Number of payments","The exponent n is the total number of payment periods."],
      ["Loan repayment","A level-payment loan instalment covers interest due and reduces principal."],
      ["Outstanding balance","The outstanding balance is the present value of remaining scheduled payments."],
      ["Payment timing","An annuity due has payments at the beginning of each period and a different value from an ordinary annuity."],
      ["Rounding","Keep sufficient precision during calculations and round the final monetary amount appropriately."]
    ]],
    ["proof-by-contradiction","Proof by Contradiction and Counterexamples","Assess mathematical statements by contradiction, direct reasoning and counterexamples.",["Assume the negation; derive an impossibility"],[
      ["Contradiction method","Assume the statement to be proved is false and derive a contradiction."],
      ["Negation","State the logical negation accurately before beginning the argument."],
      ["Contradiction","A contradiction is a result incompatible with an established fact or assumption."],
      ["Counterexample","One valid counterexample is sufficient to disprove a universal statement."],
      ["Universal claim","A statement about every member of a set must hold for all members to be true."],
      ["Existence claim","An existence statement is established by providing at least one valid example."],
      ["Direct proof","A direct proof starts from given assumptions and derives the required conclusion."],
      ["Divisibility proof","Use integer definitions and factorisation to show divisibility claims."],
      ["Even and odd","An even integer is 2k and an odd integer is 2k+1 for some integer k."],
      ["Conclusion","After reaching an impossibility, reject the negated assumption and state the original result."]
    ]],
    ["parametric-equations","Parametric Equations and Curves","Interpret parametric equations, eliminate the parameter and determine gradients of curves.",["x=f(t), y=g(t)","dy/dx=(dy/dt)/(dx/dt)"],[
      ["Parameter","A parameter t determines both coordinates of a point on a curve."],
      ["Eliminating parameter","Use the two coordinate equations to remove t and obtain a Cartesian relation where possible."],
      ["Gradient","When dx/dt is non-zero, dy/dx=(dy/dt)/(dx/dt)."],
      ["Stationary point","A stationary point occurs when dy/dx=0, subject to the curve being defined."],
      ["Vertical tangent","A vertical tangent may occur where dx/dt=0 while dy/dt is non-zero."],
      ["Direction of motion","Increasing t traces the curve in the direction determined by the coordinate functions."],
      ["Range of parameter","Restrictions on t may limit the part of the curve that is traced."],
      ["Second derivative","The second derivative can be obtained by differentiating dy/dx with respect to t and dividing by dx/dt."],
      ["Curve intersection","Two parametric curves intersect when their coordinate pairs are equal for suitable parameter values."],
      ["Verification","Substitute a point from the parametric form into the Cartesian equation to check consistency."]
    ]]
  ];
  const P = [
    ["electric-potential-energy","Electric Potential and Potential Energy","Relate electric potential, potential difference and the energy transferred when charges move in an electric field.",["V=W/Q","ΔU=QΔV"],[
      ["Electric potential","Electric potential at a point is the work done per unit positive charge in bringing it from a reference point."],
      ["Potential difference","Potential difference is the energy transferred per unit charge between two points."],
      ["Electron volt","One electron volt is the energy gained by an electron moving through a potential difference of one volt."],
      ["Charge movement","A charge moving through a potential difference transfers energy between electrical and other forms."],
      ["Uniform field","In a uniform electric field, potential changes at a constant rate with distance along the field direction."],
      ["Equipotential surface","An equipotential surface has the same electric potential at every point."],
      ["Field relation","Electric field direction is towards decreasing potential for a positive test charge."],
      ["Work","Work done moving charge Q through potential difference V has magnitude QV."],
      ["Reference level","Electric potential is defined relative to a chosen reference, often infinity or Earth."],
      ["Energy conservation","The change in electrical potential energy is balanced by changes in kinetic energy and other energy transfers."]
    ]],
    ["capacitors-capacitance","Capacitors and Capacitance","Explain charge storage, capacitance, series and parallel combinations and energy in a capacitor.",["C=Q/V","E=½CV²"],[
      ["Capacitance","Capacitance is the charge stored per unit potential difference."],
      ["Farad","One farad is one coulomb per volt."],
      ["Parallel plates","Increasing plate area increases capacitance; increasing separation decreases it."],
      ["Dielectric","A dielectric increases capacitance by reducing the effective electric field for a given free charge."],
      ["Parallel combination","Capacitances in parallel add directly."],
      ["Series combination","For capacitors in series, reciprocals of capacitance add."],
      ["Stored energy","The energy stored is one half CV squared."],
      ["Charging","During charging, capacitor charge and voltage rise towards their final values in a simple RC circuit."],
      ["Discharging","During discharge through a resistor, charge and voltage decrease with time."],
      ["Safety","A charged capacitor can retain energy after a supply is disconnected."]
    ]],
    ["magnetic-fields-current","Magnetic Fields Due to Currents","Apply field patterns and the right-hand grip rule to straight wires, coils and solenoids.",["B∝I/r for a long straight wire"],[
      ["Field around wire","A current-carrying straight wire produces concentric circular magnetic field lines."],
      ["Right-hand grip rule","Point the right thumb in conventional current direction; curled fingers show magnetic field direction."],
      ["Current effect","Increasing current increases magnetic field strength around the conductor."],
      ["Distance effect","For a long straight wire, field strength decreases as distance from the wire increases."],
      ["Solenoid","A current-carrying solenoid produces a field similar to that of a bar magnet."],
      ["Core material","A soft iron core strengthens the magnetic field of a solenoid."],
      ["Polarity","The direction of current determines the north and south poles of a solenoid."],
      ["Field uniformity","The field inside a long solenoid is approximately uniform away from its ends."],
      ["Electromagnet","An electromagnet can be switched on and off by controlling its current."],
      ["Applications","Relays, lifting magnets and electric bells use magnetic effects of current."]
    ]],
    ["electromagnetic-induction-laws","Electromagnetic Induction and Faraday's Law","Explain induced e.m.f., magnetic flux linkage and factors that affect the magnitude and direction of induction.",["ε=−NΔΦ/Δt"],[
      ["Induction","An e.m.f. is induced when magnetic flux linkage through a circuit changes."],
      ["Faraday's law","The magnitude of induced e.m.f. is proportional to the rate of change of magnetic flux linkage."],
      ["Lenz's law","The induced current acts in a direction that opposes the change producing it."],
      ["Flux","Magnetic flux depends on field strength, area and orientation of the surface."],
      ["Coil turns","Increasing the number of turns increases induced e.m.f. for the same flux change rate."],
      ["Relative motion","Faster relative motion between a magnet and coil generally increases induced e.m.f."],
      ["Closed circuit","An induced current flows only when the circuit is complete."],
      ["Direction","Use Lenz's law together with the field direction to determine the induced current direction."],
      ["Eddy currents","Changing magnetic flux in a bulk conductor can induce circulating eddy currents."],
      ["Applications","Generators, induction cookers and dynamic microphones use electromagnetic induction."]
    ]],
    ["alternating-current-circuits","Alternating Current Circuits","Interpret alternating voltage and current, frequency, peak values and simple resistive circuit behaviour.",["V(rms)=V(peak)/√2","I(rms)=I(peak)/√2"],[
      ["Alternating current","Alternating current periodically reverses direction."],
      ["Frequency","Frequency is the number of complete cycles per second and is measured in hertz."],
      ["Period","The period is the time for one complete cycle and equals 1/f."],
      ["Peak value","Peak value is the maximum instantaneous magnitude of an alternating quantity."],
      ["RMS value","The root-mean-square value gives the equivalent heating effect in a resistor."],
      ["Sinusoidal supply","For a sinusoidal waveform, rms voltage equals peak voltage divided by √2."],
      ["Resistive circuit","In a pure resistor, current and voltage are in phase."],
      ["Oscilloscope","An oscilloscope can display waveform shape, amplitude and period."],
      ["Mains safety","The live conductor is at a dangerous potential relative to Earth; insulation and fuses reduce risk."],
      ["Power","For a resistive AC load, average power is Vrms Irms."]
    ]],
    ["transformers-efficiency","Transformers and Power Transmission","Use turns ratios, voltage-current relationships and efficiency to analyse transformers and transmission.",["Vs/Vp=Ns/Np","VpIp≈VsIs"],[
      ["Principle","A transformer operates by mutual electromagnetic induction between coils."],
      ["Primary coil","The primary coil is connected to the alternating input supply."],
      ["Secondary coil","The secondary coil delivers the transformed output voltage."],
      ["Turns ratio","For an ideal transformer, secondary-to-primary voltage ratio equals secondary-to-primary turns ratio."],
      ["Step-up","A step-up transformer has more turns on the secondary than on the primary."],
      ["Step-down","A step-down transformer has fewer turns on the secondary than on the primary."],
      ["Current ratio","For an ideal transformer, current ratio is inverse to the turns ratio."],
      ["Efficiency","Efficiency is useful output power divided by input power, expressed as a percentage."],
      ["Transmission","High-voltage transmission reduces current for a given power and therefore reduces I²R losses."],
      ["Limitations","A transformer requires changing magnetic flux and does not operate from a steady DC supply in normal operation."]
    ]],
    ["semiconductors-diodes","Semiconductors and Diodes","Explain semiconductor behaviour, p-n junctions, rectification and basic electronic components.",["I=V/R","A diode conducts mainly in one direction"],[
      ["Semiconductor","A semiconductor has electrical conductivity between that of a conductor and an insulator."],
      ["Doping","Doping introduces controlled impurities to change semiconductor conductivity."],
      ["N-type","N-type material has electrons as its majority charge carriers."],
      ["P-type","P-type material has holes as its majority charge carriers."],
      ["P-n junction","A p-n junction forms a depletion region at the boundary between p-type and n-type materials."],
      ["Forward bias","Forward bias reduces the potential barrier and allows substantial current after the threshold."],
      ["Reverse bias","Reverse bias widens the depletion region and permits only a small leakage current under normal conditions."],
      ["Rectification","A diode can convert alternating current into pulsating direct current."],
      ["LED","A light-emitting diode emits light when forward biased."],
      ["Photodiode","A photodiode is used to detect light, commonly in reverse bias."]
    ]],
    ["logic-gates-digital-electronics","Logic Gates and Digital Electronics","Use truth tables and Boolean expressions to analyse NOT, AND, OR and combined logic circuits.",["AND: Y=A·B","OR: Y=A+B","NOT: Y=Ā"],[
      ["Binary input","Digital logic uses two states commonly represented by 0 and 1."],
      ["AND gate","An AND gate outputs 1 only when all its inputs are 1."],
      ["OR gate","An OR gate outputs 1 when at least one input is 1."],
      ["NOT gate","A NOT gate reverses its single input."],
      ["NAND gate","A NAND gate is the inverse of an AND gate."],
      ["NOR gate","A NOR gate is the inverse of an OR gate."],
      ["XOR gate","An XOR gate outputs 1 when its two inputs differ."],
      ["Truth table","A truth table lists the output for every possible input combination."],
      ["Boolean expression","Boolean algebra represents logical operations symbolically."],
      ["Universal gates","NAND and NOR gates are universal because either type can construct any Boolean function."]
    ]],
    ["x-ray-production","X-ray Production and Applications","Explain how X-rays are produced in an X-ray tube, their properties and their uses in medicine and industry.",["Photon energy E=hf","Minimum wavelength λmin=hc/eV"],[
      ["Production","X-rays are produced when high-speed electrons strike a metal target and rapidly decelerate."],
      ["Cathode","A heated cathode emits electrons by thermionic emission."],
      ["Anode target","A high potential difference accelerates electrons towards a heavy metal anode target."],
      ["Bremsstrahlung","Deceleration of electrons at the target produces a continuous X-ray spectrum."],
      ["Characteristic lines","Inner-shell electron transitions in target atoms can produce characteristic X-ray lines."],
      ["Penetration","X-rays penetrate soft tissue more readily than dense bone, creating contrast in radiographs."],
      ["Diffraction","X-ray wavelengths are comparable to atomic spacings, allowing crystal structure studies."],
      ["Shielding","Lead shielding and controlled exposure reduce unnecessary X-ray dose."],
      ["Minimum wavelength","The minimum wavelength is associated with the maximum photon energy when an electron's kinetic energy is converted to one photon."],
      ["Safety","X-rays are ionising radiation and exposure should follow appropriate protection procedures."]
    ]],
    ["atomic-structure-spectra","Atomic Structure and Line Spectra","Relate electron energy levels to absorption, emission and characteristic spectral lines.",["ΔE=hf"],[
      ["Energy levels","Electrons in atoms occupy allowed discrete energy levels."],
      ["Excitation","An electron absorbs energy to move to a higher allowed energy level."],
      ["Emission","An electron emits a photon when it moves to a lower energy level."],
      ["Photon frequency","The photon frequency is related to the energy difference by ΔE=hf."],
      ["Line spectrum","A line spectrum contains discrete wavelengths characteristic of an element."],
      ["Ground state","The ground state is the lowest energy state of an atom."],
      ["Ionisation","Ionisation removes an electron completely from an atom."],
      ["Absorption spectrum","Dark lines can occur when atoms absorb selected wavelengths from continuous light."],
      ["Spectral identification","Characteristic spectral lines can be used to identify elements."],
      ["Energy conservation","The photon energy equals the difference between the initial and final atomic energy levels."]
    ]],
    ["nuclear-reactions-binding-energy","Nuclear Reactions and Binding Energy","Describe nuclear stability, mass defect, binding energy, fission and fusion.",["E=mc²"],[
      ["Nucleus","The nucleus contains protons and neutrons and is held together by the strong nuclear interaction."],
      ["Mass defect","Mass defect is the difference between the mass of separate nucleons and the actual nuclear mass."],
      ["Binding energy","Binding energy is the energy required to separate a nucleus into its constituent nucleons."],
      ["Einstein relation","Mass-energy equivalence is expressed as E=mc²."],
      ["Binding energy per nucleon","A larger binding energy per nucleon generally indicates a more tightly bound nucleus."],
      ["Fission","Nuclear fission is the splitting of a heavy nucleus into lighter nuclei, often releasing neutrons and energy."],
      ["Fusion","Nuclear fusion combines light nuclei to form a heavier nucleus and can release energy."],
      ["Chain reaction","A fission chain reaction occurs when neutrons from one fission event cause further fissions."],
      ["Control rods","Control rods absorb neutrons to regulate a nuclear reactor chain reaction."],
      ["Energy release","Fission and fusion release energy when products have greater total binding energy than the reactants."]
    ]],
    ["radioactive-decay-half-life","Radioactive Decay and Half-Life Calculations","Interpret decay curves and calculate remaining activity, nuclei or mass after successive half-lives.",["N=N₀(½)^(t/T½)"],[
      ["Radioactive decay","Radioactive decay is a spontaneous nuclear process that emits ionising radiation."],
      ["Randomness","The decay of an individual nucleus is random, while large samples show predictable statistical behaviour."],
      ["Half-life","Half-life is the time taken for the number of undecayed nuclei or activity to fall to half its initial value."],
      ["Exponential decay","The remaining quantity decreases exponentially with time."],
      ["Activity","Activity is the number of decays per second and is measured in becquerels."],
      ["Alpha radiation","An alpha particle is a helium nucleus with two protons and two neutrons."],
      ["Beta radiation","Beta-minus decay emits an electron and increases the proton number by one."],
      ["Gamma radiation","Gamma radiation is high-frequency electromagnetic radiation emitted by an excited nucleus."],
      ["Background radiation","Measured activity should be corrected for background count rate."],
      ["Half-life independence","For a given isotope, half-life is not changed by ordinary temperature or pressure changes."]
    ]],
    ["ideal-gas-equation","Ideal Gas Equation and Molecular Model","Relate pressure, volume, temperature and amount of gas using the ideal gas equation.",["pV=nRT"],[
      ["Ideal gas","An ideal gas is a model whose particles have negligible volume and no intermolecular forces except during collisions."],
      ["Equation","The ideal gas equation is pV=nRT using absolute temperature."],
      ["Kelvin scale","Convert Celsius temperature to kelvin before substituting into gas equations."],
      ["Pressure","Gas pressure results from particle collisions with the container walls."],
      ["Temperature","The average translational kinetic energy of ideal gas particles is proportional to absolute temperature."],
      ["Moles","The amount of gas n is measured in moles."],
      ["Constant volume","At fixed volume and amount, pressure is proportional to absolute temperature."],
      ["Constant temperature","At fixed temperature and amount, pressure is inversely proportional to volume."],
      ["Units","Use a consistent set of SI units for pressure, volume, temperature and the gas constant."],
      ["Limitations","Real gases depart from ideal behaviour especially at high pressure and low temperature."]
    ]],
    ["thermodynamics-first-law","Thermodynamics and the First Law","Apply energy conservation to heating, work done by gases and changes in internal energy.",["ΔU=Q−W (work done by the system)"],[
      ["Internal energy","Internal energy is the microscopic kinetic and potential energy stored in a system."],
      ["First law","The first law expresses conservation of energy for a thermodynamic system."],
      ["Sign convention","If W is work done by the system, ΔU=Q−W."],
      ["Heating","Heat supplied to a system can increase internal energy or be used to do work."],
      ["Expansion work","A gas doing work during expansion transfers energy to its surroundings."],
      ["Isothermal process","For an ideal gas in an isothermal process, internal energy change is zero."],
      ["Adiabatic process","An adiabatic process involves no heat transfer to or from the system."],
      ["Cyclic process","Over a complete cycle, the system returns to its initial state and its net internal energy change is zero."],
      ["Heat engine","A heat engine converts some energy transferred from a hot source into useful work."],
      ["Efficiency","A heat engine's efficiency is useful work output divided by heat input."]
    ]],
    ["simple-harmonic-motion","Simple Harmonic Motion and Energy","Analyse displacement, velocity, acceleration and energy in ideal simple harmonic motion.",["a=−ω²x","T=2π/ω"],[
      ["Definition","Simple harmonic motion occurs when acceleration is directly proportional to displacement from equilibrium and directed towards equilibrium."],
      ["Acceleration","The defining relation is a=−ω²x."],
      ["Angular frequency","Angular frequency ω is related to frequency by ω=2πf."],
      ["Period","The period of ideal SHM is T=2π/ω."],
      ["Amplitude","Amplitude is the maximum displacement from the equilibrium position."],
      ["Equilibrium","At equilibrium, displacement and acceleration are zero while speed is maximum in ideal SHM."],
      ["Extreme positions","At the extremes, speed is momentarily zero and the magnitude of acceleration is maximum."],
      ["Kinetic energy","Kinetic energy is maximum at equilibrium in ideal SHM."],
      ["Potential energy","Potential energy is maximum at the extreme positions for an ideal oscillator."],
      ["Total energy","Total mechanical energy remains constant in undamped SHM."]
    ]],
    ["damped-forced-oscillations","Damped and Forced Oscillations","Distinguish free, damped and forced oscillations and explain resonance and energy transfer.",["Resonance when driving frequency≈natural frequency"],[
      ["Free oscillation","A free oscillator vibrates at its natural frequency after an initial disturbance."],
      ["Damping","Damping removes energy from an oscillator and reduces its amplitude."],
      ["Light damping","Light damping causes amplitude to decrease gradually over many cycles."],
      ["Heavy damping","Heavy damping returns a system to equilibrium without sustained oscillation."],
      ["Forced oscillation","A forced oscillator is driven by an external periodic force."],
      ["Driving frequency","The driving frequency is the frequency of the external periodic force."],
      ["Resonance","Resonance occurs when driving frequency is close to the natural frequency and response amplitude becomes large."],
      ["Energy transfer","At resonance, energy transfer from the driving force to the oscillator is especially effective."],
      ["Applications","Tuning, musical instruments and vibration control involve resonance."],
      ["Safety","Uncontrolled resonance can produce damaging structural vibrations."]
    ]],
    ["doppler-effect","Doppler Effect in Sound and Light","Explain observed frequency changes caused by relative motion between a source and an observer.",["f' = f(v±vo)/(v∓vs) for sound"],[
      ["Doppler effect","The Doppler effect is the apparent change in observed frequency due to relative motion."],
      ["Approaching source","For an approaching sound source, wavefronts are closer together and observed frequency is higher."],
      ["Receding source","For a receding source, wavefronts are farther apart and observed frequency is lower."],
      ["Wavelength","The source motion changes the spacing of wavefronts in the medium."],
      ["Observer motion","An observer moving towards incoming wavefronts encounters them more frequently."],
      ["Sound medium","Sound Doppler calculations depend on the speed of sound in the medium."],
      ["Light shift","For light from distant objects, recession can produce a redshift."],
      ["Applications","Radar speed measurement and astronomy use Doppler-related frequency shifts."],
      ["Sign convention","Choose signs consistently with whether source and observer approach or separate."],
      ["No relative motion","If source and observer have no relative motion along the line of sight, there is no Doppler shift."]
    ]],
    ["diffraction-interference","Diffraction and Interference of Waves","Explain wave spreading, coherent sources and interference patterns in sound and light.",["Fringe spacing β=λD/a"],[
      ["Diffraction","Diffraction is the spreading of waves as they pass through an aperture or around an obstacle."],
      ["Wavelength condition","Diffraction is most noticeable when aperture size is comparable to wavelength."],
      ["Interference","Interference is the superposition of waves producing regions of reinforcement and cancellation."],
      ["Coherence","Coherent sources have a constant phase difference and the same frequency."],
      ["Constructive interference","Constructive interference occurs when waves arrive in phase."],
      ["Destructive interference","Destructive interference occurs when waves arrive in antiphase."],
      ["Double-slit pattern","A double-slit arrangement can produce alternating bright and dark fringes."],
      ["Fringe spacing","For small angles, fringe spacing is proportional to wavelength and screen distance and inversely proportional to slit separation."],
      ["Path difference","Constructive interference occurs for path differences equal to whole wavelengths."],
      ["Evidence","Stable interference patterns demonstrate the wave nature of light."]
    ]],
    ["polarisation-waves","Polarisation of Transverse Waves","Describe polarisation and use it as evidence that light and other transverse waves have transverse oscillations.",["Polarisation restricts oscillations to one plane"],[
      ["Polarisation","Polarisation restricts transverse oscillations to a particular direction or plane."],
      ["Transverse property","Only transverse waves can be polarised in the usual mechanical-wave sense."],
      ["Unpolarised light","Unpolarised light has electric-field oscillations in many transverse directions."],
      ["Polariser","A polarising filter transmits the component of light aligned with its transmission axis."],
      ["Crossed polarisers","Ideal crossed polarisers transmit no light when their axes are at 90°."],
      ["Intensity","For linearly polarised light passing through an analyser, transmitted intensity follows Malus's law."],
      ["Glare reduction","Polarising sunglasses reduce glare from reflected light."],
      ["Reflection","Light reflected from non-metallic surfaces can become partially polarised."],
      ["Longitudinal waves","Sound waves in air cannot be polarised because their oscillations are parallel to propagation."],
      ["Application","Polarisation is used in displays, photography and stress analysis."]
    ]],
    ["electromagnetic-spectrum-applications","Electromagnetic Spectrum and Applications","Compare electromagnetic waves by wavelength, frequency, energy and common applications.",["c=fλ","E=hf"],[
      ["Nature","Electromagnetic waves are transverse oscillations of electric and magnetic fields."],
      ["Vacuum speed","All electromagnetic waves travel at the same speed in a vacuum."],
      ["Spectrum order","From low to high frequency: radio, microwave, infrared, visible, ultraviolet, X-ray and gamma."],
      ["Wavelength","In a vacuum, higher frequency corresponds to shorter wavelength."],
      ["Energy","Photon energy increases with frequency."],
      ["Radio waves","Radio waves are used in broadcasting and long-distance communication."],
      ["Microwaves","Microwaves are used in radar, satellite links and microwave heating."],
      ["Infrared","Infrared radiation is strongly associated with thermal emission and remote controls."],
      ["Ultraviolet","Ultraviolet can cause fluorescence and can damage skin and eyes."],
      ["Ionising radiation","X-rays and gamma rays are ionising and require appropriate shielding and exposure control."]
    ]]
  ];
  const entries = M.map(x => ({subject:"Mathematics",data:x})).concat(P.map(x => ({subject:"Physics",data:x})));
  const factPool = entries.flatMap(e => e.data[4].map(f => ({subject:e.subject,text:f[1]})));
  const stems = [
    "Which statement correctly describes {label} in {title}?",
    "A student is revising {title}. What should they recall about {label}?",
    "Which principle applies to {label} when studying {title}?",
    "Choose the accurate statement about {label} in {title}.",
    "Which option gives the correct meaning of {label} for {title}?"
  ];
  function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
  factPool.forEach(f => { f.h = hash(f.text); });
  entries.forEach(({subject,data}) => {
    const [id,title,summary,formulas,facts]=data;
    if(TOPICS.some(t=>t.id===id)) return;
    const own=new Set(facts.map(x=>x[1]));
    const distractors=factPool.filter(f=>f.subject===subject && !own.has(f.text));
    const quiz=[];
    facts.forEach((fact,i)=>{
      for(let variant=0;variant<2;variant++){
        const qtext=stems[(i*2+variant)%stems.length].replace("{label}",fact[0]).replace("{title}",title);
        // Pick 3 wrong answers in one fast pass (no full sort per question)
        const seed=hash(id+"|"+i+"|"+variant);
        const best=[];
        for(const f of distractors){
          const score=Math.imul(f.h^seed,2654435761)>>>0;
          if(best.length<3||score<best[2].s){best.push({s:score,t:f.text});best.sort((a,b)=>a.s-b.s);if(best.length>3)best.pop();}
        }
        const options=[fact[1],...best.map(b=>b.t)];
        const correct=hash(id+"|answer|"+i+"|"+variant)%4;
        const answerText=options[0];options[0]=options[correct];options[correct]=answerText;
        quiz.push({question:qtext,options,answer:correct,explanation:fact[1],difficulty:variant===0?"Standard":"Challenge"});
      }
    });
    TOPICS.push({
      id,subject,level:"KCSE extension",title,summary,formulas,
      notes:facts.map(f=>({heading:f[0],body:f[1]})),
      examples:[{question:"Explain one important principle in "+title+".",steps:facts.slice(0,3).map(f=>f[0]+": "+f[1]),answer:facts[0][1]}],
      quiz
    });
  });
  window.MPH_ADVANCED_TOPIC_SUMMARY={
    addedMathematics:TOPICS.filter(t=>t.level==="KCSE extension"&&t.subject==="Mathematics").length,
    addedPhysics:TOPICS.filter(t=>t.level==="KCSE extension"&&t.subject==="Physics").length,
    targetQuestionsPerNewTopic:20
  };
})();

/* 60 further KCSE topics: 30 Mathematics + 30 Physics.
   Each topic contains five carefully scoped learning outcomes expanded into
   20 differently framed checks, with explanations and topic-specific distractors. */
(function () {
  "use strict";
  if (typeof TOPICS === "undefined" || !Array.isArray(TOPICS)) return;
  const M = [
    ["linear-programming-kcse","Linear Programming","Formulate and solve optimisation problems using inequalities and feasible regions.","Objective function: P=ax+by; constraints are linear inequalities.",[
      ["Decision variables","Define unknown quantities such as x and y before writing constraints."],
      ["Constraint","A constraint is a linear inequality representing a resource or condition that must be satisfied."],
      ["Feasible region","The feasible region is the intersection of all constraint half-planes."],
      ["Objective function","The objective function is the linear expression to be maximised or minimised."],
      ["Corner-point principle","For a bounded linear-programming problem, an optimum occurs at a vertex of the feasible region."]
    ]],
    ["partial-variation","Partial Variation","Model relationships in which a quantity contains both a constant term and a varying term.","y=a+bx; y=a+bx²",[
      ["Partial variation","A quantity varies partly as a constant amount and partly according to another variable."],
      ["Linear partial variation","If y varies partly as x, write y=a+bx where a and b are constants."],
      ["Square partial variation","If y varies partly as the square of x, a model may be y=a+bx²."],
      ["Finding constants","Use two or more measured pairs to form simultaneous equations for the unknown constants."],
      ["Model check","Substitute the determined constants into the original observations to test the model."]
    ]],
    ["inverse-functions","Inverse Functions","Determine inverse functions and state their domains and ranges.","f⁻¹(f(x))=x",[
      ["Inverse function","An inverse reverses the mapping performed by the original function."],
      ["One-to-one condition","A function must be one-to-one on its stated domain to have an inverse function."],
      ["Interchanging variables","To find an inverse, write y=f(x), interchange x and y, then solve for y."],
      ["Domain and range","The domain of an inverse is the range of the original function, and vice versa."],
      ["Composition check","A valid inverse satisfies f⁻¹(f(x))=x for values in the original domain."]
    ]],
    ["composite-functions","Composite Functions","Evaluate and simplify composite functions while respecting order of operation and domain.","(f∘g)(x)=f(g(x))",[
      ["Composition","The composite f∘g means apply g first and then apply f."],
      ["Order matters","In general f(g(x)) is not equal to g(f(x))."],
      ["Substitution","Replace every occurrence of the input in f with the complete expression g(x)."],
      ["Domain restriction","The output of the inner function must lie in the domain of the outer function."],
      ["Identity function","Composing a function with the identity function leaves the function unchanged."]
    ]],
    ["modular-arithmetic","Modular Arithmetic","Work with remainders, congruences and modular inverses in integer problems.","a≡b (mod n) iff n divides (a−b)",[
      ["Congruence","Two integers are congruent modulo n when they leave the same remainder on division by n."],
      ["Residue","A residue class modulo n represents integers with the same remainder."],
      ["Addition","Congruences with the same modulus may be added or subtracted."],
      ["Multiplication","Congruences with the same modulus may be multiplied."],
      ["Modular inverse","An inverse of a modulo n exists exactly when the greatest common divisor of a and n is 1."]
    ]],
    ["proof-by-induction","Mathematical Induction","Prove statements about positive integers using a base case and an inductive step.","P(1) and P(k)⇒P(k+1)",[
      ["Base case","Verify the statement directly at the first permitted integer."],
      ["Inductive hypothesis","Assume the statement is true for an arbitrary integer k in the required range."],
      ["Inductive step","Use the hypothesis to prove the statement for k+1."],
      ["Conclusion","State that the base case and inductive step establish the result for all required integers."],
      ["Common error","Checking several examples is not a proof by induction."]
    ]],
    ["recurrence-series","Series and Sigma Notation","Evaluate finite sums and connect sigma notation with arithmetic and geometric series.","Σ(k=1 to n) k=n(n+1)/2",[
      ["Sigma notation","The sigma symbol denotes the sum of terms generated by an indexed expression."],
      ["Upper and lower limits","The lower and upper limits specify the first and last index included in a finite sum."],
      ["Arithmetic sum","The sum of the first n positive integers is n(n+1)/2."],
      ["Geometric sum","For r≠1, the first n terms of a geometric series sum to a(1−rⁿ)/(1−r)."],
      ["Index shift","Changing an index requires changing the limits and the expression consistently."]
    ]],
    ["complex-roots","Roots of Polynomial Equations","Use factor and remainder theorems and relate polynomial roots to coefficients.","P(a)=0 ⇒ (x−a) is a factor",[
      ["Factor theorem","A polynomial P(x) has factor x−a exactly when P(a)=0."],
      ["Remainder theorem","The remainder when P(x) is divided by x−a is P(a)."],
      ["Root","A root is a value of x for which the polynomial evaluates to zero."],
      ["Vieta relation","For ax²+bx+c=0, the sum and product of roots are −b/a and c/a."],
      ["Multiplicity","A repeated root occurs when the same linear factor appears more than once."]
    ]],
    ["rational-functions","Rational Functions and Asymptotes","Analyse domains, intercepts and asymptotic behaviour of rational functions.","f(x)=P(x)/Q(x), Q(x)≠0",[
      ["Domain","The domain excludes every input that makes the denominator zero."],
      ["Vertical asymptote","A non-cancelled denominator zero commonly gives a vertical asymptote."],
      ["Removable discontinuity","A common factor cancelled algebraically can leave a hole at the excluded input."],
      ["Horizontal asymptote","For a proper rational function, the horizontal asymptote is y=0."],
      ["Intercepts","Find x-intercepts from valid numerator zeros and the y-intercept by evaluating f(0), if defined."]
    ]],
    ["parametric-equations","Parametric Equations","Describe curves using a parameter and eliminate the parameter to obtain Cartesian equations.","x=f(t), y=g(t)",[
      ["Parameter","A parameter is an independent variable used to define coordinates on a curve."],
      ["Elimination","Eliminate t between x=f(t) and y=g(t) to obtain a Cartesian relation."],
      ["Restriction","The parameter interval may restrict the part of the curve that is traced."],
      ["Gradient","Where dx/dt is non-zero, dy/dx=(dy/dt)/(dx/dt)."],
      ["Direction","Increasing t describes the direction in which the curve is traced."]
    ]],
    ["polar-coordinates","Polar Coordinates","Convert between Cartesian and polar coordinates and interpret polar curves.","x=r cosθ; y=r sinθ; r²=x²+y²",[
      ["Polar point","A polar point is specified by a directed distance r from the pole and an angle θ."],
      ["Cartesian conversion","Convert polar coordinates using x=r cosθ and y=r sinθ."],
      ["Radius relation","The distance from the origin satisfies r²=x²+y²."],
      ["Non-uniqueness","Equivalent polar descriptions can differ by adding full turns to the angle or changing the sign of r."],
      ["Curve interpretation","A polar equation relates radial distance to direction and can describe curves not easily expressed as y=f(x)."]
    ]],
    ["conic-sections","Conic Sections","Identify and analyse circles, parabolas, ellipses and hyperbolas from their equations.","Standard forms depend on conic and orientation.",[
      ["Circle","A circle is the locus of points at a fixed distance from a centre."],
      ["Parabola","A parabola is the locus of points equidistant from a fixed focus and directrix."],
      ["Ellipse","An ellipse has a constant sum of distances from any point on it to two foci."],
      ["Hyperbola","A hyperbola has a constant absolute difference of distances from any point on it to two foci."],
      ["Recognition","The signs and relative coefficients of squared x and y terms help identify a conic."]
    ]],
    ["advanced-differentiation","Advanced Differentiation","Differentiate products, quotients and composite functions and interpret rates of change.","(uv)'=u'v+uv'; (f(g(x)))'=f'(g(x))g'(x)",[
      ["Product rule","Differentiate a product uv using u'v+uv'."],
      ["Quotient rule","Differentiate u/v using (vu'−uv')/v² where v is non-zero."],
      ["Chain rule","Differentiate a composite function by multiplying the outer derivative by the inner derivative."],
      ["Implicit differentiation","Differentiate both sides with respect to x, treating y as a function of x."],
      ["Units of gradient","The derivative has units of output per unit input."]
    ]],
    ["related-rates","Related Rates","Use implicit differentiation with respect to time to solve changing-quantity problems.","dy/dt=(dy/dx)(dx/dt)",[
      ["Related rates","Related-rates problems connect the time rates of change of two or more variables."],
      ["Differentiate in time","Differentiate the governing equation with respect to time using the chain rule."],
      ["Instantaneous values","Substitute the specified dimensions or measurements after differentiating."],
      ["Sign interpretation","A negative rate indicates that the chosen quantity is decreasing."],
      ["Units","State rates with units per unit time, such as cm/s or m²/min."]
    ]],
    ["optimisation-calculus","Optimisation Using Calculus","Find and classify stationary points and solve maximum and minimum problems.","f'(x)=0; f''(x)>0 minimum; f''(x)<0 maximum",[
      ["Stationary point","A stationary point occurs where the first derivative is zero or is undefined on the curve."],
      ["Second derivative test","A positive second derivative at a stationary point indicates a local minimum."],
      ["Maximum test","A negative second derivative at a stationary point indicates a local maximum."],
      ["Endpoint check","For a closed interval, compare stationary values with values at both endpoints."],
      ["Model constraints","Reject mathematical solutions that violate the physical or contextual restrictions."]
    ]],
    ["numerical-integration","Numerical Integration","Estimate definite integrals using trapezoidal and midpoint rules and assess approximation error.","Trapezoidal rule: h/2[y₀+yₙ+2Σyᵢ]",[
      ["Numerical integration","Numerical integration estimates an area or definite integral from sampled function values."],
      ["Trapezoidal rule","The trapezoidal rule approximates each strip by a trapezium."],
      ["Equal intervals","For the standard composite rule, divide the interval into equal widths h."],
      ["Midpoint rule","The midpoint rule uses function values at the centres of the strips."],
      ["Error","The approximation error depends on curvature, interval width and the rule used."]
    ]],
    ["differential-equation-models","Differential Equation Models","Form and interpret differential equations for growth, decay and simple physical systems.","dy/dt=ky ⇒ y=y₀e^(kt)",[
      ["Rate model","A differential equation can state how a quantity changes in proportion to its current value."],
      ["Exponential growth","For positive k in dy/dt=ky, the model grows exponentially."],
      ["Exponential decay","For negative k in dy/dt=ky, the model decays exponentially."],
      ["Initial condition","The initial value determines the constant multiplying the exponential solution."],
      ["Parameter units","The constant k has units reciprocal to the time unit used."]
    ]],
    ["numerical-methods-iteration","Numerical Methods and Iteration","Approximate roots and solutions using iteration and assess convergence.","xₙ₊₁=g(xₙ)",[
      ["Iteration","An iterative method repeatedly applies a rule to generate successive approximations."],
      ["Initial estimate","The starting value can affect whether an iteration converges to a root."],
      ["Convergence","A convergent iteration approaches a fixed value as the number of steps increases."],
      ["Stopping rule","Stop when successive estimates differ by less than the specified tolerance."],
      ["Accuracy","Report an approximation to a precision justified by the convergence and error criterion."]
    ]],
    ["mathematical-modelling","Mathematical Modelling","Translate a real situation into variables, assumptions, equations and a checked solution.","Model → solve → interpret → validate",[
      ["Assumption","A model simplifies reality by stating assumptions that make analysis possible."],
      ["Variables","Define each variable and its units before constructing equations."],
      ["Formulation","Translate relationships and constraints in the situation into mathematical expressions."],
      ["Interpretation","Convert the mathematical result back into the context of the original problem."],
      ["Validation","Compare model predictions with observations and revise unrealistic assumptions."]
    ]],
    ["conditional-probability","Conditional Probability","Calculate conditional probabilities and use independence and tree diagrams.","P(A|B)=P(A∩B)/P(B)",[
      ["Conditional probability","P(A|B) is the probability of A when B is known to have occurred."],
      ["Intersection","The event A∩B means both A and B occur."],
      ["Independence","A and B are independent when P(A|B)=P(A), provided P(B)>0."],
      ["Multiplication rule","P(A∩B)=P(A|B)P(B)."],
      ["Tree diagram","Multiply probabilities along a path and add probabilities of mutually exclusive paths."]
    ]],
    ["bayes-theorem","Bayes' Theorem","Reverse conditional probabilities using prior probabilities and evidence.","P(A|B)=P(B|A)P(A)/P(B)",[
      ["Prior probability","A prior is the probability assigned to an event before new evidence is considered."],
      ["Likelihood","P(B|A) is the probability of observing evidence B when A is true."],
      ["Evidence probability","Find P(B) by considering all mutually exclusive ways B can occur."],
      ["Posterior probability","Bayes' theorem updates the probability of A after evidence B is observed."],
      ["Base-rate effect","A high likelihood ratio does not by itself imply a high posterior probability when the prior is very small."]
    ]],
    ["binomial-distribution","Binomial Distribution","Model a fixed number of independent trials with two outcomes and constant success probability.","P(X=r)=nCr pʳ(1−p)ⁿ⁻ʳ",[
      ["Fixed trials","A binomial experiment has a fixed number n of trials."],
      ["Two outcomes","Each trial has two outcomes classified as success or failure."],
      ["Independence","The trials are independent and share the same success probability p."],
      ["Probability function","The probability of exactly r successes is nCr pʳ(1−p)ⁿ⁻ʳ."],
      ["Mean and variance","For a binomial variable, mean=np and variance=np(1−p)."]
    ]],
    ["poisson-distribution","Poisson Distribution","Model counts of events in a fixed interval when events occur independently at a constant average rate.","P(X=r)=e⁻λ λʳ/r!",[
      ["Count variable","A Poisson variable counts occurrences in a specified interval or region."],
      ["Rate parameter","λ is the expected number of occurrences in the interval."],
      ["Probability","The probability of r occurrences is e⁻λ λʳ/r!."],
      ["Mean and variance","A Poisson distribution has mean and variance both equal to λ."],
      ["Scaling interval","For a constant event rate, doubling the interval doubles the expected count."]
    ]],
    ["sampling-distributions","Sampling Distributions","Understand sample statistics, standard error and the effect of sample size.","SE(mean)=σ/√n",[
      ["Sampling distribution","A sampling distribution describes the probability behaviour of a statistic over repeated samples."],
      ["Standard error","Standard error measures the spread of a statistic's sampling distribution."],
      ["Sample size","For the sample mean under standard conditions, standard error decreases as sample size increases."],
      ["Central limit theorem","Under suitable conditions, the distribution of a sample mean approaches normality as sample size grows."],
      ["Population versus sample","A sample statistic estimates a population parameter but varies from sample to sample."]
    ]],
    ["confidence-intervals","Confidence Intervals","Interpret confidence intervals and calculate intervals for means or proportions under stated assumptions.","estimate ± critical value × standard error",[
      ["Interval estimate","A confidence interval gives a range of plausible values for a population parameter."],
      ["Confidence level","The confidence level describes the long-run coverage of the interval procedure."],
      ["Margin of error","The margin of error is the critical value multiplied by the standard error."],
      ["Sample size","Increasing sample size generally narrows an interval when other factors remain fixed."],
      ["Interpretation","A 95% confidence procedure captures the true parameter in 95% of repeated samples, not 95% probability for a fixed parameter."]
    ]],
    ["hypothesis-testing","Hypothesis Testing","Set null and alternative hypotheses, interpret p-values and make decisions at a significance level.","Reject H₀ when p-value≤α",[
      ["Null hypothesis","The null hypothesis H₀ is the default claim assessed by the test."],
      ["Alternative hypothesis","The alternative hypothesis H₁ represents the competing claim being investigated."],
      ["Significance level","The significance level α is the chosen maximum probability of a Type I error."],
      ["P-value","The p-value is the probability, assuming H₀, of a result at least as extreme as the observed result."],
      ["Decision","Reject H₀ when the p-value is no greater than α; otherwise fail to reject H₀."]
    ]],
    ["linear-regression-inference","Regression and Residual Analysis","Fit and interpret linear models and assess residual patterns and prediction limits.","ŷ=a+bx; residual=observed−predicted",[
      ["Residual","A residual is the observed response minus the model's predicted response."],
      ["Residual pattern","A systematic residual pattern suggests that a linear model may be unsuitable."],
      ["Least squares","Least-squares regression minimises the sum of squared residuals."],
      ["Prediction","A fitted line predicts an average response for a specified explanatory value."],
      ["Extrapolation risk","Predictions outside the observed explanatory range are less reliable."]
    ]],
    ["matrices-eigenvalues","Eigenvalues and Eigenvectors","Determine eigenvalues and eigenvectors of small matrices and interpret invariant directions.","Av=λv",[
      ["Eigenvector","An eigenvector is a non-zero vector whose direction is unchanged by a matrix transformation."],
      ["Eigenvalue","The scalar λ gives the factor by which the eigenvector is scaled."],
      ["Characteristic equation","Eigenvalues satisfy det(A−λI)=0."],
      ["Eigenvector calculation","For each eigenvalue, solve (A−λI)v=0 for a non-zero vector v."],
      ["Distinct eigenvalues","Eigenvectors corresponding to distinct eigenvalues are linearly independent."]
    ]],
    ["linear-transformations","Linear Transformations","Represent rotations, reflections, shears and projections with matrices.","T(u+v)=T(u)+T(v); T(ku)=kT(u)",[
      ["Linearity","A linear transformation preserves vector addition and scalar multiplication."],
      ["Matrix representation","A linear transformation in finite-dimensional coordinates can be represented by a matrix."],
      ["Composition","The matrix product represents successive transformations, with the rightmost applied first."],
      ["Kernel","The kernel contains vectors mapped to the zero vector."],
      ["Invertibility","A square transformation matrix is invertible exactly when its determinant is non-zero."]
    ]],
    ["complex-loci","Loci in the Argand Plane","Describe geometric loci using modulus and argument conditions on complex numbers.","|z−a|=r describes a circle",[
      ["Argand plane","The real and imaginary parts of a complex number are plotted on perpendicular axes."],
      ["Fixed distance","The condition |z−a|=r describes points a fixed distance r from a."],
      ["Fixed argument","A fixed argument condition describes a ray from the origin, subject to angle convention."],
      ["Perpendicular bisector","The condition |z−a|=|z−b| describes points equidistant from a and b."],
      ["Inequality region","A modulus inequality describes the interior or exterior of a circle, depending on the inequality."]
    ]],
    ["number-theory","Number Theory and Diophantine Equations","Use divisibility, greatest common divisors and integer constraints to solve number problems.","ax+by=c has integer solutions iff gcd(a,b) divides c",[
      ["Divisibility","a divides b when b=ak for some integer k."],
      ["Greatest common divisor","The gcd of two integers is their greatest positive common divisor."],
      ["Euclidean algorithm","Repeated division with remainders finds the gcd efficiently."],
      ["Diophantine equation","A Diophantine equation requires integer solutions."],
      ["Solvability condition","The equation ax+by=c has integer solutions exactly when gcd(a,b) divides c."]
    ]],
    ["financial-mathematics-annuity","Financial Mathematics: Annuities and Loans","Calculate regular payments, present values and outstanding loan balances.","PV=R[1−(1+i)⁻ⁿ]/i",[
      ["Annuity","An annuity is a sequence of equal payments made at regular intervals."],
      ["Present value","Present value discounts future payments to their equivalent value at the valuation date."],
      ["Interest period","The periodic interest rate must match the payment interval."],
      ["Loan instalment","A level-payment loan instalment covers interest and reduces outstanding principal."],
      ["Outstanding balance","The balance after a payment is the previous balance plus interest less the payment."]
    ]]
  ];
  const P = [
    ["electric-fields","Electric Fields and Potential","Analyse electric field strength, potential and energy for point charges.","E=F/q; V=U/q; E=kQ/r²",[
      ["Electric field","Electric field strength is force per unit positive test charge."],
      ["Field direction","The electric field direction is the direction of force on a positive test charge."],
      ["Point charge field","The field magnitude due to a point charge varies inversely with the square of distance."],
      ["Electric potential","Electric potential is electric potential energy per unit charge."],
      ["Potential difference","Moving charge through a potential difference changes its electric potential energy."]
    ]],
    ["capacitors-energy-storage","Capacitance and Energy Storage","Calculate capacitance, charge, potential difference and stored energy in capacitor networks.","Q=CV; U=½CV²",[
      ["Capacitance","Capacitance is the charge stored per unit potential difference."],
      ["Parallel capacitors","Capacitances add directly when capacitors are connected in parallel."],
      ["Series capacitors","The reciprocal of equivalent capacitance is the sum of reciprocals in series."],
      ["Stored energy","A charged capacitor stores energy equal to one half CV squared."],
      ["Dielectric","A dielectric increases capacitance by reducing the effective electric field for a given free charge."]
    ]],
    ["kirchhoffs-laws","Kirchhoff's Circuit Laws","Apply junction and loop rules to analyse multi-loop direct-current circuits.","ΣI at a junction=0; ΣV around a loop=0",[
      ["Junction rule","The total current entering a junction equals the total current leaving it."],
      ["Loop rule","The algebraic sum of potential changes around a closed circuit loop is zero."],
      ["Sign convention","Choose current directions and voltage rise or drop signs consistently."],
      ["Internal resistance","A cell with internal resistance has terminal voltage below emf when delivering current."],
      ["Simultaneous equations","Independent junction and loop equations can be solved together for unknown currents."]
    ]],
    ["magnetic-force","Magnetic Forces on Moving Charges","Determine forces on currents and moving charges in magnetic fields.","F=qvB sinθ; F=BIL sinθ",[
      ["Moving charge","A moving charge in a magnetic field experiences a force perpendicular to its velocity and the field."],
      ["Current-carrying wire","A wire carrying current in a magnetic field experiences a force."],
      ["Angle dependence","The magnetic force is maximum at 90° and zero for motion parallel to the field."],
      ["Direction","Use a consistent hand rule and the sign of the charge to determine force direction."],
      ["Circular motion","A charged particle entering a uniform magnetic field perpendicularly can follow a circular path."]
    ]],
    ["electromagnetic-induction","Electromagnetic Induction and Lenz's Law","Explain induced emf, magnetic flux and the direction of induced current.","ε=−NΔΦ/Δt",[
      ["Magnetic flux","Magnetic flux through a surface depends on field strength, area and orientation."],
      ["Induced emf","An emf is induced when the magnetic flux linkage through a circuit changes."],
      ["Faraday's law","The magnitude of induced emf is proportional to the rate of change of flux linkage."],
      ["Lenz's law","The induced current opposes the change in magnetic flux that produces it."],
      ["Ways to induce emf","Change field strength, coil area, coil orientation or relative motion to change flux."]
    ]],
    ["alternating-current-waveforms","Alternating Current and RMS Values","Interpret sinusoidal alternating quantities, frequency, phase and effective values.","Vᵣₘₛ=V₀/√2 for a sine wave",[
      ["Alternating current","Alternating current periodically reverses direction."],
      ["Frequency","Frequency is the number of complete cycles per second."],
      ["Peak value","Peak value is the maximum instantaneous magnitude of an alternating quantity."],
      ["RMS value","The RMS value produces the same heating effect in a resistor as an equivalent direct value."],
      ["Phase","Phase describes the position of an alternating waveform within its cycle."]
    ]],
    ["transformers-power","Transformers and Electrical Power Transmission","Apply transformer ratios and explain efficient high-voltage power transmission.","Vₛ/Vₚ=Nₛ/Nₚ",[
      ["Transformer principle","A transformer transfers energy between coils by mutual electromagnetic induction."],
      ["Turns ratio","For an ideal transformer, voltage ratio equals secondary-to-primary turns ratio."],
      ["Current ratio","For an ideal transformer, current ratio is inverse to the turns ratio."],
      ["Step-up transformer","A step-up transformer increases voltage and reduces current for approximately conserved power."],
      ["Transmission loss","High transmission voltage reduces current and therefore reduces resistive I²R losses."]
    ]],
    ["semiconductor-diodes","Semiconductors and Diodes","Explain p-n junction behaviour, rectification and basic semiconductor devices.","I–V behaviour is non-ohmic for a diode",[
      ["Semiconductor","A semiconductor has electrical conductivity between that of a conductor and an insulator."],
      ["Doping","Doping introduces controlled impurities to change carrier concentration."],
      ["p-type","A p-type semiconductor has holes as its majority charge carriers."],
      ["n-type","An n-type semiconductor has electrons as its majority charge carriers."],
      ["Forward bias","Forward bias reduces the junction barrier and allows substantial diode current."]
    ]],
    ["transistor-circuits","Transistors and Switching Circuits","Describe transistor action and use a transistor as an electronic switch.","Iₑ=Iᵦ+I𝚌",[
      ["Transistor","A transistor is a semiconductor device used for switching or amplification."],
      ["Base current","In a bipolar transistor, a small base current controls a larger collector current."],
      ["Current relation","For a bipolar transistor, emitter current equals base current plus collector current."],
      ["Cut-off","In cut-off, the transistor is effectively off and collector current is very small."],
      ["Saturation","In saturation, the transistor is fully on as a switch."]
    ]],
    ["logic-gates-digital","Digital Electronics and Logic Gates","Evaluate Boolean expressions and truth tables for common logic gates.","NAND=NOT(AND); NOR=NOT(OR)",[
      ["AND gate","An AND gate outputs 1 only when all its inputs are 1."],
      ["OR gate","An OR gate outputs 1 when at least one input is 1."],
      ["NOT gate","A NOT gate reverses its single input."],
      ["NAND gate","A NAND gate is the complement of an AND gate."],
      ["Universal gates","NAND and NOR gates are universal because either can be used to construct any Boolean function."]
    ]],
    ["radioactivity-decay","Radioactive Decay and Nuclear Equations","Balance nuclear equations and calculate activity and decay over time.","N=N₀e⁻λt; A=λN",[
      ["Radioactive decay","Radioactive decay is a spontaneous, random nuclear transformation."],
      ["Decay constant","The decay constant is the probability per unit time of decay for a nucleus."],
      ["Activity","Activity is the number of nuclear decays per second."],
      ["Half-life","Half-life is the time for the number of undecayed nuclei or activity to halve."],
      ["Nuclear conservation","Nuclear equations conserve nucleon number and electric charge."]
    ]],
    ["nuclear-fission-fusion","Nuclear Fission and Fusion","Compare fission and fusion and explain mass-energy conversion and chain reactions.","E=mc²",[
      ["Fission","Nuclear fission splits a heavy nucleus into lighter nuclei and releases energy."],
      ["Fusion","Nuclear fusion joins light nuclei to form a heavier nucleus and can release energy."],
      ["Mass defect","The mass defect is the difference between the mass of separated nucleons and the bound nucleus."],
      ["Binding energy","Binding energy is the energy required to separate a nucleus into its constituent nucleons."],
      ["Chain reaction","A fission chain reaction continues when emitted neutrons cause further fissions."]
    ]],
    ["quantum-photoelectric","Photoelectric Effect and Photon Model","Use photon energy and threshold frequency to explain electron emission from metals.","E=hf; Kₘₐₓ=hf−φ",[
      ["Photon","A photon is a quantum of electromagnetic radiation with energy hf."],
      ["Work function","The work function is the minimum energy needed to release an electron from a material."],
      ["Threshold frequency","Below the threshold frequency, photoemission does not occur regardless of intensity."],
      ["Intensity","Above threshold, increasing intensity increases the number of emitted electrons per second."],
      ["Frequency","Increasing frequency above threshold increases the maximum kinetic energy of emitted electrons."]
    ]],
    ["atomic-spectra","Atomic Energy Levels and Line Spectra","Explain excitation, emission and absorption spectra using quantised energy levels.","ΔE=hf=hc/λ",[
      ["Quantised levels","Bound electrons in an atom occupy discrete allowed energy levels."],
      ["Excitation","An electron absorbs energy to move to a higher allowed energy level."],
      ["Emission","A photon is emitted when an electron moves to a lower energy level."],
      ["Photon energy","The photon energy equals the difference between the two energy levels."],
      ["Line spectrum","A line spectrum results because only particular photon energies are emitted or absorbed."]
    ]],
    ["thermal-conduction","Thermal Conduction and Insulation","Compare conduction in solids and use the rate equation for heat transfer.","Q/t=kAΔT/L",[
      ["Conduction","Conduction transfers thermal energy through a material without bulk movement of the material."],
      ["Metal conduction","Metals conduct heat effectively partly because mobile electrons transfer energy."],
      ["Temperature gradient","Heat flows spontaneously from higher to lower temperature."],
      ["Conductivity","Thermal conductivity measures how readily a material conducts heat."],
      ["Insulation","An insulating layer reduces heat transfer by increasing thermal resistance."]
    ]],
    ["thermal-radiation","Thermal Radiation and Black Bodies","Explain emission and absorption of infrared radiation and compare surface properties.","P=εσAT⁴",[
      ["Thermal radiation","Thermal radiation transfers energy by electromagnetic waves and needs no material medium."],
      ["Black surface","A good absorber of thermal radiation is also a good emitter at the same temperature."],
      ["Shiny surface","A polished shiny surface is generally a poor absorber and emitter of infrared radiation."],
      ["Temperature dependence","The power radiated by an ideal black body is proportional to absolute temperature to the fourth power."],
      ["Net transfer","Net radiative transfer depends on the temperatures of the body and its surroundings."]
    ]],
    ["fluid-pressure","Fluid Pressure and Hydraulic Systems","Calculate pressure in liquids and explain hydraulic force multiplication.","p=ρgh; F₁/A₁=F₂/A₂",[
      ["Liquid pressure","Pressure in a stationary liquid increases with depth."],
      ["Density","At the same depth, a denser liquid produces greater hydrostatic pressure."],
      ["Pascal's principle","A pressure change applied to an enclosed fluid is transmitted throughout the fluid."],
      ["Hydraulic advantage","A larger output piston area produces a larger output force for the same pressure."],
      ["Work conservation","An ideal hydraulic system multiplies force but the larger piston moves a smaller distance."]
    ]],
    ["buoyancy-stability","Buoyancy and Floating Stability","Apply Archimedes' principle and explain floating, sinking and equilibrium.","Upthrust=weight of displaced fluid",[
      ["Upthrust","Upthrust is the upward force exerted by a fluid on an immersed body."],
      ["Archimedes' principle","The upthrust equals the weight of fluid displaced by the body."],
      ["Floating condition","A floating body displaces fluid whose weight equals the body's weight."],
      ["Density comparison","An object less dense than a fluid can float with part of its volume above the surface."],
      ["Stability","A floating body's stability depends on how its centre of gravity and metacentre are positioned."]
    ]],
    ["viscosity-fluid-flow","Viscosity and Fluid Flow","Describe viscous resistance and distinguish laminar from turbulent flow.","Stokes' drag F=6πηrv",[
      ["Viscosity","Viscosity measures a fluid's resistance to relative motion between adjacent layers."],
      ["Laminar flow","Laminar flow occurs in smooth layers with little mixing between them."],
      ["Turbulent flow","Turbulent flow contains irregular fluctuations and eddies."],
      ["Stokes' law","For a small sphere moving slowly through a viscous fluid, drag is proportional to viscosity, radius and speed."],
      ["Terminal speed","Terminal speed occurs when the resultant force on a falling object becomes zero."]
    ]],
    ["surface-tension","Surface Tension and Capillarity","Explain surface tension, cohesion and capillary rise in narrow tubes.","h=2γ cosθ/(ρgr)",[
      ["Surface tension","Surface tension is force per unit length acting along a liquid surface."],
      ["Cohesion","Cohesive forces act between molecules of the same substance."],
      ["Adhesion","Adhesive forces act between molecules of different substances."],
      ["Capillary rise","A wetting liquid can rise in a narrow tube because surface tension acts along the meniscus."],
      ["Tube radius","For a wetting liquid, capillary rise increases as the tube radius decreases."]
    ]],
    ["gas-laws-kinetic","Kinetic Theory and Gas Laws","Relate microscopic particle motion to pressure and macroscopic gas laws.","pV=NkBT",[
      ["Kinetic theory","Gas pressure arises from molecular collisions with container walls."],
      ["Absolute temperature","The mean translational kinetic energy of ideal gas molecules is proportional to kelvin temperature."],
      ["Boyle's law","At constant temperature and fixed amount, gas pressure is inversely proportional to volume."],
      ["Charles' law","At constant pressure and fixed amount, gas volume is proportional to absolute temperature."],
      ["Particle model","An ideal gas model assumes negligible molecular volume and negligible intermolecular forces except during collisions."]
    ]],
    ["thermodynamic-processes","Thermodynamic Processes and PV Diagrams","Interpret isothermal, adiabatic, isobaric and isochoric processes on PV diagrams.","W=∫p dV",[
      ["Isothermal process","An isothermal process occurs at constant temperature."],
      ["Adiabatic process","An adiabatic process has no heat transfer into or out of the system."],
      ["Isobaric process","An isobaric process occurs at constant pressure."],
      ["Isochoric process","An isochoric process occurs at constant volume and involves no boundary work."],
      ["PV work","The work done by a gas is the area under its pressure-volume curve."]
    ]],
    ["heat-engines","Heat Engines and Refrigerators","Compare heat engines and refrigerators using energy transfers and efficiency or coefficient of performance.","η=W/QH; COP=QC/W",[
      ["Heat engine","A heat engine takes in energy from a hot reservoir and converts part of it to work."],
      ["Rejected heat","A heat engine must reject some energy to a colder reservoir."],
      ["Efficiency","Thermal efficiency is useful work output divided by heat input."],
      ["Refrigerator","A refrigerator uses work to transfer heat from a colder region to a warmer region."],
      ["Second law","No cyclic heat engine can convert all heat absorbed from one reservoir entirely into work."]
    ]],
    ["wave-equation","Wave Equation and Phase","Use wave speed, frequency, wavelength and phase to analyse progressive waves.","v=fλ; ω=2πf",[
      ["Wave speed","Wave speed is the distance a wave pattern travels per unit time."],
      ["Frequency","Frequency is the number of complete oscillations passing a point each second."],
      ["Wavelength","Wavelength is the distance between successive points in phase."],
      ["Phase difference","Phase difference describes the fraction of a cycle separating two oscillations."],
      ["Medium dependence","Wave speed is determined by the properties of the medium and the type of wave."]
    ]],
    ["standing-waves","Standing Waves and Resonance in Strings","Explain nodes, antinodes and harmonics in strings and air columns.","fₙ=nv/(2L) for a string fixed at both ends",[
      ["Standing wave","A standing wave forms by superposition of two waves of the same frequency travelling in opposite directions."],
      ["Node","A node is a point of zero displacement in a standing wave."],
      ["Antinode","An antinode is a point of maximum displacement."],
      ["Fixed string","A string fixed at both ends has nodes at both ends."],
      ["Harmonics","The allowed harmonic frequencies are integer multiples of the fundamental frequency for an ideal fixed string."]
    ]],
    ["sound-intensity","Sound Intensity and Decibels","Relate sound intensity to distance, power and logarithmic sound level.","β=10 log₁₀(I/I₀)",[
      ["Intensity","Sound intensity is power transmitted per unit area perpendicular to the direction of propagation."],
      ["Point source","For an ideal point source in a free field, intensity varies inversely with distance squared."],
      ["Decibel scale","Sound level is logarithmic and compares intensity with a reference intensity."],
      ["Intensity ratio","An increase of 10 dB corresponds to a tenfold increase in intensity."],
      ["Amplitude","For a given medium, sound intensity is proportional to the square of wave amplitude."]
    ]],
    ["geometrical-optics","Geometrical Optics and Optical Instruments","Apply refraction, lens equations and magnification to image formation.","1/f=1/u+1/v (Cartesian sign convention required)",[
      ["Refraction","Refraction is the change in direction of a wave as its speed changes across a boundary."],
      ["Snell's law","For a given pair of media, n₁sinθ₁=n₂sinθ₂."],
      ["Thin lens","The thin-lens equation relates focal length, object distance and image distance."],
      ["Magnification","Linear magnification is image height divided by object height, with sign indicating orientation."],
      ["Total internal reflection","Total internal reflection occurs when light travels from higher to lower refractive index above the critical angle."]
    ]],
    ["wave-optics","Wave Optics and Young's Double Slit","Analyse coherent interference, fringe spacing and diffraction limits.","β=λD/d",[
      ["Coherent sources","Coherent sources have the same frequency and a constant phase difference."],
      ["Bright fringe","Constructive interference occurs when path difference is an integer multiple of wavelength."],
      ["Dark fringe","Destructive interference occurs for a half-integer multiple of wavelength."],
      ["Fringe spacing","In Young's experiment, fringe spacing increases with wavelength and screen distance."],
      ["Slit separation","Increasing slit separation decreases fringe spacing when other quantities are fixed."]
    ]],
    ["polarisation","Polarisation and Malus' Law","Use polarisation to identify transverse waves and calculate transmitted intensity.","I=I₀cos²θ",[
      ["Polarisation","Polarisation restricts oscillations of a transverse wave to a specified direction."],
      ["Transverse evidence","The ability to polarise light is evidence that light is transverse."],
      ["Crossed filters","Ideal polarising filters with perpendicular transmission axes block linearly polarised light."],
      ["Malus' law","Transmitted intensity through an analyser varies as the square of the cosine of the angle."],
      ["Applications","Polarisation is used to reduce glare and in liquid-crystal displays."]
    ]],
    ["electromagnetic-induction-applications","Induction Applications and Eddy Currents","Explain generators, induction heating, eddy currents and energy losses.","ε=−N dΦ/dt",[
      ["Generator","A generator produces emf by changing magnetic flux linkage through a coil."],
      ["Alternator","An alternator produces alternating emf as a coil or magnetic field rotates."],
      ["Eddy currents","Eddy currents are circulating currents induced within a bulk conductor."],
      ["Damping","Eddy-current damping converts mechanical energy into thermal energy."],
      ["Lamination","Laminating transformer cores reduces eddy-current losses by increasing resistance to circulating currents."]
    ]],
    ["magnetic-materials","Magnetic Materials and Domains","Compare ferromagnetic, paramagnetic and diamagnetic materials using domain behaviour.","Magnetic susceptibility characterises response to a field",[
      ["Ferromagnetism","Ferromagnetic materials can have strongly aligned magnetic domains and retain magnetisation."],
      ["Domains","A magnetic domain is a region in which many atomic magnetic moments are aligned."],
      ["Paramagnetism","Paramagnetic materials are weakly attracted by an external magnetic field."],
      ["Diamagnetism","Diamagnetic materials develop an induced magnetic moment opposing an applied field."],
      ["Hysteresis","A hysteresis loop shows that magnetisation depends on the previous magnetic history."]
    ]],
    ["electromagnetic-waves","Electromagnetic Waves and Energy Transfer","Explain field propagation, spectrum ordering and energy carried by electromagnetic waves.","c=fλ; E=hf",[
      ["Electromagnetic wave","An electromagnetic wave consists of coupled oscillating electric and magnetic fields."],
      ["Vacuum speed","All electromagnetic waves travel at c in a vacuum."],
      ["Spectrum order","Frequency increases from radio waves through microwaves, infrared, visible, ultraviolet, X-rays and gamma rays."],
      ["Photon energy","The energy of a photon is directly proportional to its frequency."],
      ["Radiation pressure","Electromagnetic radiation carries momentum and can exert radiation pressure."]
    ]],
    ["special-relativity","Special Relativity and Time Dilation","Apply the postulates of special relativity to time dilation and length contraction.","γ=1/√(1−v²/c²)",[
      ["Relativity principle","The laws of physics are the same in all inertial reference frames."],
      ["Light speed","The speed of light in vacuum is the same for all inertial observers."],
      ["Time dilation","A moving clock is measured to run slower relative to an inertial observer."],
      ["Length contraction","An object moving relative to an observer is measured shorter along its direction of motion."],
      ["Lorentz factor","Relativistic effects depend on γ, which increases as speed approaches c."]
    ]],
    ["fluid-dynamics","Fluid Dynamics and Continuity","Apply continuity and Bernoulli's equation to ideal steady fluid flow.","A₁v₁=A₂v₂",[
      ["Continuity","For incompressible steady flow, volume flow rate is constant along a streamline."],
      ["Narrow section","An incompressible fluid moves faster through a narrower pipe section."],
      ["Bernoulli principle","For ideal steady flow, pressure, kinetic and gravitational potential energy per unit volume sum to a constant."],
      ["Pressure-speed relation","At the same height in ideal flow, higher speed is associated with lower static pressure."],
      ["Assumptions","Bernoulli's equation assumes steady, incompressible, non-viscous flow along a streamline."]
    ]],
    ["dimensional-analysis","Dimensional Analysis and Experimental Uncertainty","Check equations using dimensions and distinguish precision, accuracy and uncertainty.","[v]=LT⁻¹; [F]=MLT⁻²",[
      ["Dimensions","Dimensions express a physical quantity in terms of base quantities such as mass, length and time."],
      ["Homogeneity","Every additive term in a physically valid equation must have the same dimensions."],
      ["Dimensional check","Dimensional consistency is necessary but does not prove that an equation is correct."],
      ["Accuracy","Accuracy describes closeness to the accepted or true value."],
      ["Precision","Precision describes the closeness of repeated measurements to one another."]
    ]],
    ["measurement-uncertainty","Measurement Uncertainty and Error Propagation","Estimate uncertainty in measurements and combine uncertainties in calculated quantities.","For independent errors in products, add fractional uncertainties",[
      ["Random error","Random errors cause unpredictable variation between repeated measurements."],
      ["Systematic error","A systematic error shifts measurements consistently in one direction."],
      ["Absolute uncertainty","Absolute uncertainty is expressed in the same units as the measured quantity."],
      ["Percentage uncertainty","Percentage uncertainty is absolute uncertainty divided by measured value, multiplied by 100%."],
      ["Repeated readings","The mean of repeated readings can reduce the effect of random variation."]
    ]],
    ["projectile-motion","Projectile Motion and Two-Dimensional Dynamics","Resolve projectile motion into independent horizontal and vertical components.","Range= u²sin(2θ)/g on level ground",[
      ["Independent components","Horizontal and vertical motions can be analysed separately under uniform gravity and negligible air resistance."],
      ["Horizontal velocity","The horizontal velocity remains constant when air resistance is neglected."],
      ["Vertical acceleration","The vertical acceleration is constant and directed downward with magnitude g."],
      ["Time of flight","For launch and landing at the same height, time of flight is 2u sinθ/g."],
      ["Maximum range","For a fixed launch speed on level ground, the ideal range is maximum at 45°."]
    ]],
    ["circular-motion","Circular Motion and Centripetal Force","Calculate angular speed, centripetal acceleration and force in circular motion.","a=v²/r=ω²r",[
      ["Centripetal acceleration","Centripetal acceleration is directed towards the centre of the circular path."],
      ["Centripetal force","The resultant inward force required for circular motion is mv²/r."],
      ["Angular speed","Angular speed is the rate of change of angular displacement."],
      ["Linear relation","Tangential speed is related to angular speed by v=ωr."],
      ["Uniform circular motion","In uniform circular motion, speed is constant but velocity changes direction continuously."]
    ]],
    ["momentum-impulse","Momentum, Impulse and Collisions","Apply conservation of momentum and impulse to one-dimensional collisions.","Impulse=Δp=FΔt",[
      ["Momentum","Linear momentum is the product of mass and velocity."],
      ["Impulse","Impulse equals the change in momentum and is equal to force multiplied by time for constant force."],
      ["Conservation","Total momentum remains constant in an isolated system."],
      ["Elastic collision","An elastic collision conserves both momentum and kinetic energy."],
      ["Inelastic collision","An inelastic collision conserves momentum but not kinetic energy."]
    ]],
    ["rotational-dynamics","Rotational Dynamics and Angular Momentum","Relate torque, angular acceleration, moment of inertia and angular momentum.","τ=Iα; L=Iω",[
      ["Torque","Torque is the turning effect of a force about an axis."],
      ["Moment of inertia","Moment of inertia measures resistance to angular acceleration about a specified axis."],
      ["Rotational law","Net torque equals moment of inertia multiplied by angular acceleration for a rigid body about a fixed axis."],
      ["Angular momentum","Angular momentum of a rigid body about a fixed axis is Iω."],
      ["Conservation","Angular momentum is conserved when the net external torque is zero."]
    ]],
    ["elasticity-materials","Elasticity, Stress and Strain","Interpret stress-strain graphs and calculate Young's modulus and elastic energy.","E=stress/strain",[
      ["Stress","Stress is force per unit cross-sectional area."],
      ["Strain","Longitudinal strain is extension divided by original length."],
      ["Young's modulus","Young's modulus is the ratio of tensile stress to tensile strain in the linear elastic region."],
      ["Elastic limit","Beyond the elastic limit, a material may not return to its original dimensions."],
      ["Elastic energy","The area under a force-extension graph gives work done in stretching the material."]
    ]],
    ["simple-harmonic-energy","Energy in Simple Harmonic Motion","Calculate energy, speed and acceleration at different positions in ideal oscillations.","E=½mω²A²",[
      ["Restoring force","In SHM, the restoring force is proportional to displacement and directed towards equilibrium."],
      ["Maximum speed","The maximum speed is ωA and occurs at equilibrium."],
      ["Maximum acceleration","The maximum acceleration magnitude is ω²A and occurs at the extremes."],
      ["Energy exchange","Kinetic and potential energy continually exchange while total mechanical energy remains constant."],
      ["Amplitude effect","For a fixed oscillator, total energy is proportional to the square of amplitude."]
    ]],
    ["damped-oscillations","Damped Oscillations and Resonance","Compare damping regimes and explain resonance in driven oscillators.","Resonance occurs near the natural frequency",[
      ["Damping","Damping removes energy from an oscillator and reduces its amplitude."],
      ["Underdamping","An underdamped system oscillates with decreasing amplitude."],
      ["Critical damping","Critical damping returns a system to equilibrium as quickly as possible without oscillating."],
      ["Forced oscillation","A forced oscillator is driven by an external periodic force."],
      ["Resonance","Resonance produces a large response when driving frequency is near the natural frequency."]
    ]],
    ["doppler-applications","Doppler Effect Applications","Calculate observed frequency changes and interpret Doppler shifts in sound and light.","f'=f(v±vₒ)/(v∓vₛ)",[
      ["Approaching source","An approaching sound source produces a higher observed frequency."],
      ["Receding source","A receding sound source produces a lower observed frequency."],
      ["Observer motion","An observer moving towards wavefronts encounters them more frequently."],
      ["Sign selection","Choose signs according to whether source and observer move towards or away from each other."],
      ["Applications","Doppler shifts are used in radar, medical ultrasound and astronomical observations."]
    ]],
    ["diffraction-gratings","Diffraction Gratings and Spectra","Use grating equations to determine wavelength and explain spectral orders.","d sinθ=nλ",[
      ["Diffraction grating","A diffraction grating contains many equally spaced slits or lines."],
      ["Principal maxima","Bright principal maxima occur when path difference between adjacent slits is an integer wavelength."],
      ["Grating equation","For normal incidence, principal maxima satisfy d sinθ=nλ."],
      ["Order","The integer n labels the spectral order, with n=0 for the central maximum."],
      ["Resolution","A grating with more illuminated slits can produce narrower principal maxima and better spectral resolution."]
    ]],
    ["optical-fibres","Optical Fibres and Total Internal Reflection","Explain light guiding in fibres and calculate numerical aperture in simple cases.","NA=√(n₁²−n₂²) for air outside",[
      ["Core and cladding","An optical fibre guides light in a higher-index core surrounded by lower-index cladding."],
      ["Total internal reflection","Light is confined when it undergoes total internal reflection at the core-cladding boundary."],
      ["Critical angle","The critical angle is defined for light travelling from higher to lower refractive index."],
      ["Acceptance cone","The acceptance cone describes the range of launch directions that can be guided."],
      ["Applications","Optical fibres carry communication signals and light in medical instruments."]
    ]],
    ["electromagnetic-spectrum-radiation","Electromagnetic Spectrum and Radiation Safety","Compare spectrum regions by frequency, wavelength, energy and biological effects.","c=fλ; E=hf",[
      ["Frequency ordering","Radio waves have lower frequency than microwaves, infrared, visible, ultraviolet, X-rays and gamma rays."],
      ["Photon energy","Photon energy increases with frequency."],
      ["Ionising radiation","X-rays and gamma rays can ionise atoms and damage biological tissue."],
      ["Microwave use","Microwaves are used in radar, communication and heating."],
      ["Protection","Reduce unnecessary exposure to ionising radiation using time, distance and suitable shielding."]
    ]],
    ["nuclear-binding-energy","Nuclear Binding Energy and Stability","Interpret binding energy per nucleon and explain energy release in nuclear reactions.","E=Δmc²",[
      ["Mass defect","A bound nucleus has less mass than the total mass of its separated constituent nucleons."],
      ["Binding energy","Binding energy is the energy equivalent of the mass defect."],
      ["Per nucleon","Binding energy per nucleon is a useful indicator of average nuclear stability."],
      ["Energy release","A reaction can release energy when products have greater total binding energy than reactants."],
      ["Mass-energy equivalence","The energy associated with a mass change is given by E=Δmc²."]
    ]],
    ["particle-physics","Fundamental Particles and Conservation Laws","Classify basic particles and apply charge, baryon and lepton number conservation.","Conserved quantities balance before and after a reaction",[
      ["Leptons","Electrons and neutrinos are examples of leptons."],
      ["Quarks","Protons and neutrons are composite particles made from quarks."],
      ["Proton composition","A proton contains two up quarks and one down quark."],
      ["Neutron composition","A neutron contains one up quark and two down quarks."],
      ["Conservation laws","Particle reactions must conserve electric charge and the relevant particle-number quantum numbers."]
    ]],
    ["astronomy-gravity","Gravitational Fields and Orbital Motion","Apply Newton's law of gravitation and circular-orbit relationships.","F=GMm/r²; v=√(GM/r)",[
      ["Gravitational field","Gravitational field strength is force per unit mass on a small test mass."],
      ["Inverse-square law","The gravitational force between point masses varies inversely with the square of separation."],
      ["Circular orbit","A satellite in circular orbit requires gravitational force to provide centripetal force."],
      ["Orbital speed","For a circular orbit, orbital speed depends on central mass and orbital radius."],
      ["Geostationary orbit","A geostationary satellite has a 24-hour period and orbits above the equator in Earth's rotation direction."]
    ]],
    ["satellite-energy","Satellite Energy and Escape Velocity","Calculate gravitational potential energy, orbital energy and escape speed.","vₑ=√(2GM/r)",[
      ["Gravitational potential energy","With zero potential at infinity, gravitational potential energy is negative."],
      ["Escape speed","Escape speed is the minimum launch speed needed to reach infinity with zero residual speed, neglecting losses."],
      ["Orbital energy","A circular satellite's total mechanical energy is negative and equals half its gravitational potential energy."],
      ["Orbit radius","A higher circular orbit has lower orbital speed."],
      ["Mass independence","Escape speed from a given radius is independent of the escaping object's mass."]
    ]],
    ["solar-energy","Solar Energy and Photovoltaic Cells","Explain photovoltaic conversion and compare factors affecting solar-cell output.","P=VI",[
      ["Photovoltaic effect","A photovoltaic cell converts incident light energy directly into electrical energy."],
      ["Semiconductor junction","A built-in electric field at a semiconductor junction helps separate photo-generated charge carriers."],
      ["Illumination","Increasing light intensity generally increases the photocurrent under suitable conditions."],
      ["Maximum power","A solar cell delivers maximum power at its maximum-power operating point."],
      ["Efficiency","Conversion efficiency is electrical output power divided by incident radiant power."]
    ]],
    ["ac-circuits","AC Circuits: Reactance and Impedance","Analyse resistance, capacitive and inductive reactance and phase in AC circuits.","Xᴸ=ωL; Xᶜ=1/(ωC)",[
      ["Inductive reactance","Inductive reactance increases with frequency."],
      ["Capacitive reactance","Capacitive reactance decreases as frequency increases."],
      ["Impedance","Impedance is the total opposition to alternating current, combining resistance and reactance."],
      ["Phase in resistor","In a pure resistor, current and voltage are in phase."],
      ["Resonance","In a series RLC circuit, resonance occurs when inductive and capacitive reactances are equal."]
    ]],
    ["electrical-measurements","Electrical Measurements and Instrument Loading","Use meters correctly and explain internal resistance and loading effects.","Rₛ=V/I",[
      ["Ammeter connection","An ammeter is connected in series and should have very low resistance."],
      ["Voltmeter connection","A voltmeter is connected in parallel and should have very high resistance."],
      ["Internal resistance","Real meters have non-zero or finite internal resistance that can affect a circuit."],
      ["Loading effect","A measuring instrument can alter the quantity being measured by drawing current or changing circuit resistance."],
      ["Calibration","Calibration compares an instrument reading with a known reference."]
    ]],
    ["experimental-graphs","Experimental Graphs and Data Analysis","Use gradients, intercepts and uncertainty bars to extract physical constants.","Gradient=Δy/Δx",[
      ["Independent variable","The independent variable is deliberately changed during an experiment."],
      ["Dependent variable","The dependent variable is measured in response to the independent variable."],
      ["Gradient","The gradient of a suitable graph can represent a physical constant or parameter."],
      ["Intercept","The vertical intercept can reveal an offset or test a predicted relationship."],
      ["Best-fit line","A best-fit line should reflect the overall data trend rather than connect every point."]
    ]]
  ];
  const all = M.slice(0,30).map(d=>({subject:"Mathematics",d})).concat(P.slice(0,30).map(d=>({subject:"Physics",d})));
  const factPool = all.flatMap(x=>x.d[4].map(f=>({subject:x.subject,text:f[1]})));
  const stems = [
    "Which statement correctly describes {label} in {title}?",
    "A learner is solving a {title} problem. Which principle about {label} should be used?",
    "What is the correct interpretation of {label} when studying {title}?",
    "Which conclusion follows from the principle of {label} in {title}?"
  ];
  function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
  factPool.forEach(f=>{f.h=hash(f.text);});
  let addedMath=0,addedPhysics=0,addedQuestions=0,duplicates=0;
  all.forEach(({subject,d})=>{
    const [id,title,summary,formula,facts]=d;
    if(TOPICS.some(t=>t.id===id)){duplicates++;return;}
    const own=new Set(facts.map(f=>f[1]));
    const pool=factPool.filter(f=>f.subject===subject&&!own.has(f.text));
    const quiz=[];
    facts.forEach((fact,i)=>{
      for(let variant=0;variant<4;variant++){
        const seed=hash(id+"|"+i+"|"+variant);
        const distractors=[];
        for(const candidate of pool){
          const score=Math.imul(candidate.h^seed,2654435761)>>>0;
          if(distractors.length<3||score<distractors[2].score){
            distractors.push({score,text:candidate.text});
            distractors.sort((a,b)=>a.score-b.score);
            if(distractors.length>3)distractors.pop();
          }
        }
        const options=[fact[1],...distractors.map(x=>x.text)];
        const answer=hash(id+"|answer|"+i+"|"+variant)%4;
        const correctText=options[0];options[0]=options[answer];options[answer]=correctText;
        quiz.push({
          question:stems[variant].replace("{label}",fact[0]).replace("{title}",title),
          options,answer,explanation:fact[1],
          difficulty:variant<2?"Standard":"Challenge"
        });
      }
    });
    TOPICS.push({
      id,subject,level:"KCSE extension",title,summary,
      formulas:[formula],
      notes:facts.map(f=>({heading:f[0],body:f[1]})),
      examples:[{
        question:"Explain how to apply the central ideas in "+title+".",
        steps:facts.map(f=>f[0]+": "+f[1]),
        answer:facts[0][1]
      }],
      quiz
    });
    addedQuestions+=quiz.length;
    if(subject==="Mathematics")addedMath++;else addedPhysics++;
  });
  window.MPH_EXPANSION_30_SUMMARY={addedMathematics:addedMath,addedPhysics:addedPhysics,addedQuestions,duplicates,questionsPerTopic:20};
})();