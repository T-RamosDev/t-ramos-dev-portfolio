"use client";

import { ArrowRight, Handshake, LayoutTemplate, PackageSearch, RefreshCw, Zap } from "lucide-react";
import { useContent } from "../content";
import { Reveal, SectionHeading } from "../ui";

const guideIcons = [LayoutTemplate, PackageSearch, Handshake, Zap, RefreshCw];

export function SolutionGuideSection() {
  const t = useContent();

  return (
    <section className="section solution-guide-section" id="solution-guide">
      <div className="shell">
        <SectionHeading eyebrow={t.solutionGuide.eyebrow} title={t.solutionGuide.title} copy={t.solutionGuide.copy} />
        <div className="solution-guide-grid">
          {t.solutionGuide.items.map((item, index) => {
            const Icon = guideIcons[index] ?? LayoutTemplate;

            return (
              <Reveal className="solution-guide-card ds-card" key={item.title} delay={index * 0.035}>
                <div className="solution-guide-icon" aria-hidden="true">
                  <Icon size={18} />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <dl className="solution-guide-details">
                    <div>
                      <dt>{t.solutionGuide.clientNeed}</dt>
                      <dd>{item.problem}</dd>
                    </div>
                    <div>
                      <dt>{t.solutionGuide.bestFor}</dt>
                      <dd>{item.bestFor}</dd>
                    </div>
                  </dl>
                </div>
                <div className="solution-guide-recommendation">
                  <span>{t.solutionGuide.recommended}</span>
                  <strong>{item.solution}</strong>
                  <span>{t.solutionGuide.technologiesLabel}</span>
                  <small>{item.tech}</small>
                  {"note" in item && item.note ? <p>{item.note}</p> : null}
                </div>
                <div className="solution-guide-next">
                  <span>{t.solutionGuide.nextAction}</span>
                  <a className="solution-guide-action ds-button ds-button-secondary" href={item.actionHref} aria-label={`${item.actionLabel}: ${item.title}`}>
                    {item.actionLabel}
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
