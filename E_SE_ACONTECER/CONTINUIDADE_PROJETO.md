# CONTINUIDADE DO PROJETO: E SE ACONTECER?

Atualizado em 02/12/2026, no fim da sessão `session_0176vtWdHsDHoiEjZ5iFUeLW`.
Branch de trabalho: **`claude/dreamy-faraday-3yay8l`**, no repositório `daniel220106/daniel-dos-santos-portela`.
**Leia este arquivo e o `CLAUDE.md` antes de fazer qualquer coisa.**
**Para começar um chat novo, leia primeiro `COMECE_AQUI_NOVO_CHAT.md` (resumo de 05/12).**

> **SÉRIE 1 VERTICAL "O Caio do Marketplace" (03/12/2026): formato que está dando mais resultado.**
> - Formato: vertical 1080x1920, personagem fixo (Caio, Vó Cida, Dudu), narrador ElevenLabs "Will Deep" (`CstacWqMhJQlnfLPxRG4`, eleven_multilingual_v2, speed 1,1, mp3 128 kbps; plano Starter pago pelo usuário), legenda palavra por palavra, final com enquete "Comenta 1 ou 2" que decide a próxima parte.
> - A chave da ElevenLabs fica nos segredos de rede do ambiente (host api.elevenlabs.io, header xi-api-key); os scripts mandam `xi-api-key: proxy-injected`. Nunca ler `.env`.
> - Pipeline: `SERIE_01/ROTEIRO/parteNN_falas.txt` (uma frase por linha) → `scripts/serie01_narracao.py NN` → `serie01_linha_tempo.py NN` → cenas `projeto/serie01/cenasNN.js` + `parteNN.html` → `serie01_som.py NN` → `renderizar.js ... --largura 1080 --altura 1920` → mux em `SERIE_01/EXPORTACAO/`.
> - Parte 1 postada pelo usuário no Instagram novo (@vocedecide.historias._), TikTok e YouTube Shorts. Resultados informados em 03/12: Insta 869 views (conta nova), TikTok 122 views com 12% de curtidas, Shorts 1,1 mil (o melhor Short do canal). Venceu a opção 2 (escuta a dona Cida) nas três redes.
> - Parte 2 (03/12): IMEI/Celular Legal (Anatel, conferido) → IMPEDIDO; vitrola da dona Cida; IA diz até R$ 1.500; enquete "1 espera os R$ 1.500 / 2 aceita os R$ 200". Whisper ouve "IMEI" como "e-mail" (limitação do Whisper; a tela mostra IMEI escrito).
> - **05/12 — Pesquisa "Dia 1 ao Dia 100"** (`PESQUISA/2026-12-05_formato_dia1_dia100.md`): o usuário mostrou o canal Sobrevivente Palito (20 vídeos em 20 dias, 60–90 min, mediana 24 mil). Foram 26 canais e 3 períodos, com a conclusão: título-fórmula + mesma thumbnail + mesmo protagonista + vídeos longos + frequência alta.
>   - **Proposta do Vídeo 7 aguardando aprovação:** "Apocalipse Zumbi: Trancado num Atacadão do Dia 1 ao Dia 100", com o Juninho como protagonista fixo. Estrutura e prévia de thumbnail em `VIDEO_07/PROPOSTA/`. NÃO escrever o roteiro completo antes do "aprovado".
>   - ElevenLabs (consultado 05/12): Starter, 40 mil caracteres/mês, 6.983 usados, renova em 02/01/2027. Creator ~US$ 22 (~121 mil), Pro US$ 99 (~600 mil). Decisão de plano é do usuário.
>   - Também em 05/12: vídeo de status da Parte 3 (`SERIE_01/STATUS/`, cartela reaproveitável em `projeto/serie01/status_cartela.html?n=N`). A Parte 3 tem que ser postada pelo próprio usuário. O PC dele não estava conectado a esta sessão (Remote Control sem pastas).
> - **Parte 3 (04/12)**: enquete da Parte 2 deu 1 (esperar). Ideia dos comentários (900) → Caio anuncia a R$ 899; colecionador paga R$ 900; Cida dá 10% arredondado = R$ 100 → Caio com R$ 300. Gancho: caixa com videogame + 2 controles + 6 jogos por R$ 250 na feira; enquete "1 compra a caixa / 2 deixa pra lá". Export `SERIE_01/EXPORTACAO/E_SE_ACONTECER_SERIE_01_PARTE_03_vertical.mp4` (59,1 s, -14,2 LUFS, pico -2,3 dB, Whisper e quadros conferidos). Fontes: `ROTEIRO/parte03_falas.txt`, `projeto/serie01/cenas03.js`, `parte03.html`.
> - **Decisão (04/12)**: TikTok/Insta/Shorts seguem a série por enquete (Parte 4 depende do resultado da Parte 3). Os Shorts de capítulo do vídeo longo ficam só como chamada no YouTube.
> - Créditos ElevenLabs no ciclo atual (consulta de 03/12 pela API): 2.588 de 40.000, antes da narração do vídeo longo (~9 mil caracteres a mais depois disso).
> - **Vídeo longo do Caio (03/12): "Do R$ 100 a uma moto em 30 dias"**. Pesquisa em `PESQUISA/2026-12-03_caio_video_longo.md`; roteiro `SERIE_01/LONGO/ROTEIRO/roteiro_longo.txt` (14 capítulos; cap. 03 com versão v1 = esperar / v2 = aceitar; **a enquete da Parte 2 deu 1 (esperar), informado em 04/12 → a v1 é a oficial**).
>   - Pipeline: `serie01_longo_narracao.py` (mp3 por capítulo) → `serie01_longo_linha_tempo.py v1|v2 [--cap NN]` → `projeto/serie01/longo.html` (deitado = longo 1920x1080; em pé = Short 1080x1920) → `serie01_longo_som.py <linha_tempo.json>` → `renderizar.js` → mux. SRT: `serie01_longo_srt.py`. Thumb: `projeto/serie01/thumb_longo.html`.
>   - Entregas em `SERIE_01/LONGO/EXPORTACAO/`: v1 em 720p (no Git) e 1080p (só no ambiente, 217 MB, acima do limite do GitHub), SRT v1/v2, descrição v1/v2 com capítulos; `THUMBNAIL/thumb_longo_1280x720.png`; 8 Shorts em `EXPORTACAO/SHORTS/` (cap. 04, 05, 06, 07, 08, 09, 10, 12).
>   - Título escolhido: "Ele revendeu coisas usadas por 30 dias até comprar uma MOTO"; thumb "R$100 → R$5 MIL".
>   - Se a enquete der 2 (aceitar): renderizar a v2 (`linha_tempo_v2.json`, mix `narracao_v2_mix.wav` já prontos) e usar `descricao_v2.txt` e o SRT v2.

