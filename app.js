const quizzes = {
  "lecture-1": [
    {
      q: "1. What is the main purpose of introducing outdoor ventilation air into a building?",
      options: [
        "To replace mechanical chillers completely",
        "To maintain indoor air quality and dilute contaminants/odors",
        "To eliminate all thermal conduction through walls",
        "To increase static pressure inside ducts infinitely"
      ],
      answer: 1,
      explain: "Ventilation brings fresh outdoor air to dilute indoor pollutants/odors and support occupant health."
    },
    {
      q: "2. Which load component changes air temperature without changing its moisture content?",
      options: [
        "Latent heat load",
        "Sensible heat load",
        "Moisture condensation load",
        "Evaporative latent gain"
      ],
      answer: 1,
      explain: "Sensible heat changes dry-bulb temperature without changing humidity ratio."
    },
    {
      q: "3. Which equation correctly represents Total Outdoor Air Load (OATH)?",
      options: [
        "OATH = OASH - OALH",
        "OATH = OASH + OALH",
        "OATH = RSH / RLH",
        "OATH = OASH × OALH"
      ],
      answer: 1,
      explain: "Total outdoor air heat load combines sensible and latent outdoor air components: OATH = OASH + OALH."
    }
  ],
  "lecture-2": [
    {
      q: "1. At what condition are Dry-Bulb Temperature (DBT), Wet-Bulb Temperature (WBT), and Dew-Point Temperature (DPT) equal?",
      options: [
        "At 0% relative humidity",
        "At 100% relative humidity (saturated air)",
        "Only when air velocity is zero",
        "Only at standard atmospheric pressure above 2000 m"
      ],
      answer: 1,
      explain: "For saturated air (100% RH), no net evaporation occurs from the wet bulb, so DBT = WBT = DPT."
    },
    {
      q: "2. Which property stays constant during a purely sensible heating process?",
      options: [
        "Dry-bulb temperature",
        "Relative humidity",
        "Humidity ratio (W)",
        "Enthalpy"
      ],
      answer: 2,
      explain: "Sensible heating raises DBT and enthalpy while keeping humidity ratio (W) constant."
    },
    {
      q: "3. What occurs when moist air is cooled below its dew-point temperature?",
      options: [
        "Moisture condenses out of the air",
        "Humidity ratio increases without condensation",
        "Relative humidity drops to zero",
        "Sensible heat becomes negative while W rises"
      ],
      answer: 0,
      explain: "Cooling below the dew-point temperature causes excess water vapor to condense."
    }
  ],
  "lecture-3": [
    {
      q: "1. How is the overall heat transfer coefficient (U) related to total thermal resistance (R_total)?",
      options: [
        "U = R_total",
        "U = 1 / R_total",
        "U = R_total²",
        "U = R_total × ΔT"
      ],
      answer: 1,
      explain: "The overall heat transfer coefficient is the inverse of total thermal resistance: U = 1 / R_total."
    },
    {
      q: "2. For steady one-dimensional conduction through a plane wall, heat transfer rate Q is directly proportional to:",
      options: [
        "Wall thickness L",
        "Inverse of wall thickness (1/L) and temperature difference ΔT",
        "Thermal conductivity k only",
        "Atmospheric pressure"
      ],
      answer: 1,
      explain: "By Fourier's law, Q = k·A·ΔT/L, so Q increases with area A, conductivity k, and ΔT, and decreases with thickness L."
    },
    {
      q: "3. Which heat transfer mode transfers energy via electromagnetic waves without requiring a material medium?",
      options: [
        "Conduction",
        "Forced convection",
        "Thermal radiation",
        "Sensible diffusion"
      ],
      answer: 2,
      explain: "Thermal radiation propagates via electromagnetic waves and can occur even through a vacuum."
    }
  ],
  "lecture-4": [
    {
      q: "1. Where is the steady-state operating point of a pump-piping system located?",
      options: [
        "At zero flow rate only",
        "Where the pump curve intersects the system curve",
        "At the maximum shut-off head regardless of piping",
        "Where suction pressure equals zero gauge"
      ],
      answer: 1,
      explain: "The operating point is the intersection of the pump head-flow curve and the system head curve."
    },
    {
      q: "2. Connecting identical pumps in parallel primarily aims to:",
      options: [
        "Increase flow rate at a given head",
        "Multiply head by four at zero flow",
        "Eliminate friction losses in pipes",
        "Lower the fluid vapor pressure"
      ],
      answer: 0,
      explain: "Pumps in parallel add flow rates at a given head, whereas pumps in series add heads at a given flow rate."
    },
    {
      q: "3. What condition is required to avoid cavitation in a pump?",
      options: [
        "NPSH_available > NPSH_required",
        "NPSH_available < NPSH_required",
        "Suction pressure below vapor pressure",
        "Closing the discharge valve completely during continuous operation"
      ],
      answer: 0,
      explain: "Available NPSH must exceed required NPSH so liquid pressure stays above vapor pressure."
    }
  ],
  "lecture-5": [
    {
      q: "1. What drives water circulation in a passive thermosiphon solar water heater?",
      options: [
        "Natural buoyancy from density differences between warm and cool water",
        "High-pressure compressed air injection",
        "Refrigerant phase-change expansion",
        "Electric resistance heating inside the collector"
      ],
      answer: 0,
      explain: "Warmer water has lower density and rises naturally while cooler, denser water moves downward."
    },
    {
      q: "2. How do evacuated-tube collectors reduce heat loss compared to uninsulated absorbers?",
      options: [
        "By using a vacuum around the absorber to suppress conduction and convection losses",
        "By eliminating solar absorption completely",
        "By operating only at night",
        "By removing the storage tank"
      ],
      answer: 0,
      explain: "Vacuum insulation minimizes conductive and convective heat losses to the surroundings."
    },
    {
      q: "3. Why is an auxiliary backup heater commonly included in a solar water heating system?",
      options: [
        "To provide reliable hot water when solar irradiance is low or demand exceeds solar gain",
        "To cool the water during summer",
        "To replace pipe insulation",
        "To increase collector aperture area"
      ],
      answer: 0,
      explain: "Backup heating ensures continuous hot water supply during cloudy periods, nights, or peak demand."
    }
  ],
  "lecture-6": [
    {
      q: "1. Adding two identical, incoherent sound sources of equal level increases the combined sound level by approximately:",
      options: [
        "+3 dB",
        "+20 dB",
        "0 dB",
        "+50 dB"
      ],
      answer: 0,
      explain: "Doubling acoustic power corresponds to 10·log10(2) ≈ +3 dB on a decibel scale."
    },
    {
      q: "2. What is the primary role of acoustic absorption materials inside a room?",
      options: [
        "To reduce reflected sound energy and control reverberation",
        "To increase air flow velocity inside supply ducts",
        "To prevent water hammer in supply pipes",
        "To increase solar collector efficiency"
      ],
      answer: 0,
      explain: "Absorptive surfaces damp reflections and help regulate reverberation time."
    },
    {
      q: "3. How do vibration isolators under mechanical equipment help building acoustics?",
      options: [
        "They reduce structure-borne vibration and noise transmitted into the building structure",
        "They increase fan rotational speed",
        "They eliminate the need for outdoor ventilation",
        "They convert latent heat into sensible heat"
      ],
      answer: 0,
      explain: "Vibration isolation limits mechanical vibration transfer into slabs, walls, and adjacent spaces."
    }
  ],
  "exam": [
    {
      q: "1. [Lec 1] Which combination makes up Total Outdoor Air Heat Load (OATH)?",
      options: [
        "RSH + RLH",
        "OASH + OALH",
        "Sensible load minus latent load",
        "Supply air flow minus return air flow"
      ],
      answer: 1,
      explain: "OATH is the sum of outdoor air sensible heat (OASH) and outdoor air latent heat (OALH)."
    },
    {
      q: "2. [Lec 1] Why is outdoor ventilation air supplied to conditioned spaces?",
      options: [
        "To dilute indoor contaminants/odors and maintain indoor air quality",
        "To eliminate all wall conduction",
        "To prevent water condensation on pumps",
        "To increase sound reverberation"
      ],
      answer: 0,
      explain: "Ventilation dilutes indoor pollutants and maintains healthy indoor air quality."
    },
    {
      q: "3. [Lec 2] In psychrometrics, what is true for saturated moist air?",
      options: [
        "DBT = WBT = DPT",
        "Relative humidity is 0%",
        "Humidity ratio is always zero",
        "WBT is much lower than DPT"
      ],
      answer: 0,
      explain: "At 100% saturation, dry-bulb, wet-bulb, and dew-point temperatures are equal."
    },
    {
      q: "4. [Lec 2] Cooling moist air below its dew-point temperature results in:",
      options: [
        "Condensation of water vapor",
        "Increase in humidity ratio without moisture removal",
        "Constant relative humidity at all temperatures",
        "Elimination of sensible heat transfer"
      ],
      answer: 0,
      explain: "Cooling below DPT causes vapor condensation and lowers humidity ratio."
    },
    {
      q: "5. [Lec 3] Overall heat transfer coefficient U relates to total thermal resistance R_total by:",
      options: [
        "U = 1 / R_total",
        "U = R_total",
        "U = R_total × A",
        "U = 1 / (R_total × ΔT)"
      ],
      answer: 0,
      explain: "By definition, U = 1 / R_total."
    },
    {
      q: "6. [Lec 3] Conductive thermal resistance of a plane layer of thickness L, conductivity k, and area A is:",
      options: [
        "R_cond = L / (k · A)",
        "R_cond = k · A / L",
        "R_cond = L · k / A",
        "R_cond = 1 / (k · A · L)"
      ],
      answer: 0,
      explain: "Conductive resistance increases with thickness L and decreases with k and A: R_cond = L / (k·A)."
    },
    {
      q: "7. [Lec 4] Pipe cross-sectional area A for internal diameter D is given by:",
      options: [
        "A = π · D² / 4",
        "A = 2 · π · D",
        "A = π · D",
        "A = D² / 2"
      ],
      answer: 0,
      explain: "Circular cross-sectional area is A = π·D²/4."
    },
    {
      q: "8. [Lec 4] Cavitation in a water pump is prevented when:",
      options: [
        "NPSH_available > NPSH_required",
        "NPSH_available < NPSH_required",
        "Suction pressure drops below vapor pressure",
        "Discharge valve is shut during operation"
      ],
      answer: 0,
      explain: "Maintaining NPSH_a > NPSH_r prevents vapor bubble formation and collapse."
    },
    {
      q: "9. [Lec 5] Useful heat gain Q_u from a solar collector of area A_c, irradiance I, and efficiency η_c is:",
      options: [
        "Q_u = η_c · I · A_c",
        "Q_u = (I · A_c) / η_c",
        "Q_u = η_c / (I · A_c)",
        "Q_u = I + A_c + η_c"
      ],
      answer: 0,
      explain: "Useful collector heat gain equals incident solar power (I·A_c) multiplied by collector efficiency (η_c)."
    },
    {
      q: "10. [Lec 5] Thermosiphon solar water heating systems circulate water using:",
      options: [
        "Natural density differences between warmer and cooler water",
        "High-speed electric booster pumps only",
        "Compressor refrigerant cycles",
        "Acoustic pressure waves"
      ],
      answer: 0,
      explain: "Warm water rises and cooler water sinks due to density differences."
    },
    {
      q: "11. [Lec 6] Combining two identical, incoherent sound sources of equal dB level changes the level by about:",
      options: [
        "+3 dB",
        "+10 dB",
        "0 dB",
        "+20 dB"
      ],
      answer: 0,
      explain: "Doubling acoustic energy increases the sound level by approximately 3 dB."
    },
    {
      q: "12. [Lec 6] Which measure helps prevent structure-borne noise from mechanical equipment?",
      options: [
        "Installing vibration isolators beneath equipment",
        "Removing all pipe and duct insulation",
        "Increasing air velocity in grilles",
        "Eliminating outdoor ventilation air"
      ],
      answer: 0,
      explain: "Vibration isolators reduce mechanical vibration transmission into the building structure."
    }
  ]
};

