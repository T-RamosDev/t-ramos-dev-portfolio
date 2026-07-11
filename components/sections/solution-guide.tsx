"use client";

import { ArrowRight, Handshake, LayoutTemplate, PackageSearch, RefreshCw, Zap } from "lucide-react";
import { useContent } from "../content";
import { Reveal, SectionHeading } from "../ui";

const guideIcons = [LayoutTemplate, PackageSearch, Handshake, Zap, RefreshCw];

export function SolutionGuideSection() {
  const t = useContent();
  const primaryItems = t.solutionGuide.items.slice(0, 3);
  const secondaryItems = t.solutionGuide.items.slice(3);

  function renderGuideCard(item: (typeof t.solutionGuide.items)[number], index: number, variant: "primary" | "secondary") {
    const Icon = guideIcons[index] ?? LayoutTemplate;
    const isPrimary = variant === "primary";

    return (
      <Reveal className={`solution-guide-card solution-guide-card-${variant} ds-card`} key={item.title} delay={index * 0.035}>
        <div className="solution-guide-card-top">
          <div className="solution-guide-icon" aria-hidden="true">
            <Icon size={18} />
          </div>
          <span>{isPrimary ? t.solutionGuide.primaryLabel : t.solutionGuide.secondaryLabel}</span>
        </div>

        <div className="solution-guide-card-main">
          <h3>{item.title}</h3>
          <dl className="solution-guide-details">
            <div>
              <dt>{t.solutionGuide.clientNeed}</dt>
              <dd>{item.problem}</dd>
            </div>
            <div>
              <dt>{t.solutionGuide.recommended}</dt>
              <dd>{item.solution}</dd>
            </div>
            <div>
              <dt>{t.solutionGuide.bestFor}</dt>
              <dd>{item.bestFor}</dd>
            </div>
            <div>
              <dt>{t.solutionGuide.technologiesLabel}</dt>
              <dd>{item.tech}</dd>
            </div>
          </dl>
          {"note" in item && item.note ? <p className="solution-guide-note">{item.note}</p> : null}
        </div>

        <div className="solution-guide-next">
          <span>{t.solutionGuide.nextAction}</span>
          <a
            className={`solution-guide-action ds-button ${isPrimary ? "ds-button-primary" : "ds-button-secondary"}`}
            href={item.actionHref}
            aria-label={`${item.actionLabel}: ${item.title}`}
          >
            {item.actionLabel}
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    );
  }

  function renderGuideAccordion(item: (typeof t.solutionGuide.items)[number], index: number, variant: "primary" | "secondary") {
    const Icon = guideIcons[index] ?? LayoutTemplate;
    const isPrimary = variant === "primary";

    return (
      <details className={`solution-guide-accordion solution-guide-accordion-${variant}`} key={`mobile-${item.title}`}>
        <summary>
          <span className="solution-guide-accordion-icon" aria-hidden="true">
            <Icon size={16} />
          </span>
          <span className="solution-guide-accordion-title">
            <span>{isPrimary ? t.solutionGuide.primaryLabel : t.solutionGuide.secondaryLabel}</span>
            {item.title}
          </span>
          <span className="solution-guide-accordion-indicator" aria-hidden="true">
            +
          </span>
        </summary>

        <div className="solution-guide-accordion-panel">
          <dl className="solution-guide-details">
            <div>
              <dt>{t.solutionGuide.clientNeed}</dt>
              <dd>{item.problem}</dd>
            </div>
            <div>
              <dt>{t.solutionGuide.recommended}</dt>
              <dd>{item.solution}</dd>
            </div>
            <div>
              <dt>{t.solutionGuide.bestFor}</dt>
              <dd>{item.bestFor}</dd>
            </div>
            <div>
              <dt>{t.solutionGuide.technologiesLabel}</dt>
              <dd>{item.tech}</dd>
            </div>
          </dl>
          {"note" in item && item.note ? <p className="solution-guide-note">{item.note}</p> : null}
          <a
            className={`solution-guide-action ds-button ${isPrimary ? "ds-button-primary" : "ds-button-secondary"}`}
            href={item.actionHref}
            aria-label={`${item.actionLabel}: ${item.title}`}
          >
            {item.actionLabel}
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </details>
    );
  }

  return (
    <section className="section solution-guide-section" id="solution-guide">
      <div className="shell">
        <SectionHeading eyebrow={t.solutionGuide.eyebrow} title={t.solutionGuide.title} copy={t.solutionGuide.copy} />
        <div className="solution-guide-layout">
          <div className="solution-guide-primary-grid">
            {primaryItems.map((item, index) => renderGuideCard(item, index, "primary"))}
          </div>
          <div className="solution-guide-secondary-grid">
            {secondaryItems.map((item, index) => renderGuideCard(item, index + primaryItems.length, "secondary"))}
          </div>
        </div>
        <div className="solution-guide-mobile" aria-label={t.solutionGuide.title}>
          {primaryItems.map((item, index) => renderGuideAccordion(item, index, "primary"))}
          {secondaryItems.map((item, index) => renderGuideAccordion(item, index + primaryItems.length, "secondary"))}
        </div>
      </div>
    </section>
  );
}
