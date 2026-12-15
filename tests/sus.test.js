import { describe, expect, it } from 'vitest';
import { mean, parseAnswers, susScore } from '../scripts/sus.js';

describe('susScore', () => {
  it('dá 100 para a melhor resposta possível', () => {
    expect(susScore([5, 1, 5, 1, 5, 1, 5, 1, 5, 1])).toBe(100);
  });
  it('dá 0 para a pior resposta possível', () => {
    expect(susScore([1, 5, 1, 5, 1, 5, 1, 5, 1, 5])).toBe(0);
  });
  it('dá 50 para tudo neutro', () => {
    expect(susScore([3, 3, 3, 3, 3, 3, 3, 3, 3, 3])).toBe(50);
  });
  it('calcula um caso misto (exemplo manual)', () => {
    // itens ímpares: 4,4,5,3,4 -> 3+3+4+2+3 = 15; pares: 2,1,2,2,1 -> 3+4+3+3+4 = 17; 32 x 2,5
    expect(susScore([4, 2, 4, 1, 5, 2, 3, 2, 4, 1])).toBe(80);
  });
  it('recusa quantidade errada de itens e valores fora de 1 a 5', () => {
    expect(() => susScore([3, 3, 3])).toThrow();
    expect(() => susScore([3, 3, 3, 3, 3, 3, 3, 3, 3, 6])).toThrow();
    expect(() => susScore([3, 3, 3, 3, 3, 3, 3, 3, 3, 2.5])).toThrow();
  });
});

describe('parseAnswers', () => {
  it('ignora cabeçalho, comentários e linhas vazias', () => {
    const csv =
      'p1,p2,p3,p4,p5,p6,p7,p8,p9,p10\n# teste\n\n5,1,5,1,5,1,5,1,5,1\n3;3;3;3;3;3;3;3;3;3\n';
    expect(parseAnswers(csv)).toEqual([
      [5, 1, 5, 1, 5, 1, 5, 1, 5, 1],
      [3, 3, 3, 3, 3, 3, 3, 3, 3, 3],
    ]);
  });
});

describe('mean', () => {
  it('faz a média', () => {
    expect(mean([100, 50, 0])).toBe(50);
  });
});
