"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Download, RotateCcw } from "lucide-react";

import { downloadCsv } from "@/components/charts/csv";
import { Button } from "@/components/ui/button";

const AREAS = [
  {
    id: "recruitment",
    title: "Recruitment",
    questions: [
      "Our job adverts list only requirements that are essential to the role.",
      "Every advert says adjustments are available and how to ask for them.",
      "Candidates can apply in more than one way, for example online, by email or on paper.",
      "Interviews can be held in different formats, such as video, written answers or a work trial.",
    ],
  },
  {
    id: "adjustments",
    title: "Workplace adjustments",
    questions: [
      "Staff know how to ask for an adjustment, and who decides.",
      "Adjustment requests are decided within a set time.",
      "There is a budget for adjustments that managers can use.",
      "Adjustments are reviewed with the person after they are in place.",
    ],
  },
  {
    id: "premises",
    title: "Premises",
    questions: [
      "The main entrance is step-free.",
      "There is at least one accessible washroom.",
      "Emergency evacuation plans include persons with disabilities.",
      "Signage is clear, high-contrast and at a readable height.",
    ],
  },
  {
    id: "digital",
    title: "Digital and communication",
    questions: [
      "Our website and job portal have been tested for accessibility.",
      "Key videos have captions.",
      "Documents are published in accessible formats.",
      "Kenyan Sign Language interpretation can be booked for meetings and events.",
    ],
  },
  {
    id: "leadership",
    title: "Leadership and culture",
    questions: [
      "A senior leader is responsible for disability inclusion.",
      "Managers have had disability-confidence training.",
      "We count, in total and anonymously, how many employees have disclosed a disability.",
      "Persons with disabilities are involved in decisions that affect them.",
    ],
  },
] as const;

const ANSWERS = [
  { value: "yes", label: "Yes", points: 2 },
  { value: "partly", label: "Partly", points: 1 },
  { value: "no", label: "Not yet", points: 0 },
  { value: "unsure", label: "Don't know", points: 0 },
] as const;

type Answer = (typeof ANSWERS)[number]["value"];

function band(pct: number) {
  if (pct >= 75) return "Well established";
  if (pct >= 40) return "Making progress";
  return "Starting out";
}

/**
 * A disability-inclusion self-check for employers. Everything stays in the
 * browser: nothing is sent, nothing is stored, and the result is the employer's
 * own. Results are given as words and numbers in a table, with a CSV, never as
 * a chart alone.
 */
