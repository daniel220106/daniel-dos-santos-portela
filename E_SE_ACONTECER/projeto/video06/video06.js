// E SE ACONTECER? — Vídeo 6: "E se o seu salário DOBRASSE todo dia?". Direção das tomadas.
// Elenco novo de cabeça redonda (bonecos.js + atores06.js). As falas são achadas pelo começo do texto (K).
const CH = 930;
const PALCO = (fundo, atores, extra = {}) => ({ fundo, chao: CH, atores, luz: LUZ_CASA, ...extra });
const K = (q, s) => { const i = q.f.findIndex(f => f.texto.startsWith(s)); if (i < 0) throw new Error(`cap ${q.cap}: fala não encontrada: ${s}`); return i; };
const LK = (q, s, d = 0) => q.L(K(q, s)) + d;
const ver = (z, x, y, P, dz = 0.01) => tom(z, x, y, (c, T) => desenhaPalco(c, T, P), dz);
const ins = f => fixo(f);

// ---------- palcos ----------
const COZ = (atores, op = {}, extra = {}) => PALCO((c, T) => cozinha06(c, T, op), atores, extra);
const LANCH = atores => PALCO((c, T) => lanchonete06(c, T), atores, { depois: (c) => { c.fillStyle = '#b5332a'; c.fillRect(-200, 860, W + 400, 300); c.strokeStyle = TRACO; c.lineWidth = 6; c.strokeRect(-210, 860, W + 420, 300); caixa6(c, -210, 840, W + 420, 34, '#f1f1f1', 4); } });
const BANCO = atores => PALCO((c, T) => agencia06(c, T), atores, { depois: c => mesaGerente06(c, 1300) });
const RUA = (atores, op = {}) => PALCO((c, T) => rua06(c, T, op), atores);
const ESCURO = atores => PALCO((c, T) => { cozinha06(c, T, { noite: 1, escuro: 1 }); c.fillStyle = rgrad(c, 960, 520, 0, 700, [[0, 'rgba(120,200,255,0.20)'], [1, 'rgba(0,0,0,0)']]); c.fillRect(0, 0, W, H); }, atores);
const CEL = (op, dz = 0.012) => tom(1.0, 960, 540, (c, T, t0) => celular06(c, T, t0, op), dz, 0.6);
const MSG = texto => CEL({ tipo: 'mensagem', texto, fundo: ['#3d5a80', '#2b4060'] });
const DEP = (valor, rem) => CEL({ tipo: 'deposito', valor, rem });
const TV = (t, s) => tom(1.0, 960, 540, (c, T) => tv06(c, T, t, s), 0.01, 0.5);

// figurino por fase
const J_MOL = { roupa: 'moletom' }, J_TERNO = { roupa: 'terno' };
const terno = d => d >= 18 ? J_TERNO : J_MOL;

// ---------- cartelas ----------
function cartelaTitulo(c, t, dur) {
  fundoCor6(c, t, '#2fb36b', '#1d6b42');
  const a = sstep(0.1, 0.6, t) * (1 - sstep(dur - 0.4, dur, t)); c.globalAlpha = a;
  texto6(c, 'E SE O SEU SALÁRIO', W / 2, 300, 110, '#fff');
  texto6(c, 'DOBRASSE TODO DIA?', W / 2, 430, 130, '#ffd54a');
  c.save(); c.translate(W / 2, 1010); boneco(c, 0, 0, 0.75, { quem: 'juninho', expr: 'feliz', pose: 'comemorar', boca: 0.6 }); c.restore();
  texto6(c, 'E SE ACONTECER?  ·  SIMULAÇÃO', W / 2, 520, 36, 'rgba(255,255,255,0.85)', 400);
  chuvaDinheiro06(c, t, 18);
  c.globalAlpha = 1;
}
function cartelaFim(c, t, dur) {
  fundoCor6(c, t, '#ffd54a', '#f2a321');
  c.globalAlpha = sstep(0.2, 0.9, t); texto6(c, 'VOCÊ PARARIA NO DIA 30?', W / 2, 330, 120, TRACO);
  c.globalAlpha = sstep(1.0, 1.6, t); caixa6(c, W / 2 - 260, 430, 520, 110, '#2fb36b', 30, 7); texto6(c, 'E SE ACONTECER?', W / 2, 487, 64, '#fff');
  c.globalAlpha = sstep(2.0, 2.6, t); texto6(c, 'Simulação fictícia. Na vida real, desconfie de dinheiro fácil e nunca passe a sua senha.', W / 2, 640, 34, TRACO, 600, 'Inter');
  c.globalAlpha = sstep(3.0, 3.6, t) * (1 - sstep(dur - 0.8, dur, t)); texto6(c, 'CONTINUAR OU PARAR? CONTE NOS COMENTÁRIOS', W / 2, 820, 52, '#1d6b42');
  c.globalAlpha = 1;
}