const QUESTION_BANK = [
  { num: 1, level: "Easy", q: "Temperature is a measure of which property of the atoms and molecules in a substance?", options: ["A) Their average kinetic energy", "B) Their total mass", "C) Their total volume", "D) The number of atoms present"], ans: "A) Their average kinetic energy", exp: "Temperature tells us how hot a substance is. It measures the average kinetic energy (how fast the particles move on average)." },
  { num: 2, level: "Easy", q: "On the Celsius scale, 0°C corresponds to which reference point (at atmospheric pressure)?", options: ["A) The boiling point of water", "B) Absolute zero", "C) The melting point of ice", "D) The temperature of the human body"], ans: "C) The melting point of ice", exp: "The Celsius scale uses two reference points: 0°C is the melting point of ice and 100°C is the boiling point of water." },
  { num: 3, level: "Easy", q: "The Fahrenheit scale divides the interval between the melting point of ice and the boiling point of water into how many equal divisions?", options: ["A) 100", "B) 180", "C) 212", "D) 360"], ans: "B) 180", exp: "Fahrenheit goes from 32°F to 212°F, which is 212 - 32 = 180 divisions. (The Celsius scale uses 100 divisions.)" },
  { num: 4, level: "Easy", q: "At standard atmospheric pressure, water boils at:", options: ["A) 32°F", "B) 100°F", "C) 180°F", "D) 212°F"], ans: "D) 212°F", exp: "Water boils at 100°C, which equals 212°F. The value 32°F is the ice (melting) point." },
  { num: 5, level: "Easy", q: "Absolute zero (0 K) is equal to:", options: ["A) -273°C", "B) -100°C", "C) 0°C", "D) 273°C"], ans: "A) -273°C", exp: "On the Celsius scale, 0 K corresponds to -273°C. All bodies above this temperature emit thermal radiation." },
  { num: 6, level: "Easy", q: "What is a thermometer?", options: ["A) An instrument used to measure the amount of heat energy stored", "B) An instrument used to measure pressure", "C) An instrument used to measure thermal conductivity", "D) An instrument used to measure the temperature of a body or substance"], ans: "D) An instrument used to measure the temperature of a body or substance", exp: "A thermometer gives a quantitative (numerical) measurement of temperature. The most common scales are Celsius (°C) and Fahrenheit (°F)." },
  { num: 7, level: "Easy", q: "In which direction does heat flow naturally?", options: ["A) From a lower-temperature substance to a higher-temperature substance", "B) From larger objects to smaller objects", "C) From a higher-temperature substance to a lower-temperature substance", "D) From heavier objects to lighter objects"], ans: "C) From a higher-temperature substance to a lower-temperature substance", exp: "Heat always flows from hot to cold, and it stops when both substances reach the same temperature (thermal equilibrium)." },
  { num: 8, level: "Easy", q: "Heat transfer between two substances continues until:", options: ["A) The hotter substance melts", "B) Thermal equilibrium is reached (both substances are at the same temperature)", "C) The cooler substance reaches 0°C", "D) Both substances have the same mass"], ans: "B) Thermal equilibrium is reached (both substances are at the same temperature)", exp: "Heat keeps flowing from the hotter to the cooler substance until both reach the same temperature. This is called thermal equilibrium." },
  { num: 9, level: "Easy", q: "What is sensible heat?", options: ["A) Heat absorbed during a phase change at constant temperature", "B) Heat absorbed or rejected by a substance that causes a change in its temperature", "C) Heat that travels only through a vacuum", "D) Heat stored only in gases"], ans: "B) Heat absorbed or rejected by a substance that causes a change in its temperature", exp: "Sensible heat changes the temperature (you can 'sense' it with a thermometer). Heat that causes a phase change at constant temperature is called latent heat." },
  { num: 10, level: "Easy", q: "The latent heat of vaporization is the energy absorbed during:", options: ["A) Melting of a solid", "B) Vaporization (a liquid changing into vapor)", "C) Freezing of a liquid", "D) Cooling of a gas without any phase change"], ans: "B) Vaporization (a liquid changing into vapor)", exp: "Latent heat of vaporization is absorbed when a liquid becomes vapor. The same amount is released during condensation. Latent heat of fusion is for melting and freezing." },
  { num: 11, level: "Easy", q: "Which statement is the first law of thermodynamics?", options: ["A) Energy can be created from nothing in a heater", "B) Heat can flow from cold to hot without any work", "C) Energy can neither be created nor destroyed; it can only change forms", "D) Energy is destroyed when friction acts"], ans: "C) Energy can neither be created nor destroyed; it can only change forms", exp: "The first law is the conservation of energy principle. Energy entering a system minus energy leaving it equals the change in the system's energy." },
  { num: 12, level: "Easy", q: "What are the three modes of heat transfer?", options: ["A) Conduction, evaporation, and radiation", "B) Convection, compression, and radiation", "C) Conduction, condensation, and expansion", "D) Conduction, convection, and radiation"], ans: "D) Conduction, convection, and radiation", exp: "Heat moves by conduction (through solids), convection (by moving fluids), and radiation (by electromagnetic waves)." },
  { num: 13, level: "Easy", q: "Conduction is most effective in which type of material?", options: ["A) Gases", "B) Liquids", "C) Solids, especially metals", "D) A vacuum"], ans: "C) Solids, especially metals", exp: "Metals have free electrons that carry energy quickly. Gases are poor conductors because their particles are far apart." },
  { num: 14, level: "Easy", q: "What is conduction?", options: ["A) Energy transfer by the motion of a fluid", "B) Energy transfer by electromagnetic waves", "C) Energy transfer by buoyancy forces only", "D) Energy transfer from more energetic particles to neighboring less energetic particles through particle interactions"], ans: "D) Energy transfer from more energetic particles to neighboring less energetic particles through particle interactions", exp: "In conduction, energy passes from particle to particle without the bulk motion of the material." },
  { num: 15, level: "Easy", q: "Why is wood a poor conductor of heat?", options: ["A) It has too many free electrons", "B) It is always very dense", "C) It has no free electrons to carry energy quickly", "D) It has a very high thermal conductivity"], ans: "C) It has no free electrons to carry energy quickly", exp: "Metals conduct well because free electrons carry energy quickly. Insulators like wood do not have free electrons." },
  { num: 16, level: "Easy", q: "What does the negative sign in Fourier's law of heat conduction show?", options: ["A) The heat is lost forever", "B) The thermal conductivity is negative", "C) Heat flows toward the direction of decreasing temperature", "D) The temperature always falls with time"], ans: "C) Heat flows toward the direction of decreasing temperature", exp: "Heat flows from hot to cold, so it moves in the direction in which temperature decreases. The negative sign keeps the heat flow positive in that direction." },
  { num: 17, level: "Easy", q: "What is the SI unit of thermal conductivity (k)?", options: ["A) W/m²·°C", "B) J/kg·°C", "C) W/m·°C", "D) m²/s"], ans: "C) W/m·°C", exp: "Thermal conductivity is measured in W/m·°C (or W/m·K). W/m²·°C is the unit of the convection coefficient h, and m²/s is the unit of thermal diffusivity." },
  { num: 18, level: "Easy", q: "Which is the correct order of heat-conduction ability for the three phases of matter?", options: ["A) Solids > Liquids > Gases", "B) Gases > Liquids > Solids", "C) Liquids > Solids > Gases", "D) All phases conduct equally"], ans: "A) Solids > Liquids > Gases", exp: "Particles are closest together in solids, so energy passes from one particle to the next more easily. Gases have the lowest thermal conductivity." },
  { num: 19, level: "Easy", q: "A high thermal conductivity (k) shows that a material is:", options: ["A) A good conductor of heat", "B) A good thermal insulator", "C) A perfect blackbody", "D) A poor conductor of heat"], ans: "A) A good conductor of heat", exp: "A high k means heat passes through easily. A low k means the material is a poor conductor, which makes it a good insulator." },
  { num: 20, level: "Easy", q: "What causes the fluid motion in natural (free) convection?", options: ["A) Buoyancy forces caused by density differences due to temperature changes", "B) A fan", "C) A pump", "D) Wind"], ans: "A) Buoyancy forces caused by density differences due to temperature changes", exp: "Warm fluid is less dense and rises, while cool fluid is denser and sinks. This creates a natural circulation without any external device." },
  { num: 21, level: "Easy", q: "Which of the following is an example of forced convection?", options: ["A) Warm air rising above a hot radiator", "B) A fan blowing air over a hot surface", "C) Sunlight warming the Earth", "D) Heat moving along a metal rod"], ans: "B) A fan blowing air over a hot surface", exp: "In forced convection, an external source (fan, pump, or wind) moves the fluid. Warm air rising by itself is natural convection." },
  { num: 22, level: "Easy", q: "What is convection heat transfer?", options: ["A) Energy transfer through a vacuum by waves", "B) Energy transfer between two solids in contact", "C) Energy transfer between a solid surface and an adjacent moving fluid", "D) Energy transfer by photons only"], ans: "C) Energy transfer between a solid surface and an adjacent moving fluid", exp: "Convection needs a moving fluid (liquid or gas) next to a surface. The fluid motion carries the heat away." },
  { num: 23, level: "Easy", q: "If there is no fluid motion, how does heat transfer between a solid surface and the adjacent fluid occur?", options: ["A) By pure conduction", "B) By pure radiation", "C) By forced convection", "D) By natural convection"], ans: "A) By pure conduction", exp: "Fluid motion is what turns conduction into convection. Without any motion, only conduction takes place. Faster motion gives a higher heat transfer rate." },
  { num: 24, level: "Easy", q: "Which mode of heat transfer does NOT need a material medium?", options: ["A) Conduction", "B) Natural convection", "C) Forced convection", "D) Radiation"], ans: "D) Radiation", exp: "Radiation travels as electromagnetic waves, so it can pass through a vacuum. This is how the Sun's energy reaches the Earth." },
  { num: 25, level: "Easy", q: "Which bodies emit thermal radiation?", options: ["A) Only bodies hotter than 100°C", "B) All bodies above absolute zero (0 K)", "C) Only black objects", "D) Only solids"], ans: "B) All bodies above absolute zero (0 K)", exp: "Every body above 0 K emits thermal radiation. Solids, liquids, and gases can emit, absorb, and transmit radiation." },
  { num: 26, level: "Easy", q: "Radiation energy transfer occurs at the speed of:", options: ["A) Sound", "B) The wind", "C) Light", "D) The moving fluid"], ans: "C) Light", exp: "Radiation travels as electromagnetic waves (photons), so it moves at the speed of light. This is how solar energy reaches the Earth." },
  { num: 27, level: "Easy", q: "What is a blackbody?", options: ["A) A surface that emits no radiation", "B) A perfect thermal insulator", "C) A surface that is always painted black", "D) An ideal surface that emits the maximum possible radiation at a given temperature"], ans: "D) An ideal surface that emits the maximum possible radiation at a given temperature", exp: "A blackbody emits the maximum radiation, given by the Stefan-Boltzmann law Q = σ·As·Ts⁴. Real surfaces emit less (emissivity ε < 1)." },
  { num: 28, level: "Easy", q: "What is the substructure of a building?", options: ["A) The foundation system that supports the building and transfers loads to the ground", "B) The columns, beams, and floors above the foundation", "C) The roof and the outside walls only", "D) The windows and doors"], ans: "A) The foundation system that supports the building and transfers loads to the ground", exp: "A building has two main parts. The substructure is the foundation (below ground level). The superstructure is everything above the foundation." },
  { num: 29, level: "Easy", q: "What is the superstructure of a building?", options: ["A) The portion of the building above the foundation level, such as columns, beams, floors, and walls", "B) The foundation system under the building", "C) The soil under the building", "D) The underground water pipes"], ans: "A) The portion of the building above the foundation level, such as columns, beams, floors, and walls", exp: "The superstructure is everything above the foundation. The substructure is the foundation that supports the building." },
  { num: 30, level: "Easy", q: "What is the building envelope?", options: ["A) The boundary between the indoor and outdoor environments", "B) The structural steel frame of the building", "C) The ductwork of the HVAC system", "D) The foundation only"], ans: "A) The boundary between the indoor and outdoor environments", exp: "The envelope (or building shell) includes walls, roof, floors, windows, doors, and insulation. It protects against weather and controls heat, air, and moisture transfer." },
  { num: 31, level: "Easy", q: "Which of the following is a component of the building envelope?", options: ["A) The elevator motor", "B) Windows and doors", "C) The fire alarm panel", "D) The office furniture"], ans: "B) Windows and doors", exp: "The envelope includes walls, roof, floors, windows and doors, insulation, air barriers, vapor retarders, and weather stripping and caulking." },
  { num: 32, level: "Easy", q: "What is embodied energy?", options: ["A) The energy used for heating and cooling during the building's service life", "B) The energy stored inside a battery", "C) The heat absorbed by a wall during the day", "D) The total energy consumed throughout a material's life cycle"], ans: "D) The total energy consumed throughout a material's life cycle", exp: "Embodied energy covers manufacturing, construction, and transport of the material. Energy used for heating, cooling, and lighting during use is called operational energy." },
  { num: 33, level: "Easy", q: "How does thermal insulation mainly reduce heat transfer?", options: ["A) By trapping air (or other gas) inside very small pockets", "B) By letting air move freely through the material", "C) By conducting heat away very quickly", "D) By blocking all visible light"], ans: "A) By trapping air (or other gas) inside very small pockets", exp: "Still air is a poor conductor. Tiny pockets stop convection currents from forming, so heat transfer is reduced." },
  { num: 34, level: "Easy", q: "Which of the following is a common thermal insulation material?", options: ["A) Fiberglass", "B) Copper", "C) Steel", "D) Aluminum"], ans: "A) Fiberglass", exp: "Common insulation materials are fiberglass, cellulose, mineral wool, foam, and fiberboard. Copper, steel, and aluminum are good conductors of heat." },
  { num: 35, level: "Easy", q: "What does a LOWER U-factor mean for a window?", options: ["A) Higher heat transfer and worse performance", "B) The window lets in more daylight", "C) The window is always larger", "D) Lower heat transfer and better thermal performance"], ans: "D) Lower heat transfer and better thermal performance", exp: "The U-factor measures how easily heat passes through a window. A lower value means less heat flows through, so the window is more energy efficient." },
  { num: 36, level: "Easy", q: "What are the two main components of a window?", options: ["A) Glazing and a frame", "B) Glazing only", "C) A frame and a door", "D) Insulation and a vapor retarder"], ans: "A) Glazing and a frame", exp: "A window is made of glazing (glass or transparent/translucent plastic) and a frame. Both affect the window's heat transfer." },
  { num: 37, level: "Easy", q: "Single-pane glazing transmits approximately what percentage of the incident solar radiation?", options: ["A) 20%", "B) 50%", "C) 88%", "D) 100%"], ans: "C) 88%", exp: "Single-pane glass lets in about 88% of solar radiation. This gives lots of daylight but also large solar heat gain in summer." },
  { num: 38, level: "Easy", q: "Indoor air quality (IAQ) refers to:", options: ["A) The temperature of the outdoor air", "B) The amount of air inside a duct", "C) The physical, chemical, and biological characteristics of the air inside a building", "D) The wind speed outside the building"], ans: "C) The physical, chemical, and biological characteristics of the air inside a building", exp: "IAQ describes the condition of the air indoors. It directly affects occupant comfort, health, and well-being." },
  { num: 39, level: "Easy", q: "Which of the following is a purpose of ventilating a building?", options: ["A) To cool the building only", "B) To supply fresh oxygen and dilute pollutants such as CO₂ and water vapor", "C) To add moisture to the air only", "D) To reduce outside noise"], ans: "B) To supply fresh oxygen and dilute pollutants such as CO₂ and water vapor", exp: "Ventilation supplies fresh oxygen, removes unpleasant odors, and dilutes water vapor, CO₂, and other indoor pollutants." },
  { num: 40, level: "Easy", q: "What is air infiltration (natural ventilation)?", options: ["A) Air pushed through ducts by a fan", "B) Outdoor air entering through small cracks and gaps in the building envelope", "C) Air moved by a blower", "D) Air cooled by an air-conditioning unit"], ans: "B) Outdoor air entering through small cracks and gaps in the building envelope", exp: "Natural ventilation happens without any mechanical device. Air leaks in through cracks and gaps around windows and doors." },
  { num: 41, level: "Easy", q: "In HVAC, what does the letter 'V' stand for?", options: ["A) Ventilation", "B) Velocity", "C) Vapor", "D) Voltage"], ans: "A) Ventilation", exp: "HVAC means Heating, Ventilation, and Air Conditioning. Mechanical ventilation moves outdoor air into a building using devices such as fans and blowers." },
  { num: 42, level: "Easy", q: "Which of the following is a common source of indoor moisture?", options: ["A) Fiberglass insulation", "B) Dry paint", "C) Cooking and occupant respiration (breathing)", "D) Steel beams"], ans: "C) Cooking and occupant respiration (breathing)", exp: "Moisture is released as water vapor from breathing, cooking, bathing, and cleaning (such as mopping)." },
  { num: 43, level: "Medium", q: "What is 25°C in Kelvin? (Use T(K) = T(°C) + 273.)", options: ["A) 25 K", "B) 248 K", "C) 273 K", "D) 298 K"], ans: "D) 298 K", exp: "Kelvin = Celsius + 273, so 25 + 273 = 298 K." },
  { num: 44, level: "Medium", q: "What is 50°C in Fahrenheit? (Use °F = 1.8 × °C + 32.)", options: ["A) 82°F", "B) 90°F", "C) 122°F", "D) 212°F"], ans: "C) 122°F", exp: "°F = 1.8 × 50 + 32 = 90 + 32 = 122°F. (90°F forgets the +32.)" },
  { num: 45, level: "Medium", q: "A temperature of 300 K is equal to how many degrees Rankine? (Use °R = 1.8 × K.)", options: ["A) 167 R", "B) 540 R", "C) 573 R", "D) 600 R"], ans: "B) 540 R", exp: "°R = 1.8 × 300 = 540 R. The Rankine scale is related to Kelvin by a factor of 1.8." },
  { num: 46, level: "Medium", q: "A temperature change of 30°C is equal to a temperature change of how many Kelvin?", options: ["A) -243 K", "B) 30 K", "C) 273 K", "D) 303 K"], ans: "B) 30 K", exp: "A change (difference) in °C equals the same change in K: ΔT(°C) = ΔT(K). The 273 is only added when converting a temperature, not a difference." },
  { num: 47, level: "Medium", q: "Convert 100°F to Rankine using T(R) = T(°F) + 459.", options: ["A) 68 R", "B) 459 R", "C) 559 R", "D) 672 R"], ans: "C) 559 R", exp: "T(R) = 100 + 459 = 559 R." },
  { num: 48, level: "Medium", q: "A 2 kg metal block has a specific heat of 0.5 kJ/kg·K. How much heat is needed to raise its temperature from 20°C to 70°C?", options: ["A) 25 kJ", "B) 50 kJ", "C) 70 kJ", "D) 100 kJ"], ans: "B) 50 kJ", exp: "Use Q = m·C·ΔT. ΔT = 70 - 20 = 50 K. So Q = 2 × 0.5 × 50 = 50 kJ." },
  { num: 49, level: "Medium", q: "Which situation involves LATENT heat?", options: ["A) Water warming from 20°C to 60°C", "B) Room air warming by 2°C", "C) A metal rod heating from 30°C to 100°C", "D) Ice melting into water at 0°C"], ans: "D) Ice melting into water at 0°C", exp: "Latent heat is absorbed or released during a phase change at constant temperature (such as melting). The other cases change temperature, so they involve sensible heat." },
  { num: 50, level: "Medium", q: "Why does the temperature stay constant while water boils at constant pressure?", options: ["A) The added heat is used for the phase change (latent heat) instead of raising the temperature", "B) No heat is being added", "C) The thermometer stops working at 100°C", "D) Water at 100°C cannot conduct heat"], ans: "A) The added heat is used for the phase change (latent heat) instead of raising the temperature", exp: "During a phase change, the heat goes into breaking the bonds between molecules (latent heat). The temperature rises again only after the phase change is complete." },
  { num: 51, level: "Medium", q: "What is specific heat at constant pressure (Cp)?", options: ["A) The energy needed to melt a unit mass of a solid", "B) The energy needed to raise the pressure by one unit", "C) The energy needed to heat the whole system by one degree, regardless of mass", "D) The energy needed to raise the temperature of a unit mass by one degree at constant pressure"], ans: "D) The energy needed to raise the temperature of a unit mass by one degree at constant pressure", exp: "Specific heat is energy per unit mass per degree. Cp is measured while pressure is kept constant; Cv is measured while volume is kept constant." },
  { num: 52, level: "Medium", q: "A hot cup of coffee cools down in a cold room. The reverse (the coffee heating up by itself from the cool air) never happens. Which law explains this?", options: ["A) The second law of thermodynamics", "B) The first law of thermodynamics", "C) Newton's law of cooling", "D) Fourier's law of conduction"], ans: "A) The second law of thermodynamics", exp: "The first law only checks the energy balance. The second law gives the direction of the process: heat flows from hot to cold, not the other way." },
  { num: 53, level: "Medium", q: "Which statement about the first and second laws is correct?", options: ["A) The first law gives the direction, and the second law gives the amount", "B) The first law deals with the amount of energy, and the second law deals with its quality and direction", "C) Both laws apply only to electrical systems", "D) A process needs to satisfy only the first law to occur"], ans: "B) The first law deals with the amount of energy, and the second law deals with its quality and direction", exp: "A process must satisfy both laws to occur. The first law is an energy balance. The second law explains the direction of the process and how energy quality degrades." },
  { num: 54, level: "Medium", q: "A resistor heats a room with electric current. Heat flowing from the room back into the wires to generate electricity never happens. What does this show?", options: ["A) The first law is violated", "B) Energy is destroyed in the wires", "C) The room is losing energy to space", "D) The first law is satisfied (energy balance), but the second law prevents the reverse direction"], ans: "D) The first law is satisfied (energy balance), but the second law prevents the reverse direction", exp: "In both directions the energy balance could work, but only one direction actually happens. The second law decides the direction." },
  { num: 55, level: "Medium", q: "Which change would INCREASE the rate of heat conduction through a plane wall (other factors unchanged)?", options: ["A) Making the wall thicker", "B) Reducing the wall area", "C) Making the wall thinner", "D) Reducing the temperature difference"], ans: "C) Making the wall thinner", exp: "In Q = k·A·ΔT/L, the rate increases with larger A, larger ΔT, and smaller thickness L." },
  { num: 56, level: "Medium", q: "Which gas has the highest thermal conductivity?", options: ["A) Helium (M = 4)", "B) Air (M ≈ 29)", "C) Argon (M = 40)", "D) All gases have the same conductivity"], ans: "A) Helium (M = 4)", exp: "The thermal conductivity of a gas increases as its molar mass decreases. Helium has the smallest molar mass here, so it conducts heat best." },
  { num: 57, level: "Medium", q: "For most liquids, what happens to thermal conductivity as temperature increases?", options: ["A) It increases", "B) It stays constant", "C) It becomes zero", "D) It decreases (water is a notable exception)"], ans: "D) It decreases (water is a notable exception)", exp: "Most liquids conduct slightly less heat when they get hotter. Water is the exception to this trend." },
  { num: 58, level: "Medium", q: "How does the thermal conductivity of an alloy usually compare with that of its pure metals?", options: ["A) It is always exactly between the two metals", "B) It is higher than both metals", "C) It is the same as the heavier metal", "D) It is usually much lower than that of either pure metal"], ans: "D) It is usually much lower than that of either pure metal", exp: "Mixing two metals disturbs the flow of free electrons, so an alloy often conducts heat much worse than either constituent metal." },
  { num: 59, level: "Medium", q: "How does the thermal conductivity of a gas change when its temperature increases?", options: ["A) It decreases", "B) It stays exactly constant", "C) It increases", "D) It becomes negative"], ans: "C) It increases", exp: "For gases, k increases with temperature. It also increases as the molar mass decreases." },
  { num: 60, level: "Medium", q: "Why do solids generally conduct heat better than gases?", options: ["A) Their particles are farther apart", "B) Their particles are more closely packed, so energy transfers more effectively", "C) Their particles are heavier than gas particles", "D) Solids have a lower density than gases"], ans: "B) Their particles are more closely packed, so energy transfers more effectively", exp: "Closely packed particles pass energy to each other easily. This gives the order Solids > Liquids > Gases." },
  { num: 61, level: "Medium", q: "A material has a HIGH thermal diffusivity (α = k / ρCp). What does this mean?", options: ["A) It heats up and cools down quickly", "B) It stores a lot of heat and responds slowly", "C) It is a perfect insulator", "D) It has a very low thermal conductivity"], ans: "A) It heats up and cools down quickly", exp: "Diffusivity is the ratio of heat conducted to heat stored. High diffusivity means the material conducts heat faster than it stores it, so its temperature changes quickly." },
  { num: 62, level: "Medium", q: "Compared with natural convection, forced convection generally gives:", options: ["A) Higher heat transfer rates, but it needs external energy to move the fluid", "B) Lower heat transfer rates and needs no energy at all", "C) The same heat transfer rate", "D) No heat transfer"], ans: "A) Higher heat transfer rates, but it needs external energy to move the fluid", exp: "Faster fluid flow gives higher heat transfer. A fan or pump uses external energy, while natural convection relies only on density differences." },
  { num: 63, level: "Medium", q: "In Newton's law of cooling, Q = h·A·(Ts - T∞), what does T∞ represent?", options: ["A) The temperature of the surface", "B) The temperature of the fluid far away from the surface", "C) The temperature at the center of the solid", "D) The temperature of the surrounding walls"], ans: "B) The temperature of the fluid far away from the surface", exp: "Ts is the surface temperature and T∞ is the fluid temperature sufficiently far from the surface." },
  { num: 64, level: "Medium", q: "What is the SI unit of the convection heat transfer coefficient (h)?", options: ["A) W/m·K", "B) W/m²·K", "C) K/W", "D) m²/s"], ans: "B) W/m²·K", exp: "From Q = h·As·(Ts - T∞), h = Q/(As·ΔT), so its unit is W/m²·K. W/m·K is the unit of thermal conductivity k." },
  { num: 65, level: "Medium", q: "For opaque solids such as metals, wood, and rocks, thermal radiation is usually treated as:", options: ["A) A volume phenomenon", "B) A conduction effect", "C) A convection effect", "D) A surface phenomenon"], ans: "D) A surface phenomenon", exp: "Opaque solids do not transmit radiation, so emission and absorption happen at the surface." },
  { num: 66, level: "Medium", q: "What is the emissivity (ε) of a real surface?", options: ["A) A value always greater than 1", "B) A value between 0 and 1 (a blackbody has ε = 1)", "C) Always equal to zero", "D) Always equal to the constant σ"], ans: "B) A value between 0 and 1 (a blackbody has ε = 1)", exp: "Emissivity compares a real surface with a blackbody. Real surfaces emit less radiation than a blackbody, so ε is less than 1." },
  { num: 67, level: "Medium", q: "What is the unit of the thermal resistance of a wall, R = L/(k·A)?", options: ["A) W/m·K", "B) K/W", "C) W/m²·K", "D) m²/s"], ans: "B) K/W", exp: "Resistance = temperature difference / heat flow rate, so the unit is K/W (or °C/W). A larger R means less heat flows." },
  { num: 68, level: "Medium", q: "What is the formula for convection thermal resistance?", options: ["A) R = L/(k·A)", "B) R = h·As", "C) R = As/h", "D) R = 1/(h·As)"], ans: "D) R = 1/(h·As)", exp: "Since Q = h·As·ΔT and Q = ΔT/R, we get R = 1/(h·As). The expression L/(k·A) is the conduction resistance of a wall." },
  { num: 69, level: "Medium", q: "Which expression gives the radiation thermal resistance?", options: ["A) R_rad = h_rad·As", "B) R_rad = L/(k·As)", "C) R_rad = σ·As", "D) R_rad = 1/(h_rad·As)"], ans: "D) R_rad = 1/(h_rad·As)", exp: "Radiation can be written as Q = h_rad·As·(Ts - Tsurr), so the resistance is 1/(h_rad·As), in the same way as for convection." },
  { num: 70, level: "Medium", q: "In the thermal-electrical analogy, the heat flow rate corresponds to which electrical quantity?", options: ["A) Voltage", "B) Electrical resistance", "C) Capacitance", "D) Electric current"], ans: "D) Electric current", exp: "Temperature difference ↔ voltage, heat flow rate ↔ electric current, thermal resistance ↔ electrical resistance. So Q = (T1 - T2)/R looks like I = (V1 - V2)/R." },
  { num: 71, level: "Medium", q: "In Q = U·A·ΔT, the product U·A is equal to:", options: ["A) R_total", "B) 1 / R_total", "C) R_total × ΔT", "D) 1 / ΔT"], ans: "B) 1 / R_total", exp: "Since Q = ΔT / R_total and Q = U·A·ΔT, we get U·A = 1 / R_total." },
  { num: 72, level: "Medium", q: "How does a well-designed building envelope help?", options: ["A) It increases the load on the HVAC system", "B) It lets heat pass freely in and out", "C) It reduces energy loss and lowers heating and cooling loads", "D) It removes the need for a foundation"], ans: "C) It reduces energy loss and lowers heating and cooling loads", exp: "A good envelope controls heat, air, and moisture transfer. This improves comfort and the efficiency of the HVAC system." },
  { num: 73, level: "Medium", q: "Which list describes what a high-performance building envelope should provide?", options: ["A) High air leakage, no insulation, and high cooling loads", "B) Maximum embodied energy and very thin walls", "C) Airtightness, thermal insulation, reduced heating and cooling loads, and low embodied energy", "D) Large openings and no air barriers"], ans: "C) Airtightness, thermal insulation, reduced heating and cooling loads, and low embodied energy", exp: "A high-performance envelope is airtight, well insulated, reduces loads, and uses materials with low embodied energy." },
  { num: 74, level: "Medium", q: "Which of the following is an example of OPERATIONAL energy?", options: ["A) Energy used for heating, cooling, and lighting during the building's service life", "B) Energy used to manufacture insulation", "C) Energy used to transport bricks to the site", "D) Energy used to construct the walls"], ans: "A) Energy used for heating, cooling, and lighting during the building's service life", exp: "Operational energy is used while the building is in service. The other options are embodied energy, used in material production, transport, and construction." },
  { num: 75, level: "Medium", q: "Which of the following is an example of INDIRECT embodied energy?", options: ["A) Energy used directly in manufacturing the material", "B) Energy used for transportation and supporting processes", "C) Energy used directly in construction on site", "D) Energy used for heating the finished building"], ans: "B) Energy used for transportation and supporting processes", exp: "Direct energy is used in manufacturing and construction. Indirect energy is used in supporting processes and transportation." },
  { num: 76, level: "Medium", q: "In the insulation chart (resistance per mm), which material has the HIGHEST thermal resistance per mm?", options: ["A) Layered reflective films with air voids", "B) Fiberglass (loose and blown fill)", "C) Cellulose (loose and blown fill)", "D) Rock wool (loose and blown fill)"], ans: "A) Layered reflective films with air voids", exp: "The chart shows layered reflective films at about 0.06 m²·°C/W per mm. Loose-fill fiberglass is the lowest at about 0.02." },
  { num: 77, level: "Medium", q: "What happens when fibrous insulation is compressed?", options: ["A) Smaller air pockets form, which can increase the resistance to heat transfer", "B) Air pockets become larger and resistance falls", "C) Nothing changes at all", "D) The insulation stops trapping air"], ans: "A) Smaller air pockets form, which can increase the resistance to heat transfer", exp: "Compression puts more fibrous material into the same thickness and makes smaller air pockets. This is why density affects insulation performance." },
  { num: 78, level: "Medium", q: "What is the effect of high heat capacity in walls and floors?", options: ["A) They store more thermal energy and show greater thermal lag (slower temperature response)", "B) They store less thermal energy", "C) They heat up instantly", "D) They have zero thermal diffusivity"], ans: "A) They store more thermal energy and show greater thermal lag (slower temperature response)", exp: "High heat capacity materials are useful for thermal energy storage and peak load shifting." },
  { num: 79, level: "Medium", q: "Which statement describes Low-E (low-emissivity) coatings correctly?", options: ["A) They block visible light and absorb infrared radiation", "B) They reflect visible light and let infrared pass", "C) They are thick layers that block all radiation", "D) They are transparent to visible light and reflect infrared (heat) radiation"], ans: "D) They are transparent to visible light and reflect infrared (heat) radiation", exp: "Low-E coatings are extremely thin layers. They let daylight in but reflect heat radiation, which lowers the window's U-factor." },
  { num: 80, level: "Medium", q: "How does tinted (heat-absorbing) glass reduce solar heat?", options: ["A) It absorbs part of the solar radiation, but the warm glass re-radiates some heat indoors", "B) It reflects all solar radiation with a metal layer", "C) It transmits about 88% of the solar radiation", "D) It cools the glass with trapped gas"], ans: "A) It absorbs part of the solar radiation, but the warm glass re-radiates some heat indoors", exp: "Tinted glass absorbs heat, so the glass gets warmer and emits some of that heat toward the indoor space. This is why it is less effective than reflective glass." },
  { num: 81, level: "Medium", q: "Why is reflective glazing generally more effective than tinted glazing for solar control?", options: ["A) It absorbs more heat in the glass", "B) It reflects heat instead of absorbing it", "C) It lets in more daylight", "D) It has no coating"], ans: "B) It reflects heat instead of absorbing it", exp: "A semi-transparent metallic layer reflects infrared radiation. Because the heat is reflected, the glass does not heat up and re-radiate it." },
  { num: 82, level: "Medium", q: "Which of the following affects the whole-window U-factor?", options: ["A) Frame material and design", "B) The color of the curtains", "C) The floor area of the building", "D) The insulation under the floor"], ans: "A) Frame material and design", exp: "The whole-window U-factor depends on glazing type, frame material and design, window size, glazing coatings, and the gas between the panes." },
  { num: 83, level: "Medium", q: "Which gases are commonly used between the panes of insulated glazing?", options: ["A) Dry air, argon, or krypton", "B) Oxygen or hydrogen", "C) Humid air", "D) Carbon monoxide"], ans: "A) Dry air, argon, or krypton", exp: "A sealed layer of dry air or an inert gas such as argon or krypton reduces heat transfer through the window." },
  { num: 84, level: "Medium", q: "Which combination of features describes 'super glazing'?", options: ["A) A single pane of clear glass with no coating", "B) A thick tinted pane only", "C) A pane with a plastic frame and no gas fill", "D) Multiple Low-E coatings, low-conductivity gas fills, barriers against convection, and insulated frames and spacers"], ans: "D) Multiple Low-E coatings, low-conductivity gas fills, barriers against convection, and insulated frames and spacers", exp: "Super glazing combines many features to give very high thermal resistance, much better than conventional insulated glazing." },
  { num: 85, level: "Medium", q: "Radon and products of combustion belong to which category of indoor air contaminants?", options: ["A) Gases and other odor-causing compounds", "B) Biologically active organisms", "C) Fine particulate matter", "D) Building insulation materials"], ans: "A) Gases and other odor-causing compounds", exp: "The three categories are: biologically active organisms (bacteria, viruses, mold), gases and odor-causing compounds (combustion products, radon), and fine particulate matter (dust, asbestos)." },
  { num: 86, level: "Medium", q: "Which statement lists the three basic requirements that indoor air must satisfy?", options: ["A) High CO₂ levels, no air movement, and a fixed temperature of 30°C", "B) Zero water vapor, high odor levels, and still air", "C) Only comfortable temperature and nothing else", "D) Normal concentrations of respiratory gases, adequately diluted contaminants, and thermally comfortable conditions"], ans: "D) Normal concentrations of respiratory gases, adequately diluted contaminants, and thermally comfortable conditions", exp: "Good indoor air must have normal oxygen/CO₂ levels, keep airborne contaminants diluted, and provide thermal comfort." },
  { num: 87, level: "Medium", q: "Why is ventilation still needed in a modern, tightly sealed, highly insulated building?", options: ["A) To increase heat loss through the walls", "B) To lower the building's embodied energy", "C) To make the insulation thicker", "D) To remove indoor pollutants and supply fresh air"], ans: "D) To remove indoor pollutants and supply fresh air", exp: "Tight envelopes reduce energy loss, but they also trap pollutants. Ventilation keeps indoor air healthy." },
  { num: 88, level: "Medium", q: "What can happen if a densely occupied space has insufficient ventilation?", options: ["A) CO₂ concentration drops", "B) The air becomes fresher", "C) Humidity always falls", "D) Indoor contaminants build up and CO₂ concentration can increase"], ans: "D) Indoor contaminants build up and CO₂ concentration can increase", exp: "Poor ventilation hurts comfort and short-term and long-term health because contaminants and CO₂ are not diluted." },
  { num: 89, level: "Medium", q: "Which pair of effects of excess moisture in buildings is correct?", options: ["A) Wood can decay and rot, and iron or steel can corrode", "B) Wood becomes stronger, and iron becomes harder", "C) Wood shrinks when it gets wetter, and steel melts", "D) Moisture has no effect on either material"], ans: "A) Wood can decay and rot, and iron or steel can corrode", exp: "High humidity can cause decay and rotting of wood, and moisture promotes corrosion of iron and steel. Uneven moisture also causes wood to warp." },
  { num: 90, level: "Hard", q: "A temperature difference of 36°F is equal to a difference of how many °C? (The Fahrenheit scale has 180 divisions and the Celsius scale has 100 between ice and boiling water.)", options: ["A) 10°C", "B) 20°C", "C) 36°C", "D) 68°C"], ans: "B) 20°C", exp: "Each °C equals 1.8°F, so 36°F ÷ 1.8 = 20°C. Only the +32 is dropped because this is a difference, not a temperature." },
  { num: 91, level: "Hard", q: "3 kg of oil (specific heat 2.0 kJ/kg·K) is cooled from 90°C to 40°C. How much heat is removed?", options: ["A) 100 kJ", "B) 150 kJ", "C) 300 kJ", "D) 540 kJ"], ans: "C) 300 kJ", exp: "Q = m·C·ΔT = 3 × 2.0 × (90 - 40) = 3 × 2.0 × 50 = 300 kJ." },
  { num: 92, level: "Hard", q: "A plane wall has k = 0.5 W/m·K, area A = 10 m², and thickness L = 0.2 m. The temperature difference across it is 20 K. What is the heat conduction rate?", options: ["A) 20 W", "B) 100 W", "C) 500 W", "D) 1000 W"], ans: "C) 500 W", exp: "Q = k·A·ΔT/L = 0.5 × 10 × 20 / 0.2 = 100 / 0.2 = 500 W. (100 W forgets to divide by L.)" },
  { num: 93, level: "Hard", q: "An aluminum pan bottom (k = 237 W/m·°C, area 0.0314 m², thickness 0.4 cm) transfers heat at 800 W. About what is the temperature difference across the pan bottom?", options: ["A) 0.43°C", "B) 4.3°C", "C) 43°C", "D) 430°C"], ans: "A) 0.43°C", exp: "ΔT = Q·L / (k·A) = 800 × 0.004 / (237 × 0.0314) = 3.2 / 7.44 ≈ 0.43°C. Aluminum conducts heat very well, so the temperature drop is tiny." },
  { num: 94, level: "Hard", q: "A wall's thickness is doubled and its area is also doubled. The material and the temperature difference stay the same. What happens to the conduction heat flow rate (Q = k·A·ΔT/L)?", options: ["A) It is cut in half", "B) It doubles", "C) It stays the same", "D) It becomes four times larger"], ans: "C) It stays the same", exp: "Q is proportional to A/L. Doubling both A and L gives (2A)/(2L) = A/L, so Q does not change." },
  { num: 95, level: "Hard", q: "A wall has k = 0.8 W/m·K, thickness 25 cm, and area 12 m². The inside surface is at 22°C and the outside surface is at 2°C. What is the heat loss through the wall?", options: ["A) 192 W", "B) 768 W", "C) 1536 W", "D) 3072 W"], ans: "B) 768 W", exp: "Convert 25 cm = 0.25 m. Q = k·A·ΔT/L = 0.8 × 12 × 20 / 0.25 = 192 / 0.25 = 768 W." },
  { num: 96, level: "Hard", q: "A board 0.05 m thick with area 2 m² passes 40 W when the temperature difference across it is 5 K. What is its thermal conductivity?", options: ["A) 0.02 W/m·K", "B) 0.1 W/m·K", "C) 0.2 W/m·K", "D) 2.0 W/m·K"], ans: "C) 0.2 W/m·K", exp: "From Q = k·A·ΔT/L, k = Q·L / (A·ΔT) = 40 × 0.05 / (2 × 5) = 2 / 10 = 0.2 W/m·K." },
  { num: 97, level: "Hard", q: "A material has k = 1.0 W/m·K, density 2000 kg/m³, and Cp = 1000 J/kg·K. What is its thermal diffusivity?", options: ["A) 2×10⁻³ m²/s", "B) 5×10⁻⁴ m²/s", "C) 5×10⁻⁷ m²/s", "D) 2×10⁶ m²/s"], ans: "C) 5×10⁻⁷ m²/s", exp: "α = k / (ρ·Cp) = 1.0 / (2000 × 1000) = 1.0 / (2×10⁶) = 5×10⁻⁷ m²/s." },
  { num: 98, level: "Hard", q: "A surface with area 2 m² is at 40°C. The air far from it is at 20°C and h = 10 W/m²·K. What is the convection heat transfer rate?", options: ["A) 200 W", "B) 400 W", "C) 600 W", "D) 800 W"], ans: "B) 400 W", exp: "Q = h·As·(Ts - T∞) = 10 × 2 × (40 - 20) = 400 W." },
  { num: 99, level: "Hard", q: "A hot surface with area 0.02 m² is at 100°C. The surrounding air is at 20°C. The surface loses 160 W by convection only. What is the convection coefficient h?", options: ["A) 50 W/m²·K", "B) 100 W/m²·K", "C) 160 W/m²·K", "D) 200 W/m²·K"], ans: "B) 100 W/m²·K", exp: "h = Q / (As·(Ts - T∞)) = 160 / (0.02 × 80) = 160 / 1.6 = 100 W/m²·K." },
  { num: 100, level: "Hard", q: "A 1.5 m² hot plate loses 450 W by convection to air at 25°C. The convection coefficient is 15 W/m²·K. What is the plate surface temperature?", options: ["A) 35°C", "B) 45°C", "C) 55°C", "D) 75°C"], ans: "B) 45°C", exp: "Q = h·As·(Ts - T∞), so Ts - T∞ = 450 / (15 × 1.5) = 20 K. Then Ts = 25 + 20 = 45°C." },
  { num: 101, level: "Hard", q: "A blackbody surface (ε = 1) of area 1 m² is at 400 K. Using σ = 5.67×10⁻⁸ W/m²·K⁴, what is the maximum radiation it emits?", options: ["A) 363 W", "B) 1452 W", "C) 2268 W", "D) 5808 W"], ans: "B) 1452 W", exp: "Stefan-Boltzmann law: Q = σ·As·Ts⁴ = 5.67×10⁻⁸ × 1 × 400⁴ = 5.67×10⁻⁸ × 2.56×10¹⁰ ≈ 1452 W." },
  { num: 102, level: "Hard", q: "The absolute temperature of a blackbody is doubled. By what factor does the radiation it emits increase?", options: ["A) 2 times", "B) 4 times", "C) 8 times", "D) 16 times"], ans: "D) 16 times", exp: "Emitted radiation is proportional to Ts⁴. Doubling T gives 2⁴ = 16 times more radiation." },
  { num: 103, level: "Hard", q: "A person stands in a room kept at 22°C. The inside surfaces of the walls are at 10°C in winter and 25°C in summer. Which statement is correct about the radiation heat loss from the person?", options: ["A) It is larger in winter (about 152 W) than in summer (about 40.9 W) because the walls are colder", "B) It is the same in both seasons because the air temperature is the same", "C) It is larger in summer because the walls are warmer", "D) It is zero in both seasons because radiation needs air"], ans: "A) It is larger in winter (about 152 W) than in summer (about 40.9 W) because the walls are colder", exp: "Net radiation depends on the surface temperatures (Ts⁴ - Tsurr⁴), not on the air temperature. Colder walls take more radiation from the person." },
  { num: 104, level: "Hard", q: "A surface with ε = 0.8 and area 2 m² is at 500 K. How much radiation does it emit? (σ = 5.67×10⁻⁸ W/m²·K⁴)", options: ["A) 1418 W", "B) 2835 W", "C) 5670 W", "D) 7088 W"], ans: "C) 5670 W", exp: "Q = ε·σ·As·Ts⁴ = 0.8 × 5.67×10⁻⁸ × 2 × 500⁴ = 0.8 × 5.67×10⁻⁸ × 2 × 6.25×10¹⁰ ≈ 5670 W. (7088 W forgets ε.)" },
  { num: 105, level: "Hard", q: "A surface with ε = 0.9 and area 1 m² is at 400 K inside a much larger enclosure at 300 K. What is the net radiation heat transfer? (σ = 5.67×10⁻⁸ W/m²·K⁴)", options: ["A) 446 W", "B) 893 W", "C) 992 W", "D) 1306 W"], ans: "B) 893 W", exp: "Q = ε·σ·As·(Ts⁴ - Tsurr⁴) = 0.9 × 5.67×10⁻⁸ × (400⁴ - 300⁴) = 0.9 × 5.67×10⁻⁸ × 1.75×10¹⁰ ≈ 893 W. (992 W forgets ε.)" },
  { num: 106, level: "Hard", q: "A person loses 86.4 W by convection and 81.7 W by radiation. What is the total rate of heat transfer from the person?", options: ["A) 4.7 W", "B) 81.7 W", "C) 86.4 W", "D) 168.1 W"], ans: "D) 168.1 W", exp: "The two modes happen at the same time, so they add: 86.4 + 81.7 = 168.1 W." },
  { num: 107, level: "Hard", q: "Two black parallel plates (300 K and 200 K) are 1 cm apart with air between them. Per m², conduction through the air is 219 W and radiation between the plates is 368 W. What is the total heat transfer?", options: ["A) 149 W", "B) 219 W", "C) 368 W", "D) 587 W"], ans: "D) 587 W", exp: "Conduction and radiation are added: 219 + 368 = 587 W." },
  { num: 108, level: "Hard", q: "In the parallel-plate example, heat transfer through urethane insulation (k = 0.026 W/m·K) is lower than through the air gap, even though air's conductivity (0.0219 W/m·K) is lower. Why?", options: ["A) Urethane is a better conductor than air, so it moves heat away faster", "B) Air has no conduction at all", "C) The urethane blocks direct radiation between the plates, while air lets radiation pass through", "D) Urethane has no thermal conductivity"], ans: "C) The urethane blocks direct radiation between the plates, while air lets radiation pass through", exp: "Through air, heat moves by conduction AND direct radiation (219 + 368 = 587 W). Opaque insulation blocks direct radiation." },
  { num: 109, level: "Hard", q: "A surface at 60°C is in a room at 20°C. Its area is 2 m², the convection coefficient is h = 8 W/m²·K, and the radiation coefficient is h_rad = 6 W/m²·K. What is the total heat loss?", options: ["A) 480 W", "B) 640 W", "C) 1120 W", "D) 2240 W"], ans: "C) 1120 W", exp: "Convection and radiation happen together, so they add: Q = (h + h_rad)·As·ΔT = (8 + 6) × 2 × 40 = 1120 W." },
  { num: 110, level: "Hard", q: "Two large black plates at 300 K and 200 K are separated by an evacuated gap. What is the heat transfer per m²? (σ = 5.67×10⁻⁸ W/m²·K⁴)", options: ["A) 0 W", "B) 219 W", "C) 368 W", "D) 587 W"], ans: "C) 368 W", exp: "With no air, there is no conduction or convection. Only radiation remains: Q = σ·A·(300⁴ - 200⁴) = 5.67×10⁻⁸ × 6.5×10⁹ ≈ 368 W." },
  { num: 111, level: "Hard", q: "Superinsulation with k = 0.00002 W/m·K fills a 1 cm gap between plates at 300 K and 200 K. What is the heat transfer per m²?", options: ["A) 0.2 W", "B) 2 W", "C) 20 W", "D) 260 W"], ans: "A) 0.2 W", exp: "Q = k·A·ΔT/L = 0.00002 × 1 × 100 / 0.01 = 0.2 W. Superinsulation is extremely effective." },
  { num: 112, level: "Hard", q: "Between two plates at 300 K and 200 K, which gap filling gives the LOWEST heat transfer?", options: ["A) Atmospheric air (587 W)", "B) An evacuated space (368 W)", "C) Urethane insulation (260 W)", "D) Superinsulation (0.2 W)"], ans: "D) Superinsulation (0.2 W)", exp: "The layers of superinsulation block direct radiation, and their very low apparent conductivity keeps conduction tiny." },
  { num: 113, level: "Hard", q: "A wall has thickness L = 0.1 m, k = 0.4 W/m·K, and area A = 5 m². The temperature difference across the wall is 30 K. What is the heat flow rate?", options: ["A) 60 W", "B) 150 W", "C) 300 W", "D) 600 W"], ans: "D) 600 W", exp: "First find R = L/(kA) = 0.1/(0.4×5) = 0.05 K/W. Then Q = ΔT/R = 30/0.05 = 600 W." },
  { num: 114, level: "Hard", q: "A surface has h = 25 W/m²·K and area 4 m². What is its convection resistance?", options: ["A) 0.01 K/W", "B) 0.04 K/W", "C) 0.16 K/W", "D) 100 K/W"], ans: "A) 0.01 K/W", exp: "R_conv = 1/(h·As) = 1/(25×4) = 1/100 = 0.01 K/W." },
  { num: 115, level: "Hard", q: "A wall network has three resistances in series: R_conv,1 = 0.02 K/W, R_wall = 0.05 K/W, and R_conv,2 = 0.03 K/W. The inside air is at 25°C and the outside air is at -5°C. What is the heat flow rate?", options: ["A) 30 W", "B) 300 W", "C) 600 W", "D) 3000 W"], ans: "B) 300 W", exp: "Series resistances add: R_total = 0.02 + 0.05 + 0.03 = 0.10 K/W. ΔT = 25 - (-5) = 30 K. Q = ΔT/R_total = 30/0.10 = 300 W." },
  { num: 116, level: "Hard", q: "A wall (A = 10 m²) has inside air at 20°C (h = 10 W/m²·K) and outside air at 0°C (h = 25 W/m²·K). The wall has L = 0.2 m and k = 0.5 W/m·K. What is the heat flow rate?", options: ["A) 185 W", "B) 370 W", "C) 500 W", "D) 1850 W"], ans: "B) 370 W", exp: "R_conv,1 = 1/(10×10) = 0.01, R_wall = 0.2/(0.5×10) = 0.04, R_conv,2 = 1/(25×10) = 0.004 K/W. R_total = 0.054 K/W. Q = 20/0.054 ≈ 370 W." },
  { num: 117, level: "Hard", q: "Inside air is at 30°C and outside air is at 10°C. The resistances in series are R_conv,1 = 0.2 K/W, R_wall = 0.5 K/W, and R_conv,2 = 0.3 K/W. What is the temperature of the OUTER wall surface (T2)?", options: ["A) 6°C", "B) 10°C", "C) 16°C", "D) 26°C"], ans: "C) 16°C", exp: "R_total = 0.2 + 0.5 + 0.3 = 1.0 K/W, so Q = 20/1.0 = 20 W. The outer surface is above outside air by Q × R_conv,2 = 20 × 0.3 = 6 K. So T2 = 10 + 6 = 16°C." },
  { num: 118, level: "Hard", q: "A wall network has a total thermal resistance R_total = 0.10 K/W. What is the value of UA in Q = UA·ΔT?", options: ["A) 0.1 W/K", "B) 3 W/K", "C) 10 W/K", "D) 30 W/K"], ans: "C) 10 W/K", exp: "UA = 1 / R_total = 1 / 0.10 = 10 W/K." },
  { num: 119, level: "Hard", q: "A window has U = 2.0 W/m²·K and area 3 m². The temperature difference between inside and outside is 15 K. What is the heat transfer rate?", options: ["A) 30 W", "B) 60 W", "C) 75 W", "D) 90 W"], ans: "D) 90 W", exp: "Q = U·A·ΔT = 2.0 × 3 × 15 = 90 W." },
  { num: 120, level: "Hard", q: "As the average temperature of an insulation material increases, what usually happens?", options: ["A) Its thermal conductivity increases slightly and its R-value decreases slightly", "B) Its thermal conductivity decreases and its R-value increases", "C) Both stay exactly constant at all temperatures", "D) Its R-value becomes infinite"], ans: "A) Its thermal conductivity increases slightly and its R-value decreases slightly", exp: "For most insulation materials, k rises a little with temperature, so the R-value falls a little." },
  { num: 121, level: "Hard", q: "Which wall material is best for delaying heat transfer and reducing indoor temperature swings?", options: ["A) A thin steel sheet", "B) A thick concrete or masonry wall", "C) A thin aluminum panel", "D) A single sheet of window glass"], ans: "B) A thick concrete or masonry wall", exp: "Concrete and masonry have high heat capacity and low thermal diffusivity. They store a lot of heat and pass it slowly, which creates thermal lag." },
  { num: 122, level: "Hard", q: "A designer uses reflective glazing in an office building in a hot climate. What is a possible drawback?", options: ["A) It increases solar heat gain", "B) It absorbs infrared radiation and heats the room", "C) It transmits more daylight than clear glass", "D) Less daylight enters, so more electricity may be needed for artificial lighting"], ans: "D) Less daylight enters, so more electricity may be needed for artificial lighting", exp: "Reflective glazing cuts solar heat gain, but it also reduces visible daylight, which can increase artificial lighting electricity use." },
  { num: 123, level: "Hard", q: "A Low-E coating faces the sealed gap of a double-pane window. What does it do on a cold winter night?", options: ["A) It absorbs all indoor heat and releases it outdoors", "B) It reflects infrared heat back toward the warm indoor side, reducing heat loss", "C) It blocks visible light, so the room becomes dark", "D) It increases the window's U-factor"], ans: "B) It reflects infrared heat back toward the warm indoor side, reducing heat loss", exp: "Low-E coatings are transparent to visible light but reflect infrared (heat). At night or in cold climates this reduces heat loss." },
  { num: 124, level: "Hard", q: "A building in a cold climate wants to use free solar heat in winter. Which window choice is best?", options: ["A) Glazing with a low-solar-gain Low-E coating", "B) Heavily tinted glazing", "C) Glazing with a high-solar-gain Low-E coating", "D) Reflective glazing with a very low shading coefficient"], ans: "C) Glazing with a high-solar-gain Low-E coating", exp: "A high-solar-gain Low-E coating lets winter solar heat enter while still reducing heat loss." },
  { num: 125, level: "Hard", q: "A building owner adds thick insulation and seals every air leak. What is the best action to keep the indoor air healthy?", options: ["A) Add more insulation to block pollutants", "B) Close all vents so pollutants cannot move", "C) Do nothing, because a tighter building always has better air", "D) Provide adequate (mechanical) ventilation to supply fresh air and remove pollutants"], ans: "D) Provide adequate (mechanical) ventilation to supply fresh air and remove pollutants", exp: "A tight, well-insulated envelope saves energy, but it also traps pollutants and moisture. Ventilation is still needed for good indoor air quality." },
  { num: 126, level: "Hard", q: "Which wall design is MOST likely to trap moisture inside the wall?", options: ["A) A leaky wall with little insulation that dries easily", "B) A well-ventilated, uninsulated attic space", "C) A highly insulated, tightly sealed cavity with a vapor retarder or air barrier installed incorrectly", "D) A masonry wall with good paths for drying"], ans: "C) A highly insulated, tightly sealed cavity with a vapor retarder or air barrier installed incorrectly", exp: "Tight, highly insulated cavities with wrongly placed vapor retarders or air barriers block drying and let moisture build up." },
  { num: 127, level: "Hard", q: "Which set of strategies gives the best moisture control in a building?", options: ["A) Seal every layer completely so no moisture can ever move", "B) Remove all ventilation to keep outdoor air out", "C) Limit rain and groundwater entry, ventilate moisture sources, use vapor retarders and air barriers properly, and let assemblies dry", "D) Use vapor retarders everywhere without thinking about drying"], ans: "C) Limit rain and groundwater entry, ventilate moisture sources, use vapor retarders and air barriers properly, and let assemblies dry", exp: "Good moisture control keeps water out, removes moisture where it is made, manages vapor movement, and still allows drying." }
  ];

