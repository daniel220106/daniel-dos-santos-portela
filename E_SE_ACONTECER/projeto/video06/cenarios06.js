// Vídeo 6: cenários e inserts no estilo dos bonecos (traço escuro, cores chapadas e saturadas).
// Todos desenham em 1920x1080; o chão dos palcos fica em y = 930.
const TRACO = '#2a2230';
const CH6 = 930;
const fmtR = v => 'R$ ' + Math.round(v).toLocaleString('pt-BR');
const ganhoDia = d => 50 * Math.pow(2, d - 1);
const totalAte = d => 50 * (Math.pow(2, d) - 1);
function valorCurto(v) {
  if (v >= 1e12) return 'R$ ' + (v / 1e12).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' TRILHÕES';
  if (v >= 1e9) return 'R$ ' + (v / 1e9).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + (v < 2e9 ? ' BILHÃO' : ' BILHÕES');
  if (v >= 1e6) return 'R$ ' + (v / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + (v < 2e6 ? ' MILHÃO' : ' MILHÕES');
  return fmtR(v);
}
function caixa6(c, x, y, w, h, cor, r = 10, lw = 5) { c.fillStyle = cor; c.strokeStyle = TRACO; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); c.stroke(); }
function texto6(c, t, x, y, tam, cor = TRACO, peso = 700, fam = 'Oswald', al = 'center') { c.fillStyle = cor; c.font = `${peso} ${tam}px ${fam}`; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(t, x, y); c.textBaseline = 'alphabetic'; c.textAlign = 'left'; }

