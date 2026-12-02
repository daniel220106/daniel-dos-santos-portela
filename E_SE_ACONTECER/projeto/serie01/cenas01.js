// Série 1, Parte 1: "O Caio do Marketplace". Cenas verticais 1080x1920 desenhadas em Canvas 2D.
// Cada cena recebe (c, t, l, F): t = tempo global, l = tempo desde o início da frase, F = dados da frase.
const W = 1080, H = 1920, TR = '#2a2230';
ELENCO.comprador = { pele: '#d9a07a', cabelo: '#3b2a20', estiloCabelo: 'careca', moletom: '#4f6d8a', calca: '#2d3142', tenis: '#222', bochecha: '#d98a72', camisa: true, gravata: '#4f6d8a', bigode: false };

const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(1 - x, 3);
const pop = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 0.25 * Math.sin(x * Math.PI) * (1 - x) + (ease(x) - 1);
function caixa(c, x, y, w, h, cor, r = 18, lw = 6) { c.fillStyle = cor; c.strokeStyle = TR; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); if (lw) c.stroke(); }
function txt(c, t, x, y, tam, cor = TR, peso = 700, fam = 'Oswald', al = 'center') { c.fillStyle = cor; c.font = `${peso} ${tam}px ${fam}`; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(t, x, y); c.textAlign = 'left'; c.textBaseline = 'alphabetic'; }
function radial(c, c1, c2) { const g = c.createRadialGradient(W / 2, H * 0.45, 50, W / 2, H * 0.45, 1300); g.addColorStop(0, c1); g.addColorStop(1, c2); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function raios(c, t, cor) { c.save(); c.translate(W / 2, H * 0.45); c.rotate(t * 0.15); c.fillStyle = cor; for (let i = 0; i < 16; i++) { c.rotate(Math.PI / 8); c.beginPath(); c.moveTo(0, 0); c.lineTo(1600, -180); c.lineTo(1600, 180); c.fill(); } c.restore(); }

function ceu(c, noite = 0) {
  const g = c.createLinearGradient(0, 0, 0, 1150);
  if (noite) { g.addColorStop(0, '#1b2348'); g.addColorStop(1, '#3a4a7a'); } else { g.addColorStop(0, '#7cc6f0'); g.addColorStop(1, '#cfeefc'); }
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (!noite) { c.fillStyle = '#fff'; for (const [x, y, s] of [[160, 300, 1], [820, 220, 0.8], [560, 470, 0.6]]) { c.beginPath(); c.arc(x, y, 60 * s, 0, 7); c.arc(x + 70 * s, y - 20 * s, 75 * s, 0, 7); c.arc(x + 150 * s, y, 55 * s, 0, 7); c.fill(); } }
}
function rua(c, { noite = 0, porta = -1 } = {}) {
  ceu(c, noite);
  const casas = [['#f2b544', 0, 230], ['#e8687a', 215, 250], ['#6cc3a0', 450, 210], ['#7d9be8', 650, 260], ['#f08a4b', 900, 240]];
  casas.forEach(([cor, x, h], i) => {
    const y = 1180 - h - 260;
    caixa(c, x, y, 230, h + 260, cor, 0);
    c.fillStyle = noite ? '#ffe08a' : '#fdf3d8'; for (const jx of [30, 130]) { c.beginPath(); c.rect(x + jx, y + 50, 70, 70); c.fill(); c.strokeStyle = TR; c.lineWidth = 6; c.stroke(); }
    c.fillStyle = i === porta ? '#2a1d14' : '#5b4636'; c.beginPath(); c.rect(x + 70, y + h + 110, 90, 150); c.fill(); c.stroke();
  });
  c.strokeStyle = TR; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 640); c.quadraticCurveTo(540, 700, 1080, 630); c.stroke();
  c.fillStyle = '#c9c2b6'; c.fillRect(0, 1180, W, 120);
  c.fillStyle = '#6b6b73'; c.fillRect(0, 1300, W, 620);
  c.fillStyle = '#f5f5f5'; for (let x = 20; x < W; x += 200) c.fillRect(x, 1640, 110, 16);
  c.strokeStyle = TR; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 1180); c.lineTo(W, 1180); c.moveTo(0, 1300); c.lineTo(W, 1300); c.stroke();
}

