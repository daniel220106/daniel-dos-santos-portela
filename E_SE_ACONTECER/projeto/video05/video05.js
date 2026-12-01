// E SE ACONTECER? — Vídeo 5: "UM OVNI SOBRE O RIO: 7 DIAS". Direção das tomadas (vídeo longo).
// Reaproveita personagens e cenários do Vídeo 3. As falas são achadas pelo começo do texto (K), não por número.
const CH = 930;
const PALCO = (fundo, atores, extra = {}) => ({ fundo, chao: CH, atores, luz: LUZ_CASA, ...extra });
const K = (q, s) => { const i = q.f.findIndex(f => f.texto.startsWith(s)); if (i < 0) throw new Error(`cap ${q.cap}: fala não encontrada: ${s}`); return i; };
const LK = (q, s, d = 0) => q.L(K(q, s)) + d;
const ver = (z, x, y, P, dz = 0.01) => tom(z, x, y, (c, T) => desenhaPalco(c, T, P), dz);
const escurece = a => c => { c.fillStyle = `rgba(5,6,14,${a})`; c.fillRect(-800, -400, W + 1600, 1800); };


// ---------- inserts ----------
const insertTV = (f, s) => fixo((c, T) => telaTV05(c, T, f, s));
const insertViral = (t, v, raio = 0) => fixo((c, T) => telaVideoViral(c, T, { titulo: t, views: v, raio }));
const insertRadio = fixo((c, T) => { c.fillStyle = '#1c130c'; c.fillRect(0, 0, W, H); c.fillStyle = rgrad(c, 960, 560, 0, 700, [[0, 'rgba(255,170,80,0.35)'], [1, 'rgba(0,0,0,0)']]); c.fillRect(0, 0, W, H); radio(c, 960, 760, 3, 1, T); notasRadio(c, T, 1180, 420); });
const insertNum = (nums, atual, titulo) => fixo((c, T) => insertNumeros(c, T, nums, { atual, titulo }));
const BAIA = (op = {}, dz = 0.015, z = 1.0) => tom(z, 960, 540, (c, T) => ceuBaia(c, T, op), dz);
const LAJE = (atores, op = {}, extra = {}) => PALCO((c, T) => lajeBaia(c, T, op), atores, { luz: op.noite === 0 ? LUZ_SOL : LUZ_NOITE, ...extra });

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
    c.fillStyle = '#c62a24'; c.fillRect(W / 2 - 450, 760, 900 * d / 7, 8); c.fillStyle = 'rgba(242,239,233,0.6)'; c.font = '400 26px Inter'; c.fillText(`DIA ${d} DE 7 COM O OBJETO NO CÉU`, W / 2, 810);
    c.globalAlpha = 1; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  };
}
function cartelaTitulo(c, t, dur) {
  c.fillStyle = '#05070c'; c.fillRect(0, 0, W, H);
  c.save(); camera(c, 1.05 - t * 0.01, 960, 560); c.globalAlpha = 0.5; ceuBaia(c, t + 100, { hora: 'noite', oy: 300 }); c.restore();
  c.fillStyle = 'rgba(5,7,12,0.55)'; c.fillRect(0, 0, W, H);
  c.textAlign = 'center'; c.textBaseline = 'middle'; const a = sstep(0.15, 0.8, t) * (1 - sstep(dur - 0.4, dur, t)); c.globalAlpha = a;
  c.fillStyle = '#f2efe9'; c.font = '700 170px Oswald'; c.fillText('UM OVNI SOBRE O RIO', W / 2, 470);
  c.fillStyle = '#c62a24'; c.fillRect(W / 2 - 300, 590, 600, 9);
  c.fillStyle = 'rgba(242,239,233,0.9)'; c.font = '400 50px Oswald'; c.fillText('7 DIAS', W / 2, 660);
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
  c.globalAlpha = sstep(3.2, 3.8, t) * (1 - sstep(dur - 0.8, dur, t)); c.font = '700 42px Oswald'; c.fillStyle = '#f2efe9'; c.fillText('IA PRA LAJE FILMAR OU FICAVA EM CASA? CONTE NOS COMENTÁRIOS', W / 2, 840);
  c.globalAlpha = 1; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
}

