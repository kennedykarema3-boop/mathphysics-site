/* Extra subtopic notes for Physics topics in the late Form 2 and early Form 3 sections (batch 2 of 4).
   Each topic gets three more notes. A note is skipped if its heading already exists, so the script is safe to load twice. */
(function () {
  const NOTES = {
    "pressure": [
      ["Pressure and area", "For the same force, a smaller area produces a greater pressure. This is why a sharp knife cuts more easily."],
      ["Units of pressure", "1 Pa = 1 N/m². 1 kPa = 1000 Pa. One standard atmosphere is about 101 325 Pa."],
      ["Converting cm² to m²", "Convert the area to m² before using P = F/A. Since 1 cm² = 10⁻⁴ m², 2 cm² = 2 × 10⁻⁴ m²."]
    ],
    "physics-supp-37": [
      ["Echo distance", "An echo is heard separately from the original sound only if the reflecting surface is at least about 17 m away, because the round trip takes 0.1 s at 340 m/s."],
      ["Calculating the distance", "Distance to the reflector = (speed × time) ÷ 2. An echo heard after 3 s comes from a surface 340 × 3 ÷ 2 = 510 m away."],
      ["Echo sounding", "Ships use echo sounding, or sonar, to measure the depth of the sea by timing the echo from the seabed."]
    ],
    "simple-machines-efficiency-2026": [
      ["Work input and output", "Work input = effort × effort distance. Work output = load × load distance. Efficiency = work output ÷ work input."],
      ["Examples of simple machines", "The lever, wheel and axle, pulley, inclined plane, wedge and screw are the six simple machines."],
      ["Why efficiency is below 100%", "Friction and the weight of moving parts waste energy as heat, so the work output is always less than the work input."]
    ],
    "physics-supp-26": [
      ["Calculating c from an experiment", "c = Pt ÷ (mΔθ), where P is the heater power, t the time, m the mass and Δθ the temperature rise. A 50 W heater on a 0.5 kg block for 200 s that raises the temperature by 20 °C gives c = 1000 J/(kg °C)."],
      ["Reducing heat loss", "Insulate the block and cover it with a lid. Make sure the heater is fully in contact with the block."],
      ["Units of specific heat capacity", "Specific heat capacity is measured in J/(kg °C), which is the same as J/(kg K)."]
    ],
    "stability-centre-gravity-2026": [
      ["Types of equilibrium", "An object is in stable equilibrium if it returns when tilted, unstable if it moves further when tilted, and neutral if it stays in its new position."],
      ["Lowering the centre of gravity", "A racing car or a double-decker bus has a low centre of gravity, which makes it more stable on bends."],
      ["Hanging objects", "An object hanging freely from a point has its centre of gravity directly below that point."]
    ],
    "thermal-expansion": [
      ["Gaps in bridges and rails", "Expansion joints in bridges and the gaps between railway rails allow expansion on hot days, which prevents buckling."],
      ["Water between 0 and 4 °C", "Water contracts when heated from 0 °C to 4 °C, so it is densest at 4 °C. This is why ponds freeze from the top down."],
      ["Liquid thermometers", "A liquid thermometer works because the liquid expands more than the glass when heated, so the column rises."]
    ],
    "thermal-expansion-2026": [
      ["Expansion of gases", "Gases expand much more than solids or liquids for the same temperature rise."],
      ["Measuring small expansions", "A lever or a long pointer magnifies a small change in length, so the expansion of a metal rod can be measured."],
      ["Cracking glass", "Hot water poured into thick glass can crack it, because the inside expands before the outside does."]
    ],
    "physics-supp-30": [
      ["Good absorbers are good emitters", "A dark, matt surface absorbs and emits thermal radiation well."],
      ["Shiny surfaces", "A shiny surface reflects thermal radiation and emits very little. This is why vacuum flasks have silvered walls."],
      ["Solar water heaters", "The tubes of a solar water heater are painted black so that they absorb solar radiation efficiently."]
    ],
    "physics-supp-25": [
      ["Liquid-in-glass thermometers", "Liquid-in-glass thermometers use the expansion of a liquid such as mercury or alcohol to show temperature."],
      ["Fixed points", "The ice point is 0 °C and the steam point is 100 °C at standard pressure. The scale is divided equally between them."],
      ["Kelvin scale", "T (K) = θ (°C) + 273. Absolute zero is 0 K, which is −273 °C."]
    ],
    "physics-supp-6": [
      ["Velocity", "Velocity is speed in a stated direction, so it is a vector quantity."],
      ["Acceleration", "Acceleration = (final velocity − initial velocity) ÷ time. An object that goes from 5 m/s to 25 m/s in 4 s has an acceleration of 5 m/s²."],
      ["Deceleration", "Deceleration is acceleration in the opposite direction to the motion. It is a negative acceleration that slows the object down."]
    ],
    "physics-supp-8": [
      ["Gradient is acceleration", "The gradient of a velocity–time graph gives the acceleration."],
      ["Area is displacement", "The area under a velocity–time graph gives the displacement."],
      ["Horizontal section", "A horizontal section means the velocity is constant, so the acceleration is zero."]
    ],
    "physics-supp-36": [
      ["Wave equation", "v = fλ, where v is the wave speed, f is the frequency and λ is the wavelength. A wave of frequency 50 Hz and wavelength 4 m travels at 200 m/s."],
      ["Period and frequency", "The period T is the time for one complete wave, and T = 1/f. A frequency of 50 Hz gives a period of 0.02 s."],
      ["Typical wave speeds", "Sound travels at about 340 m/s in air, and light travels at about 3 × 10⁸ m/s in a vacuum."]
    ],
    "physics-supp-35": [
      ["Transverse waves", "In a transverse wave, particles oscillate at right angles to the direction of energy transfer. Light and water waves are transverse."],
      ["Longitudinal waves", "In a longitudinal wave, particles oscillate parallel to the direction of energy transfer. Sound is a longitudinal wave."],
      ["Particles do not travel with the wave", "Particles oscillate about fixed positions. Only the energy moves along the wave."]
    ],
    "waves": [
      ["Amplitude and loudness", "A greater amplitude means a louder sound. The frequency of a sound determines its pitch."],
      ["Wavelength", "The wavelength is the distance between two successive crests, or between two successive compressions."],
      ["Waves transfer energy, not matter", "A wave carries energy from one place to another. The medium itself stays in roughly the same place."]
    ],
    "work-energy-power": [
      ["Work by a constant force", "Work = force × distance moved in the direction of the force. Lifting a 10 kg mass through 3 m against gravity does 100 × 3 = 300 J of work, using g = 10 N/kg."],
      ["Calculating power", "Power = work ÷ time, measured in watts. Doing 600 J of work in 20 s gives a power of 30 W."],
      ["Energy transfers in a falling ball", "As a ball falls, gravitational potential energy changes into kinetic energy. Ignoring air resistance, the total energy stays the same."]
    ],
    "practical-physics-2026": [
      ["Controlled variables", "Keep all other factors constant while changing the independent variable, so that any change in the dependent variable can be attributed to it."],
      ["Repeating readings", "Take at least three readings for each setting and average them. This reduces the effect of random errors."],
      ["Choosing a graph scale", "Choose a scale that uses more than half of the graph paper in both directions, and plot the points accurately."]
    ],
    "physics-supp-33": [
      ["Apparatus", "Trap a fixed mass of air in a syringe connected to a pressure gauge. Record the pressure and volume for several settings."],
      ["Plotting the graph", "Plot pressure against 1/volume. A straight line through the origin confirms that pressure is inversely proportional to volume."],
      ["Keeping temperature constant", "Move the plunger slowly so the air returns to room temperature, and keep your hands away from the syringe."]
    ],
    "physics-supp-34": [
      ["Apparatus", "A trapped column of air in a tube is placed in a water bath. Record the length of the air column at several temperatures."],
      ["Using kelvin temperatures", "Plot volume against temperature in kelvin. A straight line through the origin shows that volume is directly proportional to absolute temperature."],
      ["Extrapolating to absolute zero", "Extend the line back to zero volume. The temperature at that point is about −273 °C, which is absolute zero."]
    ],
    "circular-motion-2026": [
      ["Why speed can be constant", "In circular motion the speed can stay constant while the velocity changes, because the direction changes. A changing velocity means there is an acceleration."],
      ["Angular speed", "Angular speed ω = 2π/T, where T is the period. For a period of 2 s, ω = π rad/s."],
      ["Examples of circular motion", "A car turning a bend, a stone swung on a string and a satellite in orbit all move in circles, each with a force pointing to the centre."]
    ],
    "physics-supp-15": [
      ["Stress", "Stress = force ÷ cross-sectional area, measured in pascals (N/m²)."],
      ["Strain", "Strain = extension ÷ original length. Strain has no units."],
      ["Young's modulus", "Young's modulus E = stress ÷ strain. A stress of 2 × 10⁸ Pa with a strain of 0.001 gives E = 2 × 10¹¹ Pa."]
    ],
    "electrostatics": [
      ["Electroscope", "A charged electroscope has its leaves spread apart, because like charges repel each other."],
      ["Earthing a charge", "Touching a charged object to earth lets the charge flow away, so the object becomes neutral."],
      ["Lightning and static charge", "Charge builds up in clouds as particles collide and separate. Lightning is the sudden discharge between charged regions."]
    ],
    "gas-laws-2026": [
      ["Pressure law", "At constant volume, the pressure of a fixed mass of gas is proportional to its absolute temperature, so P ∝ T."],
      ["Combined gas law", "For a fixed mass of gas, P₁V₁/T₁ = P₂V₂/T₂, with temperatures in kelvin."],
      ["Worked example of Boyle's law", "A gas at 100 kPa occupies 2 litres. At constant temperature, when its volume is 0.5 litres, its pressure is 100 × 2 ÷ 0.5 = 400 kPa."]
    ],
    "hookes-law-elasticity-2026": [
      ["Elastic and plastic behaviour", "A material is elastic if it returns to its original length when the load is removed. It is plastic if it stays permanently deformed."],
      ["Force–extension graph", "Within the limit of proportionality, the force–extension graph is a straight line through the origin. Its gradient is the spring constant."],
      ["Worked example: spring constant", "A force of 20 N stretches a spring by 0.04 m, so k = F/x = 20 ÷ 0.04 = 500 N/m."]
    ],
    "physics-supp-14": [
      ["Hooke's law statement", "The extension of a spring is proportional to the applied force, provided the limit of proportionality is not exceeded. F = ke."],
      ["Beyond the limit of proportionality", "Beyond the limit of proportionality the graph curves, and the spring may not return to its original length."],
      ["Two identical springs in series", "Two identical springs in series stretch twice as far under the same load, so their combined spring constant is half that of one spring."]
    ],
    "physics-supp-32": [
      ["Particle model of a gas", "Gas particles move randomly and quickly, and the space between them is large compared with their size."],
      ["Pressure from collisions", "Gas pressure is caused by particles colliding with the walls of their container. More frequent collisions give a higher pressure."],
      ["Temperature and kinetic energy", "A higher temperature means the particles have a greater average kinetic energy."]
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
