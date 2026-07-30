"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check, ChevronDown, Copy, X } from "lucide-react";
import { officialLinks } from "@/data/content";
import { projectBriefUi } from "@/data/i18n";
import { useLanguage } from "../content";

type FieldName = "projectType" | "objective" | "deadline" | "budget";
type FormErrors = Partial<Record<FieldName, true>>;
type CopyState = "idle" | "copying" | "copied" | "manual" | "error";

const requiredFields: FieldName[] = ["projectType", "objective", "deadline", "budget"];

export function ProjectBrief() {
  const { language } = useLanguage();
  const ui = projectBriefUi[language];
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  const manualCopyRef = useRef<HTMLTextAreaElement>(null);
  const emailLockRef = useRef(false);
  const copyLockRef = useRef(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const [manualText, setManualText] = useState("");

  useEffect(() => {
    if ((copyState === "manual" || copyState === "error") && manualCopyRef.current) {
      manualCopyRef.current.focus();
      manualCopyRef.current.select();
    }
  }, [copyState]);

  function closeBrief() {
    if (detailsRef.current) detailsRef.current.open = false;
    summaryRef.current?.focus();
  }

  function clearFieldError(field: FieldName) {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function getFormValues(form: HTMLFormElement) {
    const data = new FormData(form);
    return {
      projectType: String(data.get("projectType") ?? "").trim(),
      objective: String(data.get("objective") ?? "").trim(),
      deadline: String(data.get("deadline") ?? "").trim(),
      budget: String(data.get("budget") ?? "").trim(),
      contactName: String(data.get("contactName") ?? "").trim(),
    };
  }

  function validateForm(form: HTMLFormElement) {
    const values = getFormValues(form);
    const nextErrors: FormErrors = {};

    for (const field of requiredFields) {
      if (!values[field]) nextErrors[field] = true;
    }

    setErrors(nextErrors);
    const firstInvalid = requiredFields.find((field) => nextErrors[field]);
    if (firstInvalid) {
      const invalidControl = form.elements.namedItem(firstInvalid);
      if (invalidControl instanceof HTMLElement) {
        invalidControl.focus();
      } else if (invalidControl instanceof RadioNodeList) {
        const firstRadio = Array.from(invalidControl).find(
          (control) => control instanceof HTMLElement,
        );
        firstRadio?.focus();
      }
      return null;
    }

    return values;
  }

  function createBrief(values: ReturnType<typeof getFormValues>) {
    const contactName = values.contactName || ui.anonymousName;
    const subject = `${ui.subjectPrefix} — ${values.projectType}`;
    const body = [
      ui.greeting,
      "",
      `${ui.emailName}: ${contactName}`,
      `${ui.emailProjectType}: ${values.projectType}`,
      `${ui.emailObjective}: ${values.objective}`,
      `${ui.emailDeadline}: ${values.deadline}`,
      `${ui.emailBudget}: ${values.budget}`,
      "",
      ui.emailClosing,
    ].join("\r\n");

    return { subject, body };
  }

  function submitBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (emailLockRef.current) return;

    const values = validateForm(event.currentTarget);
    if (!values) return;

    emailLockRef.current = true;
    const { subject, body } = createBrief(values);
    window.location.href = `mailto:${officialLinks.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.setTimeout(() => { emailLockRef.current = false; }, 1200);
  }

  async function copyBrief() {
    if (copyLockRef.current) return;
    const form = detailsRef.current?.querySelector("form");
    if (!(form instanceof HTMLFormElement)) return;

    const values = validateForm(form);
    if (!values) return;

    copyLockRef.current = true;
    setCopyState("copying");
    const { body } = createBrief(values);
    const text = body;

    try {
      if (!navigator.clipboard?.writeText) {
        setManualText(text);
        setCopyState("manual");
        return;
      }
      await navigator.clipboard.writeText(text);
      setManualText("");
      setCopyState("copied");
    } catch {
      setManualText(text);
      setCopyState("error");
    } finally {
      copyLockRef.current = false;
    }
  }

  const statusMessage = copyState === "copied"
    ? ui.copied
    : copyState === "manual"
      ? ui.copyManual
      : copyState === "error"
        ? ui.copyError
        : "";

  return (
    <details className="project-brief" ref={detailsRef}>
      <summary className="project-brief-trigger" ref={summaryRef}>
        <span className="project-brief-trigger-copy">
          <strong>{ui.open}</strong>
          <small>{ui.trust}</small>
        </span>
        <ChevronDown size={17} aria-hidden="true" />
      </summary>

      <div className="project-brief-panel">
        <div className="project-brief-heading">
          <div>
            <h3>{ui.title}</h3>
            <p>{ui.intro}</p>
          </div>
          <button className="project-brief-close" type="button" onClick={closeBrief} aria-label={ui.close}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <form className="project-brief-form" onSubmit={submitBrief} noValidate>
          <label className="brief-field">
            <span>{ui.projectType} <small aria-hidden="true">*</small></span>
            <select
              name="projectType"
              defaultValue=""
              required
              aria-required="true"
              aria-invalid={Boolean(errors.projectType)}
              aria-describedby={`brief-project-type-hint${errors.projectType ? " brief-project-type-error" : ""}`}
              onChange={() => clearFieldError("projectType")}
            >
              <option value="" disabled>{ui.projectTypePlaceholder}</option>
              {ui.projectTypes.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
            <small id="brief-project-type-hint" className="brief-field-hint">{ui.projectTypeHint}</small>
            {errors.projectType && <small id="brief-project-type-error" className="brief-field-error">{ui.errors.projectType}</small>}
          </label>

          <label className="brief-field brief-field-wide">
            <span>{ui.objective} <small aria-hidden="true">*</small></span>
            <textarea
              name="objective"
              rows={3}
              required
              aria-required="true"
              aria-invalid={Boolean(errors.objective)}
              aria-describedby={`brief-objective-hint${errors.objective ? " brief-objective-error" : ""}`}
              placeholder={ui.objectivePlaceholder}
              maxLength={600}
              onChange={() => clearFieldError("objective")}
            />
            <small id="brief-objective-hint" className="brief-field-hint">{ui.objectiveHint}</small>
            {errors.objective && <small id="brief-objective-error" className="brief-field-error">{ui.errors.objective}</small>}
          </label>

          <label className="brief-field">
            <span>{ui.deadline} <small aria-hidden="true">*</small></span>
            <select
              name="deadline"
              defaultValue=""
              required
              aria-required="true"
              aria-invalid={Boolean(errors.deadline)}
              aria-describedby={`brief-deadline-hint${errors.deadline ? " brief-deadline-error" : ""}`}
              onChange={() => clearFieldError("deadline")}
            >
              <option value="" disabled>{ui.deadlinePlaceholder}</option>
              {ui.deadlines.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
            <small id="brief-deadline-hint" className="brief-field-hint">{ui.deadlineHint}</small>
            {errors.deadline && <small id="brief-deadline-error" className="brief-field-error">{ui.errors.deadline}</small>}
          </label>

          <label className="brief-field">
            <span>{ui.budget} <small aria-hidden="true">*</small></span>
            <select
              name="budget"
              defaultValue=""
              required
              aria-required="true"
              aria-invalid={Boolean(errors.budget)}
              aria-describedby={`brief-budget-hint${errors.budget ? " brief-budget-error" : ""}`}
              onChange={() => clearFieldError("budget")}
            >
              <option value="" disabled>{ui.budgetPlaceholder}</option>
              {ui.budgets.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
            <small id="brief-budget-hint" className="brief-field-hint">{ui.budgetHint}</small>
            {errors.budget && <small id="brief-budget-error" className="brief-field-error">{ui.errors.budget}</small>}
          </label>

          <label className="brief-field">
            <span>{ui.contactName}</span>
            <input name="contactName" type="text" autoComplete="name" maxLength={100} placeholder={ui.contactNamePlaceholder} />
          </label>

          <div className="project-brief-footer brief-field-wide">
            <div className="project-brief-actions">
              <button className="ds-button ds-button-primary" type="submit">
                {ui.submit} <ArrowRight size={17} aria-hidden="true" />
              </button>
              <button className="ds-button ds-button-secondary" type="button" onClick={copyBrief} disabled={copyState === "copying"}>
                {copyState === "copied" ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
                {copyState === "copying" ? ui.copying : ui.copy}
              </button>
            </div>
            <p className="project-brief-mail-note">{ui.mailtoNote}</p>
            <p>{ui.directPrefix} <a href={`mailto:${officialLinks.email}`}>{ui.directAction}</a></p>
          </div>

          <div className="brief-copy-feedback brief-field-wide" role="status" aria-live="polite" aria-atomic="true">
            {statusMessage}
          </div>

          {manualText && (
            <label className="brief-field brief-field-wide brief-manual-copy">
              <span>{ui.manualCopyLabel}</span>
              <textarea ref={manualCopyRef} value={manualText} readOnly rows={6} />
            </label>
          )}
        </form>

        <details className="brief-faq">
          <summary>{ui.faqTitle}<ChevronDown size={15} aria-hidden="true" /></summary>
          <div className="brief-faq-list">
            {ui.faq.map((item) => (
              <div className="brief-faq-item" key={item.question}>
                <h4>{item.question}</h4>
                <p>{item.answer}</p>
              </div>
            ))}
          </div>
        </details>
      </div>
    </details>
  );
}
