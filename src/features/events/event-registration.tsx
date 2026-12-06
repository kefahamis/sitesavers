"use client";

import Link from "next/link";
import { useRef, useState } from "react";

import {
  ChoiceGroup,
  ErrorSummary,
  FormDone,
  Honeypot,
  SubmitButton,
  TextField,
  isEmail,
  looksAutomated,
  useFormTimer,
  summarise,
  type Errors,
} from "@/components/forms/form-kit";
import { Button } from "@/components/ui/button";
import type { NetworkEvent } from "@/data/content";

const ACCESS_NEEDS = [
  "Kenyan Sign Language interpretation",
  "Live captions",
  "Step-free venue",
  "Reserved accessible parking",
  "Materials in advance",
  "Large print materials",
  "Braille materials",
  "Easy Read materials",
  "Quiet room available",
  "A personal assistant attending with me",
  "Seat near the front",
  "Dietary requirements",
] as const;

/**
 * Registration that asks about access before anything else is decided. Needs
 * already arranged for the event are marked, so nobody has to ask for what is
 * already there; anything else is a tick or a sentence, never a justification.
 */
export function EventRegistration({ event }: { event: NetworkEvent }) {
  const p = event.id;
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [mode, setMode] = useState<string[]>([event.format === "Online" ? "online" : "in-person"]);
  const [needs, setNeeds] = useState<string[]>([]);
  const [other, setOther] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const { startedAt, markStart } = useFormTimer();
  const summaryRef = useRef<HTMLDivElement>(null);
  const formId = `${p}-register`;

  const LABELS = { [`${p}-name`]: "Your name", [`${p}-email`]: "Email address" };
  const arranged = new Set(event.accessibility);

  function check(key: string) {
    if (key === `${p}-name`) return name.trim() ? "" : "Enter your name.";
    if (key === `${p}-email`) {
      if (!email.trim()) return "Enter an email address for your confirmation.";
      return isEmail(email) ? "" : "Enter an email address in the format name@example.com.";
    }
    return "";
  }
  const blur = (key: string) => () => setErrors((e) => ({ ...e, [key]: check(key) }));

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: Errors = {};
    for (const key of Object.keys(LABELS)) {
      const message = check(key);
      if (message) next[key] = message;
    }
    setErrors(next);
    if (Object.keys(next).length > 0) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setSubmitting(true);
    const automated = looksAutomated(honeypot, startedAt.current);
    window.setTimeout(() => {
      setSubmitting(false);
      setDone(true);
      if (automated) console.info("[events] flagged as automated; would be discarded server-side");
    }, 600);
  }

  const askLink = (
    <Link
      className="font-semibold text-[var(--primary)] underline underline-offset-4"
      href={`/contact?topic=event-access&about=${encodeURIComponent(event.title)}#enquiry`}
    >
      Ask for an adjustment<span className="sr-only"> for {event.title}</span>
    </Link>
  );

  if (!event.registrationOpen) {
    return (
      <div className="mt-6 space-y-2">
        <p className="text-sm text-[var(--muted-foreground)]">
          Dates are confirmed; registration opens six weeks before.
        </p>
        <p className="text-sm">Need something not listed? {askLink} now and we will plan for it.</p>
      </div>
    );
  }

  if (done) {
    const requested = needs.filter((n) => !arranged.has(n));
    return (
      <div className="mt-6">
        <FormDone title="You are registered" resetLabel="Register someone else" onReset={() => { setDone(false); setName(""); setEmail(""); setNeeds([]); setOther(""); }}>
          <p>A confirmation goes to {email}, with joining details and materials in advance.</p>
          {requested.length > 0 || other.trim() ? (
            <p>
              We will confirm your access request{requested.length + (other.trim() ? 1 : 0) > 1 ? "s" : ""} within two working days.
            </p>
          ) : null}
          <p>In this demonstration nothing is stored or sent.</p>
        </FormDone>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-4">
        <Button
          type="button"
          size="pill-sm"
          variant={open ? "outline" : "highlight"}
          className="rounded-full"
          aria-expanded={open}
          aria-controls={formId}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close the registration form" : "Register for this event"}
          <span className="sr-only">: {event.title}</span>
        </Button>
        <p className="text-sm">Need something not listed? {askLink}.</p>
      </div>

      {open ? (
        <form id={formId} noValidate onFocus={markStart} onSubmit={onSubmit} className="relative mt-6 rounded-[var(--radius-xl)] bg-[var(--surface)] p-6">
          <ErrorSummary ref={summaryRef} errors={summarise(errors, LABELS)} />
          <div className="grid gap-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <TextField id={`${p}-name`} label="Your name" autoComplete="name" value={name} onChange={setName} onBlur={blur(`${p}-name`)} error={errors[`${p}-name`]} />
              <TextField id={`${p}-email`} type="email" label="Email address" autoComplete="email" value={email} onChange={setEmail} onBlur={blur(`${p}-email`)} error={errors[`${p}-email`]} />
            </div>
            <TextField id={`${p}-org`} label="Organisation" optional autoComplete="organization" value={organisation} onChange={setOrganisation} />
            {event.format === "Hybrid" ? (
              <ChoiceGroup
                id={`${p}-mode`}
                legend="How will you attend?"
                options={[
                  { value: "in-person", label: "In person" },
                  { value: "online", label: "Online" },
                ]}
                value={mode}
                onChange={setMode}
              />
            ) : null}
            <ChoiceGroup
              id={`${p}-needs`}
              legend="Access needs"
              hint="Tick anything you need. Items marked “arranged” are already in place for this event. You do not need to tell us why."
              optional
              multiple
              options={ACCESS_NEEDS.map((need) => ({ value: need, label: arranged.has(need) ? `${need} (arranged)` : need }))}
              value={needs}
              onChange={setNeeds}
            />
            <TextField
              id={`${p}-other`}
              label="Anything else that would help?"
              optional
              multiline
              rows={3}
              value={other}
              onChange={setOther}
            />
          </div>
          <Honeypot value={honeypot} onChange={setHoneypot} />
          <p className="mt-6 text-sm text-[var(--muted-foreground)]">
            Access information is used only to arrange this event, and deleted afterwards.
          </p>
          <SubmitButton submitting={submitting} idle="Confirm registration" busy="Registering…" />
        </form>
      ) : null}
    </div>
  );
}
