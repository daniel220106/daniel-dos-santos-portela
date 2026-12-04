// Série 1, Parte 3: "A vitrola" (venceu a opção 1: esperar). Ideia dos comentários: anunciar por R$ 899.
// Usa os utilitários de cenas01.js e cenas02.js (caixa, txt, radial, raios, ceu, rua, celular, topoApp, anuncio,
// palavraT, pop, ease, naPalavra, garagem, poeira, vitrola, balao, placa, fotoVitrola).
// A legenda fica em y≈420; o conteúdo das cenas começa abaixo de ~540.

// o colecionador e o senhor da feira (mesmo boneco do vídeo longo)
if (!ELENCO.senhor) ELENCO.senhor = { pele: '#e8c2a0', cabelo: '#bdb6ae', estiloCabelo: 'careca', moletom: '#7a8f5a', calca: '#4a4a52', tenis: '#4a3426', bochecha: '#e29a86', camisa: true, gravata: '#7a8f5a' };

// feira de domingo: barracas listradas
function feira3(c) {
  ceu(c, 0);
  const base = 1300;
  for (let i = 0, x = -60; x < W; i++, x += 390) {
    const cor = ['#e8414b', '#1d9a5b', '#3a7bd5', '#f2b544'][i % 4];
    c.strokeStyle = TR; c.lineWidth = 10; c.beginPath(); c.moveTo(x + 20, base); c.lineTo(x + 20, base - 420); c.moveTo(x + 350, base); c.lineTo(x + 350, base - 420); c.stroke();
    for (let k = 0; k < 6; k++) { c.fillStyle = k % 2 ? '#fff' : cor; c.beginPath(); c.moveTo(x + k * 62, base - 420); c.lineTo(x + k * 62 + 62, base - 420); c.lineTo(x + k * 62 + 62, base - 370); c.quadraticCurveTo(x + k * 62 + 31, base - 340, x + k * 62, base - 370); c.closePath(); c.fill(); c.strokeStyle = TR; c.lineWidth = 4; c.stroke(); }
  }
  c.fillStyle = '#c9c2b6'; c.fillRect(0, base, W, H); c.strokeStyle = TR; c.lineWidth = 6; c.beginPath(); c.moveTo(0, base); c.lineTo(W, base); c.stroke();
}
// caixa de videogame (fechada): videogame, controle e jogos aparecendo
function caixaGame(c, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  caixa(c, -230, -260, 460, 260, '#c29c6a', 8, 6); c.fillStyle = '#a88350'; c.fillRect(-230, -260, 460, 40);
  caixa(c, -150, -330, 300, 90, '#1b1b22', 10, 5); caixa(c, 60, -360, 110, 60, '#444', 20, 4);
  for (let k = 0; k < 3; k++) caixa(c, -200 + k * 40, -310, 34, 70, ['#e8414b', '#3a7bd5', '#1d9a5b'][k], 4, 4);
  c.restore();
}
const notas = (c, x, y) => { for (let k = 0; k < 3; k++) caixa(c, x - 45 + k * 4, y - 30 - k * 10, 90, 50, '#7fd18b', 8, 4); txt(c, 'R$', x + 8, y - 22, 28, '#1d6b42'); };
const REC = (c, t, k) => { if (k <= 0) return; c.save(); c.translate(860, 640); c.scale(k, k); caixa(c, -110, -42, 220, 84, 'rgba(20,16,26,0.85)', 16, 4); c.fillStyle = Math.sin(t * 8) > 0 ? '#ff3b4a' : '#7a1d24'; c.beginPath(); c.arc(-62, 0, 18, 0, 7); c.fill(); txt(c, 'REC', 22, 4, 48, '#fff'); c.restore(); };

