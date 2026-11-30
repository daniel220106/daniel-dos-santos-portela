// E SE ACONTECER? — Vídeo 4: "A INTERNET ACABOU: 30 DIAS SEM REDE". Direção das tomadas (vídeo longo).
// Reaproveita personagens e cenários do Vídeo 3. As falas são achadas pelo começo do texto (K), não por número.
const CH = 930;
const PALCO = (fundo, atores, extra = {}) => ({ fundo, chao: CH, atores, luz: LUZ_CASA, ...extra });
const K = (q, s) => { const i = q.f.findIndex(f => f.texto.startsWith(s)); if (i < 0) throw new Error(`cap ${q.cap}: fala não encontrada: ${s}`); return i; };
const LK = (q, s, d = 0) => q.L(K(q, s)) + d;
const ver = (z, x, y, P, dz = 0.01) => tom(z, x, y, (c, T) => desenhaPalco(c, T, P), dz);
const escurece = a => c => { c.fillStyle = `rgba(5,6,14,${a})`; c.fillRect(-800, -400, W + 1600, 1800); };

// ---------- inserts ----------
const insertTela = (texto, sub, bateria = 64) => fixo((c, T) => telaCelularGrande(c, T, { bateria, semServico: 1, texto, sub }));
const insertTV = fixo((c, T) => { c.fillStyle = '#16120e'; c.fillRect(0, 0, W, H); c.fillStyle = '#0b0c0e'; rr(c, 360, 170, 1200, 690, 16); c.fill();
  c.fillStyle = '#1d3550'; c.fillRect(390, 200, 1140, 630); c.fillStyle = '#c62a24'; c.fillRect(390, 640, 1140, 90); c.fillStyle = '#f2efe9'; c.font = '700 54px Oswald'; c.fillText('PLANTÃO  ·  SEM INTERNET EM TODO O PAÍS', 420, 705);
  c.fillStyle = 'rgba(0,0,0,0.6)'; c.fillRect(390, 730, 1140, 70); c.fillStyle = '#f2efe9'; c.font = '600 30px Inter'; c.fillText('Mantenha a calma · acompanhe os avisos oficiais pelo rádio · SIMULAÇÃO', 420, 775);
  c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(390, 200, 1140, 6 + 4 * Math.sin(T * 3)); });
const insertRadio = fixo((c, T) => { c.fillStyle = '#1c130c'; c.fillRect(0, 0, W, H); c.fillStyle = rgrad(c, 960, 560, 0, 700, [[0, 'rgba(255,170,80,0.35)'], [1, 'rgba(0,0,0,0)']]); c.fillRect(0, 0, W, H); radio(c, 960, 760, 3, 1, T); notasRadio(c, T, 1180, 420); });
const insertDinheiro = fixo((c, T) => { c.fillStyle = '#5a4030'; c.fillRect(0, 0, W, H); const r = rng(7);
  for (let i = 0; i < 9; i++) { c.save(); c.translate(560 + r() * 800, 360 + r() * 380); c.rotate(r() - 0.5); c.fillStyle = i % 3 ? '#8fb98a' : '#c9b37a'; c.fillRect(-170, -80, 340, 160); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 4; c.strokeRect(-150, -62, 300, 124); c.fillStyle = 'rgba(0,0,0,0.45)'; c.font = '700 54px Oswald'; c.fillText(['R$ 50', 'R$ 20', 'R$ 10'][i % 3], -70, 18); c.restore(); }
  for (let i = 0; i < 7; i++) { c.fillStyle = '#c8b070'; c.beginPath(); c.arc(420 + r() * 1100, 820 + r() * 120, 36, 0, 7); c.fill(); } });
const insertCaderneta = fixo((c, T) => { c.fillStyle = '#3a2c20'; c.fillRect(0, 0, W, H); c.save(); c.translate(960, 560); c.rotate(-0.04);
  c.fillStyle = '#f4ecd8'; c.fillRect(-520, -360, 1040, 720); c.fillStyle = 'rgba(0,0,0,0.15)'; c.fillRect(-6, -360, 12, 720); c.fillStyle = '#7a3a2a'; c.font = '700 44px Oswald'; c.fillText('TELEFONES', -470, -280);
  c.font = 'italic 600 40px Inter'; c.fillStyle = '#2a3a6a'; ['Sônia (mãe)', 'Tia Rosa (MG)', 'Posto de saúde', 'Seu Ademar', 'Tião do gelo'].forEach((n, i) => { c.fillText(n, -470, -190 + i * 100); c.fillRect(-470 + c.measureText(n).width + 20, -200 + i * 100, 380 - 40 * (i % 2), 4); });
  c.strokeStyle = 'rgba(80,120,180,0.25)'; c.lineWidth = 2; for (let y = -240; y < 340; y += 50) { c.beginPath(); c.moveTo(40, y); c.lineTo(500, y); c.stroke(); } c.restore(); });