// Bicicleta: (x, y) = chão entre as rodas; suja 0..1; furado = pneu da frente murcho
function bicicleta(c, x, y, s = 1, { suja = 0, furado = 0, brilho = 0, t = 0 } = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const r = 95, rodas = [[-150, -r], [150, -r]];
  rodas.forEach(([rx, ry], i) => {
    c.strokeStyle = TR; c.lineWidth = 16;
    c.beginPath(); if (i === 1 && furado) c.ellipse(rx, ry + 10, r + 6, r - 10, 0, 0, 7); else c.arc(rx, ry, r, 0, 7); c.stroke();
    c.strokeStyle = '#9aa0a8'; c.lineWidth = 3; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx + Math.cos(a) * (r - 10), ry + Math.sin(a) * (r - 10)); c.stroke(); }
    c.fillStyle = TR; c.beginPath(); c.arc(rx, ry, 10, 0, 7); c.fill();
  });
  const cor = suja > 0.5 ? '#8a5a3a' : '#e8414b';
  c.strokeStyle = TR; c.lineWidth = 20; c.lineJoin = 'round'; c.lineCap = 'round';
  const quadro = () => { c.beginPath(); c.moveTo(-150, -r); c.lineTo(-40, -r); c.lineTo(80, -230); c.lineTo(-60, -230); c.lineTo(-40, -r); c.moveTo(-60, -230); c.lineTo(-150, -r); c.moveTo(80, -230); c.lineTo(150, -r); c.moveTo(80, -230); c.lineTo(95, -275); c.stroke(); };
  quadro(); c.strokeStyle = cor; c.lineWidth = 11; quadro();
  c.strokeStyle = TR; c.lineWidth = 10; c.beginPath(); c.moveTo(70, -280); c.lineTo(125, -285); c.stroke();
  caixa(c, -105, -268, 80, 24, '#2b2b33', 10, 4);
  if (suja) { c.fillStyle = `rgba(110,80,50,${0.55 * suja})`; for (let k = 0; k < 14; k++) { c.beginPath(); c.arc(-160 + (k * 53) % 320, -60 - (k * 37) % 190, 9 + (k % 3) * 5, 0, 7); c.fill(); } }
  if (brilho) { c.fillStyle = `rgba(255,255,255,${brilho})`; for (const [bx, by] of [[-90, -250], [120, -200], [0, -150], [-200, -60]]) { const k = 18 + 8 * Math.sin(t * 6 + bx); c.beginPath(); c.moveTo(bx, by - k); c.lineTo(bx + 5, by - 5); c.lineTo(bx + k, by); c.lineTo(bx + 5, by + 5); c.lineTo(bx, by + k); c.lineTo(bx - 5, by + 5); c.lineTo(bx - k, by); c.lineTo(bx - 5, by - 5); c.fill(); } }
  c.restore();
}

// Celular grande (tela do app). conteudo(c, x, y, w, h) desenha dentro da tela, já recortado.
function celular(c, cx, cy, w, h, conteudo) {
  caixa(c, cx - w / 2 - 24, cy - h / 2 - 24, w + 48, h + 48, '#1b1b22', 60, 8);
  c.save(); c.beginPath(); c.roundRect(cx - w / 2, cy - h / 2, w, h, 40); c.clip();
  c.fillStyle = '#f2f3f5'; c.fillRect(cx - w / 2, cy - h / 2, w, h);
  conteudo(c, cx - w / 2, cy - h / 2, w, h);
  c.restore();
  c.fillStyle = '#1b1b22'; c.beginPath(); c.roundRect(cx - 70, cy - h / 2 - 4, 140, 34, 17); c.fill();
}
function topoApp(c, x, y, w, titulo, cor = '#1877f2') { c.fillStyle = cor; c.fillRect(x, y, w, 150); txt(c, titulo, x + w / 2, y + 95, 50, '#fff', 700, 'Inter'); }
function anuncio(c, x, y, w, { foto, titulo, preco, sub, corPreco = TR }) {
  caixa(c, x + 30, y, w - 60, 700, '#fff', 26, 4);
  c.save(); c.beginPath(); c.roundRect(x + 30, y, w - 60, 430, [26, 26, 0, 0]); c.clip(); foto(c, x + 30, y, w - 60, 430); c.restore();
  txt(c, preco, x + 70, y + 500, 72, corPreco, 700, 'Oswald', 'left');
  txt(c, titulo, x + 70, y + 580, 40, TR, 600, 'Inter', 'left');
  txt(c, sub, x + 70, y + 640, 32, '#6b6b78', 600, 'Inter', 'left');
}

