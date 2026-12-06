"use client";

import { forwardRef, useCallback, useId, useRef, type ReactNode } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

/**
 * Shared pieces for every form on the site, so they all behave the same way:
 * visible labels, hint text tied to the field, an inline error beside it, an
 * error summary that takes focus, and spam protection that asks nothing of the
 * person filling the form in (no CAPTCHA, WCAG 2.2 SC 3.3.8).
 */

export type Errors = Record<string, string>;

const fieldBorder = (error?: string) =>
  `mt-2 border-[var(--border-strong)] ${error ? "border-2 border-[var(--danger)]" : ""}`;

function describedBy(...ids: (string | undefined | false)[]) {
  return ids.filter(Boolean).join(" ") || undefined;
}

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-start gap-1.5 text-sm font-medium text-[var(--danger)]">
      <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      {message}
    </p>
  );
}

function FieldLabel({ htmlFor, label, optional }: { htmlFor: string; label: string; optional?: boolean }) {
  return (
    <Label htmlFor={htmlFor} className="text-sm font-medium">
      <span>
        {label}
        {optional ? <span className="font-normal text-[var(--muted-foreground)]"> (optional)</span> : null}
      </span>
    </Label>
  );
}

export function TextField({
  id,
  label,
  hint,
  error,
  optional,
  multiline,
  className = "",
  ...input
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  multiline?: boolean;
  className?: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  type?: string;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  rows?: number;
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = `${id}-error`;
  const common = {
    id,
    name: id,
    value: input.value,
    "aria-describedby": describedBy(hintId, error && errorId),
    "aria-invalid": error ? true : undefined,
    onBlur: input.onBlur,
  };
  return (
    <div className={className}>
      <FieldLabel htmlFor={id} label={label} optional={optional} />
      {hint ? (
        <p id={hintId} className="mt-1 text-sm text-[var(--muted-foreground)]">
          {hint}
        </p>
      ) : null}
      {multiline ? (
        <Textarea
          {...common}
          rows={input.rows ?? 5}
          onChange={(event) => input.onChange(event.target.value)}
          className={fieldBorder(error)}
        />
      ) : (
        <Input
          {...common}
          type={input.type ?? "text"}
          autoComplete={input.autoComplete}
          inputMode={input.inputMode}
          onChange={(event) => input.onChange(event.target.value)}
          className={`min-h-11 ${fieldBorder(error)}`}
        />
      )}
      <FieldError id={errorId} message={error} />
    </div>
  );
}

/** A native select: the most reliable control for screen readers and switch users. */
export function SelectField({
  id,
  label,
  hint,
  error,
  options,
  value,
  onChange,
  className = "",
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  options: readonly { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = `${id}-error`;
  return (
    <div className={className}>
      <FieldLabel htmlFor={id} label={label} />
      {hint ? (
        <p id={hintId} className="mt-1 text-sm text-[var(--muted-foreground)]">
          {hint}
        </p>
      ) : null}
      <select
        id={id}
        name={id}
        value={value}
        aria-describedby={describedBy(hintId, error && errorId)}
        aria-invalid={error ? true : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={`min-h-11 w-full rounded-md border bg-[var(--background)] px-3 text-base ${fieldBorder(error)}`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <FieldError id={errorId} message={error} />
    </div>
  );
}

/**
 * A group of native radios or checkboxes inside a fieldset, so the question is
 * read with every option. Targets are 44px tall whatever the panel setting.
 */
export function ChoiceGroup({
  id,
  legend,
  hint,
  error,
  options,
  multiple = false,
  value,
  onChange,
  optional,
  columns = 2,
}: {
  id: string;
  legend: string;
  hint?: string;
  error?: string;
  options: readonly { value: string; label: string }[];
  multiple?: boolean;
  value: string[];
  onChange: (value: string[]) => void;
  optional?: boolean;
  columns?: 1 | 2;
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = `${id}-error`;
  function toggle(option: string, checked: boolean) {
    if (!multiple) return onChange([option]);
    onChange(checked ? [...value, option] : value.filter((v) => v !== option));
  }
  return (
    <fieldset
      id={id}
      tabIndex={-1}
      aria-describedby={describedBy(hintId, error && errorId)}
      className="choice-group focus:outline-none"
    >
      <legend className="text-sm font-medium">
        {legend}
        {optional ? <span className="font-normal text-[var(--muted-foreground)]"> (optional)</span> : null}
      </legend>
      {hint ? (
        <p id={hintId} className="mt-1 text-sm text-[var(--muted-foreground)]">
          {hint}
        </p>
      ) : null}
      <div className={`mt-3 grid gap-2 ${columns === 2 ? "sm:grid-cols-2" : ""}`}>
        {options.map((option) => {
          const optionId = `${id}-${option.value}`;
          return (
            <label
              key={option.value}
              htmlFor={optionId}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] px-4 py-2 has-[:checked]:border-[var(--primary)] has-[:checked]:bg-[var(--surface)]"
            >
              <input
                id={optionId}
                type={multiple ? "checkbox" : "radio"}
                name={id}
                value={option.value}
                checked={value.includes(option.value)}
                onChange={(event) => toggle(option.value, event.target.checked)}
                className="size-5 shrink-0 accent-[var(--primary)]"
              />
              <span className="text-sm">{option.label}</span>
            </label>
          );
        })}
      </div>
      <FieldError id={errorId} message={error} />
    </fieldset>
  );
}

/** A single consent checkbox, native so its label and state are never in doubt. */
export function ConsentField({
  id,
  checked,
  onChange,
  error,
  children,
}: {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
  children: ReactNode;
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="flex min-h-11 cursor-pointer items-start gap-3">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => onChange(event.target.checked)}
          className="mt-0.5 size-5 shrink-0 accent-[var(--primary)]"
        />
        <span className="text-sm leading-relaxed">{children}</span>
      </label>
      <FieldError id={errorId} message={error} />
    </div>
  );
}

/** Lists every problem at the top of the form; each item moves focus to its field. */
export const ErrorSummary = forwardRef<HTMLDivElement, { errors: { id: string; label: string; message: string }[] }>(
  function ErrorSummary({ errors }, ref) {
    if (errors.length === 0) return null;
    return (
      <div
        ref={ref}
        tabIndex={-1}
        role="alert"
        className="error-summary mb-8 rounded-[var(--radius)] border-2 border-[var(--danger)] bg-[var(--card)] p-5 focus:outline-none"
      >
        <h3 className="flex items-center gap-2 font-semibold">
          <AlertCircle aria-hidden="true" className="size-5 text-[var(--danger)]" />
          There {errors.length === 1 ? "is 1 problem" : `are ${errors.length} problems`} with this form
        </h3>
        <ul className="mt-3 space-y-1">
          {errors.map((error) => (
            <li key={error.id}>
              <a href={`#${error.id}`} className="font-medium underline underline-offset-4">
                {error.label}: {error.message}
              </a>
            </li>
          ))}
        </ul>
      </div>
    );
  },
);

/**
 * Spam protection without a puzzle. A field no person sees, kept out of the tab
 * order and away from screen readers, that only automated form-fillers complete.
 * Submissions that fill it, or that arrive faster than a person could type, are
 * dropped quietly on the server; the person is never asked to prove anything.
 */
export function Honeypot({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const id = `${useId()}-website`;
  return (
    <div aria-hidden="true" className="honeypot absolute -left-[9999px] top-auto size-px overflow-hidden">
      <label htmlFor={id}>Leave this field empty</label>
      <input
        id={id}
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

/**
 * When the person started on the form: set on the first focus inside it, so it
 * is never read during prerendering. Put `onFocus={markStart}` on the form.
 */
export function useFormTimer() {
  const startedAt = useRef(0);
  const markStart = useCallback(() => {
    if (startedAt.current === 0) startedAt.current = Date.now();
  }, []);
  return { startedAt, markStart };
}

/** True when a submission looks automated: the honeypot is filled, or it came in under three seconds of the first focus. */
export function looksAutomated(honeypot: string, startedAt: number) {
  return honeypot.trim() !== "" || startedAt === 0 || Date.now() - startedAt < 3000;
}

export function SubmitButton({ submitting, idle, busy }: { submitting: boolean; idle: string; busy: string }) {
  // Disabled only while the submission is in flight, never before.
  return (
    <Button type="submit" variant="highlight" size="pill" className="mt-8" disabled={submitting}>
      {submitting ? busy : idle}
    </Button>
  );
}

/** The confirmation that replaces a form once it is sent. It is announced, and says what happens next. */
export function FormDone({ title, children, onReset, resetLabel }: { title: string; children: ReactNode; onReset: () => void; resetLabel: string }) {
  return (
    <div role="status" className="form-done rounded-[var(--radius-2xl)] bg-[var(--surface)] p-8">
      <h3 className="flex items-center gap-2 text-xl font-semibold">
        <CheckCircle2 aria-hidden="true" className="size-5 text-[var(--success)]" />
        {title}
      </h3>
      <div className="prose-measure mt-3 space-y-2 text-[var(--muted-foreground)]">{children}</div>
      <Button className="mt-5" type="button" variant="outline" size="pill-sm" onClick={onReset}>
        {resetLabel}
      </Button>
    </div>
  );
}

/** Builds the summary list from an error map, in the order the fields appear. */
export function summarise(errors: Errors, labels: Record<string, string>) {
  return Object.keys(labels)
    .filter((key) => errors[key])
    .map((key) => ({ id: key, label: labels[key], message: errors[key] }));
}

export const REPLY_CHANNELS = [
  { value: "email", label: "Email" },
  { value: "sms", label: "SMS (text message)" },
  { value: "whatsapp", label: "WhatsApp message" },
  { value: "phone", label: "Phone call" },
  { value: "ksl-video", label: "Video call with a Kenyan Sign Language interpreter" },
] as const;

export const isEmail = (value: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value.trim());
export const isPhone = (value: string) => /^\+?[\d\s()-]{9,}$/.test(value.trim());
