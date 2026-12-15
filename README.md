# AirBeat

Bateria virtual em realidade aumentada que roda no navegador. A câmera frontal mostra o usuário como
num espelho, uma bateria com cinco peças aparece à frente dele e ele toca com as próprias mãos,
rastreadas pela câmera. Lições curtas treinam pulsação e ritmo, com nota de precisão em milissegundos
e calibragem de latência.

Projeto Aplicado V (Realidade Virtual e Aumentada), UNDF, 2026.2. Professora: Cíntia da Costa Souza.

**Equipe:** Luca Matos Parente e Luigi Calovi Fonini.

## Links

| Item                | Endereço                                                           |
| ------------------- | ------------------------------------------------------------------ |
| Aplicação (HTTPS)   | https://luca-matos.github.io/airbeat/                              |
| Repositório         | https://github.com/Luca-Matos/airbeat                              |
| Vídeo demonstrativo | _a preencher depois da gravação_                                   |
| Documentação final  | `docs/entrega/AirBeat - Documentação Final (Plano de Projeto).pdf` |
| XRD final           | `docs/entrega/AirBeat - XRD v1.4.pdf`                              |

## Manual rápido de acesso e uso

### Acessar

1. Abra o link da aplicação em Chrome ou Edge (computador) ou Chrome (Android). O Safari no iPhone
   é verificação extra. Não há instalação.
2. A câmera só abre em HTTPS (o link acima já usa) ou em `localhost`.

### Tocar com a câmera

1. Clique em **Começar** e autorize a câmera. O vídeo é processado só no aparelho.
2. Na tela **Posicione-se**, afaste-se até as duas mãos aparecerem inteiras, na altura do peito, a
   cerca de 1 metro da câmera. A barra enche quando as duas mãos são vistas.
3. Feche cada mão em posição de joinha, como quem segura uma baqueta. O app desenha uma baqueta do
   pulso até a ponta do dedão. A ponta é o que bate.
4. Dê um golpe para baixo sobre uma peça. A peça acende e o som toca. As duas mãos funcionam ao mesmo
   tempo.
5. Entre um golpe e outro, deixe a baqueta acima da peça (sem ela acender). Parada dentro da peça,
   uma tremida pode tocar.

Peças: prato (alto, à esquerda), chimbal (alto, à direita), caixa, bumbo e tom (embaixo).

### Menu

- **Modo livre:** toque como quiser. O botão **Metrônomo** liga o clique, e **−** e **+** mudam o
  andamento de 5 em 5 BPM. **Esc** ou **Menu** volta ao menu.
- **Lições:** cinco lições de 60 BPM e quatro compassos (cerca de 20 segundos cada). Cada lição
  começa com uma contagem de quatro cliques. Um contorno da peça desce até ela e encaixa no instante
  do clique. Cada golpe recebe **Perfeito!** (até 90 ms de diferença), **Bom** (até 200 ms) ou
  **Errou**. A nota final vai de 0 a 100 (perfeito vale 1, bom vale meio). A tela de resultado diz se
  a pessoa tende a adiantar ou atrasar, e a melhor nota fica salva no navegador.
- **Calibrar o atraso:** bata na caixa junto com 16 cliques a 80 BPM. O app mede a diferença
  (mediana) e desconta nas notas. A primeira lição pede essa calibragem, que pode ser pulada.
- **Posicionar de novo:** volta à tela de posicionamento.

### Tocar sem câmera

Na tela inicial, **Tocar sem câmera (toque ou clique)** abre a mesma bateria sobre fundo escuro.
As peças tocam por toque ou clique, inclusive nas lições. Serve de plano B quando a câmera não
abre ou a luz é ruim.

### Se algo não funciona

| Sintoma                      | O que fazer                                                                                      |
| ---------------------------- | ------------------------------------------------------------------------------------------------ |
| Câmera não abre              | Conferir a permissão do navegador, fechar outros apps que usam a câmera e abrir o link em HTTPS. |
| Sem som                      | Clicar em **Começar** (o navegador só libera o áudio depois de um clique).                       |
| Mãos não aparecem            | Acender a luz, evitar fundo muito claro atrás das mãos e afastar-se da câmera.                   |
| Golpes tocam duas vezes      | Deixar a baqueta acima da peça entre os golpes.                                                  |
| Nota sempre atrasada         | Refazer **Calibrar o atraso** no menu.                                                           |
| Painel técnico (FPS, tempos) | Abrir o link com `?debug=1` no fim do endereço.                                                  |

## Tecnologias e ferramentas