// ---------- objetos ----------
function geladeira6(c, x, y, conta = 1) {
  caixa6(c, x, y - 430, 190, 430, '#e9eef2', 18);
  c.strokeStyle = TRACO; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y - 290); c.lineTo(x + 190, y - 290); c.stroke();
  c.fillStyle = '#9aa6b2'; c.fillRect(x + 160, y - 380, 10, 60); c.fillRect(x + 160, y - 250, 10, 80);
  if (conta) { c.save(); c.translate(x + 70, y - 360); c.rotate(-0.08); caixa6(c, -40, -48, 80, 100, '#fffbe8', 3, 3); c.fillStyle = '#d94b4b'; c.fillRect(-30, -36, 60, 10); c.fillStyle = '#b9b2a0'; for (let i = 0; i < 4; i++) c.fillRect(-30, -14 + i * 14, 60 - i * 8, 5); c.fillStyle = '#e0453a'; c.beginPath(); c.arc(0, -48, 8, 0, 7); c.fill(); c.restore(); }
}
function fogao6(c, x, y, botijao = 1) {
  caixa6(c, x, y - 190, 170, 190, '#f1f1f1', 10);
  c.fillStyle = '#2b2b33'; c.fillRect(x + 6, y - 196, 158, 14);
  caixa6(c, x + 18, y - 160, 134, 100, '#3a3a44', 8, 4);
  if (botijao) { caixa6(c, x + 190, y - 120, 80, 120, '#2f74c0', 30); c.fillStyle = '#c7c7c7'; c.fillRect(x + 215, y - 140, 30, 22); }
}
function mesa6(c, x, y, w = 360) {
  caixa6(c, x - w / 2, y - 200, w, 26, '#c98b4e', 8);
  c.fillStyle = '#e7d3b2'; c.fillRect(x - w / 2 + 14, y - 188, w - 28, 8);
  c.fillStyle = '#9a6634'; c.strokeStyle = TRACO; c.lineWidth = 4;
  for (const d of [-1, 1]) { c.beginPath(); c.rect(x + d * (w / 2 - 30) - 9, y - 176, 18, 176); c.fill(); c.stroke(); }
}
function maquinaCostura6(c, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  caixa6(c, -120, -40, 240, 40, '#6b4a2f', 6);
  c.fillStyle = '#2a2a33'; c.strokeStyle = TRACO; c.lineWidth = 5;
  c.beginPath(); c.moveTo(-90, -40); c.lineTo(-90, -150); c.quadraticCurveTo(-90, -170, -70, -170); c.lineTo(80, -170); c.quadraticCurveTo(100, -170, 100, -150); c.lineTo(100, -100); c.lineTo(60, -100); c.lineTo(60, -130); c.lineTo(-50, -130); c.lineTo(-50, -40); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#d4af37'; c.font = '700 22px Oswald'; c.textAlign = 'center'; c.fillText('INDUSTRIAL', 10, -142); c.textAlign = 'left';
  c.fillStyle = '#9aa'; c.fillRect(70, -100, 8, 40);
  c.restore();
}
function laco6(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#e8414b'; c.strokeStyle = TRACO; c.lineWidth = 4; for (const d of [-1, 1]) { c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(d * 60, -50, d * 60, 0); c.quadraticCurveTo(d * 60, 40, 0, 0); c.fill(); c.stroke(); } c.beginPath(); c.arc(0, 0, 12, 0, 7); c.fill(); c.stroke(); c.restore(); }
function janela6(c, x, y, w, h, noite, T) {
  caixa6(c, x, y, w, h, noite ? '#1b2346' : '#9fd8f5', 8, 6);
  if (!noite) { c.fillStyle = '#fff'; c.globalAlpha = 0.8; for (let i = 0; i < 2; i++) { const cx = x + ((T * 8 + i * 140) % (w + 120)) - 60; c.beginPath(); c.arc(cx, y + 50 + i * 40, 24, 0, 7); c.arc(cx + 26, y + 44 + i * 40, 30, 0, 7); c.arc(cx + 56, y + 52 + i * 40, 22, 0, 7); c.fill(); } c.globalAlpha = 1; }
  else { c.fillStyle = '#fff'; for (let i = 0; i < 9; i++) { c.globalAlpha = 0.4 + 0.4 * Math.sin(T * 2 + i); c.fillRect(x + 20 + (i * 53) % (w - 40), y + 20 + (i * 37) % (h - 50), 3, 3); } c.globalAlpha = 1; }
  // casas lá fora
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  const cores = noite ? ['#2c2a44', '#35304f', '#2a3550'] : ['#f2b05e', '#e2735a', '#7fb36a'];
  for (let i = 0; i < 4; i++) { c.fillStyle = cores[i % 3]; c.fillRect(x + i * (w / 4) - 10, y + h - 70 - (i % 2) * 30, w / 4 + 4, 120); if (noite) { c.fillStyle = '#ffd77a'; c.fillRect(x + i * (w / 4) + 20, y + h - 50 - (i % 2) * 30, 16, 16); } }
  c.restore();
  c.strokeStyle = TRACO; c.lineWidth = 6; c.beginPath(); c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y + h); c.moveTo(x, y + h / 2); c.lineTo(x + w, y + h / 2); c.stroke();
}
function carroImportado6(c, x, y, s = 1, dir = 1) {
  c.save(); c.translate(x, y); c.scale(s * dir, s); c.strokeStyle = TRACO; c.lineWidth = 6;
  c.fillStyle = '#d7262e'; c.beginPath(); c.moveTo(-260, -40); c.quadraticCurveTo(-250, -100, -150, -110); c.lineTo(-60, -170); c.quadraticCurveTo(40, -185, 110, -120); c.lineTo(230, -100); c.quadraticCurveTo(270, -90, 270, -40); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#9fd0ef'; c.beginPath(); c.moveTo(-40, -158); c.quadraticCurveTo(30, -170, 90, -118); c.lineTo(-90, -112); c.closePath(); c.fill(); c.stroke();
  for (const rx of [-160, 160]) { c.fillStyle = '#1f1f25'; c.beginPath(); c.arc(rx, -36, 44, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#c9c9d4'; c.beginPath(); c.arc(rx, -36, 18, 0, 7); c.fill(); }
  c.fillStyle = '#ffe58a'; c.beginPath(); c.ellipse(250, -78, 14, 9, 0, 0, 7); c.fill(); c.restore();
}
function helicoptero6(c, x, y, s, T, dir = 1, gira = 1) {
  c.save(); c.translate(x, y); c.scale(s * dir, s); c.strokeStyle = TRACO; c.lineWidth = 6;
  c.fillStyle = '#2e5d9c'; c.beginPath(); c.moveTo(-60, -40); c.lineTo(-320, -60); c.lineTo(-330, -100); c.lineTo(-300, -100); c.lineTo(-60, -80); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(20, -60, 140, 80, 0, 0, 7); c.fill(); c.stroke();
  c.fillStyle = '#a6dcf5'; c.beginPath(); c.ellipse(80, -75, 60, 45, 0, -1.4, 1.2); c.fill(); c.stroke();
  c.fillStyle = TRACO; c.fillRect(-90, 20, 220, 10); c.fillRect(-60, 0, 8, 22); c.fillRect(80, 0, 8, 22);
  c.fillRect(10, -150, 14, 20); const a = gira ? Math.abs(Math.sin(T * 30)) : 1; c.fillRect(17 - 260 * a, -156, 520 * a, 8);
  c.restore();
}
function gentePortao6(c, T, x0, x1, y, n = 10) {
  const cores = ['#e8a33b', '#4b8bd6', '#c94f7c', '#58a66a', '#8d6ac9', '#e06a3b'];
  for (let i = 0; i < n; i++) {
    const x = x0 + (x1 - x0) * (i / (n - 1)) + Math.sin(i * 3.1) * 20, s = 0.55 + (i % 3) * 0.05, bob = Math.sin(T * 3 + i) * 4;
    c.fillStyle = cores[i % 6]; c.strokeStyle = TRACO; c.lineWidth = 4;
    c.beginPath(); c.roundRect(x - 50 * s, y - 150 * s + bob, 100 * s, 150 * s, 24 * s); c.fill(); c.stroke();
    c.fillStyle = ['#f0c8a8', '#c98d68', '#8a5a3e'][i % 3]; c.beginPath(); c.arc(x, y - 210 * s + bob, 70 * s, 0, 7); c.fill(); c.stroke();
    if (i % 3 === 1) { c.fillStyle = '#20202a'; c.beginPath(); c.roundRect(x + 30 * s, y - 290 * s + bob, 40 * s, 70 * s, 6); c.fill(); c.fillStyle = '#9fe0ff'; c.fillRect(x + 35 * s, y - 284 * s + bob, 30 * s, 56 * s); }
  }
}

// ---------- palcos (fundos) ----------
function cozinha06(c, T, { noite = 0, maquina = 0, escuro = 0 } = {}) {
  c.fillStyle = noite ? '#6e6a52' : '#f6dc8f'; c.fillRect(-800, -600, W + 1600, H + 1200);
  c.fillStyle = noite ? '#5d5a46' : '#efcf74'; for (let x = 0; x < W; x += 120) c.fillRect(x, 0, 60, 600);
  c.fillStyle = noite ? '#55606b' : '#cfe3ec'; c.fillRect(-800, 600, W + 1600, 330);
  c.strokeStyle = noite ? 'rgba(0,0,0,0.15)' : 'rgba(80,120,140,0.25)'; c.lineWidth = 3; for (let x = 0; x < W; x += 80) { c.beginPath(); c.moveTo(x, 600); c.lineTo(x, CH6); c.stroke(); } for (let y = 600; y < CH6; y += 80) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  c.fillStyle = noite ? '#4a3a32' : '#b9825a'; c.fillRect(-800, CH6, W + 1600, 900); c.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = 0; x < W; x += 160) c.fillRect(x, CH6, 4, H - CH6);
  janela6(c, 820, 150, 360, 300, noite, T);
  geladeira6(c, 120, CH6, 1);
  fogao6(c, 1480, CH6, 1);
  c.fillStyle = noite ? '#3a3022' : '#8a5a34'; c.strokeStyle = TRACO; c.lineWidth = 5; c.beginPath(); c.roundRect(420, 300, 280, 120, 10); c.fill(); c.stroke();
  c.fillStyle = '#e8e2d0'; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(460 + i * 66, 380, 22, 0, 7); c.fill(); c.stroke(); }
  // relógio de parede
  c.fillStyle = '#fff'; c.beginPath(); c.arc(1340, 220, 50, 0, 7); c.fill(); c.stroke(); c.lineWidth = 5; c.beginPath(); c.moveTo(1340, 220); c.lineTo(1340 + 30 * Math.sin(T * 0.1), 220 - 30 * Math.cos(T * 0.1)); c.moveTo(1340, 220); c.lineTo(1362, 228); c.stroke();
  if (maquina) { caixa6(c, 1180, CH6 - 170, 240, 170, '#9a6634', 6); maquinaCostura6(c, 1300, CH6 - 170, 0.8); if (maquina === 2) laco6(c, 1300, CH6 - 330, 0.8); }
  if (noite) { c.fillStyle = 'rgba(10,14,40,0.25)'; c.fillRect(-800, -600, W + 1600, H + 1200); }
  if (escuro) { c.fillStyle = `rgba(6,8,20,${0.62 * escuro})`; c.fillRect(-800, -600, W + 1600, H + 1200); }
}
function lanchonete06(c, T) {
  c.fillStyle = '#e8574a'; c.fillRect(-800, -600, W + 1600, H + 1200);
  c.fillStyle = '#fff3e0'; c.fillRect(0, 520, W, 410); c.fillStyle = '#d64236'; for (let x = 0; x < W; x += 80) c.fillRect(x, 520, 40, 40);
  caixa6(c, 560, 90, 800, 300, '#2b2b33', 14, 8);
  texto6(c, 'LANCHONETE DO BAIRRO', 960, 140, 50, '#ffd54a');
  const itens = [['X-SALADA', '18'], ['PASTEL', '9'], ['CALDO DE CANA', '8'], ['PF DO DIA', '22']];
  itens.forEach(([n, p], i) => { texto6(c, n, 640, 205 + i * 46, 34, '#fff', 400, 'Oswald', 'left'); texto6(c, 'R$ ' + p, 1280, 205 + i * 46, 34, '#ffd54a', 700, 'Oswald', 'right'); });
  c.fillStyle = '#b5332a'; c.fillRect(0, 760, W, 170); c.strokeStyle = TRACO; c.lineWidth = 6; c.strokeRect(-10, 760, W + 20, 170);
  caixa6(c, -10, 740, W + 20, 34, '#f1f1f1', 4);
  for (const x of [420, 1500]) { caixa6(c, x - 50, 640, 100, 100, '#ffd54a', 50); }
  c.fillStyle = '#b9825a'; c.fillRect(-800, CH6, W + 1600, 900);
}
function agencia06(c, T) {
  c.fillStyle = '#dfe9f5'; c.fillRect(-800, -600, W + 1600, H + 1200);
  c.fillStyle = '#c7d7ea'; c.fillRect(-800, 640, W + 1600, 290);
  caixa6(c, 90, 80, 460, 140, '#1e4f8f', 14, 6); texto6(c, 'BANCO AURORA', 320, 135, 56, '#fff'); texto6(c, 'banco fictício', 320, 190, 24, '#bcd3f0', 400, 'Inter');
  c.fillStyle = '#f5c542'; c.beginPath(); c.arc(1660, 160, 60, Math.PI, 0); c.fill(); c.strokeStyle = TRACO; c.lineWidth = 5; c.stroke();
  for (let i = 0; i < 3; i++) { caixa6(c, 620 + i * 300, 250, 240, 300, '#9cc6ea', 8); c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(640 + i * 300, 270, 30, 260); }
  c.fillStyle = '#8fa3bf'; c.fillRect(-800, CH6, W + 1600, 900);
  // senhas
  caixa6(c, 1560, 300, 220, 120, '#14171f', 10); texto6(c, 'SENHA', 1670, 335, 26, '#ff6b5a'); texto6(c, '042', 1670, 385, 50, '#ff6b5a');
}
function mesaGerente06(c, x = 1300) {
  caixa6(c, x - 330, CH6 - 170, 660, 36, '#7c5a3a', 8);
  caixa6(c, x - 300, CH6 - 136, 600, 136, '#94704c', 4);
  caixa6(c, x + 150, CH6 - 300, 180, 124, '#222', 8); c.fillStyle = '#7fd0ff'; c.fillRect(x + 162, CH6 - 288, 156, 98); c.fillStyle = '#222'; c.fillRect(x + 230, CH6 - 176, 20, 8);
  c.fillStyle = '#e9e4d8'; c.save(); c.translate(x - 160, CH6 - 180); c.rotate(-0.1); c.fillRect(-60, -6, 120, 8); c.fillRect(-56, -14, 120, 8); c.restore();
}
function rua06(c, T, { noite = 0, gente = 0, carro = 0, portao = 1 } = {}) {
  c.fillStyle = noite ? '#1a2142' : '#8fd3f4'; c.fillRect(-800, -600, W + 1600, H + 1200);
  if (!noite) { c.fillStyle = '#ffe17a'; c.beginPath(); c.arc(1700, 140, 70, 0, 7); c.fill(); }
  const casas = [['#e8697a', -700, 340], ['#7fc6a4', -360, 360], ['#f2a65a', 0, 300], ['#7fc6a4', 340, 360], ['#e8697a', 720, 320], ['#f6d365', 1060, 380], ['#8aa6e0', 1460, 470], ['#f2a65a', 1930, 360], ['#7fc6a4', 2290, 400]];
  for (const [cor, x, w] of casas) {
    caixa6(c, x, 300, w, 620, noite ? shade(cor, -0.45) : cor, 0, 6);
    c.fillStyle = noite ? '#ffd77a' : '#cbe9f7'; c.strokeStyle = TRACO; c.lineWidth = 5; c.beginPath(); c.rect(x + 40, 380, 90, 90); c.fill(); c.stroke(); c.beginPath(); c.rect(x + w - 130, 380, 90, 90); c.fill(); c.stroke();
    c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(x, 300, w, 22);
  }
  // fios e poste
  c.strokeStyle = '#2a2a2a'; c.lineWidth = 4; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(0, 220 + i * 18); c.quadraticCurveTo(W / 2, 270 + i * 18, W, 210 + i * 18); c.stroke(); }
  c.fillStyle = '#6b6b70'; c.fillRect(1330, 160, 22, 770);
  if (portao) { caixa6(c, 760, 640, 260, 290, '#2f6fbf', 4, 6); c.strokeStyle = TRACO; c.lineWidth = 5; for (let x = 790; x < 1010; x += 34) { c.beginPath(); c.moveTo(x, 650); c.lineTo(x, 920); c.stroke(); } texto6(c, '127', 890, 610, 36, noite ? '#fff' : TRACO); }
  c.fillStyle = '#bdb6aa'; c.fillRect(-800, 920, W + 1600, 40); c.fillStyle = '#5a5a62'; c.fillRect(-800, 960, W + 1600, 900);
  c.fillStyle = '#e8e2c8'; for (let x = 0; x < W; x += 200) c.fillRect(x + 40, 1015, 100, 10);
  if (carro) carroImportado6(c, 1500, 1050, 1.0, -1);
  if (gente) gentePortao6(c, T, 600, 1200, 930, 12);
  if (noite) { c.fillStyle = 'rgba(8,12,40,0.3)'; c.fillRect(-800, -600, W + 1600, H + 1200); }
}
function campinho06(c, T, { heli = 1, pousado = 1 } = {}) {
  c.fillStyle = '#9fd8f5'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#e8a35a'; for (let i = 0; i < 9; i++) { c.fillRect(i * 230 - 20, 380 - (i % 3) * 60, 220, 300); }
  c.fillStyle = '#b5713a'; c.fillRect(0, 640, W, 440);
  c.strokeStyle = '#fff'; c.lineWidth = 8; c.strokeRect(120, 700, 1680, 330); c.beginPath(); c.moveTo(960, 700); c.lineTo(960, 1030); c.stroke();
  for (const x of [120, 1800]) { c.strokeStyle = '#fff'; c.lineWidth = 12; c.beginPath(); c.moveTo(x, 860); c.lineTo(x, 700); c.stroke(); }
  if (heli) { const y = pousado ? 900 : 900 - Math.max(0, T % 100) * 0; helicoptero6(c, 960, y, 1.3, T, 1, 1); c.fillStyle = 'rgba(210,160,100,0.35)'; for (let i = 0; i < 14; i++) { const a = T * 3 + i; c.beginPath(); c.arc(960 + Math.cos(a) * (300 + i * 20), 930 + Math.sin(a * 1.3) * 20, 40, 0, 7); c.fill(); } }
}
function hamburgueria06(c, T, { aberta = 1 } = {}) {
  rua06(c, T, { portao: 0 });
  caixa6(c, 560, 380, 800, 550, '#2b2b33', 6, 8);
  if (!aberta) { c.fillStyle = '#9aa0a8'; c.fillRect(580, 400, 760, 520); c.strokeStyle = '#6b7078'; c.lineWidth = 4; for (let y = 410; y < 920; y += 26) { c.beginPath(); c.moveTo(580, y); c.lineTo(1340, y); c.stroke(); } caixa6(c, 760, 560, 400, 130, '#fff', 8, 5); texto6(c, 'ALUGA-SE', 960, 625, 80, '#d7262e'); return; }
  caixa6(c, 520, 300, 880, 130, '#f2a321', 16, 8); texto6(c, 'TAVINHO BURGER', 960, 368, 80, TRACO);
  caixa6(c, 620, 480, 680, 300, '#fff3d6', 10, 6);
  texto6(c, 'LANCHE DO DIA:', 960, 540, 44, '#d7262e'); texto6(c, '"DOBROU"', 960, 620, 92, TRACO); texto6(c, '2 hambúrgueres, 2 queijos... e dobra a batata', 960, 710, 30, TRACO, 400, 'Inter');
  for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#fff' : '#d7262e'; c.beginPath(); c.moveTo(560 + i * 134, 430); c.lineTo(694 + i * 134, 430); c.lineTo(694 + i * 134, 470); c.quadraticCurveTo(627 + i * 134, 490, 560 + i * 134, 470); c.fill(); }
}

