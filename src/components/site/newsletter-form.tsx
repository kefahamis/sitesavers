"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { CircleAlert, Send } from "lucide-react";

import { Honeypot } from "@/components/forms/form-kit";
import { Button } from "@/components/ui/button";

/**
 * Newsletter sign-up for a brand-coloured footer. Validates on submit, puts the
 * error beside the field and moves focus to it. It is a demonstration: nothing
 * is sent, and the confirmation says so.
 */
export function NewsletterForm() {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const field = input.current;
    if (!field) return;
    // An automated sign-up is shown the same confirmation and quietly not subscribed.
    if (honeypot.trim()) {
      setDone(true);
      return;
    }

    if (!field.value.trim()) {
      setError("Enter your email address.");
    } else if (field.validity.typeMismatch) {
      setError("Enter an email address in the format name@example.com.");
    } else {
      setError(null);
      setDone(true);
      return;
    }
    setDone(false);
    field.focus();
  }

  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  return (
    <form noValidate onSubmit={onSubmit} className="newsletter-form relative w-full max-w-[36rem]">
      <Honeypot value={honeypot} onChange={setHoneypot} />
      <label htmlFor={`${id}-email`} className="text-sm font-semibold">
        Email address
      </label>
      <p id={hintId} className="mt-0.5 text-xs text-[var(--brand-foreground)]/75">
        One email a quarter. Unsubscribe from any issue.
      </p>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          ref={input}
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${hintId} ${errorId}` : hintId}
          className="h-14 min-w-0 shrink-0 rounded-full sm:flex-1 border-2 border-[var(--brand-foreground)]/60 bg-[var(--card)] px-7 text-base text-[var(--card-foreground)] aria-[invalid=true]:border-[var(--highlight)]"
        />
        <Button type="submit" variant="highlight" size="pill">
          Subscribe
          <Send aria-hidden="true" className="size-4" />
        </Button>
      </div>
      {error ? (
        <p id={errorId} className="mt-2 flex items-center gap-1.5 text-sm font-semibold">
          <CircleAlert aria-hidden="true" className="size-4 shrink-0 text-[var(--highlight-on-brand)]" />
          <span className="sr-only">Error: </span>
          {error}
        </p>
      ) : null}
      <p role="status" className="mt-2 text-sm">
        {done ? "Thank you. This is a demonstration site, so no email was stored or sent." : ""}
      </p>
    </form>
  );
}
