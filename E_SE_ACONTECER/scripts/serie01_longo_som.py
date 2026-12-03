"""Vídeo longo do Caio: trilha original sintetizada por clima de capítulo + efeitos + narração, mix a -14 LUFS.
Uso: python3 serie01_longo_som.py SERIE_01/LONGO/PROJETO/linha_tempo_v1.json
     (também serve para os Shorts: linha_tempo_capNN.json)
Grava o mix ao lado do áudio da narração: AUDIO/<nome>_mix.wav. Nenhuma música de terceiros."""
import json, subprocess, sys, os, wave
import numpy as np
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
ARQ = sys.argv[1]
L = json.load(open(ARQ)); SR = 48000
D = L['duracao']; n = int(D * SR) + SR
rng = np.random.default_rng(11)
mus, fx = np.zeros(n), np.zeros(n)

def add(buf, sig, t, g=1.0):
    i = int(t * SR)
    if i < 0: sig = sig[-i:]; i = 0
    j = min(n, i + len(sig))
    if i < n: buf[i:j] += g * sig[:j - i]
def env(m, a=0.005, r=0.2):
    t = np.arange(m) / SR; return np.minimum(1, t / a) * np.exp(-t / r)
def tom(f, d, forma='sin'):
    t = np.arange(int(d * SR)) / SR; ph = 2 * np.pi * f * t
    if forma == 'saw': return (2 * (t * f % 1) - 1) * 0.6 + np.sin(ph) * 0.4
    if forma == 'pad': return (np.sin(ph) + 0.5 * np.sin(ph * 1.005) + 0.3 * np.sin(ph * 2.01)) / 1.8
    return np.sin(ph)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)

# ---------- trilha: um clima por capítulo (composição original) ----------
CLIMA = {'00': 'alegre', '01': 'alegre', '02': 'tensao', '03': 'curioso', '04': 'alegre', '05': 'alegre', '06': 'sombrio',
         '07': 'sombrio', '08': 'curioso', '09': 'tensao', '10': 'alegre', '11': 'alegre', '12': 'tensao', '13': 'triunfo'}
