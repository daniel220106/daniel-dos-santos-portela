// Bonecos do formato novo (Vídeo 6 em diante): cabeça redonda grande, rosto simples, corpo fino.
// Personagens originais do canal E SE ACONTECER?. Desenho 100% vetorial em Canvas 2D.
// Uso: boneco(c, x, y, s, {quem:'juninho', expr:'feliz', pose:'aceno', roupa:'moletom', olhar:[dx,dy], boca:0..1, piscar:0..1})
// (x, y) = ponto entre os pés; s = escala (1 = ~520 px de altura).

const CONTORNO = '#2a2230';
const PELE = { clara: '#f6d2b4', media: '#d9a07a', morena: '#a86b4a', escura: '#7a4a32' };

const ELENCO = {
  // Protagonista: 24 anos, entregador de app, mora com a mãe. Topete e moletom verde.
  juninho: { pele: PELE.media, cabelo: '#2b1d16', estiloCabelo: 'topete', moletom: '#2fb36b', calca: '#33415c', tenis: '#f2f2f2', bochecha: '#e5826b' },
  // Mãe do Juninho: costureira, prática, desconfiada de dinheiro fácil.
  lurdes: { pele: PELE.morena, cabelo: '#8f8a86', estiloCabelo: 'coque', oculos: 'redondo', moletom: '#8e5bb5', saia: '#4b3a63', tenis: '#5a3c2c', bochecha: '#c9705a' },
  // Melhor amigo: cachos, camiseta laranja, sempre com uma ideia ruim.
  tavinho: { pele: PELE.escura, cabelo: '#17110e', estiloCabelo: 'cachos', moletom: '#f08a24', calca: '#2c2c34', tenis: '#e04848', bochecha: '#a5563f', camiseta: true },
  // Gerente do banco: careca com laterais, bigode, camisa e gravata.
  gerente: { pele: PELE.clara, cabelo: '#6b5a4c', estiloCabelo: 'careca', bigode: true, moletom: '#5d86c9', calca: '#2d3142', tenis: '#2a2020', gravata: '#c23b3b', bochecha: '#eaa08c', camisa: true },
};

// Pontos (cotovelo, mão) do braço do lado direito da tela; o esquerdo é espelhado salvo indicação.
const POSES = {
  lado:        { d: [[76, -212], [84, -150]], e: null },
  aceno:       { d: [[124, -300], [140, -385]], e: null },
  maos_cabeca: { d: [[166, -330], [112, -440]], e: 'espelho' },
  comemorar:   { d: [[118, -350], [150, -440]], e: 'espelho' },
  apontar:     { d: [[130, -268], [205, -282]], e: null },
  celular:     { d: [[76, -212], [84, -150]], e: [[-100, -190], [-34, -222]], celular: true },
  bracos_cruzados: { d: [[70, -215], [-30, -225]], e: [[-70, -215], [30, -232]] },
  ombros:      { d: [[112, -250], [150, -300]], e: 'espelho' },
};

function _braco(c, ombro, cot, mao, cor, pele, k) {
  c.lineCap = 'round'; c.lineJoin = 'round';
  c.strokeStyle = CONTORNO; c.lineWidth = 34 * k;
  c.beginPath(); c.moveTo(...ombro); c.lineTo(...cot); c.lineTo(...mao); c.stroke();
  c.strokeStyle = cor; c.lineWidth = 25 * k;
  c.beginPath(); c.moveTo(...ombro); c.lineTo(...cot); c.lineTo(...mao); c.stroke();
  c.fillStyle = pele; c.strokeStyle = CONTORNO; c.lineWidth = 4.5 * k;
  c.beginPath(); c.arc(mao[0], mao[1], 17 * k, 0, 7); c.fill(); c.stroke();
}