let currentBankFilter = "all";
const revealedAnswers = new Set();

function getCurrentPageKey() {
  return document.body.getAttribute("data-page");
}

// ================= QUIZZES & FINAL EXAM =================
function renderQuiz() {
  const pageKey = getCurrentPageKey();
  const container = document.getElementById("quiz-container");
  if (!container || !quizzes[pageKey]) return;

  const questions = quizzes[pageKey];
  container.innerHTML = "";

  questions.forEach((item, idx) => {
    const qDiv = document.createElement("div");
    qDiv.className = "quiz-question";

    const title = document.createElement("p");
    title.innerHTML = `<strong>${item.q}</strong>`;
    qDiv.appendChild(title);

    item.options.forEach((opt, optIdx) => {
      const label = document.createElement("label");
      label.className = "quiz-option";

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = `q-${idx}`;
      radio.value = optIdx;

      label.appendChild(radio);
      label.appendChild(document.createTextNode(opt));
      qDiv.appendChild(label);
    });

    const fb = document.createElement("div");
    fb.id = `fb-${idx}`;
    fb.className = "feedback";
    fb.style.display = "none";
    qDiv.appendChild(fb);

    container.appendChild(qDiv);
  });
}

function gradeCurrentQuiz() {
  const pageKey = getCurrentPageKey();
  const questions = quizzes[pageKey];
  const resultBox = document.getElementById("quiz-result");
  if (!questions || !resultBox) return;

  let score = 0;

  questions.forEach((item, idx) => {
    const selected = document.querySelector(`input[name="q-${idx}"]:checked`);
    const fb = document.getElementById(`fb-${idx}`);
    fb.style.display = "block";

    if (selected && Number(selected.value) === item.answer) {
      score++;
      fb.className = "feedback ok";
      fb.textContent = `Correct — ${item.explain}`;
    } else {
      fb.className = "feedback bad";
      fb.textContent = `Incorrect (Answer: ${item.options[item.answer]}) — ${item.explain}`;
    }
  });

  const pct = Math.round((score / questions.length) * 100);
  resultBox.innerHTML = `<div class="score-box">Your Score: ${score} / ${questions.length} (${pct}%)</div>`;
}

