/* The two step-by-step figures of the Current work page (ornl.html): what ReactionFlow does in a molecular dynamics run
   (assets/rf-anim.js) and with EON (assets/eon-anim.js). Each of those files computes its picture, a drawing on a contour
   map, for any moment of its animation. This file puts such a drawing into the step figure that the papers use
   (scheme-base.js), with its row of steps, Back / Next / Replay and the text beside the picture. A step plays one part of
   the animation and then rests on that part's last picture until another step is asked for.
   An animation hands over { id, label, title, legend, spec, alt, view, type, slow, note, text, build }:
     view       the drawing's viewBox, [x, y, w, h]
     type       the size of its labels in that viewBox: where the picture is shown small they are drawn larger, to stay near 11 px
     slow       how much slower than its own clock the parts play (1: as timed)
     note       'top' if the line in the corner of the picture goes to the top corner instead of the bottom one
     text       the text beside the picture, one for each part
     build(LS)  the drawing for a label scale LS: { parts: [{ name, from, to }], inner, frame(t) }. `inner` is what is inside
                the picture's <svg>, with a group .fl-live and, if the drawing has them, .fl-zoom and .fl-hud. frame(t) gives
                { live, hud, tr, note } at t seconds: the contents of the two groups, the transform of .fl-zoom, and the
                line shown in the corner of the picture. */
window.LP_flowScheme = (def) => {
  'use strict';
  const host = document.getElementById(def.id);
  if (!host || !window.LP_scheme) return null;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const scaleFor = (W) => Math.round(100 * Math.max(1, Math.min(1.9, 11.5 * def.view[2] / (def.type * W)))) / 100;
  let R = def.build(1), LS = 1;
  const steps = R.parts.map((p, i) => ({ name: p.name, text: def.text[i], from: p.from, to: p.to, dur: Math.max(300, 1000 * (p.to - p.from) * (def.slow || 1)) }));
  return window.LP_scheme(host, {
    label: def.label, steps: steps, hint: '', hintFrom: steps.length, title: def.title, cite: '', legend: def.legend, spec: def.spec,
    stage: '<svg viewBox="' + def.view.join(' ') + '" role="img" aria-label="' + esc(def.alt) + '"></svg>',
    make: (api) => {
      const st = api.st, stage = api.stage, svg = stage.querySelector('svg');
      stage.classList.add('sch-flow');
      if (def.note === 'top') stage.classList.add('note-top');
      let zoom = null, live = null, hud = null, key = '', drawn = 0, filled = false;
      const fill = () => {
        svg.innerHTML = R.inner;
        zoom = svg.querySelector('.fl-zoom'); live = svg.querySelector('.fl-live'); hud = svg.querySelector('.fl-hud');
        filled = true; key = '';
      };
      const layout = () => {
        const W = stage.clientWidth;
        if (W < 2) return false;
        const ls = scaleFor(W);
        if (ls !== LS) { LS = ls; R = def.build(LS); filled = false; }
        if (!filled) fill();
        return true;
      };
      const draw = () => {
        if (!filled) return;
        const s = steps[st.step], k = st.step + ':' + st.t, now = performance.now();
        if (k === key || (st.t > 0 && st.t < 1 && now - drawn < 30)) return;   // about thirty pictures a second while a step plays
        key = k; drawn = now;
        const f = R.frame(s.from + (s.to - s.from - 1e-4) * st.t);
        if (zoom && f.tr) zoom.setAttribute('transform', f.tr);
        live.innerHTML = f.live;
        if (hud) hud.innerHTML = f.hud || '';
        api.put(api.info, f.note || '');
      };
      host.lpFlow = { at: (t) => R.frame(t), parts: steps };   // for checking the page
      return { layout: layout, draw: draw, live: () => {}, sync: () => {} };
    }
  });
};
