"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { CircleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";

/** Read an email or a Kenyan or international phone number, typed any way. */
export function parseContact(raw: string): string | null {
  const text = raw.trim().replace(/^mailto:/i, "");
  if (!text) return null;
  if (text.includes("@")) {
    const email = text.replace(/\s+/g, "").replace(/[,;.]+$/, "").toLowerCase();
    return /^[^@]+@[^@]+\.[a-z]{2,}$/.test(email) ? email : null;
  }
  const digits = text.replace(/\D/g, "");
  let rest: string | null = null;
  if (digits.length === 12 && digits.startsWith("254")) rest = digits.slice(3);
  else if (digits.length === 13 && digits.startsWith("2540")) rest = digits.slice(4);
  else if (digits.length === 10 && digits.startsWith("0")) rest = digits.slice(1);
  else if (digits.length === 9) rest = digits;
  if (rest && /^[17]/.test(rest)) return `+254 ${rest.slice(0, 3)} ${rest.slice(3, 6)} ${rest.slice(6)}`;
  if (text.startsWith("+") && digits.length >= 8 && digits.length <= 15) return `+${digits}`;
  return null;
}

/** A demonstration, like the footer newsletter: nothing is sent, and it says so. */
export function ReportUpdates() {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [contact, setContact] = useState("");
  const [error, setError] = useState(false);
  const [doneFor, setDoneFor] = useState<string | null>(null);
  const parsed = parseContact(contact);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (parsed) {
      setDoneFor(parsed);
      setError(false);
      return;
    }
    setDoneFor(null);
    setError(true);
    input.current?.focus();
  }

  return (
    <form noValidate onSubmit={onSubmit} className="report-updates flex flex-col gap-2">
      <label htmlFor={id} className="font-bold">
        Get the next report by email or SMS
      </label>
      <div className="flex flex-wrap gap-3">
        <input
          ref={input}
          id={id}
          type="text"
          inputMode="email"
          autoComplete="email"
          value={contact}
          onChange={(event) => {
            setContact(event.target.value);
            setError(false);
            setDoneFor(null);
          }}
          placeholder="name@example.com or 0712 345 678"
          aria-invalid={error ? true : undefined}
          aria-describedby={`${id}-help`}
          className="min-h-12 min-w-0 flex-[1_1_17.5rem] rounded-[var(--radius-tile)] border-2 border-[var(--on-brand-tile)] bg-[var(--card)] px-4 text-base text-[var(--card-foreground)] aria-[invalid=true]:border-[var(--highlight-on-brand)]"
        />
        <Button type="submit" variant="onBrand" size="lg" className="rounded-[var(--radius-tile)] font-bold">
          Notify me
        </Button>
      </div>
      <p id={`${id}-help`} className="flex items-start gap-1.5 text-sm text-[var(--on-brand-muted)]">
        {error ? <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[var(--highlight-on-brand)]" /> : null}
        <span>
          {error ? <span className="sr-only">Error: </span> : null}
          {error
            ? "We could not read that yet. Try an email like name@example.com or a phone number like 0712 345 678."
            : parsed
              ? `✓ We read that as ${parsed}.`
              : "Type it any way you like: spaces, dashes, brackets, 07 or +254 all work."}
        </span>
      </p>
      <p role="status" className="text-sm font-bold">
        {doneFor ? `Thank you. This is a demonstration site, so nothing was stored or sent to ${doneFor}.` : ""}
      </p>
    </form>
  );
}
