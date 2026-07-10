"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown, Languages } from "lucide-react";
import { languageOptions, languageUi, type Language } from "@/data/i18n";
import { useLanguage } from "./content";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const ui = languageUi[language];
  const [isOpen, setIsOpen] = useState(false);
  const switcherRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const selectedLanguage = languageOptions.find((option) => option.code === language) ?? languageOptions[0];

  useEffect(() => {
    if (!isOpen) return;

    function closeOnOutsideClick(event: PointerEvent) {
      if (!switcherRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function closeOnEscape(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  function focusMenuItem(position: "first" | "last") {
    window.requestAnimationFrame(() => {
      const items = switcherRef.current?.querySelectorAll<HTMLButtonElement>("[data-language-option]");
      const item = position === "first" ? items?.[0] : items?.[items.length - 1];
      item?.focus();
    });
  }

  function handleTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setIsOpen(true);
      focusMenuItem("first");
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setIsOpen(true);
      focusMenuItem("last");
    }
  }

  function handleMenuKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const items = Array.from(
      switcherRef.current?.querySelectorAll<HTMLButtonElement>("[data-language-option]") ?? [],
    );
    const currentIndex = items.findIndex((item) => item === document.activeElement);

    if (event.key === "Escape") {
      event.preventDefault();
      setIsOpen(false);
      triggerRef.current?.focus();
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      items[(currentIndex + 1) % items.length]?.focus();
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      items[(currentIndex - 1 + items.length) % items.length]?.focus();
    }

    if (event.key === "Home") {
      event.preventDefault();
      items[0]?.focus();
    }

    if (event.key === "End") {
      event.preventDefault();
      items[items.length - 1]?.focus();
    }
  }

  function chooseLanguage(nextLanguage: Language) {
    setLanguage(nextLanguage);
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <div className="language-switcher-wrap" ref={switcherRef}>
      <button
        ref={triggerRef}
        type="button"
        className={`language-switcher-trigger ${isOpen ? "is-open" : ""}`}
        aria-label={`${ui.selector}: ${selectedLanguage.name}`}
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-haspopup="listbox"
        onClick={() => setIsOpen((current) => !current)}
        onKeyDown={handleTriggerKeyDown}
      >
        <Languages size={14} aria-hidden="true" />
        <span className="language-current-code">{selectedLanguage.label}</span>
        <span className="language-current-name">{selectedLanguage.name}</span>
        <ChevronDown size={13} aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          className="language-switcher-menu"
          id={menuId}
          role="listbox"
          aria-label={ui.selector}
          tabIndex={-1}
          onKeyDown={handleMenuKeyDown}
        >
          {languageOptions.map((option) => {
            const isSelected = option.code === language;

            return (
              <button
                key={option.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={isSelected ? "is-active" : ""}
                data-language-option
                lang={option.htmlLang}
                onClick={() => chooseLanguage(option.code)}
              >
                <span>{option.label}</span>
                <strong>{option.name}</strong>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
