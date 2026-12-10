// Inicialização e fluxo de telas do AirBeat.
import './style.css';
import { createAudioEngine } from './audio/engine.js';
import { CameraError, startCamera } from './camera.js';
import {
  CALIBRATION,
  CAMERA,
  DEBUG,
  HIT,
  LESSON,
  POSITIONING,
  SCORING,
  VIDEO_FIT,
} from './config.js';
import {
  createDebugPanel,
  createReplaySource,
  createRollingMedian,
  downloadJson,
  pickJsonFile,
} from './debug.js';
import { layoutKit, pieceAt } from './drumKit.js';
import { createMonotonicClock, startAnimationLoop, startFrameLoop } from './frameLoop.js';
import { createHandPipeline } from './handPipeline.js';
import { createHandTracker } from './handTracker.js';
import { createLandmarkRecorder, parseRecording } from './landmarkRecording.js';
import { approachingTargets, calibrationLesson, countInNumber } from './lessonPlan.js';
import { LESSONS } from './lessons/lessons.js';
import {
  clear,
  drawFeedback,
  drawHands,
  drawKit,
  drawSticks,
  drawTargets,
  fitCanvas,
  toStage,
} from './render.js';
import { calibrationOffset } from './scoring.js';
import { load, save } from './storage.js';
import { fillCalibrationIntro, fillCalibrationResult } from './ui/calibrationScreen.js';
import { stagePointFromClient, touchHit } from './touchInput.js';
import { adjustTuning, defaultTuning, describeTuning } from './tuning.js';
import { createHandsHint } from './ui/handsHint.js';
import { startLessonRun } from './ui/lessonRun.js';
import { fillLessonIntro, fillResult, renderLessonList } from './ui/lessonScreens.js';
import { createMetronomeControls } from './ui/metronomeControls.js';
import {
  createPositionHold,
  handFullyVisible,
  handSize,
  POSITION_MESSAGES,
  positionStatus,
} from './ui/positioning.js';
import { showError, showLoading, showScreen } from './ui/screens.js';

const stage = document.getElementById('stage');
const video = /** @type {HTMLVideoElement} */ (document.getElementById('camera'));
const canvas = /** @type {HTMLCanvasElement} */ (document.getElementById('overlay'));
const ctx = canvas.getContext('2d');
const hint = createHandsHint(document.getElementById('hint'));
const debugPanel = createDebugPanel(document.getElementById('debug'), {
  onRecordToggle: toggleRecording,
  onReplayRequest: startReplay,
  onResetCounters: resetCounters,
  onKey: retune,
});

const toolbar = document.getElementById('toolbar');
const positionText = document.getElementById('position-text');
const positionProgress = document.getElementById('position-progress');
const metroGroup = document.getElementById('metro-group');
const metronome = createMetronomeControls(toolbar, () => audio);
window.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Escape' && isPlaying()) {
    enterMenu();
    return;
  }
  if (mode !== 'free') return;
  // Tecla de atalho não pode disparar junto com o clique num botão focado.
  if (metronome.handleKey(e.key.toLowerCase())) e.preventDefault();
});

/**
 * Tela atual enquanto a câmera está aberta. A câmera e o rastreamento seguem ligados
 * em todas; só o modo livre e a lição desenham a bateria e tocam. 'menu' vale também
 * para a lista de lições e o resultado.
 * @type {'off' | 'position' | 'menu' | 'free' | 'lesson'}
 */
let mode = 'off';
const isPlaying = () => mode === 'free' || mode === 'lesson';

