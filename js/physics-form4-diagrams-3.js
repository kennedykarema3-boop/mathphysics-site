/* Diagrams and sketches for Physics Form 4 topics (set 3 of 3).
   Each diagram is added to its topic once; a diagram whose title already exists is skipped, so the script is safe to load twice. */
(function () {
  const DIAGRAMS = {
    "simple-harmonic-motion-2026": [
      { title: "Simple pendulum at one extreme of its swing", caption: "A simple pendulum swings about its equilibrium position, and the restoring force pulls the bob back towards it. For small swings the period is T = 2π√(L/g).",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Simple pendulum displaced from the vertical with the restoring force pointing back to equilibrium" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="180" y1="30" x2="180" y2="170" stroke-dasharray="4 4" stroke-width="1"/>
<circle cx="180" cy="170" r="10" stroke-dasharray="2 2" stroke-width="1"/>
<circle cx="180" cy="30" r="3" fill="currentColor" stroke="none"/>
<line x1="180" y1="30" x2="239" y2="157"/>
<circle cx="239" cy="157" r="10" fill="#2471a3" stroke="none" opacity="0.7"/>
<path d="M180,70 A40,40 0 0 0 196.9,66.3" stroke-width="1"/>
<text x="204" y="60" fill="currentColor" stroke="none">θ</text>
<line x1="229" y1="162" x2="204" y2="168" stroke="#c0392b" stroke-width="2"/>
<polygon points="198,169 205,165 204,172" fill="#c0392b" stroke="none"/>
<text x="250" y="184" fill="#c0392b" stroke="none">restoring force</text>
<text x="180" y="200" fill="currentColor" stroke="none" text-anchor="middle">equilibrium</text>
</svg>` },
    ],
    "physics-supp-39": [
      { title: "Second harmonic on a string fixed at both ends", caption: "Two loops fit on the string, so the wavelength equals the length L. Nodes stay still, and antinodes vibrate with maximum amplitude. The fundamental has λ = 2L.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Standing wave with two loops on a fixed string, showing nodes and antinodes" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="20" y1="30" x2="20" y2="190" stroke-width="3"/>
<line x1="340" y1="30" x2="340" y2="190" stroke-width="3"/>
<line x1="20" y1="110" x2="340" y2="110" stroke-dasharray="3 3" stroke-width="1"/>
<polyline points="20,110 60,152.4 100,170 140,152.4 180,110 220,67.6 260,50 300,67.6 340,110" stroke="#999" stroke-dasharray="2 3" stroke-width="1"/>
<polyline points="20,110 60,67.6 100,50 140,67.6 180,110 220,152.4 260,170 300,152.4 340,110" stroke="#2471a3" stroke-width="2"/>
<circle cx="180" cy="110" r="3" fill="currentColor" stroke="none"/>
<text x="180" y="128" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">node</text>
<text x="100" y="40" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">antinode</text>
<text x="260" y="200" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">antinode</text>
<text x="180" y="18" fill="currentColor" stroke="none" text-anchor="middle">λ = L</text>
</svg>` },
    ],
    "surface-tension-2026": [
      { title: "Molecules at a liquid surface", caption: "Molecules inside the liquid are pulled equally in all directions. Surface molecules are pulled inwards, so the surface behaves like a stretched skin. Surface tension is measured in N/m.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Sketch of molecules inside a liquid and at its surface, with inward forces on the surface molecules" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="20" y="110" width="320" height="90" fill="#5dade2" stroke="none" opacity="0.35"/>
<line x1="20" y1="110" x2="340" y2="110" stroke-width="1.5"/>
<circle cx="60" cy="70" r="4" fill="#999" stroke="none"/>
<circle cx="120" cy="60" r="4" fill="#999" stroke="none"/>
<circle cx="200" cy="72" r="4" fill="#999" stroke="none"/>
<circle cx="260" cy="58" r="4" fill="#999" stroke="none"/>
<circle cx="310" cy="80" r="4" fill="#999" stroke="none"/>
<circle cx="50" cy="122" r="7" fill="#2471a3" stroke="none"/>
<circle cx="90" cy="122" r="7" fill="#2471a3" stroke="none"/>
<circle cx="130" cy="122" r="7" fill="#2471a3" stroke="none"/>
<circle cx="170" cy="122" r="7" fill="#2471a3" stroke="none"/>
<circle cx="210" cy="122" r="7" fill="#2471a3" stroke="none"/>
<circle cx="250" cy="122" r="7" fill="#2471a3" stroke="none"/>
<circle cx="290" cy="122" r="7" fill="#2471a3" stroke="none"/>
<line x1="90" y1="131" x2="90" y2="138" stroke="#c0392b" stroke-width="2"/>
<polygon points="90,142 86,136 94,136" fill="#c0392b" stroke="none"/>
<line x1="170" y1="131" x2="170" y2="138" stroke="#c0392b" stroke-width="2"/>
<polygon points="170,142 166,136 174,136" fill="#c0392b" stroke="none"/>
<line x1="250" y1="131" x2="250" y2="138" stroke="#c0392b" stroke-width="2"/>
<polygon points="250,142 246,136 254,136" fill="#c0392b" stroke="none"/>
<circle cx="70" cy="165" r="7" fill="#2471a3" stroke="none"/>
<circle cx="110" cy="180" r="7" fill="#2471a3" stroke="none"/>
<circle cx="150" cy="165" r="7" fill="#2471a3" stroke="none"/>
<circle cx="190" cy="180" r="7" fill="#2471a3" stroke="none"/>
<circle cx="230" cy="165" r="7" fill="#2471a3" stroke="none"/>
<circle cx="270" cy="180" r="7" fill="#2471a3" stroke="none"/>
<text x="20" y="40" fill="currentColor" stroke="none">air</text>
<text x="20" y="214" fill="currentColor" stroke="none">liquid</text>
</svg>` },
    ],
    "physics-supp-13": [
      { title: "Velocity–time graph approaching terminal velocity", caption: "Acceleration falls as drag increases. When drag equals weight the net force is zero, and the speed levels off at the terminal velocity v_t.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Velocity against time curve levelling off at the terminal velocity" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="40" y1="20" x2="40" y2="190"/>
<line x1="40" y1="190" x2="340" y2="190"/>
<path d="M40,190 Q120,50 320,50" stroke="#2471a3" stroke-width="2"/>
<line x1="40" y1="50" x2="340" y2="50" stroke="#c0392b" stroke-dasharray="4 3"/>
<text x="330" y="44" fill="#c0392b" stroke="none" text-anchor="end">v_t</text>
<text x="44" y="16" fill="currentColor" stroke="none">speed</text>
<text x="340" y="206" fill="currentColor" stroke="none" text-anchor="end">time</text>
</svg>` },
    ],
    "physics-supp-44": [
      { title: "Total internal reflection at a glass–air boundary", caption: "When light travels from glass into air at an angle greater than the critical angle (about 42° for glass), all of it is reflected back into the glass.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Light ray inside glass reflected totally at the glass to air boundary" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="0" y="110" width="360" height="110" fill="#5dade2" stroke="none" opacity="0.3"/>
<line x1="20" y1="110" x2="340" y2="110" stroke-width="1.5"/>
<text x="20" y="30" fill="currentColor" stroke="none">air</text>
<text x="20" y="206" fill="currentColor" stroke="none">glass (denser)</text>
<line x1="180" y1="40" x2="180" y2="200" stroke-dasharray="4 3" stroke-width="1"/>
<text x="186" y="50" fill="currentColor" stroke="none" font-size="10">normal</text>
<line x1="110.7" y1="150" x2="180" y2="110" stroke="#c0392b" stroke-width="2"/>
<line x1="180" y1="110" x2="249.3" y2="150" stroke="#2471a3" stroke-width="2"/>
<polygon points="249.3,150 240.1,149.5 244.1,142.5" fill="#2471a3" stroke="none"/>
<text x="60" y="150" fill="#c0392b" stroke="none" font-size="10">incident ray</text>
<text x="200" y="164" fill="#2471a3" stroke="none" font-size="10">reflected</text>
<text x="200" y="176" fill="currentColor" stroke="none" font-size="10">total internal reflection</text>
</svg>` },
    ],
    "physics-supp-23": [
      { title: "Laminar flow between two walls", caption: "In laminar flow the layers slide smoothly past one another. Viscosity makes each layer drag on its neighbours, so the fluid moves fastest in the middle and slowest near the walls.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Laminar flow between two walls with arrows showing the fastest flow in the middle" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="20" y="30" width="320" height="10" fill="currentColor" stroke="none"/>
<rect x="20" y="180" width="320" height="10" fill="currentColor" stroke="none"/>
<line x1="40" y1="60" x2="200" y2="60" stroke="#2471a3"/>
<polygon points="200,60 192,56 192,64" fill="#2471a3" stroke="none"/>
<line x1="40" y1="85" x2="270" y2="85" stroke="#2471a3"/>
<polygon points="270,85 262,81 262,89" fill="#2471a3" stroke="none"/>
<line x1="40" y1="110" x2="320" y2="110" stroke="#2471a3" stroke-width="2"/>
<polygon points="320,110 312,106 312,114" fill="#2471a3" stroke="none"/>
<line x1="40" y1="135" x2="270" y2="135" stroke="#2471a3"/>
<polygon points="270,135 262,131 262,139" fill="#2471a3" stroke="none"/>
<line x1="40" y1="160" x2="200" y2="160" stroke="#2471a3"/>
<polygon points="200,160 192,156 192,164" fill="#2471a3" stroke="none"/>
<text x="180" y="208" fill="currentColor" stroke="none" text-anchor="middle">fastest in the middle, slowest at the walls</text>
</svg>` },
    ],
    "viscosity-terminal-velocity-2026": [
      { title: "Forces on a sphere at terminal velocity", caption: "At terminal velocity the weight W is balanced by the drag and the upthrust, so the net force is zero. For a small sphere the drag is F = 6πηrv.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Sphere falling through a fluid with weight down and drag and upthrust up, balanced at terminal velocity" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<circle cx="150" cy="110" r="20" fill="#95a5a6" stroke="none" opacity="0.6"/>
<line x1="150" y1="134" x2="150" y2="198" stroke="#c0392b" stroke-width="2.5"/>
<polygon points="150,206 144,194 156,194" fill="#c0392b" stroke="none"/>
<text x="162" y="202" fill="#c0392b" stroke="none">W = mg</text>
<line x1="150" y1="86" x2="150" y2="36" stroke="#2471a3" stroke-width="2.5"/>
<polygon points="150,28 144,40 156,40" fill="#2471a3" stroke="none"/>
<text x="162" y="36" fill="#2471a3" stroke="none">drag</text>
<line x1="190" y1="104" x2="190" y2="74" stroke="#1e8449" stroke-width="2.5"/>
<polygon points="190,66 184,78 196,78" fill="#1e8449" stroke="none"/>
<text x="200" y="76" fill="#1e8449" stroke="none">upthrust</text>
<text x="240" y="120" fill="currentColor" stroke="none">At terminal velocity:</text>
<text x="240" y="138" fill="currentColor" stroke="none">W = drag + upthrust</text>
</svg>` },
    ],
    "wave-interference-2026": [
      { title: "Two-source interference fringes", caption: "Two coherent sources give bright fringes where the waves arrive in phase (path difference nλ) and dark fringes where they arrive out of phase (path difference (n + ½)λ).",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Two coherent sources producing bright and dark fringes on a screen" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<circle cx="60" cy="80" r="4" fill="currentColor" stroke="none"/>
<circle cx="60" cy="140" r="4" fill="currentColor" stroke="none"/>
<text x="38" y="70" fill="currentColor" stroke="none" font-size="11">S₁</text>
<text x="38" y="158" fill="currentColor" stroke="none" font-size="11">S₂</text>
<line x1="64" y1="80" x2="262" y2="20" stroke-dasharray="3 3" stroke-width="1"/>
<line x1="64" y1="80" x2="262" y2="200" stroke-dasharray="3 3" stroke-width="1"/>
<line x1="64" y1="140" x2="262" y2="20" stroke-dasharray="3 3" stroke-width="1"/>
<line x1="64" y1="140" x2="262" y2="200" stroke-dasharray="3 3" stroke-width="1"/>
<rect x="262" y="20" width="34" height="180"/>
<rect x="262" y="20" width="34" height="36" fill="#f1c40f" stroke="none" opacity="0.8"/>
<rect x="262" y="92" width="34" height="36" fill="#f1c40f" stroke="none" opacity="0.8"/>
<rect x="262" y="164" width="34" height="36" fill="#f1c40f" stroke="none" opacity="0.8"/>
<text x="306" y="38" fill="currentColor" stroke="none" font-size="10">bright</text>
<text x="306" y="74" fill="currentColor" stroke="none" font-size="10">dark</text>
<text x="306" y="110" fill="currentColor" stroke="none" font-size="10">bright</text>
<text x="180" y="212" fill="currentColor" stroke="none" text-anchor="middle">Screen</text>
</svg>` },
    ],
    "x-rays": [
      { title: "X-ray tube", caption: "Electrons accelerated by a high voltage strike a metal target. Their sudden stop produces X-rays, which spread out from the target. A higher voltage gives more energetic X-rays.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Diagram of an X-ray tube with cathode, anode target, electron beam and X-rays leaving the target" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="60" y="70" width="200" height="80" rx="8"/>
<rect x="70" y="95" width="10" height="30" fill="currentColor" stroke="none"/>
<text x="75" y="60" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">cathode</text>
<rect x="230" y="78" width="10" height="64" fill="currentColor" stroke="none"/>
<text x="235" y="64" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">target</text>
<line x1="82" y1="110" x2="226" y2="110" stroke="#c0392b" stroke-dasharray="4 3" stroke-width="2"/>
<text x="130" y="102" fill="#c0392b" stroke="none" font-size="10">electrons</text>
<line x1="240" y1="110" x2="320" y2="50" stroke="#1e8449" stroke-width="2"/>
<line x1="240" y1="110" x2="330" y2="110" stroke="#1e8449" stroke-width="2"/>
<line x1="240" y1="110" x2="320" y2="170" stroke="#1e8449" stroke-width="2"/>
<text x="300" y="36" fill="#1e8449" stroke="none" text-anchor="middle" font-size="10">X-rays</text>
<text x="66" y="140" fill="currentColor" stroke="none" font-size="14">−</text>
<text x="246" y="150" fill="currentColor" stroke="none" font-size="14">+</text>
<text x="180" y="206" fill="currentColor" stroke="none" text-anchor="middle">High voltage between cathode and target</text>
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
