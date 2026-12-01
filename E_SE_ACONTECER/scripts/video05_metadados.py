#!/usr/bin/env python3
"""Vídeo 5 — legenda .srt (para enviar ao YouTube como legenda/CC) e descrição com capítulos, a partir de projeto/video05/linha_tempo.json."""
import json, os, re
def nome_cap(t):
    t = t.capitalize()
    for a, b in (('ovni', 'OVNI'),): t = t.replace(a, b)
    return t


def ts(s, srt=True):
    h, m, x = int(s // 3600), int(s % 3600 // 60), s % 60
    return f'{h:02d}:{m:02d}:{int(x):02d},{int((x % 1) * 1000):03d}' if srt else (f'{h}:{m:02d}:{int(x):02d}' if h else f'{m}:{int(x):02d}')
LINHA, BLOCO = 42, 84  # padrão de legenda: até 2 linhas de ~42 caracteres

def dividir(texto, maximo):
    """Divide em pedaços <= maximo, preferindo cortar depois de vírgula e equilibrando os tamanhos."""
    if len(texto) <= maximo: return [texto]
    n = -(-len(texto) // maximo)
    alvo = len(texto) / n
    pal, pedacos, atual = texto.split(), [], ''
    for k, w in enumerate(pal):
        cand = (atual + ' ' + w).strip()
        resto = ' '.join(pal[k:])
        if atual and (len(cand) > maximo or (len(atual) >= alvo * 0.7 and atual.endswith(',') and len(resto) > 12)):
            pedacos.append(atual); atual = w
        else: atual = cand
    pedacos.append(atual)
    if len(pedacos) > 1 and len(pedacos[-1].split()) == 1:  # sem palavra órfã
        a = pedacos[-2].split(); pedacos[-2] = ' '.join(a[:-1]); pedacos[-1] = a[-1] + ' ' + pedacos[-1]
    return pedacos

def duas_linhas(t):
    if len(t) <= LINHA: return t
    pal = t.split(); melhor = None
    for k in range(1, len(pal)):
        a, b = ' '.join(pal[:k]), ' '.join(pal[k:])
        custo = abs(len(a) - len(b)) + (0 if a.endswith(',') else 6) + (99 if max(len(a), len(b)) > LINHA + 4 else 0)
        if melhor is None or custo < melhor[0]: melhor = (custo, a + '\n' + b)
    return melhor[1]

B = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
L = json.load(open(f'{B}/projeto/video05/linha_tempo.json', encoding='utf-8'))
assert not L.get('provisoria'), 'linha do tempo provisória: gere as vozes e rode video05_linha_tempo.py'
os.makedirs(f'{B}/VIDEO_05/LEGENDAS', exist_ok=True); os.makedirs(f'{B}/VIDEO_05/EXPORTACAO', exist_ok=True)

# na legenda, números falados por extenso aparecem em algarismos (a voz fala por extenso para pronunciar certo)
NA_TELA = {'Dois, três, cinco, sete, onze': '2, 3, 5, 7, 11', 'oitenta reais': '80 reais', 'Cinco reais': '5 reais', 'dois milhões': '2 milhões', 'cinco quilos': '5 kg'}
def tela(t):
    for x, y in NA_TELA.items(): t = t.replace(x, y)
    return t
with open(f'{B}/VIDEO_05/LEGENDAS/video05_pt-BR.srt', 'w', encoding='utf-8') as f:
    i = 0
    for fr in L['falas']:
        pedacos = dividir(tela(fr['texto']), BLOCO)
        total, t0 = sum(len(x) for x in pedacos), fr['inicio']
        for k, x in enumerate(pedacos):
            t1 = fr['fim'] if k == len(pedacos) - 1 else t0 + (fr['fim'] - fr['inicio']) * len(x) / total
            i += 1; f.write(f"{i}\n{ts(t0)} --> {ts(t1 + (0.1 if k == len(pedacos) - 1 else 0))}\n{duas_linhas(x)}\n\n"); t0 = t1
print('legenda:', i, 'blocos')

caps = ['0:00 Dia 4, 21:00: a luz']
for b in L['blocos']:
    if b['tipo'] == 'cartela': caps.append(f"{ts(b['a'], False)} {b['dia'].title()}, {b['hora']}: {nome_cap(b['titulo'])}")
enc = next(b for b in L['blocos'] if b['tipo'] == 'cap' and b['cap'] == 11); caps.append(f"{ts(enc['a'], False)} Encerramento")
desc = f"""Um OVNI Sobre o Rio: 7 Dias Sem Resposta

E se, numa terça-feira de manhã, um objeto gigante e silencioso aparecesse parado sobre a Baía de Guanabara, sem dizer de onde veio? Acompanhe o Caio, a Vó Nena, a Duda e os vizinhos de um prédio da Zona Norte do Rio numa semana de vídeos falsos, filas, boatos e um sinal no rádio que ninguém consegue explicar.

⚠️ SIMULAÇÃO: este vídeo é um cenário hipotético e fictício. Não existe nenhuma evidência confirmada de visita de naves de outros planetas à Terra. Não é notícia nem previsão. Em uma emergência real, siga a Defesa Civil (199) e os canais oficiais.

CAPÍTULOS
{chr(10).join(caps)}

O que a história mostra (vale para qualquer emergência):
• Boatos e vídeos falsos se espalham mais rápido que a informação certa. Confira nos canais oficiais antes de repassar.
• Comprar tudo ao mesmo tempo esvazia as prateleiras para quem realmente precisa.
• Só saia da cidade com ordem oficial e pela rota indicada. Ruas travadas impedem a passagem de ambulâncias e bombeiros.
• Não tome remédio por conta própria, nem mesmo comprimidos de iodo. Só com orientação de um profissional ou da autoridade de saúde.
• Quando o espaço aéreo é fechado, drones também ficam no chão: um drone pode derrubar um helicóptero.
• Em correria, não empurre nem corra em escadas.

E você? Ia subir na laje para filmar ou ia se trancar em casa? Conte nos comentários.

Créditos: história, personagens e animação originais do canal E SE ACONTECER?. Vozes sintetizadas com Piper TTS e Chatterbox (código aberto), a partir de referências do conjunto CML-TTS (licença CC BY 4.0). Trilha e efeitos gerados por síntese própria.

#ESeAcontecer #Simulação #OVNI #RioDeJaneiro #Sobrevivência
"""
assert not re.search(r'(?i)ltimo dia|epis[oó]dio', desc), 'identidade antiga na descrição'
open(f'{B}/VIDEO_05/EXPORTACAO/video05_descricao_youtube.txt', 'w', encoding='utf-8').write(desc)
print(desc[:400])