> **VÍDEO 6 PUBLICADO pelo usuário em 02/12/2026: https://youtu.be/Wvsj4cV6SJY ("E se o seu salário DOBRASSE por 30 dias?"). Pendências do usuário: subir o SRT no YouTube Studio e fixar comentário.**
>
> **ATUALIZAÇÃO (02/12, ~09h UTC): VÍDEO 6 REFEITO COM NARRADOR NOVO (15:28).**
> - Pedido do usuário: narrador de voz grossa que abre com "Você já imaginou se o seu salário dobrasse a cada dia?", anuncia "Dia um, Dia dois…" e fala mais (inclusive "o Juninho não contava que o melhor amigo ia contar tudo para a internet"). Escolha: opção 1, mais rápida.
> - Narrador do Vídeo 6: Chatterbox com `VOZES/referencias/ref_8655.wav` (CML-TTS, CC BY), velocidade 1,22, graves +3 dB (`"graves"` novo em `dialogo.py`/`regravar_fala.py`). Tom médio 105 Hz. Os outros vídeos continuam com Piper faber.
> - Versão anterior (narrador Piper) em `VIDEO_06/EXPORTACAO/versao_anterior/` e `VIDEO_06/AUDIO/versao_anterior/`.
> - Erro corrigido: `video06_som.py` usava a chave "No segundo dia" (virou "Dia dois") e travou; a 1ª exportação saiu com áudio velho. Refeito mix/exportação/auditoria.
> - Auditoria final: 928,4 s, sincronia 0,007 s, -14,3 LUFS, pico -1,3 dBFS, sem erros de decodificação, precisão 91,3%. Os 32 alertas são falsos (números em dígitos, "Tá, Vinho", "A paga", "Fui", "cortada?" de "Reunião…"). Tomadas novas conferidas (close do Tavinho, celular 1 milhão, rua à noite no "Dia um").

