/* Extra subtopic notes for Mathematics topics in the Form 3 section (batch 3 of 4, items 8 to 33).
   Each topic gets three more notes. A note is skipped if its heading already exists, so the script is safe to load twice. */
(function () {
  const NOTES = {
    "maths-supp-23": [
      ["Distance between two points", "Distance = √((x₂ − x₁)² + (y₂ − y₁)²). Between (1, 2) and (4, 6) the distance is √(9 + 16) = 5."],
      ["Midpoint of a segment", "Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2). The midpoint of (−2, 3) and (6, 7) is (2, 5)."],
      ["Testing a shape with lengths", "Find all three side lengths. Two equal sides show an isosceles triangle, and a² + b² = c² for the longest side shows a right angle."]
    ],
    "straight-line-coordinate-geometry-2026": [
      ["Intercepts", "The x-intercept is where y = 0 and the y-intercept is where x = 0. For 2x + 3y = 6 the intercepts are (3, 0) and (0, 2)."],
      ["Gradient from general form", "Rearrange ax + by + c = 0 into y = mx + c. The gradient is m = −a/b. For 2x + 3y = 6, m = −2/3."],
      ["Perpendicular bisector", "Find the midpoint of the segment, then use the perpendicular gradient −1/m. For A(1, 1) and B(3, 5) the midpoint is (2, 3) and the perpendicular gradient is −1/2."]
    ],
    "maths-supp-9": [
      ["Meaning of direct variation", "y varies directly as x when y = kx. The ratio y ÷ x is constant, and k is the constant of variation."],
      ["Finding the constant", "Substitute a known pair. If y = 12 when x = 4, then k = 3, so the rule is y = 3x."],
      ["Using the rule", "Once k is known, substitute the new value of x. With y = 3x, x = 7 gives y = 21."]
    ],
    "direct-inverse-variation-2026": [
      ["Shape of the graphs", "A direct variation graph is a straight line through the origin. An inverse variation graph is a curve (a hyperbola) that gets closer to both axes without touching them."],
      ["Word problems", "Walking time is inversely proportional to speed. If a walk takes 4 hours at 5 km/h, then k = 20, so at 8 km/h the time is 20 ÷ 8 = 2.5 hours."],
      ["Checking the answer", "Put your rule back into the given information to check it, then use the rule to find the unknown value."]
    ],
    "maths-supp-25": [
      ["Gradient–intercept form", "y = mx + c, where m is the gradient and c is the y-intercept, the value of y where the line crosses the y-axis."],
      ["Equation through two points", "Find m = (y₂ − y₁)/(x₂ − x₁), then substitute one point to find c. Through (1, 3) and (3, 7), m = 2 and c = 1, so y = 2x + 1."],
      ["Checking a point on a line", "Substitute the point into the equation. The point lies on the line if both sides match. For (5, 11) on y = 2x + 1: 2(5) + 1 = 11, so it lies on the line."]
    ],
    "functions-inverse-2026": [
      ["Evaluating a function", "For f(x) = x² − 3x, f(4) = 16 − 12 = 4."],
      ["Solving f(x) = k", "For f(x) = 2x + 1, solving f(x) = 7 gives 2x + 1 = 7, so x = 3."],
      ["Restricting the domain", "f(x) = x² has no inverse over all real numbers. If the domain is restricted to x ≥ 0, the inverse is f⁻¹(x) = √x."]
    ],
    "maths-supp-20": [
      ["Domain", "The domain is the set of allowed inputs. A denominator cannot be zero, and the expression under a square root cannot be negative. For f(x) = 1/(x − 2), x cannot equal 2."],
      ["Range", "The range is the set of outputs the function can give. For f(x) = x², the range is all values y ≥ 0."],
      ["Reading domain and range from a graph", "Read the horizontal extent of the graph for the domain and the vertical extent for the range. Use arrows or open and closed circles to show where the graph continues or stops."]
    ],
    "maths-supp-30": [
      ["Perpendicular bisector", "Set the compass to more than half the length of the segment. Draw arcs above and below each end, then join the two points where the arcs cross."],
      ["Bisecting an angle", "From the vertex, draw an arc that cuts both arms. From those two points, draw equal arcs that cross inside the angle, then join the vertex to the crossing point."],
      ["Constructing 60°", "From a point A on a line, draw an arc of radius r that cuts the line at B. From B, draw another arc of radius r to cross the first arc at C. Joining A to C gives 60°."]
    ],
    "geometrical-loci-2026": [
      ["Closer to one point than another", "Points equidistant from A and B lie on the perpendicular bisector of AB. Shade the side of that line that contains the nearer point."],
      ["Marking the required point", "Where two loci meet, the point satisfies both conditions. Mark it clearly with a cross or a label."],
      ["Keeping construction arcs", "Leave every construction arc visible, since the method is part of the marks."]
    ],
    "maths-supp-22": [
      ["Finding an inverse", "Write y = f(x), swap x and y, then make y the subject. For f(x) = 2x + 3, x = 2y + 3 gives f⁻¹(x) = (x − 3)/2."],
      ["Checking an inverse", "Check that f(f⁻¹(x)) = x. For f(x) = 2x + 3: 2((x − 3)/2) + 3 = x, so the inverse is correct."],
      ["Graph of an inverse", "The graph of f⁻¹ is the reflection of the graph of f in the line y = x."]
    ],
    "maths-supp-10": [
      ["Meaning of inverse variation", "y varies inversely as x when y = k/x. The product xy is constant, so as x increases, y decreases."],
      ["Finding the constant", "If y = 6 when x = 4, then k = 24 and the rule is y = 24/x."],
      ["Using the rule", "If x doubles, y halves. With y = 24/x, x = 8 gives y = 3."]
    ],
    "maths-supp-11": [
      ["Joint variation", "z varies jointly as x and y when z = kxy. If z = 30 when x = 2 and y = 5, then k = 3, so z = 3xy."],
      ["Combined direct and inverse variation", "If y varies directly as x and inversely as z, write y = kx/z. Find k from the given values, then use it to find the unknown."],
      ["Partial variation", "y = c + kx, where c is a fixed constant. The graph is a straight line that does not pass through the origin."]
    ],
    "maths-supp-31": [
      ["Describing a locus", "Say what the points are and give the rule. For example, the points 3 cm from O form a circle of radius 3 cm with centre O."],
      ["Combining two loci", "Draw both loci and find where they cross. The points that meet both conditions are where the two loci intersect."],
      ["Region with an inequality", "Points less than 4 cm from A lie inside a circle of radius 4 cm with centre A. Shade the inside of the circle."]
    ],
    "matrices": [
      ["Order of a matrix", "The order is rows × columns. A matrix with 2 rows and 3 columns has order 2 × 3."],
      ["Identity matrix", "The 2 × 2 identity matrix is I = [[1, 0], [0, 1]]. Multiplying a 2 × 2 matrix A by I leaves A unchanged, so AI = IA = A."],
      ["Singular matrices", "If the determinant ad − bc is zero, the matrix has no inverse. For [[2, 4], [1, 2]], ad − bc = 4 − 4 = 0."]
    ],
    "maths-supp-18": [
      ["Meaning of modulus", "|x| is the distance of x from zero, so it is never negative. |−5| = 5 and |5| = 5."],
      ["Solving |x − a| = b", "If b > 0, then x − a = b or x − a = −b. For |x − 2| = 3, x = 5 or x = −1."],
      ["Inequalities with modulus", "|x| < 3 means −3 < x < 3. |x| > 3 means x < −3 or x > 3."]
    ],
    "polynomial-factor-theorem-2026": [
      ["Degree of a polynomial", "The degree is the highest power of x. A cubic has degree 3, so it has at most three real roots."],
      ["Factorising a cubic", "Once one factor (x − a) is found, divide the polynomial by it to get a quadratic, then factorise. For example, x³ − 6x² + 11x − 6 = (x − 1)(x − 2)(x − 3)."],
      ["Remainder with a linear divisor", "The remainder when p(x) is divided by ax + b is p(−b/a). For a divisor 2x − 1, the remainder is p(1/2)."]
    ],
    "probability-counting-principles-2026": [
      ["Fundamental counting principle", "If one choice has m options and a second has n options, the two together give m × n outcomes. Three shirts and four trousers give 3 × 4 = 12 outfits."],
      ["Arranging objects", "The number of ways to arrange n different objects in a line is n!. Four books can be arranged in 4! = 24 ways."],
      ["Tree diagrams", "Draw a branch for each outcome. Multiply the probabilities along a path to find the probability of that sequence of outcomes."]
    ],
    "quadratic-equations": [
      ["Completing the square", "x² + 6x + 1 = (x + 3)² − 8. So (x + 3)² = 8 and x = −3 ± 2√2."],
      ["Rearranging before solving", "Expand and collect all terms on one side first. For x(x − 3) = 4, write x² − 3x − 4 = 0, then (x − 4)(x + 1) = 0."],
      ["Checking the roots", "Substitute each answer into the original equation. If both sides match, the root is correct."]
    ],
    "maths-supp-28": [
      ["Shape of a quadratic graph", "y = ax² + bx + c is a parabola. It opens upwards when a > 0 and downwards when a < 0."],
      ["Turning point", "For y = x² − 4x + 1, the x-coordinate of the turning point is −b/(2a) = 4/2 = 2, and y = −3 there."],
      ["Line of symmetry", "The line of symmetry is the vertical line through the turning point, x = −b/(2a)."]
    ],
    "sequences-series-advanced-2026": [
      ["nth term of an AP", "Tn = a + (n − 1)d, where a is the first term and d is the common difference. For 3, 7, 11, ..., the 10th term is 3 + 9 × 4 = 39."],
      ["Sum of an AP", "Sn = n/2 × (2a + (n − 1)d), or Sn = n/2 × (a + l), where l is the last term. The sum of the first 10 terms of 3, 7, 11, ... is 5 × 42 = 210."],
      ["nth term of a GP", "Tn = arⁿ⁻¹, where r is the common ratio. For 2, 6, 18, ..., the 5th term is 2 × 3⁴ = 162."]
    ],
    "sequences-series": [
      ["Identifying an AP or GP", "Find the difference between consecutive terms for an AP, or the ratio of consecutive terms for a GP. For 5, 10, 20, the ratio is 2, so it is a GP."],
      ["Number of terms in an AP", "n = (l − a)/d + 1. For 5, 9, ..., 77, n = (77 − 5)/4 + 1 = 19 terms."],
      ["Sum of a GP", "Sn = a(rⁿ − 1)/(r − 1) when r > 1, or a(1 − rⁿ)/(1 − r) when r < 1. For 2, 6, 18, the sum of 3 terms is 2(27 − 1)/2 = 26."]
    ],
    "maths-supp-45": [
      ["Midpoints of classes", "Use the midpoint of each class as its value. The class 10–19 has midpoint (10 + 19)/2 = 14.5."],
      ["Estimating the mean", "Mean = Σ(f × x) ÷ Σf, where x is the class midpoint and f is the class frequency."],
      ["Interpreting the estimate", "The mean from grouped data is an estimate, because the exact values inside each class are not known."]
    ],
    "maths-supp-46": [
      ["Finding the quartiles", "Order the data. Q2 is the median. Q1 is the median of the lower half and Q3 is the median of the upper half."],
      ["Interquartile range", "IQR = Q3 − Q1. It measures the spread of the middle 50% of the data and is not affected by extreme values."],
      ["Quartiles from a cumulative frequency curve", "Find n/4, n/2 and 3n/4 on the cumulative frequency axis, move across to the curve, then down to read the quartile value."]
    ],
    "surds": [
      ["What counts as a surd", "A surd is the root of a whole number that cannot be simplified to a whole number, such as √2 or √7. √16 = 4 is not a surd."],
      ["Simplifying a surd", "Take out a square factor. √50 = √25 × √2 = 5√2."],
      ["Multiplying surds", "√a × √b = √(ab). For example, √3 × √12 = √36 = 6."]
    ],
    "surds-advanced-2026": [
      ["Expanding brackets with surds", "Multiply each term as usual, and remember that √3 × √3 = 3. So (2 + √3)(1 − √3) = 2 − 2√3 + √3 − 3 = −1 − √3."],
      ["Equating rational and surd parts", "If a + b√2 = 5 − √2, with a and b rational, then a = 5 and b = −1, because the whole-number parts and the surd parts must match."],
      ["Simplifying a fraction with surds", "Simplify the top and bottom first, then divide. (4 + √8)/2 = (4 + 2√2)/2 = 2 + √2."]
    ],
    "vectors": [
      ["Adding vectors head to tail", "Place the tail of the second vector at the head of the first. (3, 1) + (2, −4) = (5, −3)."],
      ["Parallel vectors", "Two vectors are parallel when one is a scalar multiple of the other. (2, 6) = 2(1, 3), so they are parallel."],
      ["Point dividing a line in a ratio", "If P divides AB in the ratio m : n, then OP = (n·OA + m·OB)/(m + n). For A(1, 2) and B(7, 8), the point dividing AB in the ratio 1 : 2 is (3, 4)."]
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
