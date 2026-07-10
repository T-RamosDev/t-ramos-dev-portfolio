"use client";

import { useEffect, useRef, type CSSProperties } from "react";

const codeTokens = [
  { token: "</>", left: "5%", top: "9%", delay: "-3s", size: "13px", duration: "24s", x: "8px", y: "-12px" },
  { token: "const", left: "88%", top: "18%", delay: "-15s", size: "9px", duration: "28s", x: "-7px", y: "-10px" },
  { token: "return", left: "8%", top: "31%", delay: "-8s", size: "9px", duration: "26s", x: "7px", y: "-11px" },
  { token: "react", left: "82%", top: "40%", delay: "-21s", size: "12px", duration: "31s", x: "-8px", y: "-13px" },
  { token: "next", left: "93%", top: "57%", delay: "-5s", size: "10px", duration: "27s", x: "-7px", y: "-11px" },
  { token: "ts", left: "16%", top: "65%", delay: "-18s", size: "8px", duration: "25s", x: "6px", y: "-9px" },
  { token: "git", left: "6%", top: "81%", delay: "-11s", size: "9px", duration: "29s", x: "8px", y: "-10px" },
  { token: "build", left: "84%", top: "87%", delay: "-24s", size: "10px", duration: "32s", x: "-6px", y: "-12px" },
  { token: "deploy", left: "18%", top: "94%", delay: "-1s", size: "8px", duration: "26s", x: "7px", y: "-9px" },
] as const;

const particles = [
  ["9%", "18%", "-3s", "2px", "19s"],
  ["32%", "12%", "-11s", "3px", "23s"],
  ["71%", "20%", "-7s", "2px", "21s"],
  ["91%", "34%", "-16s", "3px", "26s"],
  ["16%", "47%", "-9s", "2px", "24s"],
  ["63%", "53%", "-19s", "2px", "22s"],
  ["84%", "68%", "-5s", "3px", "27s"],
  ["28%", "76%", "-14s", "2px", "20s"],
  ["7%", "88%", "-21s", "2px", "25s"],
  ["74%", "91%", "-2s", "3px", "23s"],
] as const;

export function BackgroundEffects() {
  const ambientRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    if (reduceMotion.matches || !finePointer.matches) return;

    let frame = 0;
    let currentX = window.innerWidth * 0.68;
    let currentY = window.innerHeight * 0.32;
    let targetX = currentX;
    let targetY = currentY;

    const paint = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      ambientRef.current?.style.setProperty("--ambient-x", `${currentX}px`);
      ambientRef.current?.style.setProperty("--ambient-y", `${currentY}px`);

      if (Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2) {
        frame = window.requestAnimationFrame(paint);
      } else {
        frame = 0;
      }
    };

    const followPointer = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(paint);
    };

    window.addEventListener("pointermove", followPointer, { passive: true });
    return () => {
      window.removeEventListener("pointermove", followPointer);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ambientRef} className="background-effects" aria-hidden="true" role="presentation">
      <div className="background-effects-fixed">
        <div className="global-grid" />
        <div className="global-pointer-glow" />
      </div>
      <div className="background-effects-document">
        <div className="global-orbit global-orbit-one" />
        <div className="global-orbit global-orbit-two" />
        <div className="global-particles">
          {particles.map(([left, top, delay, size, duration], index) => (
            <i
              key={index}
              style={{
                "--particle-left": left,
                "--particle-top": top,
                "--particle-delay": delay,
                "--particle-size": size,
                "--particle-duration": duration,
              } as CSSProperties}
            />
          ))}
        </div>
        <div className="global-code-field">
          {codeTokens.map(({ token, left, top, delay, size, duration, x, y }, index) => (
            <span
              key={`${token}-${index}`}
              style={{
                "--code-left": left,
                "--code-top": top,
                "--code-delay": delay,
                "--code-size": size,
                "--code-duration": duration,
                "--code-drift-x": x,
                "--code-drift-y": y,
              } as CSSProperties}
            >
              {token}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
