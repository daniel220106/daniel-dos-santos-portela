#!/usr/bin/env python3
"""Vídeo 4 — trilha original por clima de capítulo, ambientes, efeitos sincronizados às falas e mixagem final
(-14 LUFS, ducking sob as vozes).
Uso: ~/venv_voz/bin/python video04_som.py   (lê projeto/video04/linha_tempo.json; grava VIDEO_04/AUDIO/video04_mix_final.wav)"""
import json, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '.')
from som import *

B = '..'
L = json.load(open(f'{B}/projeto/video04/linha_tempo.json', encoding='utf-8'))
DUR = L['duracao'] + 0.5
mus, amb, fx, voz = Pista(DUR), Pista(DUR), Pista(DUR), Pista(DUR)
blocos = L['blocos']; F = L['falas']
cap_b = {b['cap']: b for b in blocos if b['tipo'] == 'cap'}
def fala(cap, k): return [f for f in F if f['cap'] == cap][k]
def ini(cap, k, d=0.0): return fala(cap, k)['inicio'] + d
def fim_(cap, k, d=0.0): return fala(cap, k)['fim'] + d
def nfalas(cap): return len([f for f in F if f['cap'] == cap])

# ---------------- sons novos ----------------
def cigarras(dur, intens=1.0, seed=0):  # zumbido agudo pulsante das cigarras no calor
    rng_ = np.random.default_rng(seed); t = t_(dur)
    x = bp(ruido(dur, 'branco'), 4200, 7800) * (0.55 + 0.45 * np.sin(2 * np.pi * (38 + rng_.random() * 6) * t) ** 2)
    x *= 0.6 + 0.4 * np.clip(np.sin(2 * np.pi * t / (5 + rng_.random() * 3)), 0, 1)
    return estereo(x * 0.07 * intens, rng_.random() - 0.5, 0.6)
def grilos(dur, intens=1.0):
    t = t_(dur); x = np.sin(2 * np.pi * 4600 * t) * (np.sin(2 * np.pi * 28 * t) > 0.6) * (np.sin(2 * np.pi * 0.45 * t) > -0.2)
    return estereo(x.astype(np.float32) * 0.02 * intens, 0.3, 0.5)
def zumbido(dur, f=120, intens=1.0):  # transformador/ar-condicionado
    t = t_(dur); x = (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * 2 * f * t) + 0.25 * np.sin(2 * np.pi * 3 * f * t)) * 0.05 * intens
    return estereo(x.astype(np.float32))
def ventilador(dur, para=None):  # chiado de pás; se `para`, desacelera e some nesse instante
    x = bp(ruido(dur), 300, 2200) * 0.05; t = t_(dur); m = 0.8 + 0.2 * np.sin(2 * np.pi * 14 * t)
    if para is not None: m = m * np.clip(1 - (t - para) / 1.2, 0, 1)
    return estereo((x * m).astype(np.float32))
def motor_gerador(dur, intens=1.0, abafado=0):
    t = t_(dur); x = (np.sign(np.sin(2 * np.pi * 52 * t)) * 0.4 + np.sin(2 * np.pi * 104 * t) * 0.3) * (0.85 + 0.15 * np.sin(2 * np.pi * 7 * t))
    x = lp(x.astype(np.float32), 300 if abafado else 1400) * 0.12 * intens + bp(ruido(dur), 200, 900) * 0.04 * intens
    return estereo(x.astype(np.float32))
def sirene(dur, intens=1.0):
    t = t_(dur); f = 700 + 280 * np.sin(2 * np.pi * 0.9 * t); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.12 * intens
    return estereo(lp(x.astype(np.float32), 3000) * np.clip(t / 2, 0, 1), -0.2, 0.3)
def motor_carro(dur, intens=1.0):
    t = t_(dur); x = lp(np.sign(np.sin(2 * np.pi * 38 * t)).astype(np.float32), 200) * 0.15 * intens + bp(ruido(dur), 60, 400) * 0.05
    return estereo(x)
