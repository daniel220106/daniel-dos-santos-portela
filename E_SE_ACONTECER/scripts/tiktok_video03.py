#!/usr/bin/env python3
"""Versão curta e vertical (9:16) do VIDEO_03 (50°C no Rio) para TikTok/Reels/Shorts.

Mesmo método do tiktok_video01.py: escolhe falas-chave da linha do tempo, recorta a imagem do arquivo final
(1080p) e a voz da faixa só de vozes nos mesmos tempos, monta na vertical (vídeo no centro, fundo desfocado),
grava legendas grandes, rótulo do dia, selo SIMULAÇÃO, trilha nova contínua e chamada para o YouTube.
  /home/user/venv_voz/bin/python tiktok_video03.py
"""
import json, os, re, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '.')
from som import Pista, estereo, pad, nota, hz, SR

R = '..'
TMP = f'{R}/render/tiktok_video03'; os.makedirs(TMP, exist_ok=True)
VIDEO = f'{R}/VIDEO_03/EXPORTACAO/E_SE_ACONTECER_VIDEO_03_youtube_1080p.mp4'
VOZ = f'{R}/VIDEO_03/AUDIO/video03_vozes_completas.wav'
SAIDA = f'{R}/VIDEO_03/EXPORTACAO/E_SE_ACONTECER_VIDEO_03_tiktok.mp4'
FOLGA_A, FOLGA_D = 0.06, 0.24

# falas escolhidas (índices da linha_tempo.json), na ordem do corte
SEL = (list(range(0, 13))                                   # gancho: a madrugada do dia 4 + aviso de simulação
       + [62, 63, 64, 65, 66, 67]                            # o asfalto: exaustão pelo calor
       + [75, 76, 90, 91, 92, 93, 95, 96, 97]                # a vó na feira, no sol das duas
       + [167, 168, 170]                                     # a Pipoca
       + [173, 174, 175, 176, 178, 179]                      # o gerador na garagem
       + [219, 220, 221, 222, 224, 225, 226, 227, 228, 232, 233, 234, 245, 247, 248, 249, 250]  # a madrugada
       + [265, 'chamada', 268, 269])                         # aviso final, chamada e a pergunta
NA_TELA = {'trezentos e dois': '302', 'cento e noventa e dois': '192', 'quarenta e quatro graus': '44 graus',
           'Setenta e nove anos': '79 anos', 'cinquenta graus': '50 graus', 'a quarenta graus': 'a 40 graus',
           'Oitenta degraus': '80 degraus', 'Quatro andares': '4 andares', 'cinco dias': '5 dias', 'Dois por cento': '2%'}
def na_tela(t):
    for a, b in NA_TELA.items(): t = t.replace(a, b)
    return t

def limpar_bordas(t, video, sr):
    """Tira das folgas (antes e depois da fala) qualquer pedaço de outro plano do vídeo longo,
    para não aparecer um 'flash' da cena vizinha no corte. A fala em si nunca é cortada."""
    r = subprocess.run(['ffmpeg', '-ss', f"{t['v0']:.3f}", '-t', f"{t['d']:.3f}", '-i', video, '-an',
                        '-vf', "scale=480:270,select='gt(scene,0.2)',showinfo", '-f', 'null', '-'], capture_output=True, text=True).stderr
    cortes = [float(x) for x in re.findall(r'pts_time:([\d.]+)', r)]
    f0, f1 = t['fala']; ini, fim = 0.0, t['d']
    for s in cortes:
        if s <= f0: ini = max(ini, s)
        elif s >= f1 - 0.03: fim = min(fim, s - 0.017); break
    if ini or fim < t['d']:
        t = dict(t, v0=t['v0'] + ini, d=fim - ini, aud=t['aud'][int(ini * sr):int(fim * sr)], fala=(f0 - ini, min(f1, fim) - ini))
    return t

L = json.load(open(f'{R}/projeto/video03/linha_tempo.json', encoding='utf-8'))
F = L['falas']
CART = {b['cap']: f"{b['dia']} · {b['temp']}" for b in L['blocos'] if b['tipo'] == 'cartela'}
voz, sr = sf.read(VOZ, dtype='float32'); assert sr == SR
cta, sr2 = sf.read(f'{R}/VIDEO_03/AUDIO/tiktok_video03_chamada.wav', dtype='float32'); assert sr2 == SR
cta_txt = json.load(open(f'{R}/VIDEO_03/AUDIO/tiktok_video03_chamada.json', encoding='utf-8'))

