(() => {
const { $, $$, scene, reserve, tx, start } = LUX, W = 2600, H0 = 1700;
/* camera stops on the real photograph: centre x, centre y, zoom, width of the subject */
const stops = [{ x: .52, y: .57, z: 1.06, m: .46 }, { x: .185, y: .57, z: 1.75, w: .37 }, { x: .475, y: .5, z: 2.15, w: .2 }, { x: .81, y: .59, z: 1.45, w: .38 }, { x: .5, y: .5, z: 1, m: .62 }];
const at = [[0, .1], [.24, .36], [.46, .58], [.68, .8], [.95, 1]], cam = $('.cam'), caps = $$('.cap'), dots = $$('.dots button');
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, mix = (a, b, t) => a + (b - a) * t;
const view = i => { const s = stops[i], vw = innerWidth, vh = $('.stage').clientHeight, base = Math.max(vw / W, vh / H0), phone = vw < 700; let z = s.z; if (s.w) z = Math.min(z, Math.max(1, vw * (phone ? 1.08 : .8) / (s.w * W * base))); return { x: phone && s.m ? s.m : s.x, y: s.y, k: base * z }; };
scene('.floor', p => {
 let i = at.findIndex(a => p <= a[1]); if (i < 0) i = 4; let v; const prev = i ? at[i - 1][1] : 0;
 if (i === 0 || p >= at[i][0]) v = view(i); else { const t = ease((p - prev) / (at[i][0] - prev)), a = view(i - 1), b = view(i); v = { x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), k: Math.exp(mix(Math.log(a.k), Math.log(b.k), t)) }; }
 const vw = innerWidth, vh = $('.stage').clientHeight, drift = 1 + .02 * Math.sin(p * 9), k = v.k * drift, clamp = (t, w, s) => Math.min(0, Math.max(s - w, t));
 cam.style.transform = `translate3d(${clamp(vw / 2 - v.x * W * k, W * k, vw).toFixed(1)}px,${clamp(vh / 2 - v.y * H0 * k, H0 * k, vh).toFixed(1)}px,0) scale(${k.toFixed(4)})`;
 let c = -1; at.forEach((a, n) => { if (n < 4 && p >= a[0] - .03 && p <= a[1] + .03) c = n; }); caps.forEach((e, n) => e.classList.toggle('on', n === c)); dots.forEach((e, n) => e.classList.toggle('on', n === Math.max(0, i === 4 && p > .9 ? 0 : c < 0 ? i : c)));
});
dots.forEach((b, i) => b.onclick = () => { const f = $('.floor'), p = i ? (at[i][0] + at[i][1]) / 2 : 0; scrollTo({ top: f.offsetTop + p * (f.offsetHeight - innerHeight), behavior: LUX.still ? 'auto' : 'smooth' }); });
$$('[data-car]').forEach(b => b.onclick = () => reserve({ svc: 'view' }, [b.dataset.car + ', on the floor', b.dataset.car + '، من المعرض'], { car: b.dataset.car }));
$$('[data-svc]').forEach(b => b.onclick = () => reserve({ svc: b.dataset.svc }));
/* drag the rail with a mouse */
const r = $('.rail'); let d = null, moved = 0; r.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; d = { x: e.clientX, s: r.scrollLeft }; moved = 0; }); addEventListener('pointermove', e => { if (!d) return; moved = Math.abs(e.clientX - d.x); if (moved > 5) r.classList.add('drag'); r.scrollLeft = d.s - (e.clientX - d.x); }); addEventListener('pointerup', () => { d = null; setTimeout(() => r.classList.remove('drag'), 30); });
r.addEventListener('dragstart', e => e.preventDefault());
start();
})();