| Item                              | Para que serve no projeto                                                                                         |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| JavaScript (módulos ES) e JSDoc   | Linguagem do código, sem etapa de compilação. O JSDoc documenta os tipos.                                         |
| HTML e CSS                        | Estrutura das telas e estilo.                                                                                     |
| Canvas 2D                         | Desenha as peças, a baqueta, os alvos e os efeitos sobre o vídeo.                                                 |
| `getUserMedia` (API do navegador) | Abre a câmera frontal.                                                                                            |
| MediaPipe Tasks Vision 1.1.1      | HandLandmarker: detecta 21 pontos de cada mão no navegador. Modelo e runtime wasm são servidos pelo próprio site. |
| Web Audio API                     | Sintetiza e toca os sons, agenda o metrônomo e fornece o relógio de áudio.                                        |
| Vite 8                            | Servidor de desenvolvimento e build estático.                                                                     |
| Vitest 5                          | Testes automáticos (unidade, fixtures e replay).                                                                  |
| ESLint 10 e Prettier 3            | Análise estática e formatação (`npm run lint`).                                                                   |
| Git e GitHub                      | Controle de versão, pull requests revisados por outra pessoa.                                                     |
| GitHub Actions                    | CI (lint, testes e build em cada pull request) e publicação.                                                      |
| GitHub Pages                      | Hospedagem com HTTPS.                                                                                             |
| Trello                            | Quadro Kanban do projeto.                                                                                         |
| Claude Code (Anthropic)           | Assistente de programação usado por Luca na escrita e revisão de código e documentos.                             |

## Instalar e rodar localmente

Requer Node.js 22.13 ou mais recente.

```bash
npm install
npm run dev        # http://localhost:5173 (a câmera funciona em localhost sem HTTPS)
npm test           # testes automáticos (Vitest)
npm run lint       # ESLint + Prettier
npm run build      # gera dist/
npm run preview    # serve o build local
```

No celular a câmera só abre em HTTPS. Use o link publicado no GitHub Pages.

Para calcular a nota SUS dos testes de usabilidade: `node scripts/sus.js respostas.csv` (formato em
`docs/entrega/roteiro-usabilidade-sus.md`).

## Estrutura do código

```
src/
  main.js               inicialização e máquina de telas
  config.js             todos os limiares e constantes, com unidade e comentário
  camera.js             getUserMedia, erros e espelhamento
  handTracker.js        MediaPipe: carrega o modelo e detecta as mãos
  hitDetector.js        puro: pontos por quadro -> eventos de golpe
  drumKit.js            puro: geometria e zonas das peças
  scoring.js            puro: diferença de tempo -> perfeito, bom ou errou
  lessonPlan.js         puro: lição -> cliques e alvos no tempo
  lessons/lessons.js    as cinco lições, como dados
  audio/                engine (Web Audio), metrônomo e síntese dos sons
  ui/                   telas: posicionamento, menu, lições, calibragem, resultado
  render.js             desenho no canvas
  storage.js            localStorage com try/catch
  debug.js              FPS, tempos, gravar e reproduzir landmarks
tests/                  190+ testes (Vitest) e fixtures
docs/                   documentos do projeto, da entrega e registro de testes
```

Regra de arquitetura: o que decide algo (golpe, nota, agenda do metrônomo) fica em módulos puros,
sem DOM, câmera ou áudio, e é testado com dados. O que toca no navegador fica em camadas finas.

## Publicação

Todo merge na `main` roda lint, testes e build e publica no GitHub Pages
(`.github/workflows/deploy.yml`). Pull requests rodam lint, testes e build
(`.github/workflows/ci.yml`).

Configuração única no GitHub: _Settings → Pages → Build and deployment → Source: GitHub Actions_.

## Privacidade e segurança

O vídeo é processado só no dispositivo. Nenhum quadro é gravado, enviado ou registrado. Não há
análise de uso, conta, cookie nem chamada de rede além dos arquivos estáticos do próprio site
(o modelo de rastreamento e o runtime também são servidos por ele). O navegador guarda no
`localStorage` apenas a calibragem de latência, a melhor nota de cada lição e o andamento escolhido.
A gravação de landmarks do modo debug guarda só números, em arquivo local, e só quando a equipe liga.

## Créditos e licenças

Nenhum som, imagem ou modelo de terceiros é usado. O detalhamento está em [`ASSETS.md`](ASSETS.md).

| Componente                                       | Origem                                                    | Licença           |
| ------------------------------------------------ | --------------------------------------------------------- | ----------------- |
| Sons das peças e do metrônomo                    | Sintetizados no código pela equipe (`src/audio/synth.js`) | Própria (projeto) |
| Ícone (`public/favicon.svg`)                     | Criado pela equipe                                        | Própria (projeto) |
| Modelo `hand_landmarker.task` (float16, v1)      | Google, MediaPipe                                         | Apache-2.0        |
| `@mediapipe/tasks-vision` 1.1.1 (runtime wasm)   | Google, pacote npm                                        | Apache-2.0        |
| Vite, Vitest, ESLint, Prettier (desenvolvimento) | Pacotes npm, não vão para o site publicado                | MIT               |

## Documentos

- `docs/entrega/`: documentação final (Plano de Projeto consolidado), XRD final, roteiros do vídeo e
  dos slides, roteiro de usabilidade com SUS e lista de pendências da entrega.
- `docs/projeto/`: One-Page Concept, XRD v1.0, Plano v1.0 e textos das alterações de cada fase.
- `docs/TESTES.md`: registro dos testes manuais e das medições de desempenho.
- `ASSETS.md`: origem e licença de todo asset usado.