// ---------- direção ----------
const DIR = {};
const ABRE_ESC = () => ESCURO({ lurdes: { x: 520, dir: 1, repouso: 'bravo' }, juninho: { x: 880, dir: 1, ...J_TERNO, repouso: 'panico', pose: 'celular', telaCelular: '#2fb36b' }, tavinho: { x: 1180, dir: -1, repouso: 'feliz' }, moacir: { x: 1460, dir: -1, repouso: 'preocupado' } });
DIR[0] = q => {
  const E = ABRE_ESC();
  return [
    [q.a, ver(1.0, 960, 540, E)],
    ...cobertura(q, 1, K(q, 'Faltam dez minutos'), E, { abre: false }),
    [LK(q, 'Faltam dez minutos'), tom(1.0, 960, 540, (c, T, t0) => celular06(c, T, t0, { tipo: 'botoes', fundo: ['#14141c', '#0b0b10'] }), 0.02, 0.6)],
    [LK(q, 'Trinta dias antes'), tom(1.0, 960, 540, (c, T) => rua06(c, T, {}), 0.015)],
    [LK(q, 'Esta é uma simulação'), tom(1.0, 960, 540, (c, T, t0) => graficoExp06(c, T, t0), 0.005, 0.4)],
    [LK(q, 'E se, a partir de hoje'), tom(1.0, 960, 540, (c, T) => { fundoCor6(c, T, '#2fb36b', '#1d6b42'); boneco(c, 960, 1020, 1.05, { quem: 'juninho', expr: 'choque', pose: 'celular', boca: 0.3 }); chuvaDinheiro06(c, T, 20); }, 0.02)],
    [LK(q, 'Cinquenta reais no primeiro'), tom(1.0, 960, 540, (c, T, t0) => celular06(c, T, t0, { tipo: 'deposito', valor: 50, rem: 'Dia um' }), 0.01)],
    [LK(q, 'Parece pouco'), tom(1.0, 960, 540, (c, T, t0) => celular06(c, T, t0, { tipo: 'saldo', saldo: 53687091150, fundo: ['#ffd54a', '#f2a321'] }), 0.02)],
    [LK(q, 'E ainda vai ter'), tom(1.4, 900, 420, (c, T) => desenhaPalco(c, T, E), 0.02)],
  ];
};
DIR[1] = q => {
  const C = COZ({ lurdes: { x: 620, dir: 1 }, juninho: { x: 1060, dir: -1, ...J_MOL } });
  const C2 = COZ({ lurdes: { x: 620, dir: 1, repouso: 'bravo' }, juninho: { x: 1060, dir: -1, ...J_MOL, pose: 'celular' } });
  const R = RUA({ juninho: { x: 760, dir: 1, ...J_MOL, pose: 'celular' }, tavinho: { x: 1120, dir: -1 } });
  return [
    [q.a, tom(1.0, 960, 540, (c, T) => rua06(c, T, {}), 0.02)],
    [LK(q, 'O Juninho tinha'), ver(1.0, 960, 540, PALCO((c, T) => rua06(c, T, {}), { juninho: { x: 900, dir: 1, ...J_MOL, repouso: 'feliz' } }), 0.02)],
    [LK(q, 'Juninho, o café'), ver(1.0, 960, 540, C)],
    ...cobertura(q, K(q, 'Eu vi, mãe'), K(q, 'Sexta já venceu'), C, { abre: false }),
    [LK(q, 'Foi aí que o celular'), tomadaPalco(C2, 'close', 'juninho')],
    [LK(q, '"A partir de hoje'), MSG('A partir de hoje,|o que você ganha por dia|vai dobrar.|Todo dia.|Durante 30 dias.')],
    ...cobertura(q, K(q, 'É golpe'), K(q, 'Ainda. Golpe bom'), C2, { abre: false }),
    [LK(q, 'Naquele dia'), tom(1.0, 960, 540, (c, T) => rua06(c, T, { noite: 1 }), 0.02)],
    [LK(q, 'Cinquenta reais. Remetente'), DEP(50, 'Dia um')],
    [LK(q, 'Cinquenta conto'), ver(1.0, 960, 540, R)],
    ...cobertura(q, K(q, 'Mas o aplicativo'), K(q, 'Juninho, ninguém dobra'), R, { abre: false }),
    [LK(q, 'No segundo dia'), DEP(200, 'Dia três')],
    ...cobertura(q, K(q, 'Tavinho. Caiu'), q.n - 1, R),
  ];
};
DIR[2] = q => {
  const C = COZ({ lurdes: { x: 620, dir: 1 }, juninho: { x: 1060, dir: -1, ...J_MOL } });
  const L = LANCH({ juninho: { x: 760, dir: 1, ...J_MOL }, tavinho: { x: 1160, dir: -1 } });
  return [
    [q.a, DEP(800, 'Dia cinco')],
    [LK(q, 'Oitocentos reais'), ver(1.0, 960, 540, C)],
    ...cobertura(q, K(q, 'Eu não sei, mãe'), K(q, 'Hum. Continua'), C, { abre: false }),
    [LK(q, 'No dia seis'), DEP(3200, 'Dia sete')],
    [LK(q, 'Peraí. Peraí'), ver(1.0, 960, 540, L)],
    ...cobertura(q, K(q, 'Pra quê?'), K(q, 'Se dobra todo dia'), L, { abre: false }),
    [LK(q, 'Dia oito, seis mil'), tom(1.0, 960, 540, (c, T, t0) => guardanapo06(c, T, t0), 0.008, 0.5)],
    [LK(q, 'Vinte e cinco mil num'), tomadaPalco(L, 'close', 'juninho')],
    [LK(q, 'Calma, que piora'), tom(1.0, 960, 540, (c, T, t0) => guardanapo06(c, T, t0 - 3.2), 0.008, 0.5)],
    ...cobertura(q, K(q, 'Para de inventar'), K(q, 'Eu não tô inventando'), L, { abre: false }),
    [LK(q, 'É assim que funciona'), tom(1.0, 960, 540, (c, T, t0) => graficoExp06(c, T, t0), 0.005, 0.4)],
    [LK(q, 'Uma folha de papel'), tom(1.0, 960, 540, (c, T, t0) => folhaLua06(c, T, t0 + 1e9 * 0), 0.004, 0.3)],
    [LK(q, 'Juninho. No dia trinta'), ver(1.0, 960, 540, L)],
    ...cobertura(q, K(q, 'Por mês?'), q.n - 1, L, { abre: false }),
  ];
};
// a folha começa com 0 dobras e vai até 42 enquanto o narrador fala as duas frases
DIR[3] = q => {
  const C = COZ({ lurdes: { x: 760, dir: 1, olhosFechados: false }, juninho: { x: 1120, dir: -1, ...J_MOL } }, { maquina: 2 });
  const T3 = LANCH({ tavinho: { x: 700, dir: 1, pose: 'comemorar' }, lurdes: { x: 1180, dir: -1, pose: 'bracos_cruzados' } });
  return [
    [q.a, DEP(25600, 'Dia dez')],
    [LK(q, 'Somando tudo'), tom(1.0, 960, 540, (c, T, t0) => celular06(c, T, t0, { tipo: 'saldo', saldo: 51150 }), 0.01)],
    [LK(q, 'Mãe, fecha o olho'), ver(1.0, 960, 540, COZ({ lurdes: { x: 760, dir: 1, olhosFechados: true }, juninho: { x: 1120, dir: -1, ...J_MOL, repouso: 'feliz' } }, { maquina: 0 }))],
    [LK(q, 'Pode abrir'), ver(1.0, 960, 540, C)],
    [LK(q, 'Juninho! Uma máquina'), tom(1.6, 1250, 640, (c, T) => desenhaPalco(c, T, C), 0.01)],
    ...cobertura(q, K(q, 'A senhora vive'), K(q, 'Então a senhora fica'), C, { abre: false }),
    [LK(q, 'No dia onze'), DEP(102400, 'Dia doze')],
    [LK(q, 'Bora comemorar'), ver(1.0, 960, 540, COZ({ tavinho: { x: 640, dir: 1, pose: 'comemorar' }, lurdes: { x: 1120, dir: -1, pose: 'bracos_cruzados' }, juninho: { x: 1420, dir: -1, ...J_MOL } }, { maquina: 1 }))],
    ...cobertura(q, K(q, 'Não chama ninguém'), K(q, 'Porque dinheiro'), COZ({ tavinho: { x: 640, dir: 1 }, lurdes: { x: 1120, dir: -1, pose: 'bracos_cruzados' }, juninho: { x: 1420, dir: -1, ...J_MOL } }, { maquina: 1 }), { abre: false }),
    [LK(q, 'A Dona Lurdes tinha'), tom(1.0, 960, 540, (c, T) => agencia06(c, T), 0.02)],
    [LK(q, 'Foi o banco'), tom(1.3, 320, 300, (c, T) => agencia06(c, T), 0.03)],
  ];
};
DIR[4] = q => {
  const C = COZ({ lurdes: { x: 620, dir: 1 }, juninho: { x: 1060, dir: -1, ...J_MOL, pose: 'celular', telaCelular: '#c23b3b' } }, { maquina: 1 });
  const B = BANCO({ juninho: { x: 700, dir: 1, ...J_MOL }, moacir: { x: 1300, dir: -1 } });
  return [
    [q.a, CEL({ tipo: 'bloqueio', fundo: ['#e8574a', '#b5332a'] })],
    [LK(q, '"Conta em análise'), ver(1.0, 960, 540, C)],
    ...cobertura(q, K(q, 'Eu falei que era'), K(q, 'Golpe que deposita'), C, { abre: false }),
    [LK(q, 'Senhor Juninho, sente'), ver(1.0, 960, 540, B)],
    ...cobertura(q, K(q, 'Seu Moacir, eu não'), K(q, 'Tudo. Todo dia'), B, { abre: false }),
    [LK(q, 'No Brasil, os bancos'), tom(1.0, 960, 540, (c, T) => { fundoCor6(c, T, '#1e2a4a', '#162039'); texto6(c, 'MOVIMENTAÇÃO FORA DO PADRÃO', 960, 300, 70, '#fff'); caixa6(c, 560, 420, 300, 200, '#2fb36b', 20, 6); texto6(c, 'BANCO', 710, 520, 60, '#fff'); c.strokeStyle = '#ffd54a'; c.lineWidth = 14; c.beginPath(); c.moveTo(880, 520); c.lineTo(1040, 520); c.stroke(); c.fillStyle = '#ffd54a'; c.beginPath(); c.moveTo(1060, 520); c.lineTo(1030, 495); c.lineTo(1030, 545); c.fill(); caixa6(c, 1060, 420, 300, 200, '#4b8bd6', 20, 6); texto6(c, 'COAF', 1210, 520, 60, '#fff'); texto6(c, 'Lei 9.613/1998', 960, 720, 36, '#bcd', 600, 'Inter'); }, 0.01, 0.4)],
    [LK(q, 'Isso não quer dizer'), tomadaPalco(B, 'close', 'juninho')],
    ...cobertura(q, K(q, 'O senhor sabe quem'), K(q, 'Principalmente de milagre'), B, { abre: false }),
    [LK(q, 'A conta foi liberada'), tom(1.0, 960, 540, (c, T) => rua06(c, T, {}), 0.02)],
    [LK(q, 'E, no dia catorze'), DEP(409600, 'Dia catorze')],
    [LK(q, 'Senhor Juninho? É o Moacir'), tomadaPalco(B, 'close', 'moacir')],
  ];
};
DIR[5] = q => {
  const R = RUA({ tavinho: { x: 700, dir: 1, pose: 'celular', repouso: 'feliz' }, juninho: { x: 1100, dir: -1, ...J_MOL, repouso: 'choque' } });
  const V = RUA({ vizinha: { x: 700, dir: 1, repouso: 'feliz' }, juninho: { x: 1100, dir: -1, ...J_MOL } });
  const C = COZ({ lurdes: { x: 620, dir: 1, repouso: 'bravo' }, juninho: { x: 1060, dir: -1, ...J_MOL, pose: 'celular', telaCelular: '#ffcc4d' } }, { maquina: 1 });
  return [
    [q.a, DEP(819200, 'Dia quinze')],
    [LK(q, 'E foi nesse dia'), CEL({ tipo: 'video', views: 100000, fundo: ['#8d6ac9', '#6b4fa8'] })],
    [LK(q, 'Juninho, apaga'), ver(1.0, 960, 540, R)],
    ...cobertura(q, K(q, 'Já tem cinquenta'), K(q, 'Cem mil'), R, { abre: false }),
    [LK(q, 'Em poucas horas'), tom(1.0, 960, 540, (c, T) => rua06(c, T, { gente: 1 }), 0.02)],
    [LK(q, 'Juninho, meu querido'), ver(1.0, 960, 540, V)],
    ...cobertura(q, K(q, 'A senhora mudou'), K(q, 'Mas a fralda'), V, { abre: false }),
    [LK(q, 'No dia dezesseis'), CEL({ tipo: 'ligacao', fundo: ['#20242e', '#151820'] })],
    [LK(q, 'De novo? O Seu Moacir'), ver(1.0, 960, 540, C)],
    [LK(q, 'Para proteger o seu'), CEL({ tipo: 'ligacao', fundo: ['#20242e', '#151820'] })],
    ...cobertura(q, K(q, 'A minha senha'), K(q, 'Banco não pede senha'), C, { abre: false }),
    [LK(q, 'Ele desligou'), tom(1.0, 960, 540, (c, T) => { fundoCor6(c, T, '#2fb36b', '#1d6b42'); texto6(c, 'NÚMERO OFICIAL: ATRÁS DO CARTÃO', 960, 260, 64, '#fff'); caixa6(c, 560, 380, 800, 480, '#1e4f8f', 40, 8); c.fillStyle = '#222'; c.fillRect(560, 460, 800, 80); texto6(c, 'CENTRAL  0800 000 0000', 960, 660, 50, '#fff'); texto6(c, '(número fictício)', 960, 730, 28, '#bcd', 400, 'Inter'); }, 0.01, 0.4)],
    [LK(q, 'Quem fica conhecido'), tom(1.0, 960, 540, (c, T) => { fundoCor6(c, T, '#c23b3b', '#8f2a2a'); texto6(c, 'BANCO NÃO PEDE SENHA', 960, 380, 110, '#fff'); texto6(c, 'nem código por mensagem', 960, 520, 54, '#ffd54a'); }, 0.01, 0.4)],
    ...cobertura(q, K(q, 'Mãe, como a senhora'), K(q, 'Porque a sua tia'), C, { abre: false }),
    [LK(q, 'No dia dezessete'), DEP(3276800, 'Dia dezessete')],
  ];
};
DIR[6] = q => {
  const C = COZ({ lurdes: { x: 620, dir: 1, repouso: 'convencido' }, juninho: { x: 1060, dir: -1, ...J_TERNO, repouso: 'convencido' } }, { maquina: 1 });
  const R = RUA({ juninho: { x: 640, dir: 1, ...J_TERNO, oculosEscuros: true, repouso: 'convencido', pose: 'bracos_cruzados' }, tavinho: { x: 1060, dir: -1 } }, { carro: 1 });
  const C2 = COZ({ lurdes: { x: 620, dir: 1, repouso: 'preocupado' }, juninho: { x: 1060, dir: -1, ...J_TERNO } }, { maquina: 1, noite: 1 });
  return [
    [q.a, DEP(6553600, 'Dia dezoito')],
    [LK(q, 'O Juninho largou'), tom(1.0, 960, 540, (c, T) => { rua06(c, T, {}); moto(c, 900, 1000, 1.0, 1); texto6(c, 'VENDE-SE', 900, 760, 50, '#d7262e'); }, 0.02)],
    [LK(q, 'Mãe, olha. Terno'), ver(1.0, 960, 540, C)],
    ...cobertura(q, K(q, 'Tá parecendo cantor'), K(q, 'Então é um cantor'), C, { abre: false }),
    [LK(q, 'No dia dezenove'), tom(1.0, 960, 540, (c, T) => rua06(c, T, { carro: 1 }), 0.02)],
    [LK(q, 'Juninho! Que carro'), ver(1.0, 960, 540, R)],
    ...cobertura(q, K(q, 'Depois, Tavinho'), K(q, 'Eu não preciso mais'), R, { abre: false }),
    [LK(q, 'Tá certo. Você não'), tomadaPalco(R, 'close', 'tavinho')],
    [LK(q, 'Dia vinte. Vinte e seis'), DEP(26214400, 'Dia vinte')],
    [LK(q, 'O Tavinho passou aqui'), ver(1.0, 960, 540, C2)],
    ...cobertura(q, K(q, 'Ele exagera'), q.n - 1, C2, { abre: false }),
  ];
};
DIR[7] = q => {
  const R = RUA({ seguranca: { x: 700, dir: 1, oculosEscuros: true, repouso: 'bravo' }, juninho: { x: 1060, dir: -1, ...J_TERNO } });
  const C = COZ({ lurdes: { x: 620, dir: 1 }, juninho: { x: 1060, dir: -1, ...J_TERNO, repouso: 'preocupado' } }, { maquina: 1 });
  return [
    [q.a, DEP(52428800, 'Dia vinte e um')],
    [LK(q, 'Agora, o Brasil inteiro'), TV('O HOMEM CUJO SALÁRIO DOBRA', 'Entregador da Zona Leste vira assunto no país · SIMULAÇÃO')],
    [LK(q, 'Senhor Juninho, a partir'), ver(1.0, 960, 540, R)],
    ...cobertura(q, K(q, 'Nem pra padaria'), K(q, 'Principalmente pra padaria'), R, { abre: false }),
    [LK(q, 'Quem fica rico de repente'), tom(1.0, 960, 540, (c, T) => { fundoCor6(c, T, '#1e2a4a', '#162039'); ['DISCRIÇÃO', 'ROTINA VARIADA', 'CUIDADO COM O QUE PUBLICA'].forEach((s, i) => { caixa6(c, 460, 260 + i * 200, 1000, 150, ['#2fb36b', '#4b8bd6', '#f2a321'][i], 30, 6); texto6(c, s, 960, 335 + i * 200, 64, '#fff'); }); }, 0.01, 0.4)],
    [LK(q, 'Mas, para o Juninho'), tom(1.0, 960, 540, (c, T) => rua06(c, T, { gente: 1 }), 0.02)],
    [LK(q, 'Juninho, tem trinta'), ver(1.0, 960, 540, C)],
    ...cobertura(q, K(q, 'Não abre, mãe'), K(q, 'Eu não ia abrir'), C, { abre: false }),
    [LK(q, 'No dia vinte e dois'), tom(1.0, 960, 540, (c, T) => rua06(c, T, { gente: 1, noite: 1 }), 0.02)],
    ...cobertura(q, K(q, 'Mãe, eu tenho mais'), K(q, 'A feira continua'), C, { abre: false }),
    [LK(q, 'No dia vinte e três'), tom(1.0, 960, 540, (c, T) => campinho06(c, T, {}), 0.02)],
    ...cobertura(q, K(q, 'Mãe, se o Tavinho'), q.n - 1, C, { abre: false }),
  ];
};
DIR[8] = q => {
  const B = BANCO({ juninho: { x: 700, dir: 1, ...J_TERNO }, moacir: { x: 1300, dir: -1, repouso: 'preocupado' } });
  const C = COZ({ lurdes: { x: 620, dir: 1 }, juninho: { x: 1060, dir: -1, ...J_TERNO } }, { maquina: 1 });
  return [
    [q.a, DEP(419430400, 'Dia vinte e quatro')],
    [LK(q, 'Dia vinte e cinco'), tom(1.0, 960, 540, (c, T, t0) => celular06(c, T, t0, { tipo: 'saldo', saldo: 1677721550, fundo: ['#ffd54a', '#f2a321'] }), 0.01)],
    [LK(q, 'Senhor Juninho, com todo'), ver(1.0, 960, 540, B)],
    ...cobertura(q, K(q, 'Como assim'), K(q, 'Não existe esse dinheiro'), B, { abre: false }),
    [LK(q, 'A maior parte do dinheiro'), tom(1.0, 960, 540, (c, T) => { fundoCor6(c, T, '#1e2a4a', '#162039'); for (let i = 0; i < 40; i++) texto6(c, String(Math.floor(hash(i + Math.floor(T * 4)) * 1e6)), 200 + (i % 8) * 220, 200 + Math.floor(i / 8) * 150, 40, 'rgba(120,230,160,0.7)', 400, 'Inter'); texto6(c, 'NÚMEROS, NÃO NOTAS', 960, 960, 64, '#fff'); }, 0.01, 0.4)],
    [LK(q, 'E aí começou'), TV('DE ONDE VEM ESSE DINHEIRO?', 'Economistas questionam o caso · SIMULAÇÃO')],
    [LK(q, 'Quando uma quantidade'), tom(1.0, 960, 540, (c, T) => { fundoCor6(c, T, '#fff3d6', '#ffe6a8'); texto6(c, 'MAIS DINHEIRO', 560, 300, 64, '#1d6b42'); texto6(c, 'MESMA QUANTIDADE DE COISAS', 1300, 300, 54, TRACO); texto6(c, '=', 960, 480, 120, TRACO); texto6(c, 'PREÇOS SOBEM (INFLAÇÃO)', 960, 660, 80, '#d7262e'); }, 0.01, 0.4)],
    [LK(q, 'Juninho, a moça da feira'), ver(1.0, 960, 540, C)],
    ...cobertura(q, K(q, 'Mãe, o tomate'), K(q, 'Ela disse que é'), C, { abre: false }),
    [LK(q, 'Dia vinte e seis'), DEP(1677721600, 'Dia vinte e seis')],
    ...cobertura(q, K(q, 'Seu Moacir, isso tá'), q.n - 1, B),
  ];
};
DIR[9] = q => {
  const R = PALCO((c, T) => hamburgueria06(c, T, { aberta: 0 }), { juninho: { x: 700, dir: 1, ...J_MOL, repouso: 'preocupado' }, tavinho: { x: 1160, dir: -1, pose: 'bracos_cruzados', repouso: 'bravo' } });
  const R2 = PALCO(R.fundo, { juninho: { x: 700, dir: 1, ...J_MOL, repouso: 'feliz' }, tavinho: { x: 1160, dir: -1, repouso: 'feliz' } });
  const C = COZ({ lurdes: { x: 500, dir: 1 }, tavinho: { x: 820, dir: 1 }, juninho: { x: 1140, dir: -1, ...J_MOL }, moacir: { x: 1460, dir: -1 } }, { maquina: 1, noite: 1 });
  return [
    [q.a, DEP(3355443200, 'Dia vinte e sete')],
    [LK(q, 'Naquela noite'), tom(1.3, 820, 560, (c, T, t0) => { rua06(c, T, { noite: 1 }); moto(c, 760, 990, 1.0, 1, { rodaGira: T * 12 }); boneco(c, 720, 1000, 0.75, { quem: 'juninho', expr: 'preocupado', pose: 'lado', roupa: 'moletom' }); capacete(c, 735, 690, 0.9); }, 0.01)],
    [LK(q, 'Tavinho.'), ver(1.0, 960, 540, R)],
    ...cobertura(q, K(q, 'Olha só'), K(q, 'Então você fica'), R, { abre: false }),
    ...cobertura(q, K(q, 'Com o meu nome'), K(q, 'Com o seu nome'), R2, { abre: false }),
    [LK(q, 'No dia vinte e oito'), DEP(6710886400, 'Dia vinte e oito')],
    [LK(q, 'O posto de saúde'), ver(1.0, 960, 540, C)],
    ...cobertura(q, K(q, 'Então a gente começa'), K(q, 'Senhor Juninho, com o que'), C, { abre: false }),
    [LK(q, 'Doar muito dinheiro'), tom(1.0, 960, 540, (c, T) => { fundoCor6(c, T, '#2fb36b', '#1d6b42'); ['PROJETOS SÉRIOS', 'PRESTAÇÃO DE CONTAS', 'GENTE QUE ENTENDE'].forEach((s, i) => { caixa6(c, 460, 260 + i * 200, 1000, 150, '#fff', 30, 6); texto6(c, s, 960, 335 + i * 200, 64, '#1d6b42'); }); }, 0.01, 0.4)],
    [LK(q, 'Mas, no fim do dia'), MSG('Nova mensagem…|')],
  ];
};
DIR[10] = q => {
  const E = ABRE_ESC();
  const C = COZ({ lurdes: { x: 500, dir: 1 }, tavinho: { x: 820, dir: 1, repouso: 'feliz' }, juninho: { x: 1140, dir: -1, ...J_TERNO, pose: 'celular' }, moacir: { x: 1460, dir: -1, repouso: 'preocupado' } }, { maquina: 1, noite: 1 });
  return [
    [q.a, MSG('No fim do dia 30,|você vai escolher.|Continuar dobrando|por mais 30 dias.|Ou parar, e ficar|com tudo o que já tem.')],
    [LK(q, 'Continua! É óbvio'), ver(1.0, 960, 540, C)],
    [LK(q, 'Dia vinte e nove'), DEP(13421772800, 'Dia vinte e nove')],
    ...cobertura(q, K(q, 'Senhor Juninho, eu fiz'), K(q, 'Se o senhor continuar'), C, { abre: false }),
    [LK(q, 'Em dois mil e vinte'), tom(1.0, 960, 540, (c, T, t0) => graficoPIB06(c, T, t0), 0.004, 0.3)],
    [LK(q, 'E no dia sessenta'), tom(1.0, 960, 540, (c, T, t0) => graficoExp06(c, T, t0, 60), 0.004, 0.3)],
    ...cobertura(q, K(q, 'E o que acontece'), K(q, 'Tá, falando assim'), C, { abre: false }),
    [LK(q, 'Dia trinta. Vinte e seis'), tom(1.0, 960, 540, (c, T, t0) => celular06(c, T, t0, { tipo: 'saldo', saldo: 53687091150, fundo: ['#ffd54a', '#f2a321'] }), 0.01)],
    [LK(q, 'Onze e cinquenta'), ver(1.0, 960, 540, E, 0.02)],
    ...cobertura(q, K(q, 'Juninho, aperta'), K(q, 'Faltam dez minutos'), E, { abre: false }),
    ...cobertura(q, K(q, 'Mãe. Quanto custou'), K(q, 'Foi a melhor coisa'), E, { abre: false }),
    [LK(q, 'Eu vou parar'), tom(1.8, 880, 420, (c, T) => desenhaPalco(c, T, E), 0.02)],
    [LK(q, 'E ele apertou'), tom(1.0, 960, 540, (c, T, t0) => celular06(c, T, t0, { tipo: 'botoes', escolha: 1, fundo: ['#14141c', '#0b0b10'] }), 0.02, 0.6)],
    ...cobertura(q, K(q, 'Você recusou'), q.n - 1, ESCURO({ lurdes: { x: 520, dir: 1, repouso: 'feliz' }, juninho: { x: 880, dir: 1, ...J_TERNO, repouso: 'feliz' }, tavinho: { x: 1180, dir: -1, repouso: 'feliz', pose: 'comemorar' }, moacir: { x: 1460, dir: -1, repouso: 'feliz' } }), { abre: true }),
  ];
};
DIR[11] = q => {
  const C = COZ({ lurdes: { x: 620, dir: 1, repouso: 'bravo' }, juninho: { x: 1060, dir: -1, ...J_MOL } }, { maquina: 1 });
  const H = PALCO((c, T) => hamburgueria06(c, T), { juninho: { x: 380, dir: 1, ...J_MOL }, tavinho: { x: 1560, dir: -1, repouso: 'feliz' } });
  return [
    [q.a, tom(1.0, 960, 540, (c, T, t0) => celular06(c, T, t0, { tipo: 'saldo', saldo: 53687091150, fundo: ['#2fb36b', '#1d6b42'] }), 0.01)],
    [LK(q, 'Juninho! Acabou o gás'), ver(1.0, 960, 540, C)],
    ...cobertura(q, K(q, 'Mãe, a gente tem'), K(q, 'E o botijão'), C, { abre: false }),
    [LK(q, 'Com a ajuda de contadores'), tom(1.0, 960, 540, (c, T) => { rua06(c, T, {}); caixa6(c, 1080, 520, 420, 120, '#fff', 14, 6); texto6(c, 'POSTO DE SAÚDE', 1290, 580, 50, '#1d6b42'); caixa6(c, 360, 520, 360, 120, '#fff', 14, 6); texto6(c, 'ESCOLA', 540, 580, 54, '#1e4f8f'); }, 0.02)],
    [LK(q, 'A hamburgueria do Tavinho'), ver(1.0, 960, 540, H)],
    ...cobertura(q, K(q, 'E o lanche do dia'), K(q, 'Tem sim'), H, { abre: false }),
    [LK(q, 'E o Juninho? Às vezes'), tom(1.3, 820, 560, (c, T) => { rua06(c, T, {}); moto(c, 760, 990, 1.0, 1, { rodaGira: T * 12 }); boneco(c, 720, 1000, 0.75, { quem: 'juninho', expr: 'feliz', pose: 'lado', roupa: 'moletom' }); capacete(c, 735, 690, 0.9); }, 0.01)],
    [LK(q, 'Esta foi uma simulação'), tom(1.0, 960, 540, (c, T) => { fundoCor6(c, T, '#1e2a4a', '#162039'); texto6(c, 'SIMULAÇÃO', 960, 420, 150, '#fff'); texto6(c, 'cenário hipotético e fictício', 960, 560, 54, '#ffd54a'); }, 0.01, 0.4)],
    [LK(q, 'Mas o crescimento exponencial'), tom(1.0, 960, 540, (c, T, t0) => graficoExp06(c, T, t0), 0.004, 0.3)],
    [LK(q, 'Desconfie de qualquer'), tom(1.0, 960, 540, (c, T) => { fundoCor6(c, T, '#c23b3b', '#8f2a2a'); texto6(c, 'DINHEIRO FÁCIL? DESCONFIE.', 960, 380, 90, '#fff'); texto6(c, 'SENHA É SÓ SUA.', 960, 540, 90, '#ffd54a'); }, 0.01, 0.4)],
    [LK(q, 'E você? Pararia'), tom(1.0, 960, 540, (c, T, t0) => celular06(c, T, t0, { tipo: 'botoes', fundo: ['#ffd54a', '#f2a321'] }), 0.01, 0.4)],
  ];
};