/** Lição escolhida e a sessão dela em andamento. */
/** @type {import('./lessons/lessons.js').Lesson | null} */
let lesson = null;
/** @type {null | ReturnType<typeof startLessonRun>} */
let run = null;
/** A sessão em andamento é uma lição ou a calibragem (mesmo motor de alvos). */
let runKind = /** @type {'lesson' | 'calibration'} */ ('lesson');
let hintText = '';
/** Calibragem salva por tipo de entrada (câmera e toque têm atrasos diferentes). */
/** @type {Record<string, { offsetMs: number, used: number, date: string }>} */
let calibrations = load('calibration', {}) ?? {};
/** Lição a abrir depois da calibragem (a primeira vez, a calibragem vem antes da lição). */
/** @type {import('./lessons/lessons.js').Lesson | null} */
let afterCalibration = null;
/** "Pular" na calibragem vale até fechar a página. */
let skippedCalibration = false;
/**
 * De onde vêm os golpes: câmera (mãos rastreadas) ou só toque/clique, sem câmera.
 * O toque também funciona com a câmera ligada.
 * @type {'camera' | 'touch'}
 */
let input = 'camera';
const positionHold = createPositionHold();

// O relógio vive fora da sessão: ao tentar de novo, o timestamp continua crescendo.
const clock = createMonotonicClock();
video.style.objectFit = VIDEO_FIT;

/** @type {null | Awaited<ReturnType<typeof createHandTracker>>} */
let tracker = null;
/** @type {null | { stop: () => void }} */
let camera = null;
/** @type {null | (() => void)} */
let stopLoop = null;
/** @type {null | ReturnType<typeof createAudioEngine>} */
let audio = null;

/** Peças posicionadas para o tamanho atual do palco; refeitas quando a tela muda. */
/** @type {import('./drumKit.js').KitPiece[]} */
let pieces = [];
let piecesFor = '';
/** @type {Record<string, number>} ms do último golpe em cada peça (para o brilho) */
const lastHitAt = {};
// Parâmetros de golpe em uso; o painel de debug muda ao vivo (ver tuning.js).
let tuning = defaultTuning();
let pipeline = createPipeline();

function createPipeline() {
  return createHandPipeline({ pieceAt: (p) => pieceAt(pieces, p), config: tuning });
}

/** @param {string} key */
function retune(key) {
  const next = adjustTuning(tuning, key);
  if (!next) return;
  tuning = next;
  pipeline = createPipeline();
}

// Debug: gravação, reprodução e contagem de golpes (teste informal "20 golpes de cada mão").
const recorder = createLandmarkRecorder();
/** @type {null | ReturnType<typeof createReplaySource>} */
let replay = null;
/** @type {null | { t: number, view: import('./render.js').View }} */
let lastFrame = null;
const counters = {
  left: 0,
  right: 0,
  /** golpes das duas mãos com até DEBUG.simultaneousMs entre eles */
  together: 0,
  /** @type {Record<string, number>} */ byPiece: {},
  /** @type {Record<number, number>} ms do último golpe de cada mão */ lastByHand: {},
};

// Medição de atraso. O Chrome informa em captureTime quando a câmera capturou o quadro
// (mesmo relógio do performance.now), então dá para medir câmera -> detecção e
// câmera -> som tocado. Falta só a saída do áudio, que o navegador estima à parte.
const camToDetect = createRollingMedian(DEBUG.latencySamples);
const camToSound = createRollingMedian(DEBUG.latencySamples);
/** @type {number | undefined} captureTime do quadro em processamento */
let frameCaptureTime;
/** @type {number | undefined} FPS que a câmera de fato entregou */
let cameraFps;

/**
 * Cria o áudio. Tem que rodar de forma síncrona dentro do clique (antes de qualquer
 * await), senão o navegador mantém o AudioContext suspenso.
 */
function ensureAudio() {
  try {
    if (audio) audio.resume();
    else audio = createAudioEngine();
  } catch (err) {
    // Sem áudio o app ainda mostra as mãos e as peças; o aviso fica no console.
    console.warn('Áudio indisponível', err);
  }
}

