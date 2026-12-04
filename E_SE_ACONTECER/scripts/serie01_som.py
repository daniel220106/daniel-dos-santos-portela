"""Série 1: trilha original sintetizada + efeitos + narração (ElevenLabs), mix final a -14 LUFS.
Uso: python3 serie01_som.py 01   (lê SERIE_01/PROJETO/parteNN_linha_tempo.json; grava SERIE_01/AUDIO/parteNN_mix.wav)"""
import json, subprocess, sys
import numpy as np
N = sys.argv[1] if len(sys.argv) > 1 else '01'
B = '../SERIE_01'; SR = 48000
L = json.load(open(f'{B}/PROJETO/parte{N}_linha_tempo.json'))
D = L['duracao']; n = int(D * SR) + SR
rng = np.random.default_rng(7)
mus, fx = np.zeros(n), np.zeros(n)

def add(buf, sig, t, g=1.0):
    i = int(t * SR); j = min(n, i + len(sig))
    if 0 <= i < n: buf[i:j] += g * sig[:j - i]
def env(m, a=0.005, r=0.2):
    t = np.arange(m) / SR; return np.minimum(1, t / a) * np.exp(-t / r)
def tom(f, d, forma='sin'):
    t = np.arange(int(d * SR)) / SR; ph = 2 * np.pi * f * t
    return np.sin(ph) if forma == 'sin' else (2 * (t * f % 1) - 1) * 0.6 + np.sin(ph) * 0.4
hz = lambda m: 440 * 2 ** ((m - 69) / 12)