> **(SUBSTITUÍDO pela versão com narrador novo, acima) ATUALIZAÇÃO (02/12, ~03h UTC): VÍDEO 6 PRONTO E AUDITADO ("E se o seu salário DOBRASSE todo dia?", 15:04). Não publicado.**
> - Arquivos: `VIDEO_06/EXPORTACAO/E_SE_ACONTECER_VIDEO_06_youtube_1080p.mp4` (668 MB, fora do Git) e `_720p.mp4` (58 MB, no Git); thumbnail `VIDEO_06/EXPORTACAO/thumbnail/` ("R$ 26 BILHÕES", Dia 1 → Dia 18 → Dia 30); SRT `VIDEO_06/LEGENDAS/video06_pt-BR.srt`; descrição `VIDEO_06/EXPORTACAO/video06_descricao_youtube.txt`.
> - Elenco de cabeça redonda (aprovado: "Amei tudo os personagens"): Juninho, Dona Lurdes, Tavinho, Seu Moacir (+ vizinha, segurança, golpista, repórter). Desenho `projeto/video06/bonecos.js`, motor `atores06.js`, cenários `cenarios06.js`, direção `video06.js`.
> - Pipeline: `scripts/vozes_video06.sh` → `scripts/video06_final.sh`. Correção: a chave de fala (K) ignora aspas. 1ª auditoria: 6 falas reais regravadas (`scripts/video06_regravar.sh`); remix/exportação/auditoria com `scripts/video06_reexportar.sh`.
> - Auditoria final (`VIDEO_06/TESTES/auditoria_final/`): -14,2 LUFS, pico -1,3 dBFS, sincronia 0,013 s, sem erros de decodificação, precisão 91,4%. Os 34 alertas restantes são falsos: números em dígitos, "Apaga"→"A paga", "Foi" (com contexto o Whisper ouve "Foi"), "cortada?" de "Reunião…" e "A hamburgueria…" (ouvidas inteiras). 238 quadros revistos.
> - Escolha das vozes foi por tom (f0) e Whisper, sem ouvir: perguntar ao usuário se alguma não combina.

> **ATUALIZAÇÃO (01/12, ~08h UTC): VÍDEO 4 LONGO PRONTO E AUDITADO ("E se a internet acabasse", 15:28).**
> - `VIDEO_04/EXPORTACAO/E_SE_ACONTECER_VIDEO_04_youtube_1080p.mp4` (fora do Git) e `_720p.mp4` (47 MB, no Git); thumbnail em `VIDEO_04/EXPORTACAO/thumbnail/`; SRT `VIDEO_04/LEGENDAS/video04_pt-BR.srt`; descrição `VIDEO_04/EXPORTACAO/video04_descricao_youtube.txt`.
> - 1ª auditoria (`TESTES/auditoria_final1/`): 5 falas reais corrigidas (Sônia aparada com `scripts/aparar_cauda.py`; Tião, Valdir, homem e Nena regravados com `regravar_fala.py --ouvido_alvo/--encolher/--f0max`). Pipeline de reconstrução: `scripts/video04_refazer.sh`.
> - 2ª auditoria (`TESTES/auditoria_final/`): -14,4 LUFS, sincronia 0,011 s, precisão 96,2%. Os 21 alertas restantes são falsos (números em dígitos, "pro"→"para o", trilha sob a fala); os de Sônia "Cheguei!", Duda "Mãe!" e "Agora eu vejo mesmo" dão 100% na faixa só de vozes.
> - **Vídeo 5 (OVNI sobre o Rio):** roteiro, cenas e som prontos; vozes até o cap06, pausadas no cap07 (`scripts/vozes_video05.sh` retoma). Em espera: o usuário pediu formato novo com personagem novo de cabeça redonda (pesquisa em `PESQUISA/2026-12-01_canais_e_se.md`); proposta "E se o seu salário DOBRASSE todo dia?" aguardando aprovação.