const CENAS3 = [
  // 0: vocês escolheram 1 (esperar)
  (c, t, l) => {
    radial(c, '#2f5a3f', '#0f2418'); raios(c, t, 'rgba(255,255,255,0.05)');
    const k = pop((l - 0.1) / 0.35); c.save(); c.translate(540, 690); c.scale(k, k);
    txt(c, 'VOCÊS ESCOLHERAM', 0, -40, 86, '#ffd23a');
    c.fillStyle = '#1d9a5b'; c.strokeStyle = TR; c.lineWidth = 10; c.beginPath(); c.arc(0, 150, 110, 0, 7); c.fill(); c.stroke(); txt(c, '1', 0, 158, 150, '#fff');
    txt(c, 'ESPERAR', 0, 330, 80, '#fff');
    c.restore();
    boneco(c, 300, 1800, 1.2, { quem: 'caio', expr: 'convencido', pose: 'bracos_cruzados', respiro: Math.sin(t * 2.3) });
    boneco(c, 790, 1800, 1.2, { quem: 'cida', expr: 'feliz', pose: 'lado', virado: true, respiro: Math.sin(t * 2) });
  },
  // 1: a ideia dos comentários: abaixa pra 900
  (c, t, l, F) => {
    radial(c, '#3a2f6b', '#120d24');
    celular(c, 540, 1230, 680, 1100, (c, x, y, w) => {
      topoApp(c, x, y, w, 'Comentários', '#1b1b22');
      const ms = [['Espera que aparece comprador!', 'teve'], ['1!! Não aceita 200', 'comentários'], ['Abaixa pra 900 que sai!', 'abaixa']];
      ms.forEach(([m, p], i) => { const ky = y + 200 + i * 150; const k = naPalavra(F, p, t); if (k <= 0) return; c.fillStyle = ['#e8687a', '#3a7bd5', '#f2b544'][i]; c.beginPath(); c.arc(x + 70, ky + 45, 32, 0, 7); c.fill(); balao(c, x + 120, ky, w - 150, m, false, i === 2 ? '#fff4c2' : '#fff', k, 32); });
    });
    placa(c, 540, 640, 'IDEIA DE VOCÊS', naPalavra(F, 'ideia', t), -0.05, '#7b5cd6', 64);
  },
  // 2: R$ 899, preço quebrado
  (c, t, l, F) => {
    radial(c, '#2d3a6b', '#10152b');
    const t9 = palavraT(F, 'oitocentos'), novo = t9 !== null && t > t9 - 0.05;
    celular(c, 540, 1240, 680, 1120, (c, x, y, w) => {
      topoApp(c, x, y, w, 'Editar anúncio');
      anuncio(c, x, y + 180, w, { foto: fotoVitrola, titulo: 'Vitrola antiga, raridade', preco: novo ? 'R$ 899' : 'R$ 1.500', sub: 'Retirar no local · a 1 km', corPreco: novo ? '#e02f3c' : '#1d9a5b' });
    });
    placa(c, 540, 640, 'PREÇO QUEBRADO', naPalavra(F, 'quebrado', t), 0.05, '#e02f3c', 70);
    boneco(c, 910, 1960, 0.9, { quem: 'caio', expr: novo ? 'convencido' : 'normal', pose: 'apontar', virado: true });
  },
  // 3: limpou, testou com o disco do avô, gravou tocando
  (c, t, l, F) => {
    garagem(c, 1);
    const limpa = palavraT(F, 'limpou'), toca = palavraT(F, 'testou');
    const suja = limpa === null ? 1 : Math.max(0, 1 - ease((t - limpa) / 1.6));
    if (suja > 0.05) poeira(c, t, 18, 0.4 * suja);
    vitrola(c, 600, 1560, 1.05, { suja, t, gira: toca !== null && t > toca ? 1 : 0 });
    if (toca !== null && t > toca) { c.fillStyle = TR; c.font = '700 70px Oswald'; for (let i = 0; i < 3; i++) { const a = ((t * 0.8 + i / 3) % 1); c.globalAlpha = 1 - a; c.fillText('♪', 820 + i * 50, 1100 - a * 300); } c.globalAlpha = 1; }
    boneco(c, 210, 1800, 1.05, { quem: 'caio', expr: 'feliz', pose: palavraT(F, 'gravou') !== null && t > palavraT(F, 'gravou') ? 'celular' : 'aceno', respiro: Math.sin(t * 2.3) });
    REC(c, t, naPalavra(F, 'gravou', t));
  },
  // 4: onze mensagens
  (c, t, l, F) => {
    radial(c, '#2d3a6b', '#10152b');
    const ms = ['Ainda tem?', 'Ela toca mesmo?', 'Aceita 850?', 'Posso buscar hoje?', 'Vi o vídeo, que linda!', 'Tem mais disco?'];
    const t0 = palavraT(F, 'dia') || F.a;
    celular(c, 540, 1240, 680, 1120, (c, x, y, w) => {
      topoApp(c, x, y, w, 'Mensagens (11)');
      ms.forEach((m, i) => { const k = pop((t - t0 - i * 0.22) / 0.25); balao(c, x + 24, y + 190 + i * 140, w - 48, m, false, '#fff', k, 34); });
    });
    placa(c, 540, 640, '11 MENSAGENS', naPalavra(F, 'onze', t), -0.06, '#1d9a5b', 76);
  },
  // 5: o colecionador: dou 900 e levo agora
  (c, t, l, F) => {
    rua(c);
    vitrola(c, 540, 1560, 0.85, { suja: 0, t, gira: 1 });
    boneco(c, 170, 1800, 1.0, { quem: 'caio', expr: 'feliz', pose: 'lado', olhar: [1, 0] });
    const td = palavraT(F, 'dou');
    boneco(c, 900, 1800, 1.05, { quem: 'senhor', expr: td !== null && t > td ? 'feliz' : 'normal', pose: td !== null && t > td ? 'apontar' : 'lado', virado: true, naMao: td !== null && t > td ? notas : null, boca: td !== null && t > td && t < td + 1.6 ? Math.abs(Math.sin(t * 10)) * 0.45 : 0 });
    placa(c, 540, 680, 'DOU R$ 900 E LEVO AGORA', naPalavra(F, 'dou', t), 0, '#1d9a5b', 62);
  },
  // 6: a dona Cida conta e dá 10%... arredondado pra 100
  (c, t, l, F) => {
    radial(c, '#e8d3a8', '#a8875a');
    boneco(c, 330, 1800, 1.15, { quem: 'cida', expr: 'convencido', pose: 'apontar', naMao: notas, respiro: Math.sin(t * 2) });
    boneco(c, 790, 1800, 1.1, { quem: 'caio', expr: palavraT(F, 'arredondado') !== null && t > palavraT(F, 'arredondado') ? 'feliz' : 'normal', pose: palavraT(F, 'arredondado') !== null && t > palavraT(F, 'arredondado') ? 'comemorar' : 'lado', virado: true });
    placa(c, 540, 640, '10% = R$ 90', naPalavra(F, 'dez', t), -0.05, '#1b1b22', 70);
    placa(c, 540, 790, 'ARREDONDADO: R$ 100', naPalavra(F, 'arredondado', t), 0.04, '#1d9a5b', 66);
  },
  // 7: close da dona Cida: eu não sou boba, mas sou avó
  (c, t, l) => {
    radial(c, '#e0668e', '#5a1830'); raios(c, t, 'rgba(255,255,255,0.08)');
    c.save(); c.translate(540, 1250); c.scale(2.7, 2.7); c.rotate(Math.sin(t * 1.6) * 0.04);
    cabecaBoneco(c, ELENCO.cida, { expr: l > 1.3 ? 'feliz' : 'convencido', olhar: [0.3, 0], boca: Math.abs(Math.sin(t * 10)) * 0.35 * (l < 2.4 ? 1 : 0) }); c.restore();
  },
  // 8: R$ 300 · feira de domingo · caixa por R$ 250
  (c, t, l, F) => {
    feira3(c);
    caixa(c, 560, 1160, 460, 60, '#9b6b43', 6, 5);
    caixaGame(c, 790, 1160, 0.85);
    boneco(c, 860, 1800, 1.0, { quem: 'senhor', expr: 'feliz', pose: 'lado', virado: true });
    boneco(c, 230, 1800, 1.05, { quem: 'caio', expr: 'convencido', pose: 'apontar' });
    placa(c, 300, 650, 'SALDO: R$ 300', naPalavra(F, 'trezentos', t), -0.06, '#1b1b22', 60);
    placa(c, 760, 760, 'TUDO: R$ 250', naPalavra(F, 'duzentos', t), 0.06, '#e02f3c', 70);
  },
  // 9: enquete da Parte 4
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
    const t1 = palavraT(F, 'compra'), t2 = palavraT(F, 'deixa'), tc = palavraT(F, 'comenta');
    const k1 = t1 !== null ? pop((t - t1 + 0.15) / 0.35) : 1, k2 = t2 !== null ? pop((t - t2 + 0.15) / 0.35) : 1;
    const d1 = t1 !== null && t > t1 && (t2 === null || t < t2), d2 = t2 !== null && t > t2 && (tc === null || t < tc);
    op('1', 760, '#1d9a5b', ['COMPRA A', 'CAIXA'], { quem: 'caio', expr: 'convencido', pose: 'apontar' }, k1, d1);
    op('2', 1360, '#c2414e', ['DEIXA', 'PRA LÁ'], { quem: 'caio', expr: 'tedio', pose: 'ombros' }, k2, d2);
    if (tc !== null && t > tc - 0.1) { const k = pop((t - tc + 0.1) / 0.35); c.save(); c.translate(540, 1760); c.scale(k, k); caixa(c, -430, -75, 860, 150, '#ffd23a', 75, 8); txt(c, 'COMENTA 1 OU 2', 0, 6, 72, '#120d18'); c.restore(); }
  },
];
