/* Extra subtopic notes for Mathematics topics in the Form 1 and early Form 2 sections (batch 1 of 4).
   Each topic gets three more notes. A note is skipped if its heading already exists, so the script is safe to load twice. */
(function () {
  const NOTES = {
    "maths-supp-12": [
      ["Rounding to significant figures", "Count significant figures from the first non-zero digit. For example, 0.00470 has three significant figures."],
      ["Rounding to decimal places", "Look at the digit after the last required place. If it is 5 or more, round up; otherwise keep the digit as it is."],
      ["Estimating before calculating", "Round each number to one significant figure to estimate an answer, then compare it with the calculator result to catch slips."]
    ],
    "maths-supp-5": [
      ["Converting fractions to decimals", "Divide the numerator by the denominator. For example, 3 ÷ 8 = 0.375, which is a terminating decimal."],
      ["Recurring decimals", "A dot over a digit shows that it repeats. A fraction gives a terminating decimal when its denominator has only the factors 2 and 5."],
      ["Multiplying and dividing by powers of ten", "Move the decimal point right to multiply by 10, 100 or 1000, and left to divide by them."]
    ],
    "maths-supp-4": [
      ["Adding and subtracting fractions", "Write each fraction over a common denominator, usually the LCM of the denominators, then add or subtract the numerators."],
      ["Multiplying and dividing fractions", "Multiply the numerators and the denominators. To divide, multiply by the reciprocal of the second fraction."],
      ["Mixed numbers", "Convert a mixed number to an improper fraction before multiplying or dividing. For example, 2 1/3 = 7/3."]
    ],
    "map-scales-distance-2026": [
      ["Scale as a ratio", "A scale of 1:50 000 means 1 cm on the map represents 50 000 cm on the ground, which is 500 m."],
      ["Using a scale drawing", "Measure the distance on the drawing and multiply by the scale factor to find the real length."],
      ["Area on a map", "If lengths are scaled by 1:k, areas are scaled by 1:k². Multiply a map area by k² to find the real area."]
    ],
    "maths-supp-1": [
      ["Natural numbers and integers", "Natural numbers are 1, 2, 3 and so on. Integers add zero and the negative whole numbers: ..., −2, −1, 0, 1, 2, ..."],
      ["Rational and irrational numbers", "A rational number can be written as p/q, where p and q are integers and q is not zero. Numbers such as √2 and π cannot be written this way, so they are irrational."],
      ["Prime numbers and factors", "A prime number has exactly two factors, 1 and itself. Writing a number as a product of primes helps when finding the HCF and LCM."]
    ],
    "maths-supp-6": [
      ["Percentage of a quantity", "To find 15% of 240, multiply by 0.15: 0.15 × 240 = 36."],
      ["Percentage increase and decrease", "Multiply by (1 + r) for an increase of r%, or by (1 − r) for a decrease. A 10% increase is multiplied by 1.1."],
      ["Reverse percentages", "If a value is the result of a 20% increase, divide it by 1.2 to recover the original value."]
    ],
    "maths-supp-34": [
      ["Sum of interior angles", "For an n-sided polygon the interior angles add up to (n − 2) × 180°. A hexagon has interior angles totalling 720°."],
      ["Exterior angles", "The exterior angles of any convex polygon add up to 360°. In a regular polygon each exterior angle is 360° ÷ n."],
      ["Regular polygons", "Each interior angle of a regular polygon is 180° minus the exterior angle. In a regular octagon each interior angle is 135°."]
    ],
    "maths-supp-7": [
      ["Simplifying a ratio", "Divide each part by their common factor. The ratio 12 : 18 simplifies to 2 : 3."],
      ["Sharing in a ratio", "Add the ratio parts to get the total number of parts, find the value of one part, then multiply. Sharing 60 in the ratio 2 : 3 gives 24 and 36."],
      ["Direct proportion", "If y is directly proportional to x, then y ÷ x is constant. Doubling x doubles y."]
    ],
    "maths-supp-15": [
      ["Common factor", "Take out the highest common factor first. For example, 6x² + 9x = 3x(2x + 3)."],
      ["Difference of two squares", "a² − b² = (a − b)(a + b). For example, x² − 49 = (x − 7)(x + 7)."],
      ["Grouping in pairs", "Split a four-term expression into two pairs that each have a common factor. For example, ax + ay + bx + by = (a + b)(x + y)."]
    ],
    "maths-supp-37": [
      ["Arc length", "Arc length = (θ/360) × 2πr, where θ is the sector angle in degrees and r is the radius."],
      ["Sector area", "Sector area = (θ/360) × πr². For a 90° sector of radius 6 cm, the area is 9π cm²."],
      ["Perimeter of a sector", "The perimeter is the arc length plus two radii, because the two straight edges of a sector are radii."]
    ],
    "area-volume": [
      ["Composite shapes", "Split an irregular shape into rectangles, triangles or circles, find the area of each part, then add or subtract as the shape requires."],
      ["Units of area and volume", "Convert lengths to the same unit before finding areas or volumes. 1 m² = 10 000 cm² and 1 m³ = 1 000 000 cm³."],
      ["Choosing π in calculations", "Use the π key on the calculator, or leave π in the answer when the question asks for an exact value."]
    ],
    "maths-supp-13": [
      ["Measurement bounds", "A length given as 5 cm to the nearest centimetre lies in the interval 4.5 ≤ x < 5.5."],
      ["Bounds in calculations", "For a product of two lengths, use the lower bounds of both to find the lower bound of the answer, and the upper bounds for the upper bound."],
      ["Reporting an answer", "Give the bounds of the answer, not just the rounded value, when a question asks about accuracy."]
    ],
    "maths-supp-19": [
      ["Undoing operations", "Reverse the operations in the opposite order. For y = 3x + 2, subtract 2 and then divide by 3 to get x = (y − 2)/3."],
      ["Subject on both sides", "Collect every term containing the new subject on one side, factorise it out and divide. For example, ab + c = ad − e gives a = (c + e)/(d − b)."],
      ["Checking the rearrangement", "Substitute a simple value into both the original and the rearranged formula to check that they agree."]
    ],
    "commercial-arithmetic-2026": [
      ["Simple interest", "Interest I = P × r × t, where P is the principal, r is the rate per year as a decimal and t is the time in years."],
      ["Net pay and deductions", "Net pay is gross pay minus deductions. Work out each deduction as a percentage of the gross pay where the question gives one."],
      ["Currency conversion", "Multiply by the exchange rate to convert from the base currency. To convert back, divide by the rate."]
    ],
    "congruence-geometric-proof-2026": [
      ["Corresponding parts", "Congruent triangles have equal corresponding sides and angles. Name the vertices in matching order when you write the statement."],
      ["Using congruence in a proof", "State the congruence test, list the three pairs of equal parts with reasons, then conclude which other parts are equal."],
      ["Isosceles triangle property", "The base angles of an isosceles triangle are equal, which follows from congruence when the triangle is split along its axis of symmetry."]
    ],
    "maths-supp-32": [
      ["Congruence tests", "Two triangles are congruent if SSS, SAS, ASA or RHS holds. Check that the angle or side is the included one for SAS and ASA."],
      ["Matching vertices", "Write the vertices in corresponding order, such as ABC ≡ PQR, so the sides and angles line up correctly."],
      ["Proving a segment is equal", "Show that two triangles are congruent, then state that the corresponding sides are equal."]
    ],
    "maths-supp-24": [
      ["Gradient formula", "Gradient m = (y₂ − y₁)/(x₂ − x₁). Between (1, 2) and (5, 10) the gradient is 8/4 = 2."],
      ["Horizontal and vertical lines", "A horizontal line has gradient 0. A vertical line has no defined gradient."],
      ["Gradient as a rate", "On a distance–time graph the gradient is the speed. On a graph of cost against quantity it is the cost per unit."]
    ],
    "maths-supp-27": [
      ["Boundary lines", "Draw y = mx + c as a solid line for ≤ or ≥, and as a dashed line for < or >."],
      ["Shading the correct side", "Test a point that is not on the line, such as (0, 0). If it satisfies the inequality, shade its side."],
      ["Several inequalities", "The solution is the region where all the shaded areas overlap. Label that region clearly."]
    ],
    "indices-logarithms": [
      ["Standard form and indices", "Powers of ten express very large or small numbers. 3.2 × 10⁵ = 320 000 and 4 × 10⁻³ = 0.004."],
      ["Roots as fractional indices", "x^(1/n) is the nth root of x. For example, 8^(1/3) = 2 because 2³ = 8."],
      ["Logarithm to base 10", "log 1000 = 3 because 10³ = 1000. A logarithm answers the question: what power gives this number?"]
    ],
    "maths-supp-17": [
      ["Solving inequalities", "Solve as for an equation, but reverse the sign when multiplying or dividing by a negative number. For example, −2x > 6 gives x < −3."],
      ["Integer solutions", "List the integers that satisfy a compound inequality. For −1 ≤ x < 4 the integers are −1, 0, 1, 2 and 3."],
      ["Number line", "Use an open circle for < or >, and a closed circle for ≤ or ≥, then shade in the required direction."]
    ],
    "linear-inequalities-2026": [
      ["Compound inequalities", "Write a combined statement such as 2 < x ≤ 7 and solve both parts together."],
      ["Inequalities with fractions", "Multiply both sides by the denominator. Reverse the sign if the denominator is negative."],
      ["Words in inequalities", "Phrases such as at least, at most, more than and less than map to ≥, ≤, > and < respectively."]
    ],
    "mensuration-solids-2026": [
      ["Volume of a prism", "Volume = area of cross-section × length. A triangular prism with a cross-section of 6 cm² and length 10 cm has volume 60 cm³."],
      ["Cone and sphere formulas", "Volume of a cone = (1/3)πr²h. Volume of a sphere = (4/3)πr³."],
      ["Converting volume units", "Convert all measurements to one unit before calculating. For example, 1 litre = 1000 cm³."]
    ],
    "maths-supp-3": [
      ["Adding in another base", "Add digits as in base ten, but carry when the sum reaches the base. In base 5, 4 + 3 = 12 because 7 = 1 × 5 + 2."],
      ["Subtracting in another base", "Borrow a group of the base when a digit is too small. In base 2, 10 − 1 = 1."],
      ["Multiplying in another base", "Multiply as usual and carry in the given base. In base 4, 3 × 3 = 21 because 9 = 2 × 4 + 1."]
    ],
    "maths-supp-2": [
      ["Base ten to another base", "Divide repeatedly by the base and read the remainders from the bottom up. 13 in base 2 is 1101."],
      ["Another base to base ten", "Multiply each digit by the base raised to its place value, then add. 1101 in base 2 is 8 + 4 + 0 + 1 = 13."],
      ["Between two non-decimal bases", "Convert to base ten first, then convert from base ten to the target base."]
    ],
    "maths-supp-26": [
      ["Parallel lines", "Parallel lines have equal gradients. The lines y = 3x + 1 and y = 3x − 4 are parallel."],
      ["Perpendicular lines", "The product of perpendicular gradients is −1. If one gradient is 2, the perpendicular gradient is −1/2."],
      ["Equation of a perpendicular", "Find the perpendicular gradient, then substitute the given point into y − y₁ = m(x − x₁)."]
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
