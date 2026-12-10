/* app.js – Vattnets väg. Vatten som lösningsmedel och transportör i mark, växter
   och människokroppen (Lgr22 KE.7-9.1.3). Allt ritas i kod, ingen bildfil och
   ingen talsyntes – bara förinspelade mp3-filer via window.__rost. */
(function () {
'use strict';
const D = window.VV;
const $ = (s) => document.querySelector(s);

const S = { niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0, klar: false, ljud: true, ratt: false };

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}
function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- canvas ---------- */
let duk, ctx, scen;
function layout() {
  if (!scen) return;
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita(r.width, r.height);
}

function rita(w, h) {
  ctx.clearRect(0, 0, w, h);
  const typ = D.nivaer[S.niva].scen;
  if (typ === 'glas') ritaGlas(w, h);
  else if (typ === 'mark') ritaMark(w, h);
  else ritaKropp(w, h);
}

function ritaGlas(w, h) {
  const vatten = '#CFE7F1', glas = '#FFFFFF', kant = '#9FB9C4';
  const bw = Math.min(w * 0.52, 300), bh = Math.min(h * 0.78, 300);
  const x = (w - bw) / 2, y = (h - bh) / 2;
  ctx.fillStyle = glas; ctx.strokeStyle = kant; ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + bw * 0.06, y + bh);
  ctx.lineTo(x + bw * 0.94, y + bh); ctx.lineTo(x + bw, y);
  ctx.stroke();
  const yta = y + bh * 0.30;
  ctx.fillStyle = vatten;
  ctx.beginPath();
  ctx.moveTo(x + bw * 0.045, yta);
  ctx.quadraticCurveTo(x + bw * 0.5, yta - 8, x + bw * 0.955, yta);
  ctx.lineTo(x + bw * 0.94, y + bh);
  ctx.lineTo(x + bw * 0.06, y + bh);
  ctx.closePath(); ctx.fill();

  if (S.ratt) {
    /* löst: partiklar spridda i hela vattnet */
    ctx.fillStyle = 'rgba(47,110,98,.55)';
    for (let k = 0; k < 46; k += 1) {
      const px = x + bw * (0.12 + 0.76 * ((k * 37) % 100) / 100);
      const py = yta + 14 + (y + bh - yta - 24) * ((k * 53) % 100) / 100;
      ctx.beginPath(); ctx.arc(px, py, 2.6, 0, Math.PI * 2); ctx.fill();
    }
  } else {
    /* ämnet ligger i en hög på botten innan det löst sig */
    ctx.fillStyle = '#E4D6B8';
    ctx.beginPath();
    ctx.ellipse(x + bw / 2, y + bh - 16, bw * 0.22, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  /* vattendroppe ovanför glaset */
  ctx.fillStyle = '#7FB6CF';
  ctx.beginPath();
  ctx.moveTo(x + bw * 0.5, y - 46);
  ctx.quadraticCurveTo(x + bw * 0.5 + 14, y - 22, x + bw * 0.5, y - 12);
  ctx.quadraticCurveTo(x + bw * 0.5 - 14, y - 22, x + bw * 0.5, y - 46);
  ctx.fill();
}

function ritaMark(w, h) {
  const mark = '#C9B18C', mork = '#A98F6B', himmel = '#EAF4F8';
  const jord = h * 0.62;
  ctx.fillStyle = himmel; ctx.fillRect(0, 0, w, jord);
  ctx.fillStyle = mark; ctx.fillRect(0, jord, w, h - jord);
  ctx.strokeStyle = mork; ctx.lineWidth = 2;
  for (let k = 1; k < 4; k += 1) {
    ctx.beginPath(); ctx.moveTo(0, jord + (h - jord) * k / 4);
    ctx.lineTo(w, jord + (h - jord) * k / 4); ctx.stroke();
  }
  /* regn */
  ctx.strokeStyle = '#7FB6CF'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let k = 0; k < 9; k += 1) {
    const rx = w * (0.08 + 0.84 * k / 8);
    ctx.beginPath(); ctx.moveTo(rx, 10 + (k % 3) * 12);
    ctx.lineTo(rx - 4, 34 + (k % 3) * 12); ctx.stroke();
  }
  /* växten */
  const cx = w / 2, fot = jord + 4;
  ctx.strokeStyle = '#4E7F45'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, fot); ctx.lineTo(cx, h * 0.16); ctx.stroke();
  ctx.fillStyle = '#6FA35A';
  [[-1, 0.34], [1, 0.46], [-1, 0.58]].forEach(function (p) {
    const ly = h * p[1];
    ctx.beginPath();
    ctx.ellipse(cx + p[0] * 40, ly, 40, 16, p[0] * 0.35, 0, Math.PI * 2);
    ctx.fill();
  });
  /* rötter */
  ctx.strokeStyle = '#8A6B45'; ctx.lineWidth = 4;
  for (let k = -2; k <= 2; k += 1) {
    if (!k) continue;
    ctx.beginPath(); ctx.moveTo(cx, fot);
    ctx.quadraticCurveTo(cx + k * 18, fot + 26, cx + k * 34, fot + 46); ctx.stroke();
  }
  /* vattendroppar i marken och uppåt i stjälken */
  ctx.fillStyle = '#4E9BC0';
  for (let k = 0; k < 14; k += 1) {
    const px = w * (0.1 + 0.8 * ((k * 41) % 100) / 100);
    const py = jord + 10 + (h - jord - 20) * ((k * 29) % 100) / 100;
    ctx.beginPath(); ctx.arc(px, py, 3.4, 0, Math.PI * 2); ctx.fill();
  }
  for (let k = 0; k < 3; k += 1) {
    ctx.beginPath();
    ctx.arc(cx + 1, h * (0.30 + k * 0.12), 4.2, 0, Math.PI * 2); ctx.fill();
  }
  /* pil uppåt */
  ctx.strokeStyle = '#2F6E62'; ctx.fillStyle = '#2F6E62'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(cx + 26, h * 0.42); ctx.lineTo(cx + 26, h * 0.20); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx + 26, h * 0.15); ctx.lineTo(cx + 18, h * 0.26);
  ctx.lineTo(cx + 34, h * 0.26); ctx.closePath(); ctx.fill();

  /* rätt svar: vattnet syns vandra uppåt och lämna bladet som ånga */
  if (S.ratt) {
    ctx.strokeStyle = 'rgba(43,110,140,.55)'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(cx, fot); ctx.lineTo(cx, h * 0.18); ctx.stroke();
    ctx.fillStyle = '#2B6E8C';
    [0.52, 0.40, 0.28].forEach(function (f, k) {
      ctx.beginPath(); ctx.arc(cx, h * f, 6 - k, 0, Math.PI * 2); ctx.fill();
    });
    ctx.strokeStyle = 'rgba(43,110,140,.6)'; ctx.lineWidth = 3;
    [-1, 0, 1].forEach(function (d) {
      ctx.beginPath();
      ctx.moveTo(cx + d * 30, h * 0.20);
      ctx.quadraticCurveTo(cx + d * 40, h * 0.12, cx + d * 34, h * 0.06);
      ctx.stroke();
    });
  }
}

