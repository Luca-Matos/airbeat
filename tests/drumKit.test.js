import { describe, expect, it } from 'vitest';
import { DRUM_KIT } from '../src/config.js';
import { layoutKit, pieceAt, pieceDistance } from '../src/drumKit.js';
import { flashLevel } from '../src/render.js';

describe('layoutKit', () => {
  it('monta as 5 peças: chimbal, caixa, tom, prato e bumbo', () => {
    const pieces = layoutKit(1280, 720);
    expect(pieces.map((p) => p.id)).toEqual(['hihat', 'snare', 'tom', 'crash', 'kick']);
  });

  it('peças redondas ficam redondas na tela (mesmo raio em px nos dois eixos)', () => {
    for (const [w, h] of [
      [1280, 720],
      [390, 844],
    ]) {
      for (const p of layoutKit(w, h).filter((x) => x.shape === 'circle')) {
        expect(p.hw * w).toBeCloseTo(p.hh * h, 6);
      }
    }
  });

  it('peças redondas não se sobrepõem em tela larga nem em celular em pé', () => {
    for (const [w, h] of [
      [1280, 720],
      [1920, 1080],
      [390, 844],
      [360, 640],
    ]) {
      const circles = layoutKit(w, h).filter((p) => p.shape === 'circle');
      for (let i = 0; i < circles.length; i++) {
        for (let j = i + 1; j < circles.length; j++) {
          const a = circles[i];
          const b = circles[j];
          const gap = Math.hypot((a.cx - b.cx) * w, (a.cy - b.cy) * h) - a.hw * w - b.hw * w;
          expect(gap, `${a.id}/${b.id} em ${w}x${h}`).toBeGreaterThan(0);
        }
      }
    }
  });

  it('todas as peças cabem inteiras na tela', () => {
    for (const p of layoutKit(1280, 720)) {
      expect(p.cx - p.hw).toBeGreaterThanOrEqual(0);
      expect(p.cx + p.hw).toBeLessThanOrEqual(1);
      expect(p.cy - p.hh).toBeGreaterThanOrEqual(0);
      expect(p.cy + p.hh).toBeLessThanOrEqual(1);
    }
  });
});

describe('pieceAt', () => {
  const pieces = layoutKit(1280, 720);
  const byId = Object.fromEntries(pieces.map((p) => [p.id, p]));

  it('acha a peça pelo centro e devolve null no vazio', () => {
    for (const p of pieces) expect(pieceAt(pieces, { x: p.cx, y: p.cy })).toBe(p.id);
    expect(pieceAt(pieces, { x: 0.5, y: 0.1 })).toBeNull();
  });

  it('aceita a folga de golpe além do desenho', () => {
    const snare = byId.snare;
    // Lado esquerdo: o direito encosta no bumbo e lá vale a peça mais próxima.
    const justOutside = { x: snare.cx - snare.hw * 1.1, y: snare.cy };
    expect(pieceDistance(snare, justOutside)).toBeGreaterThan(1);
    expect(pieceAt(pieces, justOutside)).toBe('snare');
    expect(pieceAt(pieces, justOutside, 1)).toBeNull();
    expect(DRUM_KIT.hitMargin).toBeGreaterThanOrEqual(1);
  });

  it('o bumbo fica no vão entre caixa e tom, abaixo delas, sem encostar nelas', () => {
    for (const [w, h] of [
      [1896, 926],
      [1280, 720],
      [1920, 1080],
    ]) {
      const p = Object.fromEntries(layoutKit(w, h).map((x) => [x.id, x]));
      expect(p.kick.cx).toBeCloseTo(0.5);
      expect(p.kick.cy).toBeGreaterThan(p.snare.cy);
      // Descida vertical até o bumbo não passa pela zona de golpe da caixa nem do tom.
      expect(p.kick.cx - p.kick.hw).toBeGreaterThan(p.snare.cx + p.snare.hw);
      expect(p.kick.cx + p.kick.hw).toBeLessThan(p.tom.cx - p.tom.hw);
      expect(pieceAt(layoutKit(w, h), { x: p.kick.cx, y: p.kick.cy })).toBe('kick');
    }
  });

  it('com a mão em joinha, bater no bumbo não tira o pulso da tela', () => {
    // O pulso fica ~0,26 da altura do palco abaixo do dedão (gravações de 17/11). O golpe
    // dispara ao entrar na peça; batendo até o meio dela, o pulso continua na tela.
    for (const id of ['kick', 'snare', 'tom']) {
      expect(byId[id].cy + 0.26, id).toBeLessThanOrEqual(1);
    }
  });

  it('chimbal e prato ficam no alto, inteiros acima da caixa e do tom (layout v5)', () => {
    for (const [w, h] of [
      [1280, 720],
      [1920, 1080],
      [640, 480],
    ]) {
      const p = Object.fromEntries(layoutKit(w, h).map((x) => [x.id, x]));
      for (const high of [p.hihat, p.crash]) {
        for (const low of [p.snare, p.tom, p.kick]) {
          expect(high.cy + high.hh, `${high.id}/${low.id} em ${w}x${h}`).toBeLessThan(
            low.cy - low.hh,
          );
        }
      }
    }
  });

  it('descer do alto até o centro da caixa ou do tom não cruza um prato', () => {
    for (const [w, h] of [
      [1896, 926],
      [1280, 720],
      [1280, 960],
      [390, 844],
    ]) {
      const kit = layoutKit(w, h);
      for (const id of ['snare', 'tom']) {
        const piece = kit.find((p) => p.id === id);
        for (let y = 0; y <= piece.cy; y += 0.01) {
          const under = pieceAt(kit, { x: piece.cx, y });
          expect([null, id], `${id} em ${w}x${h}, y ${y.toFixed(2)}`).toContain(under);
        }
      }
    }
  });

  it('em tela 4:3 o teto pela largura não encolhe as peças', () => {
    const [snare] = layoutKit(640, 480).filter((p) => p.id === 'snare');
    expect(snare.hh * 480).toBeCloseTo(DRUM_KIT.radius * 480, 6);
  });

  it('prato à esquerda e chimbal à direita, nas pontas (layout v5)', () => {
    expect(byId.crash.cx).toBeLessThan(byId.snare.cx);
    expect(byId.hihat.cx).toBeGreaterThan(byId.tom.cx);
  });

  it('chimbal e prato ficam ao alcance (fora dos 15% das bordas) e são maiores', () => {
    expect(byId.crash.cx).toBeGreaterThanOrEqual(0.15);
    expect(byId.hihat.cx).toBeLessThanOrEqual(0.85);
    expect(byId.hihat.hw).toBeGreaterThan(byId.snare.hw);
    expect(byId.crash.hw).toBeGreaterThan(byId.snare.hw);
  });
});

describe('flashLevel', () => {
  it('vai de 1 no golpe a 0 em flashMs', () => {
    expect(flashLevel(undefined, 100)).toBe(0);
    expect(flashLevel(100, 100, 200)).toBe(1);
    expect(flashLevel(100, 200, 200)).toBeCloseTo(0.5);
    expect(flashLevel(100, 300, 200)).toBe(0);
  });
});
