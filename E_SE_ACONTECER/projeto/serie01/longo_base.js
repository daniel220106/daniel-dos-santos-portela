// Vídeo longo do Caio: base de desenho que funciona deitado (MODO 'h', 1920x1080) e em pé (MODO 'v', 1080x1920, Shorts).
// Depende de ../video06/bonecos.js e personagens.js. W, H e MODO são definidos pela página antes de desenhar.
let W = 1920, H = 1080, MODO = 'h';
const TR = '#2a2230';
const P = (h, v) => (MODO === 'h' ? h : v);
const X = f => P(150 + f * 1620, 70 + f * 940);          // fração horizontal -> x
const CHAO = () => P(1000, 1720);                         // linha do chão
const KB = () => P(1.0, 1.3);                             // escala base dos bonecos

ELENCO.comprador = { pele: '#d9a07a', cabelo: '#3b2a20', estiloCabelo: 'careca', moletom: '#4f6d8a', calca: '#2d3142', tenis: '#222', bochecha: '#d98a72', camisa: true, gravata: '#4f6d8a' };
ELENCO.jorge = { pele: '#8a5a3c', cabelo: '#cfc8c0', estiloCabelo: 'careca', bigode: true, moletom: '#c9a227', calca: '#3a3a44', tenis: '#4a3426', bochecha: '#9b5c44' };
ELENCO.senhor = { pele: '#e8c2a0', cabelo: '#bdb6ae', estiloCabelo: 'careca', moletom: '#7a8f5a', calca: '#4a4a52', tenis: '#4a3426', bochecha: '#e29a86', camisa: true, gravata: '#7a8f5a' };
ELENCO.primo = { pele: '#f0cfb0', cabelo: '#3b2a20', estiloCabelo: 'topete', oculos: 'redondo', moletom: '#3a7bd5', calca: '#2c2c34', tenis: '#fff', bochecha: '#f0a08c', camiseta: true, estampa: '</>' };
ELENCO.motoboy = { pele: '#a86b4a', cabelo: '#17110e', estiloCabelo: 'careca', moletom: '#222', calca: '#2c2c34', tenis: '#111', bochecha: '#a5563f' };

