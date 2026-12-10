import { describe, expect, it } from 'vitest';
import { DRUM_KIT, LESSON } from '../src/config.js';
import {
  approachingTargets,
  calibrationLesson,
  countInNumber,
  planSession,
  targetPose,
} from '../src/lessonPlan.js';
import { LESSONS } from '../src/lessons/lessons.js';

const pieceIds = new Set(DRUM_KIT.pieces.map((p) => p.id));

describe('lições (dados)', () => {
  it('há as lições 1 a 5, em ordem, com ids únicos', () => {
    expect(LESSONS.map((l) => l.number)).toEqual([1, 2, 3, 4, 5]);
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(LESSONS.length);
  });

  it.each(LESSONS)('lição $number usa só peças que existem e cabe no compasso', (lesson) => {
    expect(lesson.pattern.length).toBeGreaterThan(0);
    for (const note of lesson.pattern) {
      expect(pieceIds.has(note.piece), note.piece).toBe(true);
      expect(note.beat).toBeGreaterThanOrEqual(0);
      expect(note.beat).toBeLessThan(lesson.beatsPerBar);
    }
  });

  it.each(LESSONS)('lição $number dura entre 10 e 60 s (experiência total de 5 a 15 min)', (l) => {
    const plan = planSession(l, 0);
    expect(plan.endTime).toBeGreaterThan(10);
    expect(plan.endTime).toBeLessThan(60);
  });
});

describe('progressão para iniciantes', () => {
  it.each(LESSONS)('lição $number: um golpe de cada vez, no máximo um por segundo', (lesson) => {
    const times = planSession(lesson, 0).targets.map((t) => t.time);
    for (let i = 1; i < times.length; i++) {
      expect(times[i] - times[i - 1]).toBeGreaterThanOrEqual(1 - 1e-9);
    }
  });

  it('a primeira lição tem metade dos golpes da segunda', () => {
    expect(planSession(LESSONS[0], 0).targets.length * 2).toBe(
      planSession(LESSONS[1], 0).targets.length,
    );
  });
});

describe('planSession', () => {
  const lesson = LESSONS[1];

  it('conta um compasso e depois põe um alvo por tempo, no relógio do áudio', () => {
    const plan = planSession(lesson, 10, { bpm: 60 });
    expect(plan.clicks).toHaveLength(LESSON.countInBeats + 16);
    expect(plan.clicks.slice(0, LESSON.countInBeats).every((c) => c.countIn)).toBe(true);
    expect(plan.firstTargetTime).toBe(10 + LESSON.countInBeats);
    expect(plan.targets.map((t) => t.time)).toEqual(Array.from({ length: 16 }, (_, i) => 14 + i));
    expect(plan.targets.every((t) => t.pieceId === 'snare')).toBe(true);
    expect(plan.endTime).toBe(10 + 20);
  });

  it('acentua o primeiro tempo de cada compasso', () => {
    const plan = planSession(lesson, 0, { bpm: 60 });
    expect(plan.clicks.filter((c) => c.accent).map((c) => c.time)).toEqual([0, 4, 8, 12, 16]);
  });

  it('colcheias e notas juntas ficam em ordem e com ids sequenciais', () => {
    const mixed = {
      ...lesson,
      bars: 2,
      pattern: [
        { beat: 1, piece: 'snare' },
        { beat: 0, piece: 'hihat' },
        { beat: 0.5, piece: 'snare', hand: /** @type {'E'} */ ('E') },
        { beat: 1, piece: 'hihat' },
      ],
    };
    const plan = planSession(mixed, 0, { bpm: 60 });
    const times = plan.targets.map((t) => t.time);
    expect([...times].sort((a, b) => a - b)).toEqual(times);
    expect(plan.targets.map((t) => t.id)).toEqual(times.map((_, i) => i));
    const atBeat2 = plan.targets.filter((t) => t.time === 5).map((t) => t.pieceId);
    expect(atBeat2.sort()).toEqual(['hihat', 'snare']);
    expect(plan.targets[1]).toMatchObject({ time: 4.5, hand: 'E' });
  });

  it('mostra 1, 2, 3, 4 só durante a contagem', () => {
    const plan = planSession(lesson, 0, { bpm: 60 });
    expect([-0.1, 0, 1.5, 3.9, 4].map((t) => countInNumber(plan, t))).toEqual([
      null,
      1,
      2,
      4,
      null,
    ]);
  });
});

describe('approachingTargets', () => {
  const targets = [0, 1, 2, 3].map((i) => ({ id: i, time: 10 + i, pieceId: 'snare' }));
  const none = () => false;

  it('mostra só os alvos dentro da antecedência, descendo de 0 a 1', () => {
    const items = approachingTargets(targets, 10.05, 1.6, 0.1, none);
    expect(items.map((i) => i.target.id)).toEqual([0, 1]);
    expect(items[0].progress).toBe(1);
    expect(items[1].progress).toBeCloseTo(1 - 0.95 / 1.6);
  });

  it('some depois da janela ou quando já foi julgado', () => {
    expect(approachingTargets(targets, 10.2, 1, 0.1, none).map((i) => i.target.id)).toEqual([1]);
    const items = approachingTargets(targets, 11.05, 1, 0.1, (id) => id === 1);
    expect(items.map((i) => i.target.id)).toEqual([2]);
  });
});

describe('targetPose', () => {
  const piece = { cy: 0.72, hh: 0.15 };

  it('aparece pequeno e inteiro no alto da tela e termina em cima da peça', () => {
    const start = targetPose(piece, 0, 0.5);
    expect(start.scale).toBe(0.5);
    expect(start.cy - piece.hh * start.scale).toBeCloseTo(0);
    expect(targetPose(piece, 1, 0.5)).toEqual({ cy: piece.cy, scale: 1 });
  });

  it('nas peças de cima também desce, sem sair da tela', () => {
    const cymbal = { cy: 0.22, hh: 0.165 };
    const start = targetPose(cymbal, 0, 0.5);
    expect(start.cy).toBeGreaterThan(0);
    expect(start.cy).toBeLessThan(cymbal.cy);
  });
});

describe('calibrationLesson', () => {
  it('pede os golpes da calibragem numa peça só, sem contagem diferente das lições', () => {
    const plan = planSession(calibrationLesson({ bpm: 80, beats: 16, piece: 'snare' }), 0);
    expect(plan.targets).toHaveLength(16);
    expect(plan.secondsPerBeat).toBeCloseTo(0.75);
    expect(new Set(plan.targets.map((t) => t.pieceId))).toEqual(new Set(['snare']));
  });
});
