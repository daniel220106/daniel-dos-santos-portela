#!/bin/bash
# Vídeo 4: depois das regravações — renderiza de novo (bocas), mixa, exporta e audita o arquivo final.
set -e; cd "$(dirname "$0")"
rm -rf ../render/video04_video_sem_legenda.mp4_quadros
node renderizar.js ../projeto/video04/video.html ../projeto/video04/linha_tempo.json ../render/video04_video_sem_legenda.mp4 --workers 4 --sem-legenda | tail -1
/home/user/venv_voz/bin/python video04_som.py | tail -1
cd ..; E=VIDEO_04/EXPORTACAO; V=render/video04_video_sem_legenda.mp4; A=VIDEO_04/AUDIO/video04_mix_final.wav
ffmpeg -y -loglevel error -i $V -i $A -map 0:v -map 1:a -c:v libx264 -preset fast -crf 19 -pix_fmt yuv420p -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart $E/E_SE_ACONTECER_VIDEO_04_youtube_1080p.mp4
ffmpeg -y -loglevel error -i $V -i $A -map 0:v -map 1:a -vf scale=1280:720:flags=lanczos -c:v libx264 -preset fast -crf 26 -pix_fmt yuv420p -c:a aac -b:a 128k -ar 48000 -shortest -movflags +faststart $E/E_SE_ACONTECER_VIDEO_04_720p.mp4
python3 scripts/video04_metadados.py | tail -1
echo EXPORTADO
HF_HUB_DISABLE_XET=1 /home/user/venv_voz/bin/python scripts/auditoria_video.py $E/E_SE_ACONTECER_VIDEO_04_youtube_1080p.mp4 projeto/video04/linha_tempo.json VIDEO_03/PROJETO/elenco_video03.json VIDEO_04/LEGENDAS/video04_pt-BR.srt VIDEO_04/TESTES/auditoria_final 2>&1 | grep -E "^PROBLEMA|^FIM"
echo PIPELINE_FIM
