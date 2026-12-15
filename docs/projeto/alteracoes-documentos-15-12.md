# Alterações para o XRD, o Plano de Projeto e o Trello (15/12/2026, entrega final)

Continua os arquivos de 19/11, 26/11 e 09/12. O XRD v1.4 e a Documentação Final (Plano de Projeto)
já reúnem todas as alterações anteriores e estão em `docs/entrega/`. Este arquivo lista o que **ainda
precisa ser feito nos originais** (Google Docs) e no Trello, se a equipe quiser manter os originais
sincronizados com os PDFs entregues.

## XRD: versão 1.4 (17/12/2026)

- [ ] **Histórico de versões**, nova linha: `1.4 | 17/12/2026 | Versão final: golpe de lado nos pratos;
      calibragem do movimento fora desta versão; resultados de teste e avaliação dos critérios de
      sucesso; cronograma realizado.`
- [ ] **Interação**, parágrafo "Interação principal": acrescentar ao fim: "Prato e chimbal também tocam
      quando a baqueta entra neles a 0,8 unidade por segundo ou mais, em qualquer direção (golpe de
      lado), porque ficam nas bordas e no alto da tela."
- [ ] **Interação**, parágrafo "Calibragem": acrescentar ao fim: "A calibragem que ajustaria a detecção
      ao movimento de cada pessoa ficou fora desta versão (Mudança 6)."
- [ ] **Validação e Testes**: trocar o texto de 17/11 pelos resultados da seção 8 da Documentação Final
      (197 testes, 25,5 a 29 FPS no PC 1, ao menos 96% de detecção, 5% de duplos) e acrescentar os
      resultados do PC 2, dos celulares e do SUS quando existirem.
- [ ] **Critérios de Sucesso**: marcar cada critério com o resultado (tabela do XRD v1.4).
- [ ] **Cronograma**: marcar a situação realizada (tabela do XRD v1.4).

## Plano de Projeto: versão final

- [ ] Substituir o Plano v1.0 pela Documentação Final (`docs/entrega/AirBeat - Documentação Final (Plano de Projeto).pdf`).
- [ ] **Controle de mudanças**: Mudanças 1 a 6 e os dois registros de layout (Quadro 12 da Documentação Final).
- [ ] **Riscos**: coluna "Situação final" (Quadro 13).
- [ ] **Organização da equipe**: o objetivo do Plano v1.0 cita "equipe de três pessoas"; a equipe tem duas.
      Corrigir o texto. O CLAUDE.md também foi corrigido.
- [ ] **Plano de testes**: o campo "[seu nome]" do roteiro de usabilidade fica com os dois integrantes
      (roteiro em `docs/entrega/roteiro-usabilidade-sus.md`).

## Trello

| Cartão                                              | Coluna         | Observação no cartão                                                               |
| --------------------------------------------------- | -------------- | ---------------------------------------------------------------------------------- |
| Ajustes da professora (layout, lições, alvos)       | Em Teste       | Concluído depois de T1 e T2 (checklist-entrega.md), testado por Luigi              |
| Golpe de lado nos pratos                            | Em Teste       | PR #26; teste "Golpe de lado nos pratos" em `docs/TESTES.md`                       |
| Lições 4 e 5                                        | Em Teste       | PR #23; T2                                                                         |
| Medir FPS e latência                                | Em Teste       | PC 1 feito; falta PC 2 (T3) e celulares (T4)                                       |
| Testes de usabilidade com SUS                       | Em Desenvolvimento | T6                                                                             |
| Teste de precisão com luz e fundo variados          | A Fazer        | T5                                                                                 |
| Gravações de teste contadas (fixtures)              | A Fazer        | T7: regravar no layout v5 (as de 17/11 não servem)                                 |
| Calibragem do movimento                             | Backlog        | Fora desta versão (Mudança 6)                                                      |
| Wireframes das telas                                | Concluído ou Backlog | Decidir: documentar como não feito, ou desenhar a partir das telas finais    |
| **Novo:** Documentação final (Plano de Projeto)     | Em Teste       | PDF gerado; revisão pelo outro integrante                                          |
| **Novo:** XRD v1.4                                  | Em Teste       | PDF gerado                                                                         |
| **Novo:** Vídeo demonstrativo                       | A Fazer        | Roteiro em `docs/entrega/roteiro-video.md`                                         |
| **Novo:** Slides da apresentação final              | Em Desenvolvimento | `docs/entrega/AirBeat - Apresentação Final.pptx`                               |
| **Novo:** Entrega final no Trello (links)           | A Fazer        | GitHub, vídeo e aplicação                                                          |
| Reunião de Controle 10/12 e avaliação por pares     | Concluído      | Se a reunião ocorreu; registrar a data                                             |
