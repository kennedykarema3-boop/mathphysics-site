/* Diagrams and sketches for Physics Form 4 topics (set 1 of 3, the first ten Form 4 topics in the list).
   Each diagram is added to its topic once; a diagram whose title already exists is skipped, so the script is safe to load twice. */
(function () {
  const DIAGRAMS = {
    "alternating-current-2026": [
      { title: "Sine wave of alternating voltage", caption: "The peak voltage is the maximum height of the wave. The RMS value is peak ÷ √2, about 0.71 of the peak, and gives the same heating effect as a steady d.c. voltage.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Sine wave of alternating voltage with peak and RMS levels marked" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="10" y1="110" x2="350" y2="110"/>
<line x1="10" y1="30" x2="350" y2="30" stroke="#c0392b" stroke-dasharray="4 3"/>
<line x1="10" y1="53" x2="350" y2="53" stroke="#2471a3" stroke-dasharray="4 3"/>
<polyline points="20,110 46.7,70 73.3,40.7 100,30 126.7,40.7 153.3,70 180,110 206.7,150 233.3,179.3 260,190 286.7,179.3 313.3,150 340,110" stroke-width="2"/>
<text x="250" y="24" fill="#c0392b" stroke="none">V peak</text>
<text x="250" y="48" fill="#2471a3" stroke="none">V rms</text>
<text x="312" y="128" fill="currentColor" stroke="none">time</text>
</svg>` },
    ],
    "capacitors": [
      { title: "Parallel-plate capacitor", caption: "Two parallel plates separated by a gap d store charge when connected to a supply. Capacitance C = ε₀A/d, and the charge stored is Q = CV.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Parallel plate capacitor with plate area A, separation d, charges plus Q and minus Q, and field lines" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="110" y="50" width="140" height="10" fill="currentColor" stroke="none"/>
<rect x="110" y="140" width="140" height="10" fill="currentColor" stroke="none"/>
<line x1="180" y1="62" x2="180" y2="128" stroke="#2471a3" stroke-dasharray="6 4"/>
<polygon points="180,138 174,126 186,126" fill="#2471a3" stroke="none"/>
<line x1="95" y1="50" x2="95" y2="150"/>
<line x1="89" y1="50" x2="101" y2="50"/>
<line x1="89" y1="150" x2="101" y2="150"/>
<text x="64" y="105" fill="currentColor" stroke="none">d</text>
<text x="262" y="58" fill="#c0392b" stroke="none">+Q</text>
<text x="262" y="158" fill="#2471a3" stroke="none">−Q</text>
<text x="180" y="200" fill="currentColor" stroke="none" text-anchor="middle">Plate area A</text>
</svg>` },
    ],
    "physics-supp-22": [
      { title: "Capillary rise and depression", caption: "A narrow tube dipped in water: water wets the glass and climbs up the tube. Mercury does not wet glass, so its level is pushed down. The height depends on the radius of the tube.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Water rising in a narrow tube and mercury falling in a narrow tube" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="80" y1="30" x2="80" y2="180"/>
<line x1="100" y1="30" x2="100" y2="180"/>
<rect x="82" y="90" width="16" height="70" fill="#5dade2" stroke="none" opacity="0.6"/>
<rect x="30" y="160" width="120" height="36" fill="#5dade2" stroke="none" opacity="0.5"/>
<text x="90" y="22" fill="currentColor" stroke="none" text-anchor="middle">Water rises</text>
<line x1="240" y1="30" x2="240" y2="190"/>
<line x1="260" y1="30" x2="260" y2="190"/>
<rect x="242" y="178" width="16" height="12" fill="#95a5a6" stroke="none"/>
<rect x="170" y="160" width="120" height="36" fill="#95a5a6" stroke="none" opacity="0.5"/>
<text x="250" y="22" fill="currentColor" stroke="none" text-anchor="middle">Mercury falls</text>
<text x="90" y="212" fill="currentColor" stroke="none" text-anchor="middle">Wets glass</text>
<text x="250" y="212" fill="currentColor" stroke="none" text-anchor="middle">Does not wet</text>
</svg>` },
    ],
    "cathode-ray-oscilloscope": [
      { title: "Cathode-ray tube and screen trace", caption: "Electrons from the gun travel to the screen. The Y-plates deflect the beam up and down to show voltage, while the time base sweeps it across to show time.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Cathode ray tube with electron gun, Y plates and an oscilloscope screen showing a sine trace" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M60,70 L220,40 L220,180 L60,150 Z"/>
<rect x="20" y="95" width="30" height="30"/>
<text x="35" y="84" fill="currentColor" stroke="none" text-anchor="middle">gun</text>
<line x1="50" y1="110" x2="210" y2="110" stroke="#c0392b" stroke-dasharray="3 3"/>
<line x1="222" y1="110" x2="248" y2="110" stroke="#c0392b" stroke-dasharray="3 3"/>
<line x1="128" y1="72" x2="128" y2="148"/>
<line x1="136" y1="72" x2="136" y2="148"/>
<text x="132" y="166" fill="currentColor" stroke="none" text-anchor="middle">Y plates</text>
<rect x="250" y="60" width="100" height="100"/>
<polyline points="255,110 266.25,88.8 277.5,80 288.75,88.8 300,110 311.25,131.2 322.5,140 333.75,131.2 345,110" stroke="#1e8449" stroke-width="2"/>
<text x="300" y="182" fill="currentColor" stroke="none" text-anchor="middle">screen trace</text>
</svg>` },
    ],
    "electrostatic-fields": [
      { title: "Field pattern between opposite charges", caption: "Field lines start on positive charges and end on negative charges. Their direction shows the force on a positive test charge, and their closeness shows how strong the field is.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Electric field lines between a positive and a negative point charge" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<circle cx="120" cy="110" r="12" fill="#c0392b" stroke="none"/>
<text x="120" y="115" fill="#fff" stroke="none" text-anchor="middle">+</text>
<circle cx="240" cy="110" r="12" fill="#2471a3" stroke="none"/>
<text x="240" y="115" fill="#fff" stroke="none" text-anchor="middle">−</text>
<path d="M132,110 L226,110"/>
<path d="M132,104 C170,50 200,50 226,104"/>
<path d="M132,116 C170,170 200,170 226,116"/>
<path d="M108,104 C80,50 40,50 30,104"/>
<path d="M108,116 C80,170 40,170 30,116"/>
<polygon points="226,110 218,106 218,114" fill="currentColor" stroke="none"/>
<text x="180" y="208" fill="currentColor" stroke="none" text-anchor="middle">Field points from + to −</text>
</svg>` },
    ],
    "electromagnetic-spectrum-applications-2026": [
      { title: "The electromagnetic spectrum in order", caption: "Radio waves have the longest wavelengths and gamma rays the shortest. Frequency and energy increase in the opposite direction, from radio to gamma rays.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Bands of the electromagnetic spectrum from radio to gamma rays" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="22" y1="55" x2="170" y2="55"/>
<polygon points="20,55 30,50 30,60" fill="currentColor" stroke="none"/>
<text x="95" y="44" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">Longer wavelength</text>
<line x1="190" y1="55" x2="338" y2="55"/>
<polygon points="340,55 330,50 330,60" fill="currentColor" stroke="none"/>
<text x="265" y="44" fill="currentColor" stroke="none" text-anchor="middle" font-size="10">Higher frequency</text>
<rect x="20" y="80" width="46" height="60" fill="#95a5a6" stroke="none"/>
<text x="43" y="115" fill="#fff" stroke="none" text-anchor="middle" font-size="10">Radio</text>
<rect x="66" y="80" width="46" height="60" fill="#7f8c8d" stroke="none"/>
<text x="89" y="115" fill="#fff" stroke="none" text-anchor="middle" font-size="10">Micro</text>
<rect x="112" y="80" width="46" height="60" fill="#c0392b" stroke="none"/>
<text x="135" y="115" fill="#fff" stroke="none" text-anchor="middle" font-size="10">IR</text>
<rect x="158" y="80" width="46" height="60" fill="#f39c12" stroke="none"/>
<text x="181" y="115" fill="#222" stroke="none" text-anchor="middle" font-size="10">Visible</text>
<rect x="204" y="80" width="46" height="60" fill="#8e44ad" stroke="none"/>
<text x="227" y="115" fill="#fff" stroke="none" text-anchor="middle" font-size="10">UV</text>
<rect x="250" y="80" width="46" height="60" fill="#2c3e50" stroke="none"/>
<text x="273" y="115" fill="#fff" stroke="none" text-anchor="middle" font-size="10">X-ray</text>
<rect x="296" y="80" width="46" height="60" fill="#1a1a2e" stroke="none"/>
<text x="319" y="115" fill="#fff" stroke="none" text-anchor="middle" font-size="10">γ-ray</text>
<text x="43" y="158" fill="currentColor" stroke="none" text-anchor="middle" font-size="8">&gt; 1 m</text>
<text x="89" y="158" fill="currentColor" stroke="none" text-anchor="middle" font-size="8">1 mm–1 m</text>
<text x="135" y="158" fill="currentColor" stroke="none" text-anchor="middle" font-size="8">700 nm–1 mm</text>
<text x="181" y="158" fill="currentColor" stroke="none" text-anchor="middle" font-size="8">400–700 nm</text>
<text x="227" y="158" fill="currentColor" stroke="none" text-anchor="middle" font-size="8">10–400 nm</text>
<text x="273" y="158" fill="currentColor" stroke="none" text-anchor="middle" font-size="8">0.01–10 nm</text>
<text x="319" y="158" fill="currentColor" stroke="none" text-anchor="middle" font-size="8">&lt; 0.01 nm</text>
</svg>` },
    ],
    "physics-supp-47": [
      { title: "Cell with internal resistance in a circuit", caption: "The EMF E drives the current round the circuit, but the internal resistance r is also in series with the load. The terminal voltage V = E − Ir is therefore less than E whenever current flows.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Circuit with a cell of EMF E and internal resistance r, a resistor R and an ammeter" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="60" y1="60" x2="60" y2="88"/>
<rect x="44" y="88" width="32" height="44"/>
<text x="60" y="114" fill="currentColor" stroke="none" text-anchor="middle">E, r</text>
<line x1="60" y1="132" x2="60" y2="160"/>
<line x1="60" y1="60" x2="160" y2="60"/>
<rect x="160" y="52" width="50" height="16"/>
<text x="185" y="46" fill="currentColor" stroke="none" text-anchor="middle">R</text>
<line x1="210" y1="60" x2="300" y2="60"/>
<line x1="300" y1="60" x2="300" y2="160"/>
<line x1="60" y1="160" x2="230" y2="160"/>
<line x1="250" y1="160" x2="300" y2="160"/>
<circle cx="240" cy="160" r="10"/>
<text x="240" y="164" fill="currentColor" stroke="none" text-anchor="middle">A</text>
<text x="312" y="115" fill="currentColor" stroke="none">I</text>
</svg>` },
    ],
    "emf-internal-resistance-2026": [
      { title: "Terminal voltage against current", caption: "The line starts at the EMF E when no current flows. Its gradient is −r, and it meets the current axis at the short-circuit current E/r.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Graph of terminal voltage against current, a straight line falling from E to zero at E over r" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="40" y1="20" x2="40" y2="190"/>
<line x1="40" y1="190" x2="330" y2="190"/>
<line x1="40" y1="40" x2="300" y2="190" stroke="#2471a3" stroke-width="2"/>
<circle cx="120" cy="86" r="3.5" fill="#c0392b" stroke="none"/>
<text x="130" y="78" fill="#c0392b" stroke="none">V = E − Ir</text>
<text x="32" y="44" fill="currentColor" stroke="none" text-anchor="end">E</text>
<text x="300" y="206" fill="currentColor" stroke="none" text-anchor="middle">E/r</text>
<text x="334" y="194" fill="currentColor" stroke="none">I</text>
<text x="44" y="16" fill="currentColor" stroke="none">V</text>
</svg>` },
    ],
    "electromagnetic-force": [
      { title: "Force on a current-carrying conductor", caption: "With current out of the page and the field pointing from N to S, the conductor is pushed upwards. Fleming's left-hand rule gives the direction, and F = BIL gives the size.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Conductor carrying current out of the page between north and south poles, with an upward force" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="20" y="60" width="90" height="100" fill="#c0392b" stroke="none" opacity="0.7"/>
<text x="65" y="116" fill="#fff" stroke="none" text-anchor="middle" font-size="16">N</text>
<rect x="250" y="60" width="90" height="100" fill="#2471a3" stroke="none" opacity="0.7"/>
<text x="295" y="116" fill="#fff" stroke="none" text-anchor="middle" font-size="16">S</text>
<line x1="112" y1="90" x2="240" y2="90"/>
<line x1="112" y1="110" x2="240" y2="110"/>
<line x1="112" y1="130" x2="240" y2="130"/>
<polygon points="246,90 238,86 238,94" fill="currentColor" stroke="none"/>
<polygon points="246,110 238,106 238,114" fill="currentColor" stroke="none"/>
<polygon points="246,130 238,126 238,134" fill="currentColor" stroke="none"/>
<circle cx="180" cy="110" r="8"/>
<circle cx="180" cy="110" r="2.5" fill="currentColor" stroke="none"/>
<line x1="180" y1="101" x2="180" y2="44" stroke="#1e8449" stroke-width="2.5"/>
<polygon points="180,36 174,48 186,48" fill="#1e8449" stroke="none"/>
<text x="192" y="44" fill="#1e8449" stroke="none">F</text>
<text x="180" y="200" fill="currentColor" stroke="none" text-anchor="middle">Current out of the page</text>
</svg>` },
    ],
    "gravitation-orbits-2026": [
      { title: "Satellite in a circular orbit", caption: "Gravity pulls the satellite towards the centre of the planet. This force is the centripetal force that keeps the satellite moving in a circle at constant speed.",
        svg: `<svg viewBox="0 0 360 220" role="img" aria-label="Satellite in circular orbit around a planet with gravity towards the centre and velocity along the orbit" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" font-size="12" fill="none" stroke="currentColor" stroke-width="1.5">
<circle cx="180" cy="110" r="80" stroke-dasharray="4 4"/>
<circle cx="180" cy="110" r="22" fill="#2471a3" stroke="none" opacity="0.6"/>
<text x="180" y="114" fill="#fff" stroke="none" text-anchor="middle" font-size="11">planet</text>
<line x1="180" y1="110" x2="260" y2="110" stroke-dasharray="2 3"/>
<circle cx="260" cy="110" r="6" fill="currentColor" stroke="none"/>
<line x1="252" y1="110" x2="208" y2="110" stroke="#c0392b" stroke-width="2"/>
<polygon points="206,110 214,106 214,114" fill="#c0392b" stroke="none"/>
<text x="222" y="102" fill="#c0392b" stroke="none">F</text>
<line x1="260" y1="102" x2="260" y2="50" stroke="#1e8449" stroke-width="2"/>
<polygon points="260,44 254,56 266,56" fill="#1e8449" stroke="none"/>
<text x="268" y="50" fill="#1e8449" stroke="none">v</text>
<text x="222" y="126" fill="currentColor" stroke="none">r</text>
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