> **ATUALIZAÇÃO (28/11, ~02h30 UTC): o VÍDEO 3 ESTÁ PRONTO E AUDITADO.**
> - Arquivos: `VIDEO_03/EXPORTACAO/E_SE_ACONTECER_VIDEO_03_youtube_1080p.mp4` (768 MB, fora do Git) e `E_SE_ACONTECER_VIDEO_03_720p.mp4` (55 MB, no Git). Duração 16:58, -14,6 LUFS, pico -1,3 dBFS, sincronia A/V 0,014 s, decodificação integral sem erros.
> - Thumbnail: `VIDEO_03/EXPORTACAO/thumbnail/E_SE_ACONTECER_VIDEO_03_thumbnail.jpg` ("SEM LUZ" + termômetro 50°C; gerada por `projeto/video03/thumb_video03.html`). Título: **50°C no Rio: 5 Dias Para Sobreviver** (/yt-package 100/100).
> - Legenda `VIDEO_03/LEGENDAS/video03_pt-BR.srt` (316 blocos); descrição `VIDEO_03/EXPORTACAO/video03_descricao_youtube.txt` (capítulos conferidos com a linha do tempo).
> - 1ª auditoria (`VIDEO_03/TESTES/auditoria_final/`): 3 falas do Caio com pronúncia ruim ("Dorme, vó.", "Claro, Seu Valdir. Suor.", "Ela tá bem?"). Regravadas com `scripts/regravar_fala.py` (cabe no mesmo espaço; a linha do tempo não muda), quadros das 3 falas re-renderizados para a boca acompanhar, áudio remixado. Versão anterior em `EXPORTACAO/versao_anterior/`.
> - 2ª auditoria (`VIDEO_03/TESTES/auditoria_final2/`): precisão 95,2%; os alertas restantes foram conferidos na faixa só de vozes e são falsos (números por extenso, nomes, trilha atrapalhando o tom). Os 270 quadros foram revistos: imagem bate com a fala.
> - **Publicado pelo usuário em 28/11** (canal @ESeAcontecer123; Vídeo 2 novo também publicado, o antigo ficou não listado).
> - **TikTok do Vídeo 3:** `VIDEO_03/EXPORTACAO/E_SE_ACONTECER_VIDEO_03_tiktok.mp4` (1080x1920, 2:44, -14,2 LUFS; Whisper 97,4% contra o roteiro; sem flashes de cena vizinha nos cortes), gerado por `scripts/tiktok_video03.py` (chamada: `VIDEO_03/ROTEIRO/tiktok_video03_chamada.txt`).
> - **Shorts do Vídeo 3 (29/11):** `VIDEO_03/EXPORTACAO/shorts/` (vó 50 s, Pipoca 24 s, gerador 38 s), gerados por `scripts/shorts_video03.py`; títulos e descrições em `PUBLICACAO_SHORTS.md`. Postar um por dia, com "Vídeo relacionado" → 50°C no Rio.
> - Thumbnail do Vídeo 3 corrigida (texto acima do selo de duração); o usuário precisa trocá-la no Studio.
> - **Vídeo 4 (30/11): Short "E se a internet acabasse para sempre?"** em `VIDEO_04/EXPORTACAO/` (1:06, mesma família do Vídeo 3). O usuário pediu ~5 vídeos até 07/12 (temas: aliens, Brasil de 1500, imortal, ouvir pensamentos…), parando se o uso semanal passar de 50%. Formato escolhido: Short vertical (é o que dá visualização). Pipeline do Short: `VIDEO_04/` + `projeto/video04/` + `scripts/video04_*.py`.
> - Pendências: título do Vídeo 1 longo demais; @ESeAcontecer123; Shorts dos Vídeos 1 e 2; análise do Analytics depois de ~7 dias.
> - Vídeo 2 / identidade no YouTube: o usuário está fazendo num chat do app Claude no PC, com `MENSAGEM_PARA_CHAT_DO_PC.md`. Os arquivos para baixar estão no GitHub (branch acima). Nada foi feito no YouTube por esta sessão.

