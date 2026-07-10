"use client";

import {
  Braces,
  Gauge,
  MessageCircle,
  PackageCheck,
  Palette,
  Search,
  Smartphone,
} from "lucide-react";
import { useContent } from "../content";
import { Reveal, SectionHeading } from "../ui";
import { SurfaceCard } from "../ui/primitives";

const reasonIcons = [
  Gauge,
  Smartphone,
  Search,
  Braces,
  Palette,
  MessageCircle,
  PackageCheck,
] as const;

export function WhyChooseSection() {
  const t = useContent();

  return (
    <section className="section why-choose-section" id="why-choose">
      <div className="shell">
        <SectionHeading
          eyebrow={t.whyChoose.eyebrow}
          title={t.whyChoose.title}
          copy={t.whyChoose.copy}
        />
        <div className="reasons-grid">
          {t.whyChoose.items.map((reason, index) => {
            const Icon = reasonIcons[index];
            return (
              <Reveal key={reason.title} delay={index * 0.035}>
                <SurfaceCard className="reason-card">
                  <Icon size={19} aria-hidden="true" />
                  <span>0{index + 1}</span>
                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </SurfaceCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