function ritaKropp(w, h) {
  const kropp = '#F3E3D3', linje = '#C9A98F';
  const bw = Math.min(w * 0.34, 210), bh = h * 0.82;
  const x = w * 0.16, y = (h - bh) / 2;
  ctx.fillStyle = kropp; ctx.strokeStyle = linje; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(x + bw / 2, y + bh * 0.10, bw * 0.30, bh * 0.10, 0, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(x + bw * 0.10, y + bh * 0.20, bw * 0.80, bh * 0.62, 26);
  ctx.fill(); ctx.stroke();
  /* hjärta */
  const hx = x + bw * 0.52, hy = y + bh * 0.40;
  ctx.fillStyle = '#C9453D';
  ctx.beginPath();
  ctx.moveTo(hx, hy + 14);
  ctx.bezierCurveTo(hx - 26, hy - 6, hx - 10, hy - 24, hx, hy - 10);
  ctx.bezierCurveTo(hx + 10, hy - 24, hx + 26, hy - 6, hx, hy + 14);
  ctx.fill();
  /* njurar */
  ctx.fillStyle = '#8A5A33';
  [[-1, 0.62], [1, 0.62]].forEach(function (p) {
    const nx = x + bw * (0.5 + p[0] * 0.20), ny = y + bh * p[1];
    ctx.beginPath(); ctx.ellipse(nx, ny, 12, 18, 0, 0, Math.PI * 2); ctx.fill();
  });
  /* rätt svar: njurarna lyser och dropparna tar sig ut */
  if (S.ratt) {
    ctx.strokeStyle = 'rgba(43,110,140,.55)'; ctx.lineWidth = 4;
    [[-1, 0.62], [1, 0.62]].forEach(function (p) {
      const nx = x + bw * (0.5 + p[0] * 0.20), ny = y + bh * p[1];
      ctx.beginPath(); ctx.ellipse(nx, ny, 20, 27, 0, 0, Math.PI * 2); ctx.stroke();
    });
  }
  /* blodkärl: slinga från hjärtat till njurarna */
  ctx.strokeStyle = '#C9453D'; ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(hx, hy + 14); ctx.lineTo(hx, y + bh * 0.62);
  ctx.moveTo(hx - bw * 0.16, y + bh * 0.62); ctx.lineTo(hx + bw * 0.16, y + bh * 0.62);
  ctx.stroke();
  /* vattendroppar i blodet */
  ctx.fillStyle = '#4E9BC0';
  for (let k = 0; k < 5; k += 1) {
    ctx.beginPath(); ctx.arc(hx - 12 + k * 6, hy + 30 + (k % 2) * 16, 3.6, 0, Math.PI * 2); ctx.fill();
  }
  /* urin ut åt sidan */
  ctx.strokeStyle = '#E8B94A'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(x + bw * 0.70, y + bh * 0.62);
  ctx.quadraticCurveTo(x + bw * 0.92, y + bh * 0.70, x + bw * 0.95, y + bh * 0.86); ctx.stroke();
  ctx.fillStyle = '#E8B94A';
  ctx.beginPath(); ctx.arc(x + bw * 0.95, y + bh * 0.88, 6, 0, Math.PI * 2); ctx.fill();
  /* pil: blodet bär vatten */
  ctx.fillStyle = '#2F6E62';
  ctx.beginPath();
  ctx.moveTo(w * 0.86, h * 0.28); ctx.lineTo(w * 0.86, h * 0.56);
  ctx.lineTo(w * 0.90, h * 0.56); ctx.lineTo(w * 0.83, h * 0.66);
  ctx.lineTo(w * 0.76, h * 0.56); ctx.lineTo(w * 0.80, h * 0.56);
  ctx.lineTo(w * 0.80, h * 0.28); ctx.closePath(); ctx.fill();
}

/* ---------- spel ---------- */
function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

function visaPrickar() {
  const box = $('#prickar');
  box.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i || (k === S.i && S.klar)) i.className = 'gjord';
    else if (k === S.i) i.className = 'nu';
    box.appendChild(i);
  });
}

