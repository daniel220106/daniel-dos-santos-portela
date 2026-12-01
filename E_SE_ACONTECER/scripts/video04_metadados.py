#!/usr/bin/env python3
"""Vídeo 4 — legenda .srt (para enviar ao YouTube como legenda/CC) e descrição com capítulos, a partir de projeto/video04/linha_tempo.json."""
import json, os, re
def nome_cap(t):
    t = t.capitalize()
    for a, b in (('pix', 'Pix'), ('duda', 'Duda')): t = t.replace(a, b)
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
L = json.load(open(f'{B}/projeto/video04/linha_tempo.json', encoding='utf-8'))
assert not L.get('provisoria'), 'linha do tempo provisória: gere as vozes e rode video04_linha_tempo.py'
os.makedirs(f'{B}/VIDEO_04/LEGENDAS', exist_ok=True); os.makedirs(f'{B}/VIDEO_04/EXPORTACAO', exist_ok=True)

# na legenda, números falados por extenso aparecem em algarismos (a voz fala por extenso para pronunciar certo)
NA_TELA = {'quatro gê': '4G', 'setenta anos': '70 anos', 'mil novecentos e oitenta e nove': '1989', 'cento e doze': '112', 'cento e vinte': '120', 'quinhentos reais': '500 reais', 'trezentos reais': '300 reais', 'trezentos.': '300.', 'Quinhentos?': 'Quinhentos?'}
def tela(t):
    for x, y in NA_TELA.items(): t = t.replace(x, y)
    return t
with open(f'{B}/VIDEO_04/LEGENDAS/video04_pt-BR.srt', 'w', encoding='utf-8') as f:
    i = 0
    for fr in L['falas']:
        pedacos = dividir(tela(fr['texto']), BLOCO)
        total, t0 = sum(len(x) for x in pedacos), fr['inicio']
        for k, x in enumerate(pedacos):
            t1 = fr['fim'] if k == len(pedacos) - 1 else t0 + (fr['fim'] - fr['inicio']) * len(x) / total
            i += 1; f.write(f"{i}\n{ts(t0)} --> {ts(t1 + (0.1 if k == len(pedacos) - 1 else 0))}\n{duas_linhas(x)}\n\n"); t0 = t1
print('legenda:', i, 'blocos')

caps = ['0:00 Dia 9, 19:40: cadê a Duda?']
for b in L['blocos']:
    if b['tipo'] == 'cartela': caps.append(f"{ts(b['a'], False)} {b['dia'].title()}, {b['hora']}: {nome_cap(b['titulo'])}")
enc = next(b for b in L['blocos'] if b['tipo'] == 'cap' and b['cap'] == 11); caps.append(f"{ts(enc['a'], False)} Encerramento")
desc = f"""A Internet Acabou: 30 Dias Sem Rede

E se, numa segunda-feira, a internet do mundo inteiro acabasse e não voltasse mais? Acompanhe o Caio, a Vó Nena, a Duda e os vizinhos de um prédio da Zona Norte do Rio em 30 dias sem Pix, sem cartão, sem mapa e sem mensagem.

⚠️ SIMULAÇÃO: este vídeo é um cenário hipotético e fictício. Uma queda total e permanente da internet no mundo inteiro é considerada extremamente improvável. Não é notícia nem previsão. Em uma emergência real, siga a Defesa Civil (199) e os canais oficiais.

CAPÍTULOS
{chr(10).join(caps)}

O que a história mostra (orientações gerais para quedas de internet, energia ou sistemas de pagamento):
• Guarde em casa uma pequena reserva em dinheiro, em notas e moedas.
• Tenha um rádio a pilha (e pilhas) para ouvir os avisos oficiais.
• Anote no papel os telefones importantes e o nome e a dose dos remédios que você toma.
• Combine com a família um ponto de encontro para quando ninguém conseguir se comunicar.
• Saiba onde ficam o posto de saúde, a UPA, os bombeiros e a delegacia mais próximos. Se não der para ligar, vá direto.
• Bebê com febre, principalmente se estiver muito sonolento, molinho ou mamando pouco, precisa ser avaliado por um profissional de saúde o quanto antes.
• Desconfie de boatos e de quem pede dinheiro adiantado, com pressa. Banco não manda ninguém buscar cartão na sua casa.

E você? Do que você sentiria mais falta se a internet acabasse amanhã? Conte nos comentários.

Créditos: história, personagens e animação originais do canal E SE ACONTECER?. Vozes sintetizadas com Piper TTS e Chatterbox (código aberto), a partir de referências do conjunto CML-TTS (licença CC BY 4.0). Trilha e efeitos gerados por síntese própria.

#ESeAcontecer #Simulação #Internet #Sobrevivência #RioDeJaneiro
"""
assert not re.search(r'(?i)ltimo dia|epis[oó]dio', desc), 'identidade antiga na descrição'
open(f'{B}/VIDEO_04/EXPORTACAO/video04_descricao_youtube.txt', 'w', encoding='utf-8').write(desc)
print(desc[:400])