def trovao(dur=4.0, intens=1.0):
    return estereo(lp(ruido(dur, 'marrom'), 220) * np.exp(-t_(dur) * 0.9) * 0.9 * intens) + impacto(dur) * 0.4 * intens
def chuva_som(dur, intens=1.0):
    return estereo(bp(ruido(dur), 500, 7000) * 0.3 * intens, 0, 1)
def bipe(f=1200, dur=0.12): return estereo(nota(f, dur, 0.4, 'seno'))
def toque_celular(dur=2.0):
    out = np.zeros((int(dur * SR), 2), np.float32)
    for k, n in enumerate([84, 88, 91, 88] * 3):
        i = int(k * 0.16 * SR); s = estereo(nota(hz(n), 0.3, 0.3, 'seno'))
        if i + len(s) <= len(out): out[i:i + len(s)] += s
    return out
def latido():
    t = t_(0.25); f = 520 * np.exp(-t * 6) + 260
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) * 0.5 + bp(ruido(0.25, 'branco'), 600, 2500) * np.exp(-t * 14) * 0.3
    return estereo(x.astype(np.float32))
def ofego(dur, rapido=1.0):
    t = t_(dur); x = bp(ruido(dur), 700, 3000) * np.clip(np.sin(2 * np.pi * 3.2 * rapido * t), 0, 1) ** 2 * 0.25
    return estereo(x.astype(np.float32), 0.1)
def chiado_panela(dur):
    t = t_(dur); return estereo((hp(ruido(dur, 'branco'), 3000) * 0.08 * (0.7 + 0.3 * np.sin(2 * np.pi * 3 * t))).astype(np.float32), 0.25)
def tique():
    return estereo(hp(ruido(0.03, 'branco'), 2500) * 0.5)
def fita_lurdes(dur, seed=3):
    """Melodia original cantarolada ("lá-lá") com timbre de voz feminina, em fita antiga: chiado, oscilação e banda estreita."""
    mel = [(69, 0.9), (72, 0.45), (74, 0.45), (76, 1.2), (74, 0.6), (72, 0.6), (69, 1.4), (67, 0.6), (69, 0.6), (72, 0.9), (71, 0.45), (69, 1.8), (64, 0.9), (67, 0.9), (69, 2.0)]
    out = np.zeros(int(dur * SR), np.float32); t0 = 0.0
    while t0 < dur:
        for n, d in mel:
            if t0 >= dur: break
            tt = t_(d); f0 = hz(n) * (1 + 0.006 * np.sin(2 * np.pi * 5.5 * tt))
            fase = np.cumsum(f0) / SR; x = 2 * (fase % 1) - 1  # dente de serra (pregas vocais)
            x = 0.55 * bp(x.astype(np.float32), 650, 1000) + 0.35 * bp(x.astype(np.float32), 1050, 1400) + 0.1 * bp(x.astype(np.float32), 2400, 3000)  # formantes de "a"
            x *= env_adsr(len(x), 0.06, 0.18)
            i = int(t0 * SR); j = min(len(out), i + len(x)); out[i:j] += x[:j - i]; t0 += d
        t0 += 1.2
    tt = t_(dur); wow = np.interp(np.arange(len(out)) * (1 + 0.004 * np.sin(2 * np.pi * 0.7 * tt)), np.arange(len(out)), out)
    y = lp(hp(wow.astype(np.float32), 300), 3200) * 2.2 + hp(ruido(dur, 'branco'), 4000) * 0.02
    return estereo(y.astype(np.float32), 0.05)


def ach(cap, txt):  # fala pelo começo do texto (como o K() da direção)
    fs = [f for f in F if f['cap'] == cap]
    for f in fs:
        if f['texto'].startswith(txt): return f
    raise SystemExit(f'cap {cap}: fala não encontrada: {txt}')
def it(cap, txt, d=0.0): return ach(cap, txt)['inicio'] + d
def ft(cap, txt, d=0.0): return ach(cap, txt)['fim'] + d