// ---------- cartelas ----------
function cartelaDia(B) {
  return (c, t, dur) => {
    c.fillStyle = '#05070c'; c.fillRect(0, 0, W, H);
    c.fillStyle = rgrad(c, W / 2, 600, 0, 950, [[0, `rgba(40,90,160,${0.35 * sstep(0, 1, t)})`], [1, 'rgba(0,0,0,0)']]); c.fillRect(0, 0, W, H);
    c.textAlign = 'center'; c.textBaseline = 'middle'; const a = sstep(0.1, 0.6, t) * (1 - sstep(dur - 0.4, dur, t)); c.globalAlpha = a;
    c.fillStyle = 'rgba(242,239,233,0.75)'; c.font = '400 44px Oswald'; c.fillText(`${B.dia}  ·  ${B.hora}`, W / 2, 360);
    c.fillStyle = '#f2efe9'; c.font = '700 150px Oswald'; c.fillText(B.titulo, W / 2, 500);
    c.fillStyle = '#c62a24'; c.fillRect(W / 2 - 170 * sstep(0.3, 1.0, t), 600, 340 * sstep(0.3, 1.0, t), 8);
    const d = parseInt(B.dia.replace(/\D/g, '')) || 1; c.fillStyle = 'rgba(242,239,233,0.18)'; c.fillRect(W / 2 - 450, 760, 900, 8);
    c.fillStyle = '#c62a24'; c.fillRect(W / 2 - 450, 760, 900 * d / 30, 8); c.fillStyle = 'rgba(242,239,233,0.6)'; c.font = '400 26px Inter'; c.fillText(`DIA ${d} DE 30 SEM INTERNET`, W / 2, 810);
    c.globalAlpha = 1; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  };
}
function cartelaTitulo(c, t, dur) {
  c.fillStyle = '#05070c'; c.fillRect(0, 0, W, H);
  c.save(); camera(c, 1.05 - t * 0.01, 960, 560); c.globalAlpha = 0.45; ruaSuburbio(c, t + 100, { hora: 'noite', arCond: 0 }); c.restore();
  c.fillStyle = 'rgba(5,7,12,0.55)'; c.fillRect(0, 0, W, H);
  c.textAlign = 'center'; c.textBaseline = 'middle'; const a = sstep(0.15, 0.8, t) * (1 - sstep(dur - 0.4, dur, t)); c.globalAlpha = a;
  c.fillStyle = '#f2efe9'; c.font = '700 170px Oswald'; c.fillText('A INTERNET ACABOU', W / 2, 470);
  c.fillStyle = '#c62a24'; c.fillRect(W / 2 - 300, 590, 600, 9);
  c.fillStyle = 'rgba(242,239,233,0.9)'; c.font = '400 50px Oswald'; c.fillText('30 DIAS SEM REDE', W / 2, 660);
  c.fillStyle = 'rgba(242,239,233,0.7)'; c.font = '400 34px Oswald'; c.fillText('E SE ACONTECER?  ·  SIMULAÇÃO', W / 2, 750);
  c.globalAlpha = 1; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
}
function cartelaFim(c, t, dur) {
  c.fillStyle = '#05070c'; c.fillRect(0, 0, W, H);
  c.fillStyle = rgrad(c, W / 2, 560, 0, 900, [[0, 'rgba(40,70,140,0.32)'], [1, 'rgba(0,0,0,0)']]); c.fillRect(0, 0, W, H);
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.globalAlpha = sstep(0.2, 0.9, t); c.fillStyle = '#f2efe9'; c.font = '700 120px Oswald'; c.fillText('VOCÊ SABERIA O QUE FAZER?', W / 2, 400);
  c.globalAlpha = sstep(1.2, 1.8, t); c.fillStyle = '#c62a24'; c.fillRect(W / 2 - 200, 490, 400, 8);
  c.fillStyle = 'rgba(242,239,233,0.9)'; c.font = '700 64px Oswald'; c.fillText('E SE ACONTECER?', W / 2, 580);
  c.globalAlpha = sstep(2.2, 2.8, t); c.font = '400 32px Inter'; c.fillStyle = 'rgba(242,239,233,0.8)'; c.fillText('Simulação fictícia. Em uma emergência real: 192 (SAMU) · 193 (Bombeiros) · 199 (Defesa Civil)', W / 2, 690);
  c.globalAlpha = sstep(3.2, 3.8, t) * (1 - sstep(dur - 0.8, dur, t)); c.font = '700 42px Oswald'; c.fillStyle = '#f2efe9'; c.fillText('DO QUE VOCÊ SENTIRIA MAIS FALTA? CONTE NOS COMENTÁRIOS', W / 2, 840);
  c.globalAlpha = 1; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
}