const CENAS = [
  // 0: apresentação na rua
  (c, t, l) => {
    rua(c);
    const acena = l < 2.4;
    boneco(c, 540, 1600, 1.45, { quem: 'caio', expr: l > 5.6 ? 'preocupado' : 'feliz', pose: acena ? 'aceno' : 'celular', telaCelular: '#9fb8c8', respiro: Math.sin(t * 2.2), olhar: acena ? [0, 0] : [-0.6, 0.4] });
    if (l > 5.6) { const k = ease((l - 5.6) / 0.3); c.save(); c.translate(800, 1050); c.rotate(0.12); c.scale(k, k); celular(c, 0, 0, 300, 520, (c, x, y, w, h) => { c.fillStyle = '#9fb8c8'; c.fillRect(x, y, w, h); c.strokeStyle = '#fff'; c.lineWidth = 4; for (let i = 0; i < 9; i++) { const a = i * 0.7; c.beginPath(); c.moveTo(x + w * 0.6, y + h * 0.35); c.lineTo(x + w * 0.6 + Math.cos(a) * 260, y + h * 0.35 + Math.sin(a) * 260); c.stroke(); } }); c.restore(); }
  },
  // 1: Marketplace à noite
  (c, t, l) => {
    radial(c, '#2d3a6b', '#10152b');
    const rol = 900 * (1 - ease(l / 2.2));
    celular(c, 540, 1130, 720, 1180, (c, x, y, w, h) => {
      topoApp(c, x, y, w, 'Marketplace');
      const y0 = y + 190 - rol;
      for (let k = -2; k < 0; k++) anuncio(c, x, y0 + k * 740, w, { foto: (c, fx, fy, fw, fh) => { c.fillStyle = ['#c9d6e8', '#e8d9c9'][k + 2]; c.fillRect(fx, fy, fw, fh); }, titulo: ['Sofá de 2 lugares', 'Ventilador'][k + 2], preco: ['R$ 350', 'R$ 60'][k + 2], sub: 'a 4 km' });
      anuncio(c, x, y0, w, { foto: (c, fx, fy, fw, fh) => { c.fillStyle = '#d9e4d2'; c.fillRect(fx, fy, fw, fh); bicicleta(c, fx + fw / 2, fy + fh - 40, 1.05, { suja: 1, furado: 1 }); }, titulo: 'Bicicleta aro 26', preco: 'R$ 80', sub: 'Pneu furado · a 2 km' });
    });
    if (l > 4.6) { const k = pop((l - 4.6) / 0.35); c.save(); c.translate(800, 1330); c.rotate(-0.15); c.scale(k, k); caixa(c, -170, -60, 340, 120, '#ff4d5a', 20, 6); txt(c, 'FURADO', 0, 4, 64, '#fff'); c.restore(); }
  },
  // 2: a ideia (close)
  (c, t, l) => {
    radial(c, '#ffe27a', '#f2a93b'); raios(c, t, 'rgba(255,255,255,0.18)');
    c.save(); c.translate(540, 1250); c.scale(2.6, 2.6); cabecaBoneco(c, ELENCO.caio, { expr: l < 0.5 ? 'normal' : 'convencido', olhar: [0.5, -0.4] }); c.restore();
    const k = pop((l - 0.3) / 0.4); if (k > 0) { c.save(); c.translate(540, 760); c.scale(k * 0.85, k * 0.85);
      c.fillStyle = '#fff6b0'; c.strokeStyle = TR; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, 110, 0, 7); c.fill(); c.stroke();
      caixa(c, -50, 100, 100, 70, '#b9b9c2', 12, 6);
      c.strokeStyle = '#ffd23a'; c.lineWidth = 12; c.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + t; c.beginPath(); c.moveTo(Math.cos(a) * 150, Math.sin(a) * 150); c.lineTo(Math.cos(a) * 200, Math.sin(a) * 200); c.stroke(); }
      c.restore(); }
  },
  // 3: Vó Cida na porta
  (c, t, l) => {
    rua(c, { porta: 2 });
    boneco(c, 640, 1560, 1.35, { quem: 'cida', expr: l > 1.5 ? 'bravo' : 'choque', pose: l > 1.5 ? 'bracos_cruzados' : 'maos_cabeca', boca: 0.5, olhar: [-1, 0.2], respiro: Math.sin(t * 2) });
    bicicleta(c, 250, 1700, 0.95, { suja: 1, furado: 1 });
    boneco(c, 130, 1640, 1.05, { quem: 'caio', expr: 'feliz', pose: 'lado', respiro: Math.sin(t * 2.3) });
  },
  // 4: Dudu chama de sucata
  (c, t, l, F) => {
    rua(c);
    bicicleta(c, 330, 1700, 0.95, { suja: 1, furado: 1 });
    boneco(c, 210, 1640, 1.1, { quem: 'caio', expr: 'preocupado', pose: 'lado', olhar: [1, 0], respiro: Math.sin(t * 2.3) });
    const riso = Math.abs(Math.sin(t * 9)) * 0.5;
    boneco(c, 820, 1600, 1.25, { quem: 'dudu', expr: 'feliz', pose: 'apontar', virado: true, boca: riso, inclinar: Math.sin(t * 9) * 0.04, respiro: Math.sin(t * 2) });
    const ts = palavraT(F, 'sucata'); if (ts !== null && t > ts - 0.05) { const k = pop((t - ts + 0.05) / 0.3); c.save(); c.translate(540, 820); c.rotate(-0.18); c.scale(k * 1.0, k * 1.0); c.strokeStyle = '#e02f3c'; c.lineWidth = 14; c.strokeRect(-300, -90, 600, 180); txt(c, 'SUCATA', 0, 8, 130, '#e02f3c'); c.restore(); }
  },
  // 5: conserto na garagem
  (c, t, l, F) => {
    c.fillStyle = '#9aa3ad'; c.fillRect(0, 0, W, H); c.fillStyle = '#c9ced4'; for (let y = 0; y < 1300; y += 90) for (let x = (y / 90 % 2) * 60; x < W; x += 120) c.fillRect(x + 4, y + 4, 112, 82);
    c.fillStyle = '#5f646c'; c.fillRect(0, 1300, W, 620); c.strokeStyle = TR; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 1300); c.lineTo(W, 1300); c.stroke();
    caixa(c, 60, 380, 300, 40, '#7a5236', 6, 5); for (const [x, h] of [[90, 160], [160, 120], [230, 180], [300, 140]]) { c.strokeStyle = TR; c.lineWidth = 12; c.beginPath(); c.moveTo(x, 420); c.lineTo(x, 420 + h); c.stroke(); }
    const fim = F.b - F.a, lim = ease((l - 0.6 * fim) / (0.35 * fim));
    bicicleta(c, 620, 1700, 1.25, { suja: 1 - lim, furado: l < 1.2 ? 1 : 0, brilho: lim, t });
    boneco(c, 220, 1640, 1.15, { quem: 'caio', expr: lim > 0.8 ? 'feliz' : 'normal', pose: 'aceno', respiro: Math.sin(t * 3), olhar: [1, 0.5] });
    [['quinze', '- R$ 15', 'PNEU', 760], ['cinco', '- R$ 5', 'SABÃO', 1000]].forEach(([p, v, o, y]) => { const tp = palavraT(F, p); if (tp !== null && t > tp - 0.1) { const k = pop((t - tp + 0.1) / 0.3); c.save(); c.translate(780, y); c.scale(k, k); caixa(c, -200, -80, 400, 160, '#fff', 22, 6); txt(c, v, 0, -20, 70, '#e02f3c'); txt(c, o, 0, 45, 34, '#6b6b78', 600, 'Inter'); c.restore(); } });
  },
  // 6: foto e anúncio
  (c, t, l, F) => {
    radial(c, '#ffd977', '#f08a24');
    const flash = Math.max(0, 1 - Math.abs(l - 0.9) / 0.25);
    celular(c, 540, 1130, 720, 1180, (c, x, y, w, h) => {
      topoApp(c, x, y, w, 'Novo anúncio');
      const tp = palavraT(F, 'anunciou'), pub = tp !== null && t > tp;
      anuncio(c, x, y + 190, w, { foto: (c, fx, fy, fw, fh) => { const g = c.createLinearGradient(0, fy, 0, fy + fh); g.addColorStop(0, '#8fd3ff'); g.addColorStop(1, '#fff1b8'); c.fillStyle = g; c.fillRect(fx, fy, fw, fh); c.fillStyle = '#ffd23a'; c.beginPath(); c.arc(fx + fw - 90, fy + 80, 50, 0, 7); c.fill(); bicicleta(c, fx + fw / 2, fy + fh - 40, 1.05, { brilho: 1, t }); }, titulo: 'Bike revisada, pronta pra rodar', preco: 'R$ 220', sub: 'Pneu novo · a 2 km', corPreco: '#1d9a5b' });
      caixa(c, x + 30, y + 940, w - 60, 130, pub ? '#1d9a5b' : '#1877f2', 26, 0); txt(c, pub ? '✓ PUBLICADO' : 'PUBLICAR', x + w / 2, y + 1005, 54, '#fff');
    });
    if (flash) { c.fillStyle = `rgba(255,255,255,${flash})`; c.fillRect(0, 0, W, H); }
  },
  // 7: doze mensagens
  (c, t, l, F) => {
    radial(c, '#2d3a6b', '#10152b');
    const msgs = ['Ainda tá disponível?', 'Aceita 180?', 'Passo aí agora!', 'Faz 200 no pix?', 'Tem como entregar?', 'Quero!', 'Reserva pra mim?', 'Aceita troca?', 'Último preço?', 'Tô indo aí', 'Ainda tem?', 'Fecho em 200!'];
    const n = Math.min(12, Math.floor(ease(l / (F.b - F.a - 0.4)) * 12.99));
    celular(c, 540, 1130, 720, 1180, (c, x, y, w, h) => {
      topoApp(c, x, y, w, 'Mensagens');
      for (let i = 0; i < n; i++) { const yy = y + 190 + (n - 1 - i) * 100; if (yy > y + h) continue; caixa(c, x + 30, yy, w - 60, 86, '#fff', 20, 3); c.fillStyle = ['#e8687a', '#6cc3a0', '#7d9be8', '#f2b544'][i % 4]; c.beginPath(); c.arc(x + 85, yy + 43, 28, 0, 7); c.fill(); txt(c, msgs[i], x + 135, yy + 45, 34, TR, 600, 'Inter', 'left'); }
    });
    const k = pop(Math.min(1, (l % 0.5) / 0.2)); c.save(); c.translate(900, 600); c.scale(n ? k : 0, n ? k : 0); c.fillStyle = '#ff3b4a'; c.strokeStyle = '#fff'; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, 90, 0, 7); c.fill(); c.stroke(); txt(c, String(n), 0, 6, 100, '#fff'); c.restore();
  },
  // 8: a venda
  (c, t, l) => {
    rua(c, { porta: 2 });
    const entrega = ease((l - 0.6) / 0.6);
    bicicleta(c, 540 + 200 * entrega, 1720, 0.95, { brilho: 0.8, t });
    boneco(c, 230, 1640, 1.2, { quem: 'caio', expr: 'feliz', pose: l > 1.4 ? 'comemorar' : 'apontar', respiro: Math.sin(t * 2.4), naMao: l > 1.4 ? (c, x, y) => { caixa(c, x - 45, y - 30, 90, 50, '#7fd18b', 8, 4); txt(c, 'R$', x, y - 4, 28, '#1d6b42'); } : null });
    boneco(c, 860, 1600, 1.2, { quem: 'comprador', expr: 'feliz', pose: 'lado', virado: true, respiro: Math.sin(t * 2) });
    boneco(c, 600, 1260, 0.7, { quem: 'cida', expr: 'choque', pose: 'maos_cabeca', boca: 0.6 });
  },
  // 9: 100 virou 200
  (c, t, l) => {
    radial(c, '#56d98a', '#1d6b42'); raios(c, t, 'rgba(255,255,255,0.14)');
    const v = Math.round(100 + 100 * ease((l - 0.9) / 1.2));
    c.save(); c.translate(540, 780); const k = pop(l / 0.3); c.scale(k, k); txt(c, `R$ ${v}`, 0, 0, 240, '#fff'); c.restore();
    txt(c, 'EM 1 DIA', 540, 990, 90, '#ffd23a');
    boneco(c, 540, 1880, 1.25, { quem: 'caio', expr: 'feliz', pose: 'comemorar', respiro: Math.sin(t * 6) * 2 });
  },
  // 10: celular bom demais
  (c, t, l) => {
    radial(c, '#3a2f4f', '#140f1e');
    celular(c, 540, 1110, 660, 1120, (c, x, y, w, h) => {
      topoApp(c, x, y, w, 'Marketplace');
      anuncio(c, x, y + 180, w, { foto: (c, fx, fy, fw, fh) => { c.fillStyle = '#e9e4f5'; c.fillRect(fx, fy, fw, fh); caixa(c, fx + fw / 2 - 90, fy + 40, 180, 350, '#2b2b33', 30, 6); c.fillStyle = '#6b7bd6'; c.beginPath(); c.roundRect(fx + fw / 2 - 74, fy + 56, 148, 318, 22); c.fill(); }, titulo: 'iPhone novinho', preco: 'R$ 400', sub: 'Sem caixa · sem nota · urgente', corPreco: '#e02f3c' });
    });
    if (l > 2.2) { const k = pop((l - 2.2) / 0.35); for (const [x, y, r] of [[150, 760, -0.2], [930, 1000, 0.18]]) { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, k); c.fillStyle = '#ff3b4a'; c.strokeStyle = TR; c.lineWidth = 6; c.beginPath(); c.moveTo(0, -80); c.lineTo(75, 60); c.lineTo(-75, 60); c.closePath(); c.fill(); c.stroke(); txt(c, '!', 0, 20, 90, '#fff'); c.restore(); } }
    boneco(c, 540, 1900, 1.0, { quem: 'caio', expr: l > 1.5 ? 'choque' : 'convencido', pose: 'lado', boca: 0.6 });
  },
  // 11: Vó Cida desconfia
  (c, t, l) => {
    radial(c, '#c2414e', '#4a1520');
    c.save(); c.translate(540, 1150); c.scale(2.7, 2.7); c.rotate(Math.sin(t * 1.5) * 0.03); cabecaBoneco(c, ELENCO.cida, { expr: 'convencido', olhar: [-0.6, 0] }); c.restore();
  },
  // 12: enquete final, quem comenta escolhe a Parte 2
  (c, t, l, F) => {
    radial(c, '#3a2f6b', '#120d24'); raios(c, t, 'rgba(255,255,255,0.05)');
    txt(c, 'O QUE O CAIO FAZ?', 540, 330, 104, '#ffd23a');
    const op = (n, y, cor, titulo, quem, expr, pose, k, dest) => {
      c.save(); c.translate(540, y); c.scale(k * (dest ? 1.04 : 1), k * (dest ? 1.04 : 1));
      caixa(c, -470, -270, 940, 540, cor, 40, dest ? 12 : 8);
      c.fillStyle = '#120d18'; c.beginPath(); c.arc(-370, -170, 70, 0, 7); c.fill(); txt(c, n, -370, -164, 100, '#fff');
      txt(c, titulo[0], -60, -40, 78, '#fff'); txt(c, titulo[1], -60, 50, 78, '#fff');
      boneco(c, 320, 255, 0.8, quem);
      c.restore();
    };
    const t1 = palavraT(F, 'compra'), t2 = palavraT(F, 'escuta'), tc = palavraT(F, 'comenta');
    const k1 = t1 !== null ? pop((t - t1 + 0.15) / 0.35) : 1, k2 = t2 !== null ? pop((t - t2 + 0.15) / 0.35) : 1;
    const d1 = t1 !== null && t > t1 && (t2 === null || t < t2), d2 = t2 !== null && t > t2 && (tc === null || t < tc);
    if (k1 > 0) op('1', 760, '#1d9a5b', ['COMPRA O', 'CELULAR'], { quem: 'caio', expr: 'feliz', pose: 'celular', telaCelular: '#6b7bd6' }, 0, 0, k1, d1);
    if (k2 > 0) op('2', 1360, '#c2414e', ['ESCUTA A', 'DONA CIDA'], { quem: 'cida', expr: 'convencido', pose: 'bracos_cruzados' }, 0, 0, k2, d2);
    if (tc !== null && t > tc - 0.1) { const k = pop((t - tc + 0.1) / 0.35); c.save(); c.translate(540, 1760); c.scale(k, k); caixa(c, -430, -75, 860, 150, '#ffd23a', 75, 8); txt(c, 'COMENTA 1 OU 2', 0, 6, 72, '#120d18'); c.restore(); }
  },
];

function palavraT(F, raiz) { const p = F.palavras.find(w => w.t.toLowerCase().startsWith(raiz)); return p ? p.a : null; }
