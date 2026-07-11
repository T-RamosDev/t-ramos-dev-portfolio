"use client";

import {
  BriefcaseBusiness,
  Building2,
  Gauge,
  LayoutTemplate,
  Store,
  Wrench,
} from "lucide-react";
import { useContent } from "../content";
import { Reveal, SectionHeading } from "../ui";
import { SurfaceCard } from "../ui/primitives";

const serviceIcons = [
  LayoutTemplate,
  Building2,
  BriefcaseBusiness,
  Store,
  Gauge,
  Wrench,
] as const;

export function ServicesSection() {
  const t = useContent();

  return (
    <section className="section services-section" id="services">
      <div className="shell">
        <SectionHeading
          eyebrow={t.services.eyebrow}
          title={t.services.title}
          copy={t.services.copy}
        />
        <div className="services-grid">
          {t.services.items.map((service, index) => {
            const Icon = serviceIcons[index];
            const serviceType = index < 3 ? "service-card-priority" : "service-card-row";
            return (
              <Reveal key={service.title} delay={index * 0.04}>
                <SurfaceCard className={`service-card ${serviceType}`}>
                  <div className="service-card-top">
                    <Icon size={20} aria-hidden="true" />
                    <span>0{index + 1}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </SurfaceCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