# ---------------- trilha por clima (acordes MIDI, brilho, dedilhado?, pulso grave/s, volume) ----------------
CLIMA = {
    0: ([[38, 45, 53], [37, 44, 52]], 600, 0, 1.4, 0.5),                       # noite: busca
    1: ([[50, 57, 62, 66], [47, 54, 59, 62], [45, 52, 57, 61]], 1500, 1, 0, 0.34),  # manhã, humor
    2: ([[48, 55, 60, 64], [45, 52, 57, 60], [43, 50, 55, 59]], 1300, 1, 0.5, 0.36),  # feira: confusão
    3: ([[45, 52, 57], [43, 50, 55], [41, 48, 53]], 1000, 1, 0, 0.34),          # boatos
    4: ([[38, 45, 50, 53], [36, 43, 48, 52]], 800, 1, 0, 0.32),                 # reunião na escada
    5: ([[45, 52, 57, 60], [43, 50, 55, 59]], 1100, 0, 0.6, 0.34),              # hospital
    6: ([[50, 57, 62, 66], [52, 59, 64, 67], [47, 54, 59, 62]], 1700, 1, 0, 0.34),  # entregador: leve
    7: ([[38, 45, 53], [36, 43, 51], [41, 48, 53]], 800, 0, 1.8, 0.5),          # a febre: corrida
    8: ([[41, 48, 53], [43, 50, 55], [40, 47, 52]], 900, 0, 1.4, 0.46),         # cadê a Duda
    9: ([[45, 52, 57], [44, 51, 56], [45, 52, 57]], 1200, 1, 0.7, 0.34),        # o golpe: suspense com humor
    10: ([[43, 50, 55, 59], [45, 52, 57, 61], [48, 55, 60, 64]], 1400, 1, 0, 0.36),  # o novo normal
    11: ([[50, 57, 62, 66], [47, 54, 59, 62], [43, 50, 55, 59], [45, 52, 57, 61]], 1600, 1, 0, 0.4),
}
for cap, (acs, br, dedi, pulso, vol) in CLIMA.items():
    b = cap_b[cap]; a0, b0 = b['a'] - (0.5 if cap else 0), b['b'] + 0.6
    seg = 6.0; t, k = a0, 0
    while t < b0:
        ac = acs[k % len(acs)]
        mus.add(estereo(pad([hz(n) for n in ac[:3]], seg + 1.5, br, 1.2, 1.6), 0, 0.8), t, vol)
        if dedi:
            for j, n in enumerate([ac[0] + 12, ac[2] + 12, ac[-1] + 12, ac[2] + 12, ac[1] + 12, ac[2] + 12] * 2):
                if t + j * 0.5 < b0 - 0.5: mus.add(estereo(nota(hz(n), 0.9, 0.08), (j % 2) * 0.5 - 0.25, 0.4), t + j * 0.5, vol * 1.5)
        t += seg; k += 1
    if pulso:
        for p in np.arange(a0 + 0.5, b0 - 0.5, 1.0 / pulso): mus.add(estereo(nota(hz(31), 0.45, 0.3, 'seno') * np.exp(-t_(0.45) * 7)), p, 0.75 * vol / 0.45)
# a música "segura a respiração" antes de a Duda aparecer na igreja
CORTES_MUSICA = [(it(8, 'Duda!', -1.6), it(8, 'Caio! Eu tô aqui'))]

# ---------------- cartelas, título e fim ----------------
for b in blocos:
    if b['tipo'] == 'cartela': fx.add(riser(1.0), b['a'] - 0.8, 0.3); fx.add(impacto(2.5), b['a'] + 0.05, 0.45); fx.add(clique(0.8) * 1.5, b['a'] + 0.6)
    if b['tipo'] == 'titulo': fx.add(impacto(3.5), b['a'] + 0.05, 0.9)
    if b['tipo'] == 'fim': fx.add(impacto(4.0), b['a'] + 0.2, 0.7); mus.add(estereo(pad([hz(n) for n in [38, 45, 50, 53]], b['b'] - b['a'], 900, 1, 3), 0, 1), b['a'], 0.45)

