"use client";

import { useRef, useState } from "react";

import {
  ChoiceGroup,
  ErrorSummary,
  FormDone,
  Honeypot,
  REPLY_CHANNELS,
  SubmitButton,
  TextField,
  isEmail,
  isPhone,
  looksAutomated,
  useFormTimer,
  summarise,
  type Errors,
} from "@/components/forms/form-kit";

const ASSISTIVE_TECH = [
  { value: "screen-reader", label: "Screen reader" },
  { value: "magnifier", label: "Screen magnifier or zoom" },
  { value: "voice", label: "Voice control" },
  { value: "keyboard", label: "Keyboard only" },
  { value: "switch", label: "Switch access" },
  { value: "captions", label: "Captions or sign language" },
  { value: "panel", label: "This site's display preferences" },
  { value: "other", label: "Something else" },
] as const;

const REPLY = [{ value: "none", label: "I do not need a reply" }, ...REPLY_CHANNELS] as const;

const LABELS = {
  page: "Which page?",
  problem: "What went wrong?",
  reply: "Do you want a reply?",
  contact: "Your email address or phone number",
};

/**
 * Reporting a barrier should not itself be a barrier: two required questions,
 * no account, and a reply only if the visitor wants one, by the channel they
 * choose. The "Report a problem with this page" link in the footer fills in
 * the page for them.
 */
export function BarrierReportForm({ initialPage = "" }: { initialPage?: string }) {
  const [page, setPage] = useState(initialPage);
  const [problem, setProblem] = useState("");
  const [goal, setGoal] = useState("");
  const [tech, setTech] = useState<string[]>([]);
  const [reply, setReply] = useState<string[]>(["none"]);
  const [contact, setContact] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const { startedAt, markStart } = useFormTimer();
  const summaryRef = useRef<HTMLDivElement>(null);

  const wantsReply = reply[0] !== "none";

  function check(key: string) {
    if (key === "page") return page.trim() ? "" : "Tell us the page, or describe it, for example \"the events page\".";
    if (key === "problem") return problem.trim() ? "" : "Tell us what happened. A sentence is enough.";
    if (key === "contact" && wantsReply) {
      if (!contact.trim()) return "Enter an email address or phone number so we can reply.";
      const needsEmail = reply[0] === "email";
      if (needsEmail && !isEmail(contact)) return "Enter an email address in the format name@example.com.";
      if (!needsEmail && !isPhone(contact)) return "Enter a phone number, for example 0712 345 678.";
    }
    return "";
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
    const automated = looksAutomated(honeypot, startedAt.current);
    window.setTimeout(() => {
      setSubmitting(false);
      setDone(true);
      if (automated) console.info("[barrier-report] flagged as automated; would be discarded server-side");
    }, 600);
  }

  if (done) {
    return (
      <FormDone
        title="Thank you. Your report is logged."
        resetLabel="Report another problem"
        onReset={() => {
          setDone(false);
          setProblem("");
          setGoal("");
        }}
      >
        <p>
          {wantsReply
            ? "We will acknowledge it within two working days and give you a date for a fix."
            : "Reports without a reply still go on the fix list, and fixed issues are listed on this page."}
        </p>
        <p>In this demonstration nothing is stored or sent.</p>
      </FormDone>
    );
  }

  return (
    <form noValidate onFocus={markStart} onSubmit={onSubmit} className="barrier-form relative">
      <ErrorSummary ref={summaryRef} errors={summarise(errors, LABELS)} />
      <div className="grid gap-6">
        <TextField
          id="page"
          label={LABELS.page}
          hint="The web address, or a description such as “the membership form”."
          value={page}
          onChange={setPage}
          onBlur={blur("page")}
          error={errors.page}
        />
        <TextField
          id="problem"
          label={LABELS.problem}
          multiline
          rows={4}
          value={problem}
          onChange={setProblem}
          onBlur={blur("problem")}
          error={errors.problem}
        />
        <TextField id="goal" label="What were you trying to do?" optional multiline rows={2} value={goal} onChange={setGoal} />
        <ChoiceGroup
          id="tech"
          legend="Were you using any of these?"
          hint="This helps us reproduce the problem. Choose any that apply."
          optional
          multiple
          options={ASSISTIVE_TECH}
          value={tech}
          onChange={setTech}
        />
        <ChoiceGroup
          id="reply"
          legend={LABELS.reply}
          options={REPLY}
          value={reply}
          onChange={(value) => {
            setReply(value);
            setErrors((e) => ({ ...e, contact: "" }));
          }}
        />
        {wantsReply ? (
          <TextField
            id="contact"
            label={reply[0] === "email" ? "Your email address" : "Your phone number"}
            type={reply[0] === "email" ? "email" : "tel"}
            autoComplete={reply[0] === "email" ? "email" : "tel"}
            value={contact}
            onChange={setContact}
            onBlur={blur("contact")}
            error={errors.contact}
          />
        ) : null}
      </div>
      <Honeypot value={honeypot} onChange={setHoneypot} />
      <SubmitButton submitting={submitting} idle="Send report" busy="Sending report…" />
    </form>
  );
}
