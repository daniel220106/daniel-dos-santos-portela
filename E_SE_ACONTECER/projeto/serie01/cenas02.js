// Série 1, Parte 2: "O celular bom demais" (venceu a opção 2: o Caio escuta a dona Cida).
// Usa os utilitários de cenas01.js (caixa, txt, radial, raios, rua, celular, topoApp, anuncio, palavraT, pop, ease).
// A legenda fica em y≈420; o conteúdo das cenas começa abaixo de ~540.

// pop de um elemento quando a palavra começa (0 antes dela)
const naPalavra = (F, raiz, t, d = 0.32) => { const tp = palavraT(F, raiz); return tp === null ? 0 : pop((t - tp + 0.08) / d); };

function garagem(c, abre = 1) {
  c.fillStyle = '#6f675e'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#8a8176'; for (let y = 0; y < 1300; y += 90) for (let x = (y / 90 % 2) * 60; x < W; x += 120) c.fillRect(x + 4, y + 4, 112, 82);
  c.fillStyle = '#4e4a45'; c.fillRect(0, 1300, W, 620); c.strokeStyle = TR; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 1300); c.lineTo(W, 1300); c.stroke();
  // caixas e prateleira ao fundo
  caixa(c, 60, 980, 220, 160, '#b08a5a', 6, 5); caixa(c, 110, 860, 160, 120, '#c29c6a', 6, 5); caixa(c, 820, 1010, 200, 130, '#a07c50', 6, 5);
  caixa(c, 700, 640, 330, 30, '#7a5236', 6, 5);
  // portão de enrolar subindo
  if (abre < 1) {
    const h = 1300 * (1 - abre);
    c.fillStyle = '#9aa3ad'; c.fillRect(0, 0, W, h);
    c.strokeStyle = '#6d757e'; c.lineWidth = 5; for (let y = 30; y < h; y += 44) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    c.strokeStyle = TR; c.lineWidth = 8; c.beginPath(); c.moveTo(0, h); c.lineTo(W, h); c.stroke();
  }
}
function poeira(c, t, n = 26, a = 0.5) {
  c.fillStyle = `rgba(235,225,205,${a})`;
  for (let i = 0; i < n; i++) { const x = (i * 137 + t * 22 * (1 + i % 3)) % W, y = 560 + ((i * 251 + Math.sin(t + i) * 40) % 1200); c.beginPath(); c.arc(x, y, 4 + (i % 4) * 2, 0, 7); c.fill(); }
}
// Vitrola antiga em caixa de madeira. (x, y) = base; suja 0..1
function vitrola(c, x, y, s = 1, { suja = 1, t = 0, gira = 0 } = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  for (const px of [-190, 190]) caixa(c, px - 14, -70, 28, 70, '#5a3a22', 4, 5);                      // pés
  caixa(c, -240, -300, 480, 240, '#8a5a34', 18, 7);                                                   // corpo
  caixa(c, -205, -270, 250, 180, '#6e4527', 10, 5);                                                   // painel (alto-falante)
  c.strokeStyle = 'rgba(30,20,12,0.6)'; c.lineWidth = 4; for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(-195, -250 + k * 28); c.lineTo(35, -250 + k * 28); c.stroke(); }
  for (const [kx, kr] of [[110, 26], [180, 22]]) { c.fillStyle = '#d9b46a'; c.strokeStyle = TR; c.lineWidth = 5; c.beginPath(); c.arc(kx, -180, kr, 0, 7); c.fill(); c.stroke(); }
  caixa(c, -255, -330, 510, 36, '#6e4527', 10, 6);                                                    // tampo
  // prato com disco
  c.fillStyle = '#1b1b22'; c.strokeStyle = TR; c.lineWidth = 5; c.beginPath(); c.ellipse(-40, -350, 170, 42, 0, 0, 7); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.18)'; c.lineWidth = 3; for (const r of [130, 100, 70]) { c.beginPath(); c.ellipse(-40, -350, r, r * 0.25, 0, gira * t, gira * t + 2.2); c.stroke(); }
  c.fillStyle = '#e8414b'; c.beginPath(); c.ellipse(-40, -350, 40, 11, 0, 0, 7); c.fill();
  // braço
  c.strokeStyle = '#c9c9d1'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(190, -360); c.lineTo(160, -400); c.lineTo(40, -360); c.stroke();
  c.fillStyle = '#c9c9d1'; c.beginPath(); c.arc(190, -360, 16, 0, 7); c.fill();
  if (suja) {
    c.fillStyle = `rgba(190,180,160,${0.55 * suja})`; for (let k = 0; k < 18; k++) { c.beginPath(); c.arc(-220 + (k * 71) % 440, -310 + (k * 43) % 240, 10 + (k % 3) * 6, 0, 7); c.fill(); }
    c.strokeStyle = `rgba(235,235,235,${0.7 * suja})`; c.lineWidth = 2;                             // teia no canto
    for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(240, -300); c.lineTo(240 - 70 + k * 18, -300 + 70 - k * 18 + (k ? 0 : 0)); c.stroke(); }
    for (const r of [30, 55]) { c.beginPath(); c.arc(240, -300, r, Math.PI / 2, Math.PI); c.stroke(); }
  }
  c.restore();
}
// Balão de conversa dentro do celular
function balao(c, x, y, w, texto, direita, cor, k = 1, tam = 36) {
  if (k <= 0) return;
  c.save(); c.translate(direita ? x + w : x, y); c.scale(k, k);
  c.font = `600 ${tam}px Inter`; const lw = Math.min(w, c.measureText(texto).width + 60);
  caixa(c, direita ? -lw : 0, 0, lw, tam + 54, cor, 26, 3);
  txt(c, texto, direita ? -lw + 30 : 30, (tam + 54) / 2 + 2, tam, direita ? '#fff' : TR, 600, 'Inter', 'left');
  c.restore();
}
function placa(c, x, y, texto, k, rot = 0, cor = '#e02f3c', tam = 72) {
  if (k <= 0) return;
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k);
  c.font = `700 ${tam}px Oswald`; const w = c.measureText(texto).width + 80;
  caixa(c, -w / 2, -tam * 0.85, w, tam * 1.7, cor, 22, 7); txt(c, texto, 0, 4, tam, '#fff');
  c.restore();
}
const fotoIphone = (c, fx, fy, fw, fh) => { c.fillStyle = '#e9e4f5'; c.fillRect(fx, fy, fw, fh); caixa(c, fx + fw / 2 - 90, fy + 40, 180, 350, '#2b2b33', 30, 6); c.fillStyle = '#6b7bd6'; c.beginPath(); c.roundRect(fx + fw / 2 - 74, fy + 56, 148, 318, 22); c.fill(); };
const fotoVitrola = (c, fx, fy, fw, fh) => { c.fillStyle = '#e6dccb'; c.fillRect(fx, fy, fw, fh); vitrola(c, fx + fw / 2, fy + fh - 20, 0.75); };

