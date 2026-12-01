/* Diagrams and sketches for Mathematics Form 4 topics (set 1 of 2).
   Each diagram is added to its topic once; a diagram whose title already exists is skipped, so the script is safe to load twice. */
(function () {
  const DIAGRAMS = {
    "advanced-statistics-2026": [
      { title: "Cumulative frequency curve", caption: "Plot cumulative frequency against the upper class boundary and join the points with a smooth curve. Read the median at half the total frequency, and the quartiles at one quarter and three quarters of the total.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="S-shaped cumulative frequency curve with the median read from the curve" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="50" y1="190" x2="345" y2="190"/>
<line x1="50" y1="190" x2="50" y2="22"/>
<line x1="98" y1="190" x2="98" y2="194"/>
<line x1="146" y1="190" x2="146" y2="194"/>
<line x1="194" y1="190" x2="194" y2="194"/>
<line x1="242" y1="190" x2="242" y2="194"/>
<line x1="290" y1="190" x2="290" y2="194"/>
<line x1="338" y1="190" x2="338" y2="194"/>
<line x1="46" y1="150" x2="50" y2="150"/>
<line x1="46" y1="110" x2="50" y2="110"/>
<line x1="46" y1="70" x2="50" y2="70"/>
<line x1="46" y1="30" x2="50" y2="30"/>
<text x="98" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">10</text>
<text x="146" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">20</text>
<text x="194" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">30</text>
<text x="242" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">40</text>
<text x="290" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">50</text>
<text x="338" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">60</text>
<text x="44" y="154" fill="currentColor" stroke="none" text-anchor="end" font-size="10">20</text>
<text x="44" y="114" fill="currentColor" stroke="none" text-anchor="end" font-size="10">40</text>
<text x="44" y="74" fill="currentColor" stroke="none" text-anchor="end" font-size="10">60</text>
<text x="44" y="34" fill="currentColor" stroke="none" text-anchor="end" font-size="10">80</text>
<path d="M50,190 C84,186 112,160 146,150 C172,142 180,110 194,102 C214,90 222,72 242,66 C264,58 272,44 290,42 C312,40 326,32 338,30" stroke="#2471a3" stroke-width="2"/>
<line x1="50" y1="110" x2="186" y2="110" stroke="#c0392b" stroke-dasharray="4 3" stroke-width="1.2"/>
<line x1="186" y1="110" x2="186" y2="190" stroke="#c0392b" stroke-dasharray="4 3" stroke-width="1.2"/>
<text x="54" y="104" fill="#c0392b" stroke="none" font-size="10">half the total</text>
<text x="190" y="180" fill="#c0392b" stroke="none" font-size="10">median</text>
<text x="52" y="16" fill="currentColor" stroke="none" font-size="10">cumulative frequency</text>
<text x="340" y="216" fill="currentColor" stroke="none" text-anchor="end" font-size="10">upper class boundary</text>
</svg>` },
    ],
    "advanced-trigonometry-2026": [
      { title: "Labelled triangle for the sine and cosine rules", caption: "Label the side opposite each angle with the same letter in lower case: side a is opposite angle A, and so on. Use the sine rule when you know a pair of opposite side and angle, and the cosine rule for SAS or SSS triangles.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Triangle ABC with sides a, b and c opposite the angles A, B and C, with the sine and cosine rules written above" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<text x="10" y="20" fill="currentColor" stroke="none" font-size="11">Sine rule: a/sin A = b/sin B = c/sin C</text>
<text x="10" y="36" fill="currentColor" stroke="none" font-size="11">Cosine rule: a² = b² + c² − 2bc cos A</text>
<polygon points="60,180 300,180 200,50" fill="#5dade2" fill-opacity="0.2"/>
<circle cx="60" cy="180" r="2.5" fill="currentColor" stroke="none"/>
<circle cx="300" cy="180" r="2.5" fill="currentColor" stroke="none"/>
<circle cx="200" cy="50" r="2.5" fill="currentColor" stroke="none"/>
<text x="44" y="196" fill="currentColor" stroke="none" font-size="12">A</text>
<text x="306" y="196" fill="currentColor" stroke="none" font-size="12">B</text>
<text x="208" y="46" fill="currentColor" stroke="none" font-size="12">C</text>
<text x="268" y="112" fill="#c0392b" stroke="none" font-size="12">a</text>
<text x="112" y="112" fill="#2471a3" stroke="none" font-size="12">b</text>
<text x="176" y="200" fill="#1e8449" stroke="none" font-size="12">c</text>
</svg>` },
    ],
    "differentiation-applications-2026": [
      { title: "Maximum and minimum points", caption: "At a stationary point dy/dx = 0. If the gradient changes from positive to negative the point is a maximum; if it changes from negative to positive it is a minimum. For y = x³ − 3x² the maximum is at (0, 0) and the minimum at (2, −4).",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Cubic curve with a maximum at the origin and a minimum at (2, -4), with horizontal tangents at both points" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="40" y1="110" x2="340" y2="110"/>
<line x1="118" y1="10" x2="118" y2="200"/>
<line x1="60" y1="166" x2="320" y2="166" stroke="#95a5a6" stroke-dasharray="4 3" stroke-width="1"/>
<polyline points="60,166 88.9,122.3 117.8,110 146.7,118.8 175.6,138 204.5,157.3 233.3,166 262.2,153.8 291.1,110 320,24.3" stroke="#2471a3" stroke-width="2"/>
<circle cx="118" cy="110" r="4" fill="#c0392b" stroke="none"/>
<circle cx="233" cy="166" r="4" fill="#1e8449" stroke="none"/>
<text x="124" y="100" fill="#c0392b" stroke="none" font-size="10">maximum (0, 0)</text>
<text x="240" y="184" fill="#1e8449" stroke="none" font-size="10">minimum (2, −4)</text>
<text x="336" y="104" fill="currentColor" stroke="none" font-size="11" text-anchor="end">x</text>
<text x="122" y="18" fill="currentColor" stroke="none" font-size="11">y</text>
<text x="40" y="206" fill="currentColor" stroke="none" font-size="10">y = x³ − 3x²</text>
</svg>` },
    ],
    "integration-applications-2026": [
      { title: "Area under a curve as a definite integral", caption: "The definite integral of y with respect to x between x = a and x = b gives the area between the curve, the x-axis and the two lines. Areas below the x-axis count as negative, so split the integral at the axis when the curve crosses it.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Shaded area under a rising curve between x = a and x = b" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="40" y1="190" x2="330" y2="190"/>
<line x1="50" y1="200" x2="50" y2="60"/>
<polygon points="100,190 100,176 150,164 200,144 250,116 250,190" fill="#5dade2" fill-opacity="0.45" stroke="none"/>
<polyline points="50,180 100,176 150,164 200,144 250,116 300,80" stroke="#2471a3" stroke-width="2"/>
<line x1="100" y1="176" x2="100" y2="190" stroke="#c0392b" stroke-dasharray="3 3" stroke-width="1"/>
<line x1="250" y1="116" x2="250" y2="190" stroke="#c0392b" stroke-dasharray="3 3" stroke-width="1"/>
<text x="100" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">a</text>
<text x="250" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">b</text>
<text x="334" y="206" fill="currentColor" stroke="none" font-size="11">x</text>
<text x="40" y="58" fill="currentColor" stroke="none" font-size="11">y</text>
<text x="62" y="100" fill="currentColor" stroke="none" font-size="10">shaded area = ∫y dx</text>
</svg>` },
    ],
    "maths-supp-29": [
      { title: "Cubic curve with three intercepts", caption: "A cubic has at most two turning points and up to three x-intercepts. For y = x³ − x the roots are x = −1, 0 and 1, with a maximum between −1 and 0 and a minimum between 0 and 1.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Cubic curve y = x cubed minus x crossing the x-axis at -1, 0 and 1" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="30" y1="110" x2="340" y2="110"/>
<line x1="180" y1="15" x2="180" y2="205"/>
<polyline points="36,190.6 60,147.5 100,110 140,102.5 180,110 220,117.5 260,110 300,72.5 324,29.4" stroke="#2471a3" stroke-width="2"/>
<circle cx="100" cy="110" r="3" fill="currentColor" stroke="none"/>
<circle cx="180" cy="110" r="3" fill="currentColor" stroke="none"/>
<circle cx="260" cy="110" r="3" fill="currentColor" stroke="none"/>
<text x="100" y="126" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">−1</text>
<text x="172" y="126" fill="currentColor" stroke="none" text-anchor="end" font-size="10">0</text>
<text x="260" y="126" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">1</text>
<text x="196" y="40" fill="currentColor" stroke="none" font-size="11">y = x³ − x</text>
<text x="332" y="104" fill="currentColor" stroke="none" font-size="11" text-anchor="end">x</text>
<text x="186" y="22" fill="currentColor" stroke="none" font-size="11">y</text>
</svg>` },
      { title: "Reciprocal curve y = 1/x", caption: "The curve y = 1/x has two separate branches, one in each of the top-right and bottom-left regions. Both the x-axis and the y-axis are asymptotes: the graph gets close to them but never touches them.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Reciprocal curve y = 1 over x with two branches and asymptotes on the axes" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="30" y1="110" x2="340" y2="110"/>
<line x1="180" y1="15" x2="180" y2="205" stroke-dasharray="4 3" stroke-width="1"/>
<polyline points="190,30 193.3,50 200,70 210,83.3 220,90 240,96.7 260,100 300,103.3 340,105" stroke="#2471a3" stroke-width="2"/>
<polyline points="60,116.7 100,120 120,123.3 140,130 150,136.7 160,150 166.7,170 170,190" stroke="#2471a3" stroke-width="2"/>
<text x="240" y="64" fill="currentColor" stroke="none" font-size="11">y = 1/x</text>
<text x="332" y="104" fill="currentColor" stroke="none" font-size="11" text-anchor="end">x</text>
<text x="186" y="22" fill="currentColor" stroke="none" font-size="11">y</text>
</svg>` },
    ],
    "differentiation": [
      { title: "Gradient of a tangent from a chord", caption: "The gradient of the tangent at P is dy/dx at that point. The chord PQ has gradient Δy/Δx, and this gets closer to the tangent's gradient as Q moves towards P.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Curve with a tangent at P and a chord PQ drawn to a nearby point Q" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="40" y1="200" x2="330" y2="200"/>
<line x1="60" y1="210" x2="60" y2="50"/>
<polyline points="60,188 100,185 140,176 180,161 220,140 260,113 300,80" stroke="#2471a3" stroke-width="2"/>
<line x1="170" y1="170" x2="290" y2="98" stroke="#c0392b" stroke-width="1.5"/>
<line x1="220" y1="140" x2="260" y2="113" stroke="#1e8449" stroke-dasharray="4 3" stroke-width="1.5"/>
<circle cx="220" cy="140" r="3" fill="currentColor" stroke="none"/>
<circle cx="260" cy="113" r="3" fill="currentColor" stroke="none"/>
<text x="226" y="134" fill="currentColor" stroke="none" font-size="11">P</text>
<text x="266" y="108" fill="currentColor" stroke="none" font-size="11">Q</text>
<text x="236" y="92" fill="#c0392b" stroke="none" font-size="10">tangent</text>
<text x="246" y="152" fill="#1e8449" stroke="none" font-size="10">chord PQ</text>
<text x="334" y="214" fill="currentColor" stroke="none" font-size="11">x</text>
<text x="54" y="46" fill="currentColor" stroke="none" font-size="11">y</text>
</svg>` },
    ],
    "exponential-equations-2026": [
      { title: "Solving 2^x = 8 from a graph", caption: "To solve b^x = k, find where the curve y = b^x meets the horizontal line y = k, then read the x-value below. Here 2^x = 8 gives x = 3, because 2³ = 8.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Graph of y = 2 to the power x meeting the line y = 8 at x = 3" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="40" y1="190" x2="330" y2="190"/>
<line x1="50" y1="200" x2="50" y2="20"/>
<polyline points="50,182 75,178.7 100,174 125,167.4 150,158 175,144.7 200,126 225,99.6 250,62" stroke="#2471a3" stroke-width="2"/>
<line x1="50" y1="126" x2="200" y2="126" stroke="#c0392b" stroke-dasharray="4 3"/>
<line x1="200" y1="126" x2="200" y2="190" stroke="#c0392b" stroke-dasharray="4 3"/>
<circle cx="200" cy="126" r="3" fill="#c0392b" stroke="none"/>
<text x="56" y="120" fill="#c0392b" stroke="none" font-size="10">y = 8</text>
<text x="200" y="206" fill="#c0392b" stroke="none" text-anchor="middle" font-size="11">3</text>
<text x="120" y="60" fill="#2471a3" stroke="none" font-size="11">y = 2^x</text>
<text x="334" y="206" fill="currentColor" stroke="none" font-size="11">x</text>
</svg>` },
    ],
    "exponential-growth-decay": [
      { title: "Growth and decay curves", caption: "Exponential growth y = A e^(kt) with k > 0 rises faster and faster. Exponential decay with k < 0 falls towards zero but never reaches it. Both curves cross the y-axis at their starting value.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="One curve rising steeply for growth and one falling towards the axis for decay" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="40" y1="190" x2="330" y2="190"/>
<line x1="50" y1="200" x2="50" y2="20"/>
<polyline points="50,170 90,160 130,145 170,122.5 210,88.8 250,37.9" stroke="#1e8449" stroke-width="2"/>
<polyline points="50,30 90,110 130,150 170,170 210,180 250,185" stroke="#c0392b" stroke-width="2"/>
<text x="176" y="60" fill="#1e8449" stroke="none" font-size="11">growth</text>
<text x="240" y="166" fill="#c0392b" stroke="none" font-size="11">decay</text>
<text x="332" y="206" fill="currentColor" stroke="none" font-size="11">t</text>
<text x="42" y="24" fill="currentColor" stroke="none" font-size="11">y</text>
</svg>` },
    ],
    "grouped-data-statistics": [
      { title: "Histogram of grouped data", caption: "Bars of a histogram touch each other, and for equal class widths their heights are proportional to frequency. The midpoint of each class is used to estimate the mean: mean ≈ Σ(f × midpoint) ÷ Σf.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Histogram with four touching class bars and a dot marking the midpoint of each class" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="40" y1="190" x2="340" y2="190"/>
<line x1="50" y1="190" x2="50" y2="40"/>
<rect x="50" y="166" width="70" height="24" fill="#5dade2" fill-opacity="0.5"/>
<rect x="120" y="136" width="70" height="54" fill="#5dade2" fill-opacity="0.5"/>
<rect x="190" y="106" width="70" height="84" fill="#5dade2" fill-opacity="0.5"/>
<rect x="260" y="148" width="70" height="42" fill="#5dade2" fill-opacity="0.5"/>
<text x="85" y="160" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">4</text>
<text x="155" y="130" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">9</text>
<text x="225" y="100" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">14</text>
<text x="295" y="142" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">7</text>
<circle cx="85" cy="166" r="3" fill="#c0392b" stroke="none"/>
<circle cx="155" cy="136" r="3" fill="#c0392b" stroke="none"/>
<circle cx="225" cy="106" r="3" fill="#c0392b" stroke="none"/>
<circle cx="295" cy="148" r="3" fill="#c0392b" stroke="none"/>
<text x="50" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">0</text>
<text x="120" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">10</text>
<text x="190" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">20</text>
<text x="260" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">30</text>
<text x="330" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">40</text>
<text x="54" y="32" fill="currentColor" stroke="none" font-size="10">frequency</text>
<circle cx="150" cy="26" r="3" fill="#c0392b" stroke="none"/>
<text x="158" y="30" fill="currentColor" stroke="none" font-size="10">class midpoint</text>
<text x="340" y="216" fill="currentColor" stroke="none" text-anchor="end" font-size="10">class interval</text>
</svg>` },
    ],
    "integration-fundamentals": [
      { title: "Family of integral curves", caption: "Integration reverses differentiation. Each value of the constant C gives a curve shifted up or down. All these curves have the same gradient at each value of x, so the gradient shown at x = 1 is the same on every curve.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Three parallel curves of y equals x squared over 2 plus C, shifted vertically, with equal gradient segments at x equals 1" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="40" y1="190" x2="330" y2="190"/>
<line x1="110" y1="30" x2="110" y2="200"/>
<polyline points="60,137.5 85,143.1 110,145 135,143.1 160,137.5 185,128.1 210,115 235,98.1" stroke="#2471a3" stroke-width="2"/>
<polyline points="60,160 85,165.6 110,167.5 135,165.6 160,160 185,150.6 210,137.5 235,120.6" stroke="#2471a3" stroke-width="2"/>
<polyline points="60,182.5 85,188.1 110,190 135,188.1 160,182.5 185,173.1 210,160 235,143.1" stroke="#2471a3" stroke-width="2"/>
<line x1="150" y1="185.5" x2="170" y2="179.5" stroke="#c0392b" stroke-width="2.5"/>
<line x1="150" y1="163" x2="170" y2="157" stroke="#c0392b" stroke-width="2.5"/>
<line x1="150" y1="140.5" x2="170" y2="134.5" stroke="#c0392b" stroke-width="2.5"/>
<text x="240" y="101" fill="currentColor" stroke="none" font-size="10">C = 3</text>
<text x="240" y="124" fill="currentColor" stroke="none" font-size="10">C = 1.5</text>
<text x="240" y="146" fill="currentColor" stroke="none" font-size="10">C = 0</text>
<text x="118" y="60" fill="#c0392b" stroke="none" font-size="10">same gradient at x = 1</text>
<text x="334" y="206" fill="currentColor" stroke="none" font-size="11">x</text>
</svg>` },
    ],
    "linear-programming": [
      { title: "Feasible region and the optimum", caption: "Shade the region that satisfies every inequality. The optimum value of the objective lies at a vertex of the feasible region. Here P = 3x + 2y is largest at the vertex (2, 4).",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Shaded feasible region with a dashed objective line touching the vertex at (2, 4)" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="30" y1="190" x2="300" y2="190"/>
<line x1="40" y1="200" x2="40" y2="20"/>
<line x1="40" y1="30" x2="160" y2="190" stroke="#95a5a6" stroke-width="1"/>
<line x1="40" y1="70" x2="220" y2="190" stroke="#95a5a6" stroke-width="1"/>
<polygon points="40,190 160,190 100,110 40,70" fill="#5dade2" fill-opacity="0.35" stroke="#2471a3" stroke-width="2"/>
<line x1="40" y1="50" x2="180" y2="190" stroke="#c0392b" stroke-dasharray="5 3" stroke-width="1.5"/>
<circle cx="100" cy="110" r="3" fill="currentColor" stroke="none"/>
<circle cx="160" cy="190" r="3" fill="currentColor" stroke="none"/>
<circle cx="40" cy="70" r="3" fill="currentColor" stroke="none"/>
<text x="106" y="102" fill="currentColor" stroke="none" font-size="10">optimum (2, 4)</text>
<text x="50" y="150" fill="currentColor" stroke="none" font-size="10">feasible region</text>
<text x="120" y="30" fill="#c0392b" stroke="none" font-size="10">objective 3x + 2y = 14</text>
<text x="100" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">2</text>
<text x="160" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">4</text>
<text x="220" y="206" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">6</text>
<text x="34" y="150" fill="currentColor" stroke="none" text-anchor="end" font-size="10">2</text>
<text x="34" y="110" fill="currentColor" stroke="none" text-anchor="end" font-size="10">4</text>
<text x="34" y="70" fill="currentColor" stroke="none" text-anchor="end" font-size="10">6</text>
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
