"use client";

import { ChevronDown, Languages } from "lucide-react";
import { languageOptions, languageUi, type Language } from "@/data/i18n";
import { useLanguage } from "./content";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const ui = languageUi[language];

  return (
    <label className="language-switcher-wrap">
      <span className="sr-only">{ui.selector}</span>
      <span className="language-switcher-icon" aria-hidden="true">
        <Languages size={14} />
      </span>
      <select
        className="language-select"
        value={language}
        aria-label={ui.selector}
        onChange={(event) => setLanguage(event.target.value as Language)}
      >
        {languageOptions.map((option) => (
          <option key={option.code} value={option.code} lang={option.htmlLang}>
            {option.name}
          </option>
        ))}
      </select>
      <ChevronDown className="language-switcher-chevron" size={13} aria-hidden="true" />
    </label>
  );
}