// ---------- palcos recorrentes ----------
const SALA = (atores, op = {}, extra = {}) => PALCO((c, T) => apCalor(c, T, { tv: 'apagada', ventilador: 0, ...op }), atores, extra);
const CORR = (atores, op = {}, extra = {}) => PALCO((c, T) => corredor302(c, T, op), atores, extra);
const RUA = (atores, op = {}, extra = {}) => PALCO((c, T) => ruaSuburbio(c, T, { arCond: 0, ...op }), atores, { luz: LUZ_SOL, ...extra });
const cidade = (c, T) => ruaSuburbio(c, T, { desloc: 1500, arCond: 0 });
const criancas = (c, T) => { for (const [i, n] of [[0, 'morador'], [1, 'cliente']]) ator(c, T, n, { x: 200 + ((T * 170 + i * 700) % 1600), y: yChao(CH, n, 0.68), s: 0.68, dir: 1, andar: T * 2.2 + i, luz: LUZ_SOL }); };
const GELO = atores => PALCO((c, T) => fabricaGelo(c, T), atores, { luz: LUZ_SOL });

const DIR = {};
DIR[0] = q => {
  const NOITE = RUA({ caio: { x: 760, dir: 1, expr: 'preocupado', objeto: celularMao() }, tiao: { x: 1080, dir: -1 } }, { hora: 'noite' }, { luz: LUZ_NOITE });
  return [
    [q.a, tom(1.0, 960, 560, (c, T, t0) => { ruaSuburbio(c, T, { hora: 'noite', arCond: 0 }); ator(c, T, 'caio', { x: 300 + (T - t0) * 260, y: yChao(CH, 'caio'), dir: 1, andar: T * 1.6, intens: 1.4, expr: 'preocupado', luz: LUZ_NOITE }); }, 0.01)],
    [q.L(1), ver(1.15, 920, 560, NOITE)],
    ...cobertura(q, 2, 6, NOITE, { abre: false }),
    [LK(q, 'Nove dias antes'), tom(1.0, 1100, 540, (c, T) => ruaSuburbio(c, T, { arCond: 0 }), 0.02)],
    [LK(q, 'Zona Norte'), tom(1.0, 960, 540, cidade, 0.02)],
    [LK(q, 'Este é o Caio'), tom(1.3, 820, 560, (c, T, t0) => { ruaSuburbio(c, T, { desloc: (T - t0) * 220, arCond: 0 }); moto(c, 760, 990, 1.0, 1, { rodaGira: T * 12 }); ator(c, T, 'caio', { x: 720, y: 760, s: 0.95, dir: 1, sentadoBanco: 1, bracoF: [1.25, 0.1], luz: LUZ_SOL }); capacete(c, 750, 535, 0.95); }, 0.01)],
    [LK(q, 'E naquela manhã'), insertTela('SEM CONEXÃO', 'Verifique sua rede')],
  ];
};
DIR[1] = q => {
  const S = SALA({ duda: { x: 640, dir: 1, objeto: celularMao(), bracoF: [1.15, 0.95], expr: 'preocupado' }, caio: { x: 1060, dir: -1, sentadoBanco: 1, y: 860 }, nena: { x: 1500, dir: -1, expr: 'firme' } });
  const C = CORR({ valdir: { x: 1300, dir: -1, expr: 'preocupado' }, caio: { x: 880, dir: 1 }, nena: { x: 620, dir: 1 } }, { hora: '07:40' });
  return [
    [q.a, ver(1.0, 1000, 560, S)],
    ...cobertura(q, 1, 9, S, { abre: false }),
    [LK(q, 'Não era a operadora'), tom(1.0, 960, 540, (c, T) => { c.fillStyle = '#0b1020'; c.fillRect(-800, -400, W + 1600, 1800); skyline(c, 30, 700, 420, '#1a2438', { janelas: 1 }); }, 0.02)],
    [LK(q, 'Sem internet, os celulares'), insertTela('SEM INTERNET', 'Nenhuma rede disponível')],
    [LK(q, 'Vó, liga a televisão'), tomadaPalco(S, 'close', 'duda')],
    [LK(q, 'Ah, agora a televisão'), tomadaPalco(S, 'close', 'nena')],
    [LK(q, 'Mas a televisão aberta'), insertTV],
    ...cobertura(q, K(q, 'Dinheiro? Eu tenho'), K(q, 'Eu vou mesmo assim'), S, { abre: true }),
    [LK(q, 'Caio! O teu wi-fi'), ver(1.0, 960, 560, C)],
    ...cobertura(q, K(q, 'Não, Seu Valdir'), q.n - 1, C, { abre: false }),
  ];
};
DIR[2] = q => {
  const F = PALCO((c, T) => feira(c, T), { mulher: { x: 560, dir: 1 }, feirante: { x: 880, dir: -1 }, caio: { x: 1240, dir: -1, expr: 'preocupado' } }, { luz: LUZ_SOL });
  const G = GELO({ caio: { x: 760, dir: 1 }, tiao: { x: 1080, dir: -1 } });
  return [
    [q.a, ver(1.0, 960, 560, F, 0.015)],
    ...cobertura(q, 1, K(q, 'Então hoje tu é turista'), F, { abre: false }),
    [LK(q, 'Sem internet, o Pix'), insertTela('PIX INDISPONÍVEL', 'Sem conexão com o banco')],
    [LK(q, 'O caixa do banco'), tom(1.0, 960, 560, (c, T) => { ruaSuburbio(c, T, { arCond: 0, calcadaGente: 1, desloc: 300 }); ator(c, T, 'morador', { x: 1200, y: yChao(CH, 'morador'), dir: -1, bracoF: [2.3, 0.3], luz: LUZ_SOL }); }, 0.015)],
    [LK(q, 'Em poucas horas'), ver(1.0, 960, 560, F, 0.03)],
    [LK(q, 'Caio! Vem cá'), ver(1.05, 920, 560, G)],
    ...cobertura(q, K(q, 'Tião, tu tem dinheiro'), K(q, 'Aí eu não vendo mais'), G, { abre: false }),
    [LK(q, 'Por isso, para emergências'), insertDinheiro],
  ];
};
DIR[3] = q => {
  const C = CORR({ nena: { x: 520, dir: 1, expr: 'firme' }, duda: { x: 760, dir: 1 }, caio: { x: 1000, dir: 1 }, valdir: { x: 1380, dir: -1 } }, { hora: '18:00' });
  const A = PALCO((c, T) => apAdemar(c, T, { aberto: 0.6 }), { ademar: { x: 1300, dir: -1, sentado: 1 }, duda: { x: 900, dir: 1 }, caio: { x: 680, dir: 1 }, nena: { x: 470, dir: 1 }, valdir: { x: 250, dir: 1 } },
    { luz: LUZ_CASA, depois: (c, T) => radio(c, 1500, 820, 0.8, 1, T) });
  return [
    [q.a, ver(1.0, 960, 560, C, 0.012)],
    ...cobertura(q, 1, K(q, 'Todo mundo'), C, { abre: false }),
    [LK(q, 'Sem internet, os boatos'), tom(1.0, 960, 560, (c, T) => { ruaSuburbio(c, T, { arCond: 0, calcadaGente: 1 }); }, 0.02)],
    [LK(q, 'O Seu Ademar tem rádio'), tomadaPalco(C, 'close', 'caio')],
    [LK(q, 'Entra, entra'), ver(1.0, 900, 560, A)],
    ...cobertura(q, K(q, 'Seu Ademar, o senhor ainda'), K(q, 'Menina, esse rádio'), A, { abre: false }),
    [LK(q, 'O rádio a pilha virou'), insertRadio],
    ...cobertura(q, K(q, 'O resto é conversa'), K(q, 'O rapaz de boné não tem'), A, { abre: false }),
    [LK(q, 'Atenção. Comunicado'), insertRadio],
    ...cobertura(q, K(q, 'Ouviu, Duda?'), K(q, 'Tá vendo? Já sabem'), A, { abre: true }),
    [LK(q, 'Saber onde ficam'), tom(1.0, 960, 560, (c, T) => upa(c, T), 0.02)],
  ];
};
DIR[4] = q => {
  const C = CORR({ valdir: { x: 1300, dir: -1, expr: 'firme', bracoF: [1.9, 0.4] }, duda: { x: 760, dir: 1 }, nena: { x: 520, dir: 1 } }, { hora: '18:50' });
  const R = PALCO((c, T) => escadaVelas(c, T), {
    zica: { x: 300, dir: 1, sentadoBanco: 1, y: 830, objeto: bebeColo(), bracoF: [1.1, 1.2] }, ademar: { x: 560, dir: 1, sentadoBanco: 1, y: 790 },
    caio: { x: 820, dir: 1, sentadoBanco: 1, y: 750 }, nena: { x: 1060, dir: -1, sentadoBanco: 1, y: 730 }, duda: { x: 1250, dir: -1, sentadoBanco: 1, y: 690 },
    valdir: { x: 1560, dir: -1, expr: 'firme' } }, { luz: LUZ_VELA });
  return [
    [q.a, tom(1.0, 960, 560, (c, T) => escadaVelas(c, T), 0.012)],
    [LK(q, 'Reunião na escada'), tomadaPalco(C, 'close', 'valdir')],
    [LK(q, 'Reunião de quê'), tomadaPalco(C, 'close', 'duda')],
    [LK(q, 'De vizinho, menina'), tomadaPalco(C, 'dois', 'nena')],
    [LK(q, 'Primeiro assunto'), ver(1.0, 960, 560, R)],
    ...cobertura(q, K(q, 'Primeiro assunto') + 1, K(q, 'Isso não ajuda'), R, { abre: false }),
    [LK(q, 'Antigamente, as famílias'), insertCaderneta],
    ...cobertura(q, K(q, 'Eu tenho a minha caderneta'), K(q, 'Na igreja da praça'), R, { abre: false }),
    [LK(q, 'Combinar um ponto'), tom(1.0, 960, 560, (c, T) => igrejaFechada(c, T), 0.02)],
    [LK(q, 'Seis dias depois'), ver(1.15, 960, 560, R, -0.02)],
  ];
};
DIR[5] = q => {
  const E = PALCO((c, T) => enfermaria(c, T, {}), { sonia: { x: 760, dir: 1, expr: 'firme' }, enfermeira: { x: 1060, dir: -1 } }, { luz: LUZ_HOSP });
  const P = PALCO((c, T) => emergencia(c, T, { lotada: 0.8 }), { morador: { x: 1220, dir: -1, expr: 'preocupado' }, sonia: { x: 860, dir: 1 }, enfermeira: { x: 560, dir: 1 } }, { luz: LUZ_HOSP });
  const P2 = PALCO((c, T) => emergencia(c, T, { lotada: 0.6 }), { sonia: { x: 900, dir: 1 }, caio: { x: 1200, dir: -1, objeto: (c, x, y) => { c.fillStyle = '#c0392b'; rr(c, x - 30, y - 20, 60, 44, 6); c.fill(); } } }, { luz: LUZ_HOSP });
  return [
    [q.a, tom(1.0, 960, 560, (c, T) => emergencia(c, T, { lotada: 1 }), 0.015)],
    [q.L(1), ver(1.0, 900, 560, E)],
    ...cobertura(q, 2, K(q, 'Então pega uma folha'), E, { abre: false }),
    [LK(q, 'Hospitais usam sistemas'), fixo((c, T) => { c.fillStyle = '#e8eef0'; c.fillRect(0, 0, W, H); c.save(); c.translate(960, 560); c.rotate(0.03); c.fillStyle = '#fbfbf6'; c.fillRect(-420, -380, 840, 760); c.fillStyle = '#3a4a6a'; c.font = '700 46px Oswald'; c.fillText('PRONTUÁRIO · LEITO 7', -380, -300); c.fillStyle = 'rgba(40,60,100,0.6)'; for (let i = 0; i < 9; i++) c.fillRect(-380, -220 + i * 64, 300 + (i * 97) % 380, 6); c.restore(); })],
    [LK(q, 'Enfermeira! O meu pai'), ver(1.0, 900, 560, P)],
    ...cobertura(q, K(q, 'Qual remédio'), K(q, 'Por isso eu sempre digo'), P, { abre: false }),
    [LK(q, 'Mãe!'), ver(1.05, 1050, 560, P2)],
    ...cobertura(q, K(q, 'Caio? Como é que'), q.n - 1, P2, { abre: false }),
  ];
};
DIR[6] = q => {
  const G = GELO({ caio: { x: 760, dir: 1, objeto: (c, x, y) => { c.fillStyle = '#f4ecd8'; c.fillRect(x - 20, y - 50, 44, 56); } }, tiao: { x: 1080, dir: -1 } });
  const R = RUA({ caio: { x: 760, dir: 1, expr: 'duvida' }, morador: { x: 1080, dir: -1 } }, { desloc: 600 });
  const R2 = RUA({ caio: { x: 760, dir: 1 }, cliente: { x: 1080, dir: -1 } }, { desloc: 1200 });
  const R3 = RUA({ caio: { x: 1080, dir: -1 }, valdir: { x: 760, dir: 1 }, tiao: { x: 1380, dir: -1 } }, { desloc: 300 });
  return [
    [q.a, tom(1.0, 960, 560, (c, T, t0) => { fabricaGelo(c, T); kombi(c, 1350, 935, 0.9, -1); }, 0.015)],
    [q.L(1), ver(1.05, 920, 560, G)],
    ...cobertura(q, 2, K(q, 'Então hoje tu vai conhecer'), G, { abre: false }),
    [LK(q, 'A primeira entrega'), tom(1.0, 960, 560, (c, T, t0) => { ruaSuburbio(c, T, { desloc: (T - t0) * 120 + 400, arCond: 0 }); ator(c, T, 'caio', { x: 900, y: yChao(CH, 'caio'), dir: 1, andar: T * 1.2, objeto: (c2, x, y) => isopor(c2, x, y + 40, 0.5), luz: LUZ_SOL }); }, 0.01)],
    [LK(q, 'Moço, a Rua das Flores'), ver(1.1, 920, 560, R)],
    ...cobertura(q, K(q, 'Rua das Flores? Tu tá'), K(q, 'Eu nunca olhei'), R, { abre: false }),
    [LK(q, 'Moço? Entrega de gelo'), ver(1.1, 920, 560, R2)],
    ...cobertura(q, K(q, 'Aqui é a Rua das Flores'), K(q, 'Tô brincando'), R2, { abre: false }),
    [LK(q, 'Sem os aplicativos'), tom(1.0, 960, 560, (c, T) => { ruaSuburbio(c, T, { arCond: 0, calcadaGente: 1, desloc: 800 }); }, 0.02)],
    [LK(q, 'E aí, quantas entregas'), ver(1.05, 920, 560, G)],
    ...cobertura(q, K(q, 'Onze. E ninguém'), K(q, 'Melhor assim'), G, { abre: false }),
    [LK(q, 'Caio! Me vê dois sacos'), ver(1.0, 1060, 560, R3)],
    ...cobertura(q, K(q, 'Pra quê, Seu Valdir'), q.n - 1, R3, { abre: false }),
  ];
};
DIR[7] = q => {
  const C = CORR({ zica: { x: 1150, dir: -1, objeto: bebeColo(), bracoF: [1.1, 1.2], expr: 'preocupado' }, caio: { x: 800, dir: 1 }, nena: { x: 560, dir: 1 }, valdir: { x: 1450, dir: -1 } }, { escuro: 1, hora: '03:10' }, { luz: LUZ_NOITE });
  const CARRO = PALCO((c, T) => carroNoite(c, T), { zica: { x: 760, dir: 1, sentadoBanco: 1, y: 760, objeto: bebeColo(), bracoF: [1.1, 1.2] }, valdir: { x: 1300, dir: -1, sentadoBanco: 1, y: 720, bracoF: [1.3, 1.1] } }, { luz: LUZ_NOITE });
  const U = PALCO((c, T) => upa(c, T), { zica: { x: 760, dir: 1, objeto: bebeColo(), bracoF: [1.1, 1.2] }, enfermeira: { x: 1100, dir: -1 }, valdir: { x: 420, dir: 1 } }, { luz: LUZ_HOSP });
  return [
    [q.a, tom(1.0, 960, 560, (c, T) => { corredor302(c, T, { escuro: 1, hora: '03:10' }); escurece(0.35)(c); }, 0.012)],
    [q.L(1), ver(1.05, 1000, 560, C)],
    ...cobertura(q, 2, K(q, 'Eu levo. O carro'), C, { abre: false }),
    [LK(q, 'Sem telefone, não dá'), tom(1.0, 960, 560, (c, T) => { ruaSuburbio(c, T, { hora: 'noite', arCond: 0 }); escurece(0.25)(c); }, 0.02)],
    [LK(q, 'Segura firme'), ver(1.1, 1030, 560, CARRO)],
    ...cobertura(q, K(q, 'Eu tô segurando'), K(q, 'Já tamo chegando'), CARRO, { abre: false }),
    [LK(q, 'Quantos meses'), ver(1.0, 900, 560, U)],
    ...cobertura(q, K(q, 'Oito.'), K(q, 'Fizeram bem em vir'), U, { abre: false }),
    [LK(q, 'Bebês com febre'), tom(1.0, 960, 560, (c, T) => upa(c, T), 0.02)],
    ...cobertura(q, K(q, 'Seu Valdir, obrigada'), q.n - 1, U, { abre: true }),
  ];
};
DIR[8] = q => {
  const N = RUA({ caio: { x: 760, dir: 1, expr: 'preocupado' }, tiao: { x: 1080, dir: -1 } }, { hora: 'noite' }, { luz: LUZ_NOITE });
  const P = PALCO((c, T) => pontoOnibus(c, T), { caio: { x: 700, dir: 1, expr: 'preocupado' }, mulher: { x: 1100, dir: -1 } }, { luz: LUZ_SOL, depois: escurece(0.4) });
  const I = PALCO((c, T) => igrejaFechada(c, T), { caio: { x: 760, dir: -1 }, duda: { x: 560, dir: 1 } }, { luz: LUZ_SOL, depois: escurece(0.45) });
  const S = SALA({ nena: { x: 1500, dir: -1, expr: 'firme' }, duda: { x: 1100, dir: -1 }, sonia: { x: 700, dir: 1 }, caio: { x: 460, dir: 1 } }, { noite: 1 }, { luz: LUZ_CASA });
  return [
    [q.a, ver(1.1, 920, 560, N)],
    ...cobertura(q, 1, K(q, 'Eu não sei! Antes'), N, { abre: false }),
    [LK(q, 'Sem celular, uma simples'), tom(1.0, 960, 560, (c, T, t0) => { ruaSuburbio(c, T, { hora: 'noite', arCond: 0 }); ator(c, T, 'caio', { x: 900, y: yChao(CH, 'caio'), dir: -1, expr: 'preocupado', luz: LUZ_NOITE }); }, 0.03)],
    ...cobertura(q, K(q, 'Caio. Respira'), K(q, 'A igreja. A igreja'), N, { abre: false }),
    [LK(q, 'Tá procurando alguém'), ver(1.05, 900, 560, P)],
    ...cobertura(q, K(q, 'Uma menina de doze'), K(q, 'Passou uma menina'), P, { abre: false }),
    [LK(q, 'Duda!') - 1.2, tom(1.0, 960, 560, (c, T) => { igrejaFechada(c, T); escurece(0.45)(c); }, 0.01)],
    [LK(q, 'Caio! Eu tô aqui'), ver(1.1, 660, 560, I)],
    ...cobertura(q, K(q, 'Por que tu não foi'), K(q, 'Adianta, sim'), I, { abre: false }),
    [LK(q, 'O ponto de encontro funcionou'), tom(1.2, 660, 560, (c, T) => desenhaPalco(c, T, I), -0.02)],
    [LK(q, 'Duda! Onde é que tu'), ver(1.0, 1000, 560, S)],
    ...cobertura(q, K(q, 'Na igreja, vó'), q.n - 1, S, { abre: false }),
  ];
};
DIR[9] = q => {
  const C = CORR({ homem: { x: 1350, dir: -1, objeto: (c, x, y) => { c.fillStyle = '#d8d8d8'; rr(c, x - 30, y - 40, 60, 40, 6); c.fill(); } }, valdir: { x: 1000, dir: 1 }, nena: { x: 640, dir: 1, expr: 'firme' }, zica: { x: 420, dir: 1 } }, { hora: '16:00' });
  return [
    [q.a, tom(1.0, 960, 560, cidade, 0.015)],
    [q.L(1), ver(1.0, 960, 560, C)],
    ...cobertura(q, 2, K(q, 'Era o rapaz de boné'), C, { abre: false }),
    [LK(q, 'Em toda crise'), insertDinheiro],
    ...cobertura(q, K(q, 'Dona Nena, apareceu outro'), q.n - 1, C, { abre: true }),
  ];
};
DIR[10] = q => {
  const C = CORR({ valdir: { x: 1250, dir: -1 }, nena: { x: 880, dir: 1, expr: 'firme' }, ademar: { x: 560, dir: 1 } }, { hora: '18:00' });
  const tS = LK(q, 'Cheguei!') - 0.4;
  const R = RUA({ duda: { x: 700, dir: 1 }, caio: { x: 940, dir: -1 }, sonia: { x: 1300, dir: -1, mostrar: T => T >= tS } }, { desloc: 200 }, { antes: criancas });
  const S = SALA({ duda: { x: 700, dir: 1, sentadoChao: 1, y: 860 }, caio: { x: 1000, dir: -1, sentadoBanco: 1, y: 860 }, nena: { x: 1450, dir: -1 } }, { noite: 1 }, { luz: LUZ_CASA });
  return [
    [q.a, tom(1.0, 960, 560, cidade, 0.02)],
    [q.L(1), tom(1.0, 960, 540, (c, T, t0) => listaParede(c, T, sstep(0, 1.5, T - t0)), 0.02)],
    [q.L(2), ver(1.0, 920, 560, C)],
    ...cobertura(q, 3, K(q, 'Ele vem pelo bolo'), C, { abre: false }),
    [LK(q, 'Caio, olha. Tem criança'), ver(1.0, 1000, 560, R)],
    ...cobertura(q, K(q, 'Igual quando eu era'), K(q, 'Tá vendo? Demorou'), R, { abre: false }),
    [LK(q, 'Caio, tu sente falta'), ver(1.0, 1000, 560, S)],
    ...cobertura(q, K(q, 'Do mapa.'), q.n - 1, S, { abre: false }),
  ];
};
DIR[11] = q => [
  [q.a, tom(1.0, 960, 560, (c, T) => rioEntardecer(c, T), 0.015)],
  [LK(q, 'Mas quedas de internet'), tom(1.0, 960, 540, (c, T) => { c.fillStyle = '#0b1020'; c.fillRect(-800, -400, W + 1600, 1800); skyline(c, 30, 700, 420, '#1a2438', { janelas: 1 }); }, 0.02)],
  [LK(q, 'E as lições deste prédio'), tom(1.0, 960, 560, cidade, 0.02)],
  [LK(q, 'Ter um pouco de dinheiro'), insertDinheiro],
  [LK(q, 'Um rádio a pilha'), insertRadio],
  [LK(q, 'Os telefones importantes'), insertCaderneta],
  [LK(q, 'Um ponto de encontro'), tom(1.0, 960, 560, (c, T) => igrejaFechada(c, T), 0.02)],
  [LK(q, 'E desconfiar de boatos'), tom(1.0, 960, 560, (c, T) => ruaSuburbio(c, T, { arCond: 0, calcadaGente: 1 }), 0.02)],
  [LK(q, 'E você? Do que'), tom(1.1, 960, 560, (c, T) => rioEntardecer(c, T), -0.015)],
];

