# COMECE AQUI: resumo para um chat novo (atualizado em 05/12/2026)

**Para o usuário: como abrir o chat novo**
1. Abra uma sessão nova no repositório `daniel220106/daniel-dos-santos-portela` e escolha a **branch `claude/dreamy-faraday-3yay8l`**. Todo o trabalho está nela; não existe `main` com estes arquivos.
2. Cole esta primeira mensagem:

```
Leia E_SE_ACONTECER/COMECE_AQUI_NOVO_CHAT.md, depois E_SE_ACONTECER/CLAUDE.md
e E_SE_ACONTECER/CONTINUIDADE_PROJETO.md, e continue de onde paramos.
Trabalhe e faça push na branch claude/dreamy-faraday-3yay8l.
```

---

## Regras que não mudam

- **Nome do canal:** sempre **E SE ACONTECER?**, nunca "ÚLTIMO DIA".
- **Numeração:** "Vídeo 1, 2…" (nunca "episódio"/"EP"). Na série vertical, "Parte 1, 2…".
- **Simulação:** selo SIMULAÇÃO sempre na tela e aviso de ficção na abertura, no fim e na descrição.
- **Nada externo sem pedido:** nada de PR, postagem ou compra sem pedido explícito. **O usuário posta tudo sozinho.**
- **Custos e licenças:**
  - Sem serviço pago como dependência obrigatória. O usuário paga o ElevenLabs Starter por conta própria.
  - Sem música protegida.
  - Nunca burlar licença ou autenticação.
- **Segredos:**
  - Nunca aceitar chave colada no chat e nunca abrir `.env`.
  - A chave do ElevenLabs está nos segredos de rede do ambiente (host api.elevenlabs.io, header `xi-api-key`). Os scripts mandam `xi-api-key: proxy-injected`.
- **Honestidade:**
  - Só dizer "pronto" depois de verificar o arquivo final: ffprobe, decodificação completa, -14 LUFS, Whisper e folha de quadros.
  - Nunca inventar números nem resultados.
- **Voz:** narrador "Will Deep" `CstacWqMhJQlnfLPxRG4`, eleven_multilingual_v2, speed 1,1. Não clonar voz de outro criador.
- **Roteiro novo:** não começar o roteiro completo de um vídeo novo sem o "aprovado" do usuário.
- **Commits:** terminam com as linhas Co-Authored-By / Claude-Session. Deixar a árvore limpa (o hook de parada exige).

## Onde está cada coisa

- **Estado detalhado de tudo:** `CONTINUIDADE_PROJETO.md`.
- **Série vertical do Caio** (`SERIE_01/`):
  - Partes 1, 2 e 3 prontas em `SERIE_01/EXPORTACAO/`.
  - Pipeline:
    1. `ROTEIRO/parteNN_falas.txt`
    2. `scripts/serie01_narracao.py NN`
    3. `serie01_linha_tempo.py NN`
    4. `projeto/serie01/cenasNN.js` + `parteNN.html`
    5. `serie01_som.py NN`
    6. `scripts/renderizar.js` (1080x1920)
    7. mux: codificar o áudio à parte (lowpass 15k + alimiter 0,74, AAC 192k) e juntar com `-c copy`
- **Vídeo longo do Caio** ("Do R$ 100 a uma moto em 30 dias"):
  - Arquivos em `SERIE_01/LONGO/`; Shorts por capítulo em `SERIE_01/LONGO/SHORTS/`.
  - Agendado pelo usuário no YouTube para 04/12 às 18h.
- **Vídeo de status** (comecinho + cartela "A PARTE N JÁ ESTÁ NO CANAL"):
  - Parte 3 em `SERIE_01/STATUS/`.
  - A cartela é reaproveitável: `projeto/serie01/status_cartela.html?n=N`.
- **Pesquisa do formato "Dia 1 ao Dia 100":** `PESQUISA/2026-12-05_formato_dia1_dia100.md`.
- **Identidade do canal:**
  - Foto de perfil B e banner aplicados pelo usuário.
  - Fontes em `projeto/serie01/perfil_canal.html` e `banner_canal.html`.

## Situação em 05/12/2026

**Números informados pelo usuário**
- YouTube: 16 inscritos, ~8,3 mil views em 7 dias.
- Short da Parte 2: 1.267 views.
- Instagram: 2.208 views em 30 dias, 6 seguidores.
- Público: 25–34 anos 32%, 35–44 anos 24%; 52% mulheres.

**Enquetes**
- Parte 2: venceu **1 (esperar)**, por isso o vídeo longo usa a versão v1.
- Parte 3: termina com "**1 compra a caixa** de videogame (R$ 250) / **2 deixa pra lá**". O resultado decide a Parte 4.

**Decisão:** TikTok, Insta e Shorts seguem a série com enquete. Os Shorts de capítulo do vídeo longo ficam só no YouTube.

## Pendências (na ordem)

1. **Usuário:**
   - Postar a Parte 3 e fazer os Stories com enquete + o vídeo de status.
   - Depois, trazer o resultado "1 ou 2" de cada rede.
2. **Parte 4 da série do Caio:** depende do resultado da enquete da Parte 3.
3. **Vídeo 7: proposta aguardando "aprovado"** (`VIDEO_07/PROPOSTA/`):
   - *"Apocalipse Zumbi: Trancado num Atacadão do Dia 1 ao Dia 100 (Filme Completo)"*, ~25 min, 12 blocos "DIA N".
   - Protagonista fixo: **Juninho** (cabeça redonda, `projeto/video06/bonecos.js`).
   - Prévia de thumbnail: `thumb_previa_1280x720.png`, fonte em `projeto/video07/thumb_previa.html`.
   - Motivo: a pesquisa mostrou que funciona **título-fórmula + mesma thumbnail + mesmo protagonista + vídeos de 20–90 min + frequência alta**.
4. **ElevenLabs** (consultado em 05/12): Starter tem 40 mil caracteres/mês; 6.983 usados; renova em 02/01/2027.
   - 25 min de narração ≈ 21 mil caracteres (≈ 830 caracteres por minuto).
   - Creator ≈ US$ 22/mês (~121 mil caracteres; 1º mês US$ 11). Pro = US$ 99/mês (~600 mil caracteres; ≈ R$ 570–590 com IOF).
   - **A decisão de plano é do usuário.** A alternativa grátis é a voz Piper.
5. **Postar pelo PC:** o usuário quis que o Claude postasse pelo computador dele. Nesta sessão o PC não apareceu conectado: Remote Control sem pastas e sem controle de navegador.
   - Opção: numa conversa aberta no próprio PC, com Claude no Chrome, mostrando a tela antes de confirmar.
   - Nunca digitar senha.

## Ferramentas úteis neste ambiente

- **yt-dlp:** `/home/user/venv_yt/bin/yt-dlp`, só para listagens públicas.
  - A consulta vídeo a vídeo pode pedir "confirme que não é um robô". Para datas, use o RSS `youtube.com/feeds/videos.xml?channel_id=` ou `--extractor-args youtubetab:approximate_date`.
- **Whisper:** `/home/user/venv_voz/bin/python` + faster_whisper medium int8, com `HF_HUB_DISABLE_XET=1`. Carregar o áudio com librosa, porque passar o caminho do arquivo dá erro no `av`.
- **Render:** `node scripts/renderizar.js pagina.html linha_tempo.json saida.mp4 --largura --altura --workers N`.
- **Skills:** `/yt-package` e `/yt-viral` estão disponíveis (calibradas em inglês, servem como guia).
