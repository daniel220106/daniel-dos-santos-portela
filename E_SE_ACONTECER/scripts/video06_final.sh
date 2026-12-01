#!/bin/bash
# Vídeo 6: espera as vozes, monta a linha do tempo, renderiza, mixa, exporta, gera legenda/descrição e audita o arquivo final.
set -e; cd "$(dirname "$0")"
until grep -q VOZES_COMPLETAS ../logs/vozes_video06.log; do sleep 60; done
python3 video06_linha_tempo.py
rm -rf ../render/video06_video_sem_legenda.mp4_quadros
node renderizar.js ../projeto/video06/video.html ../projeto/video06/linha_tempo.json ../render/video06_video_sem_legenda.mp4 --workers 4 --sem-legenda | tail -1
/home/user/venv_voz/bin/python video06_som.py | tail -1
cd ..; E=VIDEO_06/EXPORTACAO; V=render/video06_video_sem_legenda.mp4; A=VIDEO_06/AUDIO/video06_mix_final.wav
ffmpeg -y -loglevel error -i $V -i $A -map 0:v -map 1:a -c:v libx264 -preset fast -crf 19 -pix_fmt yuv420p -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart $E/E_SE_ACONTECER_VIDEO_06_youtube_1080p.mp4
ffmpeg -y -loglevel error -i $V -i $A -map 0:v -map 1:a -vf scale=1280:720:flags=lanczos -c:v libx264 -preset fast -crf 26 -pix_fmt yuv420p -c:a aac -b:a 128k -ar 48000 -shortest -movflags +faststart $E/E_SE_ACONTECER_VIDEO_06_720p.mp4
python3 scripts/video06_metadados.py | tail -1
echo EXPORTADO
HF_HUB_DISABLE_XET=1 /home/user/venv_voz/bin/python scripts/auditoria_video.py $E/E_SE_ACONTECER_VIDEO_06_youtube_1080p.mp4 projeto/video06/linha_tempo.json VIDEO_06/PROJETO/elenco_video06.json VIDEO_06/LEGENDAS/video06_pt-BR.srt VIDEO_06/TESTES/auditoria_final 2>&1 | grep -E "^PROBLEMA|^FIM"
echo PIPELINE_FIM
