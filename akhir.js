// ---- amplop surat ----
$('#isi').textContent = C.surat;
$('#bukaSurat').onclick = () => {
  const k = $('#kotakSurat');
  if (k.classList.contains('buka')) return;
  k.classList.add('buka'); SFX.surat(); setTimeout(SFX.kupu, 500);
};
for (let i = 0; i < 7; i++) $('#kotakSurat').insertAdjacentHTML('beforeend', `<svg class="peri p${i}" viewBox="0 0 40 30" style="animation-delay:${-i*1.3}s"><g fill="${['#ff8fb3','#ffd45c','#b69cff','#8fd3ff'][i%4]}"><path d="M20 15C12-4-4 4 4 14C-2 26 14 30 20 15C26 30 42 26 36 14C44 4 28-4 20 15Z"/></g></svg>`);

// ---- harapan: amplop dibawa lampion, plus bintang jatuh ----
$('#terbang').onclick = () => {
  const l = document.createElement('div');
  l.className = 'kirim';
  l.innerHTML = LAMPION + '<em>💌</em>';
  l.style.left = 25 + Math.random() * 45 + '%';
  const b = document.createElement('i'); b.className = 'bintangjatuh';
  b.style.top = 5 + Math.random() * 25 + '%';
  document.body.append(l, b);
  setTimeout(() => l.remove(), 7200); setTimeout(() => b.remove(), 2000);
  $('#harapan').value = ''; SFX.buka();
};