async function start() {
  ensureAudio();
  stopSession();
  showLoading('Abrindo a câmera e carregando o rastreamento das mãos…');

  // O modelo (~8 MB) e o wasm carregam enquanto o usuário responde à permissão.
  const [cam, trk] = await Promise.allSettled([
    startCamera(video),
    tracker ? Promise.resolve(tracker) : createHandTracker(),
  ]);
  if (trk.status === 'fulfilled') tracker = trk.value;
  if (cam.status === 'fulfilled') camera = cam.value;

  if (cam.status === 'rejected') {
    console.warn(cam.reason);
    stopSession();
    showError(
      cam.reason instanceof CameraError ? cam.reason.message : 'Não foi possível abrir a câmera.',
    );
    return;
  }
  if (trk.status === 'rejected') {
    console.error(trk.reason);
    stopSession();
    showError(
      'Não foi possível carregar o rastreamento das mãos. Confira a conexão e tente de novo.',
    );
    return;
  }

  // Se a câmera for desconectada ou tomada por outro app, a trilha termina.
  for (const track of video.srcObject.getVideoTracks()) {
    track.addEventListener('ended', () => fail('A câmera foi desligada ou desconectada.'), {
      once: true,
    });
  }
  cameraFps = video.srcObject.getVideoTracks()[0]?.getSettings().frameRate;
  stage.hidden = false;
  stopLoop = startFrameLoop(video, onFrame, clock);
  enterPosition();
}

function enterPosition() {
  stopRun();
  mode = 'position';
  metronome.stop();
  toolbar.hidden = true;
  hint.reset();
  positionHold('none', 0);
  showScreen('position');
}

function enterMenu() {
  stopRun();
  mode = 'menu';
  metronome.stop();
  toolbar.hidden = true;
  hint.reset();
  // Sem câmera não há o que posicionar.
  document.getElementById('menu-position').hidden = input === 'touch';
  showScreen('menu');
  document.getElementById('menu-free').focus();
}

function enterFreePlay() {
  mode = 'free';
  pipeline.reset();
  audio?.resume();
  toolbar.hidden = false;
  metroGroup.hidden = false;
  showScreen(null);
  if (input === 'touch') hint.message('Toque ou clique nas peças');
}

/** Texto no balão do topo, sem mexer no DOM a cada quadro. */
function setHint(/** @type {string} */ text) {
  if (text === hintText) return;
  hintText = text;
  hint.message(text);
}

function stopRun() {
  run?.stop();
  run = null;
  hintText = '';
}

/** @returns {number | undefined} ms, da calibragem salva para a entrada atual */
function calibrationOffsetMs() {
  const value = calibrations[input]?.offsetMs;
  return Number.isFinite(value) ? value : undefined;
}

/** Tela "fora do jogo" (lista, apresentação, resultado): sem bateria nem barra. */
function enterOverlay(/** @type {'lessons' | 'lesson' | 'result' | 'calibration'} */ screen) {
  stopRun();
  mode = 'menu';
  metronome.stop();
  toolbar.hidden = true;
  hint.reset();
  showScreen(screen);
}

function enterLessons() {
  enterOverlay('lessons');
  renderLessonList(LESSONS, load('progress', {}), enterLessonIntro)?.focus();
}

/** @param {import('./lessons/lessons.js').Lesson} next */
function enterLessonIntro(next) {
  // Primeira vez: calibrar antes (proposta do plano da calibração), com opção de pular.
  if (calibrationOffsetMs() === undefined && !skippedCalibration) {
    enterCalibration(next);
    return;
  }
  lesson = next;
  fillLessonIntro(next, calibrationOffsetMs() !== undefined);
  enterOverlay('lesson');
  document.getElementById('lesson-go').focus();
}

/** @param {import('./lessons/lessons.js').Lesson | null} then lição a abrir depois */
function enterCalibration(then) {
  afterCalibration = then;
  fillCalibrationIntro(input, calibrationOffsetMs());
  enterOverlay('calibration');
  document.getElementById('calibration-go').focus();
}

function leaveCalibration() {
  if (afterCalibration) enterLessonIntro(afterCalibration);
  else enterMenu();
}

