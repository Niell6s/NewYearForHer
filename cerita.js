// ===== Halaman "Kenapa aku sayang kamu": pemandangan =====
const banyak = (n, f) => Array.from({length:n}, (_, i) => f(i)).join('');
const acak = m => Math.random() * m;
const kotak = (x, y, w, h, f, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const bulat = (x, y, r, f, k = '') => `<circle class="${k}" cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const jalur = (d, f) => `<path d="${d}" fill="${f}"/>`;
const gerak = (kelas, lama, tunda, isi) => `<g class="${kelas}" style="animation-duration:${lama}s;animation-delay:${tunda}s">${isi}</g>`;
// langit atas, langit bawah, gunung, kota, rumput, jendela menyala?
const TEMA = {
  pagi:  ['#8ec9ee','#ffe6c4','#a9b9d6','#8593b5','#8cc474',0],
  sore:  ['#57468a','#ffad77','#8a5c86','#5f3f6b','#6d7a4a',1],
  malam: ['#070b25','#31356e','#1c2450','#121838','#173029',1],
  hujan: ['#35465c','#8496a5','#596b7d','#3f4f62','#4f7058',1],
  akhir: ['#f6b3c8','#fff0cc','#cbb5d8','#a78fc0','#9ccd7c',0],
};
// ===== pemandangan: tanpa orang =====
const oval = (x, y, rx, ry, w, r = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${w}" transform="rotate(${r} ${x} ${y})"/>`;
// pohon rindang: batang meruncing, cabang, tajuk dari banyak daun tiga gradasi
const pohon = (x, y, w, s = 1) => {
  let daun = '';
  [['#0004', 6, 0], [w, 0, 0], ['#ffffff30', -10, 1]].forEach(([c, geser, kecil]) =>
    [[0,-82,28],[-25,-63,22],[25,-63,22],[-11,-55,22],[13,-57,22],[-17,-80,18],[18,-81,18],[0,-101,17]].forEach(([a, b, r]) => daun += bulat(a + geser/2, b + geser, r * (kecil ? .55 : 1), c)));
  for (let i = 0; i < 34; i++) { const a = acak(6.28), r = 18 + acak(24); daun += oval(Math.cos(a)*r, -74 + Math.sin(a)*r*.8, 5, 2.6, i % 3 ? w : '#ffffff55', acak(180)); }
  return `<g transform="translate(${x} ${y}) scale(${s})">${oval(0,1,30,5,'#0003')}${jalur('M-9 0Q-3 -6 -4 -30L-20 -55L-16 -58L-2 -40V-70H3V-44L18 -61L22 -57L5 -31Q4 -6 10 0Z','#6b4632')}${gerak('goyang', 4+acak(2), -acak(4), daun)}</g>`;
};
// cemara: dahan melengkung berlapis
const cemara = (x, y, s, w) => {
  let g = kotak(-3,-14,6,16,'#4a3428');
  for (let i = 0; i < 5; i++) { const b = -10 - i*15, l = 30 - i*5, p = `M0 ${b-30}Q${l*.35} ${b-10} ${l} ${b}Q${l*.5} ${b-5} ${l*.3} ${b+2}Q0 ${b-6} ${-l*.3} ${b+2}Q${-l*.5} ${b-5} ${-l} ${b}Q${-l*.35} ${b-10} 0 ${b-30}Z`;
    g += jalur(p, w) + jalur(`M0 ${b-30}Q${-l*.35} ${b-10} ${-l} ${b}Q${-l*.4} ${b-6} 0 ${b-8}Z`, '#ffffff18'); }
  return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
};
const rumah = (x, y, d, a, jd) => kotak(x+62,y-94,12,28,a) + kotak(x,y-62,90,62,d) + jalur(`M${x-10} ${y-59}L${x+45} ${y-104} ${x+100} ${y-59}Z`, a) + kotak(x+36,y-34,20,34,'#7a4a34',8) + kotak(x+9,y-47,19,18,jd,3) + kotak(x+63,y-47,19,18,jd,3) + gerak('asap', 4, -acak(4), bulat(x+68,y-100,7,'#fff8'));
const bunga = (y0, n, tinggi = 22) => banyak(n, i => {
  const x = i*854/n + acak(8), y = y0 + acak(tinggi), w = ['#ff7fa3','#ffd45c','#c49bff','#fff','#ff9a6c'][i % 5];
  return gerak('goyang', 2+acak(2), -acak(3), kotak(x-1,y,2,480-y,'#3f7a45') + banyak(5, k => bulat(x+Math.cos(k*1.257)*5, y+Math.sin(k*1.257)*5, 4, w)) + bulat(x,y,3,'#f2b035'));
});
const kilau = (y, n, w) => banyak(n, i => gerak('renang', 3+acak(3), -i, kotak(acak(820), y+acak(100), 14+acak(20), 2.5, w, 2)));
const TEMPAT = {
  // pagi: desa, gunung, sawah
  pagi: () => jalur('M0 300L170 150 300 270 450 170 640 300 760 210 854 270V480H0Z','#9fb4d4') + jalur('M0 300Q200 250 420 305T854 285V480H0Z','#8fc474')
    + banyak(5, i => jalur(`M0 ${340+i*28}Q260 ${315+i*30} 500 ${345+i*28}T854 ${335+i*28}V480H0Z`, i%2 ? '#a9d376' : '#74b162'))
    + [[90,345,'#fff0d8','#c25b55'],[215,325,'#e3eefa','#5d6f9c'],[600,340,'#fbe4a8','#a85a45']].map(([x,y,d,a]) => rumah(x,y,d,a,'#cfe8f5')).join('')
    + [40,335,385,720,805].map(x => pohon(x,350,'#4f9a55')).join('') + jalur('M400 480Q470 420 420 390T450 330h14Q450 370 490 395T520 480Z','#ead9b5') + bunga(452,45),
  // sore: kota di tepi sungai
  sore: () => gedung('#5a3b66',335,1) + jalur('M120 335Q427 250 734 335h-18Q427 270 138 335Z','#3d2748') + kotak(0,335,854,145,'#8a5b86') + kilau(345,45,'#ffd59aaa')
    + banyak(12, i => kotak(i*74+20, 342, 6, 40+acak(60), '#ffd87344', 3)) + gerak('jalan',40,-14, jalur('M0 405h90l-18 20H18Z','#3d2748') + jalur('M42 402V352l36 48Z','#fff0e0'))
    + kotak(0,450,854,30,'#3d2748') + [70,300,560,790].map(x => kotak(x,395,5,60,'#2b1c35') + bulat(x+2,392,22,'#ffd87344','kelip') + bulat(x+2,392,7,'#ffe59a')).join(''),
  // malam: danau, aurora, tenda, api unggun
  malam: () => ['#4ff0b055','#8a7bff55','#4fc8f044'].map((w,i) => gerak('renang', 7+i*3, -i*2, `<path d="M-60 ${150+i*30}Q200 ${60+i*40} 430 ${160+i*20}T920 ${110+i*30}" stroke="${w}" stroke-width="34" fill="none"/>`)).join('')
    + jalur('M0 320L150 190 270 290 430 210 580 300 720 180 854 280V330H0Z','#1c2450') + kotak(0,320,854,160,'#17214a') + kilau(330,35,'#cfe0ff66')
    + bulat(720,370,24,'#fff4cf55') + jalur('M0 420Q200 385 390 440T854 425V480H0Z','#0f1b22')
    + banyak(14, i => cemara(i < 7 ? i*30-10 : 660+(i-7)*32, 440-acak(16), .7+acak(.5), '#0b1a1c'))
    + jalur('M250 448l50-60 50 60Z','#e8737f') + jalur('M283 448l17-40 17 40Z','#ffd873') + bulat(410,440,34,'#ff9d3c33','kelip') + gerak('goyang',.6,0, jalur('M410 415q18 22 0 33q-18-11 0-33','#ffb23c') + jalur('M410 428q8 10 0 19q-8-9 0-19','#fff3a0')) + kotak(388,446,44,7,'#6b4632',3),
  // hujan: lembah, rumah kayu, hutan, sungai
  hujan: () => jalur('M0 300L190 180 340 290 520 190 700 300 854 220V480H0Z','#56697a') + jalur('M0 320Q220 270 440 330T854 300V480H0Z','#4f7560')
    + banyak(18, i => cemara(i*50, 340+acak(20), .6+acak(.4), '#35574a')) + jalur('M0 385Q260 345 500 395T854 375V480H0Z','#426b50')
    + jalur('M560 480Q470 430 540 400T520 350h24Q610 390 580 410T700 480Z','#7f9fba') + rumah(180,420,'#c8a98a','#7a4f48','#ffd873') + [70,330,760].map(x => pohon(x,440,'#2e5a46',1.2)).join('') + bunga(455,30,14)
    + banyak(140, () => gerak('tetes', .7+acak(.3), -acak(1), `<path d="M${acak(940)} 0l-7 20" stroke="#dcefffaa" stroke-width="1.6"/>`)),
  // akhir: taman bunga dan kincir angin
  akhir: () => jalur('M0 290Q180 210 380 280T854 250V480H0Z','#c5dca0') + jalur('M0 335Q250 290 500 340T854 320V480H0Z','#9ccd7c')
    + jalur('M660 345l14-130h36l14 130Z','#fff0d8') + jalur('M668 218l24-28 24 28Z','#d9667f') + `<g class="putar">${[0,90,180,270].map(r => `<path d="M692 222l-8-80h16Z" fill="#fff" stroke="#c9a6b8" transform="rotate(${r} 692 222)"/>`).join('')}</g>`
    + [60,160,540,800].map(x => pohon(x,355,'#f5a9c0')).join('') + bunga(370,50,20) + bunga(405,60,20) + bunga(440,70)
    + banyak(30, () => gerak('gugur', 6+acak(5), -acak(9), `<ellipse cx="${acak(854)}" cy="0" rx="6" ry="4" fill="#f58fb0"/>`)),
};
const gedung = (warna, dasar, nyala) => banyak(19, i => {
  const x = i*46, t = 50 + acak(105);
  return kotak(x,dasar-t,40,t,warna,3) + banyak((t/22|0)*2, k => kotak(x+8+(k%2)*16, dasar-t+10+(k/2|0)*20, 8, 10, nyala && Math.random()<.7 ? '#ffd873' : '#2c3050'));
});
function pemandangan(s) {
  const [atas, bawah] = TEMA[s];
  let g = `<defs><linearGradient id="l-${s}" x2="0" y2="1"><stop stop-color="${atas}"/><stop offset=".7" stop-color="${bawah}"/></linearGradient></defs>` + kotak(0,0,854,480,`url(#l-${s})`);
  if (s === 'malam') g += banyak(90, () => bulat(acak(854), acak(250), .5+acak(1.3), '#fff', 'kelip')) + bulat(775,60,30,'#fff4cf') + bulat(763,52,26,atas);
  else if (s !== 'hujan') g += bulat(780, s === 'sore' ? 200 : 75, 52, '#fff3b055') + bulat(780, s === 'sore' ? 200 : 75, 34, s === 'sore' ? '#ffb25e' : '#fff0a0');
  g += TEMPAT[s]();
  if (s !== 'hujan' && s !== 'malam') g += banyak(5, i => gerak('terbangx', 14+i, -i*2.7, `<path d="M0 ${60+i*30}q8-9 14 0q6-9 14 0" stroke="#3f3348" stroke-width="2" fill="none"/>`));
  if (s === 'malam') g += banyak(22, () => gerak('kunang', 4+acak(4), -acak(6), bulat(acak(854), 330+acak(130), 2.5, '#eaff8a')));
  return `<svg viewBox="0 0 854 480" preserveAspectRatio="xMidYMax slice">${g}</svg>`;
}
// ---- suara tiap suasana ----
let putaran = [];
function desir(frek, keras, lama) {
  if (!ac || bisu) return;
  const buf = ac.createBuffer(1, ac.sampleRate * lama, ac.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / d.length) ** .5;
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = buf; f.type = 'lowpass'; f.frequency.value = frek; g.gain.value = keras;
  s.connect(f).connect(g).connect(ac.destination); s.start();
}
const cicit = () => [0, .12, .24].forEach(t => nada(2300 + acak(900), t, .1, .03, 3400));
const bunyi = {
  pagi: [cicit, 1500],
  sore: [() => { desir(500, .25, 3); nada(392, .3, 1.6, .03); nada(494, .9, 1.6, .025); }, 2800],
  malam: [() => banyak(4, i => nada(4200, i * .07, .05, .02)), 900],
  hujan: [() => desir(2600, .22, 1.4), 1100],
  akhir: [() => { cicit(); [523,659,784].forEach((f, i) => nada(f, i * .2, 1.4, .03)); }, 2400],
};
function diam() { putaran.forEach(clearInterval); putaran = []; }

// ---- detail tambahan tiap suasana ----
function tambahan(s) {
  const kupu = (n) => banyak(n, i => gerak('kunang', 3+acak(3), -acak(5), `<g transform="translate(${60+acak(740)} ${370+acak(70)})"><g class="kepak">${bulat(-4,0,5,['#ff8fb3','#ffd45c','#b69cff'][i%3])}${bulat(4,0,5,['#ff8fb3','#ffd45c','#b69cff'][i%3])}</g></g>`));
  const balon = (x, y, w) => gerak('renang', 12+acak(6), -acak(8), `<ellipse cx="${x}" cy="${y}" rx="22" ry="27" fill="${w}"/><ellipse cx="${x}" cy="${y}" rx="8" ry="27" fill="#fff6"/><path d="M${x-12} ${y+23}L${x-6} ${y+40}M${x+12} ${y+23}L${x+6} ${y+40}" stroke="#6b4632"/>${kotak(x-8,y+40,16,11,'#8a5a3a',2)}`);
  const daun = (w) => banyak(16, () => gerak('gugur', 7+acak(6), -acak(10), `<ellipse cx="${acak(854)}" cy="0" rx="5" ry="3" fill="${w}"/>`));
  const ikan = gerak('lompat', 4, 0, '<path d="M600 420q14-12 28 0q-14 12-28 0l-10-7v14Z" fill="#ffb36b"/>');
  return {
    pagi: () => balon(90,110,'#ff8a7a') + balon(690,150,'#8fb4ff') + kupu(9) + daun('#9ccf6a'),
    sore: () => balon(70,120,'#ffb45c') + ikan + daun('#e8964f') + banyak(20, () => bulat(acak(854), 350+acak(90), 1.8, '#fff0b0', 'kelip')),
    malam: () => gerak('meteor', 5, 0, '<path d="M760 20l90-40" stroke="#fff" stroke-width="2"/>') + gerak('meteor', 7, -3, '<path d="M380 10l70-32" stroke="#fff" stroke-width="1.5"/>') + ikan
      + banyak(7, i => gerak('lampionA', 16+i*2, -i*3.3, kotak(90+i*105,0,14,18,'#ffb45c',6))),
    hujan: () => '<path class="petir" d="M640 0l-30 90h22l-34 100 70-120h-24l26-70Z" fill="#fffbe0"/>' + banyak(10, i => gerak('riak', 1.4+acak(1), -acak(2), `<ellipse cx="${40+i*82}" cy="${440+acak(30)}" rx="16" ry="4" fill="none" stroke="#dcefffaa"/>`)) + daun('#6f9a6a'),
    akhir: () => ['#ff7b7b','#ffb45c','#ffe66d','#8fdc8f','#7fc4ff','#b69cff'].map((w,i) => `<path d="M${60+i*9} 330A${367-i*9} ${250-i*9} 0 0 1 ${794-i*9} 330" stroke="${w}" stroke-width="9" opacity=".45" fill="none"/>`).join('') + balon(110,130,'#f78fb3') + balon(560,90,'#ffd45c') + kupu(16),
  }[s]();
}
// ---- dunia ----
const dunia = document.createElement('div');
dunia.id = 'dunia'; dunia.hidden = true;
dunia.innerHTML = '<div id="latar"></div><p id="kata"></p><i class="lintas"></i><i class="lintas"></i><div id="gulung"></div><small id="petunjuk">ketuk langit buat lanjut ✨</small><button id="pintu"><span>yukk balikk?</span><b><i></i></b></button>';
document.body.append(dunia);
let ke = 0, sibuk2 = false;
function tampil() {
  const c = C.cerita[ke], el = document.createElement('div');
  el.className = 'adegan ' + c.suasana;
  el.innerHTML = pemandangan(c.suasana).replace(/<\/svg>$/, tambahan(c.suasana) + '</svg>');
  dunia.dataset.s = c.suasana;
  dunia.classList.toggle('ujung', ke === C.cerita.length - 1);
  $('#latar').append(el);
  setTimeout(() => { while (el.previousSibling) el.previousSibling.remove(); }, 1600);
  // tulisan muncul kata demi kata, menyatu dengan langit
  $('#kata').replaceChildren(...c.teks.split(' ').flatMap((t, i) => {
    const sp = document.createElement('span'); sp.textContent = t;
    sp.animate([{opacity:0, translate:'30px -6px', filter:'blur(14px)'}, {opacity:1, translate:'0 0', filter:'blur(0)'}], {duration:1500, delay:500 + i*170, fill:'backwards', easing:'ease-out'});
    return [sp, ' '];
  }));
  diam(); const [f, jeda] = bunyi[c.suasana]; setTimeout(f, 50); putaran.push(setInterval(f, jeda));
}
// gulungan awan menutup lalu membuka
function gulung(ganti) {
  $('#gulung').innerHTML = banyak(24, i => `<i class="${i%2 ? 'kn' : 'kr'}" style="top:${(i>>1)*9-8}%;--x:${acak(14)}%;animation-delay:${acak(.15)}s"></i>`);
  setTimeout(ganti, 1000);
  setTimeout(() => { $('#gulung').innerHTML = ''; sibuk2 = false; }, 2300);
}
$('#hati').onclick = () => {
  ke = 0; sibuk2 = false; dunia.className = ''; $('#latar').innerHTML = ''; dunia.hidden = false; SFX.buka(); tampil();
};
dunia.onclick = e => {
  if (sibuk2 || ke === C.cerita.length - 1 || e.target.closest('#pintu')) return;
  sibuk2 = true; SFX.surat();
  gulung(() => { ke = (ke + 1) % C.cerita.length; tampil(); });
};
$('#pintu').onclick = () => {
  if (dunia.classList.contains('keluar')) return;
  diam(); SFX.buka(); dunia.classList.add('keluar');
  const c = document.createElement('div'); c.id = 'cahaya'; document.body.append(c);
  setTimeout(() => { dunia.hidden = true; dunia.className = ''; }, 1300);
  setTimeout(() => c.remove(), 2500);
};
$('#alasan').textContent = 'sinii, ikutin akuu jalan-jalan duluu';

// ---- geser surat pakai jari (tetap jalan walau layar diputar) ----
(() => {
  const k = $('#isi');
  let y = null, v = 0, waktu = 0, jalan = 0;
  k.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse') return;
    cancelAnimationFrame(jalan); y = e.clientY; v = 0; k.setPointerCapture(e.pointerId);
  });
  k.addEventListener('pointermove', e => {
    if (y === null) return;
    v = (y - e.clientY) * 1.6; y = e.clientY; waktu = e.timeStamp; k.scrollTop += v;
  });
  const lepas = e => {
    if (y === null) return;
    y = null;
    if (e.timeStamp - waktu > 80) return;
    const luncur = () => { k.scrollTop += v; v *= .94; if (Math.abs(v) > .6) jalan = requestAnimationFrame(luncur); };
    luncur();
  };
  k.addEventListener('pointerup', lepas); k.addEventListener('pointercancel', lepas);
})();