trechos, cap_ant, rot_ant = [], 0, None
for idx in SEL:
    if idx == 'chamada':  # imagem: a cidade à noite do encerramento; áudio: frase nova do narrador
        d = len(cta) / SR + 0.35
        trechos.append(dict(v0=F[266]['inicio'], d=d, texto=cta_txt[0]['texto'], rot=None, cta=True, fala=(0.0, cta_txt[0]['fim']),
                            aud=np.concatenate([cta, np.zeros((int(0.35 * SR), 2), np.float32)])))
        continue
    f = F[idx]
    rot = CART.get(f['cap']) if f['cap'] != cap_ant and f['cap'] in CART and f['cap'] != 10 else None
    cap_ant = f['cap']
    if rot == rot_ant: rot = None  # mesmo dia e temperatura do trecho anterior: não repete o rótulo
    elif rot: rot_ant = rot
    a, b = max(0.0, f['inicio'] - FOLGA_A), f['fim'] + FOLGA_D
    trechos.append(dict(v0=a, d=b - a, texto=f['texto'], rot=rot, aud=voz[int(a * SR):int(b * SR)], fala=(f['inicio'] - a, f['fim'] - a)))
trechos = [t if t.get('cta') else limpar_bordas(t, VIDEO, SR) for t in trechos]
DUR = sum(t['d'] for t in trechos)
print(f'{len(trechos)} trechos, {DUR:.1f}s', [t['rot'] for t in trechos if t['rot']])

# ---------- áudio: vozes coladas + trilha contínua (calor, tensão crescente) com ducking ----------
vz = np.concatenate([t['aud'] if t['aud'].ndim == 2 else estereo(t['aud']) for t in trechos])
sf.write(f'{TMP}/voz.wav', vz, SR, subtype='PCM_24')
mus = Pista(DUR + 1)
acordes = [[40, 47, 55], [36, 43, 52], [38, 45, 53], [35, 42, 50]]
seg, k, t = 8.0, 0, 0.0
fim_tenso = DUR - 30
while t < fim_tenso:
    mus.add(estereo(pad([hz(n) for n in acordes[k % 4]], seg + 2, 700 + 25 * k, 1.5, 2), 0, 0.8), t, 0.5); t += seg; k += 1
mus.add(estereo(pad([hz(n) for n in [52, 59, 64, 68, 71]], DUR - fim_tenso + 1, 1800, 3, 3), 0, 1), fim_tenso, 0.55)
mot, tt, k = [64, 67, 71, 69, 64, 72, 71, 67], 1.0, 0
while tt < DUR - 1:
    mus.add(estereo(nota(hz(mot[k % 8]), 2.6, 0.12), (k % 2) * 0.4 - 0.2, 0.3), tt); tt += 2.2; k += 1
mus.salvar(f'{TMP}/trilha.wav')

# ---------- vídeo: recortes do arquivo final, na ordem ----------
lista = []
for t in trechos:
    arq = f"{TMP}/v_{t['v0']:.3f}_{t['d']:.3f}.mp4"
    if not os.path.exists(arq):
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f"{t['v0']:.3f}", '-i', VIDEO, '-t', f"{t['d']:.3f}", '-an',
                        '-vf', 'fps=30', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', arq], check=True)
    lista.append(f"file '{os.path.abspath(arq)}'")
open(f'{TMP}/lista.txt', 'w').write('\n'.join(lista))
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'{TMP}/lista.txt', '-c', 'copy', f'{TMP}/seq.mp4'], check=True)

