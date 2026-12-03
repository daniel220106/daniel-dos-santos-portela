"""SRT do vídeo longo (CC do YouTube) a partir da linha do tempo.
Corta nas pontuações (frases de até ~84 caracteres, 2 linhas), sem sobrepor legendas.
Uso: python3 scripts/serie01_longo_srt.py SERIE_01/LONGO/PROJETO/linha_tempo_v1.json saida.srt"""
import json, sys, textwrap
L = json.load(open(sys.argv[1])); P = L['palavras']
def ts(t): t = max(0, t); ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000); return f'{h:02}:{m:02}:{s:02},{ms:03}'
grupos = []
for fi in range(len(L['frases'])):
    g = []
    for p in [p for p in P if p['f'] == fi]:
        g.append(p); n = len(' '.join(q['t'] for q in g))
        if (p['t'][-1] in '.!?' and n > 30) or (p['t'][-1] in ',:;' and n > 55) or n > 80: grupos.append(g); g = []
    if g:
        if grupos and grupos[-1][0]['f'] == fi and len(' '.join(q['t'] for q in grupos[-1] + g)) <= 84: grupos[-1] += g
        else: grupos.append(g)
# no máximo 2 linhas de 42: divide o grupo ao meio (de preferência numa vírgula) até caber
def cabe(g): return len(textwrap.wrap(' '.join(p['t'] for p in g), 42)) <= 2
ok = []
pilha = list(reversed(grupos))
while pilha:
    g = pilha.pop()
    if cabe(g) or len(g) < 2: ok.append(g); continue
    m = len(g) // 2; cands = [i for i in range(1, len(g)) if g[i - 1]['t'][-1] in ',.:;!?']
    if cands: m = min(cands, key=lambda i: abs(i - len(g) / 2))
    pilha += [g[m:], g[:m]]
grupos = ok
out = []
for k, g in enumerate(grupos):
    fim = g[-1]['b'] + 0.2
    if k + 1 < len(grupos): fim = min(fim, grupos[k + 1][0]['a'] - 0.02)
    out.append(f"{k + 1}\n{ts(g[0]['a'])} --> {ts(fim)}\n" + '\n'.join(textwrap.wrap(' '.join(p['t'] for p in g), 42)) + '\n')
open(sys.argv[2], 'w').write('\n'.join(out)); print(len(out), 'legendas')