---

## 1. Situação dos vídeos (sem misturar)

| | Vídeo 1 | Vídeo 2 | Vídeo 3 |
|---|---|---|---|
| Tema | Brasil 30 dias sem energia (apagão) | Enchente em São Paulo, 24 h para escapar | **NOVO vídeo**: onda de calor de 50 °C no Rio, 5 dias |
| Pastas | `exports/`, `projeto/video01/`, `roteiro/`, `legendas/` | `VIDEO_02/`, `projeto/video02/` | `VIDEO_03/`, `projeto/video03/` |
| Situação | **PUBLICADO** pelo usuário. O arquivo publicado ainda tem as cartelas antigas ("ÚLTIMO DIA", "EPISÓDIO 01") e a fala "próximo episódio do Último Dia". | **PRONTO PARA PUBLICAR**, com a identidade nova. Não se sabe se o usuário publicou a versão antiga. | **PRONTO E AUDITADO** (28/11), não publicado. |
| Arquivo final | `exports/E_SE_ACONTECER_VIDEO_01_youtube_1080p.mp4` (fora do Git) e `..._720p.mp4` (no Git) | `VIDEO_02/EXPORTACAO/E_SE_ACONTECER_VIDEO_02_youtube_1080p.mp4` (641 MB, **fora do Git**) e `E_SE_ACONTECER_VIDEO_02_720p.mp4` (74 MB, **no Git**) | — |
| Thumbnail | `exports/thumbnail/E_SE_ACONTECER_VIDEO_01_thumbnail.jpg` ("TUDO APAGOU") | `VIDEO_02/EXPORTACAO/thumbnail/E_SE_ACONTECER_VIDEO_02_thumbnail.jpg` | `VIDEO_03/EXPORTACAO/thumbnail/E_SE_ACONTECER_VIDEO_03_thumbnail.jpg` ("SEM LUZ") |
| Pacote de publicação | `exports/video01_descricao_youtube.txt` | `VIDEO_02/EXPORTACAO/PUBLICACAO_VIDEO_02.md` (título, descrição, hashtags, tags, configurações) | `scripts/video03_metadados.py` gera o SRT e a descrição depois das vozes |

O Vídeo 3 **não** é uma modificação do Vídeo 2. São projetos separados, cada um com suas pastas.

## 2. Identidade (resumo; a regra completa está no `CLAUDE.md`)

- O canal é **E SE ACONTECER?**. Nunca "ÚLTIMO DIA".
- Os vídeos são **Vídeo 1, 2, 3**. Nunca "episódio" nem "EP01".
- Capa e perfil novos: `assets/identidade/capa.png` (2560x1440) e `perfil.png` (800x800). As versões antigas estão em `assets/identidade/versao_anterior/`.
- Imagens da auditoria de identidade: `auditoria_identidade/`.
- A sessão foi renomeada para "E SE ACONTECER? — produção de vídeos do YouTube".

## 3. Vídeo 3: estado exato

**Roteiro final aprovado:** `VIDEO_03/ROTEIRO/cap00..cap10` (a cópia fiel está em `VIDEO_03/ROTEIRO_VERSOES/v2_final_aprovada/`; a 1ª versão está em `v1_primeira_versao/`).
- São 270 falas, com duração estimada de cerca de 17:00. O estimador `scripts/estimar_duracao.py` errou o Vídeo 2 por apenas 2 s.
- Correções obrigatórias já aplicadas e testadas:
  - continuidade: "três dias antes", "dois dias depois", "desde quinta";
  - golpe de calor: confusão mental → ligar 192 na hora e resfriar ao mesmo tempo; a pele pode estar seca ou suada; nada para beber a quem está confuso;
  - insulina: na prateleira e não na porta; sem contato com o gelo;
  - sem a "regra dos 7 segundos".
- Estudo das referências: `VIDEO_03/ESTUDO_REFERENCIAS.md`. Auditoria de retenção do roteiro: `VIDEO_03/AUDITORIA_RETENCAO.md`. Pesquisa: `pesquisa/2026-11-27_pesquisa_concorrentes.md`.