function resetCurrentQuiz() {
  const resultBox = document.getElementById("quiz-result");
  if (resultBox) resultBox.innerHTML = "";
  renderQuiz();
}

// ================= ENGINEERING CALCULATORS =================
function showCalcBox(el, html) {
  if (!el) return;
  el.style.display = "block";
  el.innerHTML = html;
}

function calcOutdoorLoad() {
  const mDot = parseFloat(document.getElementById("oal-mdot").value);
  const cp = parseFloat(document.getElementById("oal-cp").value);
  const dT = parseFloat(document.getElementById("oal-dt").value);
  const hfg = parseFloat(document.getElementById("oal-hfg").value);
  const dW = parseFloat(document.getElementById("oal-dw").value);
  const box = document.getElementById("oal-result");

  if ([mDot, cp, dT, hfg, dW].some(Number.isNaN)) {
    showCalcBox(box, "Please enter valid numerical values for all fields.");
    return;
  }

  const oash = mDot * cp * dT;
  const oalh = mDot * hfg * dW;
  const oath = oash + oalh;

  showCalcBox(
    box,
    `OASH = ${oash.toFixed(3)} kW | OALH = ${oalh.toFixed(3)} kW | Total OATH = ${oath.toFixed(3)} kW`
  );
}

function calcWallHeat() {
  const ri = parseFloat(document.getElementById("wall-ri").value);
  const L = parseFloat(document.getElementById("wall-l").value);
  const k = parseFloat(document.getElementById("wall-k").value);
  const ro = parseFloat(document.getElementById("wall-ro").value);
  const area = parseFloat(document.getElementById("wall-area").value);
  const dT = parseFloat(document.getElementById("wall-dt").value);
  const box = document.getElementById("wall-result");

  if ([ri, L, k, ro, area, dT].some(Number.isNaN) || k <= 0 || area <= 0) {
    showCalcBox(box, "Please enter valid positive numbers for k and Area (and numeric values for others).");
    return;
  }

  const rLayerUnit = L / k;
  const rTotalUnit = ri + rLayerUnit + ro;
  const uValue = 1 / rTotalUnit;
  const qWatts = uValue * area * dT;

  showCalcBox(
    box,
    `R_total (unit) = ${rTotalUnit.toFixed(4)} m²·K/W | U = ${uValue.toFixed(4)} W/(m²·K) | Q = ${qWatts.toFixed(2)} W (${(qWatts / 1000).toFixed(3)} kW)`
  );
}

