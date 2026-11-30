/* Extra subtopic notes for Physics topics in the Form 1 and first part of the Form 2 sections (batch 1 of 4).
   Each topic gets three more notes. A note is skipped if its heading already exists, so the script is safe to load twice. */
(function () {
  const NOTES = {
    "physics-supp-20": [
      ["Density formula", "Density = mass ÷ volume, measured in g/cm³ or kg/m³. A block of mass 240 g and volume 80 cm³ has density 3 g/cm³."],
      ["Relative density", "Relative density = density of a substance ÷ density of water. It has no units. Aluminium has relative density 2.7, since its density is 2.7 g/cm³."],
      ["Converting density units", "1 g/cm³ = 1000 kg/m³, because 1 cm³ = 10⁻⁶ m³ and 1 g = 10⁻³ kg."]
    ],
    "density-relative-density-2026": [
      ["Irregular solids by displacement", "Find the volume of an irregular solid by lowering it into an overflow (eureka) can or a measuring cylinder. The volume of water displaced equals the volume of the solid."],
      ["Finding mass from density", "Mass = density × volume. A liquid of density 0.8 g/cm³ and volume 500 cm³ has mass 400 g."],
      ["Comparing densities", "A denser substance has more mass in the same volume. An object denser than the liquid it is placed in sinks."]
    ],
    "physics-supp-5": [
      ["Distance and displacement", "Distance is the total path length and is a scalar. Displacement is the straight-line change in position, with direction, and is a vector. A runner who completes one lap of a 400 m track has covered 400 m but has a displacement of zero."],
      ["Calculating speed", "Speed = distance ÷ time. A car that travels 120 m in 15 s has a speed of 8 m/s."],
      ["Average speed for a journey", "Average speed = total distance ÷ total time. It is not the average of the separate speeds."]
    ],
    "physics-supp-3": [
      ["Random and systematic errors", "Random errors vary unpredictably and can be reduced by repeating readings. Systematic errors shift every reading in the same direction, such as a zero error on a ruler."],
      ["Percentage uncertainty", "Percentage uncertainty = (uncertainty ÷ reading) × 100%. A reading of 50 cm ± 0.5 cm has an uncertainty of 1%."],
      ["Averaging repeated readings", "Averaging several readings reduces the effect of random errors. It does not remove systematic errors."]
    ],
    "measurement-errors-2026": [
      ["Zero error", "An instrument with a zero error gives a non-zero reading when the true value is zero. A micrometer that reads +0.02 mm when closed has a zero error of +0.02 mm, so subtract 0.02 mm from each reading."],
      ["Accuracy and precision", "Precise readings lie close together. Accurate readings lie close to the true value. Readings can be precise but not accurate, for example when there is a systematic error."],
      ["Parallax error", "Parallax error happens when the eye is not level with the scale. Read the scale with the eye directly in line with the mark."]
    ],
    "physics-supp-2": [
      ["Resolution", "Resolution is the smallest change an instrument can detect. A ruler marked in millimetres has a resolution of 1 mm."],
      ["Choosing an instrument", "A micrometer screw gauge, with a resolution of 0.01 mm, measures small thicknesses more accurately than a ruler."],
      ["Measuring a small distance", "Measure many items together and divide, such as the thickness of 50 sheets of paper, to find the thickness of one sheet more accurately."]
    ],
    "physics-supp-1": [
      ["Base quantities and units", "Length is in metres (m), mass in kilograms (kg), time in seconds (s), temperature in kelvin (K) and electric current in amperes (A)."],
      ["Prefixes", "1 km = 1000 m, 1 cm = 0.01 m and 1 mm = 0.001 m. Converting every quantity to base units before calculating avoids errors."],
      ["Derived units", "Speed is measured in m/s. Force is measured in newtons (N), where 1 N = 1 kg m/s²."]
    ],
    "physics-supp-21": [
      ["Atmospheric pressure at sea level", "Atmospheric pressure at sea level is about 101 000 Pa, which is equal to about 760 mm of mercury."],
      ["Mercury barometer", "A mercury barometer balances atmospheric pressure against a column of mercury. The height of the column is about 760 mm at sea level."],
      ["Pressure falls with height", "Atmospheric pressure decreases as altitude increases, because there is less air above the point."]
    ],
    "calorimetry-specific-heat-2026": [
      ["Electrical heating method", "Electrical energy E = VIt is supplied to the substance, and E = mcΔθ. So c = VIt ÷ (mΔθ). For 2 kg of water warmed by 10 °C with 84 000 J of energy, c = 4200 J/(kg °C)."],
      ["Water's high specific heat capacity", "Water has a high specific heat capacity, about 4200 J/(kg °C). This is why water is used in cooling systems and why coastal areas have milder temperatures."],
      ["Heat lost to the surroundings", "Heat escapes to the surroundings during an experiment. Insulation and a lid reduce this loss, so the calculated value is closer to the true value."]
    ],
    "physics-supp-16": [
      ["Centre of gravity", "The centre of gravity is the point where the whole weight of an object appears to act."],
      ["Stability and the base", "An object is stable when a vertical line from its centre of gravity falls within its base. A wider base and a lower centre of gravity increase stability."],
      ["Toppling", "An object topples when the vertical line through its centre of gravity falls outside its base. Tilting it beyond that point makes it fall over."]
    ],
    "physics-supp-28": [
      ["Conduction", "Conduction transfers thermal energy through a solid. Particles vibrate and pass energy to neighbouring particles, but the material itself does not move along."],
      ["Good and poor conductors", "Metals are good conductors because free electrons carry energy quickly. Wood, plastic and air are poor conductors, or insulators."],
      ["Factors affecting conduction", "The rate of conduction increases with a larger area and a greater temperature difference. It decreases with greater thickness."]
    ],
    "physics-supp-29": [
      ["Convection currents", "A heated fluid expands, becomes less dense and rises. Cooler, denser fluid sinks to take its place, creating a convection current."],
      ["Convection needs a fluid", "Convection happens only in liquids and gases, because their particles can move freely. It does not occur in solids."],
      ["Everyday examples", "Sea and land breezes, the circulation of water in a heated pan and warm air rising from a radiator are all examples of convection."]
    ],
    "current-electricity": [
      ["Connecting meters", "An ammeter is connected in series with the component it measures. A voltmeter is connected in parallel across the component."],
      ["Reading an ohmic graph", "For a metallic conductor at constant temperature, the graph of V against I is a straight line through the origin. Its gradient is the resistance."],
      ["Charge and current", "Current I = Q ÷ t. A charge of 6 C passing in 3 s is a current of 2 A."]
    ],
    "physics-supp-7": [
      ["Horizontal sections", "A horizontal section on a distance–time graph shows that the object is at rest."],
      ["Steeper slopes", "A steeper slope on a distance–time graph means a greater speed, because the gradient equals the speed."],
      ["Downward slopes", "A line sloping downwards means the object is returning towards its starting point."]
    ],
    "physics-supp-48": [
      ["Resistivity formula", "R = ρL/A, where ρ is the resistivity, L is the length and A is the cross-sectional area. Resistivity is measured in Ω m."],
      ["Length and area", "Doubling the length of a wire doubles its resistance. Doubling its cross-sectional area halves its resistance."],
      ["Resistance of a wire", "A wire of length 2 m, area 0.5 × 10⁻⁶ m² and resistivity 1.1 × 10⁻⁶ Ω m has a resistance of 4.4 Ω."]
    ],
    "physics-supp-31": [
      ["Evaporation at any temperature", "Evaporation happens at the surface of a liquid at any temperature. Only particles with enough energy escape."],
      ["Cooling by evaporation", "The fastest particles escape, so the average energy of the particles left behind falls, and the liquid cools."],
      ["Boiling and evaporation compared", "Boiling happens throughout the liquid at a fixed boiling point. Evaporation happens only at the surface, at any temperature below boiling."]
    ],
    "fluid-pressure-2026": [
      ["Pressure formula", "Pressure = force ÷ area, measured in pascals (Pa), where 1 Pa = 1 N/m²."],
      ["Pressure at equal depth", "In a liquid, all points at the same depth have the same pressure, whatever the shape of the container."],
      ["Worked example", "The pressure at a depth of 2 m in water is P = hρg = 2 × 1000 × 10 = 20 000 Pa, using g = 10 N/kg."]
    ],
    "physics-supp-10": [
      ["Free fall", "A freely falling object is acted on only by its weight, ignoring air resistance. Near Earth's surface, g ≈ 10 m/s²."],
      ["Distance fallen from rest", "For an object dropped from rest, s = ½gt². After 2 s, s = ½ × 10 × 2² = 20 m."],
      ["Weight and mass", "Weight W = mg is measured in newtons. A 5 kg mass has a weight of 50 N on Earth, using g = 10 N/kg."]
    ],
    "physics-supp-12": [
      ["What friction does", "Friction is a force that opposes motion between surfaces in contact. It acts along the surfaces."],
      ["Drag", "Drag is a resistance force from a fluid. It increases as speed increases."],
      ["Reducing or increasing friction", "Lubricants, smooth surfaces and ball bearings reduce friction. Tyre treads and rough shoe soles increase it."]
    ],
    "friction-inclined-planes-2026": [
      ["Weight components on a slope", "On a slope at angle θ, the component of weight along the slope is mg sin θ, and the component perpendicular to it is mg cos θ."],
      ["Friction at rest on a slope", "An object at rest on a slope has friction equal to mg sin θ, acting up the slope."],
      ["Kinetic friction", "Kinetic friction, acting on a moving object, is usually less than limiting friction."]
    ],
    "physics-supp-24": [
      ["Heat and temperature", "Temperature measures the average kinetic energy of the particles. Heat is the energy that flows because of a temperature difference."],
      ["Direction of heat flow", "Thermal energy flows from a hotter object to a colder one. Heat flows the other way only if energy is supplied from outside, as in a refrigerator."],
      ["Units", "Heat energy is measured in joules (J). Temperature is measured in °C or K, where K = °C + 273."]
    ],
    "heat-transfer": [
      ["Air as an insulator", "Air trapped between fibres in a jacket or between panes of double glazing stops conduction and convection, so it insulates well."],
      ["Vacuum flask", "A vacuum flask has a vacuum between its walls, which stops conduction and convection. Silvered surfaces reduce radiation."],
      ["Dark and light surfaces", "Dark, matt surfaces absorb and emit radiation well. Shiny surfaces reflect radiation and emit it poorly."]
    ],
    "heat-transfer-mechanisms-2026": [
      ["Radiation needs no medium", "Radiation can travel through a vacuum, which is how thermal energy from the Sun reaches the Earth."],
      ["Which method dominates", "In solids, conduction is the main method. In fluids, convection is the main method. In a vacuum, only radiation can transfer energy."],
      ["Factors affecting radiation", "A hotter, darker and rougher surface emits more thermal radiation than a cooler, lighter and shinier one."]
    ],
    "physics-supp-19": [
      ["Pascal's principle", "A pressure applied to an enclosed fluid is transmitted equally in all directions throughout the fluid."],
      ["Force multiplication", "F₁/A₁ = F₂/A₂. A force of 20 N on a piston of area 2 cm² produces 2000 N on a piston of area 200 cm²."],
      ["Distance moved", "The small piston moves a greater distance than the large piston. The work done on both sides is the same, ignoring losses."]
    ],
    "physics-supp-18": [
      ["Mechanical advantage", "Mechanical advantage = load ÷ effort. A machine that lifts a 500 N load with a 100 N effort has a mechanical advantage of 5."],
      ["Velocity ratio", "Velocity ratio = distance moved by the effort ÷ distance moved by the load. It is found from the geometry of the machine."],
      ["Efficiency", "Efficiency = (mechanical advantage ÷ velocity ratio) × 100%. For MA = 5 and VR = 8, the efficiency is 62.5%."]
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
