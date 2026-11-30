#!/usr/bin/env python3
"""Linha do tempo do Vídeo 4 (Short, um trecho só): lê VIDEO_04/AUDIO/short_internet.json e grava projeto/video04/short_linha_tempo.json."""
import json, os
B = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
ENTRA, SAI = 0.35, 1.6
F = json.load(open(f'{B}/VIDEO_04/AUDIO/short_internet.json', encoding='utf-8'))
falas = [{**f, 'cap': 0, 'k': k, 'inicio': round(f['inicio'] + ENTRA, 3), 'fim': round(f['fim'] + ENTRA, 3)} for k, f in enumerate(F)]
dur = round(falas[-1]['fim'] + SAI, 3)
L = {'video': 'video04', 'duracao': dur, 'blocos': [{'tipo': 'cap', 'cap': 0, 'a': 0.0, 'b': dur}], 'falas': falas,
     'audios': [{'arq': 'VIDEO_04/AUDIO/short_internet.wav', 'inicio': ENTRA}]}
json.dump(L, open(f'{B}/projeto/video04/short_linha_tempo.json', 'w', encoding='utf-8'), ensure_ascii=False)
print(f'duração {dur:.1f}s, {len(falas)} falas')