const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(1 - x, 3);
const pop = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 0.25 * Math.sin(x * Math.PI) * (1 - x) + (ease(x) - 1);
function caixa(c, x, y, w, h, cor, r = 18, lw = 6) { c.fillStyle = cor; c.strokeStyle = TR; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); if (lw) c.stroke(); }
function txt(c, t, x, y, tam, cor = TR, peso = 700, fam = 'Oswald', al = 'center') { c.fillStyle = cor; c.font = `${peso} ${tam}px ${fam}`; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(t, x, y); c.textAlign = 'left'; c.textBaseline = 'alphabetic'; }
function radial(c, c1, c2) { const g = c.createRadialGradient(W / 2, H * 0.45, 50, W / 2, H * 0.45, Math.max(W, H) * 0.75); g.addColorStop(0, c1); g.addColorStop(1, c2); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function raios(c, t, cor) { c.save(); c.translate(W / 2, H * 0.45); c.rotate(t * 0.15); c.fillStyle = cor; for (let i = 0; i < 16; i++) { c.rotate(Math.PI / 8); c.beginPath(); c.moveTo(0, 0); c.lineTo(2200, -240); c.lineTo(2200, 240); c.fill(); } c.restore(); }
function palavraT(F, raiz) { const p = F.palavras.find(w => w.t.toLowerCase().startsWith(raiz)); return p ? p.a : null; }
const naPalavra = (F, raiz, t, d = 0.32) => { if (!raiz) return pop(0.6); const tp = palavraT(F, raiz); return tp === null ? 0 : pop((t - tp + 0.08) / d); };
const depoisDe = (F, raiz, t) => { if (!raiz) return true; const tp = palavraT(F, raiz); return tp !== null && t > tp - 0.05; };
function brilhos(c, t, pts, a = 1) { c.fillStyle = `rgba(255,255,255,${a})`; for (const [x, y] of pts) { const s = 18 + 7 * Math.sin(t * 6 + x); c.beginPath(); c.moveTo(x, y - s); c.lineTo(x + 5, y - 5); c.lineTo(x + s, y); c.lineTo(x + 5, y + 5); c.lineTo(x, y + s); c.lineTo(x - 5, y + 5); c.lineTo(x - s, y); c.lineTo(x - 5, y - 5); c.fill(); } }

// ---------- cenários ----------
function ceu(c, noite) {
  const g = c.createLinearGradient(0, 0, 0, CHAO()); if (noite) { g.addColorStop(0, '#1b2348'); g.addColorStop(1, '#3a4a7a'); } else { g.addColorStop(0, '#7cc6f0'); g.addColorStop(1, '#cfeefc'); }
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (noite) { c.fillStyle = '#fff6c8'; c.beginPath(); c.arc(W * 0.82, P(130, 300), 50, 0, 7); c.fill(); c.fillStyle = '#1b2348'; c.beginPath(); c.arc(W * 0.82 + 22, P(118, 288), 46, 0, 7); c.fill(); }
  else { c.fillStyle = '#fff'; for (const [fx, y, s] of [[0.1, P(130, 300), 1], [0.7, P(90, 220), 0.8], [0.45, P(200, 470), 0.6]]) { const x = fx * W; c.beginPath(); c.arc(x, y, 60 * s, 0, 7); c.arc(x + 70 * s, y - 20 * s, 75 * s, 0, 7); c.arc(x + 150 * s, y, 55 * s, 0, 7); c.fill(); } }
}
function rua(c, { noite = 0 } = {}) {
  ceu(c, noite);
  const cores = ['#f2b544', '#e8687a', '#6cc3a0', '#7d9be8', '#f08a4b', '#c98ad6', '#8fcf6a', '#e8a05c'];
  const base = CHAO() - P(120, 160); let x = -30, i = 0;
  while (x < W) {
    const w = 230, h = 260 + ((i * 53) % 80), y = base - h;
    caixa(c, x, y, w, h + 10, cores[i % cores.length], 0);
    c.fillStyle = noite ? '#ffe08a' : '#fdf3d8'; for (const jx of [30, 130]) { c.beginPath(); c.rect(x + jx, y + 40, 70, 64); c.fill(); c.strokeStyle = TR; c.lineWidth = 6; c.stroke(); }
    c.fillStyle = '#5b4636'; c.beginPath(); c.rect(x + 70, base - 140, 90, 140); c.fill(); c.stroke();
    x += w; i++;
  }
  c.strokeStyle = TR; c.lineWidth = 3; c.beginPath(); c.moveTo(0, base - 330); c.quadraticCurveTo(W / 2, base - 280, W, base - 340); c.stroke();
  c.fillStyle = '#c9c2b6'; c.fillRect(0, base, W, CHAO() - base + 20);
  c.fillStyle = '#6b6b73'; c.fillRect(0, CHAO() + 20, W, H);
  c.fillStyle = '#f5f5f5'; for (let x2 = 20; x2 < W; x2 += 200) c.fillRect(x2, CHAO() + P(50, 120), 110, 14);
  c.strokeStyle = TR; c.lineWidth = 6; c.beginPath(); c.moveTo(0, base); c.lineTo(W, base); c.moveTo(0, CHAO() + 20); c.lineTo(W, CHAO() + 20); c.stroke();
}
function garagem(c, abre = 1) {
  c.fillStyle = '#6f675e'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#8a8176'; for (let y = 0; y < CHAO(); y += 90) for (let x = (y / 90 % 2) * 60; x < W; x += 120) c.fillRect(x + 4, y + 4, 112, 82);
  c.fillStyle = '#4e4a45'; c.fillRect(0, CHAO() - 20, W, H); c.strokeStyle = TR; c.lineWidth = 6; c.beginPath(); c.moveTo(0, CHAO() - 20); c.lineTo(W, CHAO() - 20); c.stroke();
  caixa(c, W - 300, CHAO() - 200, 220, 160, '#b08a5a', 6, 5); caixa(c, W - 250, CHAO() - 320, 160, 120, '#c29c6a', 6, 5); caixa(c, 40, CHAO() - 170, 200, 130, '#a07c50', 6, 5);
  caixa(c, W - 420, P(260, 640), 330, 26, '#7a5236', 6, 5);
  if (abre < 1) { const h = (CHAO() - 20) * (1 - abre); c.fillStyle = '#9aa3ad'; c.fillRect(0, 0, W, h); c.strokeStyle = '#6d757e'; c.lineWidth = 5; for (let y = 30; y < h; y += 44) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.strokeStyle = TR; c.lineWidth = 8; c.beginPath(); c.moveTo(0, h); c.lineTo(W, h); c.stroke(); }
}
function interior(c, { parede = '#f3e3c3', piso = '#b98a5e', noite = 0, janela = true } = {}) {
  c.fillStyle = parede; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(0,0,0,0.05)'; for (let x = 0; x < W; x += 60) c.fillRect(x, 0, 28, CHAO());
  c.fillStyle = piso; c.fillRect(0, CHAO() - 20, W, H); c.strokeStyle = TR; c.lineWidth = 6; c.beginPath(); c.moveTo(0, CHAO() - 20); c.lineTo(W, CHAO() - 20); c.stroke();
  if (janela) { const jx = W * P(0.72, 0.62), jy = P(150, 560); caixa(c, jx, jy, 260, 220, noite ? '#22305c' : '#9fd8f5', 8, 8); c.strokeStyle = TR; c.lineWidth = 6; c.beginPath(); c.moveTo(jx + 130, jy); c.lineTo(jx + 130, jy + 220); c.moveTo(jx, jy + 110); c.lineTo(jx + 260, jy + 110); c.stroke(); }
  caixa(c, W * 0.06, P(170, 600), 170, 130, '#fff', 6, 6); c.fillStyle = '#e8687a'; c.beginPath(); c.arc(W * 0.06 + 85, P(235, 665), 38, 0, 7); c.fill();
  if (noite) { c.fillStyle = 'rgba(10,12,40,0.55)'; c.fillRect(0, 0, W, H); }
}
function feira(c, t) {
  ceu(c, 0);
  const base = CHAO() - 40;
  for (let i = 0, x = -40; x < W; i++, x += 380) {
    const cor = ['#e8414b', '#1d9a5b', '#3a7bd5', '#f2b544'][i % 4];
    c.strokeStyle = TR; c.lineWidth = 10; c.beginPath(); c.moveTo(x + 20, base); c.lineTo(x + 20, base - 380); c.moveTo(x + 340, base); c.lineTo(x + 340, base - 380); c.stroke();
    for (let k = 0; k < 6; k++) { c.fillStyle = k % 2 ? '#fff' : cor; c.beginPath(); c.moveTo(x + k * 60, base - 380); c.lineTo(x + k * 60 + 60, base - 380); c.lineTo(x + k * 60 + 60, base - 330); c.quadraticCurveTo(x + k * 60 + 30, base - 300, x + k * 60, base - 330); c.closePath(); c.fill(); c.stroke(); }
    caixa(c, x, base - 160, 360, 40, '#9b6b43', 6, 5);
  }
  c.fillStyle = '#c9c2b6'; c.fillRect(0, base, W, H);
}
function escuro(c) { radial(c, '#22264a', '#05060e'); c.fillStyle = 'rgba(150,170,255,0.12)'; c.beginPath(); c.moveTo(W * 0.7, 0); c.lineTo(W * 0.95, 0); c.lineTo(W * 0.75, H); c.lineTo(W * 0.35, H); c.fill(); }
const FUNDOS = { rua: c => rua(c), rua_noite: c => rua(c, { noite: 1 }), garagem: c => garagem(c), sala: c => interior(c), quarto_noite: c => interior(c, { parede: '#cfd6ec', noite: 1 }), feira: (c, t) => feira(c, t), escuro: c => escuro(c) };

// ---------- objetos (x, y = chão; s = escala) ----------
function bicicleta(c, x, y, s = 1, { suja = 0, furado = 0, brilho = 0, t = 0 } = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); const r = 95;
  [[-150, -r], [150, -r]].forEach(([rx, ry], i) => { c.strokeStyle = TR; c.lineWidth = 16; c.beginPath(); if (i === 1 && furado) c.ellipse(rx, ry + 10, r + 6, r - 10, 0, 0, 7); else c.arc(rx, ry, r, 0, 7); c.stroke(); c.strokeStyle = '#9aa0a8'; c.lineWidth = 3; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx + Math.cos(a) * (r - 10), ry + Math.sin(a) * (r - 10)); c.stroke(); } });
  const cor = suja > 0.5 ? '#8a5a3a' : '#e8414b'; c.strokeStyle = TR; c.lineWidth = 20; c.lineJoin = 'round'; c.lineCap = 'round';
  const q = () => { c.beginPath(); c.moveTo(-150, -r); c.lineTo(-40, -r); c.lineTo(80, -230); c.lineTo(-60, -230); c.lineTo(-40, -r); c.moveTo(-60, -230); c.lineTo(-150, -r); c.moveTo(80, -230); c.lineTo(150, -r); c.moveTo(80, -230); c.lineTo(95, -275); c.stroke(); };
  q(); c.strokeStyle = cor; c.lineWidth = 11; q(); c.strokeStyle = TR; c.lineWidth = 10; c.beginPath(); c.moveTo(70, -280); c.lineTo(125, -285); c.stroke(); caixa(c, -105, -268, 80, 24, '#2b2b33', 10, 4);
  if (suja) { c.fillStyle = `rgba(110,80,50,${0.55 * suja})`; for (let k = 0; k < 14; k++) { c.beginPath(); c.arc(-160 + (k * 53) % 320, -60 - (k * 37) % 190, 9 + (k % 3) * 5, 0, 7); c.fill(); } }
  if (brilho) brilhos(c, t, [[-90, -250], [120, -200], [0, -150]], brilho);
  c.restore();
}
function vitrola(c, x, y, s = 1, { suja = 1, t = 0 } = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  for (const px of [-190, 190]) caixa(c, px - 14, -70, 28, 70, '#5a3a22', 4, 5);
  caixa(c, -240, -300, 480, 240, '#8a5a34', 18, 7); caixa(c, -205, -270, 250, 180, '#6e4527', 10, 5);
  c.strokeStyle = 'rgba(30,20,12,0.6)'; c.lineWidth = 4; for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(-195, -250 + k * 28); c.lineTo(35, -250 + k * 28); c.stroke(); }
  for (const [kx, kr] of [[110, 26], [180, 22]]) { c.fillStyle = '#d9b46a'; c.strokeStyle = TR; c.lineWidth = 5; c.beginPath(); c.arc(kx, -180, kr, 0, 7); c.fill(); c.stroke(); }
  caixa(c, -255, -330, 510, 36, '#6e4527', 10, 6);
  c.fillStyle = '#1b1b22'; c.strokeStyle = TR; c.lineWidth = 5; c.beginPath(); c.ellipse(-40, -350, 170, 42, 0, 0, 7); c.fill(); c.stroke();
  c.fillStyle = '#e8414b'; c.beginPath(); c.ellipse(-40, -350, 40, 11, 0, 0, 7); c.fill();
  c.strokeStyle = '#c9c9d1'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(190, -360); c.lineTo(160, -400); c.lineTo(40, -360); c.stroke();
  if (suja) { c.fillStyle = `rgba(190,180,160,${0.55 * suja})`; for (let k = 0; k < 18; k++) { c.beginPath(); c.arc(-220 + (k * 71) % 440, -310 + (k * 43) % 240, 10 + (k % 3) * 6, 0, 7); c.fill(); } }
  else brilhos(c, t, [[-200, -300], [150, -250]], 0.9);
  c.restore();
}
function geladeira(c, x, y, s = 1, { borracha = 0, brilho = 0, t = 0, suja = 0 } = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  caixa(c, -130, -560, 260, 560, '#eef2f5', 24, 7); c.strokeStyle = TR; c.lineWidth = 6; c.beginPath(); c.moveTo(-130, -390); c.lineTo(130, -390); c.stroke();
  caixa(c, 90, -520, 16, 90, '#9aa3ad', 8, 4); caixa(c, 90, -360, 16, 130, '#9aa3ad', 8, 4);
  if (suja) { c.fillStyle = 'rgba(160,140,110,0.4)'; for (let k = 0; k < 10; k++) { c.beginPath(); c.arc(-100 + (k * 47) % 200, -500 + (k * 83) % 460, 12, 0, 7); c.fill(); } }
  if (borracha) { c.save(); c.globalAlpha = borracha; c.strokeStyle = '#e02f3c'; c.lineWidth = 10; c.setLineDash([22, 14]); c.strokeRect(-118, -380, 236, 365); c.restore(); }
  if (brilho) brilhos(c, t, [[-80, -480], [60, -200]], brilho);
  c.restore();
}
function patinete(c, x, y, s = 1, { brilho = 0, t = 0 } = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  for (const wx of [-190, 190]) { c.fillStyle = '#1b1b22'; c.beginPath(); c.arc(wx, -50, 50, 0, 7); c.fill(); c.fillStyle = '#9aa3ad'; c.beginPath(); c.arc(wx, -50, 18, 0, 7); c.fill(); }
  caixa(c, -200, -110, 340, 40, '#2b2b33', 14, 5);
  c.strokeStyle = TR; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(170, -80); c.lineTo(200, -520); c.stroke(); c.strokeStyle = '#3ac0d8'; c.lineWidth = 12; c.beginPath(); c.moveTo(170, -80); c.lineTo(200, -520); c.stroke();
  c.strokeStyle = TR; c.lineWidth = 18; c.beginPath(); c.moveTo(130, -520); c.lineTo(270, -520); c.stroke();
  if (brilho) brilhos(c, t, [[-100, -150], [210, -400]], brilho);
  c.restore();
}
function notebook(c, x, y, s = 1, { tela = 'lento', t = 0 } = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#9aa3ad'; c.strokeStyle = TR; c.lineWidth = 6; c.beginPath(); c.moveTo(-260, 0); c.lineTo(260, 0); c.lineTo(220, -40); c.lineTo(-220, -40); c.closePath(); c.fill(); c.stroke();
  caixa(c, -220, -340, 440, 300, '#2b2b33', 18, 6);
  c.fillStyle = tela === 'rapido' ? '#1d9a5b' : '#3a4a7a'; c.fillRect(-200, -322, 400, 262);
  if (tela === 'lento') { c.save(); c.translate(0, -190); c.rotate(t * 2); c.strokeStyle = '#fff'; c.lineWidth = 10; c.beginPath(); c.arc(0, 0, 46, 0, 4.4); c.stroke(); c.restore(); }
  else { txt(c, '✓ 20 s', 0, -190, 70, '#fff'); }
  c.restore();
}
function videogame(c, x, y, s = 1, { separado = 0 } = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  if (!separado) {
    caixa(c, -230, -260, 460, 260, '#c29c6a', 8, 6); c.fillStyle = '#a88350'; c.fillRect(-230, -260, 460, 40);
    caixa(c, -150, -330, 300, 90, '#1b1b22', 10, 5); caixa(c, 60, -360, 110, 60, '#444', 20, 4); caixa(c, -190, -300, 70, 90, '#3a7bd5', 6, 4);
  } else {
    const etq = (ex, ey, v) => { caixa(c, ex - 60, ey, 120, 54, '#ffd23a', 10, 4); txt(c, v, ex, ey + 28, 34, TR); };
    caixa(c, -360, -120, 260, 110, '#1b1b22', 12, 5); etq(-230, -200, 'R$ 250');
    for (const cx of [-10, 120]) { c.fillStyle = '#444'; c.strokeStyle = TR; c.lineWidth = 5; c.beginPath(); c.ellipse(cx, -50, 58, 34, 0, 0, 7); c.fill(); c.stroke(); } etq(55, -150, 'R$ 60');
    for (let k = 0; k < 6; k++) caixa(c, 210 + (k % 3) * 60, -150 + Math.floor(k / 3) * 75, 52, 70, ['#e8414b', '#3a7bd5', '#1d9a5b'][k % 3], 4, 4); etq(300, -230, 'R$ 25');
  }
  c.restore();
}
function fones(c, x, y, s = 1, { falso = 0 } = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  caixa(c, -300, -200, 600, 200, '#c29c6a', 8, 6);
  for (let k = 0; k < 10; k++) { const fx = -250 + (k % 5) * 125, fy = -170 + Math.floor(k / 5) * 80; c.strokeStyle = TR; c.lineWidth = 8; c.beginPath(); c.arc(fx, fy + 30, 30, Math.PI, 0); c.stroke(); c.fillStyle = falso ? '#b9b9c2' : '#fff'; for (const l of [-1, 1]) { c.beginPath(); c.ellipse(fx + l * 30, fy + 36, 12, 18, 0, 0, 7); c.fill(); c.stroke(); } }
  c.restore();
}
function moto(c, x, y, s = 1, { brilho = 0, t = 0, cor = '#d8323c' } = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  for (const wx of [-210, 220]) { c.fillStyle = '#1b1b22'; c.beginPath(); c.arc(wx, -95, 95, 0, 7); c.fill(); c.fillStyle = '#c9c9d1'; c.beginPath(); c.arc(wx, -95, 42, 0, 7); c.fill(); c.strokeStyle = TR; c.lineWidth = 6; c.stroke(); }
  c.strokeStyle = '#9aa3ad'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(220, -95); c.lineTo(160, -330); c.stroke();
  c.fillStyle = cor; c.strokeStyle = TR; c.lineWidth = 7; c.beginPath(); c.moveTo(-230, -220); c.lineTo(-60, -230); c.lineTo(40, -300); c.lineTo(150, -290); c.lineTo(120, -200); c.lineTo(-20, -150); c.lineTo(-200, -160); c.closePath(); c.fill(); c.stroke();
  caixa(c, -250, -265, 230, 44, '#1b1b22', 18, 5);
  caixa(c, -120, -190, 150, 90, '#6b6b73', 12, 5);
  c.strokeStyle = TR; c.lineWidth = 14; c.beginPath(); c.moveTo(130, -340); c.lineTo(200, -360); c.stroke();
  c.fillStyle = '#ffe9a0'; c.strokeStyle = TR; c.lineWidth = 5; c.beginPath(); c.arc(205, -300, 30, 0, 7); c.fill(); c.stroke();
  c.strokeStyle = '#9aa3ad'; c.lineWidth = 14; c.beginPath(); c.moveTo(-40, -110); c.lineTo(-300, -120); c.stroke();
  if (brilho) brilhos(c, t, [[-150, -280], [80, -260], [250, -150]], brilho);
  c.restore();
}
function dinheiro(c, x, y, s = 1, n = 5) {
  c.save(); c.translate(x, y); c.scale(s, s);
  for (let k = 0; k < n; k++) { caixa(c, -110 + k * 6, -60 - k * 18, 220, 100, '#7fd18b', 10, 4); c.fillStyle = '#1d6b42'; c.beginPath(); c.arc(k * 6, -10 - k * 18, 26, 0, 7); c.fill(); txt(c, 'R$', k * 6, -8 - k * 18, 26, '#7fd18b'); }
  c.restore();
}
function bolo(c, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  caixa(c, -220, -30, 440, 30, '#c9c9d1', 8, 5);
  for (let k = 0; k < 4; k++) { caixa(c, -200 + k * 100, -110, 90, 80, '#c98a4b', 8, 5); c.fillStyle = '#fff6e0'; c.fillRect(-196 + k * 100, -110, 82, 16); }
  c.restore();
}
const OBJ = { bicicleta, vitrola, geladeira, patinete, notebook, videogame, fones, moto, dinheiro, bolo };

