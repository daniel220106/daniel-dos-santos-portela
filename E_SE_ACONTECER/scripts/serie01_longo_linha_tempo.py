"""Vídeo longo do Caio: junta a narração dos capítulos numa linha do tempo única.
Uso: python3 serie01_longo_linha_tempo.py v1|v2            -> vídeo longo (cap. 03 na versão escolhida pela enquete)
     python3 serie01_longo_linha_tempo.py v1|v2 --cap 06    -> só um capítulo (para os Shorts)
Grava SERIE_01/LONGO/PROJETO/linha_tempo_v1|_v2|_capNN.json e AUDIO/narracao_….wav."""
import json, re, subprocess, sys, os
B = '../SERIE_01/LONGO'
V = sys.argv[1] if len(sys.argv) > 1 else 'v1'
SO = sys.argv[sys.argv.index('--cap') + 1] if '--cap' in sys.argv else None
CARTELA, RESPIRO, INICIO, FIM = 2.4, 0.5, 0.3, 4.0
if SO: CARTELA = 1.0   # Shorts: cartela curta para não atrasar o gancho
caps_info = []
for l in open(f'{B}/ROTEIRO/roteiro_longo.txt'):
    m = re.match(r'## CAP (\d+) \| ([^|]+) \| (.*)', l)
    if m: caps_info.append({'n': m[1], 'titulo': m[2].strip(), 'dia': m[3].strip()})
if SO: caps_info = [c for c in caps_info if c['n'] == SO]
palavras, frases, caps, blocos, pecas = [], [], [], [], []
t0 = INICIO
for ci, c in enumerate(caps_info):
    nome = f"cap{c['n']}" + (f'_{V}' if c['n'] == '03' else '')
    d = json.load(open(f'{B}/AUDIO/{nome}.json'))
    al = d['alignment']; ch, ini, fim = al['characters'], al['character_start_times_seconds'], al['character_end_times_seconds']
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{B}/AUDIO/{nome}.mp3'], capture_output=True, text=True).stdout)
    tem_cartela = c['n'] != '00'
    a_cap = t0; fala0 = t0 + (CARTELA if tem_cartela else 0)
    pecas.append((nome, fala0))
    fl, atual, f0 = 0, None, len(frases)
    loc = []
    for i, k in enumerate(ch):
        if k == '\n':
            if atual: loc.append(atual); atual = None
            fl += 1; continue
        if k == ' ':
            if atual: loc.append(atual); atual = None
            continue
        if atual is None: atual = {'t': '', 'a': fala0 + ini[i], 'b': fala0 + fim[i], 'fl': fl}
        atual['t'] += k; atual['b'] = fala0 + fim[i]
    if atual: loc.append(atual)
    loc = [p for p in loc if re.sub(r'[\W_]', '', p['t'])]
    for p in loc: p['t'] = p['t'].replace('...', '…'); p['f'] = f0 + p['fl']; p['cap'] = c['n']
    for j in range(fl + 1):
        ws = [p for p in loc if p['fl'] == j]
        if ws: frases.append({'a': ws[0]['a'], 'b': ws[-1]['b'], 'cap': c['n'], 'i': j})
    base = len(palavras); palavras += loc
    cur = []
    for i, p in enumerate(loc):
        cur.append(base + i); prox = loc[i + 1] if i + 1 < len(loc) else None
        if len(cur) == 3 or re.search(r'[.,:?!…"]$', p['t']) or not prox or prox['fl'] != p['fl']: blocos.append(cur); cur = []
    t0 = fala0 + dur + RESPIRO
    caps.append({**c, 'a': a_cap, 'fala': fala0, 'b': t0, 'cartela': tem_cartela})
dur_total = round(t0 + FIM - RESPIRO, 2)
suf = f'_cap{SO}' if SO else f'_{V}'   # vídeo longo: um arquivo por versão da enquete
# narração montada (mono 48 kHz) com os silêncios das cartelas
os.makedirs(f'{B}/PROJETO', exist_ok=True)
saida = f'{B}/AUDIO/narracao{suf}.wav'
ent, filt = [], []
for i, (nome, ini_) in enumerate(pecas):
    ent += ['-i', f'{B}/AUDIO/{nome}.mp3']; filt.append(f'[{i}:a]aresample=48000,adelay={int(ini_ * 1000)}:all=1[a{i}]')
filt.append(''.join(f'[a{i}]' for i in range(len(pecas))) + f'amix=inputs={len(pecas)}:normalize=0,apad,atrim=0:{dur_total}[o]')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ent, '-filter_complex', ';'.join(filt), '-map', '[o]', '-ac', '1', saida], check=True)
json.dump({'palavras': palavras, 'blocos': blocos, 'frases': frases, 'caps': caps, 'duracao': dur_total, 'versao': V,
           'audio': f'SERIE_01/LONGO/AUDIO/narracao{suf}.wav'}, open(f'{B}/PROJETO/linha_tempo{suf}.json', 'w'), ensure_ascii=False, indent=1)
print(len(palavras), 'palavras', len(frases), 'frases', len(caps), 'capítulos', dur_total, 's')
