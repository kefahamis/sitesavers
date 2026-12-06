"use client";

import { useRef, useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";

import { Honeypot, looksAutomated, useFormTimer } from "@/components/forms/form-kit";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Field {
  name: string;
  label: string;
  hint?: string;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
  optional?: boolean;
}

const FIELDS: Field[] = [
  { name: "organisation", label: "Organisation name", autoComplete: "organization" },
  { name: "contactName", label: "Your name", autoComplete: "name" },
  { name: "role", label: "Your role", hint: "For example, Head of People", autoComplete: "organization-title" },
  { name: "email", label: "Work email address", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", optional: true },
  { name: "sector", label: "Sector", hint: "For example, manufacturing or financial services" },
  { name: "staffCount", label: "Approximate number of staff", type: "number" },
  {
    name: "motivation",
    label: "What do you want the network to help you with?",
    hint: "A sentence or two is plenty. It helps the secretariat route your application.",
    multiline: true,
    optional: true,
  },
];

type Errors = Record<string, string>;

function validate(name: string, value: string, optional?: boolean, type?: string): string {
  const trimmed = value.trim();
  if (!trimmed) return optional ? "" : "This field is required.";
  if (type === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(trimmed)) {
    return "Enter an email address in the format name@organisation.co.ke.";
  }
  if (type === "number" && (!/^\d+$/.test(trimmed) || Number(trimmed) < 1)) {
    return "Enter a whole number of staff, for example 120.";
  }
  return "";
}

export function ApplicationForm() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Errors>({});
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const { startedAt, markStart } = useFormTimer();
  const summaryRef = useRef<HTMLDivElement>(null);

  function setField(name: string, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  function validateField(field: Field) {
    const message = validate(field.name, values[field.name] ?? "", field.optional, field.type);
    setErrors((current) => ({ ...current, [field.name]: message }));
    return message;
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const next: Errors = {};
    for (const field of FIELDS) {
      const message = validate(field.name, values[field.name] ?? "", field.optional, field.type);
      if (message) next[field.name] = message;
    }
    if (!consent) next.consent = "You need to agree before we can process the application.";

    setErrors(next);

    if (Object.keys(next).length > 0) {
      // Move the reader to the summary rather than leaving them to hunt.
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setSubmitting(true);
    // Spam is filtered without a CAPTCHA: a delivered site drops automated submissions server-side.
    const automated = looksAutomated(honeypot, startedAt.current);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      if (automated) console.info("[membership] flagged as automated; would be discarded server-side");
    }, 600);
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="application-form__done rounded-[var(--radius-2xl)] bg-[var(--surface)] p-8"
      >
        <h3 className="flex items-center gap-2 text-xl font-semibold">
          <CheckCircle2 aria-hidden="true" className="size-5 text-[var(--success)]" />
          Application received
        </h3>
        <p className="prose-measure mt-3 text-[var(--muted-foreground)]">
          The secretariat replies within five working days. In a delivered site this would also
          send you a confirmation email and create a record in the CMS; in this demonstration
          nothing is stored or sent.
        </p>
        <Button className="mt-5" type="button" variant="outline" size="pill-sm" onClick={() => setSubmitted(false)}>
          Submit another application
        </Button>
      </div>
    );
  }

  const errorList = FIELDS.filter((field) => errors[field.name]).map((field) => ({
    id: field.name,
    label: field.label,
    message: errors[field.name],
  }));
  if (errors.consent) errorList.push({ id: "consent", label: "Data processing", message: errors.consent });

  return (
    <form noValidate onFocus={markStart} onSubmit={onSubmit} className="relative max-w-2xl">
      {errorList.length > 0 ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="mb-8 rounded-[var(--radius)] border-2 border-[var(--danger)] bg-[var(--card)] p-5"
        >
          <h3 className="flex items-center gap-2 font-semibold">
            <AlertCircle aria-hidden="true" className="size-5 text-[var(--danger)]" />
            There {errorList.length === 1 ? "is 1 problem" : `are ${errorList.length} problems`} with
            this form
          </h3>
          <ul className="mt-3 space-y-1">
            {errorList.map((error) => (
              <li key={error.id}>
                <a href={`#${error.id}`} className="font-medium underline underline-offset-4">
                  {error.label}: {error.message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        {FIELDS.map((field) => {
          const error = errors[field.name];
          const hintId = field.hint ? `${field.name}-hint` : undefined;
          const errorId = error ? `${field.name}-error` : undefined;
          const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

          return (
            <div key={field.name} className={field.multiline ? "sm:col-span-2" : ""}>
              <Label htmlFor={field.name} className="text-sm font-medium">
                {field.label}
                {field.optional ? (
                  <span className="font-normal text-[var(--muted-foreground)]"> (optional)</span>
                ) : null}
              </Label>

              {field.hint ? (
                <p id={hintId} className="mt-1 text-sm text-[var(--muted-foreground)]">
                  {field.hint}
                </p>
              ) : null}

              {field.multiline ? (
                <Textarea
                  id={field.name}
                  name={field.name}
                  rows={4}
                  value={values[field.name] ?? ""}
                  aria-describedby={describedBy}
                  aria-invalid={error ? true : undefined}
                  onChange={(event) => setField(field.name, event.target.value)}
                  onBlur={() => validateField(field)}
                  className={`mt-2 border-[var(--border-strong)] ${error ? "border-2 border-[var(--danger)]" : ""}`}
                />
              ) : (
                <Input
                  id={field.name}
                  name={field.name}
                  type={field.type ?? "text"}
                  inputMode={field.type === "number" ? "numeric" : undefined}
                  autoComplete={field.autoComplete}
                  value={values[field.name] ?? ""}
                  aria-describedby={describedBy}
                  aria-invalid={error ? true : undefined}
                  onChange={(event) => setField(field.name, event.target.value)}
                  onBlur={() => validateField(field)}
                  className={`mt-2 min-h-11 border-[var(--border-strong)] ${error ? "border-2 border-[var(--danger)]" : ""}`}
                />
              )}

              {error ? (
                <p id={errorId} className="mt-2 flex items-start gap-1.5 text-sm font-medium text-[var(--danger)]">
                  <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                  {error}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex items-start gap-3">
        <Checkbox
          id="consent"
          checked={consent}
          aria-labelledby="consent-label"
          aria-describedby={errors.consent ? "consent-error" : undefined}
          aria-invalid={errors.consent ? true : undefined}
          onCheckedChange={(checked) => {
            setConsent(checked === true);
            if (checked === true) setErrors((current) => ({ ...current, consent: "" }));
          }}
          className="mt-1 size-5 border-[var(--border-strong)]"
        />
        <div>
          <Label id="consent-label" htmlFor="consent" className="text-sm font-normal leading-relaxed">
            I agree that the secretariat may hold these details to process this application,
            under the Kenya Data Protection Act, 2019.
          </Label>
          {errors.consent ? (
            <p id="consent-error" className="mt-2 flex items-start gap-1.5 text-sm font-medium text-[var(--danger)]">
              <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              {errors.consent}
            </p>
          ) : null}
        </div>
      </div>

      <Honeypot value={honeypot} onChange={setHoneypot} />

      {/* Disabled only while the submission is in flight, never before. */}
      <Button type="submit" variant="highlight" size="pill" className="mt-8" disabled={submitting}>
        {submitting ? "Sending application…" : "Send application"}
      </Button>
      <p className="mt-3 text-sm text-[var(--muted-foreground)]">
        The secretariat replies within five working days.
      </p>
    </form>
  );
}