// ---------- inserts ----------
function fundoCor6(c, T, cor1 = '#2fb36b', cor2 = '#1d6b42') {
  c.fillStyle = cor1; c.fillRect(0, 0, W, H);
  c.save(); c.translate(W / 2, H / 2); c.rotate(T * 0.05); c.fillStyle = cor2; for (let i = 0; i < 16; i++) { c.rotate(Math.PI / 8); c.beginPath(); c.moveTo(0, 0); c.lineTo(1400, -120); c.lineTo(1400, 120); c.closePath(); c.globalAlpha = 0.25; c.fill(); } c.restore(); c.globalAlpha = 1;
}
// celular grande na tela. tipo: mensagem | deposito | bloqueio | ligacao | video | botoes | saldo
function celular06(c, T, t0, { tipo = 'deposito', valor = 50, rem = 'Dia um', texto = '', views = 0, saldo = 0, escolha = -1, fundo = ['#2fb36b', '#1d6b42'] } = {}) {
  const t = T - t0;
  fundoCor6(c, T, ...fundo);
  c.save(); c.translate(960, 560 + 30 * (1 - easeOut(Math.min(1, t * 2)))); c.rotate(-0.03);
  caixa6(c, -270, -470, 540, 940, '#16161c', 60, 8);
  c.fillStyle = '#f4f6fa'; c.beginPath(); c.roundRect(-242, -440, 484, 880, 40); c.fill();
  c.fillStyle = '#16161c'; c.beginPath(); c.roundRect(-60, -430, 120, 26, 13); c.fill();
  const head = (cor, tit) => { c.fillStyle = cor; c.beginPath(); c.roundRect(-242, -440, 484, 130, [40, 40, 0, 0]); c.fill(); texto6(c, tit, 0, -360, 38, '#fff'); };
  if (tipo === 'mensagem') {
    head('#3d5a80', 'NÚMERO DESCONHECIDO');
    const a = sstep(0.2, 0.6, t); c.globalAlpha = a; caixa6(c, -210, -260, 400, 330, '#ffffff', 26, 4);
    c.fillStyle = TRACO; c.font = '600 32px Inter'; const linhas = texto.split('|'); linhas.forEach((l, i) => c.fillText(l, -185, -205 + i * 46));
    c.globalAlpha = 1;
  } else if (tipo === 'deposito' || tipo === 'saldo') {
    head('#1d6b42', 'BANCO AURORA');
    texto6(c, tipo === 'saldo' ? 'SALDO' : 'PIX RECEBIDO', 0, -230, 40, '#1d6b42');
    const v = tipo === 'saldo' ? saldo : valor; const mostra = v * easeOut(Math.min(1, t / 1.2));
    const s = v >= 1e9 ? valorCurto(mostra) : fmtR(mostra);
    let tam = 92; c.font = `700 ${tam}px Oswald`; while (c.measureText(s).width > 440 && tam > 30) { tam -= 4; c.font = `700 ${tam}px Oswald`; }
    texto6(c, s, 0, -110, tam, TRACO);
    if (tipo === 'deposito') { texto6(c, 'Remetente: ' + rem, 0, 0, 30, '#555', 400, 'Inter'); texto6(c, 'Origem: desconhecida', 0, 44, 26, '#999', 400, 'Inter'); }
    if (t > 1.3 && tipo === 'deposito') { c.globalAlpha = sstep(1.3, 1.6, t); caixa6(c, -150, 130, 300, 80, '#2fb36b', 40, 4); texto6(c, '✓ RECEBIDO', 0, 172, 34, '#fff'); c.globalAlpha = 1; }
  } else if (tipo === 'bloqueio') {
    head('#c23b3b', 'BANCO AURORA');
    c.fillStyle = '#c23b3b'; c.beginPath(); c.roundRect(-60, -250, 120, 100, 14); c.fill(); c.strokeStyle = '#c23b3b'; c.lineWidth = 16; c.beginPath(); c.arc(0, -250, 40, Math.PI, 0); c.stroke();
    texto6(c, 'CONTA EM ANÁLISE', 0, -80, 48, '#c23b3b'); texto6(c, 'Compareça à sua agência', 0, -20, 30, '#555', 400, 'Inter');
  } else if (tipo === 'ligacao') {
    c.fillStyle = '#20242e'; c.beginPath(); c.roundRect(-242, -440, 484, 880, 40); c.fill();
    texto6(c, 'CENTRAL DE SEGURANÇA', 0, -300, 36, '#fff'); texto6(c, 'número desconhecido', 0, -250, 28, '#aab', 400, 'Inter');
    c.fillStyle = '#ffcc4d'; c.beginPath(); c.arc(0, -90, 80, 0, 7); c.fill(); texto6(c, '?', 0, -88, 100, TRACO);
    caixa6(c, -200, 120, 400, 120, '#c23b3b', 20, 4); texto6(c, 'BANCO NÃO PEDE SENHA', 0, 180, 34, '#fff');
    for (const [x, cor] of [[-110, '#d7262e'], [110, '#2fb36b']]) { c.fillStyle = cor; c.beginPath(); c.arc(x, 340, 55, 0, 7); c.fill(); }
  } else if (tipo === 'video') {
    c.fillStyle = '#111'; c.beginPath(); c.roundRect(-242, -440, 484, 880, 40); c.fill();
    c.fillStyle = '#2fb36b'; c.fillRect(-242, -300, 484, 480); texto6(c, 'O SALÁRIO DELE', 0, -230, 46, '#fff'); texto6(c, 'DOBRA TODO DIA', 0, -175, 46, '#ffd54a');
    c.save(); c.translate(0, 140); c.scale(0.55, 0.55); boneco(c, 0, 0, 1, { quem: 'juninho', expr: 'choque', pose: 'lado', boca: 0.5 }); c.restore();
    const v = Math.round(views * easeOut(Math.min(1, t / 2.5))); texto6(c, '▶ ' + v.toLocaleString('pt-BR') + ' visualizações', 0, 250, 30, '#fff', 600, 'Inter');
    texto6(c, '♥  💬  ↗', 0, 330, 44, '#fff', 400, 'Inter');
  } else if (tipo === 'botoes') {
    c.fillStyle = '#101014'; c.beginPath(); c.roundRect(-242, -440, 484, 880, 40); c.fill();
    texto6(c, 'DIA 30  ·  23:50', 0, -360, 34, '#aab'); texto6(c, 'ESCOLHA', 0, -280, 70, '#fff');
    const pis = 0.5 + 0.5 * Math.sin(T * 6);
    caixa6(c, -200, -170, 400, 150, escolha === 0 ? '#2fb36b' : `rgba(47,179,107,${0.7 + 0.3 * pis})`, 30, 5); texto6(c, 'CONTINUAR', 0, -115, 54, '#fff'); texto6(c, 'dobrando por mais 30 dias', 0, -62, 24, '#e6fff0', 400, 'Inter');
    caixa6(c, -200, 40, 400, 150, escolha === 1 ? '#d7262e' : '#a33', 30, 5); texto6(c, 'PARAR', 0, 95, 54, '#fff'); texto6(c, 'e ficar com tudo o que tem', 0, 148, 24, '#ffe6e6', 400, 'Inter');
    if (escolha === 1) { c.globalAlpha = sstep(0, 0.3, t); c.strokeStyle = '#fff'; c.lineWidth = 10; c.beginPath(); c.roundRect(-212, 28, 424, 174, 36); c.stroke(); c.globalAlpha = 1; }
    texto6(c, '10:00', 0, 330, 60, '#ff6b5a');
  }
  c.restore();
}
// cartela de capítulo: DIA N + quanto ganha por dia + gráfico de barras dos 30 dias
function cartelaDia06(B) {
  return (c, t, dur) => {
    const d = parseInt(B.dia.replace(/\D/g, '')) || 1;
    fundoCor6(c, t, '#ffd54a', '#f2a321');
    const a = sstep(0.05, 0.4, t) * (1 - sstep(dur - 0.35, dur, t)); c.globalAlpha = a;
    texto6(c, B.dia, W / 2, 230, 200, TRACO);
    const v = ganhoDia(d) * easeOut(Math.min(1, t / 1.4));
    caixa6(c, W / 2 - 520, 340, 1040, 140, '#2fb36b', 30, 7);
    let s = fmtR(v) + ' POR DIA', tam = 84; c.font = `700 ${tam}px Oswald`; while (c.measureText(s).width > 980) { tam -= 4; c.font = `700 ${tam}px Oswald`; }
    texto6(c, s, W / 2, 412, tam, '#fff');
    texto6(c, B.titulo, W / 2, 545, 60, TRACO);
    // barras dos 30 dias (altura proporcional ao ganho, então quase tudo fica no fim)
    const x0 = 360, larg = 1200, h = 290, base = 1000, mx = ganhoDia(30);
    for (let i = 1; i <= 30; i++) {
      const hh = Math.max(3, h * ganhoDia(i) / mx), x = x0 + (i - 1) * larg / 30;
      c.fillStyle = i < d ? '#1d6b42' : (i === d ? '#d7262e' : 'rgba(42,34,48,0.18)');
      c.fillRect(x, base - hh, larg / 30 - 8, hh);
    }
    c.fillStyle = TRACO; c.fillRect(x0 - 10, base, larg + 10, 6);
    texto6(c, 'DIA 1', x0 + 10, base + 32, 26, TRACO, 400, 'Inter'); texto6(c, 'DIA 30', x0 + larg - 20, base + 32, 26, TRACO, 400, 'Inter');
    const xd = x0 + (d - 1) * larg / 30 + 12; c.fillStyle = '#d7262e'; c.beginPath(); c.moveTo(xd, base - 20 - Math.max(3, h * ganhoDia(d) / mx)); c.lineTo(xd - 14, base - 46 - Math.max(3, h * ganhoDia(d) / mx)); c.lineTo(xd + 14, base - 46 - Math.max(3, h * ganhoDia(d) / mx)); c.fill();
    c.globalAlpha = 1;
  };
}
function guardanapo06(c, T, t0) {
  const t = T - t0;
  c.fillStyle = '#b5332a'; c.fillRect(0, 0, W, H); c.fillStyle = '#fff3e0'; c.fillRect(0, 700, W, 380);
  c.save(); c.translate(960, 560); c.rotate(-0.04);
  c.fillStyle = 'rgba(0,0,0,0.2)'; c.fillRect(-370, -440, 760, 900);
  caixa6(c, -380, -450, 760, 900, '#fbfbf6', 6, 4);
  c.strokeStyle = 'rgba(0,0,0,0.06)'; for (let x = -370; x < 380; x += 20) { c.beginPath(); c.moveTo(x, -450); c.lineTo(x, 450); c.stroke(); }
  const linhas = [['DIA 8', '6.400'], ['DIA 9', '12.800'], ['DIA 10', '25.600'], ['...', ''], ['DIA 20', '26.214.400'], ['...', ''], ['DIA 30', '26.843.545.600']];
  linhas.forEach(([dd, v], i) => {
    const a = sstep(0.4 + i * 0.9, 0.8 + i * 0.9, t); if (a <= 0) return; c.globalAlpha = a;
    const cor = i === 6 ? '#d7262e' : '#1b3a8a';
    c.fillStyle = cor; c.font = 'italic 600 52px Inter'; c.textAlign = 'left'; c.fillText(dd, -330, -330 + i * 110);
    c.textAlign = 'right'; c.fillText(v, 340, -330 + i * 110); c.textAlign = 'left';
    if (i === 6) { c.strokeStyle = '#d7262e'; c.lineWidth = 6; c.beginPath(); c.ellipse(120, -330 + i * 110 - 16, 260, 52, -0.03, 0, 7); c.stroke(); }
  });
  c.globalAlpha = 1; c.restore();
}
function folhaLua06(c, T, t0) {
  const t = T - t0, n = Math.min(42, Math.floor(t * 4.5));
  c.fillStyle = '#0d1330'; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 80; i++) { c.fillStyle = `rgba(255,255,255,${0.3 + 0.5 * hash(i)})`; c.fillRect(hash(i * 3) * W, hash(i * 7) * H, 3, 3); }
  // Terra embaixo, Lua em cima; a pilha cresce em escala logarítmica
  c.fillStyle = '#3b82c4'; c.beginPath(); c.arc(360, 1250, 420, 0, 7); c.fill(); c.fillStyle = '#4caf6a'; c.beginPath(); c.ellipse(260, 900, 120, 60, 0.3, 0, 7); c.fill();
  c.fillStyle = '#e8e6df'; c.beginPath(); c.arc(1600, 200, 110, 0, 7); c.fill(); c.fillStyle = '#cfcac0'; c.beginPath(); c.arc(1570, 180, 22, 0, 7); c.arc(1640, 240, 16, 0, 7); c.fill();
  const frac = Math.log2(Math.pow(2, n)) / 42, xb = 700, yb = 880, yt = yb - frac * 700;
  c.fillStyle = '#fffbe8'; c.strokeStyle = TRACO; c.lineWidth = 4; c.beginPath(); c.rect(xb - 30, yt, 60, yb - yt + 2); c.fill(); c.stroke();
  const esp = 0.1 * Math.pow(2, n); // mm
  const txt = esp < 1000 ? esp.toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' mm' : (esp < 1e6 ? (esp / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' m' : Math.round(esp / 1e6).toLocaleString('pt-BR') + ' km');
  texto6(c, `${n} DOBRAS`, 1180, 520, 90, '#ffd54a'); texto6(c, txt, 1180, 630, 70, '#fff');
  if (n >= 42) texto6(c, 'PASSOU DA LUA', 1180, 740, 64, '#2fb36b');
  texto6(c, 'escala logarítmica · simulação', 1600, 1040, 22, 'rgba(255,255,255,0.5)', 400, 'Inter');
}
function tv06(c, T, titulo, sub) {
  c.fillStyle = '#20232c'; c.fillRect(0, 0, W, H);
  caixa6(c, 160, 90, 1600, 900, '#0b0d12', 30, 10);
  c.save(); c.beginPath(); c.rect(190, 120, 1540, 840); c.clip();
  c.fillStyle = '#1e4f8f'; c.fillRect(190, 120, 1540, 840);
  c.fillStyle = '#2a63ad'; for (let i = 0; i < 6; i++) c.fillRect(190 + i * 280, 120, 140, 840);
  boneco(c, 640, 900, 0.95, { quem: ELENCO.reporter, expr: 'normal', pose: 'lado', boca: fala('reporter', T) });
  caixa6(c, 1000, 240, 640, 380, '#fff', 12, 6); c.save(); c.translate(1320, 600); c.scale(0.55, 0.55); boneco(c, 0, 0, 1, { quem: 'juninho', expr: 'feliz', pose: 'celular', roupa: 'moletom' }); c.restore();
  texto6(c, '?', 1560, 330, 120, '#d7262e');
  c.fillStyle = '#d7262e'; c.fillRect(190, 660, 1540, 100); texto6(c, titulo, 960, 710, 54, '#fff');
  c.fillStyle = '#111'; c.fillRect(190, 760, 1540, 60); texto6(c, sub, 960, 790, 30, '#ffd54a', 600, 'Inter');
  texto6(c, 'TV FICTÍCIA · SIMULAÇÃO', 380, 170, 28, '#fff', 600, 'Inter');
  c.restore();
}
function graficoPIB06(c, T, t0) {
  const t = T - t0; fundoCor6(c, T, '#1e2a4a', '#162039');
  texto6(c, 'SE ELE CONTINUASSE…', 960, 120, 72, '#fff');
  const barras = [['PIB DO BRASIL EM 2024\n(o ano inteiro)', 11.7, '#4b8bd6', 'R$ 11,7 TRILHÕES'], ['JUNINHO NO DIA 39\n(um dia só)', 13.74, '#2fb36b', 'R$ 13,7 TRILHÕES']];
  barras.forEach(([n, v, cor, rot], i) => {
    const a = easeOut(sstep(0.3 + i * 1.2, 1.6 + i * 1.2, t)), hh = 520 * v / 14 * a, x = 620 + i * 520;
    caixa6(c, x - 150, 800 - hh, 300, hh, cor, 10, 6);
    if (a > 0.9) texto6(c, rot, x, 760 - hh, 44, '#fff');
    n.split('\n').forEach((l, j) => texto6(c, l, x, 845 + j * 40, j ? 28 : 34, j ? '#bcd' : '#fff', j ? 400 : 700, j ? 'Inter' : 'Oswald'));
  });
  texto6(c, 'Fonte do PIB: IBGE', 1700, 1050, 22, 'rgba(255,255,255,0.6)', 400, 'Inter');
}
function graficoExp06(c, T, t0, ate = 30) {
  const t = T - t0; fundoCor6(c, T, '#fff3d6', '#ffe6a8');
  const x0 = 260, y0 = 920, w = 1400, h = 700, mx = ganhoDia(ate);
  c.strokeStyle = TRACO; c.lineWidth = 6; c.beginPath(); c.moveTo(x0, y0 - h - 20); c.lineTo(x0, y0); c.lineTo(x0 + w + 20, y0); c.stroke();
  const k = Math.min(1, t / 3); c.strokeStyle = '#d7262e'; c.lineWidth = 10; c.beginPath();
  for (let d = 1; d <= 1 + (ate - 1) * k; d += 0.1) { const x = x0 + (d - 1) / (ate - 1) * w, y = y0 - h * ganhoDia(d) / mx; d === 1 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
  texto6(c, 'GANHO POR DIA', x0 + 20, y0 - h - 40, 40, TRACO, 700, 'Oswald', 'left');
  [1, 10, 20, ate].forEach(d => texto6(c, 'DIA ' + d, x0 + (d - 1) / (ate - 1) * w, y0 + 40, 28, TRACO, 600, 'Inter'));
  if (k > 0.98) texto6(c, '"NO COMEÇO, PARECE QUE NADA ACONTECE"', 960, 300, 46, '#1d6b42');
}
function chuvaDinheiro06(c, T, n = 30) {
  for (let i = 0; i < n; i++) {
    const x = (hash(i) * W + Math.sin(T + i) * 40), y = ((T * (120 + hash(i * 5) * 140) + hash(i * 9) * H) % (H + 200)) - 100;
    c.save(); c.translate(x, y); c.rotate(Math.sin(T * 2 + i) * 0.6); caixa6(c, -50, -24, 100, 48, '#7cc98a', 4, 3); c.fillStyle = '#2f7a44'; c.beginPath(); c.arc(0, 0, 12, 0, 7); c.fill(); c.restore();
  }
}

function cenaMoto06(c, T, { noite = 0, expr = 'feliz' } = {}) {
  rua06(c, T, { noite, portao: 1 });
  moto(c, 1120, 960, 1.15, -1, { rodaGira: 0 });
  boneco(c, 760, 960, 0.85, { quem: 'juninho', expr, pose: 'lado', roupa: 'moletom', virado: false, olhar: [0.6, 0],
    naMao: (c, xd, yd) => { c.fillStyle = '#1f3a5a'; c.strokeStyle = TRACO; c.lineWidth = 5; c.beginPath(); c.arc(xd + 20, yd - 10, 48, Math.PI, 0); c.lineTo(xd + 68, yd + 18); c.lineTo(xd - 28, yd + 18); c.closePath(); c.fill(); c.stroke(); c.fillStyle = 'rgba(160,200,230,0.8)'; c.fillRect(xd + 26, yd - 22, 38, 22); } });
}
