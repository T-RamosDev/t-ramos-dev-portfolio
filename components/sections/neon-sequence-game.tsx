"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  MousePointer2,
  Play,
  RotateCcw,
  X,
  Zap,
} from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { neonSequenceUi } from "@/data/i18n";
import { useLanguage } from "../content";

const TOKENS = [
  "React",
  "TypeScript",
  "Tailwind",
  "Next.js",
  "Netlify",
  "GitHub",
  "SEO",
  "UI/UX",
  "Build",
  "Deploy",
  "Performance",
  "Acessibilidade",
] as const;

const LEVEL_LENGTHS = [3, 4, 5] as const;

type Phase = "idle" | "countdown" | "showing" | "input" | "success" | "error" | "complete";
type Token = (typeof TOKENS)[number];

function generateSequence(length: number): Token[] {
  const availableTokens = [...TOKENS];

  for (let index = availableTokens.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [availableTokens[index], availableTokens[randomIndex]] = [
      availableTokens[randomIndex],
      availableTokens[index],
    ];
  }

  return availableTokens.slice(0, length);
}

export function NeonSequenceGame({ onClose }: { onClose: () => void }) {
  const panelRef = useRef<HTMLElement>(null);
  const pressedTimerRef = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const ui = neonSequenceUi[language];
  const [level, setLevel] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [sequence, setSequence] = useState<Token[]>([]);
  const [countdown, setCountdown] = useState(3);
  const [playbackStep, setPlaybackStep] = useState(0);
  const [playerProgress, setPlayerProgress] = useState(0);
  const [pressedToken, setPressedToken] = useState<Token | null>(null);

  const activeToken =
    phase === "showing" && playbackStep % 2 === 0
      ? sequence[Math.floor(playbackStep / 2)]
      : null;
  const observedSteps =
    phase === "showing"
      ? Math.min(Math.floor(playbackStep / 2) + 1, sequence.length)
      : 0;

  useEffect(() => {
    panelRef.current?.focus();

    return () => {
      if (pressedTimerRef.current !== null) {
        window.clearTimeout(pressedTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (phase !== "countdown") return;

    const timer = window.setTimeout(() => {
      if (countdown > 1) {
        setCountdown((value) => value - 1);
        return;
      }

      setPlaybackStep(0);
      setPhase("showing");
    }, reduceMotion ? 500 : 760);

    return () => window.clearTimeout(timer);
  }, [countdown, phase, reduceMotion]);

  useEffect(() => {
    if (phase !== "showing" || sequence.length === 0) return;

    const finalPlaybackStep = sequence.length * 2 - 1;
    const timer = window.setTimeout(
      () => {
        if (playbackStep >= finalPlaybackStep) {
          setPlayerProgress(0);
          setPhase("input");
          return;
        }

        setPlaybackStep((step) => step + 1);
      },
      playbackStep % 2 === 0
        ? reduceMotion
          ? 480
          : 720
        : reduceMotion
          ? 140
          : 240,
    );

    return () => window.clearTimeout(timer);
  }, [phase, playbackStep, reduceMotion, sequence.length]);

  function startLevel(targetLevel: number, retainedSequence?: Token[]) {
    const nextSequence =
      retainedSequence ?? generateSequence(LEVEL_LENGTHS[targetLevel]);

    setLevel(targetLevel);
    setSequence(nextSequence);
    setCountdown(3);
    setPlaybackStep(0);
    setPlayerProgress(0);
    setPressedToken(null);
    setPhase("countdown");
  }

  function selectToken(token: Token) {
    if (phase !== "input") return;

    setPressedToken(token);
    if (pressedTimerRef.current !== null) {
      window.clearTimeout(pressedTimerRef.current);
    }
    pressedTimerRef.current = window.setTimeout(() => setPressedToken(null), 220);

    if (token !== sequence[playerProgress]) {
      setPhase("error");
      return;
    }

    const nextProgress = playerProgress + 1;
    setPlayerProgress(nextProgress);

    if (nextProgress === sequence.length) {
      setPhase(level === LEVEL_LENGTHS.length - 1 ? "complete" : "success");
    }
  }

  const status = {
    idle: { label: ui.statusIdle, tone: "neutral" },
    countdown: { label: `${ui.statusCountdown} · ${countdown}`, tone: "active" },
    showing: { label: ui.statusShowing, tone: "active" },
    input: { label: `${ui.statusInput} · ${playerProgress}/${sequence.length}`, tone: "input" },
    success: { label: ui.statusSuccess, tone: "success" },
    error: { label: ui.statusError, tone: "error" },
    complete: { label: ui.statusComplete, tone: "success" },
  }[phase];

  const stageContent = {
    idle: {
      eyebrow: ui.idleEyebrow,
      title: ui.idleTitle,
      copy: ui.idleCopy(LEVEL_LENGTHS[level]),
    },
    countdown: {
      eyebrow: ui.countdownEyebrow,
      title: String(countdown),
      copy: ui.countdownCopy,
    },
    showing: {
      eyebrow: ui.showingEyebrow(observedSteps, sequence.length),
      title: activeToken ?? ui.wait,
      copy: activeToken ? ui.showingActiveCopy : ui.showingWaitCopy,
    },
    input: {
      eyebrow: ui.inputEyebrow(playerProgress + 1, sequence.length),
      title: ui.inputTitle,
      copy: ui.inputCopy,
    },
    success: {
      eyebrow: ui.successEyebrow,
      title: ui.successTitle(level + 1),
      copy: ui.successCopy,
    },
    error: {
      eyebrow: ui.errorEyebrow,
      title: ui.errorTitle,
      copy: ui.errorCopy,
    },
    complete: {
      eyebrow: ui.completeEyebrow,
      title: ui.completeTitle,
      copy: ui.completeCopy,
    },
  }[phase];

  const announcedStatus = `${stageContent.eyebrow}. ${stageContent.title}. ${stageContent.copy}`;

  const completedSteps =
    phase === "showing"
      ? observedSteps
      : phase === "input"
        ? playerProgress
        : phase === "success" || phase === "complete"
          ? sequence.length
          : 0;

  return (
    <section
      ref={panelRef}
      className={`neon-game-panel phase-${phase}`}
      id="neon-sequence-demo"
      aria-labelledby="neon-game-title"
      tabIndex={-1}
    >
      <div className="neon-game-header">
        <div>
          <span className="neon-game-kicker">
            <Zap size={13} aria-hidden="true" />
            {ui.kicker}
          </span>
          <h3 id="neon-game-title">Neon Sequence</h3>
          <p>{ui.subtitle}</p>
        </div>
        <button
          className="neon-close"
          type="button"
          onClick={onClose}
          aria-label={ui.close}
        >
          <X size={19} aria-hidden="true" />
        </button>
      </div>

      <div className="neon-control-bar">
        <div className="neon-level">
          <small>{ui.currentLevel}</small>
          <strong>
            0{level + 1} <span>/ 0{LEVEL_LENGTHS.length}</span>
          </strong>
        </div>
        <div className={`neon-state state-${status.tone}`}>
          <i aria-hidden="true" />
          <span>{status.label}</span>
        </div>
        {phase === "idle" && (
          <button
            className="ds-button ds-button-primary"
            type="button"
            onClick={() => startLevel(level)}
          >
            <Play size={16} aria-hidden="true" />
            {ui.start}
          </button>
        )}
      </div>

      <div className="neon-game-stage">
        <div className="neon-stage-console">
          <span className="neon-stage-icon" aria-hidden="true">
            {phase === "input" ? <MousePointer2 size={18} /> : <Eye size={18} />}
          </span>
          <div className="neon-game-status">
            <span>{stageContent.eyebrow}</span>
            <strong className={phase === "countdown" ? "neon-countdown" : ""}>
              {stageContent.title}
            </strong>
            <p>{stageContent.copy}</p>
            <span className="sr-only" aria-live="polite" aria-atomic="true">
              {announcedStatus}
            </span>
          </div>
        </div>

        <div
          className="neon-sequence-track"
          role="progressbar"
          aria-label={ui.progress}
          aria-valuemin={0}
          aria-valuemax={LEVEL_LENGTHS[level]}
          aria-valuenow={completedSteps}
        >
          {Array.from({ length: LEVEL_LENGTHS[level] }, (_, index) => (
            <span className={index < completedSteps ? "is-complete" : ""} key={index}>
              <i aria-hidden="true" />
              <small>{String(index + 1).padStart(2, "0")}</small>
            </span>
          ))}
        </div>

        <div
          className="neon-token-grid"
          role="group"
          aria-label={ui.words}
        >
          {TOKENS.map((token, index) => (
            <button
              className={[
                "neon-token",
                activeToken === token ? "is-active" : "",
                pressedToken === token ? "is-confirmed" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              key={token}
              type="button"
              disabled={phase !== "input"}
              aria-label={`${token}, ${ui.item} ${index + 1} / ${TOKENS.length}`}
              aria-pressed={pressedToken === token}
              onClick={() => selectToken(token)}
            >
              <small>{String(index + 1).padStart(2, "0")}</small>
              <span>{token}</span>
              <i aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      {(phase === "success" || phase === "error" || phase === "complete") && (
        <div className={`neon-feedback ${phase}`} role="status">
          {phase === "error" ? (
            <RotateCcw size={22} aria-hidden="true" />
          ) : (
            <CheckCircle2 size={22} aria-hidden="true" />
          )}
          <div>
            <strong>{stageContent.copy}</strong>
            <small>
              {phase === "success" &&
                ui.nextLevelCopy(LEVEL_LENGTHS[level + 1])}
              {phase === "error" && ui.retryCopy}
              {phase === "complete" && ui.completeNote}
            </small>
          </div>
          {phase === "success" && (
            <button
              className="ds-button ds-button-primary"
              type="button"
              onClick={() => startLevel(level + 1)}
            >
              {ui.nextLevel}
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          )}
          {phase === "error" && (
            <button
              className="ds-button ds-button-secondary"
              type="button"
              onClick={() => startLevel(level, sequence)}
            >
              <RotateCcw size={16} aria-hidden="true" />
              {ui.retry}
            </button>
          )}
          {phase === "complete" && (
            <button
              className="ds-button ds-button-secondary"
              type="button"
              onClick={() => startLevel(0)}
            >
              <RotateCcw size={16} aria-hidden="true" />
              {ui.playAgain}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
