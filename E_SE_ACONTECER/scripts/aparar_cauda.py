#!/usr/bin/env python3
"""Corta o fim de uma fala já montada logo depois da última palavra esperada (para quando a voz inventa palavras no fim).
Não muda a linha do tempo: a fala só fica mais curta. Atualiza capNN.wav, capNN.json (fim/boca), cache e verificação.
Uso: ~/venv_voz/bin/python aparar_cauda.py VIDEO_04/AUDIO/cap05_hospital_no_papel "Bem-vindo ao mundo, meu filho." filho"""
import sys, os, json, hashlib, numpy as np, soundfile as sf, librosa
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from dialogo import WhisperModel, semelhanca, SR_OUT
cap, texto, ultima = sys.argv[1:4]
F = json.load(open(cap + '.json', encoding='utf-8')); k = next(i for i, f in enumerate(F) if f['texto'] == texto); f = F[k]
y, sr = sf.read(cap + '.wav', dtype='float32'); i0, i1 = int(f['inicio'] * sr), int(f['fim'] * sr)
seg = y[i0:i1].mean(1) if y.ndim == 2 else y[i0:i1]
wm = WhisperModel('medium', device='cpu', compute_type='int8')
pal = [w for s in wm.transcribe(librosa.resample(seg, orig_sr=sr, target_sr=16000), language='pt', beam_size=5, word_timestamps=True)[0] for w in s.words]
print('palavras:', [(w.word.strip(), round(w.start, 2), round(w.end, 2)) for w in pal])
alvo = next(w for w in pal if ultima.lower() in w.word.lower())
corte = min(len(seg), int((alvo.end + 0.08) * sr)); fade = int(0.05 * sr)
novo = y[i0:i0 + corte].copy(); novo[-fade:] *= np.linspace(1, 0, fade)[:, None] if novo.ndim == 2 else np.linspace(1, 0, fade)
y[i0:i1] = 0; y[i0:i0 + corte] = novo
m = novo.mean(1) if novo.ndim == 2 else novo
o = ' '.join(s.text for s in wm.transcribe(librosa.resample(m, orig_sr=sr, target_sr=16000), language='pt', beam_size=5)[0]).strip(); sem = semelhanca(texto, o)
print(f'depois do corte: {sem:.0%} "{o}" ({corte/sr:.2f}s; antes {(i1-i0)/sr:.2f}s)')
if sem < 0.95: sys.exit('corte não ficou bom; nada foi gravado')
sf.write(cap + '.wav', y, sr, subtype=sf.info(cap + '.wav').subtype)
F[k]['fim'] = round(f['inicio'] + corte / sr, 3)
n = SR_OUT // 30; env = np.sqrt(np.mean(m[:len(m) // n * n].reshape(-1, n) ** 2, axis=1)); F[k]['boca'] = [round(float(x), 2) for x in np.clip(env / (env.max() + 1e-9), 0, 1)]
json.dump(F, open(cap + '.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
V = json.load(open(cap + '_verificacao.json', encoding='utf-8'))
for v in V:
    if v['texto'] == texto: v['ouvido'], v['semelhanca'] = o, round(sem, 3)
json.dump(V, open(cap + '_verificacao.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('OK aparada')
