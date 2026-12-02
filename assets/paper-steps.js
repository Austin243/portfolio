/* The steps of each paper, for its step-by-step figure (assets/scheme3d-paper.js), from the papers themselves. A step's
   shot says what the picture shows at the end of the step: a structure (a scene of the 3D figures, or one made from it
   in `derive`), which atoms are shown or faded, whether its isosurface and colored cuts are on, a turn of the view,
   labels on points of the structure, or a figure of the paper laid over the picture. Newest paper first, then the
   preprints, whose last step is a slide with the 3D figure of their card. */
(() => {
  'use strict';
  if (!window.LP_paperScheme) return;
  const sw = (c, name) => '<span><i style="background:' + c + '"></i>' + name + '</span>';
  const iso = (name) => '<span><i class="iso"></i>' + name + '</span>';
  const C = { H: '#DAE0E8', Na: '#B1A4C8', K: '#A122F7', U: '#7AA2AA', Mo: '#B486B0', S: '#D9B43A', Fe: '#C4762B', I: '#7D3AB8', Cs: '#2FA39A', Ba: '#8B6BB8', O: '#D6402E' };
  const none = ['-'];   // a shot with no atoms drawn: the paper's figure covers the picture

  // ---------- solid hydrogen (J. Phys. Chem. Lett. 2026) ----------
  window.LP_paperScheme({
    id: 'scheme-h2', cite: 'h2', label: 'The hydrogen paper, step by step',
    title: 'How solid molecular hydrogen metallizes under pressure through interstitial quasi-atom states.',
    legend: sw(C.H, 'H') + iso('band density'),
    spec: '<b>Solid H<sub>2</sub></b> · C2/c-12 and Ama2 with partial band densities behind Fig. 3 · compression in step 2 is schematic · band-structure and metal-hydride panels are figures from the paper.',
    fallback: { src: 'assets/img/h2-phase-diagram.webp', alt: 'Schematic phase diagram of solid hydrogen under pressure' },
    steps: [
      { name: 'Why', dur: 1500, note: 'phases I, III, and IV of solid hydrogen',
        text: 'Solid hydrogen is predicted to metallize and become a high-temperature superconductor under extreme pressure, with metallization required before superconductivity can emerge. We investigated how molecular H<sub>2</sub> closes its band gap and where the newly populated states localize. Because the exact high-pressure structures remain debated, we modeled one representative phase for each regime: P6<sub>3</sub>/m (phase I), C2/c-12 (phase III), and Ama2 (phase IV).',
        alt: 'Graphical abstract: pressure-temperature phase diagram of solid molecular hydrogen.',
        shot: { scene: 'h2_c2c_b15', only: none, cell: false, image: { src: 'assets/img/h2-phase-diagram.webp', alt: 'Schematic phase diagram of solid hydrogen against pressure', caption: 'Graphical abstract of the paper' } } },
      { name: 'Compress', dur: 2600, note: 'C2/c-12 · 12 H<sub>2</sub> per cell · ~200 to 430 GPa',
        text: 'We compressed each phase from roughly 200 to 430 GPa using both PBE and hybrid HSE06 DFT to correct self-interaction errors. Shown here is C2/c-12 (twelve H<sub>2</sub> molecules per unit cell), where the lattice contracts under pressure while every H<sub>2</sub> molecule remains intact.',
        alt: 'The C2/c-12 structure of solid hydrogen compressing while every H2 molecule preserves its bond.',
        shot: { scene: 'h2_c2c_b15', squeeze: 0.9 } },
      { name: 'Gap closes', dur: 1500, note: 'C2/c-12: PBE ~300 GPa, HSE06 ~375 GPa',
        text: 'Compression progressively closes the band gap: in C2/c-12 near 300 GPa with PBE and 375 GPa with HSE06, and in Ama2 near 370 GPa with PBE (metallic in HSE06 by 425 GPa). As the gap closes, electrons transfer from molecular valence states into lower-lying conduction bands, self-doping the crystal without dissociating the H–H bonds.',
        alt: 'Figure 2 of the paper: band structures of C2/c-12 and Ama2 and low conduction-state energies versus pressure.',
        shot: { scene: 'h2_c2c_b15', only: none, cell: false, image: { src: 'assets/img/steps/h2-bands.webp', alt: 'Band structures of C2/c-12 and Ama2 hydrogen and the energies of their low conduction states against pressure', caption: 'Fig. 2. Band structures and low conduction-band energies under compression.' } } },
      { name: 'Interstitial', dur: 2400, note: 'C2/c-12 · band 15 · interstitial state',
        text: 'The states that become occupied first do not localize on the H<sub>2</sub> bonds. Instead, their charge density concentrates in interstitial pockets and channels between molecules, closely resembling interstitial quasi-atoms in an electride. To quantify this behavior, we evaluated each band on the 15% of grid points farthest from any hydrogen nucleus.',
        alt: 'C2/c-12 hydrogen with a yellow isosurface of band 15 occupying interstitial channels between H2 molecules.',
        shot: { scene: 'h2_c2c_b15', iso: true, sections: true, labels: [{ at: [-1.552, 4.71, 1.192], text: 'interstitial channel', side: 'right' }] } },
      { name: 'Ama2', dur: 2400, note: 'Ama2 · 425 GPa · band 25 at R',
        text: 'The same mechanism appears across phases. In Ama2 at 425 GPa, the band-25 state forms continuous channels between molecular layers, and in P6<sub>3</sub>/m the states populated upon metallization likewise localize between molecules. Solid molecular hydrogen therefore follows an electride-like route to metallization while keeping its H<sub>2</sub> units intact.',
        alt: 'Ama2 hydrogen at 425 GPa with a yellow isosurface of band 25 occupying channels between molecular layers.',
        shot: { scene: 'h2_ama2_b25', iso: true, sections: true, labels: [{ at: [2.614, 2.851, 0.024], text: 'interlayer channels', side: 'right' }] } },
      { name: 'With metals', dur: 1500, note: 'LiH<sub>2</sub> at 150 GPa · La<sub>4</sub>H<sub>23</sub> at 100 GPa',
        text: 'Introducing metal atoms produces this same interstitial state at much lower pressures. In LiH<sub>2</sub> the gap closes by 150 GPa, and in La<sub>4</sub>H<sub>23</sub> an interstitial state is already occupied at 100 GPa (whereas the analogous state in pure hydrogen lies several eV above the Fermi level at that pressure). Because molecular-hydride hosts are leading candidates for superconductivity at moderate pressures, these interstitial states may play an important role in their pairing behavior.',
        alt: 'Figure 4 of the paper: LiH2 at 150 GPa and La4H23 at 100 GPa, their band structures, and interstitial states.',
        shot: { scene: 'h2_ama2_b25', only: none, cell: false, image: { src: 'assets/img/steps/h2-metals.webp', alt: 'Structures, band structures and interstitial states of LiH2 and La4H23', caption: 'Fig. 4. LiH₂ (top) and La₄H₂₃ (bottom).' } } }
    ]
  });

  // ---------- iron in deep Earth (PNAS 2025) ----------
  window.LP_paperScheme({
    id: 'scheme-iron', cite: 'fe', label: 'The iron paper, step by step',
    title: 'How high pressure reverses iron from an electron donor to an electron acceptor.',
    legend: sw(C.Fe, 'Fe') + sw(C.I, 'I'),
    spec: '<b>FeI<sub>2</sub></b> (P-3m1, 0 GPa) and <b>Fe<sub>3</sub>I</b> (Pm-3m, 300 GPa) from the structural dataset behind the paper · structure search in step 1 is schematic · convex-hull, charge, and abundance panels are figures from the paper.',
    fallback: { src: 'assets/img/iron-redox.webp', alt: 'Convex hulls of iron with silicon, phosphorus, sulfur, germanium, arsenic and selenium' },
    steps: [
      { name: 'Why', dur: 2800, note: 'structure search converging on Fe<sub>3</sub>I at 300 GPa (schematic)',
        text: 'How elements partition between Earth’s core and silicate mantle depends strongly on their chemical affinity for iron under extreme compression. We examined Fe–X bonding across 23 p-block elements (boron through bismuth) by running CALYPSO structure searches for Fe<sub>m</sub>X<sub>n</sub> (m, n = 1–3) at 150 and 300 GPa alongside 0 GPa reference structures from the Materials Project.',
        alt: 'Iron and iodine atoms settling into the cubic Fe3I crystal structure.',
        shot: { scene: 'fe3i_300gpa', search: true } },
      { name: 'Hulls', dur: 1500, note: 'iron with 23 p-block elements · 0, 150, and 300 GPa',
        text: 'Formation-enthalpy convex hulls at 0, 150, and 300 GPa reveal that compression markedly strengthens iron’s affinity for most p-block elements, driving formation enthalpies to −1 eV/atom and below. FeTe, for instance, stabilizes by roughly 1 eV/atom to approach the stability of FeS, a trend preserved in hybrid HSE06 hulls and high-temperature free-energy checks.',
        alt: 'Figure 1 of the paper: convex hulls of iron with 23 p-block elements at 0, 150, and 300 GPa.',
        shot: { scene: 'fe3i_300gpa', only: none, cell: false, image: { src: 'assets/img/steps/iron-hulls.webp', alt: 'Convex hulls of iron with 23 p-block elements at 0, 150 and 300 GPa', caption: 'Fig. 1. Formation-enthalpy convex hulls.' } } },
      { name: 'Charges', dur: 1500, note: 'Bader charge of iron at 0, 150, and 300 GPa',
        text: 'Bader charge analysis tracks the direction of charge transfer across pressure. Whereas iron donates electrons to most p-block elements at ambient pressure, compression reverses iron into an electron acceptor. Charge reversal occurs near 30 GPa for Te, 100 GPa for I (turning iron iodide into an “iodine ferride”), 110 GPa for As, and 150 GPa for P, while Ge already donates to iron at 0 GPa; with N, O, F, S, Se, Cl, and Br, iron remains cationic up to 300 GPa.',
        alt: 'Figure 2D–F of the paper: Bader charge of iron across p-block compounds at 0, 150, and 300 GPa.',
        shot: { scene: 'fei2_0gpa', only: none, cell: false, image: { src: 'assets/img/steps/iron-charges.webp', alt: 'Bader charge of iron in its compounds with the p-block elements at 0, 150 and 300 GPa', caption: 'Fig. 2D–F. Bader charge of iron across p-block compounds.' } } },
      { name: 'Layers', dur: 2200, note: 'FeI<sub>2</sub> · P-3m1 · 0 GPa · Fe +0.745',
        text: 'Crystal packing evolves alongside this electronic reversal. At 0 GPa, FeI<sub>2</sub> adopts a layered van der Waals structure of iron sheets sandwiched between iodine layers, with iodine lone pairs pointing into the interlayer gap and iron carrying a Bader charge of +0.745.',
        alt: 'Layered FeI2 showing iron sheets between iodine layers separated by van der Waals gaps.',
        shot: { scene: 'fei2_0gpa', labels: [{ atom: 35, text: 'iodine facing the gap', side: 'top' }] } },
      { name: 'Packed', dur: 2400, note: 'Fe<sub>3</sub>I · Pm-3m · 300 GPa',
        text: 'Under high pressure, the lone pairs are suppressed and iodine coordinates to far more iron neighbors: six in Fe<sub>2</sub>I and twelve in cubic Fe<sub>3</sub>I, where iron carries a slightly negative Bader charge (−0.040 at 150 GPa), acting as the electron acceptor.',
        alt: 'Cubic Fe3I with each iodine atom coordinated by twelve iron neighbors.',
        shot: { scene: 'fe3i_300gpa', labels: [{ atom: 42, text: 'iodine with 12 Fe neighbors', side: 'right' }] } },
      { name: 'Earth’s core', dur: 1500, note: 'iron binding strength vs. silicate-Earth depletion',
        text: 'Comparing Fe–X binding strengths against elemental depletion in the silicate Earth shows that depletion tracks volatility rather than core-pressure iron affinity alone. Above 250 GPa, however, silicon binds iron more strongly than oxygen, supporting silicon as a candidate light element in Earth’s core and underscoring why core-formation models must account for pressure-driven shifts in bonding.',
        alt: 'Figure 2A–C of the paper: elemental abundance in the silicate Earth versus Fe-compound formation enthalpy.',
        shot: { scene: 'fe3i_300gpa', only: none, cell: false, image: { src: 'assets/img/steps/iron-abundance.webp', alt: 'Abundance of elements in the silicate Earth against the formation enthalpy of their most stable iron compound', caption: 'Fig. 2A–C. Iron binding strength versus abundance in the silicate Earth.' } } }
    ]
  });

  // ---------- metal superhydrides from chemical templates (JACS 2025) ----------
  window.LP_paperScheme({
    id: 'scheme-templates', cite: 'superhydrides', label: 'The superhydride template paper, step by step',
    title: 'How machine learning on bare metal sublattices guides superhydride discovery.',
    legend: sw(C.U, 'U') + sw(C.H, 'H') + iso('ELF'),
    spec: '<b>U<sub>10</sub>H<sub>84</sub></b> (I4/m) and its bare U<sub>10</sub> sublattice with ELF · lattice expansion and hydrogen search are schematic · workflow, model, and count panels are figures from the paper.',
    fallback: { src: 'assets/img/superhydrides.webp', alt: 'Two-step chemical-template workflow for discovering metal superhydrides' },
    steps: [
      { name: 'Why', dur: 1500, note: '57 prototypes · 16 metals · 100–300 GPa · 4,151 structures',
        text: 'Metal superhydrides include the highest-T<sub>c</sub> superconductors known, yet much of their chemical space remains unexplored, especially non-integer H/M compositions whose large unit cells make direct structure searches prohibitively expensive. Our workflow screens the bare metal sublattice before introducing any hydrogen. Starting from 57 known prototypes across 16 metals relaxed between 100 and 300 GPa, we assembled 4,151 structures labeled by energy above the convex hull and stripped away the hydrogen to isolate the metal lattices.',
        alt: 'Figure 1A–C of the paper: dataset curation, feature engineering, and model training.',
        shot: { scene: 'u10_template', only: none, cell: false, image: { src: 'assets/img/steps/templates-training.webp', alt: 'Training data preparation, feature engineering and model training', caption: 'Fig. 1A–C. Dataset, descriptors, and training workflow.' } } },
      { name: 'Bare lattice', dur: 2400, note: 'bare U<sub>10</sub> metal sublattice and its ELF',
        text: 'A single DFT calculation on each bare metal sublattice yields 46 descriptors capturing composition, atomic properties, crystal geometry, and the maximum and mean interstitial ELF between metal atoms. Interstitial ELF maps where electrons localize prior to hydrogenation; packing efficiency ranks as the top predictive feature, followed directly by maximum interstitial ELF.',
        alt: 'Bare U10 metal sublattice with a yellow ELF isosurface highlighting atomic shells and interstitial basins.',
        shot: { scene: 'u10_template', iso: true, sections: true } },
      { name: 'Model', dur: 1500, note: 'E<sub>hull</sub> from bare lattice · MAE 11 meV/atom',
        text: 'An AutoGluon stacked ensemble predicts each hydride’s energy above the convex hull directly from these bare-lattice descriptors, without knowing any hydrogen coordinates. The model achieves a cross-validated mean absolute error of 11 meV/atom with R<sup>2</sup> = 0.951.',
        alt: 'Figure 1C of the paper: predicted versus DFT energy above the convex hull.',
        shot: { scene: 'u10_template', only: none, cell: false, image: { src: 'assets/img/steps/templates-model.webp', alt: 'Predicted against DFT energy above the hull for the training and test sets', caption: 'Fig. 1C. Predicted versus DFT energy above the hull.' } } },
      { name: 'Screen', dur: 2600, note: '7,939 candidates · 1,421 below 50 meV/atom',
        text: 'We generated hypothetical metal lattices from 52 complex prototypes across the 16 metals, relaxed them without hydrogen at 200 GPa, and expanded each lattice to the volume expected for MH<sub>x</sub> (x = 6–16), producing 7,939 candidates. Rapid ML screening narrowed these to 1,421 lattices predicted within 50 meV/atom of the hull.',
        alt: 'The bare U10 sublattice expanding to accommodate target hydrogen stoichiometry.',
        shot: { scene: 'u10_template', squeeze: 1.12 } },
      { name: 'Hydrogen', dur: 3000, note: 'U<sub>10</sub>H<sub>84</sub> · I4/m · hydrogen cages around ELF basins',
        text: 'Only the top-ranked metal templates proceed to hydrogenation. Template-guided CALYPSO searches place hydrogen into each selected lattice (roughly 400 relaxations per search), followed by full re-optimization, zero-point and thermal hull checks, and phonon validation. In U<sub>10</sub>H<sub>84</sub>, shown here, the resulting hydrogen cages assemble directly around the interstitial electron basins of the bare U<sub>10</sub> sublattice.',
        alt: 'Hydrogen atoms populating the bare U10 sublattice to form the cages of U10H84.',
        shot: { scene: 'u10h84_structure', search: true } },
      { name: 'Results', dur: 1500, note: '13 prototypes · 31 structures · 19 above 100 K (estimated)',
        text: 'This two-step workflow uncovered 13 new structural prototypes and 31 stable or nearly stable metal superhydrides, 19 with non-integer H/M stoichiometries. Fast estimates place 19 candidates above 100 K, and full electron–phonon calculations for Ca<sub>8</sub>H<sub>46</sub> yield T<sub>c</sub> = 134–147 K at 200 GPa. Screening the bare metal sublattice first focuses expensive hydrogen searches on the strongest candidates and extends naturally to ternary superhydrides.',
        alt: 'Figure 6 of the paper: counts of stable superhydrides, structural prototypes, and clathrates discovered.',
        shot: { scene: 'u10h84_structure', only: none, cell: false, image: { src: 'assets/img/steps/templates-results.webp', alt: 'Counts of stable superhydrides, structure prototypes and clathrate superhydrides in the training data and in this work', caption: 'Fig. 6. Discovered superhydrides, prototypes, and clathrates.' } } }
    ]
  });

  // ---------- NaKH12 (Adv. Funct. Mater. 2025) ----------
  const CUBE = [1.521, 1.521, 4.563];   // the center of one small Na4K4 cube (an 8c site), facing the viewer
  window.LP_paperScheme({
    id: 'scheme-nakh12', cite: 'nakh12', label: 'The NaKH12 paper, step by step',
    title: 'How interstitial quasi-atom states organize H<sub>2</sub> units in NaKH<sub>12</sub>.',
    legend: sw(C.Na, 'Na') + sw(C.K, 'K') + sw(C.H, 'H') + iso('ELF'),
    spec: '<b>NaKH<sub>12</sub></b> (Fm-3m, 60 GPa) and its bare Na–K sublattice in the same cell, with ELF · structure search in step 1 is schematic · superconductivity and pressure panels are figures from the paper.',
    fallback: { src: 'assets/img/nakh12.webp', alt: 'Crystal structure of NaKH12 and the energy change with H–H distance' },
    steps: [
      { name: 'Why', dur: 2800, note: 'NaKH<sub>12</sub> · Fm-3m · 60 GPa · H–H 0.86 Å',
        text: 'Clathrate superhydrides reach record T<sub>c</sub> values, but typically require megabar pressures. Molecular hydrides composed of intact H<sub>2</sub> units stabilize at much lower pressures, yet their metallization and pairing mechanisms were poorly understood. AIRSS structure searches in the Na–K–H system uncovered NaKH<sub>12</sub>, where Na and K form a rock-salt sublattice and hydrogen remains paired in elongated H<sub>2</sub> units (0.86 Å at 60 GPa versus 0.74 Å in free H<sub>2</sub>).',
        alt: 'Sodium, potassium, and hydrogen atoms settling into the cubic NaKH12 crystal structure.',
        shot: { scene: 'nakh12_60GPa', search: true } },
      { name: 'T<sub>c</sub>', dur: 1500, note: 'λ = 4.03 · T<sub>c</sub> = 245 K at 60 GPa',
        text: 'Electron–phonon coupling in NaKH<sub>12</sub> is unusually strong (λ = 4.03), driven largely by soft, low-frequency hydrogen modes. Solving the Eliashberg equations with μ* = 0.1 yields a predicted T<sub>c</sub> of 245 K at 60 GPa.',
        alt: 'Figure 2 of the paper: electronic bands, Fermi surface, nesting function, and phonon spectrum of NaKH12.',
        shot: { scene: 'nakh12_60GPa', only: none, cell: false, image: { src: 'assets/img/steps/nakh12-tc.webp', alt: 'Band structure, Fermi surface, nesting function and phonon spectrum of NaKH12 at 60 GPa', caption: 'Fig. 2. Electronic structure and phonon spectrum at 60 GPa.' } } },
      { name: 'Hydrogen alone', dur: 2200, note: 'H<sub>2</sub> sublattice of NaKH<sub>12</sub> (metals removed)',
        text: 'To isolate the origin of this coupling, we first analyzed the hydrogen sublattice with the metals removed. The bare H<sub>2</sub> network hosts a crystal orbital centered inside the cavity enclosed by six H<sub>2</sub> units; this state drops rapidly in energy as the H–H bonds stretch, becoming occupied once H–H exceeds roughly 0.79 Å (compared with 0.86 Å in NaKH<sub>12</sub>).',
        alt: 'The isolated H2 network of NaKH12, with six H2 units surrounding a central cavity.',
        shot: { scene: 'nakh12_60GPa', only: ['H'], labels: [{ at: CUBE, text: 'cavity enclosed by six H<sub>2</sub>', side: 'right' }] } },
      { name: 'Template', dur: 2600, note: 'bare Na–K sublattice at the same volume · ELF',
        text: 'Next, we examined the bare Na–K metal sublattice at the same cell volume with hydrogen removed. Its ELF exhibits a strong interstitial quasi-atom maximum at the center of each Na<sub>4</sub>K<sub>4</sub> sub-cube, the exact site occupied by the hydrogen cavity. These interstitial electrons act as a chemical template around which six H<sub>2</sub> units orient their bond axes.',
        alt: 'Bare Na–K sublattice with yellow ELF isosurfaces centered inside each Na4K4 sub-cube.',
        shot: { scene: 'nak_sublattice', iso: true, sections: true, labels: [{ at: CUBE, text: 'interstitial ELF basin', side: 'right' }] } },
      { name: 'Together', dur: 2400, note: 'NaKH<sub>12</sub> · ELF',
        text: 'In the full NaKH<sub>12</sub> crystal, these interstitial quasi-atom states hybridize with and populate the antibonding orbitals of the surrounding H<sub>2</sub> units. This weakens and elongates the H–H bonds while bridging charge between adjacent molecules, explaining the strong electron–phonon coupling.',
        alt: 'NaKH12 crystal with yellow ELF isosurfaces wrapping each H2 unit.',
        shot: { scene: 'nakh12_60GPa', iso: true, fade: ['Na', 'K'] } },
      { name: 'Pressure', dur: 1500, note: 'T<sub>c</sub> = 308 K at 300 GPa',
        text: 'At 0 GPa, the Na–K lattice forms no interstitial basin, consistent with NaKH<sub>12</sub> becoming unstable below 60 GPa. Under compression, the interstitial ELF intensifies from about 0.63 at 60 GPa to 0.82 at 300 GPa as predicted T<sub>c</sub> climbs to 308 K. Matching metal-sublattice interstitial templates to molecular hydrogen networks offers a general design principle for moderate-pressure superconductors.',
        alt: 'Figure 5 of the paper: template ELF, bonding, and critical temperature versus pressure.',
        shot: { scene: 'nakh12_60GPa', only: none, cell: false, image: { src: 'assets/img/steps/nakh12-pressure.webp', alt: 'ELF of the Na–K template, bonding and critical temperature of NaKH12 against pressure', caption: 'Fig. 5. Template ELF, bonding, and T<sub>c</sub> versus pressure.' } } }
    ]
  });

  // ---------- TMDC electrides (J. Phys. Chem. Lett. 2024) ----------
  const SITE = [1.574, 6.36, 14.05];       // the sulfur site that is left empty in the vacancy structure
  const HOLLOW = [3.121, 5.466, 12.427];   // a hollow between three Mo and six S, beside it
  const BASIN = [1.5743, 6.3594, 13.4687]; // the ELF maximum in the vacancy
  window.LP_paperScheme({
    id: 'scheme-tmdc', cite: 'tmdc', label: 'The TMDC paper, step by step',
    title: 'How a sulfur vacancy turns monolayer MoS<sub>2</sub> into a tunable 2D electride.',
    legend: sw(C.Mo, 'Mo') + sw(C.S, 'S') + iso('ELF'),
    derive: { mos2_pristine: { from: 'mos2_vacancy', add: [[SITE[0], SITE[1], SITE[2], 'S']], grid: false } },
    spec: '<b>MoS<sub>2</sub></b> · 4×4 supercell of the 2H monolayer with one S vacancy and its ELF (paper values come from 7×7 and 5×5 cells) · site labels mark the positions discussed in the paper · plot panels are figures from the paper.',
    fallback: { src: 'assets/img/tmdc-vacancy.webp', alt: 'Crystal orbital of a monolayer MX2 with a chalcogen vacancy' },
    steps: [
      { name: 'Why', dur: 2000, note: 'monolayer 2H-MoS<sub>2</sub>',
        text: 'Electrides confine excess electrons in interstitial voids rather than on atomic cores, giving them low work functions and accessible charge for catalysis and electronics. Most known electrides, however, have exotic compositions and degrade rapidly in air or moisture unless passivated. We asked whether monolayer transition-metal dichalcogenides (TMDCs) such as MoS<sub>2</sub>, among the most widely studied 2D materials, can be engineered to host electride states.',
        alt: 'Monolayer 2H-MoS2 showing a molybdenum plane sandwiched between two sulfur layers.',
        shot: { scene: 'mos2_pristine' } },
      { name: 'Bare layer', dur: 2200, note: 'bare Mo layer with S sites (X<sub>0</sub>) faded',
        text: 'Removing the chalcogen atoms to inspect the bare 2D metal layer reveals prominent ELF maxima above and below the metal plane. Half of these maxima sit directly at the positions later occupied by chalcogens (the X<sub>0</sub> sites), showing that chalcogens bind where the metal sublattice already localizes interstitial charge.',
        alt: 'Molybdenum metal plane with faded sulfur sites labeled X0 above and below it.',
        shot: { scene: 'mos2_pristine', fade: ['S'], labels: [{ at: SITE, text: 'X<sub>0</sub>', side: 'top' }] } },
      { name: 'Screen', dur: 1500, note: '30 metals × 2H, 1T, 1T′ × S, Se, Te',
        text: 'This chemical-template relationship holds broadly across 30 transition metals in the 2H, 1T, and 1T′ polymorphs paired with S, Se, and Te. Across the entire dataset, MX<sub>2</sub> formation enthalpy tracks the bare-metal ELF at the X<sub>0</sub> site: stronger interstitial localization produces more stable compounds.',
        alt: 'Figure 1 of the paper: bare metal-layer ELF and MX2 formation enthalpy versus ELF at X0.',
        shot: { scene: 'mos2_pristine', only: none, cell: false, image: { src: 'assets/img/steps/tmdc-bare-layers.webp', alt: 'ELF of the bare 2H, 1T and 1T′ metal layers, and formation enthalpy against the ELF at the X0 sites', caption: 'Fig. 1. Bare metal-layer ELF and MX₂ stability correlation.' } } },
      { name: 'Weak electride', dur: 2200, note: 'pristine 2H-MoS<sub>2</sub> · hollow site E',
        text: 'Pristine 2H-MoS<sub>2</sub> retains a small remnant of this localization: a weak ELF maximum (E) sits in the hollow between three Mo and six S atoms, contributing states just below the Fermi level. MoSe<sub>2</sub>, WS<sub>2</sub>, and WSe<sub>2</sub> share this feature, while the 1T and 1T′ phases do not, though the pristine electride character remains weak.',
        alt: 'Monolayer MoS2 with an interstitial hollow site between three Mo and six S atoms labeled E.',
        shot: { scene: 'mos2_pristine', labels: [{ at: HOLLOW, text: 'E', side: 'right' }] } },
      { name: 'Vacancy', dur: 2200, note: 'single sulfur vacancy (V<sub>S</sub>)',
        text: 'To strengthen this localization, we screened point defects in a 7 × 7 MoS<sub>2</sub> supercell, including single and double sulfur vacancies, molybdenum vacancies, and antisites. Only sulfur vacancies create a well-isolated interstitial electron basin (E), positioned slightly below the missing sulfur site toward the Mo plane.',
        alt: 'One top-layer sulfur atom removed from monolayer MoS2, leaving a vacancy labeled VS.',
        shot: { scene: 'mos2_vacancy', labels: [{ at: SITE, text: 'V<sub>S</sub>', side: 'top' }] } },
      { name: '0D electride', dur: 2400, note: 'ELF of MoS<sub>2</sub> with one S vacancy',
        text: 'The highest occupied state localizes directly on this vacancy basin, holding 0.45 electrons within 1.0 Å for a single sulfur vacancy and 0.36 electrons within 0.8 Å for a divacancy. Nearly identical values in a 5 × 5 supercell confirm that each vacancy behaves as an isolated zero-dimensional electride, visible as the yellow ELF basin inside the defect.',
        alt: 'MoS2 monolayer with yellow ELF isosurfaces showing sulfur lone pairs and an isolated interstitial basin inside the vacancy.',
        shot: { scene: 'mos2_vacancy', iso: true, sections: true, labels: [{ at: BASIN, text: 'E', side: 'right' }] } },
      { name: 'Hydrogen', dur: 1500, note: 'ΔG(H*) at the vacancy under charge doping',
        text: 'These vacancy-localized electrons actively modulate hydrogen adsorption. The adsorption free energy ΔG(H*) spans −0.2 to 0.25 eV and tunes smoothly under slight charge doping or an electric field, reaching the thermoneutral optimum ΔG = 0 with 0.07 electrons removed in MoS<sub>2</sub>, 0.21 in WS<sub>2</sub>, and 0.15 in WSe<sub>2</sub> (while NbS<sub>2</sub> shifts very little). Because vacancy density is experimentally controllable, chalcogen-deficient TMDCs provide a practical platform for tunable 2D electrides and hydrogen-evolution catalysis.',
        alt: 'Figure 4 of the paper: hydrogen adsorption free energy at the vacancy versus added or removed charge.',
        shot: { scene: 'mos2_vacancy', only: none, cell: false, image: { src: 'assets/img/steps/tmdc-her.webp', alt: 'Free energy of hydrogen adsorption at the vacancy against added or removed charge, and charge-density differences', caption: 'Fig. 4. Tunable hydrogen adsorption at chalcogen vacancies.' } } }
    ]
  });

  // ---------- Cs polyoxides (arXiv 2110.07865, v2 of 2026) ----------
  const PAIR = [2.0801, 1.2009, 7.4978];   // the middle of one O-O pair of P6_3/mmc CsO, facing the viewer
  const TURN = { rot: [[1, 0, -18], [0, 1, -30], [1, 0, 18]] };   // P6_3/mmc CsO turned 30° about c, so that its 2 × 2 block of cells looks compact
  const CS2_R3M = [1, 4, 8, 14, 17, 21, 27, 32, 35, 39, 45, 48, 52, 58, 63, 68, 73];   // the Cs2 atoms of R-3m CsO (no O within 2.05 Å)
  const CS2_PMMN = [2, 3, 12, 13, 22, 23, 31, 36, 39, 42, 44, 48, 49, 58, 59, 68, 69, 77, 82, 85, 88, 90];   // the Cs2 atoms of Pmmn Cs2O3
  window.LP_paperScheme({
    id: 'scheme-cso', cite: 'cs-polyoxides', label: 'The Cs polyoxide preprint, step by step',
    title: 'How high pressure dissociates O–O bonds in Cs oxides and activates Cs 5p core bonding.',
    legend: sw(C.Cs, 'Cs') + sw(C.O, 'O'),
    spec: '<b>CsO</b> (P6<sub>3</sub>/mmc at 150 GPa, R-3m at 250 GPa) and <b>Cs<sub>2</sub>O<sub>3</sub></b> (Pmmn, 400 GPa) from the preprint · the structure search in step 5 is schematic.',
    fallback: { src: 'assets/img/cards/cs-polyoxides.webp', alt: 'Crystal structure of CsO at 150 GPa, with its O–O pairs' },
    steps: [
      { name: 'Why', dur: 2200, note: 'CsO · P6<sub>3</sub>/mmc · 150 GPa',
        text: 'Under extreme compression, inner-shell core electrons can cross into the valence regime and participate in chemical bonding. Earlier calculations predicted CsF<sub>n</sub> compounds using Cs 5p core electrons, but handling corrosive liquid F<sub>2</sub> damages diamond anvil cells and has prevented experimental verification. We investigated whether solid cesium oxides can exhibit the same core reactivity under pressure.',
        alt: 'P63/mmc structure of CsO at 150 GPa showing O–O peroxide dimers between cesium atoms.',
        shot: { scene: 'cso_p63mmc_150gpa', view: TURN } },
      { name: 'Peroxide', dur: 1800, note: 'CsO · P6<sub>3</sub>/mmc · peroxide phase',
        text: 'Structure searches across Cs–O stoichiometries from 0 to 500 GPa show that CsO remains thermodynamically stable across the entire pressure range. Below 221 GPa, it adopts a P6<sub>3</sub>/mmc peroxide structure containing O<sub>2</sub><sup>2−</sup> dimers; Cs 5p and O 2p states overlap slightly in energy without forming covalent bonds, leaving Cs in its standard +1 oxidation state.',
        alt: 'P63/mmc CsO with an O2 2- peroxide dimer labeled.',
        shot: { scene: 'cso_p63mmc_150gpa', view: TURN, labels: [{ at: PAIR, text: 'O<sub>2</sub><sup>2−</sup> peroxide dimer', side: 'right' }] } },
      { name: '221 GPa', dur: 2400, note: 'CsO · R-3m · 250 GPa',
        text: 'At 221 GPa, CsO transforms into an R-3m phase in which all O–O bonds dissociate. Half of the cesium atoms (Cs1) form linear [CsO<sub>2</sub>]<sup>−</sup> units with two closely bonded oxygens, while the remaining cesium atoms (Cs2) sit at longer distances.',
        alt: 'R-3m CsO at 250 GPa with dissociated oxygen dimers and linear O–Cs1–O units.',
        shot: { scene: 'cso_r3m_250gpa', labels: [{ atom: 41, text: 'linear [CsO<sub>2</sub>]<sup>−</sup> unit', side: 'right' }] } },
      { name: 'Core electrons', dur: 2000, note: 'R-3m CsO · Cs2 atoms faded',
        text: 'In R-3m CsO, charge transfers from Cs 5p orbitals into O 2p states, elevating Cs1 above a +1 oxidation state. ELF and bonding analyses show covalent Cs1–O interactions roughly four times stronger than Cs2–O contacts, driven by compression pushing Cs 5p levels above O 2p (crossing at 318 GPa in a He-matrix model).',
        alt: 'R-3m CsO with Cs2 faded to highlight the covalent linear O–Cs1–O units.',
        shot: { scene: 'cso_r3m_250gpa', fade: CS2_R3M, labels: [{ atom: 41, text: 'Cs1', side: 'right' }] } },
      { name: 'Above 300 GPa', dur: 3000, note: 'Cs<sub>2</sub>O<sub>3</sub> · Pmmn · 400 GPa',
        text: 'Above roughly 300 GPa, the stable oxide phases shift dramatically: the superoxide CsO<sub>2</sub> destabilizes, while O–O-free CsO<sub>3</sub> and Cs<sub>2</sub>O<sub>3</sub> (shown here at 400 GPa) stabilize on the hull. Whereas pressure typically stabilizes polyoxygen anions such as peroxides and superoxides, core-electron activation in cesium oxides drives O–O dissociation instead.',
        alt: 'Cesium and oxygen atoms settling into the Pmmn Cs2O3 structure at 400 GPa.',
        shot: { scene: 'cs2o3_pmmn_400gpa', search: true } },
      { name: 'Cs₂O₃', dur: 2000, note: 'Cs<sub>2</sub>O<sub>3</sub> · Cs2 atoms faded',
        text: 'The two inequivalent cesium sites in Pmmn Cs<sub>2</sub>O<sub>3</sub> have sharply contrasting charges (Bader charges of +2.17 on Cs1 and +0.87 on Cs2). Cs1 bonds covalently with oxygen to form buckled sheets while Cs2 resides between them, yielding the formulation Cs<sup>+</sup>(CsO<sub>3</sub>)<sup>−</sup> in which Cs1 effectively acts as a p-block element.',
        alt: 'Pmmn Cs2O3 with Cs2 faded to highlight buckled covalent Cs1–O sheets.',
        shot: { scene: 'cs2o3_pmmn_400gpa', fade: CS2_PMMN, labels: [{ atom: 57, text: 'Cs1, in Cs–O sheet', side: 'right' }, { atom: 68, text: 'Cs2, between sheets', side: 'left' }] } },
      // a slide after the steps drawn here: the 3D figure of CsO at 150 and 250 GPa (fig-cso)
      { name: 'In the lab', dur: 1500,
        text: 'CsO offers the cleanest target for experimental verification: it loads as a solid into a diamond anvil cell and transforms isocompositionally near 221 GPa without requiring an in-cell chemical reaction. The transition should produce clear signatures in X-ray diffraction, IR and Raman spectra (as O–O stretches vanish), and Cs L<sub>3</sub>-edge XANES, making core-electron reactivity experimentally testable without fluorine.',
        slide: { fig: 'fig-cso', pick: [0, 0] } }
    ]
  });

  // ---------- Cs-Ba-O (arXiv 2611.06009) ----------
  const O2 = [6.8986, 1.6569, 1.8198];   // the middle of one O2 unit of CsBaO4, facing the viewer
  window.LP_paperScheme({
    id: 'scheme-csbao', cite: 'cs-core', label: 'The Cs–Ba–O preprint, step by step',
    title: 'How solid Cs<sub>2</sub>O and BaO<sub>2</sub> precursors enable Cs 5p core reactivity under pressure.',
    legend: sw(C.Cs, 'Cs') + sw(C.Ba, 'Ba') + sw(C.O, 'O') + iso('ELF'),
    spec: '<b>CsBaO<sub>4</sub></b> and <b>Cs<sub>2</sub>BaO<sub>3</sub></b> (Cm, with ELF) from the preprint, alongside <b>CsO</b> (R-3m), all at 250 GPa · the structure search in step 2 is schematic.',
    fallback: { src: 'assets/img/cards/cs-core.webp', alt: 'Crystal structure of Cs2BaO3 at 250 GPa, with each cesium between two oxygens' },
    steps: [
      { name: 'Why', dur: 2200, note: 'CsO · R-3m · 250 GPa',
        text: 'Peroxide CsO is predicted to transition near 221 GPa into an R-3m phase with linear O–Cs–O units driven by Cs 5p core bonding. Because pure CsO is difficult to handle experimentally, we tested whether a solid mixture of Cs<sub>2</sub>O and commercially available BaO<sub>2</sub> could serve as a practical starting precursor. A 1:1 mixture matches the composition of Cs<sub>2</sub>BaO<sub>3</sub>, yet can also react to yield CsO plus BaO.',
        alt: 'R-3m CsO at 250 GPa showing linear O–Cs–O units.',
        shot: { scene: 'cso_r3m_250gpa', labels: [{ atom: 41, text: 'O–Cs–O unit in CsO', side: 'right' }] } },
      { name: 'Search', dur: 3000, note: 'CsBaO<sub>4</sub> · Cm · 250 GPa',
        text: 'Structure searches across the Cs–Ba–O ternary system at 150 and 250 GPa establish the high-pressure convex hulls. Three ternary oxides are stable at 150 GPa, joined by Cm CsBaO<sub>4</sub> (shown here) at 250 GPa. Cs<sub>2</sub>BaO<sub>3</sub> remains metastable at both pressures, though its energy above the hull decreases under compression.',
        alt: 'Cesium, barium, and oxygen atoms settling into Cm CsBaO4 at 250 GPa.',
        shot: { scene: 'csbao4_cm_250gpa', search: true } },
      { name: 'O₂ units', dur: 1800, note: 'CsBaO<sub>4</sub> · intact O<sub>2</sub> dimers',
        text: 'The most oxygen-rich stable ternaries, CsBa<sub>3</sub>O<sub>8</sub> and CsBaO<sub>4</sub>, retain intact O<sub>2</sub> dimers. Their Cs 5p states participate only weakly in bonding (similar to superoxide CsO<sub>2</sub>), while greater antibonding occupation on the O<sub>2</sub> units gives them stronger peroxide character.',
        alt: 'Cm CsBaO4 at 250 GPa with an intact O2 dimer labeled.',
        shot: { scene: 'csbao4_cm_250gpa', labels: [{ at: O2, text: 'O<sub>2</sub> dimer', side: 'right' }] } },
      { name: 'Cs₂BaO₃', dur: 2400, note: 'Cs<sub>2</sub>BaO<sub>3</sub> · Cm · 250 GPa',
        text: 'In contrast, Cm Cs<sub>2</sub>BaO<sub>3</sub> contains no O–O bonds: both inequivalent cesium sites sit inside nearly linear O–Cs–O units, with shorter Cs–O distances at Cs(1) closely resembling core-reactive CsO. Unoccupied states near 1 eV above the Fermi level likewise carry strong hybridized Cs 5p and O 2p character.',
        alt: 'Cm Cs2BaO3 at 250 GPa with linear O–Cs–O units at both Cs(1) and Cs(2).',
        shot: { scene: 'cs2bao3_cm_250gpa', labels: [{ atom: 48, text: 'Cs(1)', side: 'top' }, { atom: 49, text: 'Cs(2)', side: 'left' }] } },
      { name: 'ELF', dur: 2400, note: 'DFT ELF · isosurface 0.40',
        text: 'The ELF of Cs<sub>2</sub>BaO<sub>3</sub> shows electron localization along the linear O–Cs–O units, most prominently at Cs(1). Bonding analysis confirms that Cs<sub>2</sub>BaO<sub>3</sub> hosts the strongest Cs 5p–O 2p covalency among the ternary phases (still slightly weaker than in binary CsO), though it remains metastable against decomposition into CsO and BaO.',
        alt: 'Cs2BaO3 with yellow ELF isosurface and slice showing localization along O–Cs–O units.',
        shot: { scene: 'cs2bao3_elf_250gpa', iso: true, sections: true, labels: [{ atom: 48, text: 'Cs(1)', side: 'top' }, { atom: 49, text: 'Cs(2)', side: 'left' }] } },
      // a slide after the steps drawn here: the 3D figure of Cs2BaO3 with its structure and ELF (fig-cs2bao3)
      { name: 'Precursors', dur: 1500,
        text: 'Compressing Cs<sub>2</sub>O and BaO<sub>2</sub> can form Cs<sub>2</sub>BaO<sub>3</sub>, and decomposing further into CsO and BaO lowers enthalpy even more. Because CsO at 250 GPa adopts the core-reactive R-3m structure, this solid mixture provides an accessible experimental route to Cs 5p bonding regardless of whether the ternary persists. Simulated XRD patterns and Cs L<sub>3</sub>-edge XANES spectra distinguish these phases directly inside a diamond anvil cell.',
        slide: { fig: 'fig-cs2bao3', pick: [0, 0] } }
    ]
  });
})();
