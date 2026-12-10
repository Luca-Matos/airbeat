# Alterações para o XRD, o Plano de Projeto e o Trello (09/12/2026)

Continua os arquivos de 19/11 e 26/11; aplique aqueles primeiro. Texto pronto de cada alteração
causada pelos pedidos da professora (PRs #22 a #24). Ao aplicar, marque a caixa.

## Plano de Projeto: Controle de mudanças

- [ ] **Mudança 5, 09/12: lições mais fáceis.** O que muda: as cinco lições passam a ser todas a
      60 BPM, com um golpe de cada vez e no máximo um por segundo; saem as colcheias, as peças
      simultâneas e o desafio final com andamento ajustável. Janelas de nota de 50/100 ms para
      90/200 ms. Alvos aparecem 3 s antes. Motivo: retorno da professora (a lição 2 já era muito
      difícil e a 3 quase impossível). Impacto: menos conteúdo rítmico; nenhum no cronograma.
- [ ] **Registro, 09/12: layout das peças.** Prato passa para a esquerda e chimbal para a direita;
      peças mais afastadas, as de cima mais altas e as de baixo mais baixas (pedido da professora).
- [ ] **Mudança 6, 09/12: calibragem do movimento fica fora desta versão.** O que muda: as etapas de
      tremor e de movimento, previstas para 10/12 (Mudança 4), não serão feitas. Motivo: alterariam a
      detecção na véspera do congelamento, sem tempo de teste. Impacto: os limiares de golpe são
      iguais para todas as pessoas. Decisão: recomendada em 09/12 e aprovada por Luca; confirmar com
      o grupo.

## XRD: versão 1.3 (09/12/2026)

- [ ] **Histórico de versões**, nova linha: `1.3 | 09/12/2026 | Chimbal e prato trocados de lado e
      peças mais afastadas; cinco lições com progressão lenta; janelas de nota mais largas; alvos com
      mais antecedência.`
- [ ] **Interação**, parágrafo "Peças" (substitui o texto de 26/11):
      > O prato fica no alto à esquerda e o chimbal no alto à direita; caixa e tom ficam embaixo,
      > afastados, e o bumbo é um pad entre eles. O bumbo não fica no pé da tela porque, em posição
      > de joinha, o pulso sairia da imagem.
- [ ] **Interação**, parágrafo "Lições" (substitui o acréscimo de 26/11):
      > Cada lição começa com um compasso de contagem do metrônomo (1, 2, 3, 4). Três segundos antes
      > de cada golpe, um contorno da peça aparece no alto da tela e desce, crescendo, até encaixar
      > nela no instante do clique. O golpe recebe "Perfeito!" (até 90 ms), "Bom" (até 200 ms) ou
      > "Errou". A nota final vai de 0 a 100 (perfeito vale 1, bom vale meio).
- [ ] **Lições** (lista, substitui a de 26/11): todas a 60 BPM, quatro compassos (~20 s).
      1. Primeiras batidas: caixa, um clique sim, outro não.
      2. Pulso: caixa em todos os cliques.
      3. Duas mãos: caixa (esquerda) e tom (direita), revezando.
      4. Caixa e chimbal, revezando.
      5. Primeiro ritmo: bumbo e caixa, revezando.

## Trello

| Cartão | Coluna | Observação no cartão |
| --- | --- | --- |
| **Novo:** Ajustes da professora (layout, lições, alvos) | Em Teste | PRs #22 a #24; roteiro de 09/12 |
| Lições 4 e 5 | Em Teste | PR #23, com o conteúdo da Mudança 5 |
| Calibragem do movimento | Backlog | Fora desta versão (Mudança 6) |
| Reunião de Controle 10/12 e avaliação por pares | A Fazer | |
