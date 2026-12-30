const $ = s => document.querySelector(s), C = CONFIG;
document.querySelectorAll('.nama').forEach(e => e.textContent = C.nama);
$('#tanya').textContent = C.tanya;

let terbuka = false, mulai = false;
function hitung() {
  const sisa = Math.ceil(Math.max(0, new Date(C.target) - Date.now()) / 1000);
  const siap = !C.kunci || !sisa, d = siap ? 0 : sisa; // terbuka = 00 semua
  if (siap && !terbuka) SFX.buka();
  terbuka = siap;
  $('#judul').textContent = siap ? 'makasii yaa udah nunggu? yukk dipencett' : 'ditunggu, kalo udahh tanggalnya, yaa?';
  $('#gembok').textContent = siap ? '💌' : '🔒';
  $('#amplop').classList.toggle('siap', siap);
  $('#hitung').innerHTML = [[d/86400,'hari'],[d/3600%24,'jam'],[d/60%60,'menit'],[d%60,'detik']]
    .map(([n,l]) => `<div>${String(n|0).padStart(2, '0')}<small>${l}</small></div>`).join('');
}
hitung(); setInterval(hitung, 1000);

// bunga memenuhi layar (lapisan rapat, pergantian halaman tertutup)
function ramai() {
  let h = '<div></div>';
  const bunga = (x, y, i, ukuran) => {
    const [f, k] = RAGAM[i % RAGAM.length];
    h += `<svg viewBox="-44 -44 88 88" style="left:${x}%;top:${y}%;width:${ukuran}px;height:${ukuran}px;animation-delay:${Math.random()*.4}s"><g transform="rotate(${Math.random()*360})">${i%2 ? daunSatu(0) + daunSatu(140) : ''}${f(k)}</g></svg>`;
  };
  for (let i = 0; i < 63; i++) bunga((i % 9) * 12.5 + Math.random()*4 - 2, (i / 9 | 0) * 16.7 + Math.random()*4 - 2, i * 5, 175);
  for (let i = 0; i < 30; i++) bunga(Math.random()*100, Math.random()*100, i, 110 + Math.random()*60);
  $('#ramai').innerHTML = h;
  setTimeout(() => $('#ramai').innerHTML = '', 3800);
}
$('#amplop').onclick = e => {
  const el = e.currentTarget;
  if (!terbuka) { SFX.kunci(); el.classList.add('goyang'); setTimeout(() => el.classList.remove('goyang'), 400); return; }
  if (mulai) return;
  mulai = true; SFX.buka(); ramai(); putar(0);
  setTimeout(() => {
    $('#tunggu').hidden = true; $('main').hidden = false; document.body.classList.add('buka');
    geser(0); gambarBuket($('#buket')); kupuKupu();
  }, 1700);
};

const no = $('#tidak');
// geser halaman
const hal = [...document.querySelectorAll('#rel section')];
let p = 0;
function geser(i) {
  no.hidden = Math.max(0, Math.min(hal.length - 1, i)) !== hal.length - 1 || $('#tanya').textContent === C.jawab;
  p = Math.max(0, Math.min(hal.length - 1, i));
  $('#rel').style.transform = `translate3d(${-p * 100}vw,0,0)`;
  hal.forEach((s, j) => { s.classList.toggle('kini', j === p); s.inert = j !== p; });
  $('#kiri').disabled = !p; $('#kanan').disabled = p === hal.length - 1;
}
$('#kiri').onclick = () => geser(p - 1);
$('#kanan').onclick = () => geser(p + 1);
$('#love').onclick = () => {
  if ($('#panel').classList.toggle('tampil')) { gambarBuket($('#buket2')); SFX.kupu(); }
};

