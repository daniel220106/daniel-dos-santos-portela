#!/usr/bin/env python3
"""Vídeo 6 — legenda .srt (para enviar ao YouTube como legenda/CC) e descrição com capítulos, a partir de projeto/video06/linha_tempo.json."""
import json, os, re
def nome_cap(t):
    t = t.capitalize()
    for a, b in (('juninho', 'Juninho'),): t = t.replace(a, b)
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
L = json.load(open(f'{B}/projeto/video06/linha_tempo.json', encoding='utf-8'))
assert not L.get('provisoria'), 'linha do tempo provisória: gere as vozes e rode video06_linha_tempo.py'
os.makedirs(f'{B}/VIDEO_06/LEGENDAS', exist_ok=True); os.makedirs(f'{B}/VIDEO_06/EXPORTACAO', exist_ok=True)

# na legenda, números falados por extenso aparecem em algarismos (a voz fala por extenso para pronunciar certo)
NA_TELA = {}  # a legenda segue exatamente o que é falado
def tela(t):
    for x, y in NA_TELA.items(): t = t.replace(x, y)
    return t
with open(f'{B}/VIDEO_06/LEGENDAS/video06_pt-BR.srt', 'w', encoding='utf-8') as f:
    i = 0
    for fr in L['falas']:
        pedacos = dividir(tela(fr['texto']), BLOCO)
        total, t0 = sum(len(x) for x in pedacos), fr['inicio']
        for k, x in enumerate(pedacos):
            t1 = fr['fim'] if k == len(pedacos) - 1 else t0 + (fr['fim'] - fr['inicio']) * len(x) / total
            i += 1; f.write(f"{i}\n{ts(t0)} --> {ts(t1 + (0.1 if k == len(pedacos) - 1 else 0))}\n{duas_linhas(x)}\n\n"); t0 = t1
print('legenda:', i, 'blocos')

caps = ['0:00 Dia 30, 23:50: a escolha']
for b in L['blocos']:
    if b['tipo'] == 'cartela': caps.append(f"{ts(b['a'], False)} {b['dia'].title()}: {nome_cap(b['titulo'])}")
enc = next(b for b in L['blocos'] if b['tipo'] == 'cap' and b['cap'] == 11); caps.append(f"{ts(enc['a'], False)} Dia 31: O dia seguinte")
desc = f"""E se o seu salário DOBRASSE todo dia?

Cinquenta reais no primeiro dia. Cem no segundo. Duzentos no terceiro. Parece pouco, até a conta chegar ao dia 30. Acompanhe o Juninho, entregador da Zona Leste de São Paulo, a Dona Lurdes, o Tavinho e o Seu Moacir, gerente do banco, em 30 dias em que o dinheiro cresce rápido demais, e uma escolha no fim que pode abalar o país inteiro.

⚠️ SIMULAÇÃO: este vídeo é um cenário hipotético e fictício. Na vida real, nenhum salário dobra todo dia. Não é conselho financeiro. O banco, a TV e os números de telefone que aparecem são fictícios.

CAPÍTULOS
{chr(10).join(caps)}

As contas do vídeo: o ganho do dia N é 50 × 2^(N−1). No dia 20, R$ 26.214.400. No dia 30, R$ 26.843.545.600 (total acumulado: R$ 53.687.091.150). No dia 39, mais de R$ 13 trilhões em um só dia, acima do PIB do Brasil de 2024 inteiro (R$ 11,7 trilhões, segundo o IBGE).

O que vale para a vida real:
• Banco não pede senha nem código por mensagem. Desligue e ligue você para o número oficial que está atrás do cartão.
• Desconfie de qualquer promessa de dinheiro fácil.
• Dinheiro que entra precisa ser declarado. Na dúvida, procure um contador.
• Os bancos são obrigados por lei a comunicar movimentações fora do padrão ao COAF (Lei 9.613/1998).
• O crescimento exponencial existe de verdade: nos juros de uma dívida, nos golpes que se espalham e nos vídeos que viralizam.

E você? Pararia no dia 30 ou continuaria dobrando? Conte nos comentários.

Créditos: história, personagens e animação originais do canal E SE ACONTECER?. Vozes sintetizadas com Piper TTS e Chatterbox (código aberto), a partir de referências do conjunto CML-TTS (licença CC BY 4.0). Trilha e efeitos gerados por síntese própria.

#ESeAcontecer #Simulação #Dinheiro #Salário #ESe
"""
assert not re.search(r'(?i)ltimo dia|epis[oó]dio', desc), 'identidade antiga na descrição'
open(f'{B}/VIDEO_06/EXPORTACAO/video06_descricao_youtube.txt', 'w', encoding='utf-8').write(desc)
print(desc[:400])
