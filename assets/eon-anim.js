/* What ReactionFlow does in EON mode, for reactions too rare for molecular dynamics, as a step-by-step figure. It replays
   one real run: ReactionFlow's own model run (docs/figures/data/eon.json in its repository), EON mode with default
   settings, 12 kinetic Monte Carlo steps at 300 K on a two-dimensional landscape of Gaussian wells. From the starting state
   it shows every search as EON made it: the push, the dimer's climb to a saddle, the two relaxations, the saddles found
   again and the searches that fail, until the confidence 1 - 1/N reaches its target. Then come the kinetic Monte Carlo
   steps with their clock. For the later states the run's file keeps no search paths, so only what each search phase found
   is shown, and the lines between those states are steepest descents from the recorded saddles. Two things are schematic:
   the bar drawn for the dimer, which points along the lowest curvature of the model surface, and the molecules of the
   step on guided pushes, which the run did not use. This file is put together by tools/eon_anim/make_eon_anim.mjs from
   eon_core.js (the drawing) and eon_page.js (the steps and their text), so edit those. The page on my work at Oak Ridge
   (ornl.html) shows it in the figure with the id scheme-eon, through scheme-flow.js and scheme-base.js. */
(() => {
  'use strict';
  // ---------------------------------------------------------------- the run: ReactionFlow 0.1.0 (ea2534f), docs/figures/data/eon.json
  const D = {"source":"ReactionFlow 0.1.0 (ea2534f), docs/figures/data/eon.json","kT":0.025852,"confidence":0.95,"landscape":{"wells":[[-2.4,0.05,1.7,0.5],[-1.15,0.85,1.85,0.5],[-1.2,-0.8,1.8,0.5],[0.05,0,2.05,0.52],[1.25,0.85,2,0.5],[1.2,-0.85,2.15,0.5],[2.35,0,2.75,0.52],[0,1.75,1.3,0.45]],"center":[0.4,0],"bowl":0.06,"wall_radius_A":3.6,"wall":20},"states":[[-2.33137,0.0479,-1.5246],[-1.17478,-0.75701,-1.7774],[-1.1179,0.81061,-1.8371],[0.06596,-0.002,-2.1568],[1.26835,0.78424,-2.0966],[1.20423,-0.79263,-2.2372],[2.29626,0.00283,-2.7263]],"processes":[{"a":0,"b":1,"saddle":[-1.77042,-0.27633],"eb":0.4322,"er":0.685,"nu":26940000000000,"nur":28320000000000,"found":0,"legs":[[[-1.77,-0.276],[-1.942,-0.174],[-2.104,-0.056],[-2.28,0.038],[-2.316,0.039],[-2.331,0.048]],[[-1.77,-0.276],[-1.599,-0.379],[-1.175,-0.757]]]},{"a":0,"b":2,"saddle":[-1.75442,0.34546],"eb":0.4371,"er":0.7495,"nu":26960000000000,"nur":28730000000000,"found":0,"legs":[[[-1.754,0.345],[-1.921,0.235],[-2.095,0.137],[-2.366,0.017],[-2.332,0.048]],[[-1.754,0.345],[-1.426,0.573],[-1.107,0.825],[-1.118,0.811]]]},{"a":1,"b":3,"saddle":[-0.65744,-0.3923],"eb":0.4316,"er":0.811,"nu":24960000000000,"nur":24650000000000,"found":1},{"a":3,"b":2,"saddle":[-0.61179,0.42727],"eb":0.7624,"er":0.4427,"nu":24410000000000,"nur":25060000000000,"found":3},{"a":3,"b":4,"saddle":[0.70302,0.38163],"eb":0.661,"er":0.6009,"nu":25470000000000,"nur":26210000000000,"found":3},{"a":3,"b":5,"saddle":[0.64561,-0.37706],"eb":0.5428,"er":0.6232,"nu":22480000000000,"nur":25990000000000,"found":3},{"a":5,"b":6,"saddle":[1.66894,-0.4347],"eb":0.4246,"er":0.9137,"nu":23550000000000,"nur":30040000000000,"found":5},{"a":6,"b":4,"saddle":[1.66747,0.46475],"eb":0.898,"er":0.2683,"nu":29330000000000,"nur":20470000000000,"found":6}],"attempts":[{"s":"failed","p":-1,"c":[[-2.504,-0.085],[-2.821,-0.328],[-3.092,-0.578],[-3.233,-0.718],[-3.146,-1.108],[-3.092,-1.3],[-3.025,-1.489],[-2.845,-1.846],[-2.734,-2.013]]},{"s":"new","p":0,"c":[[-1.912,-0.198],[-1.763,-0.266],[-1.754,-0.272],[-1.77,-0.276]]},{"s":"repeat","p":0,"c":[[-2.013,-0.61],[-1.77,-0.277]]},{"s":"repeat","p":0,"c":[[-2.255,-0.067],[-2.139,-0.23],[-2.026,-0.251],[-1.759,-0.318],[-1.779,-0.304],[-1.783,-0.289],[-1.77,-0.276]]},{"s":"failed","p":-1,"c":[[-2.726,0.193],[-3.313,0.412],[-3.278,0.81],[-3.246,1.008],[-3.2,1.202],[-3.142,1.394],[-3.071,1.581],[-2.886,1.935],[-2.772,2.099],[-2.876,1.929],[-2.775,2.101],[-2.7,2.287],[-2.819,2.126],[-2.929,1.959],[-3.061,1.808],[-2.968,1.986],[-2.952,2.185],[-3.062,2.018],[-3.163,1.845],[-3.284,1.686],[-3.201,1.868],[-3.211,2.068],[-3.31,1.895],[-3.401,1.717],[-3.533,1.566],[-3.459,1.752],[-3.542,1.57],[-3.468,1.755],[-3.551,1.573],[-3.477,1.759],[-3.559,1.577],[-3.485,1.763],[-3.568,1.581],[-3.676,1.413],[-3.611,1.602],[-3.574,1.798],[-3.657,1.616],[-3.731,1.43],[-3.843,1.265],[-3.786,1.456],[-3.852,1.268],[-3.937,1.087],[-3.889,1.281],[-3.858,1.478],[-3.801,1.67],[-3.962,1.788],[-3.814,2.16],[-3.963,2.293],[-3.872,2.47]]},{"s":"failed","p":-1,"c":[[-2.51,0.52],[-2.557,0.714],[-2.578,1.029],[-2.577,1.296],[-2.535,1.543],[-2.586,1.761],[-2.614,1.981],[-2.417,2.016],[-2.527,2.198],[-2.357,2.305],[-2.238,2.465],[-2.038,2.475],[-1.789,2.788]]},{"s":"new","p":1,"c":[[-2.116,0.462],[-1.868,0.445],[-1.793,0.346],[-1.754,0.345]]},{"s":"repeat","p":0,"c":[[-2.014,-0.257],[-1.768,-0.301],[-1.776,-0.281],[-1.77,-0.277]]},{"s":"repeat","p":1,"c":[[-2.299,0.318],[-2.159,0.461],[-1.978,0.471],[-1.785,0.463],[-1.804,0.41],[-1.8,0.375],[-1.769,0.343],[-1.755,0.344]]},{"s":"failed","p":-1,"c":[[-2.69,-0.252],[-3.175,-0.674],[-3.078,-0.695],[-2.997,-0.878],[-3.094,-1.052],[-3.018,-1.046],[-2.926,-1.223],[-2.977,-1.45],[-2.804,-1.55],[-2.812,-1.761],[-2.614,-1.79],[-2.724,-1.988]]},{"s":"failed","p":-1,"c":[[-2.796,0.356],[-3.14,0.625],[-3.204,0.814],[-3.092,0.978],[-3.041,0.985],[-3.008,1.1],[-3.018,1.122],[-2.896,1.273],[-2.748,1.427],[-2.603,1.599],[-2.432,1.782],[-2.304,1.936],[-2.138,2.158],[-2.037,2.342],[-1.862,2.699],[-1.892,2.896]]},{"s":"open","p":-1,"c":[[-2.281,0.047],[-1.523,0.036],[-1.479,0.061],[-1.468,0.016],[-1.294,-0.081],[-1.215,0.056],[-1.016,-0.062],[-0.817,-0.046],[-0.619,-0.073],[-0.813,-0.023],[-0.941,-0.176],[-0.757,-0.104],[-0.745,-0.343],[-0.65,-0.373],[-0.652,-0.393],[-0.658,-0.393]],"r":[[[-0.658,-0.393],[-1.174,-0.757]],[[-0.658,-0.393],[-0.496,-0.276],[-0.149,-0.077],[0.03,0.003],[0.062,0.013],[0.066,-0.003]]]},{"s":"repeat","p":1,"c":[[-2.122,0.406],[-1.831,0.418],[-1.743,0.414],[-1.769,0.361],[-1.755,0.343]]},{"s":"repeat","p":1,"c":[[-2.211,0.285],[-2.052,0.406],[-1.808,0.408],[-1.805,0.397],[-1.753,0.349],[-1.753,0.342]]},{"s":"repeat","p":1,"c":[[-2.215,0.635],[-1.965,0.642],[-1.839,0.492],[-1.749,0.35],[-1.752,0.353],[-1.755,0.344]]},{"s":"failed","p":-1,"c":[[-2.47,0.342],[-2.554,0.524],[-2.623,0.712],[-2.687,0.984],[-2.751,1.329],[-2.745,1.589],[-2.682,1.895],[-2.484,1.918],[-2.592,2.095],[-2.42,2.198],[-2.194,2.528],[-2.014,2.441],[-2.086,2.689],[-1.895,2.749],[-1.749,2.885]]},{"s":"repeat","p":1,"c":[[-2.358,0.223],[-2.385,0.421],[-2.327,0.612],[-2.285,0.644],[-2.108,0.725],[-1.931,0.636],[-1.764,0.344],[-1.769,0.356],[-1.755,0.343]]},{"s":"repeat","p":1,"c":[[-2.16,0.541],[-2.018,0.532],[-1.836,0.462],[-1.784,0.429],[-1.729,0.367],[-1.757,0.35],[-1.755,0.344]]},{"s":"repeat","p":1,"c":[[-2.231,0.295],[-2.075,0.42],[-1.746,0.419],[-1.764,0.404],[-1.771,0.361],[-1.755,0.344]]},{"s":"failed","p":-1,"c":[[-2.46,-0.268],[-2.532,-0.454],[-2.57,-0.818],[-2.593,-1.193],[-2.589,-1.186],[-2.569,-1.323],[-2.554,-1.521],[-2.59,-1.742],[-2.693,-1.931],[-2.521,-2.033]]},{"s":"failed","p":-1,"c":[[-2.565,-0.006],[-3.211,-0.152],[-3.205,-0.552],[-3.191,-0.752],[-3.163,-0.95],[-3.12,-1.145],[-3.063,-1.337],[-2.993,-1.524],[-2.809,-1.879],[-2.695,-2.044]]},{"s":"repeat","p":1,"c":[[-2.406,0.477],[-2.376,0.674],[-2.227,0.905],[-2.037,0.925],[-1.853,0.849],[-1.902,0.67],[-1.904,0.481],[-1.831,0.363],[-1.782,0.314],[-1.747,0.335],[-1.753,0.345]]},{"s":"repeat","p":0,"c":[[-2.05,-0.089],[-1.865,-0.179],[-1.759,-0.26],[-1.753,-0.267],[-1.77,-0.277]]},{"s":"repeat","p":1,"c":[[-2.164,0.079],[-1.934,0.124],[-1.745,0.181],[-1.688,0.327],[-1.694,0.345],[-1.757,0.352],[-1.754,0.343]]},{"s":"failed","p":-1,"c":[[-2.4,0.097],[-3.196,0.654],[-3.151,0.849],[-3.047,0.86],[-2.958,1.039],[-3.055,1.211],[-2.978,1.198],[-2.852,1.348],[-2.777,1.484],[-2.801,1.696],[-2.609,1.752],[-2.666,1.979],[-2.475,2.039],[-2.615,2.196],[-3.35,2.874]]},{"s":"repeat","p":0,"c":[[-1.888,-0.223],[-1.768,-0.275]]},{"s":"repeat","p":1,"c":[[-2.348,0.452],[-2.266,0.634],[-2.078,0.702],[-1.898,0.616],[-1.788,0.46],[-1.722,0.352],[-1.747,0.357],[-1.754,0.354],[-1.756,0.344]]},{"s":"failed","p":-1,"c":[[-2.7,0.07],[-4.182,0.159]]},{"s":"repeat","p":0,"c":[[-2.054,-0.298],[-1.815,-0.313],[-1.812,-0.305],[-1.769,-0.277]]},{"s":"repeat","p":1,"c":[[-2.175,0.077],[-1.979,0.113],[-1.748,0.177],[-1.709,0.304],[-1.702,0.35],[-1.741,0.327],[-1.751,0.331],[-1.755,0.344]]},{"s":"repeat","p":0,"c":[[-2.095,-0.371],[-1.833,-0.345],[-1.763,-0.319],[-1.755,-0.28],[-1.765,-0.269],[-1.772,-0.278]]},{"s":"repeat","p":0,"c":[[-2.355,-0.097],[-2.383,-0.295],[-2.308,-0.481],[-2.228,-0.514],[-2.03,-0.541],[-1.801,-0.352],[-1.81,-0.354],[-1.773,-0.293],[-1.769,-0.276]]},{"s":"repeat","p":0,"c":[[-1.906,-0.128],[-1.766,-0.233],[-1.747,-0.261],[-1.755,-0.279],[-1.771,-0.278]]},{"s":"failed","p":-1,"c":[[-2.606,-0.092],[-2.959,-0.281],[-3.231,-0.444],[-3.198,-0.641],[-3.178,-0.84],[-3.143,-1.037],[-3.094,-1.231],[-3.031,-1.42],[-2.858,-1.781],[-2.753,-1.951]]},{"s":"failed","p":-1,"c":[[-2.466,0.204],[-2.727,0.507],[-2.89,0.73],[-3.067,0.99],[-3.036,0.999],[-3.034,1.091],[-2.984,1.283],[-2.951,1.28],[-2.848,1.447],[-2.859,1.659],[-2.667,1.715],[-2.735,1.979],[-2.546,2.044],[-2.55,2.052],[-2.508,2.083],[-2.484,2.282],[-2.682,2.312],[-2.802,2.152],[-2.914,1.986],[-3.111,1.951],[-3.208,1.777],[-3.12,1.956],[-3.217,1.781],[-3.129,1.961],[-3.226,1.786],[-3.138,1.965],[-3.235,1.791],[-3.147,1.97],[-3.244,1.795],[-3.156,1.975],[-3.253,1.8],[-3.375,1.642],[-3.295,1.825],[-3.268,2.023],[-3.365,1.848],[-3.453,1.669],[-3.563,1.502],[-3.493,1.689],[-3.475,1.888],[-3.563,1.708],[-3.642,1.525],[-3.769,1.37],[-3.707,1.56],[-3.778,1.373],[-3.882,1.202],[-3.828,1.395],[-3.89,1.205],[-3.836,1.397],[-3.899,1.208],[-3.993,1.031],[-4.047,0.838],[-4.243,0.877]]},{"s":"repeat","p":0,"c":[[-1.859,-0.01],[-1.633,-0.055],[-1.622,-0.135],[-1.636,-0.25],[-1.747,-0.349],[-1.778,-0.288],[-1.77,-0.277]]},{"s":"repeat","p":1,"c":[[-2.331,0.42],[-2.234,0.595],[-2.026,0.623],[-1.857,0.529],[-1.776,0.456],[-1.714,0.366],[-1.735,0.366],[-1.757,0.357],[-1.755,0.343]]}],"first":1,"steps":[{"a":0,"b":1,"p":0,"rev":false,"dt":3.498e-7,"t":3.49817e-7,"n":37,"u":0.3319},{"a":1,"b":3,"p":2,"rev":false,"dt":6.033e-7,"t":9.53097e-7,"n":33,"u":0.789},{"a":3,"b":5,"p":5,"rev":false,"dt":0.00001657,"t":0.0000175272,"n":34,"u":0.6482},{"a":5,"b":6,"p":6,"rev":false,"dt":0.000002282,"t":0.000019809,"n":34,"u":0.0719},{"a":6,"b":5,"p":6,"rev":true,"dt":21.49,"t":21.4864,"n":38,"u":0.2411},{"a":5,"b":6,"p":6,"rev":false,"dt":1.446e-7,"t":21.4864,"n":34,"u":0.6065},{"a":6,"b":4,"p":7,"rev":false,"dt":18.11,"t":39.6001,"n":38,"u":0.9843},{"a":4,"b":6,"p":7,"rev":true,"dt":3.154e-9,"t":39.6001,"n":42,"u":0.71},{"a":6,"b":4,"p":7,"rev":false,"dt":10.85,"t":50.4497,"n":38,"u":0.6993},{"a":4,"b":6,"p":7,"rev":true,"dt":2.495e-9,"t":50.4497,"n":42,"u":0.6437},{"a":6,"b":4,"p":7,"rev":false,"dt":45.45,"t":95.9036,"n":38,"u":0.9123},{"a":4,"b":6,"p":7,"rev":true,"dt":5.259e-11,"t":95.9036,"n":42,"u":0.4152}]};
  // ---------------------------------------------------------------- the drawing: everything in the picture, as SVG, at time t
  function EON_BUILD(D, BG, LS) {
    LS = LS || 1;
    const Wp = 1440, MAP = {x: 40, y: 28, w: 1360, h: 754, r: 20}, Hp = MAP.y + MAP.h + 28;
    const COL = {ink: '#202020', blue: '#0072B2', orange: '#D55E00', teal: '#0B7A80', red: '#BE3E4A', band: '#6F7F84', muted: '#5B6B70', rule: '#C9D3D5', tint: '#E3F0EF'};
    const f = (v) => String(Math.round(v * 10) / 10);
    const f2 = (v) => String(Math.round(v * 100) / 100);
    const clamp = (u) => Math.min(1, Math.max(0, u));
    const ease = (u) => { const c = clamp(u); return c * c * (3 - 2 * c); };
    const lerp = (a, b, u) => a + (b - a) * u;
    const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const mix = (a, b, t) => '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');
    const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

    // ---------------------------------------------------------------- the model landscape of the run
    // Gaussian wells on a shallow bowl with a wall around it: the expression of landscape_energy() in ReactionFlow's
    // docs/figures/make_data.py, in eV and angstrom.
    const L = D.landscape;
    const U = (x, y) => {
      let e = 0;
      for (const w of L.wells) e -= w[2] * Math.exp(-((x - w[0]) ** 2 + (y - w[1]) ** 2) / (2 * w[3] * w[3]));
      const r = Math.hypot(x - L.center[0], y - L.center[1]), o = Math.max(0, r - L.wall_radius_A);
      return e + 0.5 * L.bowl * r * r + 0.5 * L.wall * o * o;
    };
    const G = (x, y) => {
      let gx = 0, gy = 0;
      for (const w of L.wells) { const d = w[2] * Math.exp(-((x - w[0]) ** 2 + (y - w[1]) ** 2) / (2 * w[3] * w[3])) / (w[3] * w[3]); gx += d * (x - w[0]); gy += d * (y - w[1]); }
      const cx = x - L.center[0], cy = y - L.center[1], r = Math.hypot(cx, cy), o = Math.max(0, r - L.wall_radius_A), k = L.bowl + (o ? L.wall * o / r : 0);
      return [gx + k * cx, gy + k * cy];
    };
    // the direction of lowest curvature at p, which is what a converged dimer points along
    const lowMode = (p, like) => {
      const e = 1e-4, a = G(p[0] + e, p[1]), b = G(p[0] - e, p[1]), c = G(p[0], p[1] + e), d = G(p[0], p[1] - e);
      const xx = (a[0] - b[0]) / (2 * e), yy = (c[1] - d[1]) / (2 * e), xy = ((a[1] - b[1]) + (c[0] - d[0])) / (4 * e);
      const l1 = (xx + yy) / 2 - Math.sqrt(Math.max(0, (xx - yy) * (xx - yy) / 4 + xy * xy));
      let v = Math.abs(xy) > 1e-12 ? [l1 - yy, xy] : (xx < yy ? [1, 0] : [0, 1]);
      const n = Math.hypot(v[0], v[1]); v = [v[0] / n, v[1] / n];
      return like && v[0] * like[0] + v[1] * like[1] < 0 ? [-v[0], -v[1]] : v;
    };
    // steepest descent from p to the minimum below it
    const descend = (p) => {
      const path = [p.slice()]; let q = p.slice();
      for (let i = 0; i < 6000; i++) {
        const g = G(q[0], q[1]), gn = Math.hypot(g[0], g[1]);
        if (gn < 2e-4) break;
        const s = Math.min(0.012, gn * 0.05);
        q = [q[0] - s * g[0] / gn, q[1] - s * g[1] / gn];
        path.push(q);
      }
      return path;
    };

    // ---------------------------------------------------------------- the two views, and the map in pixels
    // Everything on the map is drawn in the pixels of the wide view. The close view is the same drawing under a transform,
    // so sizes that should stay the same on screen are divided by the zoom z.
    const WIDE = {x0: -3.72, y1: 2.36, span: 7.02}, CLOSE = {x0: -3.66, y1: 1.2, span: MAP.w * 2.34 / MAP.h};
    const KW = MAP.w / WIDE.span;
    const toPx = (p) => [MAP.x + (p[0] - WIDE.x0) * KW, MAP.y + (WIDE.y1 - p[1]) * KW];
    const view = (u) => {                                              // u = 0 the wide view, 1 the close one
      const x0 = lerp(WIDE.x0, CLOSE.x0, u), y1 = lerp(WIDE.y1, CLOSE.y1, u), span = lerp(WIDE.span, CLOSE.span, u);
      const z = WIDE.span / span, p0 = toPx([x0, y1]);
      return {z: z, tx: MAP.x - z * p0[0], ty: MAP.y - z * p0[1]};
    };
    const dOf = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + f(p[0]) + ' ' + f(p[1])).join('');
    // a path with its running length, to draw part of it or to find a point along it
    const track = (model) => { const pts = model.map(toPx), s = [0]; for (let i = 1; i < pts.length; i++) s.push(s[i - 1] + dist(pts[i], pts[i - 1])); return {pts: pts, s: s, len: s[s.length - 1]}; };
    const upTo = (tr, u) => {
      const target = tr.len * clamp(u), out = [tr.pts[0]];
      for (let i = 1; i < tr.pts.length; i++) {
        if (tr.s[i] <= target) { out.push(tr.pts[i]); continue; }
        const w = (target - tr.s[i - 1]) / ((tr.s[i] - tr.s[i - 1]) || 1);
        out.push([lerp(tr.pts[i - 1][0], tr.pts[i][0], w), lerp(tr.pts[i - 1][1], tr.pts[i][1], w)]);
        break;
      }
      return out;
    };
    const along = (tr, u) => { const q = upTo(tr, u); return q[q.length - 1]; };
    // a smooth curve through recorded points (cubic Hermite, tangents from the chords), in angstrom; steps under 0.03 stay straight
    const smooth = (all) => {
      const end = all[all.length - 1], cut = all.findIndex((p) => dist(p, end) < 0.06), pts = all.slice(0, cut).concat([end]), out = [pts[0]];
      for (let i = 0; i < pts.length - 1; i++) {
        const p1 = pts[i], p2 = pts[i + 1], d = dist(p1, p2), p0 = pts[i - 1] || p1, p3 = pts[i + 2] || p2;
        if (d < 0.03) { out.push(p2); continue; }
        const a = d / ((dist(p0, p1) + d) || 1), b = d / ((d + dist(p2, p3)) || 1), n = Math.max(2, Math.ceil(d / 0.02));
        const m1 = [(p2[0] - p0[0]) * a, (p2[1] - p0[1]) * a], m2 = [(p3[0] - p1[0]) * b, (p3[1] - p1[1]) * b];
        for (let k = 1; k <= n; k++) {
          const u = k / n, u2 = u * u, u3 = u2 * u, h1 = 2 * u3 - 3 * u2 + 1, h2 = u3 - 2 * u2 + u, h3 = -2 * u3 + 3 * u2, h4 = u3 - u2;
          out.push([h1 * p1[0] + h2 * m1[0] + h3 * p2[0] + h4 * m2[0], h1 * p1[1] + h2 * m1[1] + h3 * p2[1] + h4 * m2[1]]);
        }
      }
      return out;
    };

    // ---------------------------------------------------------------- the run: states, processes, searches, steps
    const S = D.states.map((s) => ({m: s.slice(0, 2), p: toPx(s), e: s[2]}));
    // each process as a path from its first state over the saddle to its second
    const P = D.processes.map((p, j) => {
      let legs = p.legs;
      if (!legs) {
        const v = lowMode(p.saddle), a = descend([p.saddle[0] + 0.03 * v[0], p.saddle[1] + 0.03 * v[1]]), b = descend([p.saddle[0] - 0.03 * v[0], p.saddle[1] - 0.03 * v[1]]);
        legs = dist(a[a.length - 1], S[p.a].m) < dist(b[b.length - 1], S[p.a].m) ? [a, b] : [b, a];
        legs = legs.map((leg) => [p.saddle].concat(leg.filter((_, i) => i % 4 === 0 || i === leg.length - 1)));
      }
      if (dist(legs[0][legs[0].length - 1], S[p.a].m) > 0.06 || dist(legs[1][legs[1].length - 1], S[p.b].m) > 0.06) throw new Error('process ' + j + ' does not join its two states');
      const fine = legs.map(smooth), down = fine.map(track);
      return {a: p.a, b: p.b, saddle: toPx(p.saddle), sm: p.saddle, eb: p.eb, er: p.er, nu: p.nu, nur: p.nur, found: p.found, down: down,
        path: track(fine[0].slice().reverse().concat(fine[1].slice(1))), legs: legs};
    });
    const A = D.attempts.map((a) => ({s: a.s, p: a.p, climb: track(a.c), cm: a.c, relax: a.r ? a.r.map((r) => track(smooth(r))) : null}));
    const rate = (nu, e) => nu * Math.exp(-e / D.kT);
    const duration = (sec) => {                                        // two figures and a unit, as ReactionFlow's figures write it
      const units = [[3600, 'h'], [60, 'min'], [1, 's'], [1e-3, 'ms'], [1e-6, 'µs'], [1e-9, 'ns'], [1e-12, 'ps']];
      const u = units.find((x) => sec >= x[0] && (x[0] !== 60 || sec >= 600)) || units[units.length - 1], v = sec / u[0];
      return (v >= 10 ? v.toFixed(0) : v.toPrecision(2)) + ' ' + u[1];
    };

    // ---------------------------------------------------------------- timeline (seconds)
    // the searches from the starting state after the first one, in the order the run made them
    const FIRST = D.first, order = A.map((_, i) => i).filter((i) => i !== FIRST);
    const durOf = (a, n) => (a.s === 'new' ? 2.0 : a.s === 'open' ? 1.9 : n < 3 ? 0.85 : n < 5 ? 0.55 : n < 10 ? 0.38 : n < 20 ? 0.23 : 0.15);
    const MONT = []; let acc = 0;
    order.forEach((i, n) => { const d = durOf(A[i], n); MONT.push({i: i, a: acc, b: acc + d, hit: acc + d * (A[i].s === 'new' ? 0.42 : A[i].s === 'open' ? 0.5 : 0.8)}); acc += d; });
    const REPEAT = acc + 0.8;                                          // the last search, then a moment on the full confidence
    // the kinetic Monte Carlo steps after the first: a state seen for the first time is searched, the clock runs, the system moves
    const RUN = []; acc = 0;
    { const searched = new Set([D.steps[0].a]);
      D.steps.slice(1).forEach((st, k) => {
        const fresh = !searched.has(st.a); searched.add(st.a);
        const search = fresh ? (k < 4 ? 1.0 : 0.8) : 0, wait = st.dt > 1 ? (k < 6 ? 0.9 : 0.7) : fresh ? 0.3 : 0.15, hop = k < 4 ? 0.6 : k < 7 ? 0.45 : 0.36;
        RUN.push({st: st, k: k + 1, fresh: fresh, t0: acc, t1: acc + search, t2: acc + search + wait, t3: acc + search + wait + hop,
          news: P.map((p, j) => j).filter((j) => fresh && P[j].found === st.a)});
        acc += search + wait + hop;
      }); }
    const PHASES = [['hold0', 0.9], ['zin', 1.3], ['push', 1.3], ['guide', 4.8], ['climb', 2.6], ['relax', 2.3], ['record', 1.9], ['repeat', REPEAT], ['step', 4.6], ['zout', 1.3], ['run', acc], ['hold1', 0.6]];
    const T0 = {}, DUR = {}; let TOTAL = 0;
    for (const [k, d] of PHASES) { T0[k] = TOTAL; DUR[k] = d; TOTAL += d; }
    const prog = (t, k) => clamp((t - T0[k]) / DUR[k]);
    // the parts of the animation, one for each step of the figure: its name, and the phases it runs from and to
    const PARTS = [['Push', 'hold0', 'guide'], ['Guide', 'guide', 'climb'], ['Climb', 'climb', 'relax'], ['Relax', 'relax', 'record'], ['Record', 'record', 'repeat'], ['Repeat', 'repeat', 'step'], ['Step', 'step', 'zout'], ['Loop', 'zout', null]]
      .map(([name, a, b]) => ({name: name, from: T0[a], to: b ? T0[b] : TOTAL}));

    // when each state and each process becomes known, in seconds
    const tS = S.map(() => Infinity), tP = P.map(() => Infinity);
    tS[D.steps[0].a] = -1;
    const PA = A[FIRST].p;                                             // the process of the first search
    tP[PA] = T0.climb + 0.86 * DUR.climb; tS[P[PA].b] = T0.relax + 0.62 * DUR.relax;
    for (const m of MONT) if (A[m.i].s === 'new') { const j = A[m.i].p; tP[j] = T0.repeat + m.hit; tS[P[j].b] = T0.repeat + lerp(m.hit, m.b, 0.72); }
    for (const r of RUN) r.news.forEach((j, n) => {
      const t = T0.run + lerp(r.t0, r.t1, (n + 0.6) / (r.news.length + 0.6));
      tP[j] = t; const other = P[j].a === r.st.a ? P[j].b : P[j].a; tS[other] = Math.min(tS[other], t + 0.32);
    });
    if (tS.some((t) => t === Infinity) || tP.some((t) => t === Infinity)) throw new Error('a state or a process is never found');
    const pop = (t, at, d) => ease((t - at) / (d || 0.3));

    // ---------------------------------------------------------------- marks
    const labelSide = S.map((s, i) => { const x = s.m[0], y = s.m[1]; return i === D.steps[0].a ? 'l' : x > 2 ? 'r' : y > 0.4 ? 't' : y < -0.4 ? 'b' : 't'; });
    function draw(t) {
      const phase0 = (PHASES.find(([k]) => t < T0[k] + DUR[k]) || PHASES[PHASES.length - 1])[0];
      const zu = t < T0.zin ? 0 : t < T0.push ? ease(prog(t, 'zin')) : t < T0.zout ? 1 : 1 - ease(prog(t, 'zout'));
      const V = view(zu), z = V.z, m = [], hud = [];
      let phase = phase0, note = '';
      const circle = (p, r, fill, stroke, sw, o) => '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f2(r / z) + '" fill="' + fill + '" stroke="' + (stroke || '#FFFFFF') + '" stroke-width="' + f2((sw === undefined ? 3 : sw) / z) + '"' + (o !== undefined && o < 1 ? ' opacity="' + f2(o) + '"' : '') + '/>';
      const triangle = (p, s, fill, o) => { const q = s / z; return '<path d="M' + f(p[0]) + ' ' + f(p[1] - 1.5 * q) + 'L' + f(p[0] + 1.35 * q) + ' ' + f(p[1] + 0.9 * q) + 'L' + f(p[0] - 1.35 * q) + ' ' + f(p[1] + 0.9 * q) + 'Z" fill="' + (fill || COL.red) + '" stroke="#FFFFFF" stroke-width="' + f2(3 / z) + '" stroke-linejoin="round"' + (o !== undefined && o < 1 ? ' opacity="' + f2(o) + '"' : '') + '/>'; };
      const line = (pts, color, sw, o, extra) => '<path d="' + dOf(pts) + '" fill="none" stroke="' + color + '" stroke-width="' + f2(sw / z) + '" stroke-linecap="round" stroke-linejoin="round"' + (o !== undefined && o < 1 ? ' stroke-opacity="' + f2(o) + '"' : '') + (extra || '') + '/>';
      const text = (p, dx, dy, s, size, o) => '<text x="' + f(p[0] + dx / z) + '" y="' + f(p[1] + dy / z) + '" font-family="Arial" font-size="' + f2(size / z) + '" ' + (o || '') + ' stroke="#FFFFFF" stroke-width="' + f2(size * 0.17 / z) + '" paint-order="stroke" stroke-linejoin="round">' + s + '</text>';
      const tickAt = (p, dx, dy, s, o) => { const x = p[0] + dx / z, y = p[1] + dy / z, q = s / z, d = 'M' + f(x) + ' ' + f(y) + 'L' + f(x + 0.36 * q) + ' ' + f(y + 0.38 * q) + 'L' + f(x + q) + ' ' + f(y - 0.52 * q);
        return '<g opacity="' + f2(o) + '"><path d="' + d + '" fill="none" stroke="#FFFFFF" stroke-width="' + f2(12 / z) + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + COL.teal + '" stroke-width="' + f2(7 / z) + '" stroke-linecap="round" stroke-linejoin="round"/></g>'; };
      const cross = (p, s, o) => { const q = s / z, d = 'M' + f(p[0] - q) + ' ' + f(p[1] - q) + 'L' + f(p[0] + q) + ' ' + f(p[1] + q) + 'M' + f(p[0] + q) + ' ' + f(p[1] - q) + 'L' + f(p[0] - q) + ' ' + f(p[1] + q);
        return '<g opacity="' + f2(o) + '"><path d="' + d + '" stroke="#FFFFFF" stroke-width="' + f2(12 / z) + '" stroke-linecap="round"/><path d="' + d + '" stroke="' + COL.red + '" stroke-width="' + f2(6.5 / z) + '" stroke-linecap="round"/></g>'; };
      const arrow = (a, b, u, o) => {                                  // the push: from a toward b, grown to the fraction u
        const n = dist(a, b) || 1, ux = (b[0] - a[0]) / n, uy = (b[1] - a[1]) / n, g0 = 20 / z, len = Math.max(0, (n - g0 - 13 / z) * u), h = 15 / z;
        const s0 = [a[0] + ux * g0, a[1] + uy * g0], e = [s0[0] + ux * len, s0[1] + uy * len];
        if (len < h * 0.6) return '';
        return '<g opacity="' + f2(o) + '"><path d="M' + f(s0[0]) + ' ' + f(s0[1]) + 'L' + f(e[0] - ux * h * 0.7) + ' ' + f(e[1] - uy * h * 0.7) + '" stroke="' + COL.orange + '" stroke-width="' + f2(5.5 / z) + '" stroke-linecap="round"/>'
          + '<path d="M' + f(e[0]) + ' ' + f(e[1]) + 'L' + f(e[0] - ux * h - uy * h * 0.62) + ' ' + f(e[1] - uy * h + ux * h * 0.62) + 'L' + f(e[0] - ux * h + uy * h * 0.62) + ' ' + f(e[1] - uy * h - ux * h * 0.62) + 'Z" fill="' + COL.orange + '"/></g>';
      };
      const dimer = (p, v, o) => {                                     // two points a small distance apart, along v
        const h = 27 / z, a = [p[0] - v[0] * h, p[1] + v[1] * h], b = [p[0] + v[0] * h, p[1] - v[1] * h];
        return '<g opacity="' + f2(o) + '">' + line([a, b], '#FFFFFF', 11) + line([a, b], COL.blue, 5) + circle(a, 8, '#FFFFFF', COL.blue, 4) + circle(b, 8, '#FFFFFF', COL.blue, 4) + '</g>';
      };
      const pulse = (p, u, color) => (u > 0 && u < 1 ? '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f2((16 + 58 * u) / z) + '" fill="none" stroke="' + color + '" stroke-width="' + f2((7 - 4 * u) / z) + '" opacity="' + f2(1 - u) + '"/>' : '');

      // ---- the searches from the starting state
      const s0 = S[D.steps[0].a], first = A[FIRST], tRep = t - T0.repeat;
      const fadeAll = t < T0.step ? 1 : 1 - ease((t - T0.step) / 0.45);  // the traces of the searches go when the step begins
      let N = 0, active = null;
      const count = P.map(() => 0);
      if (t >= T0.relax) count[PA] = 1;
      // faint traces of the searches that are over
      if (t >= T0.repeat && fadeAll > 0) for (const mt of MONT) {
        const a = A[mt.i];
        if (tRep >= mt.b) m.push(line(a.climb.pts, a.s === 'failed' || a.s === 'open' ? COL.red : COL.blue, 2.6, (a.s === 'failed' || a.s === 'open' ? 0.34 : 0.3) * fadeAll));
      }
      for (const mt of MONT) {
        const a = A[mt.i];
        if (tRep >= mt.hit) { if (a.s === 'new') { N = 0; count[a.p] = 1; } else if (a.s === 'repeat') { N += 1; count[a.p] += 1; } }
        if (tRep >= mt.a && tRep < mt.b) active = mt;
      }
      // ---- known processes, as lines between their states
      const exits = P.map((p, j) => j).filter((j) => P[j].a === D.steps[0].a);
      P.forEach((p, j) => {
        if (t < (j === PA ? T0.relax : tP[j])) return;
        const grown = j === PA ? ease((t - T0.relax) / (0.62 * DUR.relax)) : pop(t, tP[j], A.some((a) => a.s === 'new' && a.p === j) ? 0.36 * 1.5 : 0.34);
        for (const leg of p.down) m.push(line(upTo(leg, grown), COL.teal, 6.5, 0.9));
        if (grown < 1) for (const leg of p.down) m.push(circle(along(leg, grown), 9, COL.teal));
      });

      // ---- the first search, drawn in full
      if (t >= T0.push && t < T0.repeat + 0.5) {
        const o = t < T0.record ? 1 : 1 - ease((t - T0.record - 0.9) / 0.8), pushed = first.climb.pts[0];
        if (o > 0) {
          const uPush = ease(prog(t, 'push') / 0.8);
          m.push(arrow(s0.p, pushed, uPush, o));
          if (t >= T0.climb) {
            const u = ease(prog(t, 'climb') / 0.86), head = along(first.climb, u);
            m.push(line(upTo(first.climb, u), '#FFFFFF', 9, o * 0.85) + line(upTo(first.climb, u), COL.blue, 4.5, o));
            // the dimer starts along the push and turns to the direction of lowest curvature as it climbs
            const n = dist(s0.p, pushed), pv = [(pushed[0] - s0.p[0]) / n, -(pushed[1] - s0.p[1]) / n];
            const hm = [WIDE.x0 + (head[0] - MAP.x) / KW, WIDE.y1 - (head[1] - MAP.y) / KW], lm = lowMode(hm, pv), w = ease(prog(t, 'climb') / 0.3);
            let v = [lerp(pv[0], lm[0], w), lerp(pv[1], lm[1], w)]; const vn = Math.hypot(v[0], v[1]) || 1; v = [v[0] / vn, v[1] / vn];
            const od = t < T0.relax ? 1 : 1 - ease(prog(t, 'relax') / 0.2);
            if (od > 0) m.push(dimer(head, v, od * o));
          }
          if (t < T0.climb + 0.15) m.push(circle(pushed, 10 * ease(prog(t, 'push') / 0.8 - 0.6), '#FFFFFF', COL.orange, 5, o));
        }
      }
      // ---- the search that is running now
      if (active && t < T0.step) {
        const a = A[active.i], u = (tRep - active.a) / (active.b - active.a), special = a.s === 'new' || a.s === 'open';
        const uA = special ? 0.12 : 0.22, uB = special ? (a.s === 'new' ? 0.42 : 0.5) : 0.8;      // the push ends, the climb ends
        const pushed = a.climb.pts[0], g = clamp((u - uA) / (uB - uA)), bad = a.s === 'failed' || a.s === 'open';
        m.push(arrow(s0.p, pushed, clamp(u / uA), 1));
        if (u > uA) {
          const col = (a.s === 'failed' && u > uB) || (a.s === 'open' && u > uB + 0.3) ? COL.red : COL.blue;
          m.push(line(upTo(a.climb, g), '#FFFFFF', 8, 0.8) + line(upTo(a.climb, g), col, 4.2, 1));
          if (g < 1) m.push(circle(along(a.climb, g), 7.5, '#FFFFFF', COL.blue, 4));
        }
        if (a.s === 'open' && u > uB) {                                // a saddle whose two sides are other minima
          const w = clamp((u - uB) / 0.3), end = a.climb.pts[a.climb.pts.length - 1];
          for (const leg of a.relax) { m.push(line(upTo(leg, ease(w)), COL.band, 5.5, 0.95)); if (w < 1) m.push(circle(along(leg, ease(w)), 8, COL.band)); else m.push(circle(along(leg, 1), 9, '#FFFFFF', COL.band, 4.5)); }
          m.push(triangle(end, 13, COL.band));
          if (u > uB + 0.3) m.push(cross([end[0], end[1] - 46 / z], 13, ease((u - uB - 0.3) / 0.08)));
        }
        note = a.s === 'new' ? (u < uB ? 'Another search' : 'A second saddle, to a new state') : a.s === 'open' ? (u < uB + 0.3 ? 'This saddle joins two other minima' : 'Neither side is the starting state, so it is rejected')
          : a.s === 'repeat' ? (active.a < 2 ? 'The same saddle again' : 'Searching until only known saddles return') : (active.a < 2 ? 'This search finds no saddle' : 'Searching until only known saddles return');
      }

      // ---- saddles, with how many searches have reached each
      P.forEach((p, j) => {
        if (t < tP[j]) return;
        const g = pop(t, tP[j], 0.25), hitNow = active && A[active.i].p === j && tRep >= active.hit && tRep < active.hit + 0.16;
        m.push(triangle(p.saddle, 14 * g * (hitNow ? 1.3 : 1)));
        if (count[j] > 1 && fadeAll > 0) m.push(text(p.saddle, p.sm[1] > 0 ? 24 : 24, p.sm[1] > 0 ? -16 : 40, '×' + count[j], 34 * LS, 'font-weight="bold" fill="' + COL.ink + '" opacity="' + f2(fadeAll) + '"'));
      });
      if (t >= tP[PA] && t < T0.repeat) { const o = Math.min(pop(t, tP[PA], 0.3), 1 - ease((t - T0.record - 0.9) / 0.6)); if (o > 0) m.push(text(P[PA].saddle, 0, -22 - 12 * LS, 'TS', 40 * LS, 'font-weight="bold" text-anchor="middle" fill="' + COL.red + '" opacity="' + f2(o) + '"')); }

      // ---- states
      S.forEach((s, i) => {
        if (t < tS[i]) return;
        const g = pop(t, tS[i], 0.3), side = labelSide[i], q = 40 * LS;
        m.push(circle(s.p, 13 * g, COL.teal));
        const dx = side === 'l' ? -30 - 0.3 * q : side === 'r' ? 30 + 0.3 * q : 0, dy = side === 't' ? -26 : side === 'b' ? 24 + 0.74 * q : 0.36 * q;
        m.push(text(s.p, dx, dy, String(i), q, 'font-weight="bold" text-anchor="middle" fill="' + COL.ink + '" opacity="' + f2(g) + '"'));
      });
      if (t >= T0.relax && t < T0.repeat + 0.4) { const o = Math.min(ease((prog(t, 'relax') - 0.62) / 0.12), 1 - ease((t - T0.repeat) / 0.4)); if (o > 0) m.push(tickAt(s0.p, -17, -46, 34, o)); }

      // ---- the kinetic Monte Carlo steps: where the system is, and the clock
      let at = s0.p, clock = -1, ring = 1;
      const st0 = D.steps[0], p0 = P[st0.p];
      if (t >= T0.step) {
        const u = prog(t, 'step'), hopU = ease((u - 0.52) / 0.22);
        at = along(p0.path, hopU); ring = hopU > 0 && hopU < 1 ? 0 : 1;
        if (u > 0.82) clock = st0.t;
        // the exits and their shares of the summed rate
        const rates = exits.map((j) => rate(P[j].nu, P[j].eb)), sum = rates.reduce((a, b) => a + b, 0), o = Math.min(ease((u - 0.13) / 0.1), 1 - ease((u - 0.72) / 0.08));
        if (o > 0) exits.forEach((j, n) => {
          const chosen = j === st0.p, lit = u > 0.44 && chosen;
          m.push(text(P[j].saddle, 30, P[j].sm[1] > 0 ? -18 : 46, Math.round(100 * rates[n] / sum) + '%', 38 * LS, 'font-weight="bold" fill="' + (lit ? COL.teal : COL.ink) + '" opacity="' + f2(o * (u > 0.44 && !chosen ? 0.45 : 1)) + '"'));
        });
        note = u < 0.08 ? '' : u < 0.5 ? 'A random number picks an exit in proportion to its rate' : u < 0.8 ? 'The system moves to state ' + st0.b : 'The clock advances by ' + duration(st0.dt);
      }
      if (t >= T0.zout) { note = 'The search starts again from the new state'; at = S[st0.b].p; }
      if (t >= T0.run) {
        const tr = t - T0.run; let cur = RUN[RUN.length - 1], done = true;
        for (const r of RUN) if (tr < r.t3) { cur = r; done = false; break; }
        const st = cur.st, p = P[st.p], tPrev = cur.k ? D.steps[cur.k - 1].t : 0;
        if (done) { at = S[st.b].p; clock = st.t; }
        else {
          const hopU = ease((tr - cur.t2) / (cur.t3 - cur.t2)), path = along(p.path, st.rev ? 1 - hopU : hopU);
          at = tr < cur.t2 ? S[st.a].p : path; ring = tr >= cur.t2 && hopU < 1 ? 0 : 1;
          const w = clamp((tr - cur.t1) / (cur.t2 - cur.t1));
          clock = tr < cur.t1 ? tPrev : tr >= cur.t2 ? st.t : Math.exp(lerp(Math.log(tPrev), Math.log(st.t), ease(w)));
          if (tr < cur.t1) {
            phase = 'rsearch'; note = st.n + ' searches from state ' + st.a;
            const us = (tr - cur.t0) / (cur.t1 - cur.t0);
            for (const lag of [0, 0.3, 0.6]) m.push(pulse(S[st.a].p, (us - lag) / 0.4, COL.orange));
          } else {
            phase = 'rstep';
            note = st.dt > 1 ? 'The system waits ' + duration(st.dt) + ' in the deepest well' : 'A step to state ' + st.b + ' after ' + duration(st.dt);
          }
        }
      }
      if (t >= T0.hold1) note = D.steps.length + ' steps cover ' + duration(D.steps[D.steps.length - 1].t) + ' of simulated time';
      // the system: a ring on its state, a dot while it moves
      if (ring) m.push('<circle cx="' + f(at[0]) + '" cy="' + f(at[1]) + '" r="' + f2(20.5 / z) + '" fill="none" stroke="#FFFFFF" stroke-width="' + f2(10 / z) + '"/><circle cx="' + f(at[0]) + '" cy="' + f(at[1]) + '" r="' + f2(21 / z) + '" fill="none" stroke="' + COL.blue + '" stroke-width="' + f2(5 / z) + '"/>');
      else m.push(circle(at, 12, COL.blue));

      // ---- the card in the corner: what the stage has to show in numbers
      const CARD = {x: MAP.x + MAP.w - 392, y: MAP.y + 22, w: 370};
      const box = (h, o, inner) => '<g opacity="' + f2(o) + '"><rect x="' + CARD.x + '" y="' + CARD.y + '" width="' + CARD.w + '" height="' + h + '" rx="16" fill="#FFFFFF" fill-opacity="0.96" stroke="' + COL.rule + '" stroke-width="2"/>' + inner + '</g>';
      const head = (s, ok) => (ok ? '<path d="M' + (CARD.x + 26) + ' ' + (CARD.y + 40) + 'l9.4 9.9l16.6 -23.4" fill="none" stroke="' + COL.teal + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' : '')
        + '<text x="' + (CARD.x + (ok ? 64 : 26)) + '" y="' + (CARD.y + 50) + '" font-family="Arial" font-size="33" font-weight="bold" fill="' + COL.ink + '">' + s + '</text>';
      if (t >= T0.record && t < T0.repeat + 0.35) {                     // the stored process: energy along it, and its barrier
        const o = Math.min(ease(prog(t, 'record') / 0.3), 1 - ease((t - T0.repeat) / 0.35));
        hud.push(box(226, o, head('Process stored', true) + cardArt));
        if (t < T0.repeat) note = 'The process is stored with its barrier of ' + P[PA].eb.toFixed(2) + ' eV';
      }
      if (t >= T0.repeat + 0.35 && t < T0.step + 0.4) {                 // confidence that no exit is missing: 1 - 1/N
        const o = Math.min(ease((t - T0.repeat - 0.35) / 0.4), 1 - ease((t - T0.step) / 0.4)), c = N < 1 ? 0 : 1 - 1 / N, full = c >= D.confidence - 1e-9;
        const x0 = CARD.x + 26, w = CARD.w - 52, y = CARD.y + 78, xt = x0 + w * D.confidence;
        hud.push(box(150, o, head('Confidence', full)
          + '<rect x="' + x0 + '" y="' + y + '" width="' + w + '" height="22" rx="11" fill="' + COL.tint + '"/>'
          + (c > 0 ? '<rect x="' + x0 + '" y="' + y + '" width="' + f(w * c) + '" height="22" rx="11" fill="' + COL.teal + '"/>' : '')
          + '<path d="M' + f(xt) + ' ' + (y - 9) + 'L' + f(xt) + ' ' + (y + 31) + '" stroke="' + COL.ink + '" stroke-width="3"/>'
          + '<text x="' + f(xt) + '" y="' + (y + 60) + '" font-family="Arial" font-size="30" text-anchor="end" fill="' + COL.muted + '">' + D.confidence + '</text>'));
        if (tRep >= MONT[MONT.length - 1].b) note = 'After ' + N + ' known saddles in a row the confidence reaches ' + D.confidence;
      }
      if (t >= T0.step + 0.45 && t < T0.step + 0.74 * DUR.step + 0.35) { // the pick: each exit as wide as its rate, and a random number
        const u = prog(t, 'step'), o = Math.min(ease((t - T0.step - 0.45) / 0.4), 1 - ease((t - T0.step - 0.74 * DUR.step) / 0.35));
        const rates = exits.map((j) => rate(P[j].nu, P[j].eb)), sum = rates.reduce((a, b) => a + b, 0), x0 = CARD.x + 26, w = CARD.w - 52, y = CARD.y + 96;
        let xa = x0, inner = head('Next state', false);
        exits.forEach((j, n) => {
          const ww = w * rates[n] / sum, chosen = j === st0.p, lit = u > 0.44 && chosen;
          inner += '<rect x="' + f(xa + (n ? 2 : 0)) + '" y="' + y + '" width="' + f(ww - (n ? 2 : 0)) + '" height="50" rx="8" fill="' + (lit ? COL.teal : u > 0.44 ? COL.tint : '#CFE3E4') + '"/>'
            + '<text x="' + f(xa + ww / 2) + '" y="' + (y + 36) + '" font-family="Arial" font-size="31" font-weight="bold" text-anchor="middle" fill="' + (lit ? '#FFFFFF' : COL.ink) + '"' + (u > 0.44 && !chosen ? ' opacity="0.5"' : '') + '>→ ' + P[j].b + '</text>';
          xa += ww;
        });
        const land = x0 + w * st0.u, xp = lerp(x0 + w * 0.98, land, ease((u - 0.24) / 0.18));
        inner += '<path d="M' + f(xp) + ' ' + (y - 5) + 'l-11 -19h22Z" fill="' + COL.ink + '"/>';
        hud.push(box(170, o, inner));
      }
      if (clock >= 0) {                                                // the clock
        const o = ease((t - T0.step - 0.84 * DUR.step) / 0.4);
        const w = 268, x = CARD.x + CARD.w - w;
        hud.push('<g opacity="' + f2(o) + '"><rect x="' + x + '" y="' + CARD.y + '" width="' + w + '" height="132" rx="16" fill="#FFFFFF" fill-opacity="0.96" stroke="' + COL.rule + '" stroke-width="2"/>'
          + '<text x="' + (x + 26) + '" y="' + (CARD.y + 46) + '" font-family="Arial" font-size="29" fill="' + COL.muted + '">Simulated time</text>'
          + '<text x="' + (x + 26) + '" y="' + (CARD.y + 104) + '" font-family="Arial" font-size="50" font-weight="bold" fill="' + COL.ink + '">' + duration(clock) + '</text></g>');
      }
      if (t >= T0.guide && t < T0.climb + 0.4) {                        // step 2's drawing: a pair of atoms moved together
        const u = prog(t, 'guide'), o = Math.min(ease((t - T0.guide) / 0.5), 1 - ease((t - T0.climb) / 0.4));
        hud.push(guideArt(o, ease((u - 0.2) / 0.1), ease((u - 0.32) / 0.14), ease((u - 0.52) / 0.3)));
      }
      if (!note) note = phase0 === 'hold0' || phase0 === 'zin' ? 'The system starts in a minimum' : phase0 === 'push' ? 'A random push away from the minimum' : phase0 === 'guide' ? 'A guided push moves a chosen pair of atoms together'
        : phase0 === 'climb' ? 'The dimer method climbs to a saddle' : phase0 === 'relax' ? (prog(t, 'relax') < 0.62 ? 'Both sides relax to a minimum' : 'One side is the starting state') : '';
      return {tr: 'translate(' + f2(V.tx) + ' ' + f2(V.ty) + ') scale(' + (Math.round(z * 1e4) / 1e4) + ')', live: m.join(''), hud: hud.join(''), phase: phase, note: note};
    }
    // the drawing of step 2, schematic: two acetonitrile molecules, and the two carbon atoms that a C-C guide moves together.
    // Coordinates in angstrom, y down. Each methyl group is turned so that one hydrogen lies in the plane and two cover each other.
    const MOL = (() => {
      const at = (p, v, s, w, r) => [p[0] + s * v[0] + (r || 0) * w[0], p[1] + s * v[1] + (r || 0) * w[1]];
      const a = [0.981, 0.192], n = [-0.192, 0.981], b = [0.25, -0.968], q = [-0.968, -0.25], bb = [-b[0], -b[1]];
      const N1 = [0, 0.3], C1 = at(N1, a, 1.16, n), M1 = at(C1, a, 1.46, n), C2 = [5.6, 1.6], N2 = at(C2, b, 1.16, q), M2 = at(C2, bb, 1.46, q);
      const h = (c, ax, pe, k) => at(c, ax, 1.09 * 0.342, pe, 1.09 * 0.94 * k);
      const atoms = [                                                  // [position, element, drawn in front or behind]
        [N1, 'N'], [C1, 'C'], [M1, 'C'], [h(M1, a, n, 1), 'H'], [at(h(M1, a, n, -0.5), a, -0.1, n, -0.04), 'H', -1], [at(h(M1, a, n, -0.5), a, 0.07, n, 0.03), 'H', 1],
        [C2, 'C'], [N2, 'N'], [M2, 'C'], [h(M2, bb, q, 1), 'H'], [at(h(M2, bb, q, -0.5), bb, -0.1, q, -0.04), 'H', -1], [at(h(M2, bb, q, -0.5), bb, 0.07, q, 0.03), 'H', 1]];
      return {atoms: atoms, bonds: [[0, 1], [1, 2], [2, 3], [2, 4], [2, 5], [6, 7], [6, 8], [8, 9], [8, 10], [8, 11]], pair: [2, 6]};
    })();
    const GRAD = '<radialGradient id="eon-gC" cx="0.36" cy="0.32" r="0.78"><stop offset="0" stop-color="#8A95A1"/><stop offset="0.5" stop-color="#434E5A"/><stop offset="1" stop-color="#262E36"/></radialGradient>'
      + '<radialGradient id="eon-gN" cx="0.36" cy="0.32" r="0.78"><stop offset="0" stop-color="#93AAF0"/><stop offset="0.5" stop-color="#3A60C4"/><stop offset="1" stop-color="#213E8C"/></radialGradient>'
      + '<radialGradient id="eon-gH" cx="0.36" cy="0.32" r="0.78"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.55" stop-color="#E3E8EE"/><stop offset="1" stop-color="#AAB4C0"/></radialGradient>';
    function guideArt(o, marks, arrows, moved) {
      const W = 446, Hc = 338, X0 = MAP.x + MAP.w - 22 - W, Y0 = MAP.y + 22, K = 57, ox = X0 + 42, oy = Y0 + 84;
      const e0 = MOL.atoms[MOL.pair[0]][0], e1 = MOL.atoms[MOL.pair[1]][0], dn = dist(e0, e1), e = [(e1[0] - e0[0]) / dn, (e1[1] - e0[1]) / dn];
      // the guide moves the pair half an angstrom closer, each atom by half of it
      const pos = MOL.atoms.map((x, i) => { const sh = i === MOL.pair[0] ? 0.25 * moved : i === MOL.pair[1] ? -0.25 * moved : 0; return [ox + K * (x[0][0] + sh * e[0]), oy + K * (x[0][1] + sh * e[1])]; });
      const rad = (el, z) => (el === 'H' ? 12 : 19) * (z === -1 ? 0.92 : 1);
      const ball = (i) => { const x = MOL.atoms[i]; return '<circle cx="' + f(pos[i][0]) + '" cy="' + f(pos[i][1]) + '" r="' + f(rad(x[1], x[2])) + '" fill="url(#eon-g' + x[1] + ')" stroke="' + (x[1] === 'H' ? '#8C97A3' : '#1D242B') + '" stroke-width="1.2"/>'; };
      const stick = (bd) => '<path d="M' + f(pos[bd[0]][0]) + ' ' + f(pos[bd[0]][1]) + 'L' + f(pos[bd[1]][0]) + ' ' + f(pos[bd[1]][1]) + '" stroke="#8E99A5" stroke-width="10" stroke-linecap="round"/>';
      const idx = MOL.atoms.map((_, i) => i), p0 = pos[MOL.pair[0]], p1 = pos[MOL.pair[1]];
      let s = '<rect x="' + X0 + '" y="' + Y0 + '" width="' + W + '" height="' + Hc + '" rx="16" fill="#FFFFFF" fill-opacity="0.97" stroke="' + COL.rule + '" stroke-width="2"/>'
        + '<text x="' + (X0 + 26) + '" y="' + (Y0 + 50) + '" font-family="Arial" font-size="33" font-weight="bold" fill="' + COL.ink + '">Guided push</text>';
      s += idx.filter((i) => MOL.atoms[i][2] === -1).map(ball).join('') + MOL.bonds.map(stick).join('') + idx.filter((i) => !MOL.atoms[i][2]).map(ball).join('') + idx.filter((i) => MOL.atoms[i][2] === 1).map(ball).join('');
      if (marks > 0) {                                                 // the pair: a ring on each atom and the bond the guide names, dashed
        const g = 27;
        s += '<g opacity="' + f2(marks) + '"><path d="M' + f(p0[0] + e[0] * g) + ' ' + f(p0[1] + e[1] * g) + 'L' + f(p1[0] - e[0] * g) + ' ' + f(p1[1] - e[1] * g) + '" stroke="' + COL.orange + '" stroke-width="3.5" stroke-dasharray="3 9" stroke-linecap="round" opacity="0.75"/>'
          + [p0, p1].map((p) => '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="24.5" fill="none" stroke="' + COL.orange + '" stroke-width="4.5"/>').join('') + '</g>';
      }
      if (arrows > 0) for (const [p, sg] of [[p0, 1], [p1, -1]]) {     // an arrow from each atom toward the other
        const a0 = 31, len = 42 * arrows, hx = p[0] + sg * e[0] * (a0 + len), hy = p[1] + sg * e[1] * (a0 + len), hd = 15;
        if (len > 12) s += '<path d="M' + f(p[0] + sg * e[0] * a0) + ' ' + f(p[1] + sg * e[1] * a0) + 'L' + f(hx - sg * e[0] * hd * 0.7) + ' ' + f(hy - sg * e[1] * hd * 0.7) + '" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/>'
          + '<path d="M' + f(p[0] + sg * e[0] * a0) + ' ' + f(p[1] + sg * e[1] * a0) + 'L' + f(hx - sg * e[0] * hd * 0.7) + ' ' + f(hy - sg * e[1] * hd * 0.7) + '" stroke="' + COL.orange + '" stroke-width="6" stroke-linecap="round"/>'
          + '<path d="M' + f(hx) + ' ' + f(hy) + 'L' + f(hx - sg * e[0] * hd - e[1] * hd * 0.62) + ' ' + f(hy - sg * e[1] * hd + e[0] * hd * 0.62) + 'L' + f(hx - sg * e[0] * hd + e[1] * hd * 0.62) + ' ' + f(hy - sg * e[1] * hd - e[0] * hd * 0.62) + 'Z" fill="' + COL.orange + '" stroke="#FFFFFF" stroke-width="1.5" stroke-linejoin="round"/>';
      }
      return '<g opacity="' + f2(o) + '">' + s + '</g>';
    }
    // the stored process on its card: energy along the path from the starting state over the saddle to the new state
    const cardArt = (() => {
      const CARD = {x: MAP.x + MAP.w - 392, y: MAP.y + 22, w: 370, h: 226}, p = P[PA], pts = p.legs[0].slice().reverse().concat(p.legs[1].slice(1));
      const s = [0]; for (let i = 1; i < pts.length; i++) s.push(s[i - 1] + dist(pts[i], pts[i - 1]));
      // the path between the recorded points, finely, so that the curve is smooth
      const fine = []; for (let i = 1; i < pts.length; i++) for (let k = 0; k < 8; k++) { const w = k / 8; fine.push([s[i - 1] + (s[i] - s[i - 1]) * w, U(lerp(pts[i - 1][0], pts[i][0], w), lerp(pts[i - 1][1], pts[i][1], w))]); }
      fine.push([s[s.length - 1], U(...pts[pts.length - 1])]);
      const eR = S[p.a].e, eT = eR + p.eb, eP = S[p.b].e, sTS = s[p.legs[0].length - 1], sEnd = s[s.length - 1];
      const px = {x0: CARD.x + 40, x1: CARD.x + CARD.w - 110, y0: CARD.y + 84, y1: CARD.y + CARD.h - 34};
      const X = (a) => px.x0 + (px.x1 - px.x0) * a / sEnd, Y = (e) => px.y1 - (px.y1 - px.y0) * (e - eP) / (eT - eP);
      const xa = px.x1 + 34;
      return '<path d="' + dOf(fine.map(([a, e]) => [X(a), Y(Math.min(e, eT))])) + '" fill="none" stroke="' + COL.band + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
        + '<path d="M' + f(X(0)) + ' ' + f(Y(eR)) + 'L' + f(xa + 12) + ' ' + f(Y(eR)) + '" stroke="' + COL.muted + '" stroke-width="2" stroke-dasharray="6 6"/><path d="M' + f(X(sTS)) + ' ' + f(Y(eT)) + 'L' + f(xa + 12) + ' ' + f(Y(eT)) + '" stroke="' + COL.muted + '" stroke-width="2" stroke-dasharray="6 6"/>'
        + '<path d="M' + f(xa) + ' ' + f(Y(eR) - 9) + 'L' + f(xa) + ' ' + f(Y(eT) + 9) + '" stroke="' + COL.ink + '" stroke-width="3"/>'
        + '<path d="M' + f(xa) + ' ' + f(Y(eT) + 1) + 'l-7 13h14Z" fill="' + COL.ink + '"/><path d="M' + f(xa) + ' ' + f(Y(eR) - 1) + 'l-7 -13h14Z" fill="' + COL.ink + '"/>'
        + '<text x="' + f(xa + 14) + '" y="' + f((Y(eR) + Y(eT)) / 2 + 12) + '" font-family="Arial" font-size="32" font-style="italic" fill="' + COL.ink + '">ΔE<tspan baseline-shift="super" font-size="23">‡</tspan></text>'
        + '<circle cx="' + f(X(0)) + '" cy="' + f(Y(eR)) + '" r="10" fill="' + COL.teal + '" stroke="#FFFFFF" stroke-width="3"/><circle cx="' + f(X(sEnd)) + '" cy="' + f(Y(eP)) + '" r="10" fill="' + COL.teal + '" stroke="#FFFFFF" stroke-width="3"/>'
        + '<path d="M' + f(X(sTS)) + ' ' + f(Y(eT) - 16) + 'l13.5 24h-27Z" fill="' + COL.red + '" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/>';
    })();
    const frame = (t) => draw(Math.max(0, Math.min(TOTAL - 1e-4, t)));
    // the parts of the picture that do not move: the map under a zoom, with what is drawn on it (.fl-live), and the cards
    // over it (.fl-hud). `whole` is one whole picture at time t, for the stills.
    const open = (id) => '<defs><clipPath id="' + id + '"><rect x="' + MAP.x + '" y="' + MAP.y + '" width="' + MAP.w + '" height="' + MAP.h + '" rx="' + MAP.r + '"/></clipPath>' + GRAD + '</defs>';
    const border = '<rect x="' + MAP.x + '" y="' + MAP.y + '" width="' + MAP.w + '" height="' + MAP.h + '" rx="' + MAP.r + '" fill="none" stroke="#51666B" stroke-width="2.5"/>';
    const inner = open('eon-map') + '<g clip-path="url(#eon-map)"><g class="fl-zoom"><image href="' + BG + '" width="' + Wp + '" height="' + Hp + '"/><g class="fl-live"></g></g></g>' + border + '<g class="fl-hud"></g>';
    const whole = (t, id) => { const s = frame(t); return open(id) + '<g clip-path="url(#' + id + ')"><g transform="' + s.tr + '"><image href="' + BG + '" width="' + Wp + '" height="' + Hp + '"/>' + s.live + '</g></g>' + border + s.hud; };
    return {W: Wp, H: Hp, MAP: MAP, view: [MAP.x - 10, MAP.y - 10, MAP.w + 20, MAP.h + 20], TOTAL: TOTAL, T0: T0, DUR: DUR, parts: PARTS, WIDE: WIDE, KW: KW, U: U, inner: inner, frame: frame, whole: whole,
      counts: {searches: A.length, states: S.length, processes: P.length, steps: D.steps.length}};
  }
  // ---------------------------------------------------------------- in the page
  // the figure of the page: its steps and their text, and the drawing for scheme-flow.js
  const BG = 'assets/img/steps/rx-eon-surface.webp';
  const first = D.processes[D.attempts[D.first].p], sup = (n) => '<sup>' + String(n).replace('-', '−') + '</sup>';
  const nu = first.nu.toExponential(1).split('e'), searches = D.attempts.length, found = D.attempts.filter((a) => a.s === 'new' || a.s === 'repeat').length;
  const TEXT = [
    // Push
    'EON mode starts from a minimum of the energy surface in a fixed cell and searches for the saddle points around it. The model landscape here has several minima, and the system starts in state 0 on the left. Each search begins with a displacement of the atoms away from the minimum, which is 0.5 Å in a random direction in this run.',
    // Guide
    'A random displacement seldom brings two particular atoms together. When we know which bonds a step forms or breaks, we name them, and each search then moves one such pair of atoms closer together or farther apart. The drawing shows two acetonitrile molecules and the two carbon atoms that a C–C guide moves together. The dimer then starts along this motion. The run in the other steps uses random displacements.',
    // Climb
    'The dimer method climbs from the displaced structure to a saddle point. It keeps two copies of the system a small distance apart, turns them until they point along the direction of lowest curvature, and moves uphill along that direction while the energy is relaxed in all others. The method needs only forces.',
    // Relax
    'The structure is then displaced to each side of the saddle and relaxed. The saddle counts as a process only if one side returns to the starting state. The other side is a neighboring state, which is state ' + first.b + ' here.',
    // Record
    'The process is stored with its saddle point, its product and its barrier, which is ' + first.eb.toFixed(2) + ' eV here. Harmonic transition state theory gives the prefactor from the vibrations at the minimum and at the saddle, here ' + nu[0] + ' × 10' + sup(Number(nu[1])) + ' s' + sup(-1) + '. Barrier and prefactor together give the rate of the process at the chosen temperature.',
    // Repeat
    'One search does not show how many exits a state has, so the search is repeated from the same state. Of the ' + searches + ' searches in this run, ' + found + ' reach one of two saddles, ' + (searches - found - 1) + ' find no saddle, and one finds a saddle between two other minima, which is rejected. The searches end when 20 in a row have returned a saddle that is already known, which corresponds to a confidence of ' + D.confidence + '.',
    // Step
    'A kinetic Monte Carlo step then moves the system. A random number selects one of the known exits with a probability proportional to its rate, and the clock advances by a waiting time drawn from the summed rates. The two exits here have nearly equal barriers. The step goes to state ' + D.steps[0].b + ', and the clock advances by ' + Math.round(D.steps[0].dt * 1e9) + ' ns.',
    // Loop
    'The same procedure is repeated from each new state. This run finds ' + D.states.length + ' states and ' + D.processes.length + ' saddles. It reaches the deepest minimum within 20 µs and then leaves it only every 10 to 45 s, so its ' + D.steps.length + ' steps cover 96 s of simulated time. The minimum at the top is never entered, because its saddle lies outside the range of barriers that the run keeps.'
  ];
  const key = (style, name) => '<span><em style="' + style + '"></em>' + name + '</span>';
  window.LP_flowScheme({
    id: 'scheme-eon', label: 'ReactionFlow with EON', view: [30, 18, 1380, 774], type: 40, slow: 1, note: 'top', text: TEXT,
    title: 'How ReactionFlow finds rare reaction steps with EON.',
    alt: 'A contour map of a model energy landscape with several minima. The system starts in one minimum. A search pushes it away, climbs to a saddle point and relaxes both sides, which gives a new state. Further searches find a second saddle, return to the two known saddles or fail, until the confidence reaches 0.95. A kinetic Monte Carlo step then moves the system to a neighboring state and advances the clock. The searches and steps repeat through seven states while the clock runs from nanoseconds to 96 seconds.',
    legend: '<span><i style="background:#0B7A80"></i>state</span>'
      + key('width:0;height:0;border-left:6px solid transparent;border-right:6px solid transparent;border-bottom:11px solid #BE3E4A', 'saddle point')
      + key('width:12px;height:12px;border-radius:50%;border:2.5px solid #0072B2', 'the system')
      + key('width:18px;height:3px;border-radius:2px;background:#D55E00', 'push')
      + key('width:18px;height:3px;border-radius:2px;background:#0072B2', 'climb')
      + key('width:18px;height:3px;border-radius:2px;background:#BE3E4A;opacity:.45', 'failed search'),
    spec: 'ReactionFlow in EON mode with default settings at 300 K, on a two-dimensional model landscape of Gaussian wells · the searches from state 0 and all states, saddles, barriers, rates and times are from that run · the molecules of step 2 and the bar that stands for the dimer are drawn schematically.',
    build: (LS) => EON_BUILD(D, BG, LS)
  });
})();