export function SelfAssessment() {
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [showResults, setShowResults] = useState(false);
  const resultsRef = useRef<HTMLHeadingElement>(null);

  const total = AREAS.reduce((n, a) => n + a.questions.length, 0);
  const answered = Object.keys(answers).length;

  const results = AREAS.map((area) => {
    const keys = area.questions.map((_, i) => `${area.id}-${i}`);
    const points = keys.reduce((n, k) => n + (ANSWERS.find((a) => a.value === answers[k])?.points ?? 0), 0);
    const max = keys.length * 2;
    const pct = Math.round((points / max) * 100);
    const gaps = area.questions.filter((_, i) => answers[keys[i]] !== "yes");
    return { area, points, max, pct, band: band(pct), gaps };
  });

  function showResultsNow() {
    setShowResults(true);
    requestAnimationFrame(() => resultsRef.current?.focus());
  }

  function exportCsv() {
    const rows = AREAS.flatMap((area) =>
      area.questions.map((q, i) => [area.title, q, ANSWERS.find((a) => a.value === answers[`${area.id}-${i}`])?.label ?? "Not answered"]),
    );
    downloadCsv("kbdn-self-assessment.csv", ["Area", "Statement", "Answer"], rows);
  }

  return (
    <div className="self-assessment">
      <p role="status" className="mb-8 inline-flex rounded-full bg-[var(--brand-deep)] px-5 py-2 font-semibold text-[var(--brand-foreground)]">
        {answered} of {total} answered
      </p>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          showResultsNow();
        }}
        className="space-y-10"
      >
        {AREAS.map((area, areaIndex) => (
          <section key={area.id} aria-labelledby={`${area.id}-heading`} className="rounded-[var(--radius-2xl)] bg-[var(--card)] p-7 shadow-[var(--shadow-2)] sm:p-10">
            <h2 id={`${area.id}-heading`} className="text-2xl font-bold">
              {areaIndex + 1}. {area.title}
            </h2>
            <div className="mt-6 space-y-8">
              {area.questions.map((question, i) => {
                const key = `${area.id}-${i}`;
                return (
                  <fieldset key={key}>
                    <legend className="text-lg font-medium">{question}</legend>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {ANSWERS.map((answer) => {
                        const id = `${key}-${answer.value}`;
                        return (
                          <label
                            key={answer.value}
                            htmlFor={id}
                            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 has-[:checked]:border-[var(--primary)] has-[:checked]:bg-[var(--surface)] has-[:checked]:font-semibold"
                          >
                            <input
                              id={id}
                              type="radio"
                              name={key}
                              value={answer.value}
                              checked={answers[key] === answer.value}
                              onChange={() => setAnswers((a) => ({ ...a, [key]: answer.value }))}
                              className="size-5 accent-[var(--primary)]"
                            />
                            {answer.label}
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                );
              })}
            </div>
          </section>
        ))}

        <div className="flex flex-wrap items-center gap-4">
          <Button type="submit" size="pill" variant="highlight">
            See my results
          </Button>
          <p className="text-sm text-[var(--muted-foreground)]">
            You can see results at any time. Unanswered statements count as &ldquo;not yet&rdquo;.
          </p>
        </div>
      </form>

      {showResults ? (
        <section aria-labelledby="results-heading" className="mt-12 rounded-[var(--radius-2xl)] bg-[var(--card)] p-7 shadow-[var(--shadow-2)] ring-2 ring-[var(--primary)] sm:p-10">
          <h2 id="results-heading" ref={resultsRef} tabIndex={-1} className="text-3xl font-bold focus:outline-none">
            Your results
          </h2>
          <p className="mt-3 text-lg">
            {(() => {
              const strongest = [...results].sort((a, b) => b.pct - a.pct)[0];
              const weakest = [...results].sort((a, b) => a.pct - b.pct)[0];
              return strongest.pct === weakest.pct
                ? `All five areas score ${strongest.pct}%.`
                : `Your strongest area is ${strongest.area.title.toLowerCase()} (${strongest.pct}%). The area with most room to grow is ${weakest.area.title.toLowerCase()} (${weakest.pct}%).`;
            })()}
          </p>

          <div className="mt-8 overflow-x-auto rounded-[var(--radius)] ring-1 ring-[var(--border)]" tabIndex={0} role="region" aria-label="Results by area">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Self-assessment score by area</caption>
              <thead className="bg-[var(--brand-deep)] text-[var(--brand-foreground)]">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Area</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Score</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Stage</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r) => (
                  <tr key={r.area.id} className="border-b border-[var(--border)] last:border-b-0 even:bg-[var(--surface)]">
                    <th scope="row" className="px-4 py-3 font-semibold">{r.area.title}</th>
                    <td className="px-4 py-3 tabular-nums">
                      {r.points} of {r.max} ({r.pct}%)
                    </td>
                    <td className="px-4 py-3">{r.band}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="mt-10 text-2xl font-bold">Where to start</h3>
          <ul className="mt-4 space-y-4">
            {results
              .filter((r) => r.gaps.length > 0)
              .sort((a, b) => a.pct - b.pct)
              .slice(0, 3)
              .map((r) => (
                <li key={r.area.id}>
                  <p className="font-semibold">{r.area.title}</p>
                  <ul className="mt-1 list-disc pl-6 text-[var(--muted-foreground)]">
                    {r.gaps.slice(0, 2).map((gap) => (
                      <li key={gap}>{gap}</li>
                    ))}
                  </ul>
                </li>
              ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button type="button" size="pill-sm" onClick={exportCsv}>
              <Download aria-hidden="true" className="size-4" />
              Download my answers (CSV)
            </Button>
            <Button asChild size="pill-sm" variant="outline">
              <Link href="/resources">Find toolkits in the resource library</Link>
            </Button>
            <Button
              type="button"
              size="pill-sm"
              variant="outline"
              onClick={() => {
                setAnswers({});
                setShowResults(false);
              }}
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              Start again
            </Button>
          </div>
          <p className="mt-6 text-sm text-[var(--muted-foreground)]">
            Nothing you entered has left this browser. Members can share their result with the
            secretariat for a review; only whether the assessment was completed is ever published.
          </p>
        </section>
      ) : null}
    </div>
  );
}
