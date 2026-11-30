#!/usr/bin/env python3
"""Vídeo 4 (Short vertical 9:16): junta a animação 16:9 renderizada, a voz, uma trilha nova, legendas grandes,
o gancho escrito no topo, o selo SIMULAÇÃO e a chamada para seguir o canal.
  cd scripts && node renderizar.js ../projeto/video04/short.html ../projeto/video04/short_linha_tempo.json ../render/video04_short_sem_legenda.mp4 --workers 4 --sem-legenda
  /home/user/venv_voz/bin/python video04_short.py
"""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '.')
from som import Pista, estereo, pad, nota, hz, SR

R = '..'
TMP = f'{R}/render/video04_short'; os.makedirs(TMP, exist_ok=True)
VIDEO = f'{R}/render/video04_short_sem_legenda.mp4'
SAIDA = f'{R}/VIDEO_04/EXPORTACAO/E_SE_ACONTECER_VIDEO_04_short.mp4'
G1, G2 = 'E SE A INTERNET', 'ACABASSE PARA SEMPRE?'
NA_TELA = {'quatro gê': '4G', 'setenta anos': '70 anos', 'nove da manhã': '9 da manhã', 'às sete': 'às 7', 'terceiro dia': '3º dia'}
L = json.load(open(f'{R}/projeto/video04/short_linha_tempo.json', encoding='utf-8')); DUR = L['duracao']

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

def na_tela(t):
    for a, b in NA_TELA.items(): t = t.replace(a, b)
    return t

# voz no lugar certo
vz = np.zeros((int((DUR + 0.5) * SR), 2), np.float32)
for a in L['audios']:
    y, sr = sf.read(f"{R}/{a['arq']}", dtype='float32'); assert sr == SR
    y = y if y.ndim == 2 else estereo(y); i = int(a['inicio'] * SR); vz[i:i + len(y)] += y[:len(vz) - i]
sf.write(f'{TMP}/voz.wav', vz[:int(DUR * SR)], SR, subtype='PCM_24')
# trilha: suspense digital (pulso grave + notas agudas espaçadas), sobe no fim
mus = Pista(DUR + 1); ac = [[38, 45, 53], [41, 48, 56], [36, 43, 51], [40, 47, 55]]; t, k = 0.0, 0
while t < DUR:
    mus.add(estereo(pad([hz(n) for n in ac[k % 4]], 10, 800 + 30 * k, 1.5, 2), 0, 0.8), t, 0.5); t += 8.0; k += 1
mot, tt, k = [74, 77, 81, 79, 74, 84, 81, 77], 0.4, 0
while tt < DUR - 1:
    mus.add(estereo(nota(hz(mot[k % 8]), 1.8, 0.09), (k % 2) * 0.5 - 0.25, 0.3), tt); tt += 1.6; k += 1
mus.salvar(f'{TMP}/trilha.wav')

ass = ["[Script Info]", "ScriptType: v4.00+", "PlayResX: 1080", "PlayResY: 1920", "WrapStyle: 0", "", "[V4+ Styles]",
       "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
       "Style: Leg,Inter Black,76,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,0,0,0,0,100,100,0,0,1,7,3,8,70,70,1310,1",
       "Style: Titulo,Inter Black,74,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,4,8,60,60,240,1",
       "Style: Selo,Inter Bold,34,&H00F2EFE9,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,2,0,1,0,2,8,70,70,505,1",
       "Style: Canal,Inter Black,54,&H0065C8F2,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,1,0,1,5,3,2,70,70,170,1",
       "", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
ass.append(f"Dialogue: 1,{ts(0)},{ts(DUR)},Titulo,,0,0,0,,{G1}\\N{{\\c&H2430C6&}}{G2}")
ass.append(f"Dialogue: 1,{ts(0)},{ts(DUR)},Selo,,0,0,0,,{{\\c&H2430C6&}}●{{\\c&HE9EFF2&}} SIMULAÇÃO · CENÁRIO HIPOTÉTICO")
for f in L['falas']:
    a, b = f['inicio'], f['fim']; ps = pedacos(na_tela(f['texto'])); tot = sum(len(p) for p in ps); x = a
    for p in ps:
        y = x + (b - a) * len(p) / tot
        ass.append(f"Dialogue: 3,{ts(x)},{ts(y + (0.12 if p is ps[-1] else 0))},Leg,,0,0,0,,{{\\fscx92\\fscy92\\t(0,90,\\fscx100\\fscy100)}}{p.upper()}")
        x = y
ass.append(f"Dialogue: 2,{ts(max(0, DUR - 5))},{ts(DUR)},Canal,,0,0,0,,{{\\fad(200,0)}}▶ SEGUE O CANAL PRA MAIS\\N{{\\c&HFFFFFF&}}E SE ACONTECER?")
open(f'{TMP}/legendas.ass', 'w', encoding='utf-8').write('\n'.join(ass) + '\n')
filtro = ("[0:v]split=2[a][b];[a]scale=-2:1920,crop=1080:1920,boxblur=28:2,eq=brightness=-0.22:saturation=0.8[fundo];"
          "[b]scale=1080:608[frente];[fundo][frente]overlay=0:640,ass=" + f'{TMP}/legendas.ass' + ",format=yuv420p[v];"
          "[1:a]asplit=2[voz][sc];[2:a]volume=0.5[m];[m][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[duck];"
          "[voz][duck]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[aud]")
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', VIDEO, '-i', f'{TMP}/voz.wav', '-i', f'{TMP}/trilha.wav',
                '-filter_complex', filtro, '-map', '[v]', '-map', '[aud]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20',
                '-r', '30', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', '-shortest', SAIDA], check=True)
print('OK', SAIDA, f'{DUR:.1f}s')
