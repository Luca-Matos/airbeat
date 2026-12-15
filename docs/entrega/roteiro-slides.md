# Roteiro dos slides da apresentação final

Segue a ordem obrigatória do Marco 4: problema, público e objetivo; conceito e justificativa RV/RA; demonstração guiada; decisões de design e tecnologia; evidências de teste e resultados; limitações e aprendizados; melhorias futuras e perguntas.

O arquivo `AirBeat - Apresentação Final.pptx` (nesta pasta) tem estes slides. Campos em laranja no slide são **PREENCHER**: dependem de testes ainda não feitos.

Tempo sugerido: 8 a 10 minutos, com a demonstração em 3.

## Slide 1: Capa

- **O que mostrar:** Equipe, disciplina e data.
- **O que falar:** Apresentar a equipe e o nome. 15 segundos.

## Slide 2: Problema, público e objetivo

- **O que mostrar:** Problema: instrumento caro, barulho, sem retorno sobre o tempo. Público: iniciantes a partir de 12 anos. Objetivo: tocar e treinar pulsação em 5 a 15 minutos, só com câmera.
- **O que falar:** Três problemas de quem começa: instrumento caro, barulho, sem retorno sobre o tempo. Público: iniciantes a partir de 12 anos, em casa ou em aula de musicalização. Objetivo mensurável: tocar e treinar pulsação em sessões de 5 a 15 minutos, só com a câmera.

## Slide 3: Conceito e justificativa de RA

- **O que mostrar:** Tabela RA espelho × RV com óculos. Diferencial: lições, nota em ms, calibragem de latência.
- **O que falar:** RA espelho: a pessoa se vê na tela, com a bateria sobreposta. A RV exigiria óculos, que o guia da disciplina proíbe como dependência, e esconderia as mãos. O diferencial é ensinar: lições, nota em milissegundos e calibragem de latência.

## Slide 4: Demonstração guiada

- **O que mostrar:** Seis passos da demonstração e o plano B pelo modo por toque.
- **O que falar:** Fazer ao vivo, nesta ordem. Se a câmera falhar, trocar para o modo por toque (plano B) sem comentar muito. Tempo: 3 minutos.

## Slide 5: Decisões de design

- **O que mostrar:** Baqueta do pulso ao dedão. Layout v5. Lições lentas a 60 BPM. Visual minimalista, uma cor por peça.
- **O que falar:** Cada decisão veio de teste ou de retorno da professora. O layout mudou quatro vezes. As lições ficaram lentas (60 BPM, um golpe por vez) depois que a professora achou a lição 2 difícil e a 3 quase impossível.

## Slide 6: Decisões de tecnologia

- **O que mostrar:** Tabela de tecnologias e motivos.
- **O que falar:** AR.js não rastreia mãos. MediaPipe roda no navegador, é gratuito e não exige hardware. Canvas 2D porque a cena é plana: A-Frame e Three.js aumentariam o peso sem ganho. Web Audio API pura porque o metrônomo e a nota dependem do relógio do áudio. Sons sintetizados no código: sem direitos autorais.

## Slide 7: Evidências de teste: o que foi verificado

- **O que mostrar:** Testes automáticos, lint, build, CI, fumaça, rede.
- **O que falar:** Aqui vai só o que foi verificado por máquina. Não dizer que o som ou a detecção "funcionam" a partir disso: isso vem das medições com pessoas, no próximo slide.

## Slide 8: Resultados de desempenho e precisão

- **O que mostrar:** PC 1 medido. PC 2 e celulares pendentes (marcados em laranja).
- **O que falar:** PC 1 é o notebook do Luca. Preencher as linhas em laranja com as medições do PC 2 e dos celulares antes de apresentar. A meta do XRD é 24 FPS e 85% de detecção.

## Slide 9: Usabilidade (SUS) e feedback

- **O que mostrar:** Todos os campos aguardam o teste com pessoas.
- **O que falar:** Mostrar a média do SUS (referência 68), o número de participantes e as três falas mais úteis. Citar o que foi corrigido por causa do teste.

## Slide 10: Critérios de sucesso do XRD

- **O que mostrar:** Metas do XRD contra os resultados.
- **O que falar:** Cada linha vem da seção Critérios de Sucesso do XRD. As laranjas dependem de testes que a equipe ainda precisa fazer.

## Slide 11: Limitações e aprendizados

- **O que mostrar:** Limitações e aprendizados em duas colunas.
- **O que falar:** Ser direto sobre os limites. O aprendizado principal: medir antes de ajustar. Cinco rodadas de teste em 17/11 mudaram o detector mais do que qualquer ideia anterior.

## Slide 12: Melhorias futuras e perguntas

- **O que mostrar:** Melhorias futuras, link, equipe e perguntas.
- **O que falar:** Tudo aqui estava fora do escopo por decisão do grupo. Encerrar com o link e abrir para perguntas.