// ---- bumi sampai alam semesta: satu zoom out tanpa potongan ----
$('#bumi').onclick = () => {
  const o = document.createElement('div');
  o.id = 'angkasa';
  o.innerHTML = '<canvas width="854" height="480"></canvas><p></p><button>kembalii</button>';
  document.body.append(o); o.classList.add('teks');
  const x = o.querySelector('canvas').getContext('2d'), p = o.querySelector('p'), mulai = performance.now();
  const acak = (a = 1, b = 0) => b + Math.random() * (a - b), T = Math.PI * 2;
  const bola = (g, a, b, r, w) => { g.fillStyle = w; g.beginPath(); g.arc(a, b, r, 0, T); g.fill(); };
  const sinar = (g, a, b, r, w) => { const q = g.createRadialGradient(a, b, 0, a, b, r); q.addColorStop(0, w); q.addColorStop(1, '#0000'); bola(g, a, b, r, q); };
  const orbit = (g, a, b, rx, ry) => { g.strokeStyle = '#ffffff40'; g.lineWidth = 1.5; g.beginPath(); g.ellipse(a, b, rx, ry, 0, 0, T); g.stroke(); };
  const titik = (g, n, f, w) => { for (let i = 0; i < n; i++) { const [a, b] = f(i); g.globalAlpha = acak(1, .3); bola(g, a, b, acak(2.2, .5), w[i % w.length]); } g.globalAlpha = 1; };
  const sebar = R => () => { const a = acak(T), r = Math.sqrt(acak()) * R; return [Math.cos(a) * r, Math.sin(a) * r]; };
  const galaksi = (g, a, b, R, rot, pipih = .55) => {
    g.save(); g.translate(a, b); g.rotate(rot); g.scale(1, pipih); sinar(g, 0, 0, R, '#9d8cff66');
    titik(g, R * 9, i => { const j = acak() ** .8, s = j * 7 + (i % 4) * T / 4 + acak(.35, -.35); return [Math.cos(s) * j * R, Math.sin(s) * j * R]; }, ['#fff', '#b9a6ff', '#ffb6d5', '#9fd8ff']);
    sinar(g, 0, 0, R * .3, '#fff3c4'); g.restore();
  };
  // tiap lapisan 8x lebih luas dari sebelumnya; titik (0,0) selalu tempat kita
  const lapis = [
    g => { // rumah di bukit
      sinar(g, 0, 0, 500, '#38508f'); bola(g, 0, 620, 560, '#21463a'); bola(g, -250, 600, 480, '#2b5945');
      for (let i = 0; i < 46; i++) { const a = acak(440, -440), b = 100 + a * a / 1100 + acak(90); if (Math.abs(a) < 80) continue; g.fillStyle = '#132f27'; g.beginPath(); g.moveTo(a, b - 55); g.lineTo(a + 18, b); g.lineTo(a - 18, b); g.fill(); }
      g.fillStyle = '#c8a98a'; g.fillRect(-45, 10, 90, 62); g.fillStyle = '#8a4f55'; g.beginPath(); g.moveTo(-58, 13); g.lineTo(0, -35); g.lineTo(58, 13); g.fill();
      sinar(g, -22, 33, 40, '#ffd87399'); sinar(g, 22, 33, 40, '#ffd87399'); g.fillStyle = '#ffe59a'; g.fillRect(-32, 24, 20, 18); g.fillRect(12, 24, 20, 18); g.fillStyle = '#6b3f30'; g.fillRect(-9, 40, 18, 32);
    },
    g => { // bumi
      sinar(g, 0, 0, 290, '#6fc3ffaa'); bola(g, 0, 0, 210, '#2674c4'); g.save(); g.clip();
      for (let k = 0; k < 9; k++) { const a = k ? acak(180, -180) : 0, b = k ? acak(180, -180) : 0; for (let i = 0; i < 18; i++) bola(g, a + acak(45, -45), b + acak(30, -30), acak(24, 6), i % 4 ? '#4ca564' : '#c9b97a'); }
      g.fillStyle = '#ffffff55'; for (let i = 0; i < 40; i++) { g.beginPath(); g.ellipse(acak(210, -210), acak(210, -210), acak(55, 12), acak(9, 3), -.2, 0, T); g.fill(); }
      sinar(g, 180, 110, 300, '#000c'); titik(g, 90, () => [acak(200, 60), acak(160, -60)], ['#ffd873']); g.restore();
      sinar(g, 0, 0, 9, '#ff8fb3');
    },
    g => { // bumi & bulan
      orbit(g, 0, 0, 260, 150); bola(g, 225, -76, 24, '#c9c9d2'); [[218,-82,6],[232,-70,4]].forEach(([a,b,r]) => bola(g, a, b, r, '#9595a0'));
      g.strokeStyle = '#dde'; g.lineWidth = 2; for (let i = 0; i < 7; i++) { const a = acak(380, -380), b = acak(300, -300); g.strokeRect(a, b, 6, 6); g.strokeRect(a - 13, b + 1, 11, 4); g.strokeRect(a + 8, b + 1, 11, 4); }
    },
    g => { // tata surya
      const mx = -130; sinar(g, mx, 0, 100, '#ffd45c'); bola(g, mx, 0, 26, '#fff3b0');
      [[55,'#b9b9c2',4],[90,'#e8b56b',7],[130,'#2f9fff',8],[180,'#d0603a',6],[260,'#d9a877',17],[330,'#e3c68f',14],[390,'#8fd6de',10],[450,'#4f6fe0',10]].forEach(([R, w, r], i) => {
        orbit(g, mx, 0, R, R * .45); const a = i === 2 ? 0 : acak(T), u = mx + Math.cos(a) * R, v = Math.sin(a) * R * .45; bola(g, u, v, r, w); if (i === 5) orbit(g, u, v, 27, 9); });
      titik(g, 500, () => { const a = acak(T), r = acak(228, 205); return [mx + Math.cos(a) * r, Math.sin(a) * r * .45]; }, ['#a99']);
    },
    g => { // bintang tetangga & nebula
      [['#ff5fa855',-190,-120],['#35c6ff44',210,90],['#7a5cff55',80,-200]].forEach(([w,a,b]) => sinar(g, a, b, 220, w));
      titik(g, 650, sebar(480), ['#fff', '#ffe0a0', '#a8d0ff']);
      for (let i = 0; i < 26; i++) { const [a, b] = sebar(430)(); sinar(g, a, b, acak(16, 6), '#fff'); }
    },
    g => galaksi(g, -100, 35, 390, -.35), // bima sakti
    g => { galaksi(g, 0, 0, 34, .4); for (let i = 0; i < 24; i++) { const [a, b] = sebar(450)(); if (Math.hypot(a, b) > 80) galaksi(g, a, b, acak(52, 16), acak(3), acak(.9, .3)); } },
    g => { // jaring kosmik
      const n = [[0, 0], ...Array.from({ length: 90 }, sebar(500))];
      n.forEach(([a, b]) => { [...n].sort((u, v) => Math.hypot(u[0]-a, u[1]-b) - Math.hypot(v[0]-a, v[1]-b)).slice(1, 4).forEach(([c, d]) => {
        g.strokeStyle = '#9a7bff55'; g.lineWidth = 2; g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a+c)/2 + acak(30,-30), (b+d)/2 + acak(30,-30), c, d); g.stroke();
        titik(g, 14, () => { const k = acak(); return [a + (c-a)*k + acak(9,-9), b + (d-b)*k + acak(9,-9)]; }, ['#d8c8ff', '#ffb6d5']); }); sinar(g, a, b, 16, '#fff'); });
    },
    g => { // semesta-semesta lain
      for (let i = 0; i < 70; i++) { const [a, b] = i ? sebar(470)() : [0, 0], r = i ? acak(48, 12) : 62, w = ['#8a7bff', '#ff6fa8', '#4fc8f0', '#ffd45c'][i % 4];
        sinar(g, a, b, r * 1.7, w + '44'); orbit(g, a, b, r, r); titik(g, r * 3, () => { const [c, d] = sebar(r)(); return [a + c, b + d]; }, ['#fff', w]); sinar(g, a - r * .4, b - r * .4, r * .35, '#ffffffaa'); }
    },
    g => { // di ujungnya: semuanya ternyata berbentuk hati
      const hati = k => i => { const t = acak(T), s = k * (i % 3 ? 1 : Math.sqrt(acak())); return [16 * Math.sin(t) ** 3 * s + acak(7,-7), -(13*Math.cos(t) - 5*Math.cos(2*t) - 2*Math.cos(3*t) - Math.cos(4*t)) * s + acak(7,-7)]; };
      sinar(g, 0, 0, 420, '#ff6fa844'); titik(g, 2600, hati(21), ['#fff', '#ff9ccb', '#c9a6ff']); sinar(g, 0, 0, 40, '#fff3c4');
    },
  ].map(f => { const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'); g.translate(512, 512); f(g); const m = g.createRadialGradient(0, 0, 300, 0, 0, 512); m.addColorStop(0, '#000'); m.addColorStop(1, '#0000'); g.globalCompositeOperation = 'destination-in'; g.fillStyle = m; g.fillRect(-512, -512, 1024, 1024); return c; });
  const kata = ['darii rumah kecill inii..', 'kee seluruhh bumii', 'lewatin bulann', 'lewatin semuaa planet', 'lebihh jauhh darii bintangg', 'lebihh luass darii bima saktii', 'melewatii ribuann galaksii', 'sampaii ujungg semestaa..', 'bahkann lewatin semestaa semestaa lainn', 'teruss tidakk adaa batasnyaa, karnaa memangg sebesarr ituu sayangkuu kepadamuu.'];
  const bintang = Array.from({ length: 280 }, () => ({ a: acak(T), r: acak(), v: acak(1, .3) }));
  const akhir = lapis.length - 1, lama = 48;
  let tahap = -1;
  (function gambar(n) {
    if (!o.isConnected) return;
    const t = Math.max(0, n - mulai) / 1000, u = Math.min(1, t / lama), z = akhir * (u * .6 + u * u * (3 - 2 * u) * .4);
    x.fillStyle = '#060515'; x.fillRect(0, 0, 854, 480);
    for (const b of bintang) { // bintang tersedot ke tengah = kita terus menjauh, bahkan setelah berhenti
      const r = ((b.r - t * .045 * b.v) % 1 + 1) % 1, d = 8 + r * r * 500, c = Math.cos(b.a), s = Math.sin(b.a);
      x.strokeStyle = '#fff'; x.globalAlpha = Math.min(1, r * 2) * b.v; x.lineWidth = b.v * 1.6; x.beginPath();
      x.moveTo(427 + c * d, 240 + s * d); x.lineTo(427 + c * (d + 1 + r * 14 * (1 - u * .7)), 240 + s * (d + 1 + r * 14 * (1 - u * .7))); x.stroke();
    }
    for (let i = akhir; i >= 0; i--) {
      const d = z - i, a = Math.max(0, Math.min(1, d < 0 ? 1 + d * 1.1 : 1.7 - d));
      if (!a) continue;
      const s = 1024 * .62 * 8 ** -d * (i === akhir ? 1 + Math.sin(t * 2) * .012 : 1) * (i === 0 ? 1 + Math.max(0, 1 - z) : 1);
      x.globalAlpha = a; x.drawImage(lapis[i], 427 - s / 2, 240 - s / 2, s, s);
    }
    x.globalAlpha = 1;
    for (let i = 0; i < 90; i++) { // debu bintang berlapis di depan, ikut tersedot
      const r = ((i * .618 - t * (.07 + (i % 5) * .012)) % 1 + 1) % 1, a = i * 2.4 + t * .03, d = 30 + r * r * 560;
      x.globalAlpha = Math.min(.9, r * 1.6) * (.6 + .4 * Math.sin(t * 3 + i));
      bola(x, 427 + Math.cos(a) * d, 240 + Math.sin(a) * d, .6 + r * 2.4, ['#fff', '#ffb6d5', '#9fd8ff', '#ffe59a', '#c9a6ff'][i % 5]);
    }
    for (let i = 0; i < 3; i++) { // bintang jatuh
      const f = (t * .28 + i * .37) % 1; if (f > .3) continue;
      const a = 120 + i * 270 + f * 700, b = 40 + i * 70 + f * 260;
      x.globalAlpha = 1 - f / .3; x.strokeStyle = '#fff'; x.lineWidth = 2; x.beginPath(); x.moveTo(a, b); x.lineTo(a - 60, b - 22); x.stroke();
    }
    x.globalAlpha = .85; x.fillStyle = '#fff'; x.font = '600 17px Quicksand, sans-serif'; x.textAlign = 'center';
    x.fillText(u < 1 ? 'sejauhh ' + Math.round(10 ** (z * 2.4)).toLocaleString('id-ID') + ' km darii rumah' : 'sejauhh ∞ … sebesarr itulahh', 427, 34);
    x.globalAlpha = 1;
    const k = Math.min(akhir, Math.round(z));
    if (k !== tahap) { tahap = k; p.textContent = kata[k]; p.animate([{ opacity: 0, filter: 'blur(8px)' }, { opacity: 1, filter: 'blur(0)' }], 900); if (k % 2) SFX.surat(); }
    requestAnimationFrame(gambar);
  })(mulai);
  SFX.buka();
  o.querySelector('button').onclick = () => { o.classList.add('pergi'); setTimeout(() => o.remove(), 900); };
};