function calcPipeNpsh() {
  const q = parseFloat(document.getElementById("pipe-q").value);
  const d = parseFloat(document.getElementById("pipe-d").value);
  const npshA = parseFloat(document.getElementById("npsh-a").value);
  const npshR = parseFloat(document.getElementById("npsh-r").value);
  const box = document.getElementById("pipe-result");

  if ([q, d, npshA, npshR].some(Number.isNaN) || d <= 0) {
    showCalcBox(box, "Please enter valid values with pipe diameter D > 0.");
    return;
  }

  const area = (Math.PI * d * d) / 4;
  const velocity = q / area;
  const margin = npshA - npshR;
  const status = margin > 0
    ? `SAFE from cavitation (Margin = +${margin.toFixed(2)} m)`
    : `CAVITATION RISK: NPSH_a is not greater than NPSH_r (Margin = ${margin.toFixed(2)} m)`;

  showCalcBox(
    box,
    `Area = ${area.toFixed(6)} m² | Velocity = ${velocity.toFixed(2)} m/s | ${status}`
  );
}

function calcSolarGain() {
  const eff = parseFloat(document.getElementById("solar-eff").value);
  const irr = parseFloat(document.getElementById("solar-irr").value);
  const area = parseFloat(document.getElementById("solar-area").value);
  const box = document.getElementById("solar-result");

  if ([eff, irr, area].some(Number.isNaN)) {
    showCalcBox(box, "Please enter valid numerical values for efficiency, irradiance, and area.");
    return;
  }

  const qWatts = eff * irr * area;
  showCalcBox(
    box,
    `Useful Heat Gain Q_u = ${qWatts.toFixed(2)} W (${(qWatts / 1000).toFixed(3)} kW)`
  );
}

