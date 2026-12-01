#!/usr/bin/env python3
"""Vídeo 6 — trilha original por clima de capítulo, ambientes, efeitos sincronizados às falas e mixagem final
(-14 LUFS, ducking sob as vozes).
Uso: ~/venv_voz/bin/python video06_som.py   (lê projeto/video06/linha_tempo.json; grava VIDEO_06/AUDIO/video06_mix_final.wav)"""
import json, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '.')
from som import *

B = '..'
L = json.load(open(f'{B}/projeto/video06/linha_tempo.json', encoding='utf-8'))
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

# ---------------- sons do Vídeo 6 ----------------
def moeda(dur=0.9):  # "plim" de dinheiro caindo: duas notas metálicas + brilho
    out = estereo(nota(hz(88), 0.5, 0.5, 'seno')) * 0.6
    b = estereo(nota(hz(95), 0.7, 0.5, 'seno')) * 0.6; o = np.zeros((int(dur * SR), 2), np.float32)
    o[:len(out)] += out[:len(o)]; i = int(0.09 * SR); o[i:i + len(b)] += b[:len(o) - i]
    o += estereo(hp(ruido(dur, 'branco'), 6000) * np.exp(-t_(dur) * 9) * 0.15)
    return o
def vibra(dur=0.9):
    t = t_(dur); x = np.sin(2 * np.pi * 160 * t) * (np.sin(2 * np.pi * 3.5 * t) > 0) * 0.3
    return estereo(lp(x.astype(np.float32), 600))
def tique_contador(n=10, passo=0.06):
    o = np.zeros((int((n * passo + 0.1) * SR), 2), np.float32)
    for k in range(n): s = estereo(hp(ruido(0.02, 'branco'), 4000) * 0.3); i = int(k * passo * SR); o[i:i + len(s)] += s
    return o
def whoosh(dur=1.2):
    t = t_(dur); x = bp(ruido(dur, 'branco'), 400, 3500) * np.sin(np.pi * t / dur) ** 2
    return estereo(x * 0.5, 0, 0.8)
def helice(dur, intens=1.0):
    t = t_(dur); x = lp(ruido(dur), 500) * (0.5 + 0.5 * (np.sin(2 * np.pi * 17 * t) > 0.3))
    return estereo(x * 0.3 * intens * np.clip(t / 1.5, 0, 1) * np.clip((dur - t) / 1.5, 0, 1), 0.1, 0.5)
def motor_esportivo(dur):
    t = t_(dur); f = 60 + 50 * np.clip(t / 1.5, 0, 1)
    x = lp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)).astype(np.float32), 500) * 0.15 * np.clip((dur - t) / 1.0, 0, 1)
    return estereo(x)
def toque_celular(dur=1.6):
    out = np.zeros((int(dur * SR), 2), np.float32)
    for k, n in enumerate([84, 88, 91, 88, 84, 88, 91, 88]):
        i = int(k * 0.18 * SR); s = estereo(nota(hz(n), 0.3, 0.3, 'seno'))
        if i + len(s) <= len(out): out[i:i + len(s)] += s
    return out
def vinheta_tv():
    out = np.zeros((int(1.6 * SR), 2), np.float32)
    for k, n in enumerate([72, 76, 79, 84]):
        i = int(k * 0.12 * SR); s = estereo(nota(hz(n), 0.9, 0.35)); out[i:i + len(s)] += s[:len(out) - i]
    return out

