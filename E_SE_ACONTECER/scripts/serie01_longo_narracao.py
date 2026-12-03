"""Vídeo longo do Caio: gera a narração por capítulo (voz Will, ElevenLabs) com alinhamento por caractere.
Uso: python3 serie01_longo_narracao.py            (gera só o que falta; não regrava o que já existe)
Lê SERIE_01/LONGO/ROTEIRO/roteiro_longo.txt. Grava SERIE_01/LONGO/AUDIO/capNN[_vX].mp3 + .json.
O capítulo 03 (vitrola) tem duas versões, v1 (espera) e v2 (aceita): a enquete decide qual entra no vídeo.
A chave vem do proxy da sessão (header placeholder), nunca do código."""
import base64, json, os, re, subprocess, sys
B = '../SERIE_01/LONGO'
VOZ = 'CstacWqMhJQlnfLPxRG4'  # Will Deep
AJ = {'stability': 0.45, 'similarity_boost': 0.8, 'style': 0.15, 'use_speaker_boost': True, 'speed': 1.1}

def capitulos():
    caps, cur = [], None
    for l in open(f'{B}/ROTEIRO/roteiro_longo.txt'):
        l = l.rstrip('\n')
        m = re.match(r'## CAP (\d+) \| ([^|]+) \| (.*)', l)
        if m: cur = {'n': m[1], 'titulo': m[2].strip(), 'dia': m[3].strip(), 'comum': [], 'v1': [], 'v2': [], 'modo': 'comum'}; caps.append(cur); continue
        if cur is None: continue
        if l.startswith('# [VERSÃO 1'): cur['modo'] = 'v1'; continue
        if l.startswith('# [VERSÃO 2'): cur['modo'] = 'v2'; continue
        if l.startswith('# ') and cur['modo'] in ('v1', 'v2'): cur[cur['modo']].append(l[2:].strip()); continue
        if l.strip() and not l.startswith('#'): cur['comum'].append(l.strip())
    return caps

def gerar(nome, linhas, anterior):
    mp3, js = f'{B}/AUDIO/{nome}.mp3', f'{B}/AUDIO/{nome}.json'
    if os.path.exists(mp3) and os.path.exists(js): print('já existe', nome); return
    corpo = {'text': '\n'.join(linhas), 'model_id': 'eleven_multilingual_v2', 'language_code': 'pt', 'voice_settings': AJ}
    if anterior: corpo['previous_text'] = anterior
    r = subprocess.run(['curl', '-s', '-X', 'POST', f'https://api.elevenlabs.io/v1/text-to-speech/{VOZ}/with-timestamps?output_format=mp3_44100_128',
                        '-H', 'xi-api-key: proxy-injected', '-H', 'Content-Type: application/json', '-d', json.dumps(corpo)], capture_output=True, text=True, check=True)
    d = json.loads(r.stdout)
    if 'audio_base64' not in d: sys.exit(f'ERRO {nome}: ' + r.stdout[:300])
    open(mp3, 'wb').write(base64.b64decode(d.pop('audio_base64')))
    d['linhas'] = linhas; json.dump(d, open(js, 'w'), ensure_ascii=False)
    print('OK', nome, sum(len(x) for x in linhas), 'caracteres')

os.makedirs(f'{B}/AUDIO', exist_ok=True)
anterior = ''
for c in capitulos():
    if c['v1']:
        for v in ('v1', 'v2'): gerar(f"cap{c['n']}_{v}", c['comum'] + c[v], anterior)
        anterior = ''
    else:
        gerar(f"cap{c['n']}", c['comum'], anterior); anterior = c['comum'][-1]