// ================= QUESTION BANK (127 QUESTIONS) =================
function setBankFilter(level) {
  currentBankFilter = level;
  renderQuestionBank();
}

function toggleBankAnswer(num) {
  if (revealedAnswers.has(num)) {
    revealedAnswers.delete(num);
  } else {
    revealedAnswers.add(num);
  }
  renderQuestionBank();
}

function toggleAllBankAnswers(show) {
  revealedAnswers.clear();
  if (show) {
    QUESTION_BANK.forEach((item) => revealedAnswers.add(item.num));
  }
  renderQuestionBank();
}

function renderQuestionBank() {
  const container = document.getElementById("bank-container");
  const countEl = document.getElementById("bank-count");
  const searchVal = (document.getElementById("bank-search")?.value || "").trim().toLowerCase();
  if (!container) return;

  const filtered = QUESTION_BANK.filter((item) => {
    const levelMatch = currentBankFilter === "all" || item.level === currentBankFilter;
    const textMatch =
      !searchVal ||
      `q${item.num}`.includes(searchVal) ||
      item.q.toLowerCase().includes(searchVal) ||
      item.options.some((o) => o.toLowerCase().includes(searchVal)) ||
      item.ans.toLowerCase().includes(searchVal) ||
      item.exp.toLowerCase().includes(searchVal);
    return levelMatch && textMatch;
  });

  if (countEl) {
    countEl.textContent = `Showing ${filtered.length} of ${QUESTION_BANK.length} questions (Filter: ${currentBankFilter})`;
  }

  container.innerHTML = "";

  filtered.forEach((item) => {
    const card = document.createElement("div");
    card.className = "card";

    const header = document.createElement("p");
    header.innerHTML = `<strong>Q${item.num} [${item.level}]:</strong> ${item.q}`;
    card.appendChild(header);

    item.options.forEach((opt) => {
      const optDiv = document.createElement("div");
      optDiv.className = "quiz-option";
      optDiv.textContent = opt;
      card.appendChild(optDiv);
    });

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-secondary";
    btn.style.marginTop = "8px";
    const isShown = revealedAnswers.has(item.num);
    btn.textContent = isShown ? "Hide Answer & Explanation" : "Show Answer & Explanation";
    btn.onclick = () => toggleBankAnswer(item.num);
    card.appendChild(btn);

    if (isShown) {
      const fb = document.createElement("div");
      fb.className = "feedback ok";
      fb.style.marginTop = "10px";
      fb.innerHTML = `<strong>Correct Answer:</strong> ${item.ans}<br /><strong>Explanation:</strong> ${item.exp}`;
      card.appendChild(fb);
    }

    container.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderQuiz();
  renderQuestionBank();
});