function startLesson() {
  if (lesson) startRun('lesson', lesson, { offsetMs: calibrationOffsetMs() ?? 0 });
}

function startCalibration() {
  // Janela larga: a calibragem existe justamente para medir atrasos grandes.
  startRun('calibration', calibrationLesson(CALIBRATION), {
    offsetMs: 0,
    windows: { ...SCORING, goodMs: CALIBRATION.windowMs },
  });
}

/**
 * @param {'lesson' | 'calibration'} kind
 * @param {import('./lessons/lessons.js').Lesson} what
 * @param {Parameters<typeof startLessonRun>[2]} options
 */
function startRun(kind, what, options) {
  if (!audio) {
    showError('Sem áudio neste navegador: as lições e a calibragem precisam do metrônomo.');
    return;
  }
  // Dentro do clique em Começar: o navegador deixa o áudio voltar.
  audio.resume();
  stopRun();
  pipeline.reset();
  run = startLessonRun(audio, what, options);
  runKind = kind;
  mode = 'lesson';
  toolbar.hidden = false;
  metroGroup.hidden = true;
  showScreen(null);
}

/**
 * A cada quadro da lição: fecha os alvos vencidos, desenha os que descem e a nota de
 * cada golpe, e mostra a contagem.
 * @param {import('./render.js').View} view
 */
function updateLesson(view) {
  if (!run) return;
  const perfNow = performance.now();
  const { now, done } = run.update(perfNow);
  if (runKind === 'calibration') {
    updateCalibration(now, done);
    return;
  }
  if (!lesson) return;
  const items = approachingTargets(
    run.plan.targets,
    now,
    LESSON.approachMs / 1000,
    SCORING.goodMs / 1000,
    (id) => run.judge.resultOf(id) !== null,
  );
  drawTargets(ctx, pieces, view, items, LESSON.approachStartScale);
  drawFeedback(ctx, pieces, view, run.feedback, perfNow, LESSON.feedbackMs);
  const count = countInNumber(run.plan, now);
  if (count) setHint(`${count}…`);
  else if (now < run.plan.startTime) setHint('Prepare-se');
  else setHint(`Lição ${lesson.number} · ${lesson.title}`);
  if (done) finishLesson();
}

/**
 * Calibragem: guiada só pelo som (sem alvos desenhados), com a contagem de golpes.
 * @param {number} now s, instante ouvido
 * @param {boolean} done
 */
function updateCalibration(now, done) {
  const count = countInNumber(run.plan, now);
  if (count) setHint(`${count}…`);
  else if (now < run.plan.startTime) setHint('Prepare-se');
  else setHint(`Bata junto com o clique · ${run.rawDiffs.length} de ${CALIBRATION.beats}`);
  if (done) finishCalibration();
}

function finishCalibration() {
  if (!run) return;
  const result = calibrationOffset(run.rawDiffs, CALIBRATION);
  if (result.ok) {
    calibrations = {
      ...calibrations,
      [input]: { offsetMs: result.offsetMs, used: result.used, date: new Date().toISOString() },
    };
    save('calibration', calibrations);
  }
  fillCalibrationResult(result);
  enterOverlay('calibration');
  document.getElementById(result.ok ? 'calibration-continue' : 'calibration-go').focus();
}

function finishLesson() {
  if (!run || !lesson) return;
  const summary = run.judge.summary();
  const best = load('progress', /** @type {Record<string, number>} */ ({}));
  const previous = best[lesson.id];
  const improved = previous !== undefined && summary.score > previous;
  if (previous === undefined || improved) {
    best[lesson.id] = summary.score;
    save('progress', best);
  }
  const hasNext = LESSONS.indexOf(lesson) < LESSONS.length - 1;
  fillResult(lesson, summary, hasNext, improved);
  enterOverlay('result');
  document.getElementById(hasNext ? 'result-next' : 'result-retry').focus();
}