function _olho(c, x, y, expr, olhar, piscar) {
  const [ox, oy] = olhar;
  if (piscar > 0.6 || expr === 'feliz') {           // olho fechado em arco (feliz/piscando)
    c.strokeStyle = CONTORNO; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.arc(x, y + 6, 13, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); return;
  }
  if (expr === 'choque' || expr === 'panico') {      // olho arregalado: branco grande, pupila pequena
    c.fillStyle = '#fff'; c.strokeStyle = CONTORNO; c.lineWidth = 4.5;
    c.beginPath(); c.ellipse(x, y, 22, 25, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = CONTORNO; c.beginPath(); c.arc(x + ox * 7, y + oy * 7, 7.5, 0, 7); c.fill(); return;
  }
  c.fillStyle = CONTORNO;
  c.beginPath(); c.ellipse(x + ox * 5, y + oy * 5, 11, 15, 0, 0, 7); c.fill();
  c.fillStyle = '#fff'; c.beginPath(); c.arc(x + ox * 5 + 4, y + oy * 5 - 6, 4, 0, 7); c.fill();
  if (expr === 'convencido' || expr === 'tedio') {   // pálpebra caída
    c.fillStyle = c._peleAtual; c.beginPath(); c.rect(x - 16, y - 22, 32, 18); c.fill();
    c.strokeStyle = CONTORNO; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 14, y - 4); c.lineTo(x + 14, y - 4); c.stroke();
  }
}

function _sobrancelhas(c, expr, lado) {
  // [inclinação, altura]
  const t = { normal: [0, 0], feliz: [-0.1, -6], choque: [-0.15, -18], panico: [0.45, -14], preocupado: [0.4, -6],
              convencido: [-0.25, 2], bravo: [-0.45, 4], tedio: [0, 2], ganancia: [-0.3, -2] }[expr] || [0, 0];
  const [incl, alt] = t;
  c.save(); c.translate(lado * 40, -52 + alt);
  c.rotate(lado > 0 ? -incl : incl);
  c.strokeStyle = CONTORNO; c.lineWidth = 8; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-15, 0); c.quadraticCurveTo(0, -5, 15, 0); c.stroke(); c.restore();
}

function _boca(c, expr, aberta) {
  c.strokeStyle = CONTORNO; c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round';
  const a = aberta;
  if (expr === 'feliz' || expr === 'ganancia' || (a > 0.15 && expr !== 'choque' && expr !== 'panico')) {
    const h = expr === 'feliz' || expr === 'ganancia' ? Math.max(0.7, a) : a;
    c.fillStyle = '#5b1f2b';
    c.beginPath(); c.moveTo(-26, 34); c.quadraticCurveTo(0, 34 + 46 * h, 26, 34); c.closePath(); c.fill(); c.stroke();
    c.save(); c.clip(); c.fillStyle = '#e7646d'; c.beginPath(); c.ellipse(0, 34 + 40 * h, 16, 12 * h + 2, 0, 0, 7); c.fill(); c.restore();
    c.fillStyle = '#fff'; c.fillRect(-18, 35, 36, 6 * Math.min(1, h + 0.2));
    return;
  }
  if (expr === 'choque' || expr === 'panico') {
    c.fillStyle = '#5b1f2b'; c.beginPath(); c.ellipse(0, 46, 15, 20 + 6 * a, 0, 0, 7); c.fill(); c.stroke(); return;
  }
  if (expr === 'preocupado') { c.beginPath(); c.moveTo(-22, 46); c.bezierCurveTo(-10, 36, 6, 54, 22, 42); c.stroke(); return; }
  if (expr === 'convencido') { c.beginPath(); c.moveTo(-18, 42); c.quadraticCurveTo(6, 50, 26, 32); c.stroke(); return; }
  if (expr === 'bravo' || expr === 'tedio') { c.beginPath(); c.moveTo(-18, 44); c.lineTo(18, 44); c.stroke(); return; }
  c.beginPath(); c.moveTo(-18, 38); c.quadraticCurveTo(0, 52, 18, 38); c.stroke();   // normal
}

