import type { Metadata } from "next";
import Link from "next/link";
import {
  Briefcase,
  Building2,
  CalendarDays,
  FileSignature,
  Hand,
  Handshake,
  Mail,
  MessageSquareText,
  Phone,
  PenLine,
  Users,
  type LucideIcon,
} from "lucide-react";

import { PageHeader, Section } from "@/components/site/page-shell";
import { PHOTOS } from "@/data/media";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Easy Read",
  description: "What the network is, how to join and how to get help, in Easy Read.",
};

type Line = { icon: LucideIcon; text: React.ReactNode };

const ABOUT: Line[] = [
  { icon: Building2, text: "KBDN is a group of employers in Kenya." },
  { icon: Briefcase, text: "Employers are companies and organisations that give people jobs." },
  { icon: Users, text: "KBDN helps employers give jobs to persons with disabilities." },
  { icon: Handshake, text: "Employers in KBDN share ideas about what works." },
  { icon: FileSignature, text: "Each employer makes a promise to do one thing better every year." },
];

const JOIN: Line[] = [
  { icon: PenLine, text: "Step 1. The employer fills in a form on this website." },
  { icon: Phone, text: "Step 2. Someone from KBDN talks with the employer." },
  { icon: FileSignature, text: "Step 3. The employer signs the KBDN promise. This is called the charter." },
  { icon: CalendarDays, text: "KBDN answers the form in 5 working days or less." },
];

const HELP: Line[] = [
  { icon: Mail, text: <>Send an email to <a className="font-bold underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a></> },
  { icon: MessageSquareText, text: <>Send a text message to <a className="font-bold underline underline-offset-4" href={`sms:${SITE.sms.replace(/\s/g, "")}`}>{SITE.sms}</a></> },
  { icon: Phone, text: <>Phone us on <a className="font-bold underline underline-offset-4" href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a></> },
  { icon: Hand, text: <>You can ask for a video call in Kenyan Sign Language. <Link className="font-bold underline underline-offset-4" href="/contact?reply=ksl-video#enquiry">Ask for a video call</Link></> },
  { icon: CalendarDays, text: "We will answer you in 5 working days or less." },
];

function EasyReadSection({ id, title, lines }: { id: string; title: string; lines: Line[] }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="easy-read__section scroll-mt-28 rounded-[var(--radius-2xl)] bg-[var(--card)] p-7 shadow-[var(--shadow-2)] sm:p-10">
      <h2 id={`${id}-heading`} className="text-3xl font-extrabold sm:text-4xl">
        {title}
      </h2>
      <ul className="mt-8 space-y-6">
        {lines.map((line, index) => (
          <li key={index} className="flex items-center gap-6">
            <span aria-hidden="true" className="grid size-20 shrink-0 place-items-center rounded-[var(--radius-xl)] bg-[var(--surface)] text-[var(--primary)]">
              <line.icon className="size-10" strokeWidth={1.6} />
            </span>
            <p className="text-xl leading-relaxed sm:text-2xl">{line.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * Easy Read: one idea a line, short common words, a picture beside each line,
 * large text and plenty of space. In delivery the pictures and wording are
 * tested with people with intellectual disabilities before publishing.
 */
export default function EasyReadPage() {
  return (
    <>
      <PageHeader
        eyebrow="Easy Read"
        title="KBDN in Easy Read"
        lead="This page tells you about KBDN in short sentences with pictures."
        photo={PHOTOS.groupSelfie}
      />

      <Section tinted labelledBy="easy-read-contents-heading" className="easy-read">
        <nav aria-labelledby="easy-read-contents-heading" className="mx-auto max-w-[52rem]">
          <h2 id="easy-read-contents-heading" className="text-2xl font-bold">
            On this page
          </h2>
          <ul className="mt-4 flex flex-wrap gap-3 text-lg">
            {[
              ["#about", "What is KBDN?"],
              ["#join", "How to join"],
              ["#help", "How to get help"],
            ].map(([href, label]) => (
              <li key={href}>
                <a href={href} className="inline-flex min-h-12 items-center rounded-full bg-[var(--card)] px-5 font-semibold text-[var(--primary)] underline underline-offset-4 ring-1 ring-[var(--border)]">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mx-auto mt-10 max-w-[52rem] space-y-8">
          <EasyReadSection id="about" title="What is KBDN?" lines={ABOUT} />
          <EasyReadSection id="join" title="How to join" lines={JOIN} />
          <EasyReadSection id="help" title="How to get help" lines={HELP} />
          <p className="rounded-[var(--radius-xl)] bg-[var(--card)] p-6 text-lg ring-1 ring-[var(--border)]">
            Do you need another page in Easy Read?{" "}
            <Link className="font-bold text-[var(--primary)] underline underline-offset-4" href="/contact?topic=format#enquiry">
              Ask us
            </Link>
            .
          </p>
        </div>
      </Section>
    </>
  );
}
