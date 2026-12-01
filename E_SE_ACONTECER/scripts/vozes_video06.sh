#!/bin/bash
# Gera as vozes do Vídeo 6 capítulo por capítulo (pula o que já tem .json) e salva o cache no Git a cada capítulo.
cd "$(dirname "$0")"
export HF_HUB_DISABLE_XET=1
for r in ../VIDEO_06/ROTEIRO/cap*.txt; do
  n=$(basename "$r" .txt); [ -f "../VIDEO_06/AUDIO/$n.json" ] && { echo "pula $n"; continue; }
  echo "=== $n $(date +%H:%M)"
  /home/user/venv_voz/bin/python dialogo.py "$r" "../VIDEO_06/AUDIO/$n.wav" --elenco ../VIDEO_06/PROJETO/elenco_video06.json 2>&1 | grep -E "^\[|^OK|rror"
  (cd .. && git add -f VIDEO_06/AUDIO/cache_falas VIDEO_06/AUDIO/$n.json VIDEO_06/AUDIO/${n}_verificacao.json 2>/dev/null && git commit -qm "Vídeo 6: vozes de $n (salvo automaticamente)" && (git push -q origin claude/dreamy-faraday-3yay8l 2>/dev/null || (git fetch -q origin claude/dreamy-faraday-3yay8l && git merge -q --no-edit FETCH_HEAD && git push -q origin claude/dreamy-faraday-3yay8l))) >/dev/null 2>&1
done
echo VOZES_COMPLETAS
