"""Série 1: gera a narração (voz Will, ElevenLabs) com alinhamento por caractere.
Uso: python3 serie01_narracao.py 02  (lê SERIE_01/ROTEIRO/parteNN_falas.txt, uma frase por linha)
Grava SERIE_01/AUDIO/parteNN_narracao.mp3 e parteNN_ts.json. A chave vem do proxy da sessão (nunca do código)."""
import base64, json, subprocess, sys
N = sys.argv[1] if len(sys.argv) > 1 else '02'
B = '../SERIE_01'
texto = open(f'{B}/ROTEIRO/parte{N}_falas.txt').read().strip()
corpo = {'text': texto, 'model_id': 'eleven_multilingual_v2', 'language_code': 'pt',
         'voice_settings': {'stability': 0.45, 'similarity_boost': 0.8, 'style': 0.15, 'use_speaker_boost': True, 'speed': 1.1}}
VOZ = 'CstacWqMhJQlnfLPxRG4'  # Will Deep (biblioteca ElevenLabs)
r = subprocess.run(['curl', '-s', '-X', 'POST', f'https://api.elevenlabs.io/v1/text-to-speech/{VOZ}/with-timestamps?output_format=mp3_44100_128',
                    '-H', 'xi-api-key: proxy-injected', '-H', 'Content-Type: application/json', '-d', json.dumps(corpo)],
                   capture_output=True, text=True, check=True)
d = json.loads(r.stdout)
if 'audio_base64' not in d: sys.exit('ERRO ' + r.stdout[:400])
open(f'{B}/AUDIO/parte{N}_narracao.mp3', 'wb').write(base64.b64decode(d.pop('audio_base64')))
json.dump(d, open(f'{B}/AUDIO/parte{N}_ts.json', 'w'), ensure_ascii=False)
print('OK', len(texto), 'caracteres')
