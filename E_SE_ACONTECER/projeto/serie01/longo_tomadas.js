// Vídeo longo do Caio: tomadas por frase. TOMADAS[cap][i] = spec (ou lista de specs com "de": palavra que troca a tomada).
// Spec: fundo | close | b (bonecos) | obj | cel | placas | num | extra. Coordenadas x em fração (0..1) da largura útil.
function placa(c, x, y, texto, k, rot = 0, cor = '#e02f3c', tam = 72) {
  if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k);
  c.font = `700 ${tam}px Oswald`; const w = c.measureText(texto).width + 80;
  caixa(c, -w / 2, -tam * 0.85, w, tam * 1.7, cor, 22, 7); txt(c, texto, 0, 4, tam, '#fff'); c.restore();
}
const MAOS = {
  dinheiro: (c, x, y) => { caixa(c, x - 45, y - 30, 90, 50, '#7fd18b', 8, 4); txt(c, 'R$', x, y - 4, 28, '#1d6b42'); },
  capacete: (c, x, y) => { c.fillStyle = '#e8414b'; c.strokeStyle = TR; c.lineWidth = 5; c.beginPath(); c.arc(x, y - 10, 46, Math.PI, 0); c.lineTo(x + 46, y + 14); c.lineTo(x - 46, y + 14); c.closePath(); c.fill(); c.stroke(); },
  caixa: (c, x, y) => caixa(c, x - 60, y - 70, 120, 100, '#c29c6a', 6, 5),
};
const COR = { roxo: ['#3a2f6b', '#120d24'], azul: ['#2d3a6b', '#10152b'], verde: ['#56d98a', '#1d6b42'], vermelho: ['#c2414e', '#3a0f18'], amarelo: ['#ffe27a', '#f2a93b'], rosa: ['#e0668e', '#5a1830'], cinza: ['#3a3a48', '#101016'], teal: ['#2d6b5a', '#0f2b24'] };

function cena(s) {
  return (c, t, l, F) => {
    const temCel = !!s.cel;
    if (s.close) {
      const cor = COR[s.close.cor || 'amarelo']; radial(c, cor[0], cor[1]); if (s.close.raios !== false) raios(c, t, 'rgba(255,255,255,0.12)');
      const q = s.close; c.save(); c.translate(W / 2 + P(q.dx || 0, 0), P(640, 1260)); const k = P(2.3, 2.6) * (q.k || 1); c.scale(k, k); c.rotate(Math.sin(t * 1.5) * 0.03);
      const exp = q.em && depoisDe(F, q.em, t) ? q.e2 : (q.e || 'normal');
      cabecaBoneco(c, ELENCO[q.q], { expr: exp, olhar: q.o || [0, 0], boca: q.fala ? Math.abs(Math.sin(t * 10)) * 0.4 : (q.boca || 0) }); c.restore();
    } else if (Array.isArray(s.fundo)) { radial(c, s.fundo[0], s.fundo[1]); if (s.fundo[2]) raios(c, t, s.fundo[2]); }
    else if (COR[s.fundo]) { radial(c, COR[s.fundo][0], COR[s.fundo][1]); raios(c, t, 'rgba(255,255,255,0.05)'); }
    else if (s.fundo === 'garagem_abre') garagem(c, ease((l - 0.3) / 1.6));
    else FUNDOS[s.fundo || 'rua'](c, t);
    for (const o of s.obj || []) {
      if (!depoisDe(F, o.p, t)) continue; const k = o.p ? naPalavra(F, o.p, t) : 1;
      const op = Object.assign({ t }, o.op || {}, o.dep && depoisDe(F, o.dep.p, t) ? o.dep.op : {});
      c.save(); c.translate(X(o.x), CHAO() + (o.dy || 0) * P(1, 1.3)); c.scale(k, k);
      OBJ[o.tipo](c, 0, 0, (o.k || 1) * KB() * (temCel && MODO === 'v' ? 0.6 : 1), op); c.restore();
    }
    for (const b of s.b || []) {
      if (b.p0 && !depoisDe(F, b.p0, t)) continue;
      const dep = b.em && depoisDe(F, b.em, t);
      const op = { quem: b.q, expr: dep && b.e2 ? b.e2 : (b.e || 'normal'), pose: dep && b.pose2 ? b.pose2 : (b.pose || 'lado'), virado: b.v, respiro: Math.sin(t * 2.2 + b.x * 5), olhar: b.o, telaCelular: b.tela, naMao: b.mao ? MAOS[b.mao] : null };
      if (b.fala) op.boca = Math.abs(Math.sin(t * 10)) * 0.45;
      if (b.ri) { op.boca = Math.abs(Math.sin(t * 12)) * 0.8; op.inclinar = Math.sin(t * 12) * 0.05; }
      let x = X(b.x + (b.anda ? b.anda * ease(l / 2) : 0)), y = CHAO() + (b.dy || 0), k = (b.k || 1) * KB();
      if (temCel && MODO === 'v') { k *= 0.72; y = H + 80; x = b.x < 0.5 ? 170 : W - 170; }
      boneco(c, x, y, k, op);
    }
    if (s.cel) {
      const g = P({ x: X(s.cel.x === undefined ? 0.66 : s.cel.x), y: 640, w: 470, h: 780 }, { x: 540, y: 1330, w: 700, h: 980 });
      const tela = TELAS[s.cel.tipo](s.cel); celular(c, g.x, g.y, g.w, g.h, (c, x, y, w, h) => tela(c, x, y, w, h, t, F));
    }
    (s.placas || []).forEach((p, i) => { const k = naPalavra(F, p.p, t); const vc = temCel && MODO === 'v'; placa(c, p.x !== undefined && !vc ? X(p.x) : W / 2, vc ? 575 + i * 115 : P(p.yh || 340 + i * 125, p.yv || 660 + i * 165), p.t, k, p.r || 0, p.cor || '#e02f3c', p.tam || P(60, 70)); });
    if (s.num) { const tp = s.num.p ? palavraT(F, s.num.p) : F.a; const v = Math.round(s.num.de + (s.num.para - s.num.de) * ease((t - (tp || F.a)) / 1.2)); const k = pop((t - (tp || F.a) + 0.1) / 0.3);
      if (k > 0) { c.save(); c.translate(s.num.x !== undefined ? X(s.num.x) : W / 2, P(s.num.yh || 340, s.num.yv || 820)); c.scale(k, k); c.font = `700 ${s.num.tam || P(200, 230)}px Oswald`; c.lineJoin = 'round'; c.lineWidth = 22; c.strokeStyle = '#120d18'; const tx = 'R$ ' + v.toLocaleString('pt-BR'); c.textAlign = 'center'; c.textBaseline = 'middle'; c.strokeText(tx, 0, 0); c.fillStyle = s.num.cor || '#ffd23a'; c.fillText(tx, 0, 0); c.restore(); c.textAlign = 'left'; c.textBaseline = 'alphabetic'; } }
    if (s.extra) s.extra(c, t, l, F);
  };
}
const fIphone = (c, fx, fy, fw, fh) => { c.fillStyle = '#e9e4f5'; c.fillRect(fx, fy, fw, fh); caixa(c, fx + fw / 2 - fh * 0.24, fy + fh * 0.1, fh * 0.48, fh * 0.82, '#2b2b33', 26, 6); c.fillStyle = '#6b7bd6'; c.beginPath(); c.roundRect(fx + fw / 2 - fh * 0.2, fy + fh * 0.14, fh * 0.4, fh * 0.74, 18); c.fill(); };
const enquete = n => ({ fundo: 'roxo', b: [{ q: 'caio', x: 0.5, e: 'feliz', pose: 'comemorar' }], placas: [{ t: `VOCÊS ESCOLHERAM: ${n}`, cor: '#c2414e', tam: P(80, 80) }] });

