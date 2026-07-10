"use client";

import {
  ClipboardList,
  Code2,
  PackageCheck,
  Search,
  ScanSearch,
} from "lucide-react";
import { useContent } from "../content";
import { Reveal, SectionHeading } from "../ui";
import { SurfaceCard } from "../ui/primitives";

const processIcons = [
  Search,
  ClipboardList,
  Code2,
  ScanSearch,
  PackageCheck,
] as const;

export function ProcessSection() {
  const t = useContent();

  return (
    <section className="section process-section" id="process">
      <div className="shell">
        <SectionHeading
          eyebrow={t.process.eyebrow}
          title={t.process.title}
          copy={t.process.copy}
        />
        <div className="process-grid">
          {t.process.steps.map((step, index) => {
            const Icon = processIcons[index];
            return (
              <Reveal className="process-step-wrap" key={step.title} delay={index * 0.04}>
                <SurfaceCard className="process-step">
                  <div className="process-step-top">
                    <Icon size={19} aria-hidden="true" />
                    <span>0{index + 1}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </SurfaceCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
