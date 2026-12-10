import { describe, expect, it } from 'vitest';
import { layoutKit, pieceAt } from '../src/drumKit.js';
import { createHitDetector } from '../src/hitDetector.js';

const kit = layoutKit(1280, 720);
const byId = Object.fromEntries(kit.map((p) => [p.id, p]));
const center = (id) => ({ x: byId[id].cx, y: byId[id].cy });

/** Leva a mão em linha reta por cada trecho [destino, duração em ms], a 30 FPS. */
function play(start, legs) {
  const detector = createHitDetector({ pieceAt: (p) => pieceAt(kit, p) });
  const hits = [];
  let t = 0;
  let from = start;
  hits.push(...detector.update(t, [{ id: 1, point: from }]));
  for (const [to, ms] of legs) {
    const frames = Math.round(ms / (1000 / 30));
    for (let i = 1; i <= frames; i++) {
      t += 1000 / 30;
      const point = {
        x: from.x + ((to.x - from.x) * i) / frames,
        y: from.y + ((to.y - from.y) * i) / frames,
      };
      hits.push(...detector.update(t, [{ id: 1, point }]));
    }
    from = to;
  }
  return hits.map((h) => h.pieceId);
}

describe('golpe de lado nos pratos', () => {
  it.each([
    ['crash', 'snare'],
    ['hihat', 'tom'],
  ])('sair de baixo e chegar de lado no %s toca uma vez', (cymbal, drum) => {
    expect(play(center(drum), [[center(cymbal), 300]])).toEqual([cymbal]);
  });

  it.each(['crash', 'hihat'])('movimento só na horizontal até o %s toca', (cymbal) => {
    expect(play({ x: 0.5, y: byId[cymbal].cy }, [[center(cymbal), 250]])).toEqual([cymbal]);
  });

  it('chegar devagar não toca', () => {
    expect(play(center('snare'), [[center('crash'), 1500]])).toEqual([]);
  });

  it('caixa e tom continuam sem golpe de lado', () => {
    const y = byId.snare.cy;
    expect(play({ x: 0.05, y }, [[center('snare'), 200]])).toEqual([]);
    expect(play({ x: 0.95, y }, [[center('tom'), 200]])).toEqual([]);
  });

  it('bater de cima, passar por baixo do prato e voltar não toca duas vezes', () => {
    const { x } = center('crash');
    expect(
      play({ x, y: 0.02 }, [
        [{ x, y: 0.55 }, 150],
        [{ x, y: 0.25 }, 150],
      ]),
    ).toEqual(['crash']);
  });

  it('dois golpes de lado separados no tempo tocam os dois', () => {
    const out = { x: 0.4, y: 0.25 };
    expect(
      play(out, [
        [center('crash'), 200],
        [center('crash'), 300],
        [out, 200],
        [out, 200],
        [center('crash'), 200],
      ]),
    ).toEqual(['crash', 'crash']);
  });
});
