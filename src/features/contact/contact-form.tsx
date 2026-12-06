"use client";

import Link from "next/link";
import { useRef, useState } from "react";

import {
  ChoiceGroup,
  ErrorSummary,
  FormDone,
  Honeypot,
  REPLY_CHANNELS,
  SelectField,
  SubmitButton,
  TextField,
  isEmail,
  isPhone,
  looksAutomated,
  useFormTimer,
  summarise,
  type Errors,
} from "@/components/forms/form-kit";

import { CONTACT_TOPICS, type ContactTopic } from "./topics";

const LABELS = {
  name: "Your name",
  reply: "How should we reply?",
  email: "Email address",
  phone: "Phone number",
  topic: "What is it about?",
  message: "Your message",
};

const usesPhone = (channel: string) => channel !== "email";

/**
 * The enquiry form the ToR asks for. The visitor chooses how we reply, so a
 * Deaf visitor can ask for SMS, WhatsApp or a video call with a Kenyan Sign
 * Language interpreter instead of a voice call. Only the contact detail that
 * the chosen channel needs is required.
 */
export function ContactForm({
  initialTopic = "general",
  initialReply = "email",
  about = "",
}: {
  initialTopic?: ContactTopic;
  initialReply?: string;
  about?: string;
}) {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    topic: initialTopic as string,
    message: about ? `About: ${about}\n\n` : "",
  });
  const [reply, setReply] = useState<string[]>([REPLY_CHANNELS.some((c) => c.value === initialReply) ? initialReply : "email"]);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const { startedAt, markStart } = useFormTimer();
  const summaryRef = useRef<HTMLDivElement>(null);

  const channel = reply[0] ?? "email";
  const set = (key: keyof typeof values) => (value: string) => setValues((v) => ({ ...v, [key]: value }));

  function check(key: string): string {
    switch (key) {
      case "name":
        return values.name.trim() ? "" : "Enter your name.";
      case "email":
        if (channel !== "email" && !values.email.trim()) return "";
        if (!values.email.trim()) return "Enter an email address, or choose another way for us to reply.";
        return isEmail(values.email) ? "" : "Enter an email address in the format name@example.com.";
      case "phone":
        if (!usesPhone(channel) && !values.phone.trim()) return "";
        if (!values.phone.trim()) return "Enter a phone number for the reply you chose.";
        return isPhone(values.phone) ? "" : "Enter a phone number, for example 0712 345 678.";
      case "message": {
        const text = values.message.replace(/^About:.*\n*/, "").trim();
        return text ? "" : "Tell us what you need. A sentence is enough.";
      }
      default:
        return "";
    }
  }

  const blur = (key: string) => () => setErrors((e) => ({ ...e, [key]: check(key) }));

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
    // A delivered site posts to the CMS here; automated submissions are dropped silently.
    const automated = looksAutomated(honeypot, startedAt.current);
    window.setTimeout(() => {
      setSubmitting(false);
      setDone(true);
      if (automated) console.info("[contact] submission flagged as automated; would be discarded server-side");
    }, 600);
  }

  if (done) {
    const replyLabel = REPLY_CHANNELS.find((c) => c.value === channel)?.label.toLowerCase();
    return (
      <FormDone title="Message received" resetLabel="Send another message" onReset={() => { setDone(false); setValues((v) => ({ ...v, message: "" })); }}>
        <p>
          We will reply by {replyLabel} within five working days. Requests about access or a document in
          another format are answered within two working days.
        </p>
        <p>In this demonstration nothing is stored or sent.</p>
      </FormDone>
    );
  }

  return (
    <form noValidate onFocus={markStart} onSubmit={onSubmit} className="contact-form relative max-w-2xl">
      <ErrorSummary ref={summaryRef} errors={summarise(errors, LABELS)} />

      <div className="grid gap-6">
        <TextField id="name" label={LABELS.name} autoComplete="name" value={values.name} onChange={set("name")} onBlur={blur("name")} error={errors.name} />

        <ChoiceGroup
          id="reply"
          legend={LABELS.reply}
          hint="Choose the way that works for you. We will only use it to answer this message."
          options={REPLY_CHANNELS}
          value={reply}
          onChange={(value) => {
            setReply(value);
            setErrors((e) => ({ ...e, email: "", phone: "" }));
          }}
        />

        <div className="grid gap-6 sm:grid-cols-2">
          <TextField
            id="email"
            type="email"
            label={LABELS.email}
            optional={channel !== "email"}
            autoComplete="email"
            value={values.email}
            onChange={set("email")}
            onBlur={blur("email")}
            error={errors.email}
          />
          <TextField
            id="phone"
            type="tel"
            label={LABELS.phone}
            hint={usesPhone(channel) ? "For SMS, WhatsApp, a call or a video call." : undefined}
            optional={!usesPhone(channel)}
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={set("phone")}
            onBlur={blur("phone")}
            error={errors.phone}
          />
        </div>

        <SelectField id="topic" label={LABELS.topic} options={CONTACT_TOPICS} value={values.topic} onChange={set("topic")} />

        <TextField
          id="message"
          label={LABELS.message}
          hint={
            values.topic === "event-access"
              ? "Tell us the event and what you need, for example a KSL interpreter, captions, a quiet room or a reserved parking bay."
              : values.topic === "format"
                ? "Tell us the document and the format you need, for example large print, Braille, Easy Read, audio or a Word file."
                : "Plain words are fine. You do not need to explain why you need anything."
          }
          multiline
          value={values.message}
          onChange={set("message")}
          onBlur={blur("message")}
          error={errors.message}
        />
      </div>

      <Honeypot value={honeypot} onChange={setHoneypot} />

      <p className="mt-6 text-sm text-[var(--muted-foreground)]">
        We keep your message only as long as it takes to answer it. See{" "}
        <Link href="/privacy" className="font-semibold text-[var(--primary)] underline underline-offset-4">
          privacy and cookies
        </Link>
        .
      </p>
      <SubmitButton submitting={submitting} idle="Send message" busy="Sending message…" />
    </form>
  );
}