# ---- trilha: 104 bpm, I-V-vi-IV em Dó, pluck + baixo + batida leve (original) ----
bpm = 104; bt = 60 / bpm
acordes = [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]]
fim_musica = D - 0.2
k = 0; t = 0.0
while t < fim_musica:
    ac = acordes[(k // 4) % 4]
    add(mus, tom(hz(ac[0] - 24), bt * 0.9) * env(int(bt * 0.9 * SR), 0.01, 0.35), t, 0.35)          # baixo
    for j, m in enumerate([ac[0], ac[1], ac[2], ac[1]]):                                             # arpejo pluck
        s = tom(hz(m + 12), bt * 0.5, 'saw') * env(int(bt * 0.5 * SR), 0.003, 0.09)
        add(mus, s, t + j * bt / 4, 0.12)
    kick = np.sin(2 * np.pi * np.cumsum(np.linspace(120, 45, int(0.18 * SR))) / SR) * env(int(0.18 * SR), 0.001, 0.07)
    if k % 2 == 0: add(mus, kick, t, 0.5)
    hat = rng.standard_normal(int(0.04 * SR)) * env(int(0.04 * SR), 0.001, 0.012)
    add(mus, np.diff(hat, prepend=0), t + bt / 2, 0.25)
    k += 1; t += bt

# ---- efeitos ----
def whoosh(d=0.35):
    m = int(d * SR); r = rng.standard_normal(m); s = np.convolve(r, np.ones(30) / 30, 'same')
    return s * np.sin(np.linspace(0, np.pi, m)) ** 2 * 1.5
def ding(f=1320): return (tom(f, 0.35) + 0.4 * tom(f * 2, 0.35)) * env(int(0.35 * SR), 0.002, 0.12)
def pop_(): return tom(700, 0.08) * env(int(0.08 * SR), 0.001, 0.02) * np.linspace(1.4, 0.6, int(0.08 * SR))
def caixa_reg():
    s = np.zeros(int(0.9 * SR)); add_l = lambda sig, tt, g: s.__setitem__(slice(int(tt * SR), int(tt * SR) + len(sig)), s[int(tt * SR):int(tt * SR) + len(sig)] + g * sig[:len(s) - int(tt * SR)])
    add_l(ding(2093), 0.0, 0.8); add_l(ding(2637), 0.08, 0.7); add_l(ding(3136), 0.16, 0.6); return s
def clique(): return rng.standard_normal(int(0.05 * SR)) * env(int(0.05 * SR), 0.0005, 0.01)
def sobe(d=1.2):
    t = np.arange(int(d * SR)) / SR; f = 300 + 900 * (t / d) ** 2
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / 0.1) * 0.5

P = L['palavras']; F = L['frases']
def tp(raiz):
    for p in P:
        if p['t'].lower().startswith(raiz): return p['a']
for f in F[1:]: add(fx, whoosh(), f['a'] - 0.25, 0.35)
if N == '01':
    add(fx, ding(), tp('trincada') - 0.1, 0.25)
    add(fx, pop_(), tp('furado'), 0.5)
    add(fx, ding(1568), F[2]['a'] + 0.3, 0.35)                                       # ideia
    add(fx, pop_(), tp('sucata'), 0.6)
    for r in ['quinze', 'cinco']: add(fx, caixa_reg(), tp(r) + 0.45, 0.12)
    add(fx, clique(), F[6]['a'] + 0.9, 0.9)                                         # foto
    add(fx, pop_(), tp('anunciou'), 0.5)
    f7 = F[7]; dur7 = f7['b'] - f7['a'] - 0.4
    for i in range(12): add(fx, ding(1760), f7['a'] + 0.08 + dur7 * (1 - (1 - i / 12) ** 0.5) * 0.98, 0.22)
    add(fx, caixa_reg(), tp('vendeu') + 0.2, 0.5)
    add(fx, sobe(), F[9]['a'] + 0.9, 0.35); add(fx, caixa_reg(), F[9]['a'] + 2.2, 0.5)
    add(fx, pop_(), F[10]['a'] + 2.2, 0.5)
    for r in ['compra', 'escuta', 'comenta']: add(fx, pop_(), tp(r) - 0.12, 0.6)
elif N == '02':
    def tp2(raiz, f=None, ult=False):
        ws = [p for p in P if p['t'].lower().startswith(raiz) and (f is None or p['f'] == f)]
        return (ws[-1] if ult else ws[0])['a']
    add(fx, ding(1046), F[0]['a'] + 0.15, 0.4)                                   # vocês escolheram: 2
    for r in ['caixa', 'nota']: add(fx, pop_(), tp2(r, 1), 0.5)
    add(fx, ding(1568), tp2('imei', 2), 0.35)
    for r in ['asterisco', 'jogo', 'zero', 'seis']: add(fx, clique(), tp2(r, 3), 0.7)
    add(fx, clique(), tp2('jogo', 3, ult=True), 0.7)
    for r in ['depois', 'outro', 'pix']: add(fx, ding(1760), tp2(r, 4), 0.22)
    for r in ['pressa', 'sem', 'preço']: add(fx, pop_(), tp2(r, 5), 0.6)
    add(fx, sobe(2.5), tp2('consultou', 6) + 0.3, 0.25)
    fim_imp = next(p['b'] for p in P if p['t'].lower().startswith('impedido'))
    add(fx, whoosh(0.4), tp2('impedido', 7) - 0.55, 0.5); add(fx, ding(220), fim_imp + 0.05, 0.5)   # efeito fora da palavra
    add(fx, caixa_reg(), F[8]['a'] + 1.6, 0.4)
    add(fx, ding(1320), F[9]['a'] + 2.4, 0.25)
    add(fx, whoosh(1.6), F[10]['a'] + 0.3, 0.4)                                  # portão subindo
    add(fx, pop_(), tp2('vitrola', 10), 0.5)
    add(fx, ding(1568), tp2('resposta', 12), 0.3); add(fx, caixa_reg(), tp2('mil', 12) + 0.3, 0.35)
    add(fx, pop_(), tp2('mil', 13), 0.5); add(fx, pop_(), tp2('nem', 13), 0.6)
    add(fx, whoosh(), tp2('dois', 14) - 0.2, 0.4); add(fx, ding(1760), tp2('dou', 14), 0.3)
    for r in ['espera', 'aceita', 'comenta']: add(fx, pop_(), tp2(r, 15) - 0.12, 0.6)

elif N == '03':
    def tp3(raiz, f=None):
        ws = [p for p in P if p['t'].lower().startswith(raiz) and (f is None or p['f'] == f)]
        return ws[0]['a'] if ws else None
    add(fx, ding(1046), F[0]['a'] + 0.15, 0.4)                                   # vocês escolheram: 1
    for r in ['teve', 'comentários', 'abaixa']: add(fx, ding(1760), tp3(r, 1), 0.2)
    add(fx, pop_(), tp3('oitocentos', 2), 0.6); add(fx, pop_(), tp3('quebrado', 2), 0.5)
    add(fx, whoosh(0.5), tp3('limpou', 3), 0.35); add(fx, ding(1568), tp3('gravou', 3), 0.3)
    for i in range(6): add(fx, ding(1760), tp3('dia', 4) + i * 0.22, 0.18)
    add(fx, caixa_reg(), tp3('dou', 5) + 0.3, 0.45)
    add(fx, pop_(), tp3('dez', 6), 0.5); add(fx, caixa_reg(), tp3('arredondado', 6) + 0.2, 0.4)
    add(fx, ding(1320), F[7]['a'] + 1.6, 0.25)
    add(fx, pop_(), tp3('trezentos', 8), 0.5); add(fx, pop_(), tp3('duzentos', 8), 0.6)
    for r in ['compra', 'deixa', 'comenta']: add(fx, pop_(), tp3(r, 9) - 0.12, 0.6)

def salvar(arq, x):
    import wave
    x = np.clip(x, -1, 1); w = wave.open(arq, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x * 32767).astype('<i2').tobytes()); w.close()
salvar('/tmp/_s1_mus.wav', mus * 0.6); salvar('/tmp/_s1_fx.wav', fx)
saida = f'{B}/AUDIO/parte{N}_mix.wav'
filtro = ("[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,asplit=2[voz][sc];[1:a]pan=stereo|c0=c0|c1=c0,volume=0.5[m];"
          "[m][sc]sidechaincompress=threshold=0.02:ratio=8:attack=10:release=300[duck];[2:a]pan=stereo|c0=c0|c1=c0[e];"
          "[voz][duck][e]amix=inputs=3:normalize=0:duration=longest,loudnorm=I=-14:TP=-1.5:LRA=9,alimiter=limit=0.74:level=false[out]")
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f"../{L['audio']}", '-i', '/tmp/_s1_mus.wav', '-i', '/tmp/_s1_fx.wav',
                '-filter_complex', filtro, '-map', '[out]', '-ar', '48000', '-t', str(D), saida], check=True)
print('OK mix', saida)
