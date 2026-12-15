// Calcula a nota SUS (System Usability Scale, Brooke, 1996) a partir de respostas de 1 a 5.
// Uso: node scripts/sus.js respostas.csv
// O CSV tem uma linha por participante, com 10 números de 1 a 5 (itens 1 a 10), separados por
// vírgula. Linhas vazias e linhas começando com # são ignoradas. A primeira linha pode ser um
// cabeçalho (é ignorada se não tiver números).
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

/** Quantidade de itens do questionário. */
export const SUS_ITEMS = 10;
/** Nota de referência do SUS (média de muitos estudos), usada como meta no XRD. */
export const SUS_REFERENCE = 68;

/**
 * Nota SUS de um participante, de 0 a 100. Itens ímpares (1, 3, 5, 7, 9) são positivos e
 * contam resposta - 1; itens pares são negativos e contam 5 - resposta. A soma vale x 2,5.
 * @param {number[]} answers dez respostas inteiras de 1 a 5
 * @returns {number}
 */
export function susScore(answers) {
  if (answers.length !== SUS_ITEMS) {
    throw new Error(`O SUS tem ${SUS_ITEMS} itens; recebi ${answers.length}.`);
  }
  let sum = 0;
  answers.forEach((a, i) => {
    if (!Number.isInteger(a) || a < 1 || a > 5) {
      throw new Error(`Resposta inválida no item ${i + 1}: ${a} (use 1 a 5).`);
    }
    sum += i % 2 === 0 ? a - 1 : 5 - a;
  });
  return sum * 2.5;
}

/**
 * Lê as linhas de um CSV de respostas.
 * @param {string} text
 * @returns {number[][]}
 */
export function parseAnswers(text) {
  return text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map((l) => l.split(/[,;]/).map((c) => Number(c.trim())))
    .filter((row) => row.some((n) => Number.isFinite(n) && n !== 0) && !row.some(Number.isNaN));
}

/** @param {number[]} values */
export function mean(values) {
  return values.reduce((s, v) => s + v, 0) / values.length;
}

function main() {
  const file = process.argv[2];
  if (!file) {
    console.error('Uso: node scripts/sus.js respostas.csv');
    process.exit(1);
  }
  const rows = parseAnswers(readFileSync(file, 'utf8'));
  if (rows.length === 0) {
    console.error('Nenhuma linha de respostas encontrada.');
    process.exit(1);
  }
  const scores = rows.map(susScore);
  scores.forEach((s, i) => console.log(`Participante ${i + 1}: ${s}`));
  const avg = mean(scores);
  console.log(`Participantes: ${scores.length}`);
  console.log(`Nota SUS média: ${avg.toFixed(1)} (referência ${SUS_REFERENCE})`);
  console.log(`Mínima ${Math.min(...scores)} · máxima ${Math.max(...scores)}`);
  console.log(avg >= SUS_REFERENCE ? 'Meta do XRD atingida.' : 'Meta do XRD não atingida.');
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main();
