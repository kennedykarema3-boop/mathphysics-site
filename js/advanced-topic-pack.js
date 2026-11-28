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
    ["mathematical-induction-advanced","Mathematical Induction: Advanced Proofs","Prove identities, divisibility statements and inequalities for positive integers using induction.",["Base case P(1)","Assume P(k); prove P(k+1)"],[
      ["Base case","Verify the statement at the first permitted integer."],
      ["Inductive hypothesis","Assume the statement is true for an arbitrary integer k in the permitted range."],
      ["Inductive step","Use the hypothesis to establish the statement for k+1."],
      ["Conclusion","State that the proposition holds for every integer in the specified range."],
      ["Divisibility","For divisibility proofs, express the k+1 case as a multiple of the required divisor."],
      ["Summation","For a series identity, add the next term to the assumed sum and simplify."],
      ["Inequality proofs","Preserve inequality direction and justify any multiplication by a positive quantity."],
      ["Strong induction","Assume all cases up to k when the next case depends on more than one earlier case."],
      ["Starting value","Use the correct first integer; it need not always be 1."],
      ["Logical role","The inductive hypothesis is an assumption for the proof step, not the final conclusion."]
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
    ["linear-programming-dual","Linear Programming: Integer Constraints","Extend linear optimisation to integer-valued decisions and interpret practical restrictions.",["x,y∈Z, x≥0, y≥0"],[
      ["Integer decision","An integer constraint requires a decision variable to take whole-number values."],
      ["Continuous relaxation","Ignoring integer restrictions gives a relaxed problem whose feasible region may include fractions."],
      ["Feasible integer points","Only lattice points satisfying all inequalities are valid integer solutions."],
      ["Objective comparison","Evaluate the objective function at feasible integer candidates."],
      ["Rounding caution","Rounding a continuous optimum does not always produce the best feasible integer solution."],
      ["Bounded search","Use constraints to establish a finite range of possible integer values."],
      ["Interpretation","Whole units, people or vehicles often require integer decision variables."],
      ["Infeasibility","A model is infeasible if no point satisfies all constraints."],
      ["Optimality","An integer optimum must be feasible and have the best objective value among feasible integer points."],
      ["Model assumptions","Check whether divisibility, capacity and resource assumptions match the real situation."]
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
  entries.forEach(({subject,data}) => {
    const [id,title,summary,formulas,facts]=data;
    if(TOPICS.some(t=>t.id===id)) return;
    const distractors=factPool.filter(f=>f.subject===subject && !facts.some(x=>x[1]===f.text)).map(f=>f.text);
    const quiz=[];
    facts.forEach((fact,i)=>{
      for(let variant=0;variant<2;variant++){
        const qtext=stems[(i*2+variant)%stems.length].replace("{label}",fact[0]).replace("{title}",title);
        const pool=distractors.slice().sort((a,b)=>hash(id+"|"+i+"|"+variant+"|"+a)-hash(id+"|"+i+"|"+variant+"|"+b));
        const options=[fact[1],...pool.slice(0,3)];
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