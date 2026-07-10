"use client";

import { Github, Globe2, Linkedin, Mail } from "lucide-react";
import { officialLinks } from "@/data/content";
import { useContent } from "../content";
import { BrandLogo } from "../brand/logo";

export function SiteFooter() {
  const t = useContent();
  return (
    <footer>
      <div className="shell footer-inner">
        <a className="footer-logo" href="#top" aria-label="Voltar ao início">
          <BrandLogo compact />
          <span className="footer-brand-copy">
            <strong>T-RAMOS DEV</strong>
          </span>
        </a>
        <div className="footer-links">
          <a href={`mailto:${officialLinks.email}`}><Mail size={16} />{t.footer.email}</a>
          <a href={officialLinks.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} />LinkedIn</a>
          <a href={officialLinks.github} target="_blank" rel="noreferrer"><Github size={16} />GitHub</a>
          <a href={officialLinks.site} target="_blank" rel="noreferrer"><Globe2 size={16} />Site</a>
        </div>
        <div className="footer-base"><span>{t.footer.copyright}</span><span>{t.footer.location} <i aria-hidden="true" /></span></div>
      </div>
    </footer>
  );
}
