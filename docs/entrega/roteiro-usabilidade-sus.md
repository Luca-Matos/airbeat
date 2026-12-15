# Roteiro do teste de usabilidade com SUS

Plano de Projeto: 5 a 8 pessoas do público (iniciantes em ritmo), **sem explicação prévia**,
observação e questionário SUS (meta de referência: 68). Cada sessão dura cerca de 15 minutos.
Uma pessoa da equipe conduz; a outra observa e anota.

## Preparação

- [ ] Link aberto em `https://luca-matos.github.io/airbeat/` no Chrome, tela cheia, sem `?debug=1`.
- [ ] Luz de frente, fundo liso, notebook sobre a mesa e espaço de 1 metro à frente da câmera.
- [ ] Papel e caneta ou a planilha de registro (tabela no fim deste arquivo).
- [ ] O participante não viu o app antes e não conhece a equipe de perto, se possível.
- [ ] Não ensinar: se travar, esperar 20 segundos e anotar onde travou antes de ajudar.

## Fala de abertura (ler igual para todos)

> Obrigado por ajudar. Estamos testando o aplicativo, não você: não existe resposta errada.
> O aplicativo é uma bateria que aparece na tela e responde às suas mãos, pela câmera. Vou pedir
> algumas tarefas e quero que você pense em voz alta, falando o que está tentando fazer. Eu não vou
> explicar como se usa, porque queremos ver se o aplicativo se explica sozinho. Você pode parar a
> qualquer momento. O vídeo da câmera não é gravado nem enviado: fica só neste computador. Vou
> anotar o que acontece, sem registrar seu nome.

Pedir o consentimento oral e anotar **sim** na ficha. Idade mínima do público: 12 anos; para menores,
combinar com o responsável.

## Perfil (antes de começar)

1. Idade (faixa): 12–17 / 18–25 / 26–40 / 41+.
2. Já tocou algum instrumento? (nunca / pouco / regularmente).
3. Já usou aplicativo ou jogo de ritmo? (nunca / já / usa).

## Tarefas (sem ensinar)

| #   | Tarefa dita ao participante                                            | Sucesso quando…                                      | Medir                                                               |
| --- | ---------------------------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------- |
| T1  | "Abra o aplicativo e prepare-se para tocar."                           | Chega ao menu depois da tela Posicione-se.           | Tempo; travou? onde?                                                |
| T2  | "Toque a bateria como quiser, por um minuto."                          | Faz ao menos 5 golpes que tocam, em 3 peças.         | Golpes feitos × que tocaram (estimar); mão que a pessoa usou.       |
| T3  | "Faça a primeira lição."                                               | Chega à tela de resultado (pode pular a calibragem). | Nota; entendeu o contorno que desce? entendeu "Perfeito/Bom/Errou"? |
| T4  | "Repita a lição e tente melhorar a nota."                              | Termina a segunda tentativa.                         | Nota 1 × nota 2.                                                    |
| T5  | "Agora faça a lição 3 (duas mãos)."                                    | Chega ao resultado.                                  | Nota; usou as duas mãos?                                            |
| T6  | "Imagine que a câmera não funciona. Toque do mesmo jeito, sem câmera." | Encontra "Tocar sem câmera" e toca.                  | Achou sozinho? em quanto tempo?                                     |

## Observação (marcar durante a sessão)

- Onde hesitou ou pediu ajuda (tela e momento).
- Frases em voz alta, principalmente confusão ("não sei onde bater", "não tocou").
- Golpes que não tocaram, golpes que tocaram duas vezes.
- Se entendeu que precisa deixar a baqueta acima da peça entre os golpes.
- Sinais de desconforto: braço cansado, olhar para as mãos, afastar-se da câmera.
- Erros ou travamentos do aplicativo (anotar horário, tela e o que a pessoa fez).

## Questionário SUS (System Usability Scale)

Entregar impresso, em português. Escala de **1 (discordo totalmente) a 5 (concordo totalmente)**.
Texto em português escrito pela equipe a partir do SUS original (Brooke, 1996). Se a professora
exigir uma tradução validada, trocar pelas frases dela e citar a fonte no Plano de Projeto.

1. Acho que gostaria de usar este sistema com frequência.
2. Considerei o sistema desnecessariamente complexo.
3. Achei o sistema fácil de usar.
4. Acho que precisaria de ajuda de uma pessoa com conhecimentos técnicos para usar o sistema.
5. Considerei que as várias funções do sistema estavam bem integradas.
6. Achei que o sistema apresentava muita inconsistência.
7. Imagino que a maioria das pessoas aprenderia a usar este sistema rapidamente.
8. Considerei o sistema muito complicado de usar.
9. Senti-me muito confiante ao usar o sistema.
10. Precisei aprender várias coisas novas antes de conseguir usar o sistema.

### Cálculo

- Itens ímpares (1, 3, 5, 7, 9): contribuição = resposta − 1.
- Itens pares (2, 4, 6, 8, 10): contribuição = 5 − resposta.
- Nota do participante = soma das dez contribuições × 2,5 (resultado de 0 a 100).
- Nota do sistema = média das notas dos participantes. Meta do XRD: **68 ou mais**.

Para calcular, criar `respostas.csv` com uma linha por participante (dez números separados por
vírgula, na ordem dos itens) e rodar:

```bash
node scripts/sus.js respostas.csv
```

O script imprime a nota de cada pessoa, a média, o mínimo, o máximo e se a meta foi atingida.
(A conta está testada em `tests/sus.test.js`.)

## Perguntas abertas (experiência)

1. O que foi mais divertido?
2. O que foi mais difícil ou confuso?
3. As lições ficaram claras? O contorno que desce ajudou a saber quando bater?
4. Como foi a sensação de resposta: o som saiu quando você esperava?
5. O que você mudaria primeiro?
6. Você usaria de novo? Em que situação?

## Ficha de registro (copiar uma por pessoa)

| Campo                     | Valor |
| ------------------------- | ----- |
| Participante (P1, P2…)    |       |
| Data, local e dispositivo |       |
| Faixa de idade            |       |
| Experiência com música    |       |
| Consentimento oral        |       |
| T1 (tempo / travou)       |       |
| T2 (golpes / peças)       |       |
| T3 (nota / observações)   |       |
| T4 (nota 1 → nota 2)      |       |
| T5 (nota)                 |       |
| T6 (achou sozinho?)       |       |
| Erros do aplicativo       |       |
| Respostas SUS (1 a 10)    |       |
| Nota SUS                  |       |
| Respostas abertas         |       |

## O que fazer com os resultados

1. Passar as respostas ao `scripts/sus.js` e anotar a média no Plano de Projeto (seção 8) e nos slides.
2. Para cada problema que apareceu em **2 ou mais pessoas**, abrir um cartão no Trello (etiqueta
   Bug ou Melhoria) com passos, dispositivo e prioridade.
3. Correção de bug de prioridade Alta entra antes de 17/12; o resto vira "melhorias futuras".
4. Registrar o resumo em `docs/TESTES.md`, sem nomes.
