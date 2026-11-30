// E SE ACONTECER? — Vídeo 4: "E se a internet acabasse para sempre?" (Short). Direção das tomadas.
// Reaproveita personagens e cenários do Vídeo 3 (video03_visual.js, cenarios03.js) e o motor/direcao.js.
const CH = 930;
const PALCO = (fundo, atores, extra = {}) => ({ fundo, chao: CH, atores, luz: LUZ_CASA, ...extra });
const telaSem = (texto, sub) => fixo((c, T) => telaCelularGrande(c, T, { bateria: 64, semServico: 1, texto, sub }));

const DIR = {};
DIR[0] = q => {
  const SALA = PALCO((c, T) => apCalor(c, T, { tv: 'apagada', ventilador: 0 }), {
    duda: { x: 640, dir: 1, objeto: celularMao(), bracoF: [1.15, 0.95], expr: 'preocupado' },
    caio: { x: 1060, dir: -1, sentadoBanco: 1, y: 860 }, nena: { x: 1500, dir: -1, expr: 'firme' } });
  const FEIRA = PALCO((c, T) => feira(c, T), { caio: { x: 760, dir: 1, expr: 'preocupado' }, feirante: { x: 1080, dir: -1 } }, { luz: LUZ_SOL });
  const CORR = PALCO((c, T) => corredor302(c, T, { hora: '18:50' }), {
    nena: { x: 520, dir: 1 }, duda: { x: 760, dir: 1, expr: 'duvida' }, valdir: { x: 1380, dir: -1, expr: 'firme', bracoF: [1.9, 0.4] } });
  const REU = PALCO((c, T) => escadaVelas(c, T), {
    caio: { x: 520, dir: 1, sentadoBanco: 1, y: 790 }, nena: { x: 800, dir: 1, sentadoBanco: 1, y: 750 }, duda: { x: 1040, dir: -1, sentadoBanco: 1, y: 710 },
    ademar: { x: 1290, dir: -1, sentadoBanco: 1, y: 690 }, valdir: { x: 1620, dir: -1, expr: 'firme' } },
    { luz: LUZ_VELA, depois: (c, T) => radio(c, 1215, 700, 0.7, T > 0 ? 1 : 0, T) });
  const insertRadio = fixo((c, T) => { c.fillStyle = '#1c130c'; c.fillRect(0, 0, W, H); c.fillStyle = rgrad(c, 960, 560, 0, 700, [[0, 'rgba(255,170,80,0.35)'], [1, 'rgba(0,0,0,0)']]); c.fillRect(0, 0, W, H); radio(c, 960, 760, 3, 1, T); notasRadio(c, T, 1180, 420); });
  return [
    [q.a, tomadaPalco(SALA, 'close', 'duda')],
    [q.L(1), tomadaPalco(SALA, 'dois', 'caio')],
    [q.L(2), telaSem('SEM INTERNET', 'Nenhuma rede disponível')],
    [q.L(3), tom(1.0, 1100, 540, (c, T) => ruaSuburbio(c, T, { arCond: 0 }), 0.02)],
    [q.L(4), tomadaPalco(SALA, 'close', 'nena')],
    [q.L(5), telaSem('PIX INDISPONÍVEL', 'Sem conexão com o banco')],
    [q.L(5) + 2.6, tom(1.05, 960, 560, (c, T) => desenhaPalco(c, T, FEIRA), 0.01)],
    ...cobertura(q, 6, 8, FEIRA, { abre: false }),
    [q.L(9), tom(1.0, 960, 560, (c, T) => desenhaPalco(c, T, FEIRA), 0.025)],
    [q.L(10), tom(1.0, 960, 560, (c, T) => desenhaPalco(c, T, CORR), 0.012)],
    [q.L(11), tomadaPalco(CORR, 'close', 'valdir')],
    [q.L(12), tomadaPalco(CORR, 'close', 'duda')],
    [q.L(13), tomadaPalco(CORR, 'dois', 'nena')],
    [q.L(14), tomadaPalco(REU, 'close', 'valdir')],
    [q.L(15), tomadaPalco(REU, 'close', 'ademar')],
    [q.L(16), insertRadio],
    [q.L(17), tomadaPalco(REU, 'close', 'duda')],
    [q.L(18), tomadaPalco(REU, 'dois', 'nena')],
    [q.L(19), tom(1.15, 1060, 560, (c, T) => desenhaPalco(c, T, REU), -0.02)],
  ];
};

window.prepararVideo = L => {
  BLOCOS = L.blocos; FALAS = L.falas; window.RAIOS = []; window.CENAS = [];
  const B = BLOCOS[0], q = Q(0), tom_ = DIR[0](q).filter(x => x).sort((x, y) => x[0] - y[0]);
  tom_.forEach(([a, fn, tr], i) => {
    const a_ = i === 0 ? B.a : Math.max(a, B.a), b = i + 1 < tom_.length ? Math.max(a_ + 0.05, tom_[i + 1][0]) : B.b;
    if (b <= a_ + 0.04) return;
    window.CENAS.push({ a: a_, b: Math.min(b, B.b), fn: (c, t, d, T) => fn(c, T, a_), trans: tr || 'corte' });
  });
  window.DURACAO = L.duracao;
  window.POS = (ctx, T) => { filme(ctx, T, { vinheta: 0.4, grao: 0.04 }); seloSimulacao(ctx, 1); };
  prepararLegendas(FALAS.map(f => ({ texto: f.texto, inicio: f.inicio, fim: f.fim })), 0);
};
