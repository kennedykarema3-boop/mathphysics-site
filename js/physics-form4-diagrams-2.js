/* Diagrams and sketches for Physics Form 4 topics (set 2 of 3).
   Each diagram is added to its topic once; a diagram whose title already exists is skipped, so the script is safe to load twice. */
(function () {
  const DIAGRAMS = {
    "logic-gates-digital-electronics-2026": [
      { title: "AND, OR and NOT gate symbols", caption: "Inputs enter on the left and the output leaves on the right. The small circle on the NOT gate marks inversion. An AND gate gives output 1 only when both inputs are 1.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Circuit symbols for AND, OR and NOT logic gates" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M40,30 H80 A30,30 0 0 1 80,90 H40 Z"/>
<line x1="10" y1="45" x2="40" y2="45"/>
<line x1="10" y1="75" x2="40" y2="75"/>
<line x1="110" y1="60" x2="140" y2="60"/>
<text x="75" y="110" fill="currentColor" stroke="none" text-anchor="middle">AND</text>
<path d="M40,120 Q70,120 110,150 Q70,180 40,180 Q55,150 40,120 Z"/>
<line x1="10" y1="135" x2="46" y2="135"/>
<line x1="10" y1="165" x2="46" y2="165"/>
<line x1="110" y1="150" x2="140" y2="150"/>
<text x="75" y="200" fill="currentColor" stroke="none" text-anchor="middle">OR</text>
<path d="M180,40 L180,80 L210,60 Z"/>
<line x1="150" y1="60" x2="180" y2="60"/>
<circle cx="215" cy="60" r="4"/>
<line x1="219" y1="60" x2="250" y2="60"/>
<text x="215" y="100" fill="currentColor" stroke="none" text-anchor="middle">NOT</text>
</svg>` },
    ],
    "magnetism-electromagnetism": [
      { title: "Field pattern around a solenoid", caption: "Inside the coil the field is strong and nearly uniform, running from the south end to the north end. Outside, field lines return from N to S. An iron core makes the electromagnet stronger.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Magnetic field pattern around a current-carrying solenoid with N and S poles" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<ellipse cx="90" cy="110" rx="6" ry="32"/>
<ellipse cx="110" cy="110" rx="6" ry="32"/>
<ellipse cx="130" cy="110" rx="6" ry="32"/>
<ellipse cx="150" cy="110" rx="6" ry="32"/>
<ellipse cx="170" cy="110" rx="6" ry="32"/>
<ellipse cx="190" cy="110" rx="6" ry="32"/>
<ellipse cx="210" cy="110" rx="6" ry="32"/>
<ellipse cx="230" cy="110" rx="6" ry="32"/>
<path d="M244,104 C290,30 120,20 76,104"/>
<path d="M244,116 C290,190 120,200 76,116"/>
<line x1="76" y1="110" x2="232" y2="110" stroke="#2471a3" stroke-dasharray="4 3"/>
<polygon points="240,110 232,106 232,114" fill="#2471a3" stroke="none"/>
<text x="62" y="115" fill="#2471a3" stroke="none" font-weight="bold">S</text>
<text x="256" y="115" fill="#c0392b" stroke="none" font-weight="bold">N</text>
</svg>` },
    ],
    "nuclear-physics-2026": [
      { title: "Schematic nucleus of carbon-14", caption: "Carbon-14 has nucleon number A = 14 and proton number Z = 6, so it has 8 neutrons. Carbon-12 is an isotope with the same Z but fewer neutrons.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Schematic nucleus with six protons and eight neutrons" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<circle cx="84" cy="128" r="11" fill="#95a5a6" stroke="none"/>
<circle cx="122" cy="162" r="11" fill="#95a5a6" stroke="none"/>
<circle cx="150" cy="160" r="11" fill="#95a5a6" stroke="none"/>
<circle cx="170" cy="140" r="11" fill="#95a5a6" stroke="none"/>
<circle cx="178" cy="110" r="11" fill="#95a5a6" stroke="none"/>
<circle cx="164" cy="80" r="11" fill="#95a5a6" stroke="none"/>
<circle cx="134" cy="66" r="11" fill="#95a5a6" stroke="none"/>
<circle cx="104" cy="70" r="11" fill="#95a5a6" stroke="none"/>
<circle cx="100" cy="95" r="11" fill="#c0392b" stroke="none"/>
<circle cx="125" cy="88" r="11" fill="#c0392b" stroke="none"/>
<circle cx="150" cy="100" r="11" fill="#c0392b" stroke="none"/>
<circle cx="112" cy="120" r="11" fill="#c0392b" stroke="none"/>
<circle cx="138" cy="125" r="11" fill="#c0392b" stroke="none"/>
<circle cx="104" cy="145" r="11" fill="#c0392b" stroke="none"/>
<text x="235" y="84" fill="currentColor" stroke="none">A = 14 nucleons</text>
<text x="235" y="114" fill="#c0392b" stroke="none">Z = 6 protons</text>
<text x="235" y="144" fill="#7f8c8d" stroke="none">N = 8 neutrons</text>
</svg>` },
    ],
    "physics-supp-45": [
      { title: "Magnifying glass: object inside the focal length", caption: "When the object is closer to the lens than its focal length, the lens forms an upright, virtual and enlarged image on the same side as the object.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Ray diagram of a convex lens acting as a magnifying glass producing a virtual upright enlarged image" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="20" y1="110" x2="330" y2="110" stroke-dasharray="6 4" stroke-width="1"/>
<line x1="180" y1="40" x2="180" y2="180" stroke-width="2"/>
<polygon points="180,34 174,46 186,46" fill="currentColor" stroke="none"/>
<polygon points="180,186 174,174 186,174" fill="currentColor" stroke="none"/>
<text x="180" y="200" fill="currentColor" stroke="none" text-anchor="middle">lens</text>
<line x1="150" y1="110" x2="150" y2="70" stroke-width="2"/>
<polygon points="150,66 145,76 155,76" fill="currentColor" stroke="none"/>
<text x="104" y="66" fill="currentColor" stroke="none">object</text>
<line x1="150" y1="70" x2="180" y2="70" stroke="#c0392b"/>
<line x1="180" y1="70" x2="300" y2="150" stroke="#c0392b"/>
<line x1="120" y1="30" x2="180" y2="70" stroke="#c0392b" stroke-dasharray="4 3"/>
<line x1="150" y1="70" x2="180" y2="110" stroke="#2471a3"/>
<line x1="180" y1="110" x2="240" y2="190" stroke="#2471a3"/>
<line x1="120" y1="30" x2="180" y2="110" stroke="#2471a3" stroke-dasharray="4 3"/>
<line x1="120" y1="110" x2="120" y2="30" stroke="#1e8449" stroke-width="2.5"/>
<polygon points="120,26 115,36 125,36" fill="#1e8449" stroke="none"/>
<text x="62" y="22" fill="#1e8449" stroke="none">virtual image</text>
</svg>` },
    ],
    "physics-supp-46": [
      { title: "Refracting telescope", caption: "The objective (long focal length) forms a real image at its focal point. The eyepiece (short focal length) magnifies that image, giving a final image that is enlarged and inverted. The length of the telescope is about fo + fe.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Ray diagram of a refracting telescope with objective and eyepiece lenses" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="20" y1="110" x2="340" y2="110" stroke-dasharray="6 4" stroke-width="1"/>
<line x1="80" y1="40" x2="80" y2="180" stroke-width="2.5"/>
<text x="80" y="30" fill="currentColor" stroke="none" text-anchor="middle">Objective</text>
<line x1="280" y1="40" x2="280" y2="180" stroke-width="2.5"/>
<text x="280" y="30" fill="currentColor" stroke="none" text-anchor="middle">Eyepiece</text>
<line x1="20" y1="60" x2="80" y2="60" stroke="#c0392b"/>
<line x1="80" y1="60" x2="280" y2="171" stroke="#c0392b"/>
<line x1="280" y1="171" x2="340" y2="171" stroke="#c0392b"/>
<line x1="20" y1="160" x2="80" y2="160" stroke="#2471a3"/>
<line x1="80" y1="160" x2="280" y2="49" stroke="#2471a3"/>
<line x1="280" y1="49" x2="340" y2="49" stroke="#2471a3"/>
<circle cx="170" cy="110" r="2.5" fill="currentColor" stroke="none"/>
<text x="170" y="128" fill="currentColor" stroke="none" text-anchor="middle">F</text>
<text x="200" y="205" fill="currentColor" stroke="none" text-anchor="middle">Final image is inverted and enlarged</text>
</svg>` },
      { title: "Compound microscope: stages of the image", caption: "The objective forms a real, enlarged and inverted image close to the eyepiece. The eyepiece then magnifies that image to give a virtual final image. Total magnification = objective magnification × eyepiece magnification.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Flow diagram of a compound microscope from object to objective image to eyepiece image" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="10" y="70" width="70" height="70"/>
<text x="45" y="110" fill="currentColor" stroke="none" text-anchor="middle">Object</text>
<line x1="84" y1="105" x2="116" y2="105"/>
<polygon points="122,105 114,101 114,109" fill="currentColor" stroke="none"/>
<rect x="124" y="70" width="90" height="70"/>
<text x="169" y="98" fill="currentColor" stroke="none" text-anchor="middle">Objective</text>
<text x="169" y="115" fill="currentColor" stroke="none" text-anchor="middle">real</text>
<text x="169" y="129" fill="currentColor" stroke="none" text-anchor="middle">inverted</text>
<line x1="218" y1="105" x2="246" y2="105"/>
<polygon points="252,105 244,101 244,109" fill="currentColor" stroke="none"/>
<rect x="254" y="70" width="90" height="70"/>
<text x="299" y="98" fill="currentColor" stroke="none" text-anchor="middle">Eyepiece</text>
<text x="299" y="115" fill="currentColor" stroke="none" text-anchor="middle">virtual</text>
<text x="299" y="129" fill="currentColor" stroke="none" text-anchor="middle">magnified</text>
<text x="180" y="180" fill="currentColor" stroke="none" text-anchor="middle">Magnification = m objective × m eyepiece</text>
</svg>` },
    ],
    "photoelectric-effect": [
      { title: "Maximum kinetic energy against frequency", caption: "Electrons are emitted only above the threshold frequency f₀. The gradient of the straight line is Planck's constant h, and the threshold frequency gives the work function through φ = hf₀.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Graph of maximum kinetic energy of photoelectrons against frequency, a straight line starting at the threshold frequency" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="40" y1="20" x2="40" y2="190"/>
<line x1="40" y1="190" x2="330" y2="190"/>
<line x1="120" y1="190" x2="320" y2="40" stroke="#2471a3" stroke-width="2"/>
<circle cx="120" cy="190" r="3" fill="#c0392b" stroke="none"/>
<text x="120" y="208" fill="currentColor" stroke="none" text-anchor="middle">f₀</text>
<text x="330" y="206" fill="currentColor" stroke="none" text-anchor="end">frequency f</text>
<text x="44" y="16" fill="currentColor" stroke="none">KE max</text>
<text x="200" y="62" fill="#2471a3" stroke="none">gradient = h</text>
<text x="50" y="160" fill="currentColor" stroke="none" font-size="10">no electrons</text>
</svg>` },
    ],
    "projectile-motion-2026": [
      { title: "Path of a projectile", caption: "The horizontal velocity stays constant, while the vertical velocity falls to zero at the top and reverses on the way down. The time of flight depends only on the vertical motion.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Parabolic path of a projectile launched at an angle with range R marked" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="20" y1="180" x2="350" y2="180" stroke-dasharray="2 3" stroke-width="1"/>
<path d="M40,180 Q190,-60 340,180" stroke="#2471a3" stroke-width="2"/>
<line x1="40" y1="180" x2="72" y2="129" stroke="#c0392b" stroke-width="2"/>
<polygon points="72,129 71.2,137.9 64.4,133.7" fill="#c0392b" stroke="none"/>
<text x="60" y="168" fill="currentColor" stroke="none">θ</text>
<line x1="190" y1="60" x2="236" y2="60" stroke="#1e8449" stroke-dasharray="4 3"/>
<text x="240" y="64" fill="#1e8449" stroke="none">vₓ</text>
<text x="200" y="48" fill="currentColor" stroke="none" font-size="10">vᵧ = 0</text>
<line x1="40" y1="200" x2="340" y2="200"/>
<polygon points="40,200 48,196 48,204" fill="currentColor" stroke="none"/>
<polygon points="340,200 332,196 332,204" fill="currentColor" stroke="none"/>
<text x="190" y="216" fill="currentColor" stroke="none" text-anchor="middle">Range R</text>
</svg>` },
    ],
    "radioactivity": [
      { title: "Penetrating power of alpha, beta and gamma radiation", caption: "Alpha particles are stopped by a sheet of paper, beta particles by a few millimetres of aluminium, and gamma rays need thick lead or concrete to reduce them.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Alpha, beta and gamma radiation stopped by paper, aluminium and lead respectively" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="20" y="75" width="30" height="70"/>
<text x="35" y="113" fill="currentColor" stroke="none" text-anchor="middle" font-size="8">source</text>
<line x1="50" y1="95" x2="128" y2="95" stroke="#c0392b" stroke-width="2"/>
<line x1="50" y1="115" x2="198" y2="115" stroke="#2471a3" stroke-width="2"/>
<line x1="50" y1="135" x2="345" y2="135" stroke="#1e8449" stroke-width="2"/>
<text x="56" y="88" fill="#c0392b" stroke="none" font-size="10">alpha</text>
<text x="56" y="108" fill="#2471a3" stroke="none" font-size="10">beta</text>
<text x="56" y="128" fill="#1e8449" stroke="none" font-size="10">gamma</text>
<rect x="128" y="60" width="4" height="110" fill="#999" stroke="none"/>
<rect x="196" y="60" width="10" height="110" fill="#bdc3c7" stroke="none"/>
<rect x="266" y="60" width="24" height="110" fill="#555" stroke="none"/>
<text x="130" y="186" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">paper</text>
<text x="201" y="186" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">aluminium</text>
<text x="278" y="186" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">lead</text>
</svg>` },
    ],
    "radioactivity-half-life-2026": [
      { title: "Decay of an 80 g sample", caption: "Each half-life halves the mass: 80 g → 40 g → 20 g → 10 g. The curve gets ever closer to zero but never reaches it.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Exponential decay curve of mass against time showing half-lives" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="40" y1="20" x2="40" y2="190"/>
<line x1="40" y1="190" x2="340" y2="190"/>
<polyline points="40,30 120,110 200,150 280,170" stroke="#2471a3" stroke-width="2"/>
<line x1="40" y1="110" x2="120" y2="110" stroke-dasharray="4 3"/>
<line x1="120" y1="110" x2="120" y2="190" stroke-dasharray="4 3"/>
<line x1="40" y1="150" x2="200" y2="150" stroke-dasharray="4 3"/>
<line x1="200" y1="150" x2="200" y2="190" stroke-dasharray="4 3"/>
<line x1="40" y1="170" x2="280" y2="170" stroke-dasharray="4 3"/>
<line x1="280" y1="170" x2="280" y2="190" stroke-dasharray="4 3"/>
<text x="6" y="34" fill="currentColor" stroke="none" font-size="10">80</text>
<text x="6" y="114" fill="currentColor" stroke="none" font-size="10">40</text>
<text x="6" y="154" fill="currentColor" stroke="none" font-size="10">20</text>
<text x="6" y="174" fill="currentColor" stroke="none" font-size="10">10</text>
<text x="120" y="206" fill="currentColor" stroke="none" text-anchor="middle">1</text>
<text x="200" y="206" fill="currentColor" stroke="none" text-anchor="middle">2</text>
<text x="280" y="206" fill="currentColor" stroke="none" text-anchor="middle">3</text>
<text x="340" y="206" fill="currentColor" stroke="none" text-anchor="end">half-lives</text>
<text x="44" y="16" fill="currentColor" stroke="none">mass (g)</text>
</svg>` },
    ],
    "semiconductor-electronics-2026": [
      { title: "p–n junction under forward bias", caption: "In p-type material the mobile carriers are holes, and in n-type they are electrons. Forward bias pushes both towards the junction, narrowing the depletion region so that current flows.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Sketch of a p-n junction with holes in the p-type region, electrons in the n-type region and a depletion region between them" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="30" y="60" width="120" height="100" fill="#c0392b" stroke="none" opacity="0.25"/>
<rect x="190" y="60" width="120" height="100" fill="#2471a3" stroke="none" opacity="0.25"/>
<rect x="150" y="60" width="40" height="100" stroke-dasharray="4 3"/>
<text x="90" y="52" fill="currentColor" stroke="none" text-anchor="middle">p-type</text>
<text x="250" y="52" fill="currentColor" stroke="none" text-anchor="middle">n-type</text>
<text x="55" y="90" fill="#c0392b" stroke="none" font-size="14">+</text>
<text x="85" y="120" fill="#c0392b" stroke="none" font-size="14">+</text>
<text x="115" y="90" fill="#c0392b" stroke="none" font-size="14">+</text>
<text x="70" y="140" fill="#c0392b" stroke="none" font-size="14">+</text>
<text x="120" y="140" fill="#c0392b" stroke="none" font-size="14">+</text>
<text x="215" y="90" fill="#2471a3" stroke="none" font-size="14">−</text>
<text x="245" y="120" fill="#2471a3" stroke="none" font-size="14">−</text>
<text x="275" y="90" fill="#2471a3" stroke="none" font-size="14">−</text>
<text x="225" y="140" fill="#2471a3" stroke="none" font-size="14">−</text>
<text x="265" y="140" fill="#2471a3" stroke="none" font-size="14">−</text>
<text x="170" y="182" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">depletion region</text>
<text x="180" y="206" fill="currentColor" stroke="none" text-anchor="middle">Forward bias: conventional current flows from p to n</text>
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