// ---------- celular ----------
function celular(c, cx, cy, w, h, conteudo) {
  caixa(c, cx - w / 2 - 22, cy - h / 2 - 22, w + 44, h + 44, '#1b1b22', 56, 8);
  c.save(); c.beginPath(); c.roundRect(cx - w / 2, cy - h / 2, w, h, 38); c.clip();
  c.fillStyle = '#f2f3f5'; c.fillRect(cx - w / 2, cy - h / 2, w, h); conteudo(c, cx - w / 2, cy - h / 2, w, h);
  c.restore(); c.fillStyle = '#1b1b22'; c.beginPath(); c.roundRect(cx - 64, cy - h / 2 - 4, 128, 32, 16); c.fill();
}
function topoApp(c, x, y, w, titulo, cor = '#1877f2', sub) { c.fillStyle = cor; c.fillRect(x, y, w, 140); txt(c, titulo, x + w / 2, y + (sub ? 70 : 85), 44, '#fff', 700, 'Inter'); if (sub) txt(c, sub, x + w / 2, y + 115, 26, 'rgba(255,255,255,0.85)', 600, 'Inter'); }
function anuncio(c, x, y, w, { foto, titulo, preco, sub, corPreco = TR }) {
  const fh = w * 0.62;
  caixa(c, x + 26, y, w - 52, fh + 250, '#fff', 24, 4);
  c.save(); c.beginPath(); c.roundRect(x + 26, y, w - 52, fh, [24, 24, 0, 0]); c.clip(); foto(c, x + 26, y, w - 52, fh); c.restore();
  txt(c, preco, x + 60, y + fh + 70, w * 0.11, corPreco, 700, 'Oswald', 'left');
  txt(c, titulo, x + 60, y + fh + 150, w * 0.06, TR, 600, 'Inter', 'left');
  txt(c, sub, x + 60, y + fh + 205, w * 0.048, '#6b6b78', 600, 'Inter', 'left');
}
function balao(c, x, y, w, texto, direita, cor, k = 1, tam = 32) {
  if (k <= 0) return; c.save(); c.translate(direita ? x + w : x, y); c.scale(k, k);
  c.font = `600 ${tam}px Inter`; const lw = Math.min(w, c.measureText(texto).width + 56);
  caixa(c, direita ? -lw : 0, 0, lw, tam + 48, cor, 24, 3); txt(c, texto, direita ? -lw + 28 : 28, (tam + 48) / 2 + 2, tam, direita ? '#fff' : TR, 600, 'Inter', 'left'); c.restore();
}
const fotoCor = cor => (c, fx, fy, fw, fh) => { c.fillStyle = cor; c.fillRect(fx, fy, fw, fh); };
const fotoObj = (nome, cor, op = {}, k = 0.8) => (c, fx, fy, fw, fh) => { c.fillStyle = cor; c.fillRect(fx, fy, fw, fh); OBJ[nome](c, fx + fw / 2, fy + fh - 20, k * fw / 640, op); };

