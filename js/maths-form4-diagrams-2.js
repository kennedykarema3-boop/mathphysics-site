/* Diagrams and sketches for Mathematics Form 4 topics (set 2 of 2).
   Each diagram is added to its topic once; a diagram whose title already exists is skipped, so the script is safe to load twice. */
(function () {
  const DIAGRAMS = {
    "linear-programming-2026": [
      { title: "Bounded feasible region and objective line", caption: "Each constraint is a boundary line, and the feasible region is the set of points that satisfy all of them. A linear objective is maximised at a vertex: move a line of constant profit across the region until it just leaves it.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Quadrilateral feasible region with the objective line touching the vertex at (4, 4 over 3)" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="30" y1="190" x2="300" y2="190"/>
<line x1="40" y1="200" x2="40" y2="40"/>
<polygon points="40,190 220,190 220,150 40,70" fill="#5dade2" fill-opacity="0.35" stroke="#2471a3" stroke-width="2"/>
<line x1="40" y1="60" x2="300" y2="190" stroke="#c0392b" stroke-dasharray="5 3" stroke-width="1.5"/>
<circle cx="220" cy="150" r="3" fill="currentColor" stroke="none"/>
<circle cx="40" cy="70" r="3" fill="currentColor" stroke="none"/>
<text x="226" y="136" fill="currentColor" stroke="none" font-size="10">optimum (4, 4/3)</text>
<text x="56" y="150" fill="currentColor" stroke="none" font-size="10">feasible region</text>
<text x="150" y="176" fill="#c0392b" stroke="none" font-size="10">objective line</text>
<text x="130" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">2</text>
<text x="220" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">4</text>
<text x="34" y="130" fill="currentColor" stroke="none" text-anchor="end" font-size="10">2</text>
<text x="34" y="70" fill="currentColor" stroke="none" text-anchor="end" font-size="10">4</text>
</svg>` },
    ],
    "logarithmic-equations-2026": [
      { title: "Solving log base 2 of x = 3 from a graph", caption: "log_a x = y means the same as x = a^y. To solve log_2 x = 3, find where y = log_2 x meets the line y = 3, giving x = 2³ = 8. The curve passes through (1, 0) and gets close to the y-axis without touching it.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Graph of y equals log base 2 of x meeting the line y equals 3 at x equals 8" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="40" y1="190" x2="330" y2="190"/>
<line x1="50" y1="200" x2="50" y2="20"/>
<polyline points="80,190 95,173.6 110,162 140,145.6 170,134 230,117.6 290,106 320,101" stroke="#2471a3" stroke-width="2"/>
<line x1="50" y1="106" x2="290" y2="106" stroke="#c0392b" stroke-dasharray="4 3"/>
<line x1="290" y1="106" x2="290" y2="190" stroke="#c0392b" stroke-dasharray="4 3"/>
<circle cx="290" cy="106" r="3" fill="#c0392b" stroke="none"/>
<circle cx="80" cy="190" r="3" fill="currentColor" stroke="none"/>
<text x="56" y="100" fill="#c0392b" stroke="none" font-size="10">y = 3</text>
<text x="290" y="206" fill="#c0392b" stroke="none" text-anchor="middle" font-size="11">x = 8</text>
<text x="236" y="80" fill="#2471a3" stroke="none" font-size="11">y = log_2 x</text>
<text x="334" y="206" fill="currentColor" stroke="none" font-size="11">x</text>
</svg>` },
    ],
    "logarithmic-laws": [
      { title: "Logarithm curve as the reflection of an exponential", caption: "y = log_a x is the reflection of y = a^x in the line y = x. Each point (p, q) on y = a^x gives the point (q, p) on y = log_a x, so (2, 4) on y = 2^x corresponds to (4, 2) on y = log_2 x.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Curves y equals 2 to the power x and y equals log base 2 of x, mirror images in the dashed line y equals x" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="30" y1="200" x2="250" y2="200"/>
<line x1="40" y1="210" x2="40" y2="15"/>
<line x1="40" y1="200" x2="216" y2="24" stroke="#95a5a6" stroke-dasharray="4 3" stroke-width="1"/>
<polyline points="40,178 51,168.9 62,156 73,137.7 84,112 95,75.5 106,24" stroke="#2471a3" stroke-width="2"/>
<polyline points="62,200 73,187.1 84,178 106,165.1 128,156 172,143.1 216,134" stroke="#1e8449" stroke-width="2"/>
<circle cx="84" cy="112" r="3" fill="#2471a3" stroke="none"/>
<circle cx="128" cy="156" r="3" fill="#1e8449" stroke="none"/>
<text x="96" y="108" fill="#2471a3" stroke="none" font-size="10">(2, 4)</text>
<text x="134" y="170" fill="#1e8449" stroke="none" font-size="10">(4, 2)</text>
<text x="116" y="60" fill="#2471a3" stroke="none" font-size="11">y = 2^x</text>
<text x="150" y="128" fill="#1e8449" stroke="none" font-size="11">y = log_2 x</text>
<text x="222" y="28" fill="currentColor" stroke="none" font-size="10">y = x</text>
<text x="84" y="214" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">2</text>
<text x="128" y="214" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">4</text>
<text x="172" y="214" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">6</text>
<text x="216" y="214" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">8</text>
<text x="34" y="156" fill="currentColor" stroke="none" text-anchor="end" font-size="10">2</text>
<text x="34" y="112" fill="currentColor" stroke="none" text-anchor="end" font-size="10">4</text>
<text x="34" y="68" fill="currentColor" stroke="none" text-anchor="end" font-size="10">6</text>
<text x="34" y="24" fill="currentColor" stroke="none" text-anchor="end" font-size="10">8</text>
</svg>` },
    ],
    "matrices-advanced-2026": [
      { title: "Matrix mapping the unit square to a parallelogram", caption: "A 2 × 2 matrix maps the unit square to a parallelogram. The columns of M are the images of (1, 0) and (0, 1), and the determinant gives the area scale factor. Here det M = 2, so the area doubles.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Unit square mapped by a matrix to a parallelogram with vertices at (0, 0), (2, 0), (3, 1) and (1, 1)" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<polygon points="60,190 120,190 120,130 60,130" stroke-dasharray="4 3" stroke-width="1.2"/>
<polygon points="60,190 180,190 240,130 120,130" fill="#5dade2" fill-opacity="0.4" stroke="#2471a3" stroke-width="2"/>
<circle cx="180" cy="190" r="3" fill="#2471a3" stroke="none"/>
<circle cx="240" cy="130" r="3" fill="#2471a3" stroke="none"/>
<circle cx="120" cy="130" r="3" fill="#2471a3" stroke="none"/>
<text x="116" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">(1, 0)</text>
<text x="180" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">(2, 0)</text>
<text x="246" y="126" fill="currentColor" stroke="none" font-size="10">(3, 1)</text>
<text x="118" y="122" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">(1, 1)</text>
<text x="14" y="124" fill="currentColor" stroke="none" font-size="10">before</text>
<text x="246" y="160" fill="#2471a3" stroke="none" font-size="10">after</text>
<text x="20" y="30" fill="currentColor" stroke="none" font-size="12">M = [2 1 / 0 1]</text>
<text x="20" y="48" fill="currentColor" stroke="none" font-size="11">det M = 2: area scale factor 2</text>
</svg>` },
    ],
    "matrices-transformations": [
      { title: "Reflection in the x-axis", caption: "The matrix [1 0; 0 −1] reflects every point in the x-axis, so (x, y) maps to (x, −y). Each vertex of the triangle moves to the mirror image on the other side of the line y = 0, and the distances from the line stay the same.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Triangle ABC and its reflection A prime B prime C prime in the x-axis" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="40" y1="110" x2="320" y2="110" stroke="#95a5a6" stroke-dasharray="6 4" stroke-width="1"/>
<line x1="60" y1="20" x2="60" y2="200" stroke="#95a5a6" stroke-width="1"/>
<polygon points="105,85 195,85 150,35" fill="#5dade2" fill-opacity="0.3" stroke="#2471a3" stroke-width="2"/>
<polygon points="105,135 195,135 150,185" fill="none" stroke="#c0392b" stroke-width="2" stroke-dasharray="5 3"/>
<text x="92" y="80" fill="#2471a3" stroke="none" font-size="12">A</text>
<text x="200" y="80" fill="#2471a3" stroke="none" font-size="12">B</text>
<text x="156" y="30" fill="#2471a3" stroke="none" font-size="12">C</text>
<text x="88" y="150" fill="#c0392b" stroke="none" font-size="12">A′</text>
<text x="200" y="150" fill="#c0392b" stroke="none" font-size="12">B′</text>
<text x="156" y="192" fill="#c0392b" stroke="none" font-size="12">C′</text>
<text x="236" y="104" fill="currentColor" stroke="none" font-size="10">mirror line y = 0</text>
<text x="20" y="16" fill="currentColor" stroke="none" font-size="11">M = [1 0 / 0 −1]</text>
<text x="20" y="32" fill="currentColor" stroke="none" font-size="11">(x, y) → (x, −y)</text>
</svg>` },
    ],
    "probability": [
      { title: "Venn diagram for two overlapping events", caption: "In a Venn diagram the overlap A ∩ B is counted only once. So P(A or B) = P(A) + P(B) − P(A and B) when the events can happen together. The region outside both circles is the complement of A ∪ B.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Venn diagram with overlapping circles A and B inside the sample space S" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="20" y="30" width="320" height="170"/>
<circle cx="140" cy="115" r="68" fill="#2471a3" fill-opacity="0.2" stroke="#2471a3"/>
<circle cx="210" cy="115" r="68" fill="#c0392b" fill-opacity="0.2" stroke="#c0392b"/>
<text x="28" y="48" fill="currentColor" stroke="none" font-size="12">S</text>
<text x="96" y="96" fill="#2471a3" stroke="none" font-size="12">A</text>
<text x="254" y="96" fill="#c0392b" stroke="none" font-size="12">B</text>
<text x="175" y="118" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">A ∩ B</text>
<text x="330" y="184" fill="currentColor" stroke="none" text-anchor="end" font-size="10">neither</text>
<text x="20" y="216" fill="currentColor" stroke="none" font-size="10">P(A or B) = P(A) + P(B) − P(A and B)</text>
</svg>` },
    ],
    "probability-distributions-2026": [
      { title: "Probability distribution bar chart", caption: "The probabilities in a discrete distribution add up to 1. The expectation E(X) = Σ x × P(X = x) is the long-run average, and here E(X) = 2. The variance then measures how far the values spread around this mean.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Bar chart of a probability distribution for x equals 0 to 4 with the mean marked at x equals 2" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="40" y1="190" x2="330" y2="190"/>
<line x1="50" y1="190" x2="50" y2="40"/>
<rect x="62" y="160" width="36" height="30" fill="#5dade2" fill-opacity="0.5" stroke="#2471a3"/>
<rect x="117" y="130" width="36" height="60" fill="#5dade2" fill-opacity="0.5" stroke="#2471a3"/>
<rect x="172" y="70" width="36" height="120" fill="#5dade2" fill-opacity="0.5" stroke="#2471a3"/>
<rect x="227" y="130" width="36" height="60" fill="#5dade2" fill-opacity="0.5" stroke="#2471a3"/>
<rect x="282" y="160" width="36" height="30" fill="#5dade2" fill-opacity="0.5" stroke="#2471a3"/>
<text x="80" y="154" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">0.1</text>
<text x="135" y="124" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">0.2</text>
<text x="180" y="100" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">0.4</text>
<text x="245" y="124" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">0.2</text>
<text x="300" y="154" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">0.1</text>
<text x="80" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">0</text>
<text x="135" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">1</text>
<text x="190" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">2</text>
<text x="245" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">3</text>
<text x="300" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">4</text>
<line x1="190" y1="50" x2="190" y2="190" stroke="#c0392b" stroke-dasharray="4 3"/>
<text x="196" y="46" fill="#c0392b" stroke="none" font-size="10">E(X) = 2</text>
<text x="56" y="46" fill="currentColor" stroke="none" font-size="10">P(X = x)</text>
</svg>` },
    ],
    "quadratic-inequalities-2026": [
      { title: "Parabola below the x-axis between its roots", caption: "Sketch the parabola and find its roots. The inequality x² − x − 6 < 0 holds where the curve lies below the x-axis, between the roots, so −2 < x < 3. The parabola opens upwards because the coefficient of x² is positive.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Upward parabola with roots at x equals -2 and x equals 3, shaded below the x-axis between the roots" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="40" y1="110" x2="330" y2="110"/>
<line x1="170" y1="10" x2="170" y2="200"/>
<polygon points="130,110 150,122 170,128 190,128 210,122 230,110" fill="#5dade2" fill-opacity="0.4"/>
<polyline points="90,68 110,92 130,110 150,122 170,128 190,128 210,122 230,110 250,92 270,68 290,38" stroke="#2471a3" stroke-width="2"/>
<circle cx="130" cy="110" r="4" fill="currentColor" stroke="none"/>
<circle cx="230" cy="110" r="4" fill="currentColor" stroke="none"/>
<text x="130" y="100" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">−2</text>
<text x="230" y="100" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">3</text>
<text x="200" y="166" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">y &lt; 0 for −2 &lt; x &lt; 3</text>
<text x="326" y="104" fill="currentColor" stroke="none" text-anchor="end" font-size="11">x</text>
<text x="176" y="20" fill="currentColor" stroke="none" font-size="11">y</text>
</svg>` },
    ],
    "quadratic-inequalities": [
      { title: "Sign diagram on a number line", caption: "Mark the critical values where the expression equals zero, then test one value in each interval to find its sign. For (x + 2)(x − 3) > 0 the solution is x < −2 or x > 3. Use open circles for strict inequalities and closed circles for ≥ or ≤.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Number line with open circles at -2 and 3, shaded for x less than -2 and x greater than 3" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="20" y1="120" x2="340" y2="120"/>
<line x1="30" y1="120" x2="115" y2="120" stroke="#2471a3" stroke-width="5"/>
<line x1="245" y1="120" x2="330" y2="120" stroke="#2471a3" stroke-width="5"/>
<circle cx="120" cy="120" r="5"/>
<circle cx="240" cy="120" r="5"/>
<text x="120" y="142" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">−2</text>
<text x="240" y="142" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">3</text>
<text x="70" y="104" fill="#2471a3" stroke="none" text-anchor="middle" font-size="14">+</text>
<text x="180" y="104" fill="#c0392b" stroke="none" text-anchor="middle" font-size="14">−</text>
<text x="290" y="104" fill="#2471a3" stroke="none" text-anchor="middle" font-size="14">+</text>
<text x="200" y="40" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">(x + 2)(x − 3) &gt; 0</text>
<text x="200" y="186" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">x &lt; −2 or x &gt; 3</text>
</svg>` },
    ],
    "maths-supp-47": [
      { title: "Deviations from the mean", caption: "Each deviation x − x̄ shows how far a value lies from the mean. Squaring the deviations and taking their average gives the variance, and its square root is the standard deviation. Here the deviations are −4, −2, 0, 2 and 4.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Number line of five values with the mean at 6 and arrows showing the deviations from the mean" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="20" y1="120" x2="340" y2="120"/>
<line x1="180" y1="44" x2="180" y2="112" stroke="#c0392b" stroke-dasharray="4 3" stroke-width="1"/>
<text x="180" y="36" fill="#c0392b" stroke="none" text-anchor="middle" font-size="11">mean = 6</text>
<circle cx="80" cy="120" r="4" fill="currentColor" stroke="none"/>
<circle cx="130" cy="120" r="4" fill="currentColor" stroke="none"/>
<circle cx="180" cy="120" r="4" fill="#c0392b" stroke="none"/>
<circle cx="230" cy="120" r="4" fill="currentColor" stroke="none"/>
<circle cx="280" cy="120" r="4" fill="currentColor" stroke="none"/>
<text x="80" y="140" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">2</text>
<text x="130" y="140" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">4</text>
<text x="180" y="140" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">6</text>
<text x="230" y="140" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">8</text>
<text x="280" y="140" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">10</text>
<line x1="180" y1="160" x2="84" y2="160" stroke="#c0392b" stroke-width="2"/>
<polygon points="80,160 88,156 88,164" fill="#c0392b" stroke="none"/>
<line x1="180" y1="160" x2="276" y2="160" stroke="#c0392b" stroke-width="2"/>
<polygon points="280,160 272,156 272,164" fill="#c0392b" stroke="none"/>
<text x="130" y="156" fill="#c0392b" stroke="none" text-anchor="middle" font-size="10">−4</text>
<text x="230" y="156" fill="#c0392b" stroke="none" text-anchor="middle" font-size="10">+4</text>
<line x1="180" y1="186" x2="136" y2="186" stroke="#c0392b" stroke-width="1.5"/>
<polygon points="132,186 140,182 140,190" fill="#c0392b" stroke="none"/>
<line x1="180" y1="186" x2="224" y2="186" stroke="#c0392b" stroke-width="1.5"/>
<polygon points="228,186 220,182 220,190" fill="#c0392b" stroke="none"/>
<text x="158" y="200" fill="#c0392b" stroke="none" text-anchor="middle" font-size="10">−2</text>
<text x="202" y="200" fill="#c0392b" stroke="none" text-anchor="middle" font-size="10">+2</text>
<text x="20" y="214" fill="currentColor" stroke="none" font-size="10">deviations from the mean</text>
</svg>` },
    ],
    "trig-identities-equations": [
      { title: "Unit circle: cos θ and sin θ", caption: "On the unit circle, cos θ is the x-coordinate and sin θ the y-coordinate of the point at angle θ. A sine equation usually has two solutions in 0° to 360°, because the points at θ and 180° − θ share the same y-coordinate.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Unit circle with a point at 40 degrees showing cos theta along the x-axis and sin theta up the y-axis, and the reflected point at 140 degrees" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<circle cx="120" cy="110" r="80"/>
<line x1="30" y1="110" x2="330" y2="110"/>
<line x1="120" y1="20" x2="120" y2="200"/>
<path d="M145,110 A25,25 0 0 0 139.2,93.9" stroke-width="1"/>
<line x1="120" y1="110" x2="181" y2="59" stroke="#2471a3" stroke-width="2"/>
<line x1="181" y1="59" x2="181" y2="110" stroke="#c0392b" stroke-dasharray="3 3" stroke-width="1"/>
<line x1="120" y1="59" x2="181" y2="59" stroke="#1e8449" stroke-dasharray="3 3" stroke-width="1"/>
<line x1="120" y1="110" x2="181" y2="110" stroke="#c0392b" stroke-width="3"/>
<line x1="120" y1="110" x2="120" y2="59" stroke="#1e8449" stroke-width="3"/>
<circle cx="181" cy="59" r="3" fill="currentColor" stroke="none"/>
<circle cx="59" cy="59" r="3" fill="#95a5a6" stroke="none"/>
<text x="150" y="100" fill="currentColor" stroke="none" font-size="10">θ = 40°</text>
<text x="188" y="50" fill="currentColor" stroke="none" font-size="10">P(cos θ, sin θ)</text>
<text x="150" y="126" fill="#c0392b" stroke="none" font-size="11">cos θ</text>
<text x="84" y="88" fill="#1e8449" stroke="none" font-size="11">sin θ</text>
<text x="22" y="54" fill="currentColor" stroke="none" font-size="10">140°</text>
<text x="20" y="212" fill="currentColor" stroke="none" font-size="10">sin θ = 0.643 gives θ = 40° and 140°</text>
</svg>` },
    ],
  };

  Object.keys(DIAGRAMS).forEach(function (id) {
    const topic = TOPICS.find(function (t) { return t.id === id; });
    if (!topic) return;
    topic.diagrams = Array.isArray(topic.diagrams) ? topic.diagrams : [];
    DIAGRAMS[id].forEach(function (d) {
      if (!topic.diagrams.some(function (x) { return x.title === d.title; })) {
        topic.diagrams.push(d);
      }
    });
  });
})();