// ---------- preparação ----------
window.prepararVideo = L => {
  BLOCOS = L.blocos; FALAS = L.falas; window.RAIOS = []; window.CENAS = [];
  for (const B of BLOCOS) {
    if (B.tipo === 'cartela') { window.CENAS.push({ a: B.a, b: B.b, fn: cartelaDia(B), trans: 0.5 }); continue; }
    if (B.tipo === 'titulo') { window.CENAS.push({ a: B.a, b: B.b, fn: cartelaTitulo, trans: 'corte' }); continue; }
    if (B.tipo === 'fim') { window.CENAS.push({ a: B.a, b: B.b, fn: cartelaFim, trans: 0.8, saiPreto: 0.8 }); continue; }
    const q = Q(B.cap); const tom_ = DIR[B.cap](q).filter(x => x).sort((x, y) => x[0] - y[0]);
    tom_.forEach(([a, fn, tr], i) => {
      const a_ = i === 0 ? B.a : Math.max(a, B.a); const b = i + 1 < tom_.length ? Math.max(a_ + 0.05, tom_[i + 1][0]) : B.b;
      if (b <= a_ + 0.04) return;
      window.CENAS.push({ a: a_, b: Math.min(b, B.b), fn: (c, t, d, T) => fn(c, T, a_), trans: i === 0 ? 0.5 : (tr || 'corte') });
    });
  }
  window.CENAS.sort((x, y) => x.a - y.a);
  window.DURACAO = L.duracao;
  const fimV = BLOCOS.find(b => b.tipo === 'fim').a, a0 = BLOCOS.find(b => b.tipo === 'cap' && b.cap === 0);
  window.POS = (ctx, T) => {
    filme(ctx, T, { vinheta: 0.45, grao: 0.045 });
    if (T > 0.3 && T < fimV) seloSimulacao(ctx, sstep(0.3, 0.9, T) * (1 - sstep(fimV - 0.5, fimV, T)));
    if (T < a0.a + 6) { const a = sstep(0, 0.3, T) * (1 - sstep(a0.a + 5, a0.a + 6, T)); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(10,10,12,0.7)'; rr(ctx, 70, 70, 640, 76, 10); ctx.fill(); ctx.fillStyle = '#f2efe9'; ctx.font = '700 44px Oswald'; ctx.fillText('DIA 9  ·  19:40  ·  SEM INTERNET', 96, 124); ctx.restore(); }
  };
  prepararLegendas(FALAS.map(f => ({ texto: f.texto, inicio: f.inicio, fim: f.fim })), 0);
};