**Elenco de vozes:** `VIDEO_03/PROJETO/elenco_video03.json`. Referências CML-TTS (CC BY 4.0) em `VIDEO_03/VOZES/referencias/`.
- Narrador: Piper faber a 1,2x. Personagens: Chatterbox a 1,15x (Ademar 1,08x, Nena 1,12x).
- Trocas feitas depois da amostra:
  - Nena → ref 11995 (186 Hz; a anterior soava masculina);
  - Tião → ref 4067 (138 Hz);
  - feirante e homem → ref 5739.
- Amostras em `VIDEO_03/TESTES/*.mp3`.

**Geração das vozes (EM ANDAMENTO quando esta sessão terminou):**

| Trecho | Situação |
|---|---|
| cap00_abertura | OK, 27,3 s, 97,0% |
| cap01_o_asfalto | OK, 125,1 s, 96,5% |
| cap02_a_rede | OK, 107,2 s, 98,1% |
| cap03_cade_a_vo | OK, 79,6 s, 94,9% |
| cap04_a_reuniao | OK, 90,0 s, 97,8% |
| cap05_o_mar | gerando (16/29 às 21:45) |
| cap06 a cap10 | pendentes |

- **Comando:** `sh E_SE_ACONTECER/scripts/vozes_video03.sh`. O registro fica em `E_SE_ACONTECER/logs/video03_vozes.log`.
- **Cache por fala:** `VIDEO_03/AUDIO/cache_falas/*.npz`. Cada fala pronta fica salva e nunca é gerada de novo.
- **Salvamento automático:** `scripts/salvar_progresso_vozes.sh` grava no Git, a cada 10 min, o cache, os `.json` e o log, até aparecer `VOZES_COMPLETAS`. Os commits se chamam "Vídeo 3: progresso das vozes salvo automaticamente (N falas em cache)".
- Os `.wav` dos trechos **não** vão para o Git (são grandes). Eles são remontados a partir do cache em segundos.

**Como continuar numa sessão nova, sem repetir nada:**
1. `git fetch origin claude/dreamy-faraday-3yay8l && git checkout claude/dreamy-faraday-3yay8l && git pull`.
2. Veja se a sessão antiga ainda está gerando. Se o último commit "progresso das vozes salvo automaticamente" tiver **menos de 15 min**, ela ainda está viva: **não** inicie outra geração; espere e faça `git pull` de novo. Se `logs/video03_vozes.log` contiver `VOZES_COMPLETAS`, as vozes terminaram.
3. Se a geração parou no meio (sem commits novos há mais de 15 min e sem `VOZES_COMPLETAS`):
   - prepare o ambiente (seção 6);
   - rode `sh E_SE_ACONTECER/scripts/vozes_video03.sh`, que reaproveita o cache e só gera as falas que faltam;
   - mantenha o salvamento rodando: `nohup sh E_SE_ACONTECER/scripts/salvar_progresso_vozes.sh &`.
4. Se a sessão nova estiver num servidor novo, os `.wav` não existirão. O mesmo comando os remonta a partir do cache, sem gerar nada de novo.

## 4. Próximas ações do Vídeo 3, na ordem

1. Terminar as vozes. Depois, revisar o log: falas abaixo de 90% → escutar/transcrever e, se for erro real, refazer com `dialogo.py ... --refazer "texto exato"` (só troca se ficar melhor).
2. `python3 scripts/video03_linha_tempo.py` (linha do tempo real; sem `--provisoria`).
3. Rever os quadros com o tempo real (cerca de 5 por capítulo, mais as cartelas) e ajustar a direção em `projeto/video03/video03.js`. Os 75 quadros provisórios já foram revistos e cinco problemas corrigidos.
4. `cd scripts && ~/venv_voz/bin/python video03_som.py` (trilha, efeitos, fita da Lurdes, mix a -14 LUFS).
5. Renderizar sem legenda gravada: `cd scripts && node renderizar.js ../projeto/video03/video.html ../projeto/video03/linha_tempo.json ../render/video03_video_sem_legenda.mp4 --workers 4 --sem-legenda` (cerca de 25 min).
6. Juntar com o áudio e exportar em 1080p (crf 20, AAC 256k) e 720p (crf 27). Use os mesmos comandos do Vídeo 2: veja o histórico ou `VIDEO_02/EXPORTACAO`.
7. `python3 scripts/video03_metadados.py` (SRT e descrição; o script bloqueia "Último Dia" e "episódio").
8. **Auditoria obrigatória do arquivo final:** `~/venv_voz/bin/python scripts/auditoria_video.py <1080p.mp4> projeto/video03/linha_tempo.json VIDEO_03/PROJETO/elenco_video03.json VIDEO_03/LEGENDAS/video03_pt-BR.srt VIDEO_03/TESTES/auditoria_final`.
   - Ela faz a reprodução integral e confere telas pretas, silêncios, volume, cada fala (texto, voz e corte), as legendas e uma folha de contato com um quadro por fala.
   - Conferir a folha de contato fala por fala: a imagem tem de corresponder ao que é dito.
   - Corrigir tudo o que aparecer e só entregar depois disso.