# ---------- legendas e textos (ASS, 1080x1920) ----------
def ts(s):
    h, m = int(s // 3600), int(s % 3600 // 60); return f'{h}:{m:02d}:{s % 60:05.2f}'

def pedacos(texto, maxc=24):
    """Quebra a frase em blocos curtos (estilo TikTok), sem deixar palavra sozinha."""
    pal, out, at = texto.split(), [], ''
    for w in pal:
        c = (at + ' ' + w).strip()
        if at and len(c) > maxc: out.append(at); at = w
        else: at = c
    out.append(at)
    if len(out) > 1 and len(out[-1].split()) == 1: a = out[-2].split(); out[-2] = ' '.join(a[:-1]); out[-1] = a[-1] + ' ' + out[-1]
    curtas = {'o', 'a', 'os', 'as', 'de', 'do', 'da', 'dos', 'das', 'e', 'em', 'no', 'na', 'um', 'uma', 'com', 'sem', 'que', 'para', 'por', 'se', 'ao', 'à'}
    for k in range(len(out) - 1):  # não terminar bloco em palavra curta: passa para o próximo
        a = out[k].split()
        while len(a) > 1 and a[-1].lower().strip(',') in curtas: out[k + 1] = a.pop() + ' ' + out[k + 1]
        out[k] = ' '.join(a)
    return [o for o in out if o]

ass = ["[Script Info]", "ScriptType: v4.00+", "PlayResX: 1080", "PlayResY: 1920", "WrapStyle: 0", "",
       "[V4+ Styles]",
       "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
       "Style: Leg,Inter Black,76,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,0,0,0,0,100,100,0,0,1,7,3,8,70,70,1310,1",
       "Style: Titulo,Inter Black,70,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,4,8,70,70,250,1",
       "Style: Selo,Inter Bold,34,&H00F2EFE9,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,2,0,1,0,2,8,70,70,505,1",
       "Style: Dia,Inter Black,52,&H00FFFFFF,&H00FFFFFF,&H002430C6,&H002430C6,0,0,0,0,100,100,1,0,3,14,0,7,40,70,668,1",
       "Style: Chamada,Inter Black,58,&H0065C8F2,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,6,3,8,70,70,1310,1",
       "Style: Canal,Inter Black,54,&H0065C8F2,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,1,0,1,5,3,2,70,70,170,1",
       "", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
ass.append(f"Dialogue: 1,{ts(0)},{ts(DUR)},Titulo,,0,0,0,,E SE O RIO CHEGASSE\\N{{\\c&H2430C6&}}A 50°C?")
ass.append(f"Dialogue: 1,{ts(0)},{ts(DUR)},Selo,,0,0,0,,{{\\c&H2430C6&}}●{{\\c&HE9EFF2&}} SIMULAÇÃO · CENÁRIO HIPOTÉTICO")
t0, t_cta = 0.0, None
for t in trechos:
    if t['rot']: ass.append(f"Dialogue: 2,{ts(t0 + 0.05)},{ts(t0 + min(3.2, t['d'] + 2))},Dia,,0,0,0,,{{\\fad(120,200)}} {t['rot']} ")
    if t.get('cta'): t_cta = t0
    a, b = t0 + t['fala'][0], t0 + t['fala'][1]
    ps = pedacos(na_tela(t['texto'])); tot = sum(len(p) for p in ps); x = a
    estilo = 'Chamada' if t.get('cta') else 'Leg'
    for p in ps:
        y = x + (b - a) * len(p) / tot
        ass.append(f"Dialogue: 3,{ts(x)},{ts(y + (0.12 if p is ps[-1] else 0))},{estilo},,0,0,0,,{{\\fscx92\\fscy92\\t(0,90,\\fscx100\\fscy100)}}{p.upper()}")
        x = y
    t0 += t['d']
ass.append(f"Dialogue: 2,{ts(t_cta)},{ts(DUR)},Canal,,0,0,0,,{{\\fad(200,0)}}▶ YOUTUBE: E SE ACONTECER?")
open(f'{TMP}/legendas.ass', 'w', encoding='utf-8').write('\n'.join(ass) + '\n')

# ---------- composição vertical + mix final ----------
filtro = (
    "[0:v]split=2[a][b];"
    "[a]scale=-2:1920,crop=1080:1920,boxblur=28:2,eq=brightness=-0.22:saturation=0.8[fundo];"
    "[b]scale=1080:608[frente];"
    "[fundo][frente]overlay=0:640,ass=" + f'{TMP}/legendas.ass' + ",format=yuv420p[v];"
    "[1:a]asplit=2[voz][sc];[2:a]volume=0.55[m];[m][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[duck];"
    "[voz][duck]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[aud]")
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{TMP}/seq.mp4', '-i', f'{TMP}/voz.wav', '-i', f'{TMP}/trilha.wav',
                '-filter_complex', filtro, '-map', '[v]', '-map', '[aud]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20',
                '-r', '30', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', '-shortest', SAIDA], check=True)
print('OK', SAIDA, f'{DUR:.1f}s')