function _cabelo(c, P, R, fundo) {
  c.fillStyle = P.cabelo; c.strokeStyle = CONTORNO; c.lineWidth = 5;
  if (P.estiloCabelo === 'topete') {
    if (fundo) return;
    c.beginPath(); c.arc(0, 0, R, Math.PI * 1.08, Math.PI * 1.92);
    c.quadraticCurveTo(R * 0.6, -R * 0.55, R * 0.25, -R * 0.62);
    c.quadraticCurveTo(R * 0.05, -R * 0.5, -R * 0.2, -R * 0.66);
    c.quadraticCurveTo(-R * 0.6, -R * 0.55, -R * 0.93, -R * 0.38);
    c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-R * 0.1, -R * 0.96); c.quadraticCurveTo(R * 0.15, -R * 1.32, R * 0.45, -R * 1.12);
    c.quadraticCurveTo(R * 0.3, -R * 1.05, R * 0.32, -R * 0.9); c.closePath(); c.fill(); c.stroke();
  } else if (P.estiloCabelo === 'coque') {
    if (fundo) { c.beginPath(); c.arc(0, -R * 1.02, R * 0.36, 0, 7); c.fill(); c.stroke(); return; }
    c.beginPath(); c.arc(0, 0, R, Math.PI * 1.05, Math.PI * 1.95);
    c.quadraticCurveTo(R * 0.4, -R * 0.62, 0, -R * 0.7); c.quadraticCurveTo(-R * 0.4, -R * 0.62, -R * 0.95, -R * 0.31);
    c.closePath(); c.fill(); c.stroke();
  } else if (P.estiloCabelo === 'cachos') {
    if (!fundo) return;
    for (let i = 0; i < 13; i++) {
      const a = Math.PI * (1.0 + i / 12), r = R * (1.0 + 0.06 * Math.sin(i * 2.3));
      c.beginPath(); c.arc(Math.cos(a) * r, Math.sin(a) * r * 1.02 + 4, R * 0.27, 0, 7); c.fill(); c.stroke();
    }
    c.beginPath(); c.arc(0, -R * 0.25, R * 0.92, 0, 7); c.fill();
  } else if (P.estiloCabelo === 'careca') {
    if (fundo) return;
    for (const l of [-1, 1]) {
      c.beginPath(); c.ellipse(l * R * 0.86, -R * 0.05, R * 0.2, R * 0.34, l * 0.25, 0, 7); c.fill(); c.stroke();
    }
    c.fillStyle = 'rgba(255,255,255,0.45)'; c.beginPath(); c.ellipse(-R * 0.32, -R * 0.66, R * 0.2, R * 0.09, -0.5, 0, 7); c.fill();
  }
}

// Só a cabeça (útil para closes e para a folha de expressões). Centro da cabeça em (0,0), raio 115.
function cabecaBoneco(c, P, {expr = 'normal', olhar = [0, 0], boca = 0, piscar = 0, oculosEscuros = false} = {}) {
  const R = 115;
  c._peleAtual = P.pele;
  _cabelo(c, P, R, true);
  c.fillStyle = P.pele; c.strokeStyle = CONTORNO; c.lineWidth = 5;
  for (const l of [-1, 1]) { c.beginPath(); c.arc(l * R * 0.98, 12, 20, 0, 7); c.fill(); c.stroke(); }   // orelhas
  c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill(); c.stroke();
  // sombra suave embaixo
  c.save(); c.beginPath(); c.arc(0, 0, R - 2.5, 0, 7); c.clip();
  c.fillStyle = 'rgba(60,20,30,0.10)'; c.beginPath(); c.arc(-18, -22, R * 1.02, 0, 7); c.rect(-200, -200, 400, 400); c.fill('evenodd'); c.restore();
  _cabelo(c, P, R, false);
  // bochechas
  c.fillStyle = P.bochecha; c.globalAlpha = expr === 'panico' ? 0.15 : 0.45;
  for (const l of [-1, 1]) { c.beginPath(); c.ellipse(l * 64, 30, 17, 10, 0, 0, 7); c.fill(); }
  c.globalAlpha = 1;
  if (P.bigode) {
    c.fillStyle = P.cabelo; c.strokeStyle = CONTORNO; c.lineWidth = 4;
    c.beginPath(); c.moveTo(0, 22); c.quadraticCurveTo(28, 14, 40, 32); c.quadraticCurveTo(20, 30, 0, 32);
    c.quadraticCurveTo(-20, 30, -40, 32); c.quadraticCurveTo(-28, 14, 0, 22); c.fill(); c.stroke();
  }
  if (oculosEscuros) {
    c.fillStyle = '#15131a'; c.strokeStyle = '#15131a'; c.lineWidth = 6;
    for (const l of [-1, 1]) { c.beginPath(); c.roundRect(l * 40 - 28, -22, 56, 36, [6, 6, 18, 18]); c.fill(); }
    c.beginPath(); c.moveTo(-14, -16); c.lineTo(14, -16); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.35)'; for (const l of [-1, 1]) { c.beginPath(); c.roundRect(l * 40 - 20, -17, 14, 8, 4); c.fill(); }
  } else {
    for (const l of [-1, 1]) _olho(c, l * 40, -8, expr, olhar, piscar);
  }
  if (!oculosEscuros || expr !== 'convencido') for (const l of [-1, 1]) _sobrancelhas(c, expr, l);
  if (P.oculos === 'redondo' && !oculosEscuros) {
    c.strokeStyle = '#3b3340'; c.lineWidth = 4.5;
    for (const l of [-1, 1]) { c.beginPath(); c.arc(l * 40, -8, 27, 0, 7); c.stroke(); }
    c.beginPath(); c.moveTo(-13, -10); c.lineTo(13, -10); c.stroke();
  }
  c.save(); if (P.bigode) c.translate(0, 4); _boca(c, expr, boca); c.restore();
  if (expr === 'panico' || expr === 'preocupado') {     // gota de suor
    c.fillStyle = '#8fd3ff'; c.strokeStyle = CONTORNO; c.lineWidth = 3.5;
    c.beginPath(); c.moveTo(R * 0.78, -R * 0.42); c.quadraticCurveTo(R * 0.92, -R * 0.15, R * 0.78, -R * 0.1);
    c.quadraticCurveTo(R * 0.64, -R * 0.15, R * 0.78, -R * 0.42); c.fill(); c.stroke();
  }
}

