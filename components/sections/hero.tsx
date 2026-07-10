"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useContent } from "../content";
import { Reveal } from "../ui";
import { ButtonLink } from "../ui/primitives";
import { BrandLogo } from "../brand/logo";

export function HeroSection() {
  const t = useContent();
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero" id="top">
      <div className="hero-content shell">
        <Reveal className="hero-identity">
          <div className="hero-lockup">
            <BrandLogo compact />
            <span className="hero-wordmark">
              <strong>T-RAMOS <em>DEV</em></strong>
              <small>{t.hero.status}</small>
            </span>
          </div>
        </Reveal>
        <div className="hero-main">
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {t.hero.title}
            <span className="outline-text">{t.hero.outline}</span>
          </motion.h1>
          <Reveal className="hero-intro" delay={0.25}>
            <p>{t.hero.intro}</p>
            <div className="hero-cta">
              <ButtonLink href="#contact">{t.hero.secondary} <ArrowRight size={17} /></ButtonLink>
              <ButtonLink href="#projects" variant="secondary">{t.hero.primary} <ArrowRight size={16} /></ButtonLink>
            </div>
          </Reveal>
        </div>
        <div className="hero-foot">
          <span>{t.hero.scroll}</span>
          <div className="hero-foot-line" />
          <span>© 2026 / T-RAMOS DEV</span>
        </div>
      </div>
    </section>
  );
}
