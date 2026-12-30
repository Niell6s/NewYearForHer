// Semua sfx dibuat langsung oleh browser, tanpa file
let ac, bisu = false;
function bangun() {
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
  ac ||= new (window.AudioContext || window.webkitAudioContext)();
  if (ac.state !== 'running') ac.resume();
  const s = ac.createBufferSource(); s.buffer = ac.createBuffer(1, 1, 22050); s.connect(ac.destination); s.start();
}
['touchend','pointerup','click','keydown'].forEach(t => addEventListener(t, bangun, true));
function nada(f, t = 0, d = .5, v = .08, ke) {
  if (!ac || bisu) return;
  const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t;
  o.frequency.setValueAtTime(f, s);
  if (ke) o.frequency.exponentialRampToValueAtTime(ke, s + d);
  g.gain.setValueAtTime(.0001, s);
  g.gain.exponentialRampToValueAtTime(Math.min(v * 3, .5), s + .015);
  g.gain.exponentialRampToValueAtTime(.0001, s + d);
  o.connect(g).connect(ac.destination); o.start(s); o.stop(s + d);
}
const SFX = {
  klik: () => nada(660, 0, .15, .08, 990),
  kunci: () => { nada(220, 0, .12); nada(196, .13, .16); },
  buka: () => [523, 659, 784, 1047, 1319].forEach((f, i) => nada(f, i * .09, 1)),
  mekar: i => nada([523, 587, 659, 784, 880][i % 5] * 2, .2 + i * .16, .5, .04),
  kupu: () => [1568, 2093, 1760, 2637].forEach((f, i) => nada(f, i * .07, .4, .03)),
  surat: () => [784, 988, 1175].forEach((f, i) => nada(f, i * .12, .9, .06)),
  api: () => { nada(180, 0, .35, .07, 60); [2100, 2700, 3200].forEach((f, i) => nada(f, .08 + i * .05, .25, .015)); },
};
addEventListener('click', e => { if (e.target.closest('button')) SFX.klik(); });