function nextLesson() {
  const next = LESSONS[LESSONS.indexOf(/** @type {any} */ (lesson)) + 1];
  if (next) enterLessonIntro(next);
}

/** Plano B sem câmera: a bateria aparece sobre fundo escuro e toca por toque ou clique. */
function startTouchOnly() {
  ensureAudio();
  stopSession();
  input = 'touch';
  stage.classList.add('touch-only');
  stage.hidden = false;
  stopLoop = startAnimationLoop(onFrame, clock);
  enterMenu();
}

/** Golpes por toque ou clique numa peça, com ou sem câmera. */
function onPointerDown(/** @type {PointerEvent} */ e) {
  if (!isPlaying()) return;
  const point = stagePointFromClient(e.clientX, e.clientY, canvas.getBoundingClientRect());
  // performance.now() é o relógio dos quadros: o brilho e a nota usam a mesma régua.
  const hit = touchHit(pieces, point, performance.now());
  if (!hit) return;
  e.preventDefault();
  onHit(hit, [{ id: hit.handId, point }]);
}

/**
 * Mãos deste quadro: da gravação em reprodução (debug) ou do rastreador.
 * @param {number} timestampMs
 */
function readHands(timestampMs) {
  if (input === 'touch') return { hands: [], detectMs: 0 };
  if (replay) {
    const hands = replay.handsAt(timestampMs);
    if (hands) return { hands, detectMs: 0 };
    replay = null;
    pipeline.reset();
  }
  const t0 = performance.now();
  const hands = tracker.detect(video, timestampMs);
  return { hands, detectMs: performance.now() - t0 };
}

/**
 * @param {number} timestampMs
 * @param {{ captureTime?: number }} [metadata]
 */
function onFrame(timestampMs, metadata) {
  frameCaptureTime = replay ? undefined : metadata?.captureTime;
  let frame;
  try {
    frame = readHands(timestampMs);
  } catch (err) {
    console.error(err);
    fail('O rastreamento das mãos parou. Tente de novo.');
    return;
  }
  const { hands, detectMs } = frame;
  if (frameCaptureTime) camToDetect.add(performance.now() - frameCaptureTime);

  const fitted = fitCanvas(canvas, ctx);
  /** @type {import('./render.js').View} */
  const view = {
    // Sem câmera o quadro "é" o próprio canvas (só para toStage não dividir por zero).
    videoWidth: video.videoWidth || fitted.width,
    videoHeight: video.videoHeight || fitted.height,
    ...fitted,
    fit: VIDEO_FIT,
    mirrored: video.classList.contains('mirrored'),
  };
  const size = `${view.width}x${view.height}`;
  if (size !== piecesFor) {
    pieces = layoutKit(view.width, view.height);
    piecesFor = size;
  }
  lastFrame = { t: timestampMs, view };
  if (recorder.recording && !recorder.add(timestampMs, hands)) toggleRecording();

  const { tracked, bases, hits, states } = pipeline.process(timestampMs, hands, view);
  // Fora do jogo a detecção roda (mantém a velocidade em dia), mas não toca.
  if (isPlaying()) for (const hit of hits) onHit(hit, tracked);

  clear(ctx, view);
  if (isPlaying()) {
    const aimed = new Set(tracked.map((h) => pieceAt(pieces, h.point)).filter(Boolean));
    drawKit(ctx, pieces, view, lastHitAt, timestampMs, aimed);
  }
  if (mode === 'lesson') updateLesson(view);
  if (debugPanel.visible || mode === 'position') drawHands(ctx, hands, view);
  drawSticks(ctx, tracked, bases, view);

  if (mode === 'position') updatePosition(hands, view, timestampMs);
  if (mode === 'free') {
    metronome.update();
    if (input === 'camera') hint.update(hands.length, timestampMs);
  }
  debugPanel.update(timestampMs, detectMs, {
    hands: hands.length,
    delegate: replay ? 'gravação' : input === 'touch' ? 'toque' : tracker.delegate,
    videoWidth: video.videoWidth,
    videoHeight: video.videoHeight,
    extra: [
      ...debugLines(states, timestampMs),
      `tamanho da mão: ${
        hands
          .map((h) =>
            handSize(
              h.map((p) => toStage(p, view)),
              view,
            ).toFixed(2),
          )
          .join(' · ') || '-'
      } (máx. ${POSITIONING.maxHandSize})`,
    ],
  });
}