# ---------------- trilha por clima: leve e divertida no começo, tensa no fim ----------------
CLIMA = {
    0: ([[38, 45, 50, 53], [37, 44, 49, 52]], 700, 0, 1.6, 0.5),               # a escolha (tensão)
    1: ([[60, 64, 67, 72], [57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67]], 1800, 1, 0, 0.32),  # cinquenta reais (leve)
    2: ([[60, 64, 67, 72], [62, 65, 69, 74], [55, 59, 62, 67]], 1800, 1, 0.8, 0.32),  # a matemática
    3: ([[53, 57, 60, 65], [55, 59, 62, 67], [60, 64, 67, 72]], 1600, 1, 0, 0.32),    # o presente (carinho)
    4: ([[45, 48, 52, 57], [44, 48, 51, 56]], 1100, 0, 0.8, 0.36),             # o banco (suspense leve)
    5: ([[57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67]], 1700, 1, 1.2, 0.32),  # todo mundo sabe
    6: ([[50, 54, 57, 62], [52, 55, 59, 64]], 1500, 1, 1.0, 0.32),             # o terno (convencido)
    7: ([[45, 48, 52, 57], [41, 45, 48, 53]], 900, 0, 0.7, 0.36),              # prisão de ouro
    8: ([[40, 47, 52, 55], [41, 48, 53, 56]], 1000, 0, 1.0, 0.38),             # bilionário
    9: ([[53, 57, 60, 65], [57, 60, 64, 69], [55, 59, 62, 67]], 1400, 1, 0, 0.34),    # as pazes
    10: ([[38, 45, 50, 53], [37, 44, 49, 52], [36, 43, 48, 51]], 700, 0, 1.8, 0.46),  # a escolha
    11: ([[60, 64, 67, 72], [57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67]], 1800, 1, 0, 0.36),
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
# silêncio da música no momento da decisão (Cap. 10)
CORTES_MUSICA = [(it(10, 'Mãe. Quanto custou', -0.3), it(10, 'E ele apertou', 0.3))]

# ---------------- cartelas, título e fim ----------------
for b in blocos:
    if b['tipo'] == 'cartela': fx.add(whoosh(1.0), b['a'] - 0.6, 0.35); fx.add(impacto(2.0), b['a'] + 0.05, 0.3); fx.add(tique_contador(20, 0.06), b['a'] + 0.2, 0.5); fx.add(moeda(), b['a'] + 1.5, 0.45)
    if b['tipo'] == 'titulo': fx.add(impacto(3.0), b['a'] + 0.05, 0.6); fx.add(moeda(), b['a'] + 0.3, 0.6)
    if b['tipo'] == 'fim': fx.add(impacto(3.0), b['a'] + 0.2, 0.5); mus.add(estereo(pad([hz(n) for n in [60, 64, 67, 72]], b['b'] - b['a'], 1600, 1, 3), 0, 1), b['a'], 0.4)

# ---------------- depósitos (som de dinheiro) e mensagens ----------------
DEPS = [(0, 'Cinquenta reais no primeiro'), (1, 'Cinquenta reais. Remetente'), (1, 'No segundo dia'), (2, 'Dia quatro'), (2, 'No dia seis'),
        (3, 'Dia dez.'), (3, 'No dia onze'), (4, 'E, no dia catorze'), (5, 'Dia quinze'), (5, 'No dia dezessete'), (6, 'Dia dezoito'),
        (6, 'Dia vinte. Vinte e seis'), (7, 'Dia vinte e um'), (8, 'Dia vinte e quatro'), (8, 'Dia vinte e seis'), (9, 'Dia vinte e sete'),
        (9, 'No dia vinte e oito'), (10, 'Dia vinte e nove')]
for cap, txt in DEPS: fx.add(tique_contador(14, 0.07), it(cap, txt, -0.1), 0.35); fx.add(moeda(), it(cap, txt, 1.1), 0.5)
for cap, txt in [(1, 'Foi aí que o celular'), (9, 'Mas, no fim do dia'), (4, 'Dia treze')]: fx.add(vibra(), it(cap, txt, 0.4), 0.6)
fx.add(toque_celular(), it(5, 'No dia dezesseis', 0.5), 0.35)
for cap, txt in [(7, 'Agora, o Brasil inteiro'), (8, 'E aí começou')]: fx.add(vinheta_tv(), it(cap, txt, -0.2), 0.3)
fx.add(whoosh(1.4), it(10, 'E ele apertou', 0.3), 0.5); fx.add(impacto(2.5), it(10, 'E ele apertou', 1.0), 0.5)
fx.add(whoosh(1.5), it(0, 'Faltam dez minutos', -0.3), 0.4)

# ---------------- ambientes ----------------
def amb_cap(cap, fn, vol, a_txt=None, b_txt=None):
    b = cap_b[cap]; a = it(cap, a_txt, -0.5) if a_txt else b['a'] - 0.3; z = it(cap, b_txt, -0.3) if b_txt else b['b'] + 0.5
    amb.add(fn(z - a), a, vol)
for cap in range(1, 12): amb_cap(cap, lambda d: cidade_ambiente(d, 0.3), 0.4)
amb_cap(2, lambda d: multidao(d, 0.25), 0.4, 'Peraí. Peraí', 'É assim que funciona')        # lanchonete
amb_cap(4, lambda d: multidao(d, 0.15), 0.35, 'Senhor Juninho, sente', 'A conta foi liberada')  # agência
amb_cap(5, lambda d: multidao(d, 0.45), 0.5, 'Em poucas horas', 'No dia dezesseis')          # gente na porta
amb_cap(7, lambda d: multidao(d, 0.45), 0.5, 'Mas, para o Juninho', 'No dia vinte e três')
amb.add(helice(cap_b[7]['b'] - it(7, 'No dia vinte e três') + 0.3, 1.0), it(7, 'No dia vinte e três', -0.3), 0.6)
fx.add(motor_esportivo(4.0), it(6, 'No dia dezenove', -0.2), 0.45)
fx.add(motor_esportivo(3.0), it(9, 'Naquela noite', 0.2), 0.3)
fx.add(motor_esportivo(3.0), it(11, 'E o Juninho? Às vezes', 0.2), 0.3)

mus.salvar('/tmp/_v6_mus.wav'); amb.salvar('/tmp/_v6_amb.wav'); fx.salvar('/tmp/_v6_fx.wav')
for a in L['audios']:
    y, sr = sf.read(f"{B}/{a['arq']}", dtype='float32'); assert sr == SR
    voz.add(y if y.ndim == 2 else estereo(y), a['inicio'])
voz.salvar(f'{B}/VIDEO_06/AUDIO/video06_vozes_completas.wav')
corte = '+'.join(f'between(t,{a:.2f},{b:.2f})' for a, b in CORTES_MUSICA)
filtro = (f"[0:a]asplit=2[voz][sc];[1:a]volume='if({corte},0.08,0.55)':eval=frame[m];[2:a]volume=0.8[a];[m][a]amix=inputs=2:normalize=0[fundo];"
          "[fundo][sc]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=350[duck];[3:a]volume=0.9[e];"
          "[voz][duck][e]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[out]")
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{B}/VIDEO_06/AUDIO/video06_vozes_completas.wav', '-i', '/tmp/_v6_mus.wav', '-i', '/tmp/_v6_amb.wav', '-i', '/tmp/_v6_fx.wav',
                '-filter_complex', filtro, '-map', '[out]', '-ar', '48000', '-ac', '2', f'{B}/VIDEO_06/AUDIO/video06_mix_final.wav'], check=True)
print('OK mix final', round(DUR, 1))