// Conteúdos de tela. Cada um: (c, x, y, w, h, t, F)
const TELAS = {
  anuncio: o => (c, x, y, w, h, t, F) => { topoApp(c, x, y, w, o.app || 'Marketplace'); anuncio(c, x, y + 170, w, o); },
  chat: o => (c, x, y, w, h, t, F) => { topoApp(c, x, y, w, o.titulo, o.cor || '#1877f2'); let yy = y + 180; for (const m of o.msgs) { const k = m.p === undefined ? pop(0.7) : naPalavra(F, m.p, t); balao(c, x + 24, yy, w - 48, m.t, m.eu, m.eu ? '#1877f2' : (m.cor || '#fff'), k, m.tam || 30); if (k > 0) yy += (m.tam || 30) + 70; } },
  extrato: o => (c, x, y, w, h, t, F) => { topoApp(c, x, y, w, 'Banco · Extrato', '#5b2f9e'); o.itens.forEach((it, i) => { const k = it.p === undefined ? 1 : naPalavra(F, it.p, t); if (k <= 0) return; const yy = y + 190 + i * 110; caixa(c, x + 24, yy, w - 48, 92, '#fff', 18, 3); txt(c, it.t, x + 50, yy + 46, 30, TR, 600, 'Inter', 'left'); txt(c, it.v, x + w - 50, yy + 46, 36, it.v.startsWith('+') ? '#1d9a5b' : '#e02f3c', 700, 'Oswald', 'right'); }); if (o.vazio && depoisDe(F, o.vazio, t)) { txt(c, 'Nenhum Pix recebido', x + w / 2, y + 260, 36, '#e02f3c', 700, 'Inter'); } },
  comprovante: o => (c, x, y, w, h, t, F) => { c.fillStyle = '#fff'; c.fillRect(x, y, w, h); txt(c, '✓', x + w / 2, y + 170, 110, '#1d9a5b'); txt(c, 'Pix enviado', x + w / 2, y + 290, 46, TR, 700, 'Inter'); txt(c, 'R$ 1.000,00', x + w / 2, y + 390, 80, TR, 700, 'Oswald'); txt(c, '12/12 · 15:42', x + w / 2, y + 480, 32, '#6b6b78', 600, 'Inter'); txt(c, 'Para: Caio', x + w / 2, y + 540, 32, '#6b6b78', 600, 'Inter');
    const k = naPalavra(F, o.falso, t); if (o.falso && k > 0) { c.save(); c.translate(x + w / 2, y + 420); c.rotate(-0.2); c.scale(k, k); c.strokeStyle = '#e02f3c'; c.lineWidth = 14; c.strokeRect(-230, -85, 460, 170); txt(c, 'FALSO', 0, 8, 120, '#e02f3c'); c.restore(); } },
  grupo: o => (c, x, y, w, h, t, F) => { topoApp(c, x, y, w, 'Vizinhas da Rua 🏠'.replace(' 🏠', ''), '#1d9a5b', '34 participantes'); let yy = y + 170; for (const m of o.msgs) { const k = m.p === undefined ? 1 : naPalavra(F, m.p, t); if (k <= 0) continue; c.fillStyle = m.cor || '#e8687a'; c.beginPath(); c.arc(x + 60, yy + 40, 26, 0, 7); c.fill(); balao(c, x + 100, yy, w - 130, m.t, false, '#fff', k, 28); yy += 98; } },
  estrelas: o => (c, x, y, w, h, t, F) => { topoApp(c, x, y, w, 'Avaliações'); const n = o.n; txt(c, '★★★★★', x + w / 2, y + 260, 90, '#f4b400'); txt(c, `${n} avaliações`, x + w / 2, y + 360, 44, TR, 700, 'Inter'); (o.msgs || []).forEach((m, i) => balao(c, x + 24, y + 440 + i * 100, w - 48, m, false, '#fff', 1, 28)); },
  ia: o => (c, x, y, w, h, t, F) => { c.fillStyle = '#fff'; c.fillRect(x, y, w, h); c.fillStyle = '#202123'; c.fillRect(x, y, w, 140); txt(c, 'Chat com IA', x + w / 2, y + 85, 42, '#fff', 700, 'Inter'); const kf = pop(0.7); c.save(); c.translate(x + w - 50, y + 180); c.scale(kf, kf); caixa(c, -280, 0, 280, 220, '#e6dccb', 20, 4); vitrola(c, -140, 205, 0.42); c.restore(); const kr = naPalavra(F, o.p, t); if (kr > 0) { c.save(); c.translate(x + 30, y + 440); c.scale(kr, kr); caixa(c, 0, 0, w - 100, 250, '#f0f1f4', 24, 3); txt(c, 'Uma vitrola dessas', 26, 60, 34, TR, 600, 'Inter', 'left'); txt(c, 'pode valer até', 26, 110, 34, TR, 600, 'Inter', 'left'); txt(c, 'R$ 1.500', 26, 185, 70, '#1d9a5b', 700, 'Oswald', 'left'); c.restore(); } },
  discador: o => (c, x, y, w, h, t, F) => { c.fillStyle = '#fff'; c.fillRect(x, y, w, h); const ordem = ['asterisco', 'jogo', 'zero', 'seis'], simb = ['*', '#', '0', '6']; let dig = ''; ordem.forEach((r, i) => { if (depoisDe(F, r, t)) dig += simb[i]; }); const uj = F.palavras.filter(p => p.t.toLowerCase().startsWith('jogo')).pop(); if (uj && t > uj.a && dig.length === 4) dig += '#'; txt(c, dig || ' ', x + w / 2, y + 140, 100, TR); ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].forEach((tc, i) => { const cx = x + w / 2 + ((i % 3) - 1) * w * 0.27, cy = y + 300 + Math.floor(i / 3) * h * 0.15; const on = dig && dig[dig.length - 1] === tc; c.fillStyle = on ? '#1877f2' : '#e8eaee'; c.beginPath(); c.arc(cx, cy, w * 0.1, 0, 7); c.fill(); txt(c, tc, cx, cy + 4, w * 0.09, on ? '#fff' : TR, 600, 'Inter'); }); },
  consulta: o => (c, x, y, w, h, t, F) => { c.fillStyle = '#1f6f5c'; c.fillRect(x, y, w, 150); txt(c, 'Celular Legal', x + w / 2, y + 70, 44, '#fff', 700, 'Inter'); txt(c, 'Anatel · consulta de IMEI', x + w / 2, y + 118, 26, '#cfeee5', 600, 'Inter'); txt(c, 'IMEI 35 820 914 772 0', x + w / 2, y + 230, 32, '#6b6b78', 600, 'Inter'); const k = naPalavra(F, 'impedido', t, 0.25); if (k > 0) { c.save(); c.translate(x + w / 2, y + 420); c.rotate(-0.08); c.scale(k, k); c.strokeStyle = '#e02f3c'; c.lineWidth = 14; c.strokeRect(-w * 0.4, -90, w * 0.8, 180); txt(c, 'IMPEDIDO', 0, 8, w * 0.17, '#e02f3c'); c.restore(); } },
};