/**
 * @param {{ x: number, y: number }[][]} hands
 * @param {import('./render.js').View} view
 * @param {number} now
 */
function updatePosition(hands, view, now) {
  const staged = hands.map((h) => h.map((p) => toStage(p, view)));
  const allInside = staged.every((h) => handFullyVisible(h));
  const largest = Math.max(0, ...staged.map((h) => handSize(h, view)));
  const status = positionStatus(hands.length, allInside, largest);
  const { progress, ready } = positionHold(status, now);
  if (positionText.textContent !== POSITION_MESSAGES[status]) {
    positionText.textContent = POSITION_MESSAGES[status];
  }
  positionProgress.style.width = `${Math.round(progress * 100)}%`;
  if (ready) enterMenu();
}

/**
 * @param {import('./hitDetector.js').HitEvent} hit
 * @param {{ id: number, point: { x: number } }[]} tracked
 */
function onHit(hit, tracked) {
  const piece = pieces.find((p) => p.id === hit.pieceId);
  if (!piece) return;
  // Tocar já, sem agendar: cada ms aqui é latência que o usuário sente.
  audio?.play(/** @type {any} */ (piece.sound));
  if (mode === 'lesson') run?.hit(piece.id, hit.t);
  if (frameCaptureTime) camToSound.add(performance.now() - frameCaptureTime);
  lastHitAt[piece.id] = hit.t;
  const other = Object.entries(counters.lastByHand).some(
    ([id, t]) => Number(id) !== hit.handId && hit.t - t <= DEBUG.simultaneousMs,
  );
  if (other) counters.together++;
  counters.lastByHand[hit.handId] = hit.t;
  const x = tracked.find((h) => h.id === hit.handId)?.point.x ?? 0.5;
  if (x < 0.5) counters.left++;
  else counters.right++;
  counters.byPiece[piece.id] = (counters.byPiece[piece.id] ?? 0) + 1;
}

/**
 * @param {import('./hitDetector.js').HandState[]} states
 * @param {number} now
 */
function debugLines(states, now) {
  const lines = [
    `${describeTuning(tuning)} · intervalo ${HIT.minIntervalMs} ms`,
    ...states.map(
      (s) =>
        `mão ${s.id}: vy ${s.vy.toFixed(2)}/s · ${s.pieceId ?? '-'}${s.armed ? '' : ' · desarmada'}`,
    ),
    `golpes: esq ${counters.left} · dir ${counters.right} · juntos ${counters.together} · ` +
      (pieces.map((p) => `${p.label} ${counters.byPiece[p.id] ?? 0}`).join(' ') || '-'),
  ];
  const out = audio?.outputLatencyMs();
  lines.push(
    audio ? `áudio: ${audio.ctx.state} · saída ~${out.toFixed(0)} ms` : 'áudio: indisponível',
  );
  const cal = calibrationOffsetMs();
  lines.push(`calibragem (${input}): ${cal === undefined ? 'não feita' : `${cal} ms`}`);
  const cd = camToDetect.read();
  const cs = camToSound.read();
  const fmt = (/** @type {number | null} */ v) => (v === null ? '?' : v.toFixed(0));
  lines.push(
    `câmera ${cameraFps ? cameraFps.toFixed(0) : '?'} FPS (pedido ${CAMERA.idealFrameRate}) · ` +
      `captura→detecção ${fmt(cd)} ms`,
  );
  lines.push(
    cs === null
      ? 'atraso do golpe: dê alguns golpes para medir'
      : `atraso do golpe: captura→som ${fmt(cs)} ms + saída ${fmt(out ?? null)} ms ≈ ${fmt(cs + (out ?? 0))} ms`,
  );
  if (recorder.recording) lines.push(`● gravando ${(recorder.elapsed(now) / 1000).toFixed(1)} s`);
  if (replay) lines.push('▶ reproduzindo gravação');
  return lines;
}