9. Thumbnail do Vídeo 3, testada com a /yt-package. Título sugerido: "50°C no Rio: 5 Dias Para Sobreviver".
10. Commit e push. Entregar ao usuário o 720p, a thumbnail, o SRT e a descrição, com as limitações reais.

**Depois do Vídeo 3** (pedido do usuário; não interromper a produção para isso):
- thumbnail do Vídeo 1;
- confirmar a capa e o perfil, que já estão feitos;
- o Vídeo 1 com as cartelas novas só se o usuário for reenviar.

## 5. Problemas conhecidos e decisões pendentes

- **Arquivos 1080p dos Vídeos 1 e 2 fora do Git** (passam do limite). Numa sessão nova, ou se renderiza de novo a partir do projeto ou se usa o 720p, que está no Git.
- **Vídeo 1 publicado com a identidade antiga** nas cartelas e no áudio ("próximo episódio do Último Dia"). Decisão pendente do usuário: reenviar ou não. Corrigir exigiria renderizar de novo e regravar uma frase com `scripts/refazer_frase.py`.
- **YouTube:** as páginas de vídeo pedem "confirme que você não é um robô". Não contornar. O RSS (`youtube.com/feeds/videos.xml?channel_id=`) e as páginas de canal funcionam. Hosts liberados no ambiente: www.youtube.com, youtube.com, i.ytimg.com e Hugging Face.
- **Vozes femininas:** são poucas referências. Papéis pequenos dividem voz em capítulos diferentes (mulher e enfermeira = 7925; senhora e vizinha = 11995).
- A versão anterior do Vídeo 2 (com "ÚLTIMO DIA") está em `VIDEO_02/EXPORTACAO/versao_anterior/`.
- Backup da renomeação: tag local `backup-antes-identidade-e-se-acontecer` (só neste servidor) e `/home/user/backup_identidade_antiga/` (só neste servidor). A renomeação foi conferida (826/826 arquivos).

## 6. Preparar o ambiente numa sessão nova (só se o servidor for novo)

```
python3 -m venv ~/venv_voz
~/venv_voz/bin/pip install torch==2.6.0 torchaudio==2.6.0 chatterbox-tts==0.1.7 "setuptools<81" faster-whisper==1.2.1 piper-tts==1.8.0 librosa==0.11.0 soundfile pyarrow
# modelo Piper do narrador (o .json já está no Git em VIDEO_03/VOZES/piper/):
curl -L -o E_SE_ACONTECER/VIDEO_03/VOZES/piper/pt_BR-faber-medium.onnx https://huggingface.co/rhasspy/piper-voices/resolve/main/pt/pt_BR/faber/medium/pt_BR-faber-medium.onnx
cp E_SE_ACONTECER/VIDEO_03/VOZES/piper/pt_BR-faber-medium.onnx* E_SE_ACONTECER/VIDEO_02/VOZES/piper/   # se for usar o Vídeo 2
export HF_HUB_DISABLE_XET=1   # os modelos Chatterbox e Whisper baixam sozinhos do Hugging Face na 1ª execução
```

O Chromium e o Playwright já vêm instalados no servidor. Use `node`, a partir de `E_SE_ACONTECER/scripts`, para renderizar.