// ---------- legenda, interface, cartela ----------
function legenda(c, t, L) {
  const Pw = L.palavras; let wi = -1;
  for (let i = 0; i < Pw.length; i++) if (Pw[i].a <= t + 0.02) wi = i;
  if (wi < 0 || t > Pw[wi].b + 0.6) return;
  const bloco = L.blocos.find(b => b.includes(wi)); if (!bloco) return;
  const k = Math.min(1, (t - Pw[bloco[0]].a) / 0.12), ws = bloco.map(i => Pw[i].t.toUpperCase());
  let tam = P(82, 112); const max = P(1300, 960); c.font = `700 ${tam}px Oswald`;
  const larg = () => ws.reduce((a, w) => a + c.measureText(w).width, 0) + 26 * (ws.length - 1);
  while (larg() > max) { tam -= 4; c.font = `700 ${tam}px Oswald`; }
  c.save(); c.translate(W / 2, P(135, 420)); const s = 0.85 + 0.15 * k; c.scale(s, s);
  let x = -larg() / 2; c.textBaseline = 'middle'; c.lineJoin = 'round';
  ws.forEach((w, j) => { c.lineWidth = P(20, 24); c.strokeStyle = '#120d18'; c.strokeText(w, x, 0); c.fillStyle = bloco[j] === wi ? '#ffd23a' : '#fff'; c.fillText(w, x, 0); x += c.measureText(w).width + 26; });
  c.restore();
}
function interface_(c, saldo, dia) {
  const sx = W - P(275, 275), sy = P(30, 70);
  c.fillStyle = 'rgba(20,16,26,0.78)'; c.beginPath(); c.roundRect(sx, sy, 235, 58, 12); c.fill();
  c.fillStyle = '#ff4d5a'; c.beginPath(); c.arc(sx + 29, sy + 29, 9, 0, 7); c.fill();
  c.fillStyle = '#fff'; c.font = '600 30px Inter'; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillText('SIMULAÇÃO', sx + 50, sy + 30);
  if (saldo !== null) { const tx = typeof saldo === 'string' ? 'CAIO: ' + saldo : 'CAIO: R$ ' + saldo.toLocaleString('pt-BR'); c.font = '700 44px Oswald'; const w = c.measureText(tx).width + 50; c.fillStyle = '#ffd23a'; c.strokeStyle = '#120d18'; c.lineWidth = 6; c.beginPath(); c.roundRect(40, sy - 4, w, 70, 14); c.fill(); c.stroke(); c.fillStyle = '#120d18'; c.fillText(tx, 64, sy + 33); }
  if (dia) { c.fillStyle = 'rgba(255,255,255,0.95)'; c.font = '700 36px Oswald'; c.strokeStyle = '#120d18'; c.lineWidth = 8; c.strokeText(dia, 44, sy + 108); c.fillText(dia, 44, sy + 108); }
  c.textBaseline = 'alphabetic';
}
function cartela(c, t, cap) {
  const l = t - cap.a, k = pop(l / 0.4);
  radial(c, '#2b2350', '#0d0a1c'); raios(c, t, 'rgba(255,255,255,0.04)');
  c.save(); c.translate(W / 2, H * 0.44); c.scale(k, k);
  txt(c, cap.dia, 0, -60, P(210, 230), '#ffd23a'); txt(c, cap.titulo, 0, P(110, 130), P(80, 90), '#fff');
  c.restore();
  const n = parseInt(cap.dia.replace(/\D+/g, ' ').trim().split(' ').pop()) || 0;
  const bx = W / 2 - P(600, 420), bw = P(1200, 840), by = H * P(0.78, 0.72);
  caixa(c, bx, by, bw, 36, '#2f2a4a', 18, 4); caixa(c, bx, by, Math.max(36, bw * Math.min(1, ease(l / 1.2)) * n / 30), 36, '#ffd23a', 18, 0);
  txt(c, `${n} de 30 dias`, W / 2, by + 90, 40, '#d8d2e6', 600, 'Inter');
}