function boneco(c, x, y, s, op = {}) {
  const P = typeof op.quem === 'string' ? ELENCO[op.quem] : (op.quem || ELENCO.juninho);
  const pose = op.bracos ? { d: op.bracos.d, e: op.bracos.e || null, celular: op.bracos.celular } : POSES[op.pose || 'lado'];
  const roupa = op.roupa || 'moletom';
  const terno = roupa === 'terno';
  const corTronco = terno ? '#23232e' : P.moletom;
  const resp = op.respiro === undefined ? 0 : op.respiro;
  c.save(); c.translate(x, y); c.scale(s * (op.virado ? -1 : 1), s);
  // sombra no chão
  c.fillStyle = 'rgba(0,0,0,0.16)'; c.beginPath(); c.ellipse(0, 4, 82, 13, 0, 0, 7); c.fill();
  // pernas
  const passo = op.passo || 0;
  for (const l of [-1, 1]) {
    const px = l * 24 + Math.sin(passo) * 14 * l;
    if (P.saia) {
      c.strokeStyle = CONTORNO; c.lineWidth = 22; c.lineCap = 'round';
      c.beginPath(); c.moveTo(l * 22, -110); c.lineTo(px, -14); c.stroke();
      c.strokeStyle = P.pele; c.lineWidth = 13; c.beginPath(); c.moveTo(l * 22, -110); c.lineTo(px, -14); c.stroke();
    } else {
      c.strokeStyle = CONTORNO; c.lineWidth = 36; c.lineCap = 'round';
      c.beginPath(); c.moveTo(l * 26, -150); c.lineTo(px, -16); c.stroke();
      c.strokeStyle = terno ? '#23232e' : P.calca; c.lineWidth = 27; c.beginPath(); c.moveTo(l * 26, -150); c.lineTo(px, -16); c.stroke();
    }
    c.fillStyle = terno ? '#111' : P.tenis; c.strokeStyle = CONTORNO; c.lineWidth = 4.5;
    c.beginPath(); c.ellipse(px + l * 10, -8, 30, 15, 0, 0, 7); c.fill(); c.stroke();
  }
  c.translate(0, -resp * 3);
  // braço de trás (quando cruzado, desenha depois)
  const ombroD = [56, -272], ombroE = [-56, -272];
  const [cotD, maoD] = pose.d;
  let cotE, maoE;
  if (pose.e === 'espelho') { cotE = [-cotD[0], cotD[1]]; maoE = [-maoD[0], maoD[1]]; }
  else if (pose.e) { [cotE, maoE] = pose.e; }
  else { cotE = [-76, -212]; maoE = [-84, -150]; }
  const cruz = op.pose === 'bracos_cruzados';
  if (!cruz) { _braco(c, ombroD, cotD, maoD, corTronco, P.pele, 1); _braco(c, ombroE, cotE, maoE, corTronco, P.pele, 1); }
  // tronco
  c.fillStyle = corTronco; c.strokeStyle = CONTORNO; c.lineWidth = 5;
  if (P.saia) {
    c.fillStyle = P.saia; c.beginPath(); c.moveTo(-50, -180); c.lineTo(50, -180); c.lineTo(64, -100); c.quadraticCurveTo(0, -90, -64, -100); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = corTronco;
  }
  c.beginPath(); c.roundRect(-62, -292, 124, P.saia ? 120 : 150, [34, 34, 16, 16]); c.fill(); c.stroke();
  if (terno) {
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-22, -290); c.lineTo(22, -290); c.lineTo(0, -228); c.closePath(); c.fill();
    c.fillStyle = '#c9a227'; c.beginPath(); c.moveTo(-7, -284); c.lineTo(7, -284); c.lineTo(10, -236); c.lineTo(0, -222); c.lineTo(-10, -236); c.closePath(); c.fill();
    c.strokeStyle = '#3a3a48'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(-22, -290); c.lineTo(0, -200); c.lineTo(22, -290); c.stroke();
    c.fillStyle = '#d8d8e0'; c.beginPath(); c.arc(0, -190, 4, 0, 7); c.arc(0, -168, 4, 0, 7); c.fill();
  } else if (P.camisa) {
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-20, -292); c.lineTo(0, -268); c.lineTo(20, -292); c.closePath(); c.fill();
    c.fillStyle = P.gravata; c.strokeStyle = CONTORNO; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-7, -276); c.lineTo(7, -276); c.lineTo(11, -200); c.lineTo(0, -186); c.lineTo(-11, -200); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(-48, -250, 22, 4);
  } else if (P.camiseta) {
    c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 5; c.beginPath(); c.arc(0, -298, 26, 0.25, Math.PI - 0.25); c.stroke();
    c.fillStyle = '#fff6e0'; c.font = '700 34px Oswald, sans-serif'; c.textAlign = 'center'; c.fillText(P.estampa || '★', 0, -220);
  } else {
    // moletom: capuz, cordões e bolso canguru
    c.fillStyle = shade(corTronco, -0.12); c.beginPath(); c.ellipse(0, -290, 54, 16, 0, 0, 7); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-14, -282); c.lineTo(-17, -240); c.moveTo(14, -282); c.lineTo(17, -240); c.stroke();
    c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(-40, -164); c.lineTo(-32, -206); c.lineTo(32, -206); c.lineTo(40, -164); c.stroke();
  }
  if (cruz) { _braco(c, ombroE, cotE, maoE, corTronco, P.pele, 1); _braco(c, ombroD, cotD, maoD, corTronco, P.pele, 1); }
  if (op.relogio && !cruz) { c.fillStyle = '#e8c040'; c.strokeStyle = CONTORNO; c.lineWidth = 3; c.beginPath(); c.roundRect(maoD[0] - 14, maoD[1] - 30, 28, 14, 4); c.fill(); c.stroke(); }
  if (pose.celular) {
    c.save(); c.translate(maoE[0] + 10, maoE[1] - 10); c.rotate(-0.15);
    c.fillStyle = '#1b1b22'; c.beginPath(); c.roundRect(-20, -38, 40, 70, 7); c.fill();
    c.fillStyle = op.telaCelular || '#7fe0a6'; c.beginPath(); c.roundRect(-16, -33, 32, 58, 4); c.fill();
    c.restore();
    c.fillStyle = P.pele; c.strokeStyle = CONTORNO; c.lineWidth = 4.5; c.beginPath(); c.arc(maoE[0], maoE[1], 17, 0, 7); c.fill(); c.stroke();
  }
  if (op.naMao) op.naMao(c, maoD[0], maoD[1], maoE[0], maoE[1]);
  // cabeça (grande: raio 115, centro 105 px acima dos ombros)
  c.save(); c.translate(0, -395); c.rotate(op.inclinar || 0);
  cabecaBoneco(c, P, op);
  c.restore();
  c.restore();
}

if (typeof shade !== 'function') {
  // eslint-disable-next-line no-var
  var shade = function (hex, f) {
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const k = f < 0 ? 0 : 255, p = Math.abs(f);
    r = Math.round((k - r) * p + r); g = Math.round((k - g) * p + g); b = Math.round((k - b) * p + b);
    return `rgb(${r},${g},${b})`;
  };
}
