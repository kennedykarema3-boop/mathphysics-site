/* Extra subtopic notes for Mathematics topics in the late Form 2 and early Form 3 sections (batch 2 of 4).
   Each topic gets three more notes. A note is skipped if its heading already exists, so the script is safe to load twice. */
(function () {
  const NOTES = {
    "rates-compound-measures-2026": [
      ["Density as a rate", "Density = mass ÷ volume. An object of mass 20 g and volume 4 cm³ has density 5 g/cm³."],
      ["Units in compound measures", "Units combine: a speed in km/h multiplied by a time in hours gives a distance in km."],
      ["Average speed", "Average speed = total distance ÷ total time. It is not the average of the separate speeds."]
    ],
    "maths-supp-8": [
      ["Unit rate", "Divide the quantity by the number of units to find the rate per one unit. KSh 360 for 4 kg is KSh 90 per kg."],
      ["Comparing rates", "Find the unit rate for each option and compare them to decide which is better value."],
      ["Scaling a rate", "Multiply the unit rate by the number of units required to find the total cost or quantity."]
    ],
    "sets-venn-operations-2026": [
      ["Three-set Venn diagrams", "Start with the centre region, which is in all three sets, then work outwards using the totals given for each set."],
      ["Subsets", "A ⊆ B means every element of A is also in B. The empty set ∅ is a subset of every set."],
      ["Counting with a union formula", "Use n(A ∪ B) = n(A) + n(B) − n(A ∩ B) to count elements in a union."]
    ],
    "maths-supp-33": [
      ["Scale factor", "Scale factor k = new length ÷ original length. If k = 2.5 and the original length is 4 cm, the new length is 10 cm."],
      ["Area scale factor", "Areas scale by k². If lengths double, areas are multiplied by 4."],
      ["Volume scale factor", "Volumes scale by k³. If lengths double, volumes are multiplied by 8."]
    ],
    "similarity-scale-factors-2026": [
      ["Finding a missing side", "Set up a ratio of corresponding sides, then solve for the unknown side."],
      ["Similar triangles in practice", "Use similar triangles to estimate heights, such as a tree's height from the length of its shadow compared with a stick's shadow."],
      ["Checking similarity", "Two shapes are similar when corresponding angles are equal and corresponding sides are in the same ratio."]
    ],
    "simultaneous-equations": [
      ["Equations with fractions", "Clear the denominators first by multiplying each equation by the LCM, then solve as usual."],
      ["Word problems", "Define two variables, write two equations from the information, then solve them and check the answers in the context."],
      ["Choosing a method", "Use elimination when the coefficients match easily, and substitution when one variable is already the subject."]
    ],
    "maths-supp-14": [
      ["Writing in standard form", "Write a number as A × 10ⁿ, where 1 ≤ A < 10. For example, 4 500 000 = 4.5 × 10⁶."],
      ["Small numbers", "Numbers between 0 and 1 use negative powers. 0.000072 = 7.2 × 10⁻⁵."],
      ["Calculating with standard form", "Multiply or divide the front numbers and add or subtract the powers. (3 × 10⁴) × (2 × 10³) = 6 × 10⁷."]
    ],
    "statistics-data-presentation": [
      ["Stem-and-leaf diagrams", "Split each value into a stem and a leaf, list the stems in order, and write the leaves in ascending order."],
      ["Frequency polygons", "Plot each frequency at its class midpoint and join the points with straight lines."],
      ["Interpreting data", "Describe the shape and spread of the data, and compare averages, to draw conclusions."]
    ],
    "maths-supp-48": [
      ["Frequency density", "Frequency density = frequency ÷ class width. The height of each bar is the frequency density, so the area of each bar shows its frequency."],
      ["Unequal class widths", "Use frequency density on the vertical axis when the class widths differ."],
      ["Reading a histogram", "Find the area of a bar to get its frequency, and use the total area to find the total number of observations."]
    ],
    "maths-supp-38": [
      ["Surface area of a prism", "Add the areas of all faces. For a cuboid measuring 2 × 3 × 4, the surface area is 2(6 + 8 + 12) = 52 cm²."],
      ["Surface area of a cylinder", "Total surface area = 2πr² + 2πrh. The curved surface on its own is 2πrh."],
      ["Using a net", "Draw the net to see every face, and count each face exactly once."]
    ],
    "maths-supp-39": [
      ["Curved surface of a cone", "The curved surface area of a cone is πrl, where l is the slant height."],
      ["Finding the slant height", "Use Pythagoras to find l, where l² = r² + h²."],
      ["Surface area of a pyramid", "Add the area of the base to the areas of the triangular faces. For a square pyramid, add four triangles to the square base."]
    ],
    "maths-supp-44": [
      ["Scale factor and centre", "An enlargement needs a scale factor and a centre. Each image point is found by multiplying its distance from the centre by the scale factor."],
      ["Negative scale factor", "A negative scale factor enlarges the shape and rotates it by 180° about the centre."],
      ["Fractional scale factors", "A scale factor between 0 and 1 gives a reduction, so the image is closer to the centre."]
    ],
    "maths-supp-42": [
      ["Reflection in a line", "Each point is the same distance from the mirror line on the opposite side. Reflection in the y-axis maps (x, y) to (−x, y)."],
      ["Reflection in y = x", "Reflection in the line y = x swaps the coordinates, so (a, b) maps to (b, a)."],
      ["Describing a reflection", "Give the equation of the mirror line to describe the transformation fully."]
    ],
    "maths-supp-43": [
      ["Rotation about the origin", "A 90° anticlockwise rotation about the origin maps (x, y) to (−y, x)."],
      ["Describing a rotation", "Give the angle, the direction and the centre. Every point keeps its distance from the centre."],
      ["Direction matters", "A clockwise and an anticlockwise rotation of the same angle give different images, unless the angle is 180°."]
    ],
    "maths-supp-41": [
      ["Vector notation", "A translation vector (a, b) moves every point a units right and b units up. Negative values move left or down."],
      ["Translating a shape", "Add the vector to each vertex of the shape to find the image."],
      ["What stays the same", "A translation keeps size, shape and orientation unchanged."]
    ],
    "trigonometry-basics": [
      ["Checking the calculator mode", "Make sure the calculator is set to degrees before using sine, cosine or tangent for angles in degrees."],
      ["Using Pythagoras first", "If two sides of a right-angled triangle are known, find the third side with Pythagoras before using the trigonometric ratios."],
      ["Special angles", "sin 30° = 0.5, cos 60° = 0.5 and tan 45° = 1. These are useful for checking answers."]
    ],
    "maths-supp-40": [
      ["Splitting a solid", "Divide the solid into prisms, cylinders or cones, find the volume of each part, then add or subtract as required."],
      ["Hollow solids", "Subtract the inner volume from the outer volume to find the volume of the material, as for a pipe or a tube."],
      ["Shared dimensions", "When two parts of a solid share a dimension, use that dimension in both volume formulas."]
    ],
    "rates-work-and-mixtures-2026": [
      ["Work done per hour", "If a person completes a job in t hours, their work rate is 1/t of the job per hour."],
      ["Filling a tank", "When pipes work together, add their rates. A pipe filling at 1/4 of a tank per hour and another filling at 1/6 per hour together fill 5/12 of a tank per hour."],
      ["Concentration in mixtures", "Concentration = amount of substance ÷ total volume of the mixture. Use this to find the amount in a mixed solution."]
    ],
    "advanced-algebra-2026": [
      ["Expanding brackets", "Multiply each term in one bracket by each term in the other. (x + 3)(x − 2) = x² + x − 6."],
      ["Factorising trinomials", "For x² + bx + c, find two numbers that multiply to c and add to b. x² + 5x + 6 = (x + 2)(x + 3)."],
      ["Simplifying before substituting", "Collect like terms before multiplying or dividing, and check the result by substituting a simple value."]
    ],
    "maths-supp-16": [
      ["Simplifying", "Factorise the numerator and the denominator, then cancel common factors. (x² − 4)/(x + 2) = x − 2."],
      ["Adding and subtracting", "Use a common denominator. When the denominators share no factors, their product is a common denominator."],
      ["Restrictions", "The denominator cannot be zero, so state the values of x that are excluded."]
    ],
    "bearings-navigation-2026": [
      ["Bearings from north", "Measure clockwise from north. A bearing of 060° is between north-east and east."],
      ["Scale drawings of bearings", "Draw a north line at each point, measure the angles clockwise, and use the scale to find distances."],
      ["Non-right-angled triangles", "When the triangle formed by bearings is not right-angled, use the sine or cosine rule."]
    ],
    "circle-geometry": [
      ["Angle in a semicircle", "An angle in a semicircle is 90°. A diameter subtends a right angle at any point on the circle."],
      ["Chords and the centre", "The perpendicular from the centre to a chord bisects the chord."],
      ["Alternate segment theorem", "The angle between a tangent and a chord equals the angle in the alternate segment."]
    ],
    "maths-supp-35": [
      ["Angle at the centre", "The angle at the centre is twice the angle at the circumference subtended by the same arc."],
      ["Opposite angles in a cyclic quadrilateral", "Opposite angles of a cyclic quadrilateral add up to 180°."],
      ["Angles in the same segment", "Angles subtended by the same arc, in the same segment, are equal."]
    ],
    "maths-supp-36": [
      ["Tangent and radius", "A tangent meets the radius at the point of contact at 90°."],
      ["Two tangents from one point", "Tangents drawn from the same external point to a circle are equal in length."],
      ["A radius bisecting a chord", "A radius that bisects a chord is perpendicular to it."]
    ],
    "maths-supp-21": [
      ["Meaning of composition", "fg(x) means apply g first, then f. If f(x) = 2x and g(x) = x + 3, then fg(x) = 2(x + 3) = 2x + 6."],
      ["Evaluating composites", "Substitute the output of the inner function into the outer function. To find fg(2), first work out g(2)."],
      ["Order matters", "In general fg(x) and gf(x) are different, so keep the order of composition."]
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
