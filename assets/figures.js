/* What the 3D figures show: which scenes each figure holds, and the caption, legend and one-line record
   of every scene. */
(() => {
  'use strict';
  const C = { H: '#DAE0E8', Na: '#B1A4C8', K: '#A122F7', U: '#7AA2AA', Mo: '#B486B0', S: '#D9B43A', Ta: '#6F8FB5', Ca: '#5E93B8',
    Mn: '#A0489C', Pd: '#B4B8B2', Sc: '#B58AC6', Cl: '#5DB870', Fe: '#C4762B', I: '#7D3AB8', Cs: '#2FA39A', Ba: '#8B6BB8', O: '#D6402E',
    C: '#3A444F', N: '#3157BB' };
  const el = (...names) => names.map((n) => [n, C[n]]);
  const ELF = (max) => ({ name: 'ELF', max: max || 1, unit: '' });
  const RHO = { name: '', max: 3, unit: '⟨ρ⟩' };

  window.LP_SCENES = {
    // machine learning
    cah6_ca_elfnet: { ref: 'elfnet', field: ELF(0.71), legend: el('Ca', 'H'),
      spec: 'Ca lattice of <b>CaH<sub>6</sub></b> · ELF from ELFNet · grid 32×32×32',
      label: 'Interactive 3D view: ELF of the calcium lattice of CaH6 predicted by ELFNet, with the hydrogen sites marked',
      cap: 'Bare calcium sublattice of CaH<sub>6</sub> (hydrogen omitted). ELFNet predicts this 3D ELF directly from superposed atomic densities; the yellow isosurface traces the interstitial network enclosing the hydrogen positions of CaH<sub>6</sub> (small spheres).' },
    cah6_ca_dft: { ref: 'elfnet', field: ELF(0.71), legend: el('Ca', 'H'),
      spec: 'Ca lattice of <b>CaH<sub>6</sub></b> · ELF from DFT · grid 28×28×28',
      label: 'Interactive 3D view: ELF of the calcium lattice of CaH6 from DFT, with the hydrogen sites marked',
      cap: 'Reference DFT ELF of the same bare calcium sublattice, peaking directly at the hydrogen sites.' },
    cah6_cage: { ref: 'elfnet', legend: el('Ca', 'H'),
      spec: '<b>CaH<sub>6</sub></b> · Im-3m · Ca 2, H 12',
      label: 'Interactive 3D view: the hydrogen cage of CaH6 around its calcium atoms',
      cap: 'Full CaH<sub>6</sub> clathrate superhydride structure, with hydrogen forming cages of squares and hexagons around each calcium atom.' },
    mnpd_wisp_down: { ref: 'wisp', field: ELF(0.45), legend: el('Mn', 'Pd'),
      spec: '<b>MnPd</b> · spin down · WISP · grid 28×28×28',
      label: 'Interactive 3D view: spin-down ELF of MnPd predicted by WISP',
      cap: 'Spin-down ELF of held-out MnPd predicted by WISP from crystal structure and atomic magnetic moments. At ELF = 0.30, a prominent localization lobe surrounds Pd.' },
    mnpd_wisp_up: { ref: 'wisp', field: ELF(0.45), legend: el('Mn', 'Pd'),
      spec: '<b>MnPd</b> · spin up · WISP · grid 28×28×28',
      label: 'Interactive 3D view: spin-up ELF of MnPd predicted by WISP',
      cap: 'Spin-up ELF predicted by WISP at the same isovalue. The large lobe around Pd disappears, capturing the strong spin contrast between channels.' },
    mnpd_dft_down: { ref: 'wisp', field: ELF(0.45), legend: el('Mn', 'Pd'),
      spec: '<b>MnPd</b> · spin down · DFT · grid 28×28×28',
      label: 'Interactive 3D view: spin-down ELF of MnPd from DFT',
      cap: 'Reference spin-down ELF from DFT (Fig. 2b of the preprint).' },
    mnpd_dft_up: { ref: 'wisp', field: ELF(0.45), legend: el('Mn', 'Pd'),
      spec: '<b>MnPd</b> · spin up · DFT · grid 28×28×28',
      label: 'Interactive 3D view: spin-up ELF of MnPd from DFT',
      cap: 'Reference spin-up ELF from DFT (Fig. 2b of the preprint).' },
    sc5cl8_wisp: { ref: 'wisp', field: ELF(1), legend: el('Sc', 'Cl'),
      spec: '<b>Sc<sub>5</sub>Cl<sub>8</sub></b> · electride · WISP (moments from geometry) · grid 30×84×84',
      label: 'Interactive 3D view: ELF of the electride Sc5Cl8 predicted by WISP, with its interstitial maximum marked',
      cap: 'Known electride Sc<sub>5</sub>Cl<sub>8</sub> predicted by WISP from atomic geometry alone. Beyond atomic shells, the ELF reaches an interstitial maximum of 0.83 at the center of the cut face, 2.2 Å from the nearest atom.' },
    sc5cl8_dft: { ref: 'wisp', field: ELF(1), legend: el('Sc', 'Cl'),
      spec: '<b>Sc<sub>5</sub>Cl<sub>8</sub></b> · electride · DFT · grid 30×84×84',
      label: 'Interactive 3D view: ELF of the electride Sc5Cl8 from DFT, with its interstitial maximum marked',
      cap: 'Reference DFT view of Sc<sub>5</sub>Cl<sub>8</sub> (Fig. 5 of the preprint), likewise showing an interstitial ELF maximum of 0.83.' },

    // electrides
    mos2_vacancy: { ref: 'tmdc', field: ELF(1), legend: el('Mo', 'S'),
      spec: '<b>MoS<sub>2</sub></b> · 2H monolayer, 4×4 supercell · Mo 16, S 31 · ELF grid 108×108×200',
      label: 'Interactive 3D view: MoS2 monolayer flake with one sulfur vacancy at its center',
      cap: 'Monolayer 2H-MoS<sub>2</sub> with a single central sulfur vacancy. Alongside the lone-pair basins on every sulfur atom, an isolated interstitial ELF basin occupies the vacancy slightly closer to the Mo plane, forming a 0D electride state.' },
    h2_c2c_b15: { ref: 'h2', field: RHO, legend: el('H'),
      spec: '<b>H<sub>2</sub></b> · C2/c-12 · band 15 at Γ',
      label: 'Interactive 3D view: C2/c solid hydrogen with the band-15 state running in channels between the H2 molecules',
      cap: 'C2/c-12 solid hydrogen, band 15 at Γ (Fig. 3a). This low-lying state forms continuous interstitial channels between intact H<sub>2</sub> molecules as the band gap closes.' },
    h2_ama2_b25: { ref: 'h2', field: RHO, legend: el('H'),
      spec: '<b>H<sub>2</sub></b> · Ama2 · 425 GPa · band 25 at R',
      label: 'Interactive 3D view: Ama2 solid hydrogen with the band-25 state in the interstitial space between molecular layers',
      cap: 'Ama2 hydrogen at 425 GPa, band 25 at R (Fig. 3b). Compression drives this state into interstitial channels between the molecular layers.' },
    h2_p63m_b9: { ref: 'h2', field: RHO, legend: el('H'),
      spec: '<b>H<sub>2</sub></b> · P6<sub>3</sub>/m · 325 GPa · band 9 at A',
      label: 'Interactive 3D view: P6_3/m solid hydrogen with the band-9 state in columns along c',
      cap: 'P6<sub>3</sub>/m hydrogen at 325 GPa, band 9 at A (Fig. 3c), showing interstitial maxima stacked in columns along <i>c</i> between H<sub>2</sub> molecules.' },
    h2_p63m_b11: { ref: 'h2', field: RHO, legend: el('H'),
      spec: '<b>H<sub>2</sub></b> · P6<sub>3</sub>/m · 325 GPa · band 11 at A',
      label: 'Interactive 3D view: P6_3/m solid hydrogen with the band-11 state in interstitial pockets',
      cap: 'P6<sub>3</sub>/m hydrogen at 325 GPa, band 11 at A (Fig. 3d): the next state likewise localizes in interstitial pockets rather than on the H–H bonds.' },
    tas2_vacancy: { ref: 'tmd-vacancies', legend: el('S', 'Ta'),
      spec: '<b>TaS<sub>2</sub></b> · monolayer, 4×4 supercell · Ta 16, S 31',
      label: 'Interactive 3D view: TaS2 monolayer with one sulfur vacancy, seen from below',
      cap: 'Monolayer TaS<sub>2</sub> with one sulfur vacancy in the lower layer (viewed from below), where the opposing sulfur atom relaxes inward toward the tantalum plane.' },

    // superhydrides
    nakh12_60GPa: { ref: 'nakh12', field: ELF(1), legend: el('Na', 'K', 'H'),
      spec: '<b>NaKH<sub>12</sub></b> · Fm-3m · 60 GPa · Na 4, K 4, H 48 · ELF grid 54×54×54',
      label: 'Interactive 3D view: NaKH12 cell at 60 GPa with ELF isosurfaces around each H2 unit',
      cap: 'NaKH<sub>12</sub> at 60 GPa, with yellow ELF isosurfaces surrounding each H<sub>2</sub> unit. Six H<sub>2</sub> molecules sit on the faces of each Na<sub>4</sub>K<sub>4</sub> sub-cube with their bond axes pointing toward its center.' },
    nak_sublattice: { ref: 'nakh12', field: ELF(1), legend: el('Na', 'K'),
      spec: '<b>(NaK)H<sub>0</sub></b> sublattice · 60 GPa cell · Na 4, K 4 · ELF grid 54×54×54',
      label: 'Interactive 3D view: Na-K sublattice with interstitial ELF basins at the centers of the small Na4K4 cubes',
      cap: 'Bare Na–K sublattice at the same cell volume (hydrogen removed), showing the interstitial ELF basin at the center of each Na<sub>4</sub>K<sub>4</sub> sub-cube that templates the surrounding H<sub>2</sub> units.' },
    u10h84_structure: { ref: 'superhydrides', legend: el('U', 'H'),
      spec: '<b>U<sub>10</sub>H<sub>84</sub></b> · I4/m · U 10, H 84',
      label: 'Interactive 3D view: U10H84 superhydride cell with its hydrogen cage network',
      cap: 'U<sub>10</sub>H<sub>84</sub> (I4/m), one of the newly discovered superhydrides from the template-guided search, showing its extended hydrogen cage network.' },
    u10_template: { ref: 'superhydrides', field: ELF(1), legend: el('U'),
      spec: '<b>U<sub>10</sub></b> metal lattice · I4/m · U 10 · ELF grid 60×60×40',
      label: 'Interactive 3D view: bare U10 metal lattice with its ELF isosurface',
      cap: 'Bare U<sub>10</sub> metal sublattice from step one of the template-guided workflow (same view and scale as U<sub>10</sub>H<sub>84</sub>). At ELF = 0.50, the isosurface highlights the interstitial basins between uranium atoms alongside atomic shells.' },

    // high pressure
    fei2_0gpa: { ref: 'fe', legend: el('Fe', 'I'),
      spec: '<b>FeI<sub>2</sub></b> · P-3m1 · 0 GPa · Fe 1, I 2',
      label: 'Interactive 3D view: layered FeI2 at ambient pressure',
      cap: 'Layered FeI<sub>2</sub> at ambient pressure, consisting of iron sheets sandwiched between iodine layers across van der Waals gaps.' },
    fe3i_300gpa: { ref: 'fe', legend: el('Fe', 'I'),
      spec: '<b>Fe<sub>3</sub>I</b> · Pm-3m · 300 GPa · Fe 3, I 1',
      label: 'Interactive 3D view: cubic Fe3I at 300 GPa',
      cap: 'Cubic Fe<sub>3</sub>I at 300 GPa, with iodine at the unit-cell corners coordinated by twelve face-centered iron neighbors.' },
    cso_p63mmc_150gpa: { ref: 'cs-polyoxides', legend: el('Cs', 'O'),
      spec: '<b>CsO</b> · P6<sub>3</sub>/mmc · 150 GPa · Cs 4, O 4',
      label: 'Interactive 3D view: CsO at 150 GPa with its oxygens in pairs',
      cap: 'Peroxide CsO (P6<sub>3</sub>/mmc) at 150 GPa, containing intact O–O pairs at a bond length of 1.41 Å.' },
    cso_r3m_250gpa: { ref: 'cs-polyoxides', legend: el('Cs', 'O'),
      spec: '<b>CsO</b> · R-3m · 250 GPa · Cs 2, O 2',
      label: 'Interactive 3D view: CsO at 250 GPa with the oxygen pairs broken up',
      cap: 'Core-reactive R-3m CsO at 250 GPa (above the 221 GPa transition). All O–O dimers have dissociated, leaving short covalent Cs–O bonds of 1.93 Å.' },
    cs2bao3_cm_250gpa: { ref: 'cs-core', legend: el('Cs', 'Ba', 'O'),
      spec: '<b>Cs<sub>2</sub>BaO<sub>3</sub></b> · Cm · 250 GPa · Cs 4, Ba 2, O 6',
      label: 'Interactive 3D view: Cs2BaO3 at 250 GPa, with nearly linear O–Cs–O units',
      cap: 'Cm Cs<sub>2</sub>BaO<sub>3</sub> at 250 GPa. The structure contains no O–O bonds (shortest O–O distance 2.56 Å), with each cesium coordinated by two oxygens at 2.06–2.14 Å in a nearly linear O–Cs–O unit.' },
    cs2bao3_elf_250gpa: { ref: 'cs-core', field: ELF(0.9), legend: el('Cs', 'Ba', 'O'),
      spec: '<b>Cs<sub>2</sub>BaO<sub>3</sub></b> · Cm · 250 GPa · ELF from DFT · grid 48×30×36',
      label: 'Interactive 3D view: ELF of Cs2BaO3 at 250 GPa, cut on the plane that holds both kinds of cesium',
      cap: 'DFT ELF of Cs<sub>2</sub>BaO<sub>3</sub> at 250 GPa, sliced on the (010) plane through both inequivalent cesium sites (Fig. 4b of the preprint). ELF stays near or above 0.35 along the short Cs–O contacts (dropping to ~0.2 along longer contacts); the 0.40 isosurface bridges Cs(1) to its two oxygens, and at 0.36 both sites connect.' }
  };

  // A figure is a row of panels (a, b, c); a panel can hold several states of the same system. The figures are numbered
  // in this order, and the page puts each one where its id is (in its paper's card in the Figures section of index.html).
  // A figure with `pair` shows two views side by side that turn together; its states name a left and a right scene.
  window.LP_FIGS = [
    // the two models next to DFT: each is a slide at the end of its step figure (see scheme-base.js)
    { id: 'fig-wisp', title: 'WISP vs. DFT. Rotate either view and the other follows.', pair: ['WISP', 'DFT'], panels: [
      { name: 'MnPd', states: [['mnpd_wisp_down', 'mnpd_dft_down', 'Spin down'], ['mnpd_wisp_up', 'mnpd_dft_up', 'Spin up']] },
      { name: 'Sc<sub>5</sub>Cl<sub>8</sub>', states: [['sc5cl8_wisp', 'sc5cl8_dft', 'Sc₅Cl₈']] }],
      caps: {
        mnpd_wisp_down: 'Spin-down ELF of MnPd from WISP (left) and reference DFT (right). At ELF = 0.30, both reproduce the prominent localization lobe around Pd.',
        mnpd_wisp_up: 'Spin-up ELF at the same isovalue. The Pd lobe disappears in both WISP and DFT, capturing the spin contrast between channels.',
        sc5cl8_wisp: 'Known electride Sc<sub>5</sub>Cl<sub>8</sub>, predicted by WISP from geometry alone alongside DFT. Both reach an interstitial ELF maximum of 0.83 at the center of the cut face, 2.2 Å from the nearest atom.' },
      specs: {
        mnpd_wisp_down: '<b>MnPd</b> · spin down · WISP and DFT · 28×28×28 grid',
        mnpd_wisp_up: '<b>MnPd</b> · spin up · WISP and DFT · 28×28×28 grid',
        sc5cl8_wisp: '<b>Sc<sub>5</sub>Cl<sub>8</sub></b> · electride · WISP (moments from geometry) and DFT · 30×84×84 grid' } },
    { id: 'fig-elfnet', title: 'ELFNet vs. DFT. Rotate either view and the other follows.', pair: ['ELFNet', 'DFT'], panels: [
      { name: 'CaH<sub>6</sub>', states: [['cah6_ca_elfnet', 'cah6_ca_dft', 'Ca lattice']] }],
      caps: {
        cah6_ca_elfnet: 'Bare calcium sublattice of CaH<sub>6</sub> (hydrogen omitted), comparing ELFNet (left) with reference DFT (right). In both views, the yellow isosurface traces the interstitial network enclosing the hydrogen sites of CaH<sub>6</sub> (small spheres).' },
      specs: { cah6_ca_elfnet: 'Ca lattice of <b>CaH<sub>6</sub></b> · ELFNet on 32×32×32 grid, DFT on 28×28×28 grid' } },
    // the two preprints: each is a slide at the end of its step figure (assets/paper-steps.js)
    { id: 'fig-cso', title: 'CsO at 150 and 250 GPa.', panels: [
      { name: 'CsO', states: [['cso_p63mmc_150gpa', 'CsO · 150 GPa'], ['cso_r3m_250gpa', 'CsO · 250 GPa']] }] },
    { id: 'fig-cs2bao3', title: 'Cs<sub>2</sub>BaO<sub>3</sub> at 250 GPa.', panels: [
      { name: 'Cs<sub>2</sub>BaO<sub>3</sub>', states: [['cs2bao3_cm_250gpa', 'Structure'], ['cs2bao3_elf_250gpa', 'ELF']] }] }
  ];
})();
