/* Extra subtopic notes for Physics topics in the Form 4 section (batch 4 of 4).
   Each topic gets three more notes. A note is skipped if its heading already exists, so the script is safe to load twice. */
(function () {
  const NOTES = {
    "electromagnetic-spectrum-applications-2026": [
      ["Speed in a vacuum", "All electromagnetic waves travel at 3 × 10⁸ m/s in a vacuum."],
      ["Longest and shortest waves", "Radio waves have the longest wavelengths and gamma rays have the shortest."],
      ["Wave equation for EM waves", "c = fλ. For electromagnetic waves in a vacuum, a higher frequency means a shorter wavelength."]
    ],
    "physics-supp-47": [
      ["EMF", "The EMF of a cell is the energy it supplies to each coulomb of charge that passes through it."],
      ["Terminal voltage", "The terminal voltage is V = E − Ir, where E is the EMF, I the current and r the internal resistance."],
      ["Effect of internal resistance", "Internal resistance causes a drop in voltage when current flows. The drop increases with the current."]
    ],
    "emf-internal-resistance-2026": [
      ["Worked example", "A cell with E = 12 V and r = 0.5 Ω supplies a current of 2 A. Its terminal voltage is 12 − 2 × 0.5 = 11 V."],
      ["Measuring EMF", "A voltmeter across a cell with no current flowing reads the EMF, because there is no voltage drop across the internal resistance."],
      ["Short-circuit current", "The short-circuit current is I = E/r. For E = 12 V and r = 0.5 Ω, it is 24 A."]
    ],
    "electromagnetic-force": [
      ["Fleming's left-hand rule", "With the left hand, the thumb shows the force, the first finger the magnetic field and the second finger the current. All three are at right angles."],
      ["Force formula", "F = BIL when the conductor is perpendicular to the field. With B = 0.5 T, I = 2 A and L = 0.1 m, F = 0.1 N."],
      ["Motors and loudspeakers", "The motor effect is used in electric motors and in loudspeakers, where a coil in a magnetic field moves a cone to make sound."]
    ],
    "gravitation-orbits-2026": [
      ["Newton's law of gravitation", "F = Gm₁m₂/r², where G is the gravitational constant, m₁ and m₂ are the masses and r is the distance between their centres."],
      ["Calculating field strength", "g = GM/r². Near Earth's surface, g ≈ 9.8 N/kg."],
      ["Orbital speed", "A satellite in a circular orbit moves at constant speed. Gravity supplies the centripetal force that keeps it in orbit."]
    ],
    "logic-gates-digital-electronics-2026": [
      ["Truth tables", "A truth table lists every combination of inputs and the output for each. Two inputs give four combinations."],
      ["NAND and NOR gates", "A NAND gate is an AND gate followed by a NOT gate. A NOR gate is an OR gate followed by a NOT gate."],
      ["Building a combined circuit", "Work through the circuit one gate at a time, using the output of each gate as the input to the next."]
    ],
    "magnetism-electromagnetism": [
      ["Field patterns", "Magnetic field lines run from the north pole to the south pole outside a magnet. The lines are closer together where the field is stronger."],
      ["Soft and hard magnetic materials", "Soft iron is used in electromagnets because it loses its magnetism when the current is off. Steel is used for permanent magnets because it keeps its magnetism."],
      ["Lenz's law", "An induced current flows in a direction that opposes the change producing it."]
    ],
    "nuclear-physics-2026": [
      ["Mass defect", "The mass of a nucleus is less than the total mass of its separate nucleons. The missing mass is released as energy, E = mc²."],
      ["Nuclear symbols", "In the symbol for a nuclide, the nucleon number A (protons plus neutrons) is written at the top and the proton number Z is written below."],
      ["Uses of isotopes", "Carbon-14 is used to date old organic material, and radioactive isotopes are used as tracers in medicine."]
    ],
    "physics-supp-45": [
      ["Magnifying glass", "A magnifying glass is a convex lens with the object placed inside its focal length. It forms an upright, virtual, enlarged image."],
      ["Magnification", "Magnification = image size ÷ object size. A lens with a shorter focal length gives a greater magnification."],
      ["Using a magnifier", "Hold the lens close to the object and move it until the image is clear and magnified."]
    ],
    "physics-supp-46": [
      ["Refracting telescope", "A refracting telescope has a long focal length objective lens and a short focal length eyepiece. The final image is inverted."],
      ["Compound microscope", "A compound microscope has an objective lens that forms a real, enlarged image, and an eyepiece that magnifies this image. The total magnification is the product of the two."],
      ["Reflecting telescope", "A reflecting telescope uses a concave mirror as its objective instead of a lens, which avoids the colour fringing caused by lenses."]
    ],
    "photoelectric-effect": [
      ["Energy of a photon", "A photon has energy E = hf, where h is the Planck constant and f is the frequency of the light."],
      ["Work function", "The work function is the minimum energy needed to release an electron from a metal surface."],
      ["Einstein's equation", "hf = φ + KEmax, where φ is the work function. Electrons are emitted only when hf is greater than φ."]
    ],
    "projectile-motion-2026": [
      ["Horizontal velocity", "Without air resistance, the horizontal velocity stays constant throughout the flight."],
      ["Vertical motion", "The vertical motion is uniformly accelerated, with acceleration g acting downwards."],
      ["Maximum range", "For a launch and landing at the same level, the maximum range is at 45°. The range is R = u² sin 2θ / g."]
    ],
    "radioactivity": [
      ["Deflection in fields", "Alpha and beta particles are deflected in electric and magnetic fields, in opposite directions. Gamma rays are not deflected."],
      ["Ionising power", "Alpha particles are the most strongly ionising but the least penetrating. Gamma rays are the least ionising but the most penetrating."],
      ["Background radiation", "Background radiation comes from natural sources, such as rocks, cosmic rays and the air, and is always present."]
    ],
    "radioactivity-half-life-2026": [
      ["Counting half-lives", "After one half-life, half the nuclei remain. A sample of 80 g becomes 40 g after one half-life and 20 g after two."],
      ["Random nature of decay", "It is impossible to predict when a particular nucleus will decay. Only the average behaviour of a large number of nuclei is predictable."],
      ["Half-life graph", "The activity or mass of a radioactive sample falls along an exponential curve. The time to halve the value is the same at every point on the curve."]
    ],
    "semiconductor-electronics-2026": [
      ["n-type and p-type", "Phosphorus, with five outer electrons, gives n-type material with extra electrons. Boron, with three outer electrons, gives p-type material with holes."],
      ["Forward and reverse bias", "A diode conducts when it is forward biased, and blocks current when it is reverse biased."],
      ["Uses of diodes", "Diodes are used in rectifiers to change alternating current into direct current."]
    ],
    "simple-harmonic-motion-2026": [
      ["Energy in SHM", "In simple harmonic motion, energy changes between kinetic and potential. The total energy stays constant if there is no damping."],
      ["Simple pendulum period", "For a simple pendulum, T = 2π√(L/g), where L is the length. The period does not depend on the mass or on small changes in amplitude."],
      ["Direction of the restoring force", "The restoring force is always directed towards the equilibrium position and is proportional to the displacement."]
    ],
    "physics-supp-39": [
      ["Nodes and antinodes", "Nodes are points of zero amplitude. Antinodes are points of maximum amplitude, and they lie halfway between neighbouring nodes."],
      ["Fundamental frequency", "For a string fixed at both ends, the fundamental (first harmonic) has wavelength λ = 2L, where L is the length of the string."],
      ["Harmonics", "The nth harmonic has frequency n f₁, where f₁ is the fundamental frequency."]
    ],
    "surface-tension-2026": [
      ["Cohesion and adhesion", "Cohesion holds liquid molecules together. Adhesion attracts liquid molecules to a solid surface."],
      ["Units of surface tension", "Surface tension is measured in N/m."],
      ["Detergents and surface tension", "Detergents lower the surface tension of water, so the water spreads and penetrates fabrics more easily."]
    ],
    "physics-supp-13": [
      ["Forces on a falling object", "A falling object has its weight acting down and drag acting up. When the two forces are equal, the net force is zero and the object falls at terminal velocity."],
      ["Acceleration falls to zero", "The acceleration decreases as the drag increases, and becomes zero at terminal velocity."],
      ["Parachutes", "A parachute has a large area, which increases drag and lowers the terminal velocity, so the landing is safe."]
    ],
    "physics-supp-44": [
      ["Critical angle", "The critical angle is the angle of incidence in the denser medium for which the refracted ray travels along the surface. For glass it is about 42°."],
      ["Conditions for total internal reflection", "Total internal reflection needs light travelling from a denser to a less dense medium, at an angle greater than the critical angle."],
      ["Optical fibres", "Optical fibres use total internal reflection to carry light signals over long distances. They are used in communication and in endoscopes."]
    ],
    "physics-supp-23": [
      ["Viscosity", "Viscosity is a fluid's resistance to flow. Honey is more viscous than water."],
      ["Temperature and viscosity", "Heating a liquid lowers its viscosity, so it flows more easily. This is why cooking oil flows more easily when it is warm."],
      ["Laminar and turbulent flow", "Laminar flow is smooth and orderly. At higher speeds, the flow becomes turbulent and chaotic."]
    ],
    "viscosity-terminal-velocity-2026": [
      ["Drag on a small sphere", "For a small sphere moving slowly through a fluid, the drag force is F = 6πηrv, where η is the viscosity, r the radius and v the speed."],
      ["Terminal velocity of a sphere", "A sphere reaches terminal velocity when its weight equals the sum of the drag and the upthrust."],
      ["Factors affecting terminal velocity", "Terminal velocity increases with the density and size of the sphere, and decreases with the viscosity of the fluid."]
    ],
    "wave-interference-2026": [
      ["Coherent sources", "Coherent sources have a constant phase difference, so their interference pattern is stable."],
      ["Path difference", "Constructive interference occurs when the path difference is nλ. Destructive interference occurs when it is (n + ½)λ."],
      ["Fringe spacing", "In a double-slit experiment, the fringe spacing is x = λD/d, where D is the distance to the screen and d the slit separation."]
    ],
    "x-rays": [
      ["X-ray production", "Electrons accelerated through a high voltage hit a metal target and are stopped quickly, producing X-rays. The higher the voltage, the more energetic the X-rays."],
      ["Absorption and images", "Bone absorbs X-rays more than soft tissue does, so bones show up as light areas on an X-ray photograph."],
      ["Limiting exposure", "X-rays are ionising, so exposure is kept as low as practicable and protective shielding is used."]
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