// ---------- palcos recorrentes ----------
const SALA = (atores, op = {}, extra = {}) => PALCO((c, T) => apCalor(c, T, { tv: 'apagada', ventilador: 0, ...op }), atores, extra);
const CORR = (atores, op = {}, extra = {}) => PALCO((c, T) => corredor302(c, T, op), atores, extra);
const RUA = (atores, op = {}, extra = {}) => PALCO((c, T) => ruaSuburbio(c, T, { arCond: 0, ...op }), atores, { luz: LUZ_SOL, ...extra });
const ADEMAR = atores => PALCO((c, T) => apAdemar(c, T, { aberto: 0.6 }), atores, { luz: LUZ_CASA });
const RUA_OVNI = (atores, hora = 'amanhecer') => PALCO((c, T) => { ruaSuburbio(c, T, { arCond: 0, hora: hora === 'noite' ? 'noite' : 'dia' }); }, atores, { luz: hora === 'noite' ? LUZ_NOITE : LUZ_AMANHECER });

const DIR = {};
DIR[0] = q => {
  const L = LAJE({ duda: { x: 1240, dir: 1, expr: 'assustado' }, caio: { x: 980, dir: 1, expr: 'preocupado' }, nena: { x: 640, dir: 1, expr: 'firme' }, valdir: { x: 380, dir: 1 }, tiao: { x: 1560, dir: -1, bracoF: [2.3, 0.3] } }, { noite: 1, luz: 0.4, zumbido: 1 });
  const L2 = LAJE(L.atores, { noite: 1, luz: 1, feixe: 1, ang: 0.25 });
  return [
    [q.a, ver(1.0, 960, 540, L)],
    ...cobertura(q, 1, 4, L, { abre: false }),
    [LK(q, 'Olha lá! Tá acendendo'), ver(1.0, 960, 540, L2)],
    [LK(q, 'Caio, tá vindo luz'), tomadaPalco(L2, 'close', 'duda')],
    [LK(q, 'Vó, segura'), tomadaPalco(L2, 'dois', 'caio')],
    [LK(q, 'Quatro dias antes'), BAIA({ hora: 'amanhecer', semOvni: 1 }, 0.02)],
    [LK(q, 'Esta é uma simulação'), tom(1.0, 960, 540, (c, T) => rioEntardecer(c, T), 0.02)],
    [LK(q, 'Zona Norte'), tom(1.0, 960, 540, (c, T) => ruaSuburbio(c, T, { hora: 'noite', arCond: 0, desloc: 1500 }), 0.02)],
    [LK(q, 'O Caio, entregador'), tom(1.3, 820, 560, (c, T, t0) => { ruaSuburbio(c, T, { desloc: (T - t0) * 220, arCond: 0 }); moto(c, 760, 990, 1.0, 1, { rodaGira: T * 12 }); ator(c, T, 'caio', { x: 720, y: 760, s: 0.95, dir: 1, sentadoBanco: 1, bracoF: [1.25, 0.1], luz: LUZ_AMANHECER }); capacete(c, 750, 535, 0.95); }, 0.01)],
    [LK(q, 'E foi ele o primeiro'), BAIA({ hora: 'amanhecer', oy: 240, os: 0.9 }, 0.03)],
  ];
};
DIR[1] = q => {
  const R = PALCO((c, T) => lajeBaia(c, T, { hora: 'amanhecer', noite: 0, ox: 1300, oy: 180, os: 0.6 }), { caio: { x: 760, dir: 1, expr: 'assustado' }, tiao: { x: 1080, dir: -1 } }, { luz: LUZ_AMANHECER });
  const S = SALA({ nena: { x: 620, dir: 1, expr: 'assustado' }, caio: { x: 980, dir: -1, expr: 'preocupado' }, duda: { x: 1340, dir: -1, objeto: celularMao(), bracoF: [1.15, 0.95] } }, { noite: 0 });
  return [
    [q.a, ver(1.0, 960, 540, R)],
    ...cobertura(q, 1, K(q, 'Meu Deus do céu'), R, { abre: false }),
    [LK(q, 'Sobre a Baía'), BAIA({ hora: 'amanhecer', oy: 260 }, 0.02)],
    [LK(q, 'Sem barulho'), BAIA({ hora: 'amanhecer', oy: 240, os: 1.6, ox: 960 }, 0.01, 1.0)],
    [LK(q, 'Nesta simulação, ninguém'), BAIA({ hora: 'amanhecer', oy: 260, helis: 0 }, -0.015)],
    [LK(q, 'Vó! Vó, acorda'), ver(1.0, 960, 560, S)],
    ...cobertura(q, K(q, 'Que foi, Caio'), K(q, 'Eu ia. Agora'), S, { abre: false }),
    [LK(q, 'Já tá todo mundo'), tomadaPalco(S, 'close', 'duda')],
    [LK(q, 'Em quinze minutos'), insertViral('OBJETO GIGANTE SOBRE A BAÍA', '480 mil visualizações · há 12 minutos')],
    [LK(q, 'Em uma hora'), tom(1.0, 960, 540, (c, T) => { c.fillStyle = '#0b1020'; c.fillRect(-800, -400, W + 1600, 1800); skyline(c, 30, 700, 420, '#1a2438', { janelas: 1 }); }, 0.02)],
  ];
};
DIR[2] = q => {
  const S = SALA({ duda: { x: 620, dir: 1, objeto: celularMao(), bracoF: [1.15, 0.95] }, caio: { x: 980, dir: -1 }, nena: { x: 1360, dir: -1, expr: 'firme' } }, { noite: 0 });
  const C = CORR({ valdir: { x: 1300, dir: -1, expr: 'assustado', objeto: celularMao() }, caio: { x: 880, dir: 1 }, nena: { x: 620, dir: 1, expr: 'firme' } }, { hora: '08:30' });
  return [
    [q.a, insertViral('ELE SOLTOU RAIOS EM CIMA DA PONTE!!!', '2 milhões de visualizações', 1)],
    [LK(q, 'Que raio, Duda'), ver(1.0, 960, 560, S)],
    ...cobertura(q, K(q, 'Mas tá com dois'), K(q, 'Então não diz nada'), S, { abre: false }),
    [LK(q, 'Junto com os vídeos'), insertViral('IMAGEM REAL?? DISCO POUSANDO', 'vídeo antigo de 2019 · outro país')],
    [LK(q, 'E cada vídeo falso'), tom(1.0, 960, 560, (c, T) => ruaSuburbio(c, T, { arCond: 0, calcadaGente: 1 }), 0.02)],
    [LK(q, 'Caio! Caio! Tu viu'), ver(1.0, 960, 560, C)],
    ...cobertura(q, K(q, 'Bom dia, Seu Valdir'), K(q, 'Tô. Mas medo'), C, { abre: false }),
    [LK(q, 'Vó, liga a televisão'), tomadaPalco(S, 'close', 'duda')],
    [LK(q, 'Às nove horas'), insertTV('DEFESA CIVIL  ·  SEM ORDEM DE EVACUAÇÃO', 'Objeto parado sobre a baía · siga só os canais oficiais · SIMULAÇÃO')],
    [LK(q, 'O espaço aéreo'), BAIA({ hora: 'dia', helis: 3 }, 0.02)],
    [LK(q, 'E o pedido mais'), insertTV('INFORME-SE SÓ PELOS CANAIS OFICIAIS', 'Não repasse vídeos e áudios sem fonte · SIMULAÇÃO')],
    [LK(q, 'Viu? Eles não'), ver(1.0, 960, 560, C)],
    [LK(q, 'Valdir, eles acabaram'), tomadaPalco(C, 'close', 'nena')],
  ];
};
DIR[3] = q => {
  const M = PALCO((c, T) => supermercado(c, T, { cheio: 0.1 }), { zica: { x: 700, dir: 1, expr: 'assustado' }, caio: { x: 1100, dir: -1 } }, { luz: LUZ_CASA, depois: (c, T) => carrinho(c, 480, 920, 1.1, 1) });
  const M2 = PALCO((c, T) => supermercado(c, T, { cheio: 0.03 }), { duda: { x: 760, dir: 1 }, caio: { x: 1120, dir: -1, expr: 'duvida' } }, { luz: LUZ_CASA });
  const M3 = PALCO((c, T) => supermercado(c, T, { cheio: 0.03 }), { senhora: { x: 520, dir: 1, expr: 'preocupado' }, caio: { x: 900, dir: -1 }, zica: { x: 1260, dir: -1 } }, { luz: LUZ_CASA, depois: (c, T) => carrinho(c, 1540, 920, 1.1, 1) });
  return [
    [q.a, tom(1.0, 960, 560, (c, T) => supermercado(c, T, { cheio: 0.2 }), 0.02)],
    [LK(q, 'Licença! Licença'), ver(1.0, 960, 560, M)],
    ...cobertura(q, K(q, 'Dona Zica? Calma'), K(q, 'Aí eu como arroz'), M, { abre: false }),
    [LK(q, 'Em poucas horas'), tom(1.0, 960, 560, (c, T) => { supermercado(c, T, { cheio: 0.05 }); fila(c, T, 300, 930, 9, 150, 0.55, 4); }, 0.02)],
    [LK(q, 'Água, arroz'), tom(1.2, 960, 560, (c, T) => supermercado(c, T, { cheio: 0.0 }), 0.02)],
    [LK(q, 'Não porque faltasse'), tom(1.0, 960, 560, (c, T) => { supermercado(c, T, { cheio: 0.04 }); carrinho(c, 500, 940, 1, 1); carrinho(c, 1000, 940, 1, 1); carrinho(c, 1500, 940, 1, 1); }, 0.02)],
    [LK(q, 'Caio, acabou o leite'), ver(1.0, 960, 560, M2)],
    ...cobertura(q, K(q, 'Acabou o leite às'), K(q, 'Sei lá, Caio'), M2, { abre: false }),
    [LK(q, 'Quando muitas pessoas'), tom(1.2, 960, 560, (c, T) => supermercado(c, T, { cheio: 0.0 }), -0.02)],
    [LK(q, 'Moço, tem fralda'), ver(1.0, 960, 560, M3)],
    ...cobertura(q, K(q, 'Acho que acabou'), q.n - 1, M3, { abre: false }),
  ];
};
DIR[4] = q => {
  const R = RUA({ tiao: { x: 1080, dir: -1, expr: 'preocupado', objeto: bolsa() }, caio: { x: 760, dir: 1 }, nena: { x: 480, dir: 1, expr: 'firme' } }, { hora: 'noite' }, { luz: LUZ_NOITE });
  const R2 = RUA({ tiao: { x: 1080, dir: -1, expr: 'preocupado' }, caio: { x: 760, dir: 1 }, nena: { x: 480, dir: 1, expr: 'firme' } }, { hora: 'noite' }, { luz: LUZ_NOITE });
  return [
    [q.a, ver(1.0, 960, 560, R)],
    ...cobertura(q, 1, K(q, 'Dona Nena, eu não vou'), R, { abre: false }),
    [LK(q, 'Às sete da noite'), insertViral('URGENTE: SAIAM DO RIO HOJE!!!', 'áudio encaminhado muitas vezes · sem fonte')],
    [LK(q, 'Ninguém sabia'), tom(1.0, 960, 540, (c, T) => engarrafamento(c, T), 0.02)],
    [LK(q, 'Duas horas e eu'), ver(1.0, 960, 560, R2)],
    ...cobertura(q, K(q, 'Tião? Tu voltou'), K(q, 'Porque lá tão'), R2, { abre: false }),
    [LK(q, 'Nesta simulação, as principais'), tom(1.15, 960, 540, (c, T) => engarrafamento(c, T), -0.02)],
    [LK(q, 'E uma rua travada'), tom(1.0, 960, 540, (c, T) => { engarrafamento(c, T); ambulancia(c, 1500, 1000, 0.8, -1, T, 1); }, 0.015)],
    [LK(q, 'Por isso, numa situação'), insertTV('SAIA SÓ COM ORDEM OFICIAL', 'Siga a rota indicada pelas autoridades · SIMULAÇÃO')],
    [LK(q, 'Às dez da noite'), insertTV('DEFESA CIVIL: MENSAGEM DE EVACUAÇÃO É FALSA', 'Nenhuma evacuação foi pedida · SIMULAÇÃO')],
    [LK(q, 'Falsa. Eu fiquei'), ver(1.0, 960, 560, R2)],
    ...cobertura(q, K(q, 'Senta aí, Tião'), q.n - 1, R2, { abre: false }),
  ];
};
DIR[5] = q => {
  const C = CORR({ valdir: { x: 1400, dir: -1, expr: 'assustado', bracoF: [1.3, 0.3] }, nena: { x: 700, dir: 1, expr: 'firme' }, caio: { x: 960, dir: 1 } }, { hora: '15:00' });
  const U = PALCO((c, T) => emergencia(c, T, { lotada: 1 }), { sonia: { x: 1240, dir: -1, expr: 'firme' }, nena: { x: 720, dir: 1 }, caio: { x: 960, dir: 1 } }, { luz: LUZ_CASA });
  return [
    [q.a, ver(1.0, 960, 560, C)],
    ...cobertura(q, 1, K(q, 'Vó, a senhora toma'), C, { abre: false }),
    [LK(q, 'No segundo dia'), insertViral('MÉDICO ALERTA: TOME IODO AGORA', 'vídeo sem fonte · 900 mil visualizações')],
    [LK(q, 'As farmácias tiveram'), tom(1.0, 960, 560, (c, T) => { ruaSuburbio(c, T, { arCond: 0, desloc: 300 }); fila(c, T, 200, 930, 10, 140, 0.6, 9); }, 0.02)],
    [LK(q, 'Dona Nena? O que'), ver(1.0, 960, 560, U)],
    ...cobertura(q, K(q, 'Vim perguntar'), K(q, 'Graças a Deus'), U, { abre: false }),
    [LK(q, 'Mas tem radiação'), tomadaPalco(U, 'close', 'caio')],
    ...cobertura(q, K(q, 'A Defesa Civil mediu'), K(q, 'Pra quem tem problema'), U, { abre: false }),
    [LK(q, 'Ai, minha Nossa'), tomadaPalco(U, 'close', 'nena')],
    [LK(q, 'Nesta simulação, as medições'), BAIA({ hora: 'tarde' }, 0.02)],
    [LK(q, 'Mas o boato fez'), tom(1.0, 960, 560, (c, T) => emergencia(c, T, { lotada: 1 }), 0.02)],
    [LK(q, 'Remédio, mesmo'), fixo((c, T) => insertComprimido(c, T))],
    [LK(q, 'Dona Nena, e aí'), ver(1.0, 960, 560, C)],
    ...cobertura(q, K(q, 'Não tomei'), q.n - 1, C, { abre: false }),
  ];
};
DIR[6] = q => {
  const L = LAJE({ morador: { x: 1180, dir: -1, objeto: droneMao(), bracoF: [1.1, 1.0] }, caio: { x: 820, dir: 1 }, tiao: { x: 520, dir: 1, expr: 'firme' }, duda: { x: 1500, dir: -1 } }, { noite: 0, hora: 'dia', ox: 1350, oy: 160, os: 0.55 });
  const heli = (c, T) => { ceuBaia(c, T, { hora: 'dia', oy: 200, os: 0.8, helis: 3 }); };
  return [
    [q.a, ver(1.0, 960, 540, L)],
    ...cobertura(q, 1, K(q, 'Brinquedo que bate'), L, { abre: false }),
    [LK(q, 'Que helicóptero'), tomadaPalco(L, 'close', 'morador')],
    [LK(q, 'Aquele. E aquele'), tom(1.0, 960, 540, heli, 0.02)],
    [LK(q, 'Nesta simulação, o céu'), tom(1.1, 960, 540, heli, -0.015)],
    [LK(q, 'Um drone de dois'), tom(1.0, 960, 540, (c, T) => { ceuBaia(c, T, { hora: 'dia', semOvni: 1 }); helicoptero(c, 1100, 380, 1.1, T, -1); drone(c, 700, 440, 1.2, T); }, 0.01)],
    [LK(q, 'Por isso, quando'), BAIA({ hora: 'dia', helis: 2 }, 0.02)],
    [LK(q, 'Tá, mas e se eu'), ver(1.0, 960, 540, L)],
    ...cobertura(q, K(q, 'E se o disco'), q.n - 3, L, { abre: false }),
    [LK(q, 'Mesmo assim'), tom(1.0, 960, 560, (c, T) => { ruaSuburbio(c, T, { arCond: 0 }); drone(c, 600, 300, 0.8, T); drone(c, 1400, 220, 0.6, T + 1); }, 0.02)],
    [LK(q, 'Um deles chegou'), tom(1.0, 960, 540, (c, T, t0) => { ceuBaia(c, T, { hora: 'dia', oy: 180, os: 0.6 }); helicoptero(c, 1300 - (T - t0) * 80, 380 - (T - t0) * 30, 0.9, T, -1); drone(c, 760, 430, 0.9, T); }, 0.01)],
  ];
};
DIR[7] = q => {
  const S = SALA({ duda: { x: 620, dir: 1, expr: 'duvida' }, nena: { x: 980, dir: -1, sentadoBanco: 1, y: 860 }, caio: { x: 1360, dir: -1 } }, { noite: 1 }, { luz: LUZ_CASA });
  const A = ADEMAR({ ademar: { x: 1300, dir: -1, sentado: 1 }, duda: { x: 900, dir: 1 }, caio: { x: 640, dir: 1 } });
  return [
    [q.a, ver(1.0, 960, 560, S)],
    ...cobertura(q, 1, K(q, 'Eu tô ouvindo'), S, { abre: false }),
    [LK(q, 'Na terceira noite'), BAIA({ hora: 'noite', zumbido: 1, oy: 260 }, 0.02)],
    [LK(q, 'Não era forte'), BAIA({ hora: 'noite', zumbido: 1, os: 1.5, oy: 280 }, -0.01)],
    [LK(q, 'Entra, menina'), ver(1.0, 900, 560, A)],
    ...cobertura(q, K(q, 'Que rádio é esse'), K(q, 'E o que o senhor'), A, { abre: false }),
    [LK(q, 'Isso aqui não é'), insertRadio],
    [LK(q, 'Dois, três, cinco.'), insertNum([2, 3, 5], 2, '')],
    [LK(q, 'Depois sete'), insertNum([2, 3, 5, 7, 11], 4, '')],
    [LK(q, 'Caio! Dois, três'), insertNum([2, 3, 5, 7, 11], -1, 'NÚMEROS PRIMOS')],
    [LK(q, 'E o que isso'), ver(1.0, 900, 560, A)],
    ...cobertura(q, K(q, 'Que isso não é'), K(q, 'Foi o que eu pensei'), A, { abre: false }),
    [LK(q, 'Ele não era o único'), tom(1.0, 960, 540, (c, T) => { cidadeNoite(c, T, { acender: 1 }); }, 0.02)],
    [LK(q, 'E, pela primeira vez'), BAIA({ hora: 'noite', zumbido: 1, os: 1.8, oy: 300 }, 0.01)],
    [LK(q, 'E passou a ser'), BAIA({ hora: 'noite', zumbido: 1, os: 2.2, oy: 320 }, 0.01)],
    [LK(q, 'Caio, fecha essa'), ver(1.0, 960, 560, S)],
    ...cobertura(q, K(q, 'Vó, janela não'), q.n - 1, S, { abre: false }),
  ];
};
DIR[8] = q => {
  const at = { valdir: { x: 380, dir: 1 }, tiao: { x: 640, dir: 1 }, nena: { x: 900, dir: 1, expr: 'firme' }, caio: { x: 1160, dir: 1, expr: 'preocupado' }, duda: { x: 1440, dir: 1, expr: 'assustado' } };
  const L0 = LAJE(at, { noite: 1 }), L1 = LAJE(at, { noite: 1, luz: 0.4, zumbido: 1 }), L2 = LAJE(at, { noite: 1, luz: 1, feixe: 1, ang: 0.25 });
  return [
    [q.a, ver(1.0, 960, 540, L0)],
    ...cobertura(q, 1, K(q, 'É melhor'), L0, { abre: false }),
    [LK(q, 'Caio! Ele tá mudando'), ver(1.0, 960, 540, L1)],
    [LK(q, 'Duda, sai da beirada'), tomadaPalco(L1, 'close', 'caio')],
    [LK(q, 'Às nove em ponto'), BAIA({ hora: 'noite', luz: 0.4, os: 1.2 }, 0.02)],
    [LK(q, 'Primeiro azul'), tom(1.0, 960, 540, (c, T, t0) => ceuBaia(c, T, { hora: 'noite', luz: Math.min(1, 0.4 + (T - t0) * 0.15), feixe: sstep(t0 + 2, t0 + 3, T), ang: Math.sin((T - t0) * 0.5) * 0.5, os: 1.2 }), 0.01)],
    [LK(q, 'Desce todo mundo'), tomadaPalco(L2, 'close', 'nena')],
    [LK(q, 'Olha lá! Tá acendendo'), ver(1.0, 960, 540, L2)],
    [LK(q, 'Caio, tá vindo luz'), tomadaPalco(L2, 'close', 'duda')],
    [LK(q, 'Vó, segura'), tomadaPalco(L2, 'dois', 'caio')],
    [LK(q, 'A luz passou'), tom(1.0, 960, 560, (c, T) => { ruaSuburbio(c, T, { arCond: 0 }); c.fillStyle = 'rgba(230,240,255,0.35)'; c.fillRect(-800, -400, W + 1600, 1900); }, 0.01)],
    [LK(q, 'E continuou'), BAIA({ hora: 'noite', luz: 1, feixe: 1, ang: -0.6 }, 0.02)],
    [LK(q, 'Todo mundo inteiro'), ver(1.0, 960, 540, L1)],
    ...cobertura(q, K(q, 'Tô aqui, vó'), K(q, 'Valdir, se você'), L1, { abre: false }),
    [LK(q, 'Nesta simulação, ninguém'), BAIA({ hora: 'noite', luz: 0.3 }, -0.02)],
    [LK(q, 'Mas na correria'), tom(1.0, 960, 560, (c, T) => escadaVelas(c, T), 0.02)],
    [LK(q, 'Numa emergência, empurrar'), tom(1.15, 960, 560, (c, T) => escadaVelas(c, T), -0.02)],
    [LK(q, 'Caio! Duda! Desce'), ver(1.0, 960, 540, L1)],
    [LK(q, 'O sinal mudou'), ver(1.0, 900, 560, ADEMAR({ ademar: { x: 1300, dir: -1, sentado: 1, expr: 'preocupado' }, duda: { x: 900, dir: 1 }, caio: { x: 640, dir: 1 } }))],
  ];
};
DIR[9] = q => {
  const S = SALA({ caio: { x: 760, dir: 1, sentadoBanco: 1, y: 860 }, nena: { x: 1160, dir: -1, expr: 'firme' } }, { noite: 0 });
  const V = RUA({ valdir: { x: 1280, dir: -1, objeto: caixa(), bracoF: [1.0, 0.9] }, caio: { x: 760, dir: 1 } });
  const A = ADEMAR({ ademar: { x: 1300, dir: -1, sentado: 1 }, duda: { x: 900, dir: 1 }, caio: { x: 640, dir: 1 } });
  return [
    [q.a, BAIA({ hora: 'dia' }, 0.02)],
    [LK(q, 'As escolas fechadas'), tom(1.0, 960, 560, (c, T) => { orlaAmanhecer(c, T); ovni(c, 1300, 180, 0.6, T); fila(c, T, 260, 900, 6, 240, 0.5, 21); }, 0.02)],
    [LK(q, 'Vó, eu fiz duas'), ver(1.0, 960, 560, S)],
    ...cobertura(q, K(q, 'E o resto do tempo'), K(q, 'Pois então'), S, { abre: false }),
    [LK(q, 'Pastel espacial'), ver(1.0, 960, 560, V)],
    ...cobertura(q, K(q, 'Seu Valdir, isso'), K(q, 'Lá de Marte'), V, { abre: false }),
    [LK(q, 'Nesta simulação, a cidade'), tom(1.0, 960, 560, (c, T) => { orlaAmanhecer(c, T); ovni(c, 1300, 180, 0.6, T); fila(c, T, 160, 900, 8, 210, 0.5, 31); }, 0.02)],
    [LK(q, 'Os hotéis lotaram'), tom(1.0, 960, 540, (c, T) => lajeBaia(c, T, { noite: 0, hora: 'tarde' }), 0.02)],
    [LK(q, 'Ouve, menina'), ver(1.0, 900, 560, A)],
    [LK(q, 'Bip. Bip, bip'), insertNum([1, 2, 3], -1, '')],
    [LK(q, 'Um, dois, três. Até'), insertNum([1, 2, 3, 4, 5, 6, 7], -1, '')],
    [LK(q, 'Seis. Agora cinco'), insertNum([7, 6, 5], 2, 'CONTAGEM REGRESSIVA?')],
    [LK(q, 'Tá contando pra trás'), ver(1.0, 900, 560, A)],
    ...cobertura(q, K(q, 'Toda vez que'), q.n - 1, A, { abre: false }),
  ];
};
DIR[10] = q => {
  const S = SALA({ duda: { x: 760, dir: 1, expr: 'assustado' }, nena: { x: 1160, dir: -1, expr: 'duvida' } }, { noite: 1 }, { luz: LUZ_CASA });
  const at = { ademar: { x: 300, dir: 1, objeto: celularMao() }, valdir: { x: 560, dir: 1, objeto: caixa() }, tiao: { x: 820, dir: 1 }, nena: { x: 1060, dir: 1 }, caio: { x: 1300, dir: 1 }, duda: { x: 1540, dir: 1 }, zica: { x: 1780, dir: -1 } };
  const L = LAJE(at, { noite: 0, hora: 'amanhecer', luz: 0.2, ox: 1100, oy: 220, os: 0.8 });
  const L0 = LAJE(at, { noite: 0, hora: 'amanhecer', semOvni: 1 });
  const sobe = (c, T, t0) => ceuBaia(c, T, { hora: 'amanhecer', oy: 300 - Math.pow(Math.max(0, T - t0), 2) * 5, os: Math.max(0.08, 1 - (T - t0) * 0.06), luz: 0.3 });
  return [
    [q.a, insertNum([1], 0, 'DIA 7  ·  05:30')],
    [LK(q, 'Vó! Acorda'), ver(1.0, 960, 560, S)],
    ...cobertura(q, K(q, 'Um o quê'), K(q, 'Então me espera'), S, { abre: false }),
    [LK(q, 'Às cinco e quarenta'), tom(1.0, 960, 540, sobe, 0.01)],
    [LK(q, 'Sem barulho'), tom(1.0, 960, 540, (c, T, t0) => sobe(c, T, t0 - 2), 0.01)],
    [LK(q, 'Ele tá indo embora'), ver(1.0, 960, 540, L)],
    ...cobertura(q, K(q, 'Tá subindo'), K(q, 'Volta aqui'), L, { abre: false }),
    [LK(q, 'Em menos de um minuto'), tom(1.0, 960, 540, (c, T, t0) => sobe(c, T, t0 - 6), 0.01)],
    [LK(q, 'Seu Ademar, e o rádio'), ver(1.0, 960, 540, L0)],
    ...cobertura(q, K(q, 'Silêncio. Nada'), K(q, 'Tô chateada'), L0, { abre: false }),
    [LK(q, 'Nesta simulação, cientistas'), tom(1.0, 960, 540, (c, T) => cidadeNoite(c, T, { acender: 1 }), 0.02)],
    [LK(q, 'Sem chegar'), BAIA({ hora: 'dia', semOvni: 1 }, -0.02)],
    [LK(q, 'Mas, no prédio'), tom(1.0, 960, 540, (c, T) => lajeBaia(c, T, { noite: 0, hora: 'dia', semOvni: 1 }), 0.02)],
    [LK(q, 'Caio, ainda tenho'), ver(1.0, 960, 540, L0)],
    ...cobertura(q, K(q, 'Quero, Dona Zica'), q.n - 1, L0, { abre: false }),
  ];
};
DIR[11] = q => [
  [q.a, BAIA({ hora: 'dia', semOvni: 1 }, 0.015)],
  [LK(q, 'Mas o que aconteceu'), tom(1.0, 960, 560, (c, T) => ruaSuburbio(c, T, { arCond: 0, calcadaGente: 1 }), 0.02)],
  [LK(q, 'Boatos e vídeos'), insertTV('CONFIRA ANTES DE REPASSAR', 'Informação certa só nos canais oficiais · SIMULAÇÃO')],
  [LK(q, 'Comprar tudo'), tom(1.0, 960, 560, (c, T) => supermercado(c, T, { cheio: 0.0 }), 0.02)],
  [LK(q, 'Fugir sem orientação'), tom(1.0, 960, 540, (c, T) => { engarrafamento(c, T); ambulancia(c, 1500, 1000, 0.8, -1, T, 1); }, 0.015)],
  [LK(q, 'Remédio, só'), fixo((c, T) => insertComprimido(c, T))],
  [LK(q, 'E, quando o espaço'), tom(1.0, 960, 540, (c, T) => { ceuBaia(c, T, { hora: 'dia', semOvni: 1 }); helicoptero(c, 1100, 380, 1.1, T, -1); }, 0.015)],
  [LK(q, 'E você? Ia subir'), tom(1.1, 960, 540, (c, T) => lajeBaia(c, T, { noite: 1, luz: 0.3, os: 0.9 }), -0.015)],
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
    if (T < a0.a + 6) { const a = sstep(0, 0.3, T) * (1 - sstep(a0.a + 5, a0.a + 6, T)); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(10,10,12,0.7)'; rr(ctx, 70, 70, 640, 76, 10); ctx.fill(); ctx.fillStyle = '#f2efe9'; ctx.font = '700 44px Oswald'; ctx.fillText('DIA 4  ·  21:00  ·  OBJETO SOBRE A BAÍA', 96, 124); ctx.restore(); }
  };
  prepararLegendas(FALAS.map(f => ({ texto: f.texto, inicio: f.inicio, fim: f.fim })), 0);
};
