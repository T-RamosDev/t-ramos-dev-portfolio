"use client";

import { useState } from "react";
import { ArrowRight, Check, Github, Globe2, Linkedin, Mail } from "lucide-react";
import { officialLinks } from "@/data/content";
import { useContent } from "../content";
import { Reveal } from "../ui";
import { ButtonLink } from "../ui/primitives";
import { ProjectBrief } from "./project-brief";

export function ContactSection() {
  const t = useContent();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(officialLinks.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="shell contact-inner">
        <Reveal>
          <p className="eyebrow light"><span>✳</span>{t.contact.eyebrow}</p>
          <h2>{t.contact.title}<br /><em>{t.contact.emphasis}</em></h2>
          <p className="contact-copy">{t.contact.copy}</p>
          <div className="contact-actions">
            <ButtonLink href={`mailto:${officialLinks.email}`}>{t.contact.action} <ArrowRight size={18} /></ButtonLink>
            <ProjectBrief />
            <div className="contact-secondary">
              <ButtonLink href="#projects" variant="secondary">{t.contact.projectsAction} <ArrowRight size={17} /></ButtonLink>
              <a className="contact-social" href={officialLinks.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} />LinkedIn</a>
              <a className="contact-social" href={officialLinks.github} target="_blank" rel="noreferrer"><Github size={16} />GitHub</a>
              <a className="contact-social" href={officialLinks.site} target="_blank" rel="noreferrer"><Globe2 size={16} />Site</a>
              <button className="copy-email" onClick={copy} aria-label={t.contact.copyEmail} aria-live="polite">{copied ? <Check size={16} /> : <Mail size={16} />}{copied ? t.contact.copied : officialLinks.email}</button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
