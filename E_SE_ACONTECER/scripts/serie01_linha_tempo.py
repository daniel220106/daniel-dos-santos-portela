"""Série 1: monta a linha do tempo (palavras, frases e blocos de legenda) a partir do alinhamento do ElevenLabs.
Uso: python3 serie01_linha_tempo.py 01   -> SERIE_01/PROJETO/parte01_linha_tempo.json"""
import json, re, sys
N = sys.argv[1] if len(sys.argv) > 1 else '01'
B = '../SERIE_01'
d = json.load(open(f'{B}/AUDIO/parte{N}_ts.json'))['alignment']
ch, ini, fim = d['characters'], d['character_start_times_seconds'], d['character_end_times_seconds']
palavras, frase, atual = [], 0, None
for i, c in enumerate(ch):
    if c == '\n':
        if atual: palavras.append(atual); atual = None
        frase += 1; continue
    if c == ' ':
        if atual: palavras.append(atual); atual = None
        continue
    if atual is None: atual = {'t': '', 'a': ini[i], 'b': fim[i], 'f': frase}
    atual['t'] += c; atual['b'] = fim[i]
if atual: palavras.append(atual)
palavras = [p for p in palavras if re.sub(r'[\W_]', '', p['t'])]
for p in palavras: p['t'] = p['t'].replace('...', '…')
# blocos de legenda: até 3 palavras, quebrando em pontuação e em troca de frase
blocos, cur = [], []
for i, p in enumerate(palavras):
    cur.append(i)
    prox = palavras[i + 1] if i + 1 < len(palavras) else None
    if len(cur) == 3 or re.search(r'[.,:?!…"]$', p['t']) or not prox or prox['f'] != p['f']:
        blocos.append(cur); cur = []
frases = []
for f in range(frase + 1):
    ws = [p for p in palavras if p['f'] == f]
    if ws: frases.append({'a': ws[0]['a'], 'b': ws[-1]['b']})
dur = round(fim[-1] + 3.0, 2)
json.dump({'palavras': palavras, 'blocos': blocos, 'frases': frases, 'duracao': dur, 'audio': f'SERIE_01/AUDIO/parte{N}_narracao_completa.mp3' if __import__('os').path.exists(f'{B}/AUDIO/parte{N}_narracao_completa.mp3') else f'SERIE_01/AUDIO/parte{N}_narracao.mp3'},
          open(f'{B}/PROJETO/parte{N}_linha_tempo.json', 'w'), ensure_ascii=False, indent=1)
print(len(palavras), 'palavras', len(blocos), 'blocos', len(frases), 'frases', dur, 's')