// ---------- preparação ----------
window.prepararVideo = L => {
  BLOCOS = L.blocos; FALAS = L.falas; window.RAIOS = []; window.CENAS = [];
  for (const B of BLOCOS) {
    if (B.tipo === 'cartela') { window.CENAS.push({ a: B.a, b: B.b, fn: cartelaDia06(B), trans: 0.4 }); continue; }
    if (B.tipo === 'titulo') { window.CENAS.push({ a: B.a, b: B.b, fn: cartelaTitulo, trans: 'corte' }); continue; }
    if (B.tipo === 'fim') { window.CENAS.push({ a: B.a, b: B.b, fn: cartelaFim, trans: 0.8, saiPreto: 0.8 }); continue; }
    const q = Q(B.cap); const tom_ = DIR[B.cap](q).filter(x => x).sort((x, y) => x[0] - y[0]);
    tom_.forEach(([a, fn, tr], i) => {
      const a_ = i === 0 ? B.a : Math.max(a, B.a); const b = i + 1 < tom_.length ? Math.max(a_ + 0.05, tom_[i + 1][0]) : B.b;
      if (b <= a_ + 0.04) return;
      window.CENAS.push({ a: a_, b: Math.min(b, B.b), fn: (c, t, d, T) => fn(c, T, a_), trans: i === 0 ? 0.4 : (tr || 'corte') });
    });
  }
  window.CENAS.sort((x, y) => x.a - y.a);
  window.DURACAO = L.duracao;
  const fimV = BLOCOS.find(b => b.tipo === 'fim').a, a0 = BLOCOS.find(b => b.tipo === 'cap' && b.cap === 0);
  window.POS = (ctx, T) => {
    filme(ctx, T, { vinheta: 0.3, grao: 0.03 });
    if (T > 0.3 && T < fimV) seloSimulacao(ctx, sstep(0.3, 0.9, T) * (1 - sstep(fimV - 0.5, fimV, T)));
    if (T < a0.a + 6) { const a = sstep(0, 0.3, T) * (1 - sstep(a0.a + 5, a0.a + 6, T)); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(10,10,12,0.7)'; rr(ctx, 70, 70, 560, 76, 10); ctx.fill(); ctx.fillStyle = '#f2efe9'; ctx.font = '700 44px Oswald'; ctx.fillText('DIA 30  ·  23:50', 96, 124); ctx.restore(); }
  };
  prepararLegendas(FALAS.map(f => ({ texto: f.texto, inicio: f.inicio, fim: f.fim })), 0);
};