const CENAS2 = [
  // 0: vocês escolheram
  (c, t, l) => {
    radial(c, '#3a2f6b', '#120d24'); raios(c, t, 'rgba(255,255,255,0.05)');
    const k = pop((l - 0.1) / 0.35); c.save(); c.translate(540, 690); c.scale(k, k);
    txt(c, 'VOCÊS ESCOLHERAM', 0, -40, 86, '#ffd23a');
    c.fillStyle = '#c2414e'; c.strokeStyle = TR; c.lineWidth = 10; c.beginPath(); c.arc(0, 150, 110, 0, 7); c.fill(); c.stroke(); txt(c, '2', 0, 158, 150, '#fff');
    c.restore();
    boneco(c, 320, 1780, 1.25, { quem: 'caio', expr: 'feliz', pose: 'lado', olhar: [1, 0], respiro: Math.sin(t * 2.3) });
    boneco(c, 770, 1780, 1.25, { quem: 'cida', expr: 'convencido', pose: 'bracos_cruzados', virado: true, respiro: Math.sin(t * 2) });
  },
  // 1: o anúncio do iPhone (o mesmo da Parte 1)
  (c, t, l, F) => {
    radial(c, '#3a2f4f', '#140f1e');
    celular(c, 540, 1200, 660, 1120, (c, x, y, w) => {
      topoApp(c, x, y, w, 'Marketplace');
      anuncio(c, x, y + 180, w, { foto: fotoIphone, titulo: 'iPhone novinho', preco: 'R$ 400', sub: 'Sem caixa · sem nota · urgente', corPreco: '#e02f3c' });
    });
    placa(c, 230, 700, 'SEM CAIXA', naPalavra(F, 'caixa', t), -0.12, '#e02f3c', 60);
    placa(c, 850, 780, 'SEM NOTA', naPalavra(F, 'nota', t), 0.12, '#e02f3c', 60);
  },
  // 2: dona Cida: pede o IMEI
  (c, t, l, F) => {
    radial(c, '#ffe27a', '#f2a93b'); raios(c, t, 'rgba(255,255,255,0.16)');
    c.save(); c.translate(540, 1380); c.scale(2.5, 2.5); cabecaBoneco(c, ELENCO.cida, { expr: 'convencido', olhar: [0, 0], boca: Math.abs(Math.sin(t * 10)) * 0.4 * (l < 2.6) }); c.restore();
    const k = naPalavra(F, 'imei', t); if (k > 0) { c.save(); c.translate(540, 760); c.rotate(-0.05); c.scale(k, k); caixa(c, -330, -120, 660, 240, '#fff', 30, 9); txt(c, 'PEDE O', 0, -50, 60, '#6b6b78'); txt(c, 'IMEI', 0, 40, 130, '#e02f3c'); c.restore(); }
  },
  // 3: o que é o IMEI: *#06#
  (c, t, l, F) => {
    radial(c, '#2d3a6b', '#10152b');
    placa(c, 540, 640, 'IMEI = RG DO CELULAR', pop((l - 0.2) / 0.35), 0, '#1877f2', 64);
    const ordem = ['asterisco', 'jogo', 'zero', 'seis'], simb = ['*', '#', '0', '6'];
    let dig = ''; ordem.forEach((r, i) => { const tp = palavraT(F, r); if (tp !== null && t > tp) dig += simb[i]; });
    const ultimoJogo = F.palavras.filter(p => p.t.toLowerCase().startsWith('jogo')).pop();
    if (ultimoJogo && t > ultimoJogo.a && dig.length === 4) dig += '#';
    celular(c, 540, 1290, 600, 980, (c, x, y, w, h) => {
      c.fillStyle = '#fff'; c.fillRect(x, y, w, h);
      txt(c, dig || ' ', x + w / 2, y + 150, 110, TR, 700, 'Oswald');
      const teclas = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
      teclas.forEach((tc, i) => { const cx = x + w / 2 + ((i % 3) - 1) * 170, cy = y + 330 + Math.floor(i / 3) * 150; const on = dig.length && dig[dig.length - 1] === tc && (t * 4 % 1) < 0.7;
        c.fillStyle = on ? '#1877f2' : '#e8eaee'; c.beginPath(); c.arc(cx, cy, 62, 0, 7); c.fill(); txt(c, tc, cx, cy + 4, 60, on ? '#fff' : TR, 600, 'Inter'); });
      if (dig.length === 5) { const k = pop((t - ultimoJogo.b) / 0.3); if (k > 0) { c.save(); c.translate(x + w / 2, y + h / 2); c.scale(k, k); caixa(c, -260, -110, 520, 220, '#1b1b22', 26, 0); txt(c, 'IMEI', 0, -45, 44, '#9aa0a8', 600, 'Inter'); txt(c, '35 820 914 772 0', 0, 30, 54, '#fff', 700, 'Oswald'); c.restore(); } }
    });
  },
  // 4: o vendedor enrola
  (c, t, l, F) => {
    radial(c, '#2d3a6b', '#10152b');
    celular(c, 540, 1230, 700, 1160, (c, x, y, w) => {
      topoApp(c, x, y, w, 'Vendedor · iPhone');
      balao(c, x + 30, y + 200, w - 60, 'Me manda o IMEI?', true, '#1877f2', pop((l - 0.2) / 0.3));
      balao(c, x + 30, y + 330, w - 60, 'Depois eu mando', false, '#fff', naPalavra(F, 'depois', t));
      balao(c, x + 30, y + 460, w - 60, 'Tem outro interessado', false, '#fff', naPalavra(F, 'outro', t));
      balao(c, x + 30, y + 590, w - 60, 'Faz o Pix AGORA!!', false, '#ffd6d9', naPalavra(F, 'pix', t), 40);
    });
    const tp = palavraT(F, 'pix'); boneco(c, 880, 1920, 0.9, { quem: 'caio', expr: tp !== null && t > tp ? 'preocupado' : 'normal', pose: 'lado', virado: true });
  },
  // 5: três sinais de golpe
  (c, t, l, F) => {
    radial(c, '#c2414e', '#3a0f18'); raios(c, t, 'rgba(255,255,255,0.05)');
    placa(c, 540, 680, 'PRESSA', naPalavra(F, 'pressa', t), -0.06);
    placa(c, 540, 880, 'SEM NOTA', naPalavra(F, 'sem', t), 0.05);
    placa(c, 540, 1080, 'BARATO DEMAIS', naPalavra(F, 'preço', t), -0.04);
    const k = naPalavra(F, 'três', t); if (k > 0) { c.save(); c.translate(540, 1290); c.scale(k, k); txt(c, '= 3 SINAIS DE GOLPE', 0, 0, 74, '#ffd23a'); c.restore(); }
    boneco(c, 540, 1950, 1.1, { quem: 'caio', expr: 'choque', pose: 'maos_cabeca', boca: 0.6 });
  },
  // 6: consulta no Celular Legal (Anatel)
  (c, t, l, F) => {
    radial(c, '#2d6b5a', '#0f2b24');
    const tc = palavraT(F, 'consultou'), prog = tc === null ? 0 : ease((t - tc - 0.3) / 3.0);
    celular(c, 540, 1240, 680, 1100, (c, x, y, w) => {
      c.fillStyle = '#1f6f5c'; c.fillRect(x, y, w, 160); txt(c, 'Celular Legal', x + w / 2, y + 80, 48, '#fff', 700, 'Inter'); txt(c, 'Anatel · consulta de IMEI', x + w / 2, y + 128, 28, '#cfeee5', 600, 'Inter');
      txt(c, 'Digite o IMEI', x + 50, y + 260, 34, '#6b6b78', 600, 'Inter', 'left');
      caixa(c, x + 40, y + 290, w - 80, 110, '#fff', 16, 4); txt(c, '35 820 914 772 0', x + 70, y + 348, 50, TR, 700, 'Oswald', 'left');
      caixa(c, x + 40, y + 440, w - 80, 110, prog > 0 ? '#178a6e' : '#1f6f5c', 55, 0); txt(c, prog > 0 && prog < 1 ? 'CONSULTANDO…' : 'CONSULTAR', x + w / 2, y + 497, 44, '#fff');
      if (prog > 0) { caixa(c, x + 40, y + 600, w - 80, 34, '#e3e6ea', 17, 0); caixa(c, x + 40, y + 600, Math.max(34, (w - 80) * prog), 34, '#1d9a5b', 17, 0); }
    });
    placa(c, 870, 700, 'GRÁTIS', naPalavra(F, 'graça', t), 0.12, '#1d9a5b', 64);
    boneco(c, 160, 1920, 0.9, { quem: 'caio', expr: 'normal', pose: 'celular', telaCelular: '#1f6f5c' });
  },
  // 7: resultado: IMPEDIDO
  (c, t, l, F) => {
    radial(c, '#2a2a33', '#0c0c10');
    celular(c, 540, 1240, 680, 1100, (c, x, y, w) => {
      c.fillStyle = '#1f6f5c'; c.fillRect(x, y, w, 160); txt(c, 'Resultado', x + w / 2, y + 85, 48, '#fff', 700, 'Inter');
      txt(c, 'IMEI 35 820 914 772 0', x + w / 2, y + 260, 36, '#6b6b78', 600, 'Inter');
      const k = naPalavra(F, 'impedido', t, 0.25); if (k > 0) { c.save(); c.translate(x + w / 2, y + 470); c.rotate(-0.08); c.scale(k * 1.0, k * 1.0); c.strokeStyle = '#e02f3c'; c.lineWidth = 14; c.strokeRect(-270, -100, 540, 200); txt(c, 'IMPEDIDO', 0, 8, 120, '#e02f3c'); c.restore(); }
      const k2 = naPalavra(F, 'roubo', t); if (k2 > 0) { c.save(); c.translate(x + w / 2, y + 720); c.scale(k2, k2); caixa(c, -280, -60, 560, 120, '#ffe3e5', 20, 4); txt(c, 'Registro de roubo', 0, 4, 48, '#b0222e', 700, 'Inter'); c.restore(); }
    });
    if (palavraT(F, 'impedido') !== null && t > palavraT(F, 'impedido') && t < palavraT(F, 'impedido') + 0.15) { c.fillStyle = 'rgba(224,47,60,0.35)'; c.fillRect(0, 0, W, H); }
  },
  // 8: não comprou, os R$ 200 ficaram
  (c, t, l, F) => {
    rua(c);
    const k = pop((l - 1.6) / 0.35); if (k > 0) { c.save(); c.translate(540, 760); c.scale(k, k); caixa(c, -300, -110, 600, 220, '#1d9a5b', 34, 9); txt(c, 'R$ 200 ✓', 0, 8, 120, '#fff'); c.restore(); }
    boneco(c, 540, 1640, 1.4, { quem: 'caio', expr: l > 1.4 ? 'feliz' : 'normal', pose: l > 1.4 ? 'comemorar' : 'lado', respiro: Math.sin(t * 2.4), naMao: l > 1.4 ? (c, x, y) => { caixa(c, x - 45, y - 30, 90, 50, '#7fd18b', 8, 4); txt(c, 'R$', x, y - 4, 28, '#1d6b42'); } : null });
  },
  // 9: o sorrisinho da dona Cida
  (c, t, l) => {
    radial(c, '#e0668e', '#5a1830');
    c.save(); c.translate(540, 1250); c.scale(2.7, 2.7); c.rotate(Math.sin(t * 1.6) * 0.04); cabecaBoneco(c, ELENCO.cida, { expr: l > 2.2 ? 'convencido' : 'normal', olhar: [0.5, 0] }); c.restore();
    if (l > 2.4) { c.fillStyle = 'rgba(255,255,255,0.9)'; for (const [x, y] of [[250, 820], [830, 900], [780, 700]]) { const s = 20 + 8 * Math.sin(t * 6 + x); c.beginPath(); c.moveTo(x, y - s); c.lineTo(x + 6, y - 6); c.lineTo(x + s, y); c.lineTo(x + 6, y + 6); c.lineTo(x, y + s); c.lineTo(x - 6, y + 6); c.lineTo(x - s, y); c.lineTo(x - 6, y - 6); c.fill(); } }
  },
  // 10: a garagem abre: vitrola empoeirada
  (c, t, l, F) => {
    const abre = ease((l - 0.3) / 1.6);
    garagem(c, abre);
    if (abre > 0.3) { vitrola(c, 600, 1620, 1.25, { suja: 1, t }); poeira(c, t, 30, 0.45 * abre); }
    boneco(c, 170, 1700, 1.05, { quem: 'cida', expr: 'feliz', pose: 'apontar', respiro: Math.sin(t * 2) });
    const k = naPalavra(F, 'vitrola', t); placa(c, 600, 700, 'VITROLA ANTIGA', k, -0.05, '#7a5236', 70);
  },
  // 11: "vende isso aqui pra mim"
  (c, t, l, F) => {
    garagem(c);
    vitrola(c, 540, 1560, 0.95, { suja: 1, t });
    boneco(c, 190, 1740, 1.15, { quem: 'cida', expr: 'convencido', pose: 'apontar', boca: Math.abs(Math.sin(t * 9)) * 0.4 * (l > 0.6), respiro: Math.sin(t * 2) });
    const tv = palavraT(F, 'vende');
    boneco(c, 880, 1740, 1.15, { quem: 'caio', expr: tv !== null && t > tv ? 'choque' : 'normal', pose: tv !== null && t > tv ? 'maos_cabeca' : 'lado', virado: true, boca: 0.5 });
  },
  // 12: a resposta da IA: até R$ 1.500
  (c, t, l, F) => {
    radial(c, '#2b2b3a', '#0e0e16');
    celular(c, 540, 1230, 700, 1160, (c, x, y, w, h) => {
      c.fillStyle = '#ffffff'; c.fillRect(x, y, w, h); c.fillStyle = '#202123'; c.fillRect(x, y, w, 150); txt(c, 'Chat com IA', x + w / 2, y + 90, 46, '#fff', 700, 'Inter');
      const kf = pop((l - 0.4) / 0.3); if (kf > 0) { c.save(); c.translate(x + w - 60, y + 200); c.scale(kf, kf); caixa(c, -330, 0, 330, 260, '#e6dccb', 22, 4); vitrola(c, -165, 240, 0.48); c.restore(); }
      const kr = naPalavra(F, 'resposta', t, 0.3);
      if (kr > 0) { c.save(); c.translate(x + 40, y + 520); c.scale(kr, kr); caixa(c, 0, 0, w - 120, 300, '#f0f1f4', 26, 3);
        txt(c, 'Uma vitrola antiga', 30, 60, 38, TR, 600, 'Inter', 'left'); txt(c, 'dessas pode valer', 30, 115, 38, TR, 600, 'Inter', 'left');
        const km = naPalavra(F, 'mil', t); if (km > 0) txt(c, 'até R$ 1.500', 30, 210, 76, '#1d9a5b', 700, 'Oswald', 'left');
        c.restore(); }
    });
    const km = naPalavra(F, 'mil', t); if (km > 0) { c.save(); c.translate(880, 1820); c.scale(km, km); boneco(c, 0, 0, 0.85, { quem: 'caio', expr: 'feliz', pose: 'comemorar' }); c.restore(); }
  },
  // 13: a dona Cida ri: não vale nem R$ 200
  (c, t, l, F) => {
    garagem(c);
    vitrola(c, 760, 1640, 0.85, { suja: 1, t });
    const riso = l < 1.4;
    boneco(c, 330, 1720, 1.35, { quem: 'cida', expr: riso ? 'feliz' : 'convencido', pose: riso ? 'maos_cabeca' : 'apontar', boca: riso ? Math.abs(Math.sin(t * 12)) * 0.8 : Math.abs(Math.sin(t * 9)) * 0.35, inclinar: riso ? Math.sin(t * 12) * 0.05 : 0, respiro: Math.sin(t * 2) });
    placa(c, 720, 720, 'R$ 1.500?', naPalavra(F, 'mil', t), 0.08, '#6b6b78', 80);
    const kn = naPalavra(F, 'nem', t); if (kn > 0) placa(c, 540, 960, 'NÃO VALE NEM R$ 200', kn, -0.05, '#e02f3c', 66);
  },
  // 14: anúncio por R$ 1.500 · 2 dias depois · "dou 200"
  (c, t, l, F) => {
    radial(c, '#2d3a6b', '#10152b');
    const td = palavraT(F, 'dois'), depois = td !== null && t > td;
    celular(c, 540, 1240, 680, 1120, (c, x, y, w) => {
      if (!depois) { topoApp(c, x, y, w, 'Novo anúncio'); anuncio(c, x, y + 180, w, { foto: fotoVitrola, titulo: 'Vitrola antiga, raridade', preco: 'R$ 1.500', sub: 'Retirar no local · a 1 km', corPreco: '#1d9a5b' }); }
      else { topoApp(c, x, y, w, 'Mensagens (1)'); balao(c, x + 30, y + 220, w - 60, 'Dou 200', false, '#fff', naPalavra(F, 'dou', t), 54); }
    });
    if (depois) { const k = pop((t - td + 0.05) / 0.3); placa(c, 540, 680, '2 DIAS DEPOIS…', k, 0, '#1b1b22', 70); }
    boneco(c, 900, 1940, 0.9, { quem: 'caio', expr: depois ? 'tedio' : 'convencido', pose: 'lado', virado: true });
  },
  // 15: enquete da Parte 3
  (c, t, l, F) => {
    radial(c, '#3a2f6b', '#120d24'); raios(c, t, 'rgba(255,255,255,0.05)');
    txt(c, 'O QUE O CAIO FAZ?', 540, 330, 104, '#ffd23a');
    const op = (n, y, cor, titulo, quem, k, dest) => {
      if (k <= 0) return;
      c.save(); c.translate(540, y); c.scale(k * (dest ? 1.04 : 1), k * (dest ? 1.04 : 1));
      caixa(c, -470, -270, 940, 540, cor, 40, dest ? 12 : 8);
      c.fillStyle = '#120d18'; c.beginPath(); c.arc(-370, -170, 70, 0, 7); c.fill(); txt(c, n, -370, -164, 100, '#fff');
      txt(c, titulo[0], -60, -40, 74, '#fff'); txt(c, titulo[1], -60, 50, 74, '#fff');
      boneco(c, 320, 255, 0.8, quem);
      c.restore();
    };
    const t1 = palavraT(F, 'espera'), t2 = palavraT(F, 'aceita'), tc = palavraT(F, 'comenta');
    const k1 = t1 !== null ? pop((t - t1 + 0.15) / 0.35) : 1, k2 = t2 !== null ? pop((t - t2 + 0.15) / 0.35) : 1;
    const d1 = t1 !== null && t > t1 && (t2 === null || t < t2), d2 = t2 !== null && t > t2 && (tc === null || t < tc);
    op('1', 760, '#1d9a5b', ['ESPERA OS', 'R$ 1.500'], { quem: 'caio', expr: 'convencido', pose: 'bracos_cruzados' }, k1, d1);
    op('2', 1360, '#c2414e', ['ACEITA OS', 'R$ 200'], { quem: 'caio', expr: 'feliz', pose: 'comemorar', naMao: (c, x, y) => { caixa(c, x - 45, y - 30, 90, 50, '#7fd18b', 8, 4); txt(c, 'R$', x, y - 4, 28, '#1d6b42'); } }, k2, d2);
    if (tc !== null && t > tc - 0.1) { const k = pop((t - tc + 0.1) / 0.35); c.save(); c.translate(540, 1760); c.scale(k, k); caixa(c, -430, -75, 860, 150, '#ffd23a', 75, 8); txt(c, 'COMENTA 1 OU 2', 0, 6, 72, '#120d18'); c.restore(); }
  },
];
