/**
 * NEET UG Latest NMC Syllabus Data (Class 11 & Class 12)
 * Ordered by:
 *   1. Biology (Botany & Zoology)
 *   2. Chemistry (Physical, Organic, Inorganic)
 *   3. Physics (Class 11 & Class 12)
 *
 * Easily editable: add, rename, or remove chapters inside any section's `chapters` array.
 * Keep each chapter's `id` unique so saved progress in localStorage stays mapped accurately.
 */

window.NEET_SYLLABUS = [
  {
    id: "biology",
    name: "Biology",
    accent: "bio",
    sections: [
      {
        id: "botany",
        name: "Botany",
        chapters: [
          {
            id: "bio-bot-01",
            title: "The Living World",
            classLevel: "11",
            unit: "Unit 1",
            topics: "Biodiversity, need for classification, taxonomy & systematics, species concept, taxonomic hierarchy, binomial nomenclature"
          },
          {
            id: "bio-bot-02",
            title: "Biological Classification",
            classLevel: "11",
            unit: "Unit 1",
            topics: "Five-kingdom classification, Monera, Protista, Fungi, Lichens, Viruses and Viroids"
          },
          {
            id: "bio-bot-03",
            title: "Plant Kingdom",
            classLevel: "11",
            unit: "Unit 1",
            topics: "Salient features and classification of Algae, Bryophytes, Pteridophytes, and Gymnosperms"
          },
          {
            id: "bio-bot-04",
            title: "Morphology of Flowering Plants",
            classLevel: "11",
            unit: "Unit 2",
            topics: "Root, stem, leaf, inflorescence, flower, fruit, seed; families: Malvaceae, Cruciferae, Leguminosae, Compositae, Gramineae"
          },
          {
            id: "bio-bot-05",
            title: "Anatomy of Flowering Plants",
            classLevel: "11",
            unit: "Unit 2",
            topics: "Plant tissues, tissue systems, anatomy of dicot and monocot roots, stems, and leaves"
          },
          {
            id: "bio-bot-06",
            title: "Cell: The Unit of Life",
            classLevel: "11",
            unit: "Unit 3",
            topics: "Cell theory, prokaryotic & eukaryotic cells, cell membrane, cell wall, endomembrane system, mitochondria, plastids, ribosomes, cytoskeleton, nucleus"
          },
          {
            id: "bio-bot-07",
            title: "Biomolecules",
            classLevel: "11",
            unit: "Unit 3",
            topics: "Proteins, carbohydrates, lipids, nucleic acids; enzymes: types, properties, mechanism of action, classification"
          },
          {
            id: "bio-bot-08",
            title: "Cell Cycle and Cell Division",
            classLevel: "11",
            unit: "Unit 3",
            topics: "Cell cycle phases, mitosis, meiosis, and their biological significance"
          },
          {
            id: "bio-bot-09",
            title: "Photosynthesis in Higher Plants",
            classLevel: "11",
            unit: "Unit 4",
            topics: "Photosynthetic pigments, light reaction, cyclic & non-cyclic photophosphorylation, chemiosmosis, C3 & C4 pathways, photorespiration, limiting factors"
          },
          {
            id: "bio-bot-10",
            title: "Respiration in Plants",
            classLevel: "11",
            unit: "Unit 4",
            topics: "Glycolysis, fermentation, TCA cycle, electron transport system, ATP yield, amphibolic pathways, respiratory quotient"
          },
          {
            id: "bio-bot-11",
            title: "Plant Growth and Development",
            classLevel: "11",
            unit: "Unit 4",
            topics: "Seed germination, phases & rates of growth, differentiation, dedifferentiation, redifferentiation; PGRs: auxin, gibberellin, cytokinin, ethylene, ABA"
          },
          {
            id: "bio-bot-12",
            title: "Sexual Reproduction in Flowering Plants",
            classLevel: "12",
            unit: "Unit 6",
            topics: "Flower structure, gametophyte development, pollination, outbreeding devices, pollen-pistil interaction, double fertilisation, seed & fruit, apomixis, polyembryony"
          },
          {
            id: "bio-bot-13",
            title: "Principles of Inheritance and Variation",
            classLevel: "12",
            unit: "Unit 7",
            topics: "Mendelian inheritance, deviations, multiple alleles & blood groups, chromosome theory, linkage & crossing over, sex determination, genetic disorders"
          },
          {
            id: "bio-bot-14",
            title: "Molecular Basis of Inheritance",
            classLevel: "12",
            unit: "Unit 7",
            topics: "DNA & RNA structure, packaging, replication, transcription, genetic code, translation, lac operon, Human Genome Project, DNA fingerprinting"
          },
          {
            id: "bio-bot-15",
            title: "Microbes in Human Welfare",
            classLevel: "12",
            unit: "Unit 8",
            topics: "Household & industrial products, sewage treatment, biogas production, biocontrol agents, biofertilisers"
          },
          {
            id: "bio-bot-16",
            title: "Biotechnology: Principles and Processes",
            classLevel: "12",
            unit: "Unit 9",
            topics: "Genetic engineering principles, restriction enzymes, cloning vectors, PCR, gel electrophoresis, recombinant DNA technology"
          },
          {
            id: "bio-bot-17",
            title: "Biotechnology and Its Applications",
            classLevel: "12",
            unit: "Unit 9",
            topics: "Human insulin & vaccines, gene therapy, GM crops (Bt cotton), RNAi, transgenic animals, biosafety, biopiracy, patents"
          },
          {
            id: "bio-bot-18",
            title: "Organisms and Populations",
            classLevel: "12",
            unit: "Unit 10",
            topics: "Population attributes, growth models, age pyramids, population interactions (mutualism, competition, predation, parasitism, commensalism)"
          },
          {
            id: "bio-bot-19",
            title: "Ecosystem",
            classLevel: "12",
            unit: "Unit 10",
            topics: "Ecosystem structure & components, productivity, decomposition, energy flow, ecological pyramids (number, biomass, energy)"
          },
          {
            id: "bio-bot-20",
            title: "Biodiversity and Conservation",
            classLevel: "12",
            unit: "Unit 10",
            topics: "Patterns & importance of biodiversity, loss of biodiversity, hotspots, Red Data Book, biosphere reserves, national parks, sanctuaries, sacred groves"
          }
        ]
      },
      {
        id: "zoology",
        name: "Zoology",
        chapters: [
          {
            id: "bio-zoo-01",
            title: "Animal Kingdom",
            classLevel: "11",
            unit: "Unit 1",
            topics: "Basis of classification; salient features and examples of non-chordate phyla and chordate classes"
          },
          {
            id: "bio-zoo-02",
            title: "Structural Organisation in Animals",
            classLevel: "11",
            unit: "Unit 2",
            topics: "Animal tissues; morphology, anatomy, and organ systems of Frog (and Cockroach)"
          },
          {
            id: "bio-zoo-03",
            title: "Breathing and Exchange of Gases",
            classLevel: "11",
            unit: "Unit 5",
            topics: "Human respiratory system, mechanism of breathing, exchange & transport of gases, respiratory volumes, regulation, disorders"
          },
          {
            id: "bio-zoo-04",
            title: "Body Fluids and Circulation",
            classLevel: "11",
            unit: "Unit 5",
            topics: "Blood & lymph, blood groups, coagulation, human heart, cardiac cycle, ECG, double circulation, regulation, circulatory disorders"
          },
          {
            id: "bio-zoo-05",
            title: "Excretory Products and Their Elimination",
            classLevel: "11",
            unit: "Unit 5",
            topics: "Modes of excretion, human excretory system, urine formation, osmoregulation, hormonal regulation of kidney, disorders & dialysis"
          },
          {
            id: "bio-zoo-06",
            title: "Locomotion and Movement",
            classLevel: "11",
            unit: "Unit 5",
            topics: "Types of movement, skeletal muscle & contractile proteins, mechanism of contraction, skeletal system, joints, disorders"
          },
          {
            id: "bio-zoo-07",
            title: "Neural Control and Coordination",
            classLevel: "11",
            unit: "Unit 5",
            topics: "Neurons and nerves, human CNS, PNS, visceral nervous system, generation and conduction of nerve impulse, synapses"
          },
          {
            id: "bio-zoo-08",
            title: "Chemical Coordination and Integration",
            classLevel: "11",
            unit: "Unit 5",
            topics: "Endocrine glands and hormones, hypothalamus, pituitary, thyroid, adrenal, pancreas, gonads, mechanism of hormone action, disorders"
          },
          {
            id: "bio-zoo-09",
            title: "Human Reproduction",
            classLevel: "12",
            unit: "Unit 6",
            topics: "Male & female reproductive systems, gametogenesis, menstrual cycle, fertilisation, implantation, embryonic development, parturition, lactation"
          },
          {
            id: "bio-zoo-10",
            title: "Reproductive Health",
            classLevel: "12",
            unit: "Unit 6",
            topics: "Reproductive health & STDs, birth control & contraception, MTP, amniocentesis, infertility & ART (IVF, ZIFT, GIFT)"
          },
          {
            id: "bio-zoo-11",
            title: "Evolution",
            classLevel: "12",
            unit: "Unit 7",
            topics: "Origin of life, evidences of evolution, Darwinism, modern synthetic theory, Hardy-Weinberg principle, adaptive radiation, human evolution"
          },
          {
            id: "bio-zoo-12",
            title: "Human Health and Disease",
            classLevel: "12",
            unit: "Unit 8",
            topics: "Pathogens & human diseases (malaria, dengue, chikungunya, typhoid, pneumonia, amoebiasis), immunity, vaccines, cancer, HIV/AIDS, drug & alcohol abuse"
          }
        ]
      }
    ]
  },
  {
    id: "chemistry",
    name: "Chemistry",
    accent: "chem",
    sections: [
      {
        id: "physical-chemistry",
        name: "Physical Chemistry",
        chapters: [
          {
            id: "chem-phy-01",
            title: "Some Basic Concepts in Chemistry",
            classLevel: "11",
            unit: "Unit 1",
            topics: "Laws of chemical combination, atomic & molecular masses, mole concept, percentage composition, empirical & molecular formulae, stoichiometry"
          },
          {
            id: "chem-phy-02",
            title: "Atomic Structure",
            classLevel: "11",
            unit: "Unit 2",
            topics: "Electromagnetic radiation, hydrogen spectrum, Bohr model, de Broglie & Heisenberg principle, quantum numbers, orbitals, electronic configuration"
          },
          {
            id: "chem-phy-03",
            title: "Chemical Bonding and Molecular Structure",
            classLevel: "11",
            unit: "Unit 3",
            topics: "Ionic & covalent bonding, lattice enthalpy, Fajan's rules, dipole moment, VSEPR, hybridisation, resonance, MOT, hydrogen bonding"
          },
          {
            id: "chem-phy-04",
            title: "Chemical Thermodynamics",
            classLevel: "11",
            unit: "Unit 4",
            topics: "System & surroundings, first law, enthalpy changes, Hess's law, entropy, Gibbs energy, spontaneity, ΔG° and equilibrium constant"
          },
          {
            id: "chem-phy-05",
            title: "Solutions",
            classLevel: "12",
            unit: "Unit 5",
            topics: "Concentration terms, Raoult's law, ideal & non-ideal solutions, colligative properties, molar mass determination, van 't Hoff factor"
          },
          {
            id: "chem-phy-06",
            title: "Equilibrium",
            classLevel: "11",
            unit: "Unit 6",
            topics: "Physical & chemical equilibrium, Henry's law, Kp & Kc, Le Chatelier's principle, ionic equilibrium, pH, common ion effect, buffers, Ksp"
          },
          {
            id: "chem-phy-07",
            title: "Redox Reactions and Electrochemistry",
            classLevel: "12",
            unit: "Unit 7",
            topics: "Oxidation numbers, balancing redox reactions, conductance, Kohlrausch's law, galvanic & electrolytic cells, Nernst equation, batteries, fuel cells"
          },
          {
            id: "chem-phy-08",
            title: "Chemical Kinetics",
            classLevel: "12",
            unit: "Unit 8",
            topics: "Rate of reaction, order & molecularity, rate law, zero & first order integrated equations, half-life, Arrhenius equation, collision theory"
          }
        ]
      },
      {
        id: "organic-chemistry",
        name: "Organic Chemistry",
        chapters: [
          {
            id: "chem-org-01",
            title: "Purification and Characterisation of Organic Compounds",
            classLevel: "11",
            unit: "Unit 13",
            topics: "Crystallisation, sublimation, distillation, extraction, chromatography; qualitative detection (N, S, P, halogens) & quantitative estimation"
          },
          {
            id: "chem-org-02",
            title: "Some Basic Principles of Organic Chemistry (GOC)",
            classLevel: "11",
            unit: "Unit 14",
            topics: "Tetravalency, hybridisation, IUPAC nomenclature, isomerism, bond fission, carbocations, free radicals, inductive, resonance, hyperconjugation"
          },
          {
            id: "chem-org-03",
            title: "Hydrocarbons",
            classLevel: "11",
            unit: "Unit 15",
            topics: "Alkanes & conformations, alkenes & electrophilic addition, alkynes, aromaticity, benzene electrophilic substitution, Friedel-Crafts reactions"
          },
          {
            id: "chem-org-04",
            title: "Organic Compounds Containing Halogens",
            classLevel: "12",
            unit: "Unit 16",
            topics: "Haloalkanes & haloarenes, nature of C-X bond, SN1/SN2 substitution mechanisms, elimination, uses & effects of chloroform, iodoform, freons, DDT"
          },
          {
            id: "chem-org-05",
            title: "Alcohols, Phenols and Ethers",
            classLevel: "12",
            unit: "Unit 17A",
            topics: "Preparation, identification & dehydration of alcohols; acidity, Reimer-Tiemann & Kolbe reactions of phenols; Williamson synthesis & ethers"
          },
          {
            id: "chem-org-06",
            title: "Aldehydes, Ketones and Carboxylic Acids",
            classLevel: "12",
            unit: "Unit 17B",
            topics: "Nucleophilic addition, aldol condensation, Cannizzaro, haloform, Grignard reactions, distinguishing tests, acidity of carboxylic acids"
          },
          {
            id: "chem-org-07",
            title: "Organic Compounds Containing Nitrogen (Amines)",
            classLevel: "12",
            unit: "Unit 18",
            topics: "Classification, preparation, basic character & identification of 1°, 2°, 3° amines; diazonium salts and synthetic importance"
          },
          {
            id: "chem-org-08",
            title: "Biomolecules (Chemistry)",
            classLevel: "12",
            unit: "Unit 19",
            topics: "Carbohydrates (aldoses, ketoses, disaccharides), proteins & structure, enzymes, vitamins, nucleic acids (DNA/RNA), hormones"
          },
          {
            id: "chem-org-09",
            title: "Principles Related to Practical Chemistry",
            classLevel: "12",
            unit: "Unit 20",
            topics: "Functional group tests, Mohr's salt & potash alum prep, organic prep, titrimetric analysis, qualitative salt analysis, enthalpy & kinetics practicals"
          }
        ]
      },
      {
        id: "inorganic-chemistry",
        name: "Inorganic Chemistry",
        chapters: [
          {
            id: "chem-ino-01",
            title: "Classification of Elements and Periodicity in Properties",
            classLevel: "11",
            unit: "Unit 9",
            topics: "Modern periodic law, s, p, d, f blocks, periodic trends in atomic/ionic radii, ionisation enthalpy, electron gain enthalpy, valence, oxidation states"
          },
          {
            id: "chem-ino-02",
            title: "p-Block Elements (Groups 13 to 18)",
            classLevel: "12",
            unit: "Unit 10",
            topics: "Electronic configuration, general trends in physical & chemical properties down groups and across periods, anomalous behaviour of first elements"
          },
          {
            id: "chem-ino-03",
            title: "d- and f-Block Elements",
            classLevel: "12",
            unit: "Unit 11",
            topics: "Transition elements trends (oxidation states, colour, magnetism, catalysis, alloys), K2Cr2O7 & KMnO4, lanthanoids & actinoids"
          },
          {
            id: "chem-ino-04",
            title: "Co-ordination Compounds",
            classLevel: "12",
            unit: "Unit 12",
            topics: "Werner's theory, ligands, coordination number, IUPAC nomenclature, isomerism, VBT & CFT, colour, magnetic properties, applications"
          }
        ]
      }
    ]
  },
  {
    id: "physics",
    name: "Physics",
    accent: "phy",
    sections: [
      {
        id: "physics-class-11",
        name: "Class 11 Physics & Experimental Skills",
        chapters: [
          {
            id: "phy-11-01",
            title: "Physics and Measurement",
            classLevel: "11",
            unit: "Unit 1",
            topics: "SI units, fundamental & derived units, least count, significant figures, errors in measurement, dimensional analysis"
          },
          {
            id: "phy-11-02",
            title: "Kinematics",
            classLevel: "11",
            unit: "Unit 2",
            topics: "Motion in a straight line & plane, x-t and v-t graphs, vectors, relative velocity, projectile motion, uniform circular motion"
          },
          {
            id: "phy-11-03",
            title: "Laws of Motion",
            classLevel: "11",
            unit: "Unit 3",
            topics: "Newton's three laws, momentum & impulse, conservation of linear momentum, equilibrium, friction, dynamics of circular motion"
          },
          {
            id: "phy-11-04",
            title: "Work, Energy and Power",
            classLevel: "11",
            unit: "Unit 4",
            topics: "Work by constant & variable forces, kinetic & potential energy, work-energy theorem, power, spring energy, vertical circular motion, collisions"
          },
          {
            id: "phy-11-05",
            title: "Rotational Motion",
            classLevel: "11",
            unit: "Unit 5",
            topics: "Centre of mass, torque, angular momentum & conservation, moment of inertia, radius of gyration, parallel & perpendicular axes theorems, rolling"
          },
          {
            id: "phy-11-06",
            title: "Gravitation",
            classLevel: "11",
            unit: "Unit 6",
            topics: "Universal law of gravitation, variation of g with altitude & depth, Kepler's laws, gravitational potential energy, escape velocity, satellites"
          },
          {
            id: "phy-11-07",
            title: "Properties of Solids and Liquids",
            classLevel: "11",
            unit: "Unit 7",
            topics: "Elasticity, Hooke's law, Pascal's law, viscosity, Stokes' law, Bernoulli's principle, surface tension, thermal expansion, calorimetry, heat transfer"
          },
          {
            id: "phy-11-08",
            title: "Thermodynamics",
            classLevel: "11",
            unit: "Unit 8",
            topics: "Thermal equilibrium, zeroth law, heat, work & internal energy, first law, isothermal & adiabatic processes, second law (reversible & irreversible)"
          },
          {
            id: "phy-11-09",
            title: "Kinetic Theory of Gases",
            classLevel: "11",
            unit: "Unit 9",
            topics: "Ideal gas equation, pressure of ideal gas, kinetic interpretation of temperature, RMS speed, degrees of freedom, equipartition, mean free path"
          },
          {
            id: "phy-11-10",
            title: "Oscillations and Waves",
            classLevel: "11",
            unit: "Unit 10",
            topics: "SHM, spring & simple pendulum, energy in SHM, transverse & longitudinal waves, superposition, standing waves in strings & organ pipes, beats"
          },
          {
            id: "phy-11-11",
            title: "Experimental Skills",
            classLevel: "11",
            unit: "Unit 20",
            topics: "Vernier callipers, screw gauge, simple pendulum, Young's modulus, surface tension, viscosity, resonance tube, metre bridge, galvanometer, optics & diode practicals"
          }
        ]
      },
      {
        id: "physics-class-12",
        name: "Class 12 Physics",
        chapters: [
          {
            id: "phy-12-01",
            title: "Electrostatics",
            classLevel: "12",
            unit: "Unit 11",
            topics: "Coulomb's law, electric field & dipoles, Gauss's law, electric potential, equipotential surfaces, capacitors, dielectrics, stored energy"
          },
          {
            id: "phy-12-02",
            title: "Current Electricity",
            classLevel: "12",
            unit: "Unit 12",
            topics: "Drift velocity, Ohm's law, resistivity & temperature dependence, cells, EMF & internal resistance, Kirchhoff's laws, Wheatstone & metre bridge"
          },
          {
            id: "phy-12-03",
            title: "Magnetic Effects of Current and Magnetism",
            classLevel: "12",
            unit: "Unit 13",
            topics: "Biot-Savart & Ampere's law, force on moving charges & currents, moving-coil galvanometer, magnetic dipoles, dia-, para- & ferromagnetism"
          },
          {
            id: "phy-12-04",
            title: "Electromagnetic Induction and Alternating Currents",
            classLevel: "12",
            unit: "Unit 14",
            topics: "Faraday's & Lenz's laws, eddy currents, self & mutual inductance, RMS values, reactance, impedance, LCR resonance, AC power, generator, transformer"
          },
          {
            id: "phy-12-05",
            title: "Electromagnetic Waves",
            classLevel: "12",
            unit: "Unit 15",
            topics: "Displacement current, characteristics & transverse nature of EM waves, electromagnetic spectrum and applications"
          },
          {
            id: "phy-12-06",
            title: "Optics (Ray & Wave Optics)",
            classLevel: "12",
            unit: "Unit 16",
            topics: "Mirrors, refraction, TIR, lenses & lens maker's formula, prisms, microscopes & telescopes, Huygens' principle, YDSE, diffraction, polarisation"
          },
          {
            id: "phy-12-07",
            title: "Dual Nature of Matter and Radiation",
            classLevel: "12",
            unit: "Unit 17",
            topics: "Photoelectric effect, Hertz & Lenard's observations, Einstein's photoelectric equation, matter waves, de Broglie wavelength"
          },
          {
            id: "phy-12-08",
            title: "Atoms and Nuclei",
            classLevel: "12",
            unit: "Unit 18",
            topics: "Alpha-particle scattering, Rutherford & Bohr models, hydrogen spectrum, nuclear size, mass defect, binding energy, nuclear fission & fusion"
          },
          {
            id: "phy-12-09",
            title: "Electronic Devices",
            classLevel: "12",
            unit: "Unit 19",
            topics: "Semiconductors, p-n junction diode, I-V characteristics, rectifiers, LED, photodiode, solar cell, Zener diode voltage regulator, logic gates"
          }
        ]
      }
    ]
  }
];