// playlist
const a = $('#audio'), lagu = [...C.playlist];
let n = 0;
function daftar() {
  document.querySelectorAll('.lagu-list').forEach(ol => ol.replaceChildren(...lagu.map((l, i) => {
    const li = document.createElement('li');
    li.textContent = l.judul; li.className = i === n ? 'aktif' : ''; li.onclick = () => putar(i);
    return li;
  })));
}
function putar(i) {
  if (!lagu.length) return;
  n = (i + lagu.length) % lagu.length;
  a.src = lagu[n].file; $('#lagu').textContent = lagu[n].judul; daftar();
  a.play().catch(() => {});
}
$('#play').onclick = () => a.paused ? (a.src ? a.play().catch(() => {}) : putar(n)) : a.pause();
a.onplay = () => { document.body.classList.add('main'); $('#play').classList.add('jalan'); };
a.onpause = () => { document.body.classList.remove('main'); $('#play').classList.remove('jalan'); };
a.onended = () => putar(n + 1);
$('#next').onclick = () => putar(n + 1);
$('#prev').onclick = () => putar(n - 1);
daftar();

let k = 0;
$('#hati').onclick = () => { $('#alasan').textContent = C.alasan[k++ % C.alasan.length]; SFX.kupu(); };
for (const f of C.foto) {
  const fig = document.createElement('figure'), img = new Image(), c = document.createElement('figcaption');
  img.src = f.file; img.alt = c.textContent = f.teks;
  fig.append(img, c); $('#galeri').append(fig);
}
// tombol "nggak" kabur terus
function kabur(e) {
  e.preventDefault();
  if (!no.classList.contains('kabur')) {
    const r = no.getBoundingClientRect();
    document.body.append(no); no.classList.add('kabur');
    no.style.left = r.left + 'px'; no.style.top = r.top + 'px'; no.offsetWidth;
  }
  no.style.left = 16 + Math.random() * (innerWidth - no.offsetWidth - 32) + 'px';
  no.style.top = 60 + Math.random() * (innerHeight - 180) + 'px';
  SFX.klik();
}
['pointerenter','pointerdown','focus'].forEach(t => no.addEventListener(t, kabur));
$('#ya').onclick = e => { $('#tanya').textContent = C.jawab; $('#tanya').closest('section').classList.add('jadi'); e.target.hidden = true; no.hidden = true; SFX.buka(); pesta(); };

// panggilan ganti sendiri
let pg = 0, sibuk = false;
function ganti() {
  if (sibuk) return;
  sibuk = true; setTimeout(() => sibuk = false, 1800);
  const el = document.querySelectorAll('.panggil');
  el.forEach(e => e.classList.add('pudar'));
  setTimeout(() => { pg++; el.forEach(e => { e.textContent = C.panggilan[pg % C.panggilan.length]; e.classList.remove('pudar'); }); }, 900);
}
document.querySelectorAll('.panggil').forEach(e => e.textContent = C.panggilan[0]);
document.querySelectorAll('.panggil').forEach(e => e.onclick = ganti);

