// ===== WARNA BUNGA: [tengah, badan, ujung] =====
const PAL = {
  blush: ['#b9566f','#eb9aae','#fde1e6'], peach: ['#c96a4a','#f4ab88','#ffe6d6'], gading: ['#cbb58a','#f3e7d0','#fffdf6'],
  lavender: ['#6f5598','#ac93cf','#e9defa'], biru: ['#53709c','#93add3','#e0ebf8'], butter: ['#c38f35','#f2cd76','#fff3cc'], rose: ['#7e2444','#bd4a6c','#ee9db2'],
};
document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute"><defs>${Object.entries(PAL).map(([k,c]) =>
  `<radialGradient id="g-${k}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="40"><stop offset=".08" stop-color="${c[0]}"/><stop offset=".55" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient>`).join('')}</defs></svg>`);
const isi = k => `url(#g-${k})`;
const helai = (l, w, k, r) => `<path d="M0 0C${-w*.5} ${-l*.15} ${-w} ${-l*.85} ${-w*.35} ${-l}Q0 ${-l*.9} ${w*.35} ${-l}C${w} ${-l*.85} ${w*.5} ${-l*.15} 0 0Z" fill="${isi(k)}" stroke="${PAL[k][0]}" stroke-opacity=".35" stroke-width=".7" transform="rotate(${r})"/>`;
const lingkaran = (n, l, w, k, o = 0) => Array.from({length:n}, (_, i) => helai(l * (i%3 ? 1 : .92), w, k, i*360/n + o)).join('');
const titik = (r, f, x = 0, y = 0) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const sebar = (n, j, r, f) => Array.from({length:n}, (_, i) => titik(r, f, Math.cos(i*2.4)*j*Math.sqrt(i/n), Math.sin(i*2.4)*j*Math.sqrt(i/n))).join('');
const mawar = k => Array.from({length:24}, (_, i) => helai(37 - i*1.3, 25 - i*.75, k, i*137.5)).join('') + `<path d="M-4 1a4 4 0 1 1 6 3a6 6 0 0 1-9-6" fill="none" stroke="${PAL[k][0]}" stroke-width="1.4"/>`;
const peony = k => lingkaran(9, 39, 24, k) + lingkaran(8, 30, 21, k, 22) + lingkaran(7, 21, 16, k, 8) + lingkaran(5, 12, 10, k, 40) + sebar(10, 6, 1.3, '#e8b84a');
const gerbera = k => lingkaran(22, 38, 7, k) + lingkaran(20, 28, 6, k, 9) + lingkaran(16, 15, 4, 'butter', 4) + titik(8, '#5b3a2a') + sebar(30, 7, .9, '#e8b84a');
const anemon = k => lingkaran(6, 37, 27, k) + lingkaran(5, 29, 22, k, 36) + titik(9, '#2b2233') + sebar(36, 14, 1.1, '#2b2233') + sebar(8, 6, .8, '#fff8');
const tulip = k => `<g transform="translate(0 20)">${helai(48, 22, k, -30)}${helai(48, 22, k, 30)}${helai(52, 26, k, 0)}${helai(40, 20, k, -13)}${helai(40, 20, k, 13)}</g>`;
const lili = k => lingkaran(3, 42, 16, k) + lingkaran(3, 39, 13, k, 60) + sebar(22, 14, .9, PAL[k][0]) + [-40,-12,14,38,170].map(r => `<g transform="rotate(${r})"><path d="M0 0Q4-10 0-22" stroke="#9aa86a" fill="none"/>${titik(2.2, '#a8552c', 0, -22)}</g>`).join('');
const hortensia = k => [[0,0],[-17,-10],[16,-12],[-14,15],[17,11],[0,-23],[1,23],[-25,3],[26,0]].map(([x,y], i) => `<g transform="translate(${x} ${y}) scale(.36) rotate(${i*23})">${lingkaran(4, 36, 26, k)}${titik(5, '#fff6d8')}</g>`).join('');
const daunSatu = (r, l = 62) => `<g transform="rotate(${r})"><path d="M0 0C-20 ${-l*.3}-15 ${-l*.8} 0 ${-l}C15 ${-l*.8} 20 ${-l*.3} 0 0Z" fill="#6f8f6c"/><path d="M0 0V${-l*.9}" stroke="#a9c0a0" fill="none"/></g>`;
const RAGAM = [[mawar,'blush'],[peony,'gading'],[gerbera,'peach'],[anemon,'lavender'],[mawar,'rose'],[hortensia,'biru'],[lili,'gading'],[peony,'blush'],[tulip,'butter'],[gerbera,'butter'],[mawar,'peach'],[hortensia,'lavender']];
function gambarBuket(el) {
  const posisi = [[200,65],[128,82],[272,86],[75,135],[165,128],[238,130],[325,140],[112,185],[200,185],[292,188],[50,205],[350,210],[150,240],[252,240],[82,250],[320,258],[200,285],[135,292],[266,292]];
  const daun = posisi.map(([x,y], i) => `<path d="M200 390Q${(x+200)/2} ${y+80} ${x} ${y}" stroke="#4d7552" stroke-width="4" fill="none"/><g transform="translate(${x} ${y})">${daunSatu((x-200)*.45 - 30)}${i%2 ? daunSatu((x-200)*.45 + 40, 52) : ''}</g>`).join('');
  const bunga = posisi.map(([x,y], i) => { const [f,k] = RAGAM[i % RAGAM.length]; return `<g transform="translate(${x} ${y}) rotate(${(x-200)/7}) scale(1.08)"><g class="mekar" style="animation-delay:${.1+i*.1}s">${f(k)}</g></g>`; }).join('');
  const nafas = Array.from({length:70}, (_, i) => titik(2.3, '#fffaf0', 200 + Math.cos(i*2.4)*(40+i*2.3), 175 + Math.sin(i*2.4)*(30+i*1.7))).join('');
  el.innerHTML = `<g class="goyangan">${daun}${nafas}${bunga}
    <path d="M45 265L200 455 355 265Q285 345 200 318 115 345 45 265Z" fill="#efe0cc"/><path d="M95 305L200 455 305 305Q255 360 200 338 145 360 95 305Z" fill="#e7b9c3"/>
    <path d="M200 392C145 352 145 425 200 398C255 425 255 352 200 392M200 396l-28 56M200 396l28 56" stroke="#8c3352" stroke-width="9" fill="none" stroke-linecap="round"/></g>`;
  for (let i = 0; i < 8; i++) SFX.mekar(i);
}
function kupuKupu() {
  document.querySelectorAll('.kupu').forEach(k => k.remove());
  ['#eb9aae','#f2cd76','#93add3','#ac93cf','#f4ab88'].forEach((c, i) => {
    const sayap = `<path d="M30 25C20 0 0 4 4 18C6 28 18 28 30 25C12 26 8 46 20 45C27 44 30 34 30 25" fill="${c}" stroke="#fff9" stroke-width="1.5"/>`;
    document.body.insertAdjacentHTML('beforeend', `<svg class="kupu" viewBox="0 0 60 50" style="left:${6+i*17}vw;top:${18+(i%3)*24}vh;--d:${7+i}s"><g>${sayap}<g transform="translate(60 0) scale(-1 1)">${sayap}</g></g><path d="M30 14v24M30 16l-6-9M30 16l6-9" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`);
  });
  SFX.kupu();
}