const SALDO = { '00': [100], '01': [100, , , , , , 200], '02': [200], '03': [200, , , , , , 300], '04': [300, , , , , 570], '05': [570, , , , , , , 840], '06': [840, , , , , , , 240], '07': [240], '08': [240, , , , , 500], '09': [500, 200, , , , 450], '10': [450, 50, , , 1200, , , , 2700], '11': [2700, , , 4200], '12': [4200, , , , , , , 'R$ 0 + MOTO'], '13': ['R$ 0 + MOTO'] };

const TOMADAS = {
  '00': [
    cena({ fundo: 'rua', b: [{ q: 'caio', x: 0.45, e: 'feliz', pose: 'aceno', em: 'celular', e2: 'preocupado', pose2: 'celular', tela: '#9fb8c8' }], placas: [{ t: 'R$ 100', p: 'cem', x: 0.78, cor: '#1d9a5b' }] }),
    cena({ fundo: 'verde', obj: [{ tipo: 'moto', x: 0.62, k: 0.9, op: { brilho: 1 } }], b: [{ q: 'caio', x: 0.22, e: 'feliz', pose: 'comemorar' }], placas: [{ t: 'EM 30 DIAS', p: 'trinta', cor: '#1b1b22' }] }),
    cena({ fundo: 'vermelho', b: [{ q: 'caio', x: 0.5, e: 'panico', pose: 'maos_cabeca' }], placas: [{ t: 'DIA 12', p: 'doze', x: 0.2, r: -0.1, cor: '#1b1b22' }, { t: 'QUASE TUDO PERDIDO', p: 'perder', yh: 470, yv: 830 }] }),
    cena({ fundo: 'garagem', obj: [{ tipo: 'bicicleta', x: 0.5, k: 1.2, op: { suja: 1, furado: 1 } }] }),
    cena({ fundo: 'roxo', placas: [{ t: 'SIMULAÇÃO', cor: '#c2414e', tam: P(110, 110) }, { t: 'história fictícia', p: 'personagens', cor: '#1b1b22', yh: 520, yv: 900 }] }),
  ],
  '01': [
    [cena({ fundo: 'quarto_noite', b: [{ q: 'caio', x: 0.15, e: 'tedio', pose: 'celular', tela: '#1877f2' }], cel: { tipo: 'anuncio', foto: fotoObj('bicicleta', '#d9e4d2', { suja: 1, furado: 1 }), titulo: 'Bicicleta aro 26', preco: 'R$ 80', sub: 'Pneu furado · a 2 km' } }),
     troca('pneu', cena({ fundo: 'quarto_noite', b: [{ q: 'caio', x: 0.15, e: 'convencido', pose: 'celular', tela: '#1877f2' }], cel: { tipo: 'anuncio', foto: fotoObj('bicicleta', '#d9e4d2', { suja: 1, furado: 1 }), titulo: 'Bicicleta aro 26', preco: 'R$ 80', sub: 'Pneu furado · a 2 km' }, placas: [{ t: 'FURADO', p: 'pneu', x: 0.33, r: -0.12 }, { t: 'SUJA', p: 'suja', x: 0.33, r: 0.08, yh: 480 }] }))],
    cena({ fundo: 'amarelo', placas: [{ t: 'PNEU: R$ 15', p: 'pneu', cor: '#1b1b22' }, { t: 'SABÃO: R$ 5', p: 'sabão', cor: '#1b1b22' }, { t: 'O RESTO: BRAÇO 💪'.replace(' 💪', ''), p: 'resto', cor: '#1d9a5b' }], b: [{ q: 'caio', x: 0.88, e: 'convencido', pose: 'apontar', v: true }] }),
    cena({ fundo: 'rua', obj: [{ tipo: 'bicicleta', x: 0.25, k: 0.9, op: { suja: 1, furado: 1 } }], b: [{ q: 'caio', x: 0.08, e: 'feliz' }, { q: 'cida', x: 0.7, k: 1.1, e: 'bravo', pose: 'bracos_cruzados', v: true, em: 'você', fala: false }] }),
    cena({ fundo: 'rua', obj: [{ tipo: 'bicicleta', x: 0.35, k: 0.9, op: { suja: 1, furado: 1 } }], b: [{ q: 'caio', x: 0.15, e: 'preocupado' }, { q: 'dudu', x: 0.78, k: 1.1, e: 'feliz', pose: 'apontar', v: true, ri: true }], placas: [{ t: 'SUCATA', p: 'sucata', r: -0.15, tam: P(100, 110) }] }),
    [cena({ fundo: 'garagem', obj: [{ tipo: 'bicicleta', x: 0.6, k: 1.1, op: { suja: 1, furado: 1 }, dep: { p: 'lavou', op: { suja: 0, furado: 0, brilho: 1 } } }], b: [{ q: 'caio', x: 0.18, e: 'normal', pose: 'aceno', em: 'lavou', e2: 'feliz' }] }),
     troca('foto', cena({ fundo: 'amarelo', obj: [{ tipo: 'bicicleta', x: 0.5, k: 1.2, op: { brilho: 1 } }], extra: (c, t, l, F) => { const tp = palavraT(F, 'foto'); const a = Math.max(0, 1 - Math.abs(t - tp - 0.3) / 0.25); if (a) { c.fillStyle = `rgba(255,255,255,${a})`; c.fillRect(0, 0, W, H); } } }))],
    cena({ fundo: 'azul', b: [{ q: 'caio', x: 0.12, e: 'choque', pose: 'celular', em: 'doze' }], cel: { tipo: 'chat', titulo: 'Mensagens', msgs: [{ t: 'Ainda tá disponível?', p: 'vinte' }, { t: 'Aceita 180?', p: 'minutos' }, { t: 'Passo aí agora!', p: 'doze' }, { t: 'Faz 200 no Pix?', p: 'mensagens' }] }, placas: [{ t: '12 MENSAGENS', p: 'doze', x: 0.3, r: -0.08, cor: '#e02f3c' }] }),
    cena({ fundo: 'rua', obj: [{ tipo: 'bicicleta', x: 0.5, k: 0.9, op: { brilho: 1 } }], b: [{ q: 'caio', x: 0.15, e: 'feliz', pose: 'comemorar', mao: 'dinheiro' }, { q: 'comprador', x: 0.82, e: 'feliz', v: true }], placas: [{ t: 'VENDIDA: R$ 200', p: 'duzentos', cor: '#1d9a5b' }] }),
    [cena({ fundo: 'verde', num: { de: 100, para: 200, p: 'viraram' }, b: [{ q: 'caio', x: 0.5, e: 'feliz', pose: 'comemorar', dy: P(0, 0) }] }),
     troca('valor', cena({ close: { q: 'caio', e: 'convencido', cor: 'amarelo' }, placas: [{ t: 'O VALOR = O TRABALHO', p: 'trabalho', cor: '#1d9a5b', yh: 960, yv: 1750 }] }))],
  ],
  '02': [
    cena({ fundo: 'azul', b: [{ q: 'caio', x: 0.12, e: 'ganancia', pose: 'celular' }], cel: { tipo: 'anuncio', foto: fIphone, titulo: 'iPhone novinho', preco: 'R$ 400', sub: 'Sem caixa · sem nota · urgente', corPreco: '#e02f3c' }, placas: [{ t: 'SEM CAIXA', p: 'caixa', x: 0.3, r: -0.1 }, { t: 'SEM NOTA', p: 'nota', x: 0.3, r: 0.08, yh: 470 }] }),
    [cena({ fundo: 'azul', b: [{ q: 'caio', x: 0.3, e: 'feliz', pose: 'celular' }, { q: 'cida', x: 0.72, e: 'convencido', pose: 'bracos_cruzados', v: true }], placas: [{ t: 'BOM DEMAIS?', p: 'bom', cor: '#1b1b22' }] }),
     troca('dona', cena({ close: { q: 'cida', e: 'convencido', cor: 'amarelo', fala: true }, placas: [{ t: 'PEDE O IMEI', p: 'imei', tam: P(90, 100), yh: 930, yv: 1700 }] }))],
    cena({ fundo: 'azul', cel: { tipo: 'discador', x: 0.5 }, placas: [{ t: 'IMEI = RG DO CELULAR', cor: '#1877f2', x: P(0.15, 0.5), yh: 340 }] }),
    cena({ fundo: 'azul', b: [{ q: 'caio', x: 0.12, e: 'normal', pose: 'celular', em: 'pix', e2: 'preocupado' }], cel: { tipo: 'chat', titulo: 'Vendedor · iPhone', msgs: [{ t: 'Me manda o IMEI?', eu: true }, { t: 'Depois eu mando', p: 'depois' }, { t: 'Tem outro interessado', p: 'outro' }, { t: 'Faz o Pix AGORA!!', p: 'pix', cor: '#ffd6d9' }] } }),
    cena({ fundo: 'vermelho', placas: [{ t: 'PRESSA', p: 'pressa', r: -0.05 }, { t: 'SEM NOTA', p: 'sem', r: 0.04 }, { t: 'BARATO DEMAIS', p: 'preço', r: -0.03 }, { t: '= 3 SINAIS DE GOLPE', p: 'três', cor: '#1b1b22' }] }),
    cena({ fundo: 'teal', b: [{ q: 'caio', x: 0.12, e: 'normal', pose: 'celular', em: 'impedido', e2: 'choque', tela: '#1f6f5c' }], cel: { tipo: 'consulta' }, placas: [{ t: 'GRÁTIS', p: 'graça', x: 0.32, cor: '#1d9a5b', r: -0.1 }, { t: 'ROUBADO', p: 'roubo', x: 0.32, yh: 500, r: 0.06 }] }),
    cena({ fundo: 'rua', b: [{ q: 'caio', x: 0.3, e: 'feliz', pose: 'lado' }, { q: 'cida', x: 0.65, e: 'convencido', pose: 'bracos_cruzados', v: true, em: 'avó', e2: 'feliz' }], placas: [{ t: 'R$ 200 SALVOS', p: 'comprou', cor: '#1d9a5b' }] }),
  ],
  '03_comum': [
    cena({ fundo: 'garagem_abre', obj: [{ tipo: 'vitrola', x: 0.55, k: 0.95, p: 'vitrola' }], b: [{ q: 'cida', x: 0.15, e: 'feliz', pose: 'apontar' }], placas: [{ t: 'VITROLA ANTIGA', p: 'vitrola', cor: '#7a5236' }] }),
    cena({ fundo: 'garagem', obj: [{ tipo: 'vitrola', x: 0.5, k: 0.8 }], b: [{ q: 'cida', x: 0.15, e: 'convencido', pose: 'apontar', fala: true }, { q: 'caio', x: 0.85, e: 'choque', pose: 'maos_cabeca', v: true }] }),
    [cena({ fundo: 'cinza', b: [{ q: 'caio', x: 0.12, e: 'ganancia', pose: 'celular' }], cel: { tipo: 'ia', p: 'resposta' } }),
     troca('riu', cena({ fundo: 'garagem', obj: [{ tipo: 'vitrola', x: 0.7, k: 0.75 }], b: [{ q: 'cida', x: 0.3, k: 1.15, ri: true, e: 'feliz', pose: 'maos_cabeca', em: 'nesse', e2: 'convencido', pose2: 'apontar' }], placas: [{ t: 'NÃO VALE NEM R$ 200', p: 'nem', cor: '#e02f3c' }] }))],
    [cena({ fundo: 'azul', b: [{ q: 'caio', x: 0.12, e: 'convencido', pose: 'celular' }], cel: { tipo: 'anuncio', foto: fotoObj('vitrola', '#e6dccb', {}, 0.75), titulo: 'Vitrola antiga, raridade', preco: 'R$ 1.500', sub: 'Retirar no local', corPreco: '#1d9a5b' } }),
     troca('dois', cena({ fundo: 'azul', b: [{ q: 'caio', x: 0.12, e: 'tedio', pose: 'celular' }], cel: { tipo: 'chat', titulo: 'Mensagens (1)', msgs: [{ t: 'Dou 200', p: 'dou', tam: 48 }] }, placas: [{ t: '2 DIAS DEPOIS…', p: 'dois', x: 0.3, cor: '#1b1b22' }] }))],
  ],
  '03_v1': [
    cena({ fundo: 'garagem', obj: [{ tipo: 'vitrola', x: 0.55, k: 0.95, op: { suja: 1 }, dep: { p: 'limpou', op: { suja: 0 } } }], b: [{ q: 'caio', x: 0.15, e: 'feliz', pose: 'aceno' }], placas: [{ t: 'VOCÊS ESCOLHERAM: ESPERAR', p: 'vocês', cor: '#1d9a5b' }] }),
    cena({ fundo: 'rua', obj: [{ tipo: 'vitrola', x: 0.5, k: 0.8, op: { suja: 0 } }], b: [{ q: 'senhor', x: 0.82, e: 'feliz', pose: 'comemorar', v: true, mao: 'dinheiro' }, { q: 'caio', x: 0.15, e: 'feliz' }], placas: [{ t: 'R$ 1.000', p: 'mil', cor: '#1d9a5b', tam: P(100, 110) }] }),
    [cena({ close: { q: 'cida', e: 'convencido', cor: 'rosa' }, obj: [] }),
     troca('deu', cena({ fundo: 'sala', b: [{ q: 'cida', x: 0.35, e: 'convencido', pose: 'apontar', fala: true, mao: 'dinheiro' }, { q: 'caio', x: 0.7, e: 'feliz', pose: 'comemorar', v: true }], placas: [{ t: '10% = R$ 100', p: 'dez', cor: '#1d9a5b' }] }))],
  ],
  '03_v2': [
    cena({ fundo: 'rua', obj: [{ tipo: 'vitrola', x: 0.5, k: 0.8 }], b: [{ q: 'caio', x: 0.15, e: 'feliz', mao: 'dinheiro', pose: 'comemorar' }, { q: 'comprador', x: 0.85, e: 'feliz', v: true }], placas: [{ t: 'VOCÊS ESCOLHERAM: ACEITAR', p: 'vocês', cor: '#c2414e' }] }),
    cena({ fundo: 'azul', b: [{ q: 'caio', x: 0.12, e: 'choque', pose: 'celular', em: 'mil', e2: 'panico' }], cel: { tipo: 'anuncio', foto: fotoObj('vitrola', '#e6dccb', { suja: 0 }, 0.75), titulo: 'Vitrola restaurada, tocando', preco: 'R$ 1.200', sub: 'Raridade · a 3 km', corPreco: '#1d9a5b' } }),
    cena({ fundo: 'sala', b: [{ q: 'cida', x: 0.35, e: 'convencido', pose: 'apontar', mao: 'dinheiro' }, { q: 'caio', x: 0.7, e: 'preocupado', v: true }], placas: [{ t: 'A PRESSA CUSTOU R$ 1.000', p: 'pressa', cor: '#e02f3c' }] }),
  ],
  '04': [
    cena({ fundo: 'roxo', num: { de: 300, para: 300 }, b: [{ q: 'caio', x: 0.5, e: 'convencido', pose: 'bracos_cruzados' }] }),
    [cena({ fundo: 'feira', b: [{ q: 'senhor', x: 0.78, e: 'normal', v: true }, { q: 'caio', x: 0.12, e: 'normal' }], obj: [{ tipo: 'videogame', x: 0.48, k: 0.8, p: 'caixa' }] }),
     troca('tudo', cena({ fundo: 'feira', b: [{ q: 'senhor', x: 0.78, e: 'feliz', v: true, fala: true }, { q: 'caio', x: 0.12, e: 'convencido' }], obj: [{ tipo: 'videogame', x: 0.48, k: 0.8 }], placas: [{ t: 'TUDO: R$ 250', p: 'tudo', cor: '#1b1b22' }] }))],
    cena({ fundo: 'feira', b: [{ q: 'dudu', x: 0.25, e: 'bravo', pose: 'bracos_cruzados' }, { q: 'caio', x: 0.72, e: 'feliz', pose: 'apontar', v: true, em: 'caio' }], placas: [{ t: 'CARO', p: 'caro', x: 0.25, cor: '#e02f3c' }, { t: 'BARATO', p: 'barato', x: 0.72, cor: '#1d9a5b', yh: 340 }] }),
    cena({ close: { q: 'caio', e: 'convencido', cor: 'amarelo', fala: true }, placas: [{ t: 'TRALHA ✗'.replace(' ✗', ''), p: 'tralha', x: 0.15, r: -0.1, yh: 820, yv: 1600 }, { t: 'CONTROLE ✓'.replace(' ✓', ''), p: 'controle', x: 0.85, r: 0.1, cor: '#1d9a5b', yh: 820, yv: 1750 }] }),
    cena({ fundo: 'garagem', obj: [{ tipo: 'videogame', x: 0.55, k: 1.0, op: { separado: 1 } }], b: [{ q: 'caio', x: 0.1, e: 'feliz', pose: 'apontar' }] }),
    cena({ fundo: 'verde', num: { de: 250, para: 520, p: 'quinhentos' }, b: [{ q: 'caio', x: 0.5, e: 'feliz', pose: 'comemorar' }] }),
    cena({ fundo: 'rua', b: [{ q: 'caio', x: 0.3, e: 'feliz', pose: 'celular', tela: '#7fe0a6' }, { q: 'dudu', x: 0.68, e: 'ganancia', pose: 'apontar', v: true, em: 'caio', fala: true }], placas: [{ t: 'ME PÕE NESSA', p: 'põe', cor: '#7b5cd6' }] }),
  ],
  '05': [
    cena({ fundo: 'roxo', num: { de: 570, para: 570 }, b: [{ q: 'caio', x: 0.5, e: 'feliz' }] }),
    cena({ fundo: 'rua', b: [{ q: 'dudu', x: 0.4, k: 1.15, e: 'convencido', pose: 'comemorar' }], placas: [{ t: '19 ANOS', p: 'dezenove', x: 0.75, cor: '#7b5cd6' }, { t: 'CARTEIRA ✓', p: 'carteira', x: 0.75, cor: '#1d9a5b' }, { t: 'TIO DO CARRETO', p: 'tio', x: 0.75, cor: '#1b1b22' }] }),
    cena({ fundo: 'amarelo', b: [{ q: 'caio', x: 0.38, e: 'feliz', pose: 'apontar' }, { q: 'dudu', x: 0.62, e: 'feliz', pose: 'apontar', v: true }], placas: [{ t: 'SÓCIOS: 50% / 50%', p: 'lucro', cor: '#1b1b22' }] }),
    cena({ fundo: 'garagem', obj: [{ tipo: 'geladeira', x: 0.5, k: 0.9, op: { suja: 1 } }], b: [{ q: 'caio', x: 0.15, e: 'normal' }, { q: 'dudu', x: 0.85, e: 'tedio', v: true }], placas: [{ t: 'R$ 250', p: 'duzentos', x: 0.72, cor: '#1b1b22' }] }),
    cena({ fundo: 'garagem', obj: [{ tipo: 'geladeira', x: 0.5, k: 0.9, op: { suja: 1 }, dep: { p: 'borracha', op: { borracha: 1 } } }], b: [{ q: 'caio', x: 0.15, e: 'convencido', pose: 'apontar', em: 'borracha' }], placas: [{ t: 'BORRACHA: R$ 60', p: 'sessenta', x: 0.78, cor: '#1b1b22' }] }),
    cena({ fundo: 'azul', b: [{ q: 'caio', x: 0.12, e: 'feliz', pose: 'celular' }], cel: { tipo: 'anuncio', foto: fotoObj('geladeira', '#dff1ff', { brilho: 1 }, 0.55), titulo: 'Geladeira revisada, gelando', preco: 'R$ 850', sub: 'Entrega com carreto', corPreco: '#1d9a5b' }, placas: [{ t: 'VENDIDA', p: 'vendida', x: 0.3, cor: '#1d9a5b', r: -0.08 }] }),
    cena({ fundo: 'verde', num: { de: 0, para: 540, p: 'quinhentos' }, b: [{ q: 'caio', x: 0.3, e: 'feliz', pose: 'comemorar', mao: 'dinheiro' }, { q: 'dudu', x: 0.7, e: 'feliz', pose: 'comemorar', v: true, mao: 'dinheiro' }], placas: [{ t: 'R$ 270 PRA CADA', p: 'metade', cor: '#1b1b22', yh: 960, yv: 1840 }] }),
    cena({ close: { q: 'caio', e: 'choque', em: 'nunca', e2: 'ganancia', cor: 'verde' }, num: { de: 840, para: 840, yh: 985, yv: 1760, tam: P(150, 200) } }),
    cena({ close: { q: 'caio', e: 'tedio', cor: 'cinza', raios: false }, extra: (c, t, l) => { c.fillStyle = `rgba(0,0,0,${0.4 * ease(l / 1.4)})`; c.fillRect(0, 0, W, H); } }),
  ],
  '06': [
    [cena({ fundo: 'garagem', obj: [{ tipo: 'patinete', x: 0.55, k: 1.0 }], b: [{ q: 'caio', x: 0.15, e: 'feliz', pose: 'apontar' }], placas: [{ t: 'R$ 500', p: 'quinhentos', x: 0.8, cor: '#1b1b22' }] }),
     troca('bateria', cena({ fundo: 'garagem', obj: [{ tipo: 'patinete', x: 0.55, k: 1.0 }], b: [{ q: 'caio', x: 0.15, e: 'convencido', pose: 'apontar' }], placas: [{ t: 'BATERIA ✓', p: 'bateria', x: 0.8, cor: '#1d9a5b' }, { t: 'FIO SOLTO', p: 'fio', x: 0.8, cor: '#e02f3c' }] }))],
    cena({ fundo: 'azul', b: [{ q: 'caio', x: 0.12, e: 'feliz', pose: 'celular' }], cel: { tipo: 'anuncio', foto: fotoObj('patinete', '#dff1ff', { brilho: 1 }, 0.6), titulo: 'Patinete elétrico revisado', preco: 'R$ 1.000', sub: 'Bateria nova · a 2 km', corPreco: '#1d9a5b' } }),
    cena({ fundo: 'azul', b: [{ q: 'caio', x: 0.12, e: 'feliz', pose: 'celular', em: 'motoboy', e2: 'ganancia' }], cel: { tipo: 'chat', titulo: 'Comprador', msgs: [{ t: 'Oi! Ainda tem? Quero!', p: 'moça' }, { t: 'Pago os R$ 1.000 sim', p: 'desconto' }, { t: 'Mando um motoboy buscar', p: 'motoboy' }] } }),
    cena({ fundo: 'azul', b: [{ q: 'caio', x: 0.12, e: 'feliz', pose: 'celular' }], cel: { tipo: 'comprovante' }, placas: [{ t: 'TUDO CERTINHO?', p: 'tudo', x: 0.3, cor: '#1b1b22' }] }),
    cena({ fundo: 'rua', obj: [{ tipo: 'patinete', x: 0.62, k: 0.8 }], b: [{ q: 'caio', x: 0.2, e: 'feliz', pose: 'aceno' }, { q: 'motoboy', x: 0.85, e: 'normal', v: true, mao: 'capacete', anda: 0.3 }] }),
    cena({ fundo: 'escuro', b: [{ q: 'caio', x: 0.5, e: 'preocupado', pose: 'celular', tela: '#e8eaee' }], placas: [{ t: 'R$ 0 RECEBIDO', cor: '#e02f3c', tam: P(90, 100) }] }),
    [cena({ fundo: 'vermelho', cel: { tipo: 'comprovante', falso: 'falso', x: 0.5 } }),
     troca('bloqueou', cena({ fundo: 'vermelho', b: [{ q: 'caio', x: 0.5, e: 'panico', pose: 'maos_cabeca' }], placas: [{ t: 'BLOQUEADO', p: 'bloqueou', cor: '#1b1b22' }] }))],
    cena({ fundo: 'vermelho', num: { de: 840, para: 240, p: 'oitocentos', cor: '#ff8a8a' }, placas: [{ t: '- R$ 600', p: 'seiscentos', cor: '#1b1b22', yh: 520, yv: 1100 }] }),
    cena({ fundo: 'quarto_noite', b: [{ q: 'caio', x: 0.5, e: 'tedio', pose: 'celular', tela: '#e02f3c' }], placas: [{ t: 'APP APAGADO', p: 'apagou', cor: '#1b1b22' }] }),
  ],
  '07': [
    cena({ fundo: 'escuro', b: [{ q: 'caio', x: 0.55, e: 'tedio', o: [1, 0] }, { q: 'cida', x: 0.15, k: 0.95, e: 'preocupado', p0: 'dona' }] }),
    cena({ close: { q: 'caio', e: 'preocupado', cor: 'cinza', raios: false, fala: true } }),
    [cena({ fundo: 'escuro', b: [{ q: 'cida', x: 0.4, e: 'normal', fala: true }, { q: 'caio', x: 0.65, e: 'tedio', v: true }] }),
     troca('quando', cena({ fundo: ['#e8d3a8', '#a8875a'], obj: [{ tipo: 'bolo', x: 0.6, k: 1.2 }], b: [{ q: 'cida', x: 0.3, e: 'feliz', op: { inclinar: 0.05 } }], placas: [{ t: 'ANOS ATRÁS…', cor: '#7a5236' }] })),
     troca('homem', cena({ fundo: ['#e8d3a8', '#a8875a'], obj: [{ tipo: 'bolo', x: 0.6, k: 1.2 }], b: [{ q: 'cida', x: 0.3, e: 'preocupado' }, { q: 'comprador', x: 0.85, e: 'feliz', v: true, anda: 0.15 }], placas: [{ t: '20 BOLOS FIADO', p: 'vinte', cor: '#e02f3c' }] }))],
    cena({ close: { q: 'cida', e: 'convencido', cor: 'rosa', fala: true }, placas: [{ t: 'PAREI DE VENDER FIADO', p: 'parei', yh: 940, yv: 1720, cor: '#1b1b22', tam: P(64, 64) }] }),
    cena({ fundo: 'escuro', b: [{ q: 'cida', x: 0.38, e: 'normal', pose: 'apontar', fala: true }, { q: 'caio', x: 0.65, e: 'preocupado', v: true, em: 'regra', e2: 'normal' }] }),
    cena({ fundo: 'roxo', cel: { tipo: 'extrato', x: 0.7, itens: [{ t: 'Pix recebido · Ana', v: '+ R$ 1.000', p: 'extrato' }] }, placas: [{ t: 'COMPROVANTE ≠ DINHEIRO', p: 'comprovante', x: P(0.25, 0.5), cor: '#e02f3c', tam: P(54, 62) }, { t: 'CONFIRA NO EXTRATO', p: 'extrato', x: P(0.25, 0.5), cor: '#1d9a5b', tam: P(54, 62) }] }),
    cena({ fundo: 'rua', b: [{ q: 'cida', x: 0.35, e: 'normal' }, { q: 'caio', x: 0.6, e: 'normal', em: 'instalou', e2: 'feliz', pose2: 'celular' }], placas: [{ t: 'BOLETIM DE OCORRÊNCIA', p: 'boletim', cor: '#1b1b22' }] }),
  ],
  '08': [
    cena({ fundo: 'vermelho', num: { de: 240, para: 240 }, b: [{ q: 'caio', x: 0.5, e: 'tedio' }] }),
    cena({ fundo: 'sala', b: [{ q: 'cida', x: 0.3, e: 'convencido', pose: 'celular', tela: '#1d9a5b' }], cel: { tipo: 'grupo', msgs: [{ t: 'Bom dia, vizinhas! 🌻'.replace(' 🌻', ''), cor: '#f2b544' }] } }),
    cena({ fundo: 'sala', b: [{ q: 'cida', x: 0.12, e: 'feliz', pose: 'celular', tela: '#1d9a5b' }], cel: { tipo: 'grupo', msgs: [{ t: 'Meu neto vende o que vocês', p: 'neto', cor: '#e0668e' }, { t: 'não usam. Fica com 20%.', p: 'vinte', cor: '#e0668e' }] } }),
    cena({ fundo: 'sala', b: [{ q: 'cida', x: 0.12, e: 'feliz', pose: 'celular', tela: '#1d9a5b' }], cel: { tipo: 'grupo', msgs: [{ t: 'Tenho um liquidificador!', p: 'liquidificador', cor: '#6cc3a0' }, { t: 'Berço sem uso aqui', p: 'berço', cor: '#7d9be8' }, { t: 'Bicicleta da minha filha', p: 'bicicleta', cor: '#f08a4b' }, { t: 'E um sofá!!', p: 'sofá', cor: '#c98ad6' }] } }),
    cena({ fundo: 'rua', b: [{ q: 'caio', x: 0.5, e: 'feliz', pose: 'celular', em: 'anunciou', mao: 'caixa' }], placas: [{ t: 'R$ 0 GASTO', p: 'gastou', cor: '#1d9a5b', yh: 255 }, { t: 'FOTO', p: 'foto', x: 0.15, cor: '#1b1b22', yh: 380, yv: 940, tam: P(60, 54) }, { t: 'ANÚNCIO', p: 'anunciou', x: 0.5, cor: '#1b1b22', yh: 380, yv: 940, tam: P(60, 54) }, { t: 'ENTREGA', p: 'entregou', x: 0.85, cor: '#1b1b22', yh: 380, yv: 940, tam: P(60, 54) }] }),
    cena({ fundo: 'verde', num: { de: 240, para: 500, p: 'saldo' }, placas: [{ t: '+ R$ 260 DE COMISSÃO', p: 'comissão', cor: '#1b1b22', yh: 520, yv: 1100 }] }),
    cena({ close: { q: 'caio', e: 'convencido', cor: 'amarelo' }, placas: [{ t: 'VENDER O QUE É DOS OUTROS', p: 'vender', cor: '#1d9a5b', yh: 950, yv: 1720, tam: P(60, 56) }] }),
  ],
  '09': [
    cena({ fundo: 'azul', b: [{ q: 'caio', x: 0.12, e: 'ganancia', pose: 'celular' }], cel: { tipo: 'anuncio', foto: fotoObj('fones', '#f0e6ff', {}, 0.55), titulo: '10 fones originais', preco: 'R$ 30 cada', sub: 'Atacado · envio rápido', corPreco: '#1d9a5b' }, placas: [{ t: 'NA LOJA: R$ 150', p: 'loja', x: 0.3, cor: '#1b1b22' }] }),
    cena({ fundo: 'vermelho', num: { de: 500, para: 200, p: 'trezentos', cor: '#ff8a8a' } }),
    cena({ fundo: 'garagem', obj: [{ tipo: 'fones', x: 0.55, k: 1.0, op: { falso: 1 } }], b: [{ q: 'caio', x: 0.15, e: 'normal', em: 'falsificados', e2: 'choque', pose2: 'maos_cabeca' }], placas: [{ t: 'FALSIFICADOS', p: 'falsificados', cor: '#e02f3c', tam: P(90, 90) }] }),
    cena({ fundo: 'garagem', obj: [{ tipo: 'fones', x: 0.5, k: 0.8, op: { falso: 1 } }], b: [{ q: 'dudu', x: 0.82, e: 'ganancia', pose: 'apontar', v: true, fala: true }, { q: 'caio', x: 0.15, e: 'preocupado' }] }),
    [cena({ close: { q: 'caio', e: 'preocupado', em: 'anunciou', e2: 'convencido', cor: 'azul', raios: false } }),
     troca('anunciou', cena({ fundo: 'azul', b: [{ q: 'caio', x: 0.12, e: 'convencido', pose: 'celular' }], cel: { tipo: 'anuncio', foto: fotoObj('fones', '#f0e6ff', { falso: 1 }, 0.55), titulo: 'Fone genérico (não original)', preco: 'R$ 25', sub: 'Funciona · 10 unidades', corPreco: '#1d9a5b' } }))],
    cena({ fundo: 'roxo', num: { de: 200, para: 450, p: 'vendeu' }, placas: [{ t: '- R$ 50', p: 'perdeu', cor: '#e02f3c', yh: 520, yv: 1100 }] }),
    cena({ fundo: 'azul', b: [{ q: 'caio', x: 0.12, e: 'feliz', pose: 'celular' }], cel: { tipo: 'estrelas', n: 5, msgs: ['Vendedor honesto!', 'Recomendo 👍'.replace(' 👍', '')] } }),
    cena({ fundo: 'amarelo', placas: [{ t: '★★★★★ > R$ 50', p: 'cinco', cor: '#1b1b22', tam: P(110, 100) }], b: [{ q: 'caio', x: 0.5, e: 'feliz', pose: 'comemorar' }] }),
  ],
  '10': [
    cena({ fundo: 'roxo', num: { de: 450, para: 450 }, b: [{ q: 'caio', x: 0.5, e: 'normal' }] }),
    cena({ fundo: 'sala', obj: [{ tipo: 'notebook', x: 0.5, k: 0.75, dy: -150, op: { tela: 'lento' } }], b: [{ q: 'cida', x: 0.12, e: 'normal', fala: true }, { q: 'caio', x: 0.88, e: 'convencido', v: true, em: 'ofereceu', pose2: 'apontar' }], placas: [{ t: 'R$ 400', p: 'quatrocentos', x: 0.75, cor: '#1b1b22' }] }),
    cena({ fundo: 'sala', obj: [{ tipo: 'notebook', x: 0.5, k: 0.75, dy: -150, op: { tela: 'lento' } }], b: [{ q: 'primo', x: 0.15, e: 'convencido', pose: 'apontar', fala: true }, { q: 'dudu', x: 0.85, e: 'normal', v: true }], placas: [{ t: 'DISCO NOVO (SSD): R$ 150', p: 'disco', cor: '#3a7bd5', tam: P(56, 56) }] }),
    cena({ fundo: 'sala', obj: [{ tipo: 'notebook', x: 0.5, k: 0.85, dy: -150, op: { tela: 'lento' }, dep: { p: 'ligava', op: { tela: 'rapido' } } }], b: [{ q: 'primo', x: 0.15, e: 'feliz', em: 'ligava', pose2: 'comemorar' }, { q: 'caio', x: 0.85, e: 'normal', v: true, em: 'ligava', e2: 'choque' }] }),
    cena({ fundo: 'verde', num: { de: 450, para: 1200, p: 'saldo' }, placas: [{ t: 'VENDIDO: R$ 1.300', p: 'vendido', cor: '#1b1b22', yh: 520, yv: 1100 }] }),
    cena({ fundo: 'amarelo', placas: [{ t: 'LENTO = BARATO', p: 'lento', cor: '#e02f3c' }, { t: 'RÁPIDO = CARO', p: 'rápido', cor: '#1d9a5b' }, { t: 'DIFERENÇA: 1 PEÇA', p: 'diferença', cor: '#1b1b22' }], b: [{ q: 'caio', x: 0.9, e: 'convencido', pose: 'apontar', v: true }] }),
    cena({ fundo: 'garagem', obj: [{ tipo: 'notebook', x: 0.38, k: 0.75, op: { tela: 'lento' }, dep: { p: 'vendeu', op: { tela: 'rapido' } } }, { tipo: 'notebook', x: 0.68, k: 0.75, op: { tela: 'lento' }, dep: { p: 'vendeu', op: { tela: 'rapido' } } }], b: [{ q: 'caio', x: 0.08, e: 'feliz', pose: 'apontar' }], placas: [{ t: '- R$ 800', p: 'oitocentos', x: 0.2, cor: '#e02f3c' }, { t: '- R$ 300', p: 'trezentos', x: 0.5, cor: '#e02f3c' }, { t: '+ R$ 2.600', p: 'vendeu', x: 0.8, cor: '#1d9a5b' }] }),
    cena({ fundo: 'teal', b: [{ q: 'caio', x: 0.12, e: 'convencido', pose: 'celular', em: 'dinheiro', e2: 'feliz' }], cel: { tipo: 'extrato', itens: [{ t: 'Pix recebido · Marcos', v: '+ R$ 1.300', p: 'abriu' }, { t: 'Pix recebido · Júlia', v: '+ R$ 1.300', p: 'dinheiro' }] }, placas: [{ t: 'CONFERIDO ✓', p: 'dinheiro', x: 0.3, cor: '#1d9a5b' }] }),
    cena({ fundo: 'verde', num: { de: 1200, para: 2700 }, b: [{ q: 'caio', x: 0.5, e: 'feliz', pose: 'comemorar' }] }),
  ],
  '11': [
    cena({ fundo: 'azul', b: [{ q: 'caio', x: 0.5, e: 'choque', pose: 'celular', tela: '#7fe0a6', op: { inclinar: 0 } }], extra: (c, t) => { for (let k = 0; k < 6; k++) { const a = (t * 2 + k) % 1; c.globalAlpha = 1 - a; balao(c, X(0.15 + (k % 3) * 0.3), P(300, 700) + (k % 2) * 120 - a * 80, 340, ['Ainda tem?', 'Quero!', 'Reserva?', 'Tô indo!', 'Aceita Pix?', 'Vendido?'][k], false, '#fff', 1, 30); c.globalAlpha = 1; } } }),
    [cena({ fundo: 'rua', obj: [{ tipo: 'geladeira', x: 0.5, k: 0.6 }], b: [{ q: 'cida', x: 0.18, e: 'feliz', op: { quem: 'cida' } }, { q: 'caio', x: 0.82, e: 'feliz', v: true }] }),
     troca('videogame', cena({ fundo: 'feira', obj: [{ tipo: 'videogame', x: 0.5, k: 0.7, op: { separado: 1 } }], b: [{ q: 'comprador', x: 0.82, e: 'feliz', v: true, fala: true }, { q: 'caio', x: 0.12, e: 'feliz' }] })),
     troca('vizinhas', cena({ fundo: 'rua', b: [{ q: 'caio', x: 0.5, e: 'feliz', mao: 'caixa', pose: 'aceno' }, { q: 'cida', x: 0.15, e: 'feliz', pose: 'apontar' }] }))],
    cena({ fundo: 'azul', b: [{ q: 'caio', x: 0.12, e: 'feliz', pose: 'celular' }], cel: { tipo: 'estrelas', n: 23, msgs: ['Rápido e honesto!', 'Compraria de novo'] } }),
    cena({ fundo: 'verde', num: { de: 2700, para: 4200, p: 'saldo' }, placas: [{ t: '+ 9 VENDAS', p: 'nove', cor: '#1b1b22', yh: 520, yv: 1100 }] }),
    cena({ fundo: 'rua', obj: [{ tipo: 'moto', x: 0.62, k: 0.85 }], b: [{ q: 'caio', x: 0.15, e: 'choque', o: [1, 0] }] }),
  ],
  '12': [
    [cena({ fundo: 'garagem', obj: [{ tipo: 'moto', x: 0.55, k: 0.95, op: { cor: '#b02a33' } }], b: [{ q: 'jorge', x: 0.88, e: 'feliz', v: true }, { q: 'caio', x: 0.1, e: 'ganancia' }], placas: [{ t: 'MOTO 150 · 2012', p: 'cento', cor: '#1b1b22' }] }),
     troca('seis', cena({ fundo: 'garagem', obj: [{ tipo: 'moto', x: 0.55, k: 0.95, op: { cor: '#b02a33' } }], b: [{ q: 'jorge', x: 0.88, e: 'convencido', v: true, fala: true }, { q: 'caio', x: 0.1, e: 'choque' }], placas: [{ t: 'R$ 6.000', p: 'seis', cor: '#e02f3c', tam: P(100, 110) }] }))],
    cena({ fundo: 'vermelho', num: { de: 4200, para: 4200, cor: '#fff' }, placas: [{ t: 'FALTAM R$ 1.800', p: 'faltava', cor: '#1b1b22', yh: 520, yv: 1100 }] }),
    cena({ fundo: 'rua', b: [{ q: 'cida', x: 0.45, k: 1.15, e: 'convencido', pose: 'bracos_cruzados', anda: 0.1 }, { q: 'caio', x: 0.2, e: 'feliz' }], placas: [{ t: 'A MELHOR NEGOCIADORA', p: 'negociadora', cor: '#e0668e' }] }),
    cena({ fundo: 'garagem', obj: [{ tipo: 'moto', x: 0.5, k: 0.95, op: { cor: '#b02a33' } }], b: [{ q: 'cida', x: 0.12, e: 'convencido', pose: 'apontar' }], placas: [{ t: 'PNEU CARECA', p: 'pneu', x: 0.25, cor: '#e02f3c', r: -0.06 }, { t: 'CORRENTE GASTA', p: 'corrente', x: 0.75, cor: '#e02f3c', r: 0.06 }, { t: 'DOCUMENTO E MULTAS ✓', p: 'documento', cor: '#1d9a5b' }] }),
    cena({ fundo: 'garagem', obj: [{ tipo: 'moto', x: 0.5, k: 0.8, op: { cor: '#b02a33' } }], b: [{ q: 'cida', x: 0.18, e: 'convencido', pose: 'apontar', fala: true }, { q: 'jorge', x: 0.85, e: 'preocupado', v: true, em: 'hoje', e2: 'choque' }], placas: [{ t: 'HOJE?', p: 'hoje', x: 0.35, cor: '#1b1b22' }, { t: 'OU DAQUI A 3 MESES?', p: 'três', x: 0.65, cor: '#1b1b22' }] }),
    cena({ fundo: 'verde', b: [{ q: 'jorge', x: 0.7, e: 'feliz', pose: 'apontar', v: true }, { q: 'cida', x: 0.3, e: 'feliz', pose: 'apontar' }], placas: [{ t: 'R$ 5.000', cor: '#1b1b22', tam: P(120, 120) }] }),
    cena({ close: { q: 'caio', e: 'preocupado', cor: 'vermelho', raios: false }, placas: [{ t: 'FALTAM R$ 800', p: 'faltavam', yh: 950, yv: 1720 }] }),
    [cena({ fundo: 'rua', b: [{ q: 'dudu', x: 0.65, e: 'convencido', pose: 'apontar', v: true, mao: 'dinheiro', fala: true }, { q: 'caio', x: 0.3, e: 'choque' }], placas: [{ t: '+ R$ 800 DO DUDU', p: 'entro', cor: '#7b5cd6' }] }),
     troca('trabalhar', cena({ fundo: 'rua', obj: [{ tipo: 'moto', x: 0.5, k: 0.85 }], b: [{ q: 'dudu', x: 0.85, e: 'feliz', pose: 'apontar', v: true, mao: 'capacete', fala: true }, { q: 'caio', x: 0.15, e: 'feliz' }], placas: [{ t: 'ENTREGAS E CARRETO', p: 'entrega', cor: '#1b1b22' }] }))],
    cena({ close: { q: 'caio', e: 'preocupado', cor: 'azul', raios: false } }),
  ],
  '13': [
    cena({ fundo: 'rua', obj: [{ tipo: 'moto', x: 0.55, k: 1.0, op: { brilho: 1 } }], b: [{ q: 'cida', x: 0.12, e: 'feliz' }, { q: 'caio', x: 0.88, e: 'feliz', v: true }] }),
    cena({ fundo: 'rua', obj: [{ tipo: 'moto', x: 0.55, k: 1.0 }], b: [{ q: 'caio', x: 0.2, e: 'convencido', pose: 'bracos_cruzados' }] }),
    cena({ fundo: 'vermelho', b: [{ q: 'caio', x: 0.5, e: 'normal' }], placas: [{ t: '17 ANOS', p: 'dezessete', x: 0.2, cor: '#1b1b22' }, { t: 'SEM HABILITAÇÃO = NÃO PILOTA', p: 'habilitação', cor: '#e02f3c', tam: P(58, 54) }] }),
    [cena({ fundo: 'rua', obj: [{ tipo: 'moto', x: 0.45, k: 0.9 }], b: [{ q: 'cida', x: 0.12, e: 'convencido', pose: 'bracos_cruzados' }, { q: 'dudu', x: 0.78, e: 'feliz', mao: 'capacete', pose: 'aceno', v: true, p0: 'quem' }], placas: [{ t: 'NO NOME DA DONA CIDA', p: 'nome', cor: '#e0668e' }] }),
     troca('autoescola', cena({ fundo: 'azul', b: [{ q: 'caio', x: 0.5, e: 'feliz', pose: 'comemorar' }], placas: [{ t: 'AUTOESCOLA', p: 'autoescola', cor: '#3a7bd5', tam: P(90, 100) }, { t: 'AOS 18 ANOS', p: 'dezoito', cor: '#1b1b22' }] }))],
    cena({ fundo: 'verde', placas: [{ t: 'R$ 100', p: 'cem', x: P(0.15, 0.5), cor: '#1b1b22' }, { t: '30 DIAS', p: 'trinta', x: 0.5, cor: '#1b1b22' }, { t: '1 MOTO', p: 'uma', x: P(0.85, 0.5), cor: '#1d9a5b' }] }),
    cena({ close: { q: 'caio', e: 'convencido', cor: 'roxo' } }),
    cena({ fundo: 'roxo', placas: [{ t: '1. BARATO DEMAIS? CONFERE.', cor: '#e02f3c', tam: P(70, 56) }] }),
    cena({ fundo: 'roxo', placas: [{ t: '2. COMPROVANTE ≠ DINHEIRO', cor: '#e02f3c', tam: P(70, 56) }, { t: 'CONFIRA NO EXTRATO', p: 'extrato', cor: '#1d9a5b', tam: P(60, 54) }] }),
    cena({ fundo: 'roxo', placas: [{ t: '3. HONESTIDADE > ESPERTEZA', cor: '#1d9a5b', tam: P(70, 56) }] }),
    cena({ fundo: 'roxo', placas: [{ t: 'SIMULAÇÃO', cor: '#c2414e', tam: P(110, 110) }, { t: 'valores reais variam · revenda tem risco', p: 'valores', cor: '#1b1b22', tam: P(48, 40) }] }),
    cena({ fundo: 'rua', obj: [{ tipo: 'moto', x: 0.5, k: 0.85 }], b: [{ q: 'caio', x: 0.15, e: 'convencido', pose: 'apontar', em: 'problema', e2: 'ganancia' }], extra: (c, t, l, F) => { const k = naPalavra(F, 'ideia', t); if (k > 0) { c.save(); c.translate(X(0.15), CHAO() - P(620, 830)); c.scale(k, k); c.fillStyle = '#fff6b0'; c.strokeStyle = TR; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, 70, 0, 7); c.fill(); c.stroke(); caixa(c, -30, 64, 60, 40, '#b9b9c2', 8, 5); c.restore(); } } }),
    cena({ fundo: 'roxo', b: [{ q: 'caio', x: 0.2, e: 'feliz', pose: 'aceno' }, { q: 'cida', x: 0.8, e: 'feliz', v: true }], placas: [{ t: 'SE INSCREVE', p: 'inscreve', cor: '#e02f3c', tam: P(90, 90) }, { t: 'QUAL FOI A MELHOR DECISÃO?', p: 'comenta', cor: '#1b1b22', tam: P(56, 52) }] }),
  ],
};
function troca(de, fn) { fn.de = de; return fn; }
function tomadasCap(cap, versao) { return cap === '03' ? [...TOMADAS['03_comum'], ...TOMADAS['03_' + versao]] : TOMADAS[cap]; }
