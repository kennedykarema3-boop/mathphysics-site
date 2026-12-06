/* Extended worked examples and definitions for fourteen Physics Form 4 topics (revision notes, part 3).
   Each topic's notes come to at least 1,000 words. A note is skipped if its heading already exists in the topic,
   so the script is safe to load twice. */
(function () {
  const NOTES = {
    "semiconductor-electronics-2026": [
      ["Key definitions to learn", "Students should learn the following definitions accurately. A semiconductor is a material whose conductivity lies between that of conductors and insulators, and which increases with temperature. Doping is the deliberate addition of a small amount of impurity to a semiconductor to change its conductivity. An intrinsic semiconductor is a pure semiconductor in which the numbers of electrons and holes are equal. A majority carrier is the charge carrier present in greater number, and a minority carrier is the one present in smaller number. A depletion layer is the region at a p-n junction that has no free charge carriers. Forward bias means that the external voltage reduces the depletion layer, and reverse bias means that it widens the layer. Each definition should be linked to a sentence about the diagram or circuit it describes."]
    ],
    "radioactivity-half-life-2026": [
      ["Extended worked example: a decay curve", "A sample has a count rate of 800 counts per minute at the start, and its count rate falls to 100 counts per minute after 24 hours. The number of half-lives is found by halving repeatedly: 800 to 400, then 200, then 100. That is three halvings, so the half-life is 24/3 = 8 hours. The count rate after 40 hours corresponds to 40/8 = 5 half-lives, giving 800 × (½)⁵ = 800/32 = 25 counts per minute. Students should check the answer by halving repeatedly: 100, 50, then 25. This method is accepted in examinations when the number of half-lives is a whole number. When it is not, the equation N = N0(½)^(t/T½) must be used with a calculator."]
    ],
    "photoelectric-effect": [
      ["Extended worked example: finding the Planck constant", "A student measures the stopping potential for light of several frequencies and plots the results. The graph is a straight line with a gradient of 4.1 × 10⁻¹⁵ V s. Since eVs = hf − φ, the gradient of a graph of Vs against f is h/e. Multiplying the gradient by the charge of the electron, 1.6 × 10⁻¹⁹ C, gives h = 4.1 × 10⁻¹⁵ × 1.6 × 10⁻¹⁹ = 6.6 × 10⁻³⁴ J s, which agrees with the accepted value. The intercept of the graph on the frequency axis gives the threshold frequency, and the intercept on the voltage axis is the negative of the work function divided by e. Students should show how each quantity is read from the graph and state the units of the gradient."]
    ],
    "x-rays": [
      ["Extended worked example: energy of the electrons", "An electron accelerated through a potential difference of 50 kV gains a kinetic energy of 50 keV, which is 50 × 10³ × 1.6 × 10⁻¹⁹ = 8.0 × 10⁻¹⁵ J. If this electron gave all of its energy to a single photon, the photon would have energy 8.0 × 10⁻¹⁵ J and a wavelength of λ = hc/E = (6.63 × 10⁻³⁴ × 3 × 10⁸)/(8.0 × 10⁻¹⁵) = 2.5 × 10⁻¹¹ m. This is the minimum wavelength. Most electrons lose their energy in several collisions and produce longer wavelengths, which is why the X-ray spectrum is continuous. Students should explain that the continuous spectrum comes from the range of energies shared out among the photons, and that only the shortest wavelength is fixed by the accelerating voltage."]
    ],
    "cathode-ray-oscilloscope": [
      ["Extended worked example: setting the time base", "A signal of frequency 250 Hz is displayed on an oscilloscope so that one complete cycle spans 4 divisions. The period is T = 1/f = 1/250 = 4 × 10⁻³ s, or 4 ms. The time base setting must therefore be 4 ms ÷ 4 divisions = 1 ms per division. If the setting is changed to 2 ms per division, the same cycle spans 2 divisions and the trace is compressed horizontally. Students should check the setting by counting the divisions in one cycle and multiplying by the time base, which must give the period. A stationary trace shows the signal clearly only when the time base matches the signal frequency; otherwise the trace drifts across the screen."]
    ],
    "physics-supp-13": [
      ["Extended worked example: a falling raindrop", "A raindrop of radius 0.5 mm falls at its terminal velocity through air. Its volume is 4/3 π r³ = 4/3 × 3.14 × (0.0005)³ = 5.2 × 10⁻¹⁰ m³, so its mass is about 5.2 × 10⁻⁷ kg, taking the density of water as 1000 kg/m³. Its weight is therefore about 5.2 × 10⁻⁶ N, taking g as 10 N/kg. At terminal velocity, the drag from the air must also be 5.2 × 10⁻⁶ N. The upthrust from the air is very small compared with the weight, so it can be neglected. Students should state this assumption and recognise that it holds when the fluid is much less dense than the object."]
    ],
    "physics-supp-23": [
      ["Extended worked example: checking that Stokes' law applies", "Stokes' law is valid only when the flow around the sphere is laminar. For the steel ball of radius 1 mm moving at 0.12 m/s through oil, the sphere is small and the speed is low, so the flow is laminar and the drag formula applies. A simple check is that the speed is well below the speed at which turbulence appears behind a sphere of this size. If the sphere were ten times larger and moved ten times faster, the flow would be much more likely to become turbulent, and the drag would no longer be proportional to the speed. Students should include this check in their working, and recognise that the formula gives only an approximate answer when it is used outside its range."]
    ],
    "physics-supp-44": [
      ["Extended worked example: critical angles for two boundaries", "Light travels in glass of refractive index 1.5 and meets a boundary with water, of refractive index 1.33. The critical angle is given by sin c = n₂/n₁ = 1.33/1.5 = 0.887, so c = 62.5°. A ray that strikes the glass–water boundary at 70° is therefore totally internally reflected. The same ray striking a glass–air boundary is also totally internally reflected, because 70° is greater than the critical angle for glass and air, which is 41.8°. Students should note that the critical angle depends on both media, and that the denser medium is always the one in which the ray travels before it meets the boundary."]
    ],
    "physics-supp-46": [
      ["Extended worked example: image size from a microscope objective", "A microscope objective of focal length 5 mm forms a real image of a cell 0.2 mm long at a distance of 160 mm from the objective. The object distance is approximately the focal length, 5 mm. The linear magnification of the objective is m = v/u = 160/5 = 32, so the image formed by the objective is about 32 times the size of the cell, or 6.4 mm long. The eyepiece then magnifies this image again, and the total magnification is the product of the two magnifications. Students should state the approximation they make when they take the object distance to be the focal length."]
    ],
    "gravitation-orbits-2026": [
      ["Extended worked example: comparing two planets", "Planet A has the same radius as the Earth but twice its mass. The escape velocity from the Earth is 11.2 km/s, given by v = √(2GM/R). For planet A, the mass is doubled, so the escape velocity is v = √(2 × 2GM/R) = √2 × 11.2 = 15.8 km/s. The gravitational field strength at the surface is g = GM/R², so it is also doubled, to about 20 N/kg. Students should note that doubling the mass doubles the surface field strength, while the escape velocity increases by the factor √2. These two ratios must not be confused in an examination answer."]
    ],
    "viscosity-terminal-velocity-2026": [
      ["Extended worked example: comparing two spheres", "Two steel spheres fall through the same oil. Sphere A has a radius of 1 mm and sphere B has a radius of 2 mm. Because the terminal velocity is proportional to r², sphere B has four times the terminal velocity of sphere A. If sphere A falls at 0.02 m/s, sphere B falls at 0.08 m/s. Students should check the ratio using v = 2r²g(ρs − ρf)/(9η), in which every quantity except the radius is the same for both spheres. A common error is to double the speed when the radius is doubled, which is incorrect. The square law means that small changes in radius produce large changes in terminal velocity, which is why the diameter of the sphere must be measured carefully in the laboratory."]
    ],
    "electromagnetic-spectrum-applications-2026": [
      ["Extended worked example: photon energies across the spectrum", "A radio photon at a frequency of 100 MHz has energy E = hf = 6.63 × 10⁻³⁴ × 1 × 10⁸ = 6.6 × 10⁻²⁶ J, which is about 4 × 10⁻⁷ eV. A visible photon of wavelength 500 nm has energy E = hc/λ = 1240/500 eV = 2.5 eV. An X-ray photon of wavelength 0.1 nm has energy 1240/0.1 = 12 400 eV, or 12.4 keV. Comparing these values shows that photon energy rises rapidly as the wavelength falls, and that the energy of a radio photon is far too small to ionise an atom. Students should use E = hc/λ with the wavelength in nanometres, which gives the energy in electron volts directly."]
    ],
    "logic-gates-digital-electronics-2026": [
      ["Extended worked example: a door alarm circuit", "A door alarm sounds, so Q = 1, when the door is open (A = 1) and the alarm is armed (B = 1), or when the panic button is pressed (C = 1). The Boolean expression is Q = A · B + C. The truth table has eight rows, and the alarm is silent only when C is 0 and at least one of A and B is 0. Students should check the table by taking each combination in turn. For example, A = 1, B = 0, C = 0 gives Q = 0, because the AND term is 0 and the input C is 0. For A = 1, B = 1, C = 0, the AND term is 1, so Q = 1. Converting the expression into a circuit with one AND gate and one OR gate completes the design."]
    ],
    "emf-internal-resistance-2026": [
      ["Extended worked example: two cells in series", "Two cells, each of EMF 1.5 V and internal resistance 0.2 Ω, are connected in series with an external resistor of 2.8 Ω. The total EMF is 3.0 V and the total internal resistance is 0.4 Ω. The current is I = 3.0/(2.8 + 0.4) = 0.94 A. The terminal voltage is V = 3.0 − 0.94 × 0.4 = 2.62 V. Students should check that the terminal voltage equals IR = 0.94 × 2.8 = 2.63 V, the small difference being due to rounding. Connecting the cells in series increases the current, but the internal resistances also add, so the lost volts become larger."]
    ]
  };

  Object.keys(NOTES).forEach(function (id) {
    const topic = TOPICS.find(function (t) { return t.id === id; });
    if (!topic) return;
    NOTES[id].forEach(function (pair) {
      const heading = pair[0];
      const body = pair[1];
      if (!topic.notes.some(function (n) { return n.heading === heading; })) {
        topic.notes.push({ heading: heading, body: body });
      }
    });
  });
})();