ESTILO = {
    'alegre':  dict(bpm=104, ac=[[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]], kick=True, arp=0.12),
    'curioso': dict(bpm=96, ac=[[62, 65, 69], [60, 64, 67], [58, 62, 65], [60, 64, 67]], kick=False, arp=0.11),
    'tensao':  dict(bpm=112, ac=[[57, 60, 64], [57, 60, 64], [53, 57, 60], [52, 56, 59]], kick=True, arp=0.09),
    'sombrio': dict(bpm=66, ac=[[50, 53, 57], [46, 50, 53], [48, 52, 55], [45, 49, 52]], kick=False, arp=0.0),
    'triunfo': dict(bpm=112, ac=[[53, 57, 60], [55, 59, 62], [57, 60, 64], [60, 64, 67]], kick=True, arp=0.13),
}
def trecho(est, a, b):
    """Escreve a trilha do estilo entre a e b (segundos) com entrada e saída suaves."""
    s = np.zeros(int((b - a) * SR) + SR); bt = 60 / est['bpm']; k = 0; t = 0.0
    def put(sig, tt, g):
        i = int(tt * SR); j = min(len(s), i + len(sig))
        if i < len(s): s[i:j] += g * sig[:j - i]
    while t < b - a:
        ac = est['ac'][(k // 4) % 4]
        if est['arp'] == 0:                                    # sombrio: pad lento, sem batida
            if k % 4 == 0:
                d = bt * 4; e = np.minimum(1, np.arange(int(d * SR)) / SR / 0.8) * np.minimum(1, (d - np.arange(int(d * SR)) / SR) / 0.8)
                for m in ac: put(tom(hz(m), d, 'pad') * e, t, 0.09)
                put(tom(hz(ac[0] - 24), d) * e, t, 0.22)
        else:
            put(tom(hz(ac[0] - 24), bt * 0.9) * env(int(bt * 0.9 * SR), 0.01, 0.35), t, 0.33)
            for j, m in enumerate([ac[0], ac[1], ac[2], ac[1]]):
                put(tom(hz(m + 12), bt * 0.5, 'saw') * env(int(bt * 0.5 * SR), 0.003, 0.09), t + j * bt / 4, est['arp'])
            if est['kick'] and k % 2 == 0:
                put(np.sin(2 * np.pi * np.cumsum(np.linspace(120, 45, int(0.18 * SR))) / SR) * env(int(0.18 * SR), 0.001, 0.07), t, 0.45)
            h = rng.standard_normal(int(0.04 * SR)) * env(int(0.04 * SR), 0.001, 0.012); put(np.diff(h, prepend=0), t + bt / 2, 0.22)
        k += 1; t += bt
    m = int((b - a) * SR); s = s[:m]; tt = np.arange(m) / SR
    s *= np.minimum(1, tt / 0.6) * np.minimum(1, (b - a - tt) / 0.8)
    return s

for c in L['caps']:
    ini = c['fala'] - 0.2 if c.get('cartela') else c['a']
    fim = D - 0.2 if c is L['caps'][-1] else min(c['b'] + 0.6, D - 0.2)   # último capítulo: trilha até o fim do vídeo
    if fim > ini + 1: add(mus, trecho(ESTILO[CLIMA[c['n']]], ini, fim), ini)

# ---------- efeitos ----------
def whoosh(d=0.35):
    m = int(d * SR); s = np.convolve(rng.standard_normal(m), np.ones(30) / 30, 'same')
    return s * np.sin(np.linspace(0, np.pi, m)) ** 2 * 1.5
def ding(f=1320): return (tom(f, 0.35) + 0.4 * tom(f * 2, 0.35)) * env(int(0.35 * SR), 0.002, 0.12)
def grave(): return (tom(110, 0.9) + 0.5 * tom(165, 0.9)) * env(int(0.9 * SR), 0.005, 0.35)
def pop_(): m = int(0.08 * SR); return tom(700, 0.08) * env(m, 0.001, 0.02) * np.linspace(1.4, 0.6, m)
def caixa_reg():
    s = np.zeros(int(0.9 * SR))
    for k, f in enumerate([2093, 2637, 3136]): d = ding(f); i = int(k * 0.08 * SR); s[i:i + len(d)] += (0.8 - 0.1 * k) * d[:len(s) - i]
    return s
def clique(): return rng.standard_normal(int(0.05 * SR)) * env(int(0.05 * SR), 0.0005, 0.01)
def sobe(d=1.2):
    t = np.arange(int(d * SR)) / SR; f = 300 + 900 * (t / d) ** 2
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / 0.1) * 0.5
def impacto():
    m = int(0.6 * SR); return (np.sin(2 * np.pi * np.cumsum(np.linspace(90, 35, m)) / SR) * env(m, 0.002, 0.18) + 0.3 * rng.standard_normal(m) * env(m, 0.001, 0.03))

# cartelas "DIA N": subida + impacto + sino
for c in L['caps']:
    if c.get('cartela'):
        add(fx, sobe(0.9), c['a'], 0.3); add(fx, impacto(), c['a'] + 0.9, 0.55); add(fx, ding(1046), c['a'] + 0.95, 0.3)

P, F = L['palavras'], L['frases']
for k, f in enumerate(F):
    if k > 0 and F[k - 1]['cap'] == f['cap']: add(fx, whoosh(), f['a'] - 0.25, 0.3)
# palavras-chave (efeito no começo da palavra, ou logo depois dela quando o som é grave, para não mascarar a fala)
BOM = ('vend', 'lucro'); RUIM = ('falso', 'golpe', 'bloqueou', 'impedido', 'falsificad', 'prejuízo', 'nunca')
usado = []
def livre(t): return all(abs(t - u) > 0.6 for u in usado)
for p in P:
    w = p['t'].lower().strip('.,!?:;…"')
    if w.startswith(BOM) and livre(p['a']): add(fx, caixa_reg(), p['b'] + 0.05, 0.3); usado.append(p['a'])
    elif w.startswith(RUIM) and livre(p['a']): add(fx, grave(), p['b'] + 0.05, 0.35); usado.append(p['a'])
    elif w.startswith('pix') and livre(p['a']): add(fx, ding(1760), p['a'], 0.2); usado.append(p['a'])
    elif w.startswith('saldo') and livre(p['a']): add(fx, pop_(), p['a'], 0.5); usado.append(p['a'])
    elif w.startswith(('inscreve', 'comenta')): add(fx, pop_(), p['a'] - 0.1, 0.6)
    elif p['cap'] == '02' and w.startswith(('asterisco', 'jogo', 'zero', 'seis')): add(fx, clique(), p['a'], 0.7)

def salvar(arq, x):
    x = np.clip(x, -1, 1); w = wave.open(arq, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x * 32767).astype('<i2').tobytes()); w.close()
tmp = '/tmp/_longo_'; salvar(tmp + 'mus.wav', mus * 0.6); salvar(tmp + 'fx.wav', fx)
saida = L['audio'].replace('.wav', '_mix.wav')
filtro = ("[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,asplit=2[voz][sc];[1:a]pan=stereo|c0=c0|c1=c0,volume=0.5[m];"
          "[m][sc]sidechaincompress=threshold=0.02:ratio=8:attack=10:release=300[duck];[2:a]pan=stereo|c0=c0|c1=c0[e];"
          "[voz][duck][e]amix=inputs=3:normalize=0:duration=longest,loudnorm=I=-14:TP=-1.5:LRA=9,alimiter=limit=0.70:level=false[out]")
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', L['audio'], '-i', tmp + 'mus.wav', '-i', tmp + 'fx.wav',
                '-filter_complex', filtro, '-map', '[out]', '-ar', '48000', '-t', str(D), saida], check=True)
print('OK mix', saida)
