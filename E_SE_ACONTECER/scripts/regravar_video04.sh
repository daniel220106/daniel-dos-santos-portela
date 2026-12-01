#!/bin/bash
# Regrava as 5 falas do Vídeo 4 apontadas na auditoria final (sem mudar a linha do tempo).
cd "$(dirname "$0")/.."
export HF_HUB_DISABLE_XET=1
R() { /home/user/venv_voz/bin/python scripts/regravar_fala.py "VIDEO_04/AUDIO/$1" "$2" --roteiro_dir VIDEO_04/ROTEIRO --tentativas 12 2>&1 | grep -vi warn | tail -3; }
R cap05_hospital_no_papel "Bem-vindo ao mundo, meu filho."
R cap09_o_golpe "Pro senhor, trezentos."
R cap08_cade_a_duda "Que amigas?"
R cap09_o_golpe "Internet? Funciona mesmo?"
R cap04_a_reuniao "Eu tenho a minha caderneta. Desde mil novecentos e oitenta e nove."
echo REGRAVACAO_FIM