# ---------------- ambientes ----------------
def amb_cap(cap, fn, vol, a_txt=None, b_txt=None):
    b = cap_b[cap]; a = it(cap, a_txt, -0.5) if a_txt else b['a'] - 0.3; z = it(cap, b_txt, -0.3) if b_txt else b['b'] + 0.5
    amb.add(fn(z - a), a, vol)
for cap in (0, 4, 7, 8): amb_cap(cap, lambda d: grilos(d, 0.9), 0.9); amb_cap(cap, lambda d: cidade_ambiente(d, 0.25), 0.5)
for cap in (1, 6, 10): amb_cap(cap, lambda d: cidade_ambiente(d, 0.5), 0.6)
amb_cap(2, lambda d: multidao(d, 0.45), 0.6, None, 'Caio! Vem cá'); amb_cap(2, lambda d: cidade_ambiente(d, 0.5), 0.6)
amb_cap(10, lambda d: multidao(d, 0.35), 0.5, 'Caio, olha. Tem criança', 'Caio, tu sente falta')   # crianças na rua
for cap, a_txt, b_txt in [(5, None, None), (7, 'Quantos meses', None)]:                            # hospital e UPA
    b = cap_b[cap]; a = it(cap, a_txt, -0.5) if a_txt else b['a']; z = b['b']
    amb.add(multidao(z - a, 0.25), a, 0.5)
    for tb in np.arange(a + 0.6, z, 1.4): fx.add(bipe(1250, 0.1), tb, 0.12)
# telefone que não completa (Cap. 1)
for i in range(3): fx.add(bipe(425, 0.35), it(1, 'Mãe? Mãe?', -1.6 + i * 0.5), 0.35)
# rádio: chiado de sintonia quando o comunicado entra (Cap. 3)
fx.add(estereo(bp(ruido(1.2), 800, 3000) * 0.12), it(3, 'Atenção. Comunicado', -1.3), 0.8)
# batidas na porta às três da manhã (Cap. 7)
for i in range(4): fx.add(clique(1.3) * 2.0, it(7, 'Caio! Caio, acorda', -2.2 + i * 0.32), 0.9)
# carro do Valdir (Cap. 7)
amb.add(motor_carro(it(7, 'Quantos meses') - it(7, 'Segura firme') + 1.0, 0.8), it(7, 'Segura firme', -1.0), 0.7)
# o golpista: passos chegando (Cap. 9)
for i in range(6): fx.add(passo(0.8, i), it(9, 'Boa tarde! Internet', -1.8 + i * 0.3), 0.6)

mus.salvar('/tmp/_v4_mus.wav'); amb.salvar('/tmp/_v4_amb.wav'); fx.salvar('/tmp/_v4_fx.wav')
for a in L['audios']:
    y, sr = sf.read(f"{B}/{a['arq']}", dtype='float32'); assert sr == SR
    voz.add(y if y.ndim == 2 else estereo(y), a['inicio'])
voz.salvar(f'{B}/VIDEO_04/AUDIO/video04_vozes_completas.wav')
corte = '+'.join(f'between(t,{a:.2f},{b:.2f})' for a, b in CORTES_MUSICA)
filtro = (f"[0:a]asplit=2[voz][sc];[1:a]volume='if({corte},0.08,0.55)':eval=frame[m];[2:a]volume=0.8[a];[m][a]amix=inputs=2:normalize=0[fundo];"
          "[fundo][sc]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=350[duck];[3:a]volume=0.9[e];"
          "[voz][duck][e]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[out]")
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{B}/VIDEO_04/AUDIO/video04_vozes_completas.wav', '-i', '/tmp/_v4_mus.wav', '-i', '/tmp/_v4_amb.wav', '-i', '/tmp/_v4_fx.wav',
                '-filter_complex', filtro, '-map', '[out]', '-ar', '48000', '-ac', '2', f'{B}/VIDEO_04/AUDIO/video04_mix_final.wav'], check=True)
print('OK mix final', round(DUR, 1))
