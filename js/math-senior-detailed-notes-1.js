/* Detailed Mathematics senior-school notes: first three units.
   Each subtopic is designed as an approximately 500-word teaching section.
   Numerical examples include method, substitution and final result. */
(function(){
"use strict";
if(typeof TOPICS==="undefined") return;
var lessons={
"senior-functions-mappings":[
{heading:"1. Relations, functions, domain and range",body:`A relation is any stated connection between elements of two sets. A function is a special relation in which every permitted input is assigned exactly one output. This “one output” condition is essential: an input cannot produce two different outputs under the same function rule. For example, y = 2x + 3 defines a function because choosing an x-value fixes one y-value. The relation x = y² is not a function of x if y is treated as the output, because x = 4 gives y = 2 and y = −2. When a question asks whether a relation is a function, check the uniqueness of the output for each input.

The domain is the set of all allowed input values. The range is the set of output values actually produced by the function. The codomain is the target set declared for the outputs; it may be larger than the range. For f(x) = x² with domain all real numbers, the range is y ≥ 0. If the domain is restricted to x ≥ 0, the range remains y ≥ 0, but the restriction changes whether an inverse can be defined as a function. Always read a domain restriction before evaluating or sketching a function.

Restrictions often arise from the algebraic form. A denominator must not be zero, so for f(x) = 1/(x−4), x ≠ 4. A real square root requires its radicand to be non-negative, so for g(x) = √(2x−6), 2x−6 ≥ 0 and therefore x ≥ 3. A logarithm requires a positive argument. State restrictions explicitly rather than silently ignoring forbidden values. In applied questions, the context can impose further restrictions: a length, time or number of people may not be negative.

Function notation f(a) means the output when the input is a. It does not mean f multiplied by a. If f(x) = 3x²−2x+1, then f(2) = 3(2)²−2(2)+1 = 12−4+1 = 9. For f(x+h), replace every x with the complete expression (x+h), using brackets: f(x+h) = 3(x+h)²−2(x+h)+1. Expanding carefully gives 3x²+6xh+3h²−2x−2h+1. Brackets prevent sign and substitution errors.

A graph provides a visual way to test a relation. A vertical line should meet the graph at no more than one point if the graph represents y as a function of x. Intercepts, turning points, asymptotes and end behaviour help describe the function. When drawing a graph, label axes, use a consistent scale, plot enough accurate points and join them with a curve that reflects the function's behaviour. Do not join points with arbitrary straight segments when the underlying relationship is curved.

Numerical practice: Let f(x) = 2x²−5x+4. Find f(−2). Substitute the entire input: f(−2) = 2(−2)²−5(−2)+4 = 8+10+4 = 22. If g(x)=1/(x+3), state the excluded input: x = −3, because it makes the denominator zero. If h(x)=√(5−x), find its real domain: 5−x ≥ 0, hence x ≤ 5. In examinations, show the substitution or inequality, not only the final answer.

Further examination practice should include interpreting a function from a table, a graph and an algebraic rule, because the same relationship may be presented in different forms. Translate between these representations rather than memorising one procedure. When a graph is supplied, read coordinates carefully and distinguish an approximate graphical value from an exact algebraic value. When a context is supplied, explain what the domain restriction means in that context. For instance, a time variable may be non-negative and a count may be a whole number. Write a final statement that answers the wording of the question.`},
{heading:"2. Composite functions and inverse functions",body:`A composite function is formed when the output of one function becomes the input of another. The notation (f∘g)(x), read “f composite g of x”, means f(g(x)). The function written closest to x is performed first. This order matters because composition is generally not commutative: f(g(x)) is usually different from g(f(x)). If f(x)=2x+1 and g(x)=x²−3, then f(g(x))=2(x²−3)+1=2x²−5. In the reverse order, g(f(x))=(2x+1)²−3=4x²+4x−2. The two expressions are not equal.

To evaluate a composite function, calculate the inside expression first and then apply the outside rule. Suppose f(x)=3x−4 and g(x)=x²+2. Then (f∘g)(2)=f(g(2)). First g(2)=2²+2=6. Next f(6)=3(6)−4=14. A frequent error is to substitute 2 directly into f and stop, forgetting that the composite function requires the intermediate output from g.

The domain of a composite function must allow both stages. For f(g(x)), x must belong to the domain of g, and g(x) must belong to the domain of f. For example, if g(x)=√(x−1) and f(u)=1/u, then f(g(x))=1/√(x−1). The square root requires x≥1, but the denominator cannot be zero, so x=1 is also excluded. The final domain is x>1. Check restrictions after composing; a restriction can be introduced by either function.

An inverse function reverses the action of a one-to-one function. If f maps x to y, its inverse maps y back to x. The notation is f⁻¹(x); it is not the reciprocal 1/f(x). To find an inverse, write y=f(x), interchange x and y, and solve the resulting equation for y. For f(x)=5x−7, write y=5x−7. Interchange: x=5y−7. Then 5y=x+7, giving f⁻¹(x)=(x+7)/5. Check by composition: f(f⁻¹(x))=5((x+7)/5)−7=x.

A function must be one-to-one on its stated domain to have an inverse that is itself a function. A horizontal line must not cut its graph more than once. The function f(x)=x² is not one-to-one over all real numbers because f(2)=f(−2)=4. Restricting the domain to x≥0 makes the inverse f⁻¹(x)=√x. The domain of the inverse equals the range of the original function, and its range equals the original domain. Their graphs are reflections in the line y=x.

Numerical practice: If f(x)=4x+9, find f⁻¹(x). Set y=4x+9, interchange to get x=4y+9, and solve: f⁻¹(x)=(x−9)/4. If p(x)=x+2 and q(x)=3x, calculate (q∘p)(5): p(5)=7, then q(7)=21. If r(x)=x² with x≥0, its inverse is √x, with inverse domain x≥0. In a structured answer, state any domain restriction and verify an inverse by composition when requested.

To check a composite result, choose a simple permitted input and evaluate the original nested expression directly. This independent check often reveals an incorrect order of operations. For inverse problems, also compare the domain and range: the inverse exchanges them. If the original function is restricted, carry that restriction into the inverse relationship. On a sketch, the line y=x is the mirror line, and corresponding points (a,b) and (b,a) should appear on opposite sides. In examination working, use clear brackets and state the interval on which the inverse is valid.

Check each calculated output by substituting it back into the defining rule. If a graph is involved, confirm that plotted points satisfy the equation and that the curve respects the domain. State whether endpoints are included when writing an interval.`}
],
"senior-polynomial-theory":[
{heading:"1. Polynomial structure, degree and evaluation",body:`A polynomial in x is an expression made from constants and non-negative integer powers of x, combined by addition or subtraction. A typical polynomial is P(x)=4x⁵−3x²+7x−9. Its terms are 4x⁵, −3x², 7x and −9. The coefficient is the numerical factor of a term, while the constant term has no x. The degree is the highest power with a non-zero coefficient; the degree of this example is five. Write polynomials in descending powers when arranging or comparing coefficients. Missing powers may be represented by zero coefficients, which helps prevent errors in long division.

A polynomial is not the same as every algebraic expression. Expressions containing x in a denominator, negative powers, fractional powers or x inside a variable exponent are not polynomials in x. For example, 3x²+1/x is not a polynomial because 1/x=x⁻¹. This distinction matters when applying the factor theorem, polynomial division and statements about end behaviour.

To evaluate P(a), replace every x with a, using brackets for negative values. If P(x)=2x³−5x+4, then P(−2)=2(−2)³−5(−2)+4=−16+10+4=−2. Parentheses are important because (−2)³ is −8, whereas −2³ is often interpreted as −(2³). Keep the order of operations clear and simplify powers before combining terms.

Polynomial addition and subtraction are performed by collecting like powers. For example, (3x²+2x−5)+(x²−7x+4)=4x²−5x−1. For subtraction, distribute the negative sign to every term in the second bracket: (3x²+2x−5)−(x²−7x+4)=2x²+9x−9. Multiplication uses the distributive law. In (x+3)(x−2), multiply each term in the first bracket by each term in the second: x²−2x+3x−6=x²+x−6.

Polynomial division follows the same logic as numerical long division. Divide the leading term of the dividend by the leading term of the divisor, multiply the divisor by that result, subtract, and repeat until the remainder has lower degree than the divisor. Keep zero coefficients for missing powers to align terms correctly. Synthetic division is a shorter method when dividing by a linear factor x−a, but the signs must be handled carefully.

A polynomial graph is continuous and has no sharp breaks, holes or vertical asymptotes. Its end behaviour depends on its degree and leading coefficient. An even-degree polynomial has both ends pointing in the same direction; an odd-degree polynomial has ends pointing in opposite directions. A positive leading coefficient determines whether the right-hand end rises or falls according to the degree. Roots are x-values where P(x)=0 and correspond to x-intercepts.

Numerical practice: For P(x)=x³−4x²+2x+5, calculate P(2)=8−16+4+5=1. For A(x)=2x²−3x+1 and B(x)=x²+5x−4, find A−B: x²−8x+5. Show brackets before removing them to avoid sign errors.

When solving an equation involving complex numbers, collect the real terms on one side and the coefficients of i on the other. Equality of complex numbers requires both resulting real equations to hold simultaneously. For example, if (a+2)+(b−1)i=5+3i, then a+2=5 and b−1=3, giving a=3 and b=4. This is a pair of ordinary simultaneous equations. Do not equate a real number to an imaginary term. A final answer should be written in standard form and simplified using i²=−1.

Where a problem combines two rules, write the intermediate result on a separate line before applying the next rule. This makes the order visible and gives a clear method mark even if a later arithmetic step is incorrect.`},
{heading:"2. Factor theorem, remainder theorem and roots",body:`The remainder theorem states that when a polynomial P(x) is divided by x−a, the remainder is P(a). This provides a fast way to find a remainder without carrying out full polynomial division. For example, when P(x)=x³−2x²+5x−1 is divided by x−2, the remainder is P(2)=8−8+10−1=9. The remainder is a constant because the divisor has degree one.

The factor theorem is a direct consequence: x−a is a factor of P(x) if and only if P(a)=0. To test whether x−3 is a factor, substitute x=3. If the result is zero, the factor is confirmed. If the result is non-zero, it is not a factor. Be careful with the sign: the factor x+3 is written as x−(−3), so test P(−3), not P(3).

Suppose P(x)=x³−4x²+x+6. Test x=2: P(2)=8−16+2+6=0, so x−2 is a factor. Divide P(x) by x−2 to obtain x²−2x−3. Factor the quadratic: x²−2x−3=(x−3)(x+1). Therefore P(x)=(x−2)(x−3)(x+1), and the roots are x=2, x=3 and x=−1. Always multiply the factors or substitute the roots back into the original polynomial to check the result.

The roots of a polynomial are values of x for which its value is zero. A polynomial of degree n has at most n distinct roots, although repeated roots are possible. A repeated factor such as (x−2)² indicates that x=2 is a root of multiplicity two. On the graph, a root with odd multiplicity usually crosses the x-axis; a root with even multiplicity usually touches the axis and turns back. The exact shape also depends on other factors and the leading coefficient.

For a quadratic ax²+bx+c with roots α and β, the sum of roots is α+β=−b/a and the product is αβ=c/a. These relationships can help form a quadratic equation from known roots or check a factorisation. For example, if the roots are 3 and −2, the monic quadratic is (x−3)(x+2)=x²−x−6. Its root sum is 1 and product is −6, matching −b/a=1 and c/a=−6.

A reliable examination method is to identify a likely integer root using factors of the constant term, test it with P(a), apply the factor theorem only after obtaining zero, divide to reduce the degree, and solve the remaining factor. Do not state a factor merely because it looks plausible. Show the substitution and the zero remainder as evidence.

Numerical practice: Let Q(x)=x³−3x²−4x+12. Test x=2: Q(2)=8−12−8+12=0, hence x−2 is a factor. Division gives x²−x−6=(x−3)(x+2). The full factorisation is (x−2)(x−3)(x+2), so the roots are 2, 3 and −2. For division by x+1, evaluate Q(−1); the remainder is Q(−1). Include the sign convention explicitly in your working.

When using the Argand plane, a correct diagram should show the real and imaginary axes, a labelled point, and the origin. Use the signs of the coordinates to determine the quadrant before calculating an argument. A calculator may return a reference angle that does not match the point's quadrant, so adjust it before giving the principal argument. For modulus questions, retain exact surds unless a decimal is requested. For locus questions, translate the modulus statement into a centre and radius, then identify whether the boundary or interior is included.`}
],
"senior-complex-numbers":[
{heading:"1. The imaginary unit and algebra of complex numbers",body:`A complex number has the form z=a+bi, where a and b are real numbers and i is the imaginary unit defined by i²=−1. The number a is the real part, written Re(z), and b is the imaginary part, written Im(z). The imaginary part is the coefficient of i, not the complete term bi. For example, if z=5−3i, then Re(z)=5 and Im(z)=−3. Two complex numbers are equal only when their real parts are equal and their imaginary coefficients are equal.

The powers of i repeat in a cycle of four: i⁰=1, i¹=i, i²=−1 and i³=−i; then i⁴=1 and the cycle repeats. To simplify a high power, divide the exponent by four and use the remainder. For example, i²³ has remainder three when 23 is divided by four, so i²³=i³=−i. This is more reliable than multiplying i repeatedly.

Addition and subtraction are performed by collecting real parts and imaginary parts separately. (3+2i)+(5−7i)=8−5i. For subtraction, (4+6i)−(1−3i)=4−1+6i+3i=3+9i. A common error is to subtract the imaginary coefficient incorrectly when the second number is in brackets. Distribute the minus sign to both parts.

Multiplication uses ordinary expansion, followed by replacement of i² with −1. For example, (2+3i)(4−i)=8−2i+12i−3i². Since i²=−1, this becomes 8+10i+3=11+10i. The result must be collected in standard form a+bi. Higher powers of i should always be reduced using the four-term cycle before final simplification.

Division is made easier by multiplying numerator and denominator by the conjugate of the denominator. The conjugate of a+bi is a−bi; the signs of the real and imaginary parts are not both changed. The product (a+bi)(a−bi)=a²+b² is real. For example, (3+2i)/(1−i) is multiplied top and bottom by (1+i): the numerator becomes (3+2i)(1+i)=1+5i, and the denominator is (1−i)(1+i)=2. Therefore the quotient is 1/2+(5/2)i.

Complex numbers are useful because some equations with no real roots have complex solutions. For x²+4=0, x²=−4, so x=±2i. The complex number system extends the real numbers while preserving familiar algebraic rules, provided i²=−1 is applied consistently.

Numerical practice: Simplify (4−i)+(−2+5i)=2+4i. Simplify (1+2i)(3+i)=3+i+6i+2i²=1+7i. Evaluate i¹⁴: 14 leaves remainder two on division by four, so i¹⁴=−1. In every answer, state the real and imaginary components clearly where asked.

Further examination practice should include interpreting a function from a table, a graph and an algebraic rule, because the same relationship may be presented in different forms. Translate between these representations rather than memorising one procedure. When a graph is supplied, read coordinates carefully and distinguish an approximate graphical value from an exact algebraic value. When a context is supplied, explain what the domain restriction means in that context. For instance, a time variable may be non-negative and a count may be a whole number. Write a final statement that answers the wording of the question.

For complex division, verify that the denominator after multiplication by the conjugate is real and non-zero. On the diagram, the modulus is a length and cannot be negative. Use these checks to detect sign and quadrant mistakes.`},
{heading:"2. Complex plane, conjugate, modulus and applications",body:`A complex number z=a+bi can be represented as a point (a,b) on the Argand diagram. The horizontal axis represents the real part and the vertical axis represents the imaginary part. Thus 3+2i is plotted at (3,2), while −2−i is plotted at (−2,−1). The axes should be labelled Re(z) and Im(z), and the point should be identified by its complex number. This geometric representation helps interpret modulus, argument, conjugation and transformations.

The modulus of z=a+bi is its distance from the origin: |z|=√(a²+b²). It is always non-negative. For z=3+4i, |z|=√(9+16)=5. The modulus is not the sum of the absolute values of a and b. It follows from Pythagoras' theorem because the real and imaginary components form perpendicular sides of a right-angled triangle.

The argument is the angle measured from the positive real axis to the line joining the origin to the point. It is commonly denoted arg(z). Use tan θ=b/a to obtain a reference angle, but identify the correct quadrant from the signs of a and b. For example, z=−1+√3 i lies in quadrant II. Its reference angle is 60°, so its principal argument is 120° (under the convention −180°<arg(z)≤180°). Always state the angle convention if the question requires it.

The conjugate z̄=a−bi is the reflection of z in the real axis on the Argand diagram. The product z z̄=(a+bi)(a−bi)=a²+b²=|z|². This identity is useful for division, finding moduli and simplifying expressions. If z=2−5i, then z̄=2+5i and z z̄=4+25=29. The conjugate changes the sign of the imaginary component only.

The modulus also gives a geometric interpretation of equations. |z−(a+bi)|=r describes a circle of radius r centred at (a,b), because z−(a+bi) represents the displacement from that centre. For example, |z−(2−i)|=3 is a circle centred at (2,−1) with radius 3. An equation such as |z|=4 describes a circle centred at the origin. Inequalities such as |z|<4 describe the interior of the circle, excluding the boundary.

Complex numbers can be written in polar form z=r(cos θ+i sin θ), where r=|z| and θ is an argument. This form is especially useful for multiplication and division: multiplying moduli multiplies lengths, while arguments add; dividing moduli divides lengths, while arguments subtract. For senior-school algebra, ensure that rectangular form a+bi and polar form are both interpreted correctly, and convert only when the question or method requires it.

Numerical practice: For z=−3+4i, calculate |z|=√(9+16)=5 and z̄=−3−4i. For z=1−i, its point is (1,−1), its modulus is √2 and its argument is −45°. For |z−(1+2i)|=5, state the centre as (1,2) and radius as 5. Include a labelled Argand diagram when a question asks for a geometric representation.

To check a composite result, choose a simple permitted input and evaluate the original nested expression directly. This independent check often reveals an incorrect order of operations. For inverse problems, also compare the domain and range: the inverse exchanges them. If the original function is restricted, carry that restriction into the inverse relationship. On a sketch, the line y=x is the mirror line, and corresponding points (a,b) and (b,a) should appear on opposite sides. In examination working, use clear brackets and state the interval on which the inverse is valid.`}
]
};
Object.keys(lessons).forEach(function(id){
var t=TOPICS.find(function(x){return x.id===id;});
if(t){t.learningUnit=t.learningUnit||{};t.learningUnit.detailedSubtopics=lessons[id];}
});
})();