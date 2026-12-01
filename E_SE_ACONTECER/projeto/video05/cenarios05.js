// E SE ACONTECER? — Vídeo 5: cenários novos (objeto sobre a baía, laje, supermercado, engarrafamento, helicóptero, drone).
// luz: 0 = escuro; 0..1 = acendendo (azul -> branco). feixe: 0/1, ang = direção do feixe.
function ovni(c, x, y, s, T, { luz = 0, feixe = 0, ang = 0, zumbido = 0 } = {}) {
  c.save(); c.translate(x, y + Math.sin(T * 0.4) * 3 * s); c.scale(s, s);
  if (feixe > 0) { c.save(); c.rotate(ang); c.globalAlpha = 0.55 * feixe;
    const g = c.createLinearGradient(0, 0, 0, 1400); g.addColorStop(0, 'rgba(230,240,255,0.95)'); g.addColorStop(1, 'rgba(200,220,255,0)'); c.fillStyle = g;
    c.beginPath(); c.moveTo(-60, 20); c.lineTo(60, 20); c.lineTo(420, 1500); c.lineTo(-420, 1500); c.closePath(); c.fill(); c.restore(); }
  if (luz > 0) { const cor = luz < 0.5 ? '90,150,255' : '235,242,255'; c.fillStyle = rgrad(c, 0, 0, 0, 520, [[0, `rgba(${cor},${0.55 * luz})`], [1, 'rgba(0,0,0,0)']]); c.fillRect(-600, -500, 1200, 1000); }
  if (zumbido > 0) { c.strokeStyle = `rgba(180,200,255,${0.25 * zumbido})`; c.lineWidth = 3; for (let i = 0; i < 3; i++) { const r = 200 + ((T * 90 + i * 70) % 210); c.globalAlpha = 1 - (r - 200) / 210; c.beginPath(); c.ellipse(0, 10, r * 1.5, r * 0.35, 0, 0, 7); c.stroke(); } c.globalAlpha = 1; }
  c.fillStyle = rgrad(c, 0, 0, 0, 420, [[0, 'rgba(140,160,210,0.22)'], [1, 'rgba(0,0,0,0)']]); c.fillRect(-500, -300, 1000, 600);
  c.fillStyle = '#15171c'; c.beginPath(); c.ellipse(0, 0, 300, 58, 0, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,190,120,0.16)'; c.beginPath(); c.ellipse(0, 22, 260, 30, 0, 0, Math.PI); c.fill();
  c.fillStyle = '#1e2128'; c.beginPath(); c.ellipse(0, -18, 150, 52, 0, Math.PI, 0); c.fill();
  c.strokeStyle = 'rgba(170,190,225,0.55)'; c.lineWidth = 5; c.beginPath(); c.ellipse(0, -4, 296, 52, 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
  if (luz > 0) { const cor = luz < 0.5 ? `rgba(110,170,255,${luz * 1.6})` : `rgba(240,246,255,${luz})`; c.fillStyle = cor;
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2 + T * 0.3, px = Math.cos(a) * 250, py = Math.sin(a) * 40 + 8; if (Math.sin(a) > -0.2) { c.beginPath(); c.arc(px, py, 10, 0, 7); c.fill(); } }
    c.beginPath(); c.ellipse(0, 40, 80 * luz, 14, 0, 0, 7); c.fill(); }
  c.restore();
}
const CEUS05 = { amanhecer: [[0, '#2a2a4a'], [0.5, '#a07088'], [1, '#e8a07a']], dia: [[0, '#8fb4d8'], [1, '#d8e4ea']], tarde: [[0, '#7aa0c8'], [1, '#e8d0a8']], noite: [[0, '#04060d'], [1, '#141a2c']] };
function ceuBaia(c, T, { hora = 'dia', ox = 960, oy = 260, os = 1, luz = 0, feixe = 0, ang = 0, zumbido = 0, semOvni = 0, helis = 0 } = {}) {
  c.fillStyle = vgrad(c, -300, 720, CEUS05[hora]); c.fillRect(-800, -400, W + 1600, 1300);
  if (hora === 'noite') particulas(c, T, 120, 5, { area: [-400, -300, W + 800, 700], cor: '#dfe6ff', tam: [0.6, 1.7], vel: [0, 0, 0, 0], brilho: 0.7 });
  if (helis) for (let i = 0; i < helis; i++) helicoptero(c, (300 + i * 620 + T * 40 * (i % 2 ? -1 : 1)) % 2200 - 100, 170 + i * 75, 0.45, T + i, i % 2 ? -1 : 1, hora === 'noite');
  if (!semOvni) ovni(c, ox, oy, os, T, { luz, feixe, ang, zumbido });
  const esc = hora === 'noite' ? 0.35 : hora === 'amanhecer' ? 0.6 : 1;
  morrosRio(c, 660, 300, shade('#4a5a6a', esc), 4, { casas: 0.4, luzes: hora === 'noite' ? 1 : 0 });
  c.fillStyle = vgrad(c, 640, 800, [[0, shade('#4a7090', esc)], [1, shade('#2a4a66', esc)]]); c.fillRect(-800, 640, W + 1600, 200);
  c.fillStyle = `rgba(255,255,255,${0.12 + 0.3 * luz})`; for (let i = 0; i < 10; i++) c.fillRect(-300 + ((i * 337 + T * 30) % 2400), 670 + i * 14, 140, 3);
  skyline(c, 77, 860, 220, shade('#3a4048', esc), { janelas: hora === 'noite' ? 0.4 : 0.1, corJanela: '#f2c27a' });
  c.fillStyle = shade('#2c2f34', esc); c.fillRect(-800, 860, W + 1600, 600);
  if (luz > 0.3) { c.fillStyle = `rgba(220,235,255,${0.25 * luz})`; c.fillRect(-800, -400, W + 1600, 1900); }
}
function lajeBaia(c, T, { noite = 1, luz = 0, feixe = 0, ang = 0, zumbido = 0, semOvni = 0, ox = 1180, oy = 200, os = 0.7, hora, fio = 1 } = {}) {
  ceuBaia(c, T, { hora: hora || (noite ? 'noite' : 'dia'), ox, oy, os, luz, feixe, ang, zumbido, semOvni });
  const e = noite ? 0.4 : 1;
  c.fillStyle = shade('#6c6a64', e); c.fillRect(-800, 760, W + 1600, 600);
  c.fillStyle = shade('#55534d', e); c.fillRect(-800, 740, W + 1600, 30);
  c.fillStyle = shade('#4c4b47', e); c.fillRect(-380, 420, 320, 330); c.fillStyle = shade('#3d3c39', e); c.fillRect(-380, 420, 320, 40);
  if (fio) { c.strokeStyle = shade('#3a3a3a', e); c.lineWidth = 3; c.beginPath(); c.moveTo(-800, 600); c.quadraticCurveTo(400, 640, 2600, 590); c.stroke();
  if (noite) { c.fillStyle = 'rgba(255,190,110,0.5)'; c.beginPath(); c.arc(220, 610, 7, 0, 7); c.arc(900, 628, 7, 0, 7); c.arc(1600, 612, 7, 0, 7); c.fill(); } }
}
function helicoptero(c, x, y, s, T, dir = 1, noite = 0) {
  c.save(); c.translate(x, y); c.scale(s * dir, s);
  c.fillStyle = '#2a2e34'; rr(c, -90, -40, 170, 70, 30); c.fill(); c.fillRect(60, -18, 190, 14); c.fillRect(236, -46, 12, 44);
  c.fillStyle = '#9ec0d8'; rr(c, -84, -32, 60, 40, 16); c.fill();
  c.fillRect(-60, 34, 120, 6); c.fillStyle = '#2a2e34'; c.fillRect(-4, -56, 8, 18);
  c.strokeStyle = 'rgba(40,44,50,0.7)'; c.lineWidth = 6; const r = 170 * Math.abs(Math.cos(T * 30)); c.beginPath(); c.moveTo(-r, -58); c.lineTo(r, -58); c.stroke();
  if (noite && Math.sin(T * 7) > 0.4) { c.fillStyle = '#ff4a3a'; c.beginPath(); c.arc(240, -46, 9, 0, 7); c.fill(); }
  c.restore();
}
function drone(c, x, y, s, T) {
  c.save(); c.translate(x, y + Math.sin(T * 3) * 6); c.scale(s, s);
  c.fillStyle = '#e8e8e4'; rr(c, -40, -14, 80, 28, 10); c.fill(); c.strokeStyle = '#3a3a3a'; c.lineWidth = 6;
  for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(0, 0); c.lineTo(sx * 70, -18); c.stroke(); c.fillStyle = 'rgba(60,60,60,0.5)'; c.beginPath(); c.ellipse(sx * 70, -24, 44 * Math.abs(Math.cos(T * 40 + sx)) + 6, 6, 0, 0, 7); c.fill(); }
  c.fillStyle = '#222'; c.beginPath(); c.arc(0, 18, 10, 0, 7); c.fill(); c.restore();
}
function droneMao() { return (c, T) => { c.save(); c.translate(20, -30); c.scale(1.1, 1.1); drone(c, 0, 0, 1, 0); c.restore(); }; }
function supermercado(c, T, { cheio = 0.12 } = {}) {
  prateleiras(c, T, { cheio, cor: '#c8c2b0' });
  c.fillStyle = '#b8202a'; c.fillRect(-600, 48, W + 1200, 64); c.fillStyle = '#f2efe9'; c.font = '700 44px Oswald'; c.fillText('MERCADO DO BAIRRO', 160, 96);
  c.fillStyle = 'rgba(255,255,230,0.12)'; for (let i = 0; i < 5; i++) c.fillRect(100 + i * 400, 100, 200, 10);
}
function carrinho(c, x, y, s = 1, cheio = 1) {
  c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#a8acb0'; c.lineWidth = 6;
  c.strokeRect(-90, -120, 180, 100); for (let i = -60; i < 90; i += 30) { c.beginPath(); c.moveTo(i, -120); c.lineTo(i, -20); c.stroke(); }
  c.beginPath(); c.moveTo(90, -120); c.lineTo(130, -160); c.stroke();
  const r = rng(11); for (let i = 0; i < 9 * cheio; i++) { c.fillStyle = ['#a03a2a', '#d8b040', '#3a6a9a', '#e8e0c8', '#f2f2f2'][i % 5]; c.fillRect(-80 + (i % 4) * 40, -170 + Math.floor(i / 4) * 30 + r() * 8, 36, 50); }
  c.fillStyle = '#333'; for (const px of [-70, 70]) { c.beginPath(); c.arc(px, 0, 12, 0, 7); c.fill(); } c.restore();
}
function engarrafamento(c, T, { noite = 1 } = {}) {
  c.fillStyle = vgrad(c, -300, 500, noite ? [[0, '#05070e'], [1, '#1a1e2c']] : CEUS05.tarde); c.fillRect(-800, -400, W + 1600, 1000);
  skyline(c, 33, 520, 300, noite ? '#0a0c14' : '#5a6068', { janelas: 0.3, corJanela: '#f2c27a' });
  c.fillStyle = '#26282c'; c.beginPath(); c.moveTo(-600, 1200); c.lineTo(880, 500); c.lineTo(1040, 500); c.lineTo(2500, 1200); c.fill();
  const r = rng(3);
  for (let fila_ = 0; fila_ < 3; fila_++) for (let k = 14; k >= 0; k--) {
    const p = k / 14, y = 510 + (1 - p) * 640, s = 0.12 + (1 - p) * 0.9, x = 960 + (fila_ - 1) * (40 + (1 - p) * 520);
    c.fillStyle = ['#8a2a20', '#2a4a6a', '#c8c4b8', '#3a3a3a', '#6a6a2a'][Math.floor(r() * 5)]; rr(c, x - 120 * s, y - 70 * s, 240 * s, 70 * s, 12 * s); c.fill();
    c.fillStyle = 'rgba(20,24,30,0.9)'; c.fillRect(x - 80 * s, y - 110 * s, 160 * s, 44 * s);
    c.fillStyle = `rgba(255,40,30,${0.6 + 0.3 * Math.sin(T * 2 + k)})`; c.fillRect(x - 110 * s, y - 50 * s, 40 * s, 16 * s); c.fillRect(x + 70 * s, y - 50 * s, 40 * s, 16 * s);
  }
  c.fillStyle = 'rgba(255,40,30,0.06)'; c.fillRect(-800, 400, W + 1600, 900);
}
// inserts
function telaVideoViral(c, T, { titulo = '', views = '', raio = 0 } = {}) {
  c.fillStyle = '#0a0a0c'; c.fillRect(0, 0, W, H); c.save(); c.translate(960, 540);
  c.fillStyle = '#1a1a1e'; rr(c, -560, -330, 1120, 660, 40); c.fill(); c.save(); c.beginPath(); rr(c, -530, -300, 1060, 520, 20); c.clip();
  c.translate(-960 * 0.55, -540 * 0.55 - 40); c.scale(0.55, 0.55); ceuBaia(c, T, { hora: 'dia', ox: 960, oy: 300 });
  if (raio) { c.strokeStyle = 'rgba(160,220,255,0.9)'; c.lineWidth = 14; c.beginPath(); c.moveTo(900, 330); c.lineTo(840, 520); c.lineTo(900, 600); c.lineTo(820, 820); c.stroke(); }
  c.restore(); c.fillStyle = '#f2efe9'; c.font = '700 40px Inter'; c.fillText(titulo, -510, 270); c.fillStyle = 'rgba(242,239,233,0.7)'; c.font = '400 30px Inter'; c.fillText(views, -510, 312);
  c.restore();
}
function telaTV05(c, T, faixa, sub) {
  c.fillStyle = '#16120e'; c.fillRect(0, 0, W, H); c.fillStyle = '#0b0c0e'; rr(c, 360, 170, 1200, 690, 16); c.fill();
  c.save(); c.beginPath(); c.rect(390, 200, 1140, 630); c.clip(); c.translate(390, 200); c.scale(1140 / W, 630 / H); ceuBaia(c, T, { hora: 'dia', oy: 300, helis: 2 }); c.restore();
  c.fillStyle = '#c62a24'; c.fillRect(390, 640, 1140, 90); c.fillStyle = '#f2efe9'; c.font = '700 50px Oswald'; c.fillText(faixa, 420, 705);
  c.fillStyle = 'rgba(0,0,0,0.6)'; c.fillRect(390, 730, 1140, 70); c.fillStyle = '#f2efe9'; c.font = '600 30px Inter'; c.fillText(sub, 420, 775);
}
function insertNumeros(c, T, nums, { atual = -1, cor = '#7ad0ff', titulo = '' } = {}) {
  c.fillStyle = '#05070c'; c.fillRect(0, 0, W, H); c.fillStyle = rgrad(c, 960, 540, 0, 800, [[0, 'rgba(40,90,160,0.35)'], [1, 'rgba(0,0,0,0)']]); c.fillRect(0, 0, W, H);
  c.textAlign = 'center'; c.textBaseline = 'middle'; const n = nums.length, passo = Math.min(300, 1600 / n);
  nums.forEach((v, i) => { const on = atual < 0 ? 1 : (i === atual ? 1 : i < atual ? 0.5 : 0.12); c.globalAlpha = on; c.fillStyle = i === atual ? '#f2efe9' : cor; c.font = '700 170px Oswald'; c.fillText(String(v), 960 + (i - (n - 1) / 2) * passo, 520); });
  c.globalAlpha = 1; if (titulo) { c.fillStyle = 'rgba(242,239,233,0.75)'; c.font = '400 44px Oswald'; c.fillText(titulo, 960, 760); }
  const a = 0.5 + 0.5 * Math.sin(T * 12); c.strokeStyle = `rgba(122,208,255,${0.4 * a})`; c.lineWidth = 3; c.beginPath(); for (let x = 300; x < 1620; x += 6) c.lineTo(x, 860 + Math.sin(x * 0.05 + T * 20) * 18 * a); c.stroke();
  c.textAlign = 'left'; c.textBaseline = 'alphabetic';
}
function insertComprimido(c, T) {
  c.fillStyle = '#e8ecef'; c.fillRect(0, 0, W, H); c.save(); c.translate(960, 540); c.rotate(-0.05);
  c.fillStyle = '#ffffff'; c.fillRect(-420, -220, 840, 440); c.fillStyle = '#2a6aa8'; c.fillRect(-420, -220, 840, 110);
  c.fillStyle = '#f2efe9'; c.font = '700 64px Oswald'; c.fillText('COMPRIMIDOS DE IODO', -390, -140); c.fillStyle = '#333'; c.font = '600 34px Inter'; c.fillText('Só com orientação da autoridade de saúde', -390, -40);
  c.fillStyle = '#c62a24'; c.font = '700 46px Oswald'; c.fillText('NÃO TOME POR CONTA PRÓPRIA', -390, 60); c.restore();
}