function resetCounters() {
  counters.left = 0;
  counters.right = 0;
  counters.byPiece = {};
  counters.together = 0;
  counters.lastByHand = {};
}

function toggleRecording() {
  if (!lastFrame) return;
  if (!recorder.recording) {
    recorder.start(lastFrame.t, lastFrame.view);
    return;
  }
  const rec = recorder.stop();
  const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-');
  // Guarda junto os parâmetros em uso, para reproduzir a gravação nas mesmas condições.
  if (rec) rec.tuning = tuning;
  if (rec) downloadJson(`airbeat-landmarks-${stamp}.json`, rec);
}

async function startReplay() {
  try {
    const data = await pickJsonFile();
    if (!data) return;
    replay = createReplaySource(parseRecording(data).frames);
    pipeline.reset();
  } catch (err) {
    console.warn(err);
    alert(err instanceof Error ? err.message : 'Não foi possível ler a gravação.');
  }
}

/** @param {string} message */
function fail(message) {
  stopSession();
  showError(message);
}

function stopSession() {
  mode = 'off';
  toolbar.hidden = true;
  metronome.stop();
  stopLoop?.();
  stopLoop = null;
  camera?.stop();
  camera = null;
  video.srcObject = null;
  replay = null;
  stopRun();
  input = 'camera';
  stage.classList.remove('touch-only');
  hint.reset();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stage.hidden = true;
}

document.getElementById('start').addEventListener('click', start);
document.getElementById('start-touch').addEventListener('click', startTouchOnly);
document.getElementById('error-touch').addEventListener('click', startTouchOnly);
canvas.addEventListener('pointerdown', onPointerDown);
document.getElementById('position-skip').addEventListener('click', enterMenu);
document.getElementById('menu-free').addEventListener('click', enterFreePlay);
document.getElementById('menu-position').addEventListener('click', enterPosition);
document.getElementById('menu-lessons').addEventListener('click', enterLessons);
document.getElementById('lessons-back').addEventListener('click', enterMenu);
document.getElementById('lesson-go').addEventListener('click', startLesson);
document.getElementById('lesson-back').addEventListener('click', enterLessons);
document.getElementById('result-retry').addEventListener('click', startLesson);
document.getElementById('result-next').addEventListener('click', nextLesson);
document.getElementById('result-menu').addEventListener('click', enterMenu);
document.getElementById('menu-calibrate').addEventListener('click', () => enterCalibration(null));
document.getElementById('calibration-go').addEventListener('click', startCalibration);
document.getElementById('calibration-continue').addEventListener('click', leaveCalibration);
document.getElementById('calibration-skip').addEventListener('click', () => {
  if (calibrationOffsetMs() === undefined) skippedCalibration = true;
  leaveCalibration();
});
document.getElementById('to-menu').addEventListener('click', enterMenu);
document.getElementById('retry').addEventListener('click', start);
// O navegador suspende o áudio em segundo plano; ao voltar, retoma.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') audio?.resume();
});
// Voltando pelo histórico (bfcache) a sessão já foi encerrada no pagehide: volta à intro.
window.addEventListener('pageshow', (e) => {
  if (e.persisted) showScreen('intro');
});
// Libera câmera, modelo e áudio ao fechar ou trocar de página (inclusive no bfcache).
window.addEventListener('pagehide', () => {
  stopSession();
  tracker?.close();
  tracker = null;
  audio?.close();
  audio = null;
});
