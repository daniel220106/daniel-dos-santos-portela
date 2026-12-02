#!/bin/bash
# Vídeo 6: regrava as falas apontadas pela auditoria final (mesma linha do tempo) e refaz som + exportação + auditoria.
cd "$(dirname "$0")/.."
export HF_HUB_DISABLE_XET=1; PY=/home/user/venv_voz/bin/python
R() { $PY scripts/regravar_fala.py VIDEO_06/AUDIO/$1 "$2" --ouvido_alvo "$3" --elenco VIDEO_06/PROJETO/elenco_video06.json --roteiro_dir VIDEO_06/ROTEIRO --tentativas 10 --encolher 1.15 ${4:-} 2>&1 | grep -v Warning | tail -2; }
R cap10_a_escolha "E amanhã seriam cento e sete!" "E amanhã seriam 107!"
R cap00_abertura "E amanhã seriam cento e sete!" "E amanhã seriam 107!"
R cap02_a_matematica "Oitocentos reais? De onde, Juninho?" "800 reais? De onde, Juninho?"
R cap09_o_que_fazer "A hamburgueria. Ainda tá de pé?" "A hamburgueria, ainda tá de pé?"
R cap09_o_que_fazer "Tavinho." "Tavinho." "--f0max 170"
R cap09_o_que_fazer "Foi." "Foi."
echo REGRAVADO
$PY scripts/video06_som.py | tail -1
E=VIDEO_06/EXPORTACAO; V=render/video06_video_sem_legenda.mp4; A=VIDEO_06/AUDIO/video06_mix_final.wav
ffmpeg -y -loglevel error -i $V -i $A -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart $E/E_SE_ACONTECER_VIDEO_06_youtube_1080p.mp4
ffmpeg -y -loglevel error -i $V -i $A -map 0:v -map 1:a -vf scale=1280:720:flags=lanczos -c:v libx264 -preset fast -crf 26 -pix_fmt yuv420p -c:a aac -b:a 128k -ar 48000 -shortest -movflags +faststart $E/E_SE_ACONTECER_VIDEO_06_720p.mp4
echo EXPORTADO
$PY scripts/auditoria_video.py $E/E_SE_ACONTECER_VIDEO_06_youtube_1080p.mp4 projeto/video06/linha_tempo.json VIDEO_06/PROJETO/elenco_video06.json VIDEO_06/LEGENDAS/video06_pt-BR.srt VIDEO_06/TESTES/auditoria_final 2>&1 | grep -E "^PROBLEMA|^FIM"
echo PIPELINE_FIM
