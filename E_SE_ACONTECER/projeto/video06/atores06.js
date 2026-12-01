// Vídeo 6: o "ator" passa a desenhar os bonecos de cabeça redonda (bonecos.js), com boca pela voz, piscada,
// olhar para quem fala e gesto automático. Mantém a interface do motor (palco, cobertura, tomadaPalco).
const ESCALA06 = 0.9;                       // boneco com ~470 px de altura em s = 1
Object.assign(VISUAIS, { juninho: { altura: 0.683 }, lurdes: { altura: 0.683 }, tavinho: { altura: 0.683 }, moacir: { altura: 0.683 },
  vizinha: { altura: 0.683 }, golpista: { altura: 0.683 }, seguranca: { altura: 0.683 }, reporter: { altura: 0.683 }, narrador: { altura: 0.683 } });
Object.assign(SEED, { juninho: 11, lurdes: 12, tavinho: 13, moacir: 14, vizinha: 15, golpista: 16, seguranca: 17, reporter: 18 });
Object.assign(ELENCO, {
  moacir: ELENCO.gerente,
  vizinha: { pele: PELE.clara, cabelo: '#c9772e', estiloCabelo: 'coque', moletom: '#e0607e', saia: '#7a3550', tenis: '#7a3550', bochecha: '#eaa08c', oculos: 'redondo' },
  seguranca: { pele: PELE.escura, cabelo: '#111', estiloCabelo: 'careca', moletom: '#1c1c22', calca: '#1c1c22', tenis: '#111', bochecha: '#8a4a36', camisa: true, gravata: '#1c1c22' },
  golpista: { pele: PELE.clara, cabelo: '#3a2a1a', estiloCabelo: 'topete', moletom: '#4a4a55', calca: '#2c2c34', tenis: '#222', bochecha: '#e5a08c' },
  reporter: { pele: PELE.media, cabelo: '#2a1a12', estiloCabelo: 'coque', moletom: '#c23b3b', saia: '#2a2a36', tenis: '#2a2a36', bochecha: '#d98a70' },
});
const EXPR06 = { assustado: 'choque', surpreso: 'choque', firme: 'bravo', duvida: 'preocupado', sorriso: 'feliz', riso: 'feliz', '': 'normal' };
const exprFala06 = { juninho: ['choque', 'normal'], lurdes: ['bravo', 'normal'], tavinho: ['feliz', 'normal'], moacir: ['preocupado', 'normal'] };
ator = function (c, T, nome, o = {}) {
  const P = ELENCO[nome] || ELENCO.juninho, s = (o.s ?? 1), k = s * ESCALA06, sd = SEED[nome] || 1;
  const boca = fala(nome, T), f = falaAtual(nome, T), fal = !!f;
  let expr = o.expr;
  if (!expr) { if (f) { const t = f.texto; const [ex, ou] = exprFala06[nome] || ['choque', 'normal']; expr = /!$/.test(t) ? ex : ou; } else expr = o.repouso || 'normal'; }
  expr = EXPR06[expr] ?? expr;
  // olha para quem está falando (ou para a frente)
  // olhar: + = para o lado em que o boneco está virado (o espelhamento do 'dir' cuida do resto)
  let olhar = o.olhar ?? (fal ? [0.35, 0] : (quemFala(FALAS, T, 0) ? [0.75, 0] : [0.2, 0]));
  if (!Array.isArray(olhar)) olhar = [olhar, 0];
  // gesto enquanto fala: braço da frente vai e volta entre "lado" e "explicando"
  let bracos = o.bracos, pose = o.pose;
  if (!bracos && !pose && fal) {
    const g = 0.5 + 0.5 * Math.sin(T * 2.6 + sd);
    bracos = { d: [[lerp(76, 112, g), lerp(-212, -238, g)], [lerp(84, 150, g), lerp(-150, -262, g)]], e: null };
  }
  const feet = (o.y ?? 690) + 258 * s * (VISUAIS[nome]?.altura ?? 0.683);
  c.save(); if (o.alpha !== undefined) c.globalAlpha = o.alpha;
  boneco(c, o.x ?? 960, feet, k, { quem: P, expr, pose, bracos, roupa: o.roupa, oculosEscuros: o.oculosEscuros, relogio: o.relogio,
    virado: (o.dir ?? 1) < 0, olhar, boca, piscar: o.olhosFechados ? 1 : piscaT(T, sd),
    passo: o.andar, respiro: Math.sin(T * 1.6 + sd), inclinar: (o.incl ?? 0) + (fal ? Math.sin(T * 2.1 + sd) * 0.03 : Math.sin(T * 0.9 + sd) * 0.01),
    naMao: o.naMao, telaCelular: o.telaCelular });
  c.restore();
};
