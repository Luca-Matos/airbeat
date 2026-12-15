# Checklist da entrega final (Marco 4, quinta 17/12/2026)

Fonte: `docs/professora/04_Marco_Entrega_Final.pdf`. A entrega é pelo **Trello**, com os links do
GitHub, do vídeo e da aplicação. Campos amarelos nos documentos `.docx` são `[PREENCHER]`: dependem de
algo que só a equipe pode fazer.

## 1. Entregáveis obrigatórios

| #   | Entregável                                            | Situação em 15/12                                                                                           | Quem                     |
| --- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------ |
| 1   | Aplicação final (link, build ou projeto reproduzível) | Pronta: https://luca-matos.github.io/airbeat/; `npm install && npm run dev` funciona                        | Luca: criar a tag `v1.0` |
| 2   | Documentação final em PDF (Plano de Projeto)          | **Gerada** em `docs/entrega/AirBeat - Documentação Final (Plano de Projeto).pdf`; faltam os campos amarelos | Os dois                  |
| 3   | Repositório: versão final, créditos e licenças        | `ASSETS.md` e seção Créditos do README prontos; **falta decidir a licença do código**                       | Os dois                  |
| 3a  | Tecnologias e ferramentas com descrição               | Pronto (README e seção 6 do PDF)                                                                            | -                        |
| 3b  | Manual rápido de instalação, acesso e uso             | Pronto (README)                                                                                             | -                        |
| 3c  | Apresentação completa da aplicação no repositório     | `docs/entrega/AirBeat - Apresentação Final.pptx` (preencher resultados e exportar PDF)                      | Os dois                  |
| 3d  | Link do repositório no Trello                         | A fazer no fim                                                                                              | Luigi                    |
| 4   | Vídeo demonstrativo de 1 a 3 minutos (link no Trello) | **Não gravado.** Roteiro em `docs/entrega/roteiro-video.md`                                                 | Luca grava; Luigi edita  |
| 5   | Apresentação (slides) no roteiro obrigatório          | Gerada; faltam os resultados em laranja (slides 8, 9 e 10)                                                  | Os dois                  |

## 2. Testes manuais que só a equipe consegue fazer

Nada aqui foi verificado por máquina: depende de câmera, mãos, som e pessoas.

| #   | Teste                                                    | Passos e onde registrar                                                                                                                   | Quem    | Tempo             |
| --- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------- | ----------------- |
| T1  | Roteiro de 09/12 e golpe de lado nos pratos              | `docs/TESTES.md`, seções "Roteiro de 09/12" e "Golpe de lado nos pratos". Link publicado, Ctrl+Shift+R, câmera real.                      | Luca    | 20 min            |
| T2  | Lições 1 a 5 com câmera real, do início ao fim           | Mesmo roteiro, item 3. Anotar a nota de cada lição. É o critério "as cinco lições funcionam".                                             | Luca    | 15 min            |
| T3  | PC 2: FPS, detecção, áudio e golpes                      | `docs/TESTES.md`, bloco "PC 2 · Luigi". Abrir `?debug=1`, seguir "Como medir no PC 2".                                                    | Luigi   | 20 min            |
| T4  | Celular Android (Chrome) e, se possível, iPhone (Safari) | Modelo de registro no começo de `docs/TESTES.md`. Abrir o link, câmera frontal, FPS no painel `?debug=1`. Modo por toque também.          | Luigi   | 30 min            |
| T5  | Precisão com luz e fundo variados                        | Duas gravações contadas (20 golpes por peça a 80 BPM, tecla Z e M no debug): luz boa e pouca luz; fundo liso e fundo cheio.               | Luca    | 30 min            |
| T6  | Usabilidade com SUS, 5 a 8 pessoas                       | `docs/entrega/roteiro-usabilidade-sus.md`. Notas com `node scripts/sus.js respostas.csv`.                                                 | Os dois | 15 min por pessoa |
| T7  | Fixtures regravadas (opcional, mas pedido pelo Plano)    | `tests/fixtures/README.md`. As gravações de 17/11 não servem: foram feitas no layout antigo (ver "Achados de 15/12" em `docs/TESTES.md`). | Luca    | 20 min            |

Ordem sugerida: T1 e T2 primeiro (se acharem bug, sobra tempo de corrigir), depois T3 e T4, T6 em
paralelo, T5 e T7 por último.

## 3. Documentos: o que ainda precisa de decisão ou dado

Campos `[PREENCHER]` e `[CONFIRMAR]` no PDF final (buscar por esses textos no `.docx`):

- [ ] Capa e seção 1: link do vídeo e link do quadro do Trello.
- [ ] 4.6: figuras de wireframes, se existirem (se não, o texto já declara que não foram feitos).
- [ ] 5.1 e 5.5: confirmar com o grupo as Mudanças 4, 5 e 6, e a revisão dos PRs #16 a #21.
- [ ] 5.3: data do teste de usabilidade.
- [ ] 5.4: captura do quadro do Trello (todas as colunas).
- [ ] 5.6, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8: números dos testes T1 a T6.
- [ ] Resumo (pré-textual): trocar o trecho amarelo pela nota SUS e pelos demais resultados.
- [ ] Referências: data de acesso de cada endereço (NBR 6023 exige).
- [ ] Apêndice A: licença do código (por exemplo MIT) e, se decidida, criar o arquivo `LICENSE`.
- [ ] Depois de preencher: o sumário e as listas são texto fixo, com os números de página da
      geração. Se o preenchimento mudar a paginação, os números ficam errados: peça para o Claude
      Code regenerar o documento com os dados, ou ajuste à mão. Exporte o PDF de novo no fim.
- [ ] Mesma coisa no `XRD v1.4`: linhas `[PREENCHER]` da Tabela 1 e do Quadro 5.

## 4. Trello (cartões e links)

Atualizar o quadro como em `docs/projeto/alteracoes-documentos-15-12.md`. No cartão da entrega final,
colar: link do GitHub, link do vídeo e link da aplicação; anexar o PDF da documentação final, o XRD e
os slides.

## 5. Antes de enviar (conferência final)

- [ ] `npm run lint && npm test && npm run build` passam (em 15/12: passaram).
- [ ] O link do Pages abre em janela anônima, pede a câmera e mostra as mãos.
- [ ] Vídeo abre sem login (YouTube não listado ou Drive com link).
- [ ] Os três links no cartão do Trello funcionam.
- [ ] Todo `[PREENCHER]` e `[CONFIRMAR]` resolvido nos `.docx` e nos slides (laranja = pendente).
- [ ] Demonstração ensaiada no aparelho e na rede da sala, com o modo por toque como plano B.
- [ ] Os dois integrantes presentes na apresentação (faltar é perda de nota, segundo o guia).

## 6. Divisão sugerida

| Dia            | Luca                                        | Luigi                                                  |
| -------------- | ------------------------------------------- | ------------------------------------------------------ |
| Terça (15/12)  | T1, T2; revisar o PDF final                 | T3, T4; revisar o PDF final; marcar pessoas para o SUS |
| Quarta (16/12) | T5, T6; gravar o vídeo; preencher os slides | T6; editar o vídeo; preencher o PDF; Trello            |
| Quinta (17/12) | Tag `v1.0`, ensaio, apresentação            | Links no Trello, ensaio, apresentação                  |