// kembang api tahun baru
const cv = $('#langit'), x = cv.getContext('2d');
let pt = [];
const ukur = () => { cv.width = innerWidth; cv.height = innerHeight; };
ukur(); addEventListener('resize', ukur);
// bentuk: bulat, hati, bintang, cincin ganda, spiral, dedalu
let urut = 0;
function api() {
  const px = 60 + Math.random() * (cv.width - 120), py = 50 + Math.random() * cv.height * .45;
  const w = ['#ffd27a','#ff8fb3','#c9a6ff','#fff3ee','#9fe3d0'][Math.random() * 5 | 0];
  const bentuk = urut++ % 6;
  for (let i = 0; i < 96; i++) {
    const t = i / 96 * 6.283;
    let v = 3, vx, vy;
    if (bentuk === 0) v = 1 + Math.random() * 3;
    if (bentuk === 2) v = 1.6 + 2 * Math.pow(Math.abs(Math.cos(t * 2.5)), 3);
    if (bentuk === 3) v = i % 2 ? 3.4 : 1.7;
    if (bentuk === 4) v = .5 + i / 28;
    vx = Math.cos(bentuk === 4 ? t * 3 : t) * v; vy = Math.sin(bentuk === 4 ? t * 3 : t) * v;
    if (bentuk === 1) { vx = Math.sin(t) ** 3 * 3.4; vy = -(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)) / 4.7; }
    pt.push({ x: px, y: py, vx, vy, u: bentuk === 5 ? 1.5 : 1, w, g: bentuk === 5 ? .045 : .022 });
  }
}
const pesta = () => { for (let i = 0; i < 20; i++) setTimeout(() => { api(); api(); SFX.api(); }, i * 220); };
setInterval(() => { if (document.body.classList.contains('buka') && !document.hidden) { api(); api(); if (Math.random() < .5) api(); SFX.api(); } }, 800);
(function gambar() {
  x.globalCompositeOperation = 'destination-out'; x.globalAlpha = .22; x.fillRect(0, 0, cv.width, cv.height);
  x.globalCompositeOperation = 'source-over';
  pt = pt.filter(o => o.u > 0);
  for (const o of pt) {
    o.x += o.vx; o.y += o.vy; o.vx *= .97; o.vy = o.vy * .97 + o.g; o.u -= .012;
    x.globalAlpha = Math.max(o.u, 0); x.fillStyle = o.w; x.fillRect(o.x, o.y, 2.6, 2.6);
  }
  requestAnimationFrame(gambar);
})();

// hari bersama, kupon, lampion
const LAMPION = `<svg viewBox="0 0 120 170"><defs><radialGradient id="lp" cx=".5" cy=".85" r=".9"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="#ffce6a"/><stop offset=".75" stop-color="#f5853a"/><stop offset="1" stop-color="#c94a2c"/></radialGradient></defs>
<path d="M60 4C22 4 6 22 8 52C11 92 26 122 34 152Q60 162 86 152C94 122 109 92 112 52C114 22 98 4 60 4Z" fill="url(#lp)"/>
<path d="M60 4C40 30 40 110 48 157M60 4C80 30 80 110 72 157" fill="none" stroke="#fff3" stroke-width="1.5"/>
<ellipse cx="60" cy="153" rx="26" ry="6" fill="#7a2a12"/><path d="M60 138C50 150 54 158 60 158S70 150 60 138" fill="#fff6b0"/></svg><span></span>`;
for (let i = 0; i < 6; i++) {
  const l = document.createElement('div');
  l.className = 'lampion latar'; l.innerHTML = LAMPION;
  l.style.left = i * 17 + 3 + '%'; l.style.animationDelay = -i * 3.7 + 's';
  document.body.append(l);
}
$('#hari').textContent = Math.max(0, Math.floor((Date.now() - new Date(C.jadian + 'T00:00:00')) / 864e5));
$('#terbang').onclick = () => {
  const l = document.createElement('div');
  l.className = 'lampion'; l.innerHTML = LAMPION; l.querySelector('span').textContent = $('#harapan').value.trim() || 'bareng terus';
  l.style.left = 25 + Math.random() * 50 + '%';
  document.body.append(l); setTimeout(() => l.remove(), 8000);
  $('#harapan').value = ''; SFX.buka();
};
const maju = $('#maju');
a.ontimeupdate = () => maju.value = a.currentTime / a.duration * 100 || 0;
maju.oninput = () => { if (a.duration) a.currentTime = maju.value / 100 * a.duration; };
for (let i = 0; i < 3; i++) document.body.insertAdjacentHTML('beforeend', `<i class="jatuh" style="top:${5+i*16}%;left:${45+i*20}%;animation-delay:${i*2.7}s"></i>`);

// pencet foto buat diperbesar
$('#galeri').addEventListener('click', e => {
  const img = e.target.closest('figure')?.querySelector('img');
  if (!img) return;
  const z = document.createElement('div');
  z.id = 'zoom'; z.append(img.cloneNode()); z.onclick = () => z.remove();
  document.body.append(z); SFX.surat();
});
