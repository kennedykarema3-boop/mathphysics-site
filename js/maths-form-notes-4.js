/* Extra subtopic notes for Mathematics topics in the Form 4 section (batch 4 of 4).
   Each topic gets three more notes. A note is skipped if its heading already exists, so the script is safe to load twice. */
(function () {
  const NOTES = {
    "advanced-statistics-2026": [
      ["Median from a cumulative frequency curve", "The median is read at n/2 on the cumulative frequency axis. Move across to the curve and down to the data axis."],
      ["Interquartile range from the curve", "Find Q1 at n/4 and Q3 at 3n/4, then IQR = Q3 − Q1."],
      ["Comparing two data sets", "The data set with the smaller interquartile range is more consistent, even when the medians are similar."]
    ],
    "advanced-trigonometry-2026": [
      ["Choosing the rule", "Use the sine rule when you know a side and its opposite angle. Use the cosine rule when you know two sides and the included angle, or all three sides."],
      ["Area of a triangle", "Area = ½ab sin C, where C is the angle between sides a and b. For a = 6 cm, b = 8 cm and C = 30°, the area is 12 cm²."],
      ["Checking the answer", "The angles of a triangle add up to 180°, and the largest angle lies opposite the longest side."]
    ],
    "differentiation-applications-2026": [
      ["Maximum and minimum problems", "Write the quantity to optimise as a function of one variable, differentiate, set the derivative to zero and check the nature of the stationary point."],
      ["Rate of change in context", "If V = 2t², then dV/dt = 4t gives the rate of change of V with respect to time."],
      ["Increasing and decreasing functions", "dy/dx > 0 means y is increasing, and dy/dx < 0 means y is decreasing."]
    ],
    "integration-applications-2026": [
      ["Area under a curve", "For y ≥ 0 between x = a and x = b, the area is the integral of y with respect to x from a to b. The area under y = x² from 0 to 3 is [x³/3] from 0 to 3, which equals 9."],
      ["Area between two curves", "Subtract the lower curve from the upper curve and integrate. The area between y = x + 2 and y = x² from −1 to 2 is 4.5 square units."],
      ["Area below the x-axis", "An integral below the axis gives a negative value. Take the absolute value to find the area."]
    ],
    "maths-supp-29": [
      ["Shape of a cubic", "y = x³ passes through the origin and has a positive gradient everywhere. A general cubic can have up to two turning points."],
      ["Reciprocal graph", "y = 1/x has two separate branches. It has asymptotes at x = 0 and y = 0, and the graph never touches them."],
      ["Solving equations from graphs", "Solutions are the x-values where the two graphs meet. Read them from the graph, then confirm them algebraically where you can."]
    ],
    "differentiation": [
      ["Differentiating powers", "d/dx (xⁿ) = nxⁿ⁻¹. For example, d/dx (4x³) = 12x²."],
      ["Differentiating a bracket", "Expand the bracket first. (x + 2)² = x² + 4x + 4, so its derivative is 2x + 4."],
      ["Second derivative", "d²y/dx² is the derivative of dy/dx. At a stationary point, a positive second derivative gives a minimum and a negative one gives a maximum."]
    ],
    "exponential-equations-2026": [
      ["Using logarithms", "To solve 2ˣ = 7, take logs: x = log 7 ÷ log 2 ≈ 2.81."],
      ["Equations with a quadratic in 2ˣ", "Let y = 2ˣ. Then y² − 5y + 4 = 0 gives (y − 1)(y − 4) = 0, so y = 1 or y = 4, giving x = 0 or x = 2."],
      ["Checking the answer", "Substitute each value of x back into the original equation to confirm it."]
    ],
    "exponential-growth-decay": [
      ["Compound growth formula", "A = P(1 + r)ⁿ, where P is the starting amount, r is the rate per period and n is the number of periods. KSh 10 000 at 5% for 3 years becomes KSh 11 576.25."],
      ["Half-life", "After each half-life T, the amount is halved, so N = N₀ × (1/2)^(t/T)."],
      ["Decay model", "A decrease of 10% per period gives the model y = a(0.9)ᵗ, where a is the starting value and t is the number of periods."]
    ],
    "grouped-data-statistics": [
      ["Modal class", "The modal class is the class with the highest frequency, or the tallest bar on a histogram. It is a class, not a single value."],
      ["Median class formula", "Median = L + ((n/2 − F)/f) × w, where L is the lower boundary of the median class, F is the cumulative frequency before it, f is its frequency and w is its width."],
      ["Reading the cumulative frequency curve", "Plot the cumulative frequency at the upper class boundary. Read the median at n/2, and the quartiles at n/4 and 3n/4."]
    ],
    "integration-fundamentals": [
      ["Integrating powers", "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + c, for n ≠ −1. For example, ∫ 3x² dx = x³ + c."],
      ["Integrating a sum", "Integrate each term separately and add a single constant of integration at the end."],
      ["Negative and fractional powers", "∫ x⁻² dx = −x⁻¹ + c, and ∫ x^(1/2) dx = (2/3)x^(3/2) + c."]
    ],
    "linear-programming": [
      ["Objective function", "The objective function is the expression to maximise or minimise, such as P = 3x + 2y."],
      ["Testing the corner points", "Evaluate the objective function at each corner of the feasible region. The largest or smallest value gives the optimal solution."],
      ["Whole-number solutions", "When the variables are people or items, use only points with whole-number coordinates inside the feasible region."]
    ],
    "linear-programming-2026": [
      ["Defining the variables", "Start by stating what x and y represent, for example x = number of chairs and y = number of tables."],
      ["Non-negativity constraints", "Include x ≥ 0 and y ≥ 0, since quantities cannot be negative. These form two of the boundary lines."],
      ["Corners from intersections", "Find each corner by solving the two boundary equations that meet there, then check that the corner satisfies every other constraint."]
    ],
    "logarithmic-equations-2026": [
      ["Changing the base", "log_b a = log a ÷ log b. Use this to evaluate a logarithm in a base that the calculator does not show directly."],
      ["Logs on both sides", "log x + log(x − 3) = 1 gives log(x(x − 3)) = 1, so x² − 3x = 10. Solving gives x = 5, and x = −2 is rejected."],
      ["Rejecting invalid answers", "The argument of a logarithm must be positive, so reject any answer that makes it zero or negative."]
    ],
    "logarithmic-laws": [
      ["Product law", "log a + log b = log(ab). For example, log 2 + log 5 = log 10 = 1."],
      ["Quotient law", "log a − log b = log(a/b). For example, log 100 − log 4 = log 25."],
      ["Power law", "n log a = log(aⁿ). For example, 3 log 2 = log 8."]
    ],
    "matrices-advanced-2026": [
      ["Determinant of a 2 × 2 matrix", "For [[a, b], [c, d]], the determinant is ad − bc. It tells you whether the matrix has an inverse."],
      ["Inverse of a 2 × 2 matrix", "The inverse is (1/det) × [[d, −b], [−c, a]]. For [[2, 1], [1, 1]], det = 1 and the inverse is [[1, −1], [−1, 2]]."],
      ["Solving with matrices", "If AX = B, then X = A⁻¹B, provided A has an inverse."]
    ],
    "matrices-transformations": [
      ["Area scale factor", "The determinant of a transformation matrix gives the area scale factor. For [[2, 0], [0, 3]] the determinant is 6, so areas are multiplied by 6."],
      ["Reflection in the y-axis", "The matrix [[−1, 0], [0, 1]] maps (x, y) to (−x, y)."],
      ["Rotation of 90° anticlockwise", "The matrix [[0, −1], [1, 0]] maps (x, y) to (−y, x)."]
    ],
    "probability": [
      ["Tree diagrams for two events", "Draw branches for each outcome and write its probability on each branch. Multiply along a path to get the probability of that sequence, and add the paths that give the required result."],
      ["Mutually exclusive events", "If A and B cannot happen together, P(A or B) = P(A) + P(B)."],
      ["Expected frequency", "Expected number of times = probability × number of trials. For a fair die rolled 60 times, the expected number of sixes is 60 × 1/6 = 10."]
    ],
    "probability-distributions-2026": [
      ["Checking the table", "The probabilities in a probability distribution table must add up to 1, and each one must be between 0 and 1."],
      ["Standard deviation", "The standard deviation is the square root of the variance: σ = √Var(X)."],
      ["Fair game", "A game is fair when the expected value of the winnings is 0."]
    ],
    "quadratic-inequalities-2026": [
      ["Factorising first", "x² − 2x − 8 = (x − 4)(x + 2). The critical values are x = 4 and x = −2."],
      ["Reading from a graph", "For x² − 2x − 8 > 0, look for where the parabola is above the x-axis. This gives x < −2 or x > 4."],
      ["Two-part answers", "When the answer has two parts, write them separately, such as x < −2 or x > 4, rather than as a single range."]
    ],
    "quadratic-inequalities": [
      ["No real roots", "For x² + 2x + 5 > 0, the discriminant is 4 − 20 = −16, which is negative. The parabola never crosses the x-axis and opens upwards, so the inequality holds for all x."],
      ["Strict and non-strict inequalities", "Use an open circle for < or > and a closed circle for ≤ or ≥. These show whether the critical values are included."],
      ["Integer solutions", "For x² < 9, factorise to get (x − 3)(x + 3) < 0, so −3 < x < 3. The integer solutions are −2, −1, 0, 1 and 2."]
    ],
    "maths-supp-47": [
      ["Variance formula", "Variance = Σ(x − x̄)² ÷ n, or equivalently Σx² ÷ n − x̄². For 2, 4, 6, the mean is 4 and the variance is 8/3 ≈ 2.67."],
      ["Standard deviation", "Standard deviation = √variance. For the data 2, 4, 6, the standard deviation is about 1.63."],
      ["Variance from a frequency table", "Use Σfx² ÷ Σf − x̄², where f is the frequency of each value."]
    ],
    "trig-identities-equations": [
      ["Tangent identity", "tan θ = sin θ ÷ cos θ. Use this to rewrite an equation in sine and cosine before solving."],
      ["Solutions in a range", "Find the principal value with the calculator, then use the symmetry of the graph to find the others. For sin x = 0.5 with 0° ≤ x ≤ 360°, x = 30° or 150°."],
      ["Quadratic in a trigonometric ratio", "2 sin²x − sin x − 1 = 0 factorises to (2 sin x + 1)(sin x − 1) = 0. So sin x = −½ or sin x = 1, giving x = 90°, 210° or 330° in the range 0° to 360°."]
    ]
  };

  Object.keys(NOTES).forEach(function (id) {
    const topic = TOPICS.find(function (t) { return t.id === id; });
    if (!topic) return;
    topic.notes = Array.isArray(topic.notes) ? topic.notes : [];
    NOTES[id].forEach(function (n) {
      if (!topic.notes.some(function (x) { return x.heading === n[0]; })) {
        topic.notes.push({ heading: n[0], body: n[1] });
      }
    });
  });
})();
