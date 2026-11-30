/* Extra subtopic notes for Physics topics in the Form 3 and early Form 4 sections (batch 3 of 4).
   Each topic gets three more notes. A note is skipped if its heading already exists, so the script is safe to load twice. */
(function () {
  const NOTES = {
    "latent-heat-change-state-2026": [
      ["Heating curves", "On a heating curve, the flat sections show energy being used to change state while the temperature stays constant."],
      ["Worked example: melting ice", "The specific latent heat of fusion of ice is 334 000 J/kg. Melting 0.5 kg of ice needs 0.5 × 334 000 = 167 000 J."],
      ["Vaporisation of water", "The specific latent heat of vaporisation of water is about 2.26 × 10⁶ J/kg, which is much larger than its latent heat of fusion."]
    ],
    "physics-supp-27": [
      ["Specific latent heat of fusion", "This is the energy needed to change 1 kg of a solid into a liquid at its melting point, with no change in temperature."],
      ["Specific latent heat of vaporisation", "This is the energy needed to change 1 kg of a liquid into a gas at its boiling point, with no change in temperature."],
      ["Reading a heating curve", "The sloped sections show a rise in temperature as energy is supplied. The flat sections show energy being used to change state."]
    ],
    "linear-motion": [
      ["Sign convention", "Choose one direction as positive and keep to it. Velocity and acceleration are negative when they act in the opposite direction."],
      ["Stopping distance", "A car braking from 20 m/s at 5 m/s² stops in s = u²/(2a) = 400 ÷ 10 = 40 m."],
      ["Checking units", "Use metres, seconds and m/s before substituting into the equations of motion."]
    ],
    "linear-motion-physics": [
      ["Average speed for a whole journey", "Average speed = total distance ÷ total time. It is not the average of the speeds on the separate parts of the journey."],
      ["Distance from a speed–time graph", "The area under a speed–time graph gives the distance travelled."],
      ["Constant speed on a graph", "A horizontal line on a speed–time graph shows constant speed, so the acceleration is zero."]
    ],
    "moments-equilibrium": [
      ["Units of a moment", "A moment is measured in newton-metres (N m). It equals force × perpendicular distance from the pivot."],
      ["Worked example: balancing a lever", "A 100 N load 1 m from the pivot is balanced by an effort 2 m from the pivot. The effort is 100 × 1 ÷ 2 = 50 N."],
      ["Levers in everyday life", "Crowbars, wheelbarrows and seesaws are levers. A longer lever arm needs a smaller effort."]
    ],
    "moments-equilibrium-2026": [
      ["Resultant force is zero", "For equilibrium, the total upward force equals the total downward force, and the total clockwise moment equals the total anticlockwise moment."],
      ["Choosing the pivot", "Take moments about a point where an unknown force acts. That force then has no moment, so it is left out of the equation."],
      ["Using the perpendicular distance", "Only the perpendicular distance from the pivot counts when calculating a moment. A force acting at an angle must be resolved first."]
    ],
    "physics-supp-40": [
      ["Pitch and frequency", "Pitch depends on frequency. A higher frequency sound has a higher pitch."],
      ["Timbre", "Timbre, or quality, lets us tell two instruments apart when they play the same note. It depends on the mix of harmonics."],
      ["Vibrating strings", "A shorter, tighter or thinner string vibrates at a higher frequency, so it produces a higher note."]
    ],
    "newtons-laws": [
      ["Weight and mass", "Weight is the force of gravity on a mass, W = mg, measured in newtons. Mass is the amount of matter, measured in kilograms."],
      ["Impulse and force", "Impulse = force × time = change in momentum. A force of 10 N acting for 3 s gives an impulse of 30 N s."],
      ["Friction as a force", "Friction acts against the direction of motion. It is a resultant force that can slow or stop a moving object."]
    ],
    "physics-supp-41": [
      ["Image in a plane mirror", "The image is virtual, upright and the same size as the object. It is the same distance behind the mirror as the object is in front of it."],
      ["Lateral inversion", "A plane mirror reverses an image left to right, which is why a mirror reverses writing."],
      ["Two mirrors at an angle", "For two mirrors at an angle θ that divides 360° exactly, the number of images is 360 ÷ θ − 1. Two mirrors at 90° give 3 images."]
    ],
    "physics-supp-17": [
      ["Principle of moments", "For an object in equilibrium, the sum of the clockwise moments about a pivot equals the sum of the anticlockwise moments."],
      ["Calculating a moment", "Moment = force × perpendicular distance from the pivot. A 60 N force 0.5 m from the pivot has a moment of 30 N m."],
      ["Finding an unknown force", "A 60 N force at 0.5 m balances an unknown force at 1.5 m on the opposite side of the pivot. The unknown force is 60 × 0.5 ÷ 1.5 = 20 N."]
    ],
    "quantity-of-heat": [
      ["Heat flow stops at equal temperature", "Heat flows until the two objects reach the same temperature. Then there is no further net flow of heat."],
      ["Worked example: heating water", "The heat needed to warm 2 kg of water by 20 °C is Q = mcΔθ = 2 × 4200 × 20 = 168 000 J."],
      ["Heat capacity of an object", "Heat capacity C = mc, measured in J/°C. Two kilograms of water has a heat capacity of 8400 J/°C."]
    ],
    "refraction-of-light": [
      ["Bending towards the normal", "When light enters a denser medium at an angle, it bends towards the normal. When it leaves a denser medium, it bends away from the normal."],
      ["Refraction in a glass block", "A ray through a rectangular glass block emerges parallel to its original direction, but displaced sideways."],
      ["Lateral displacement", "The sideways displacement increases with the thickness of the block and with the angle of incidence."]
    ],
    "physics-supp-43": [
      ["Deviation by a prism", "A ray passing through a glass prism is bent towards the base of the prism."],
      ["Dispersion of white light", "A prism splits white light into a spectrum. Red light is bent least and violet light is bent most."],
      ["Minimum deviation", "The deviation is smallest when the ray passes symmetrically through the prism. This is the minimum deviation angle."]
    ],
    "physics-supp-11": [
      ["Same direction", "For two objects moving in the same direction, the relative velocity is the difference of their velocities. A car at 20 m/s overtaking a van at 15 m/s closes in at 5 m/s."],
      ["Opposite directions", "For objects moving towards each other, the relative speed is the sum of their speeds, 20 + 15 = 35 m/s."],
      ["Crossing a river", "A boat's velocity relative to the ground is the vector sum of its velocity relative to the water and the river's velocity. A boat aimed straight across is carried downstream."]
    ],
    "physics-supp-38": [
      ["Natural frequency", "Every object has a natural frequency, the frequency at which it vibrates when it is displaced and released."],
      ["Forced vibrations", "A system driven at a frequency close to its natural frequency builds up large-amplitude oscillations."],
      ["Resonance in everyday life", "A radio is tuned to resonate with one station. Marching soldiers break step on a bridge to avoid driving it at its natural frequency."]
    ],
    "physics-supp-4": [
      ["Components of a force", "A force F at angle θ to the horizontal has a horizontal component F cos θ and a vertical component F sin θ."],
      ["Resultant of perpendicular forces", "Forces of 3 N and 4 N at right angles have a resultant of √(3² + 4²) = 5 N."],
      ["Angle of the resultant", "For 3 N and 4 N at right angles, tan θ = 3/4, so θ ≈ 37° from the 4 N force."]
    ],
    "physics-supp-42": [
      ["Concave and convex mirrors", "A concave mirror curves inwards and can form a magnified image. A convex mirror curves outwards and always forms a diminished, virtual image."],
      ["Focal length", "The focal length f is half the radius of curvature R, so f = R/2."],
      ["Uses of spherical mirrors", "Concave mirrors are used in shaving mirrors and torch reflectors. Convex mirrors are used as driving mirrors because they give a wider view."]
    ],
    "physics-supp-9": [
      ["First equation: v = u + at", "Final velocity equals initial velocity plus acceleration times time."],
      ["Second equation: s = ut + ½at²", "Starting from rest with an acceleration of 2 m/s² for 5 s, the distance is ½ × 2 × 5² = 25 m and the final velocity is 10 m/s."],
      ["Third equation: v² = u² + 2as", "This equation links velocity and distance without needing time, so use it when time is not given."]
    ],
    "vectors-physics-2026": [
      ["Adding vectors in a line", "Vectors in the same direction add. Vectors in opposite directions subtract, and the resultant points in the direction of the larger one."],
      ["Vectors at right angles", "The resultant of two perpendicular vectors has magnitude √(a² + b²). For 6 N and 8 N at right angles, the resultant is 10 N."],
      ["Using a scale diagram", "Draw the vectors head to tail to scale, then measure the resultant and its direction."]
    ],
    "waves-sound": [
      ["Speed of sound in media", "Sound travels fastest in solids, more slowly in liquids and slowest in gases, because particles in solids pass vibrations on more quickly."],
      ["Ultrasound", "Ultrasound has a frequency above 20 000 Hz, which is above the range of human hearing."],
      ["Hearing range", "Most people hear frequencies from about 20 Hz to 20 kHz."]
    ],
    "alternating-current-2026": [
      ["Peak and RMS voltage", "For a sinusoidal supply, V_peak = V_rms × √2. A 230 V RMS mains supply has a peak voltage of about 325 V."],
      ["Mains frequency and period", "The mains frequency in Kenya is 50 Hz, so the period is T = 1/f = 0.02 s."],
      ["Direction of current", "Alternating current reverses direction periodically. Direct current flows in one direction only."]
    ],
    "capacitors": [
      ["Charge and voltage", "Q = CV, where C is the capacitance in farads, Q the charge in coulombs and V the voltage across the capacitor."],
      ["Capacitors in series and parallel", "Capacitances add in parallel: C = C₁ + C₂. In series, 1/C = 1/C₁ + 1/C₂."],
      ["Uses of capacitors", "Capacitors smooth the output of power supplies, time circuits and store energy in camera flashes."]
    ],
    "physics-supp-22": [
      ["Surface tension", "Surface tension makes the surface of a liquid behave like a stretched elastic skin. It is caused by the cohesive forces between molecules."],
      ["Capillary rise", "Water rises in a narrow glass tube because it wets the glass. Mercury is depressed because it does not wet glass."],
      ["Everyday examples", "Water striders walk on water, and soap bubbles are held together by a thin film with surface tension."]
    ],
    "cathode-ray-oscilloscope": [
      ["Time base", "The time base moves the spot across the screen at a steady rate, so the horizontal axis shows time."],
      ["Y-gain", "The Y-gain sets the vertical scale, in volts per division, so the height of the trace shows voltage."],
      ["Measuring the period from the trace", "Period = number of divisions for one cycle × time base setting, in seconds per division."]
    ],
    "electrostatic-fields": [
      ["Field lines", "Electric field lines point away from positive charges and towards negative charges. Lines closer together show a stronger field."],
      ["Force in a field", "The force on a charge in an electric field is F = QE. A charge of 2 μC in a field of 500 N/C experiences a force of 1 × 10⁻³ N."],
      ["Field around a point charge", "The field around a single point charge points radially outwards from a positive charge and radially inwards to a negative one."]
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