function startaBild(tyst) {
  const u = uppgift();
  S.fel = 0; S.klar = false; S.ratt = false;
  $('#fragText').textContent = u.q;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#nastarad').hidden = true;
  const kk = $('#kotte');
  kk.innerHTML = kotten('tanker');
  const rad = $('#svar');
  rad.innerHTML = '';
  const ordning = [0, 1, 2];
  u.svar.forEach(function (text, k) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'svar';
    b.dataset.k = String(k);
    b.textContent = text;
    b.addEventListener('click', function () { tryck(k, b); });
    rad.appendChild(b);
  });
  void ordning;
  visaPrickar();
  layout();
  if (!tyst) tala(u.q);
}

function startaNiva(nr, tyst) {
  S.niva = nr; S.i = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(tyst);
  if (!tyst) tala(niva().intro);
}

function tryck(k, b) {
  if (S.klar) return;
  const u = uppgift();
  if (k === u.ratt) {
    S.klar = true; S.ratt = true;
    if (S.fel === 0) {
      S.stjarnor[S.niva] += 1;
      $('#stjarnText').textContent = S.stjarnor[S.niva];
    }
    b.classList.add('ratt');
    $('#svarText').textContent = u.bra;
    $('#svarText').className = 'ratt';
    const kk = $('#kotte');
    kk.innerHTML = kotten('firar'); kk.className = 'hopp';
    tala(u.bra);
    skicka('round_done', Math.round(((S.niva * 5 + S.i + 1) / D.ANTAL) * 100));
    visaPrickar();
    layout();
    visaNasta();
    return;
  }
  S.fel += 1;
  b.classList.add('felval');
  setTimeout(function () { b.classList.remove('felval'); }, 600);
  if (S.fel === 1) {
    $('#svarText').textContent = niva().fel1;
    $('#svarText').className = '';
    tala(niva().fel1);
    return;
  }
  S.klar = true;
  $('#svarText').textContent = u.fel2;
  $('#svarText').className = '';
  tala(u.fel2);
  skicka('hint');
  Array.prototype.forEach.call(document.querySelectorAll('.svar'), function (x) { x.disabled = true; });
  const ratt = document.querySelector('.svar[data-k="' + u.ratt + '"]');
  if (ratt) ratt.classList.add('pulse');
  visaPrickar();
  layout();
  visaNasta();
}

/* Nästa: rösten får läsa klart förklaringen tills eleven trycker. Ingen klocka går vidare. */
function visaNasta() {
  $('#nastarad').hidden = false;
  $('#nasta').scrollIntoView({ block: 'nearest' });
}

function stegaVidare() {
  S.i += 1;
  if (S.i >= niva().uppgifter.length) return klartNiva();
  startaBild();
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' + D.ANTAL + ' stjärnor';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

function init() {
  duk = $('#duk'); ctx = duk.getContext('2d'); scen = $('#scen');
  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', starta);
  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { if (window.__rostStopp) window.__rostStopp(); skicka('sound_off'); }
  });
  $('#nasta').addEventListener('click', function () { if (S.klar) stegaVidare(); });
  $('#rutaKnapp').addEventListener('click', function () {
    const sista = S.niva === D.nivaer.length - 1;
    if (sista) {
      S.stjarnor = [0, 0, 0];
      startaNiva(0);
    } else {
      startaNiva(S.niva + 1);
    }
  });
  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length);
  });
  window.addEventListener('resize', layout);
  window.__game = { S: S, startaNiva: startaNiva, tryck: tryck, niva: niva, uppgift: uppgift, layout: layout };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();
}
document.addEventListener('DOMContentLoaded', init);
})();
