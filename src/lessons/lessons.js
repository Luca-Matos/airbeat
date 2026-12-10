// Lições como DADOS, sem lógica (XRD, Fluxo da Aplicação). O padrão de cada lição vale
// para um compasso e se repete `bars` vezes. `beat` começa em 0 (0,5 = colcheia).
// `hand` é só uma dica na tela ('D' direita, 'E' esquerda); o app não confere a mão.

/**
 * @typedef {object} LessonNote
 * @property {number} beat posição no compasso, em tempos (0 = primeiro tempo)
 * @property {string} piece id da peça em DRUM_KIT
 * @property {'D' | 'E'} [hand]
 */

/**
 * @typedef {object} Lesson
 * @property {string} id
 * @property {number} number
 * @property {string} title
 * @property {string} goal o que fazer, em uma frase, mostrado antes de começar
 * @property {number} bpm
 * @property {number} beatsPerBar
 * @property {number} bars
 * @property {LessonNote[]} pattern
 */

/**
 * Um compasso em que cada nota vem com sua dica de mão.
 * @param {[number, string, ('D' | 'E')?][]} notes [tempo, peça, mão]
 * @returns {LessonNote[]}
 */
const bar = (notes) =>
  notes.map(([beat, piece, hand]) => ({ beat, piece, ...(hand ? { hand } : {}) }));

// Progressão lenta (pedido da professora, 09/12): todas a 60 BPM, um golpe de cada vez e
// no máximo um por segundo. Cada lição acrescenta uma coisa só.
/** @type {Lesson[]} */
export const LESSONS = [
  {
    id: 'pulso-lento',
    number: 1,
    title: 'Primeiras batidas',
    goal: 'Bata na caixa um clique sim, outro não, com qualquer mão.',
    bpm: 60,
    beatsPerBar: 4,
    bars: 4,
    pattern: bar([
      [0, 'snare'],
      [2, 'snare'],
    ]),
  },
  {
    id: 'pulso',
    number: 2,
    title: 'Pulso',
    goal: 'Bata na caixa uma vez a cada clique, com qualquer mão.',
    bpm: 60,
    beatsPerBar: 4,
    bars: 4,
    pattern: bar([
      [0, 'snare'],
      [1, 'snare'],
      [2, 'snare'],
      [3, 'snare'],
    ]),
  },
  {
    id: 'duas-maos',
    number: 3,
    title: 'Duas mãos',
    goal: 'Um golpe por clique, revezando: caixa com a esquerda, tom com a direita.',
    bpm: 60,
    beatsPerBar: 4,
    bars: 4,
    pattern: bar([
      [0, 'snare', 'E'],
      [1, 'tom', 'D'],
      [2, 'snare', 'E'],
      [3, 'tom', 'D'],
    ]),
  },
  {
    id: 'caixa-chimbal',
    number: 4,
    title: 'Caixa e chimbal',
    goal: 'Um golpe por clique, revezando: caixa embaixo (esquerda), chimbal no alto (direita).',
    bpm: 60,
    beatsPerBar: 4,
    bars: 4,
    pattern: bar([
      [0, 'snare', 'E'],
      [1, 'hihat', 'D'],
      [2, 'snare', 'E'],
      [3, 'hihat', 'D'],
    ]),
  },
  {
    id: 'primeiro-groove',
    number: 5,
    title: 'Primeiro ritmo',
    goal: 'Um golpe por clique, revezando: bumbo no meio e caixa.',
    bpm: 60,
    beatsPerBar: 4,
    bars: 4,
    pattern: bar([
      [0, 'kick', 'D'],
      [1, 'snare', 'E'],
      [2, 'kick', 'D'],
      [3, 'snare', 'E'],
    ]),
  },
];
