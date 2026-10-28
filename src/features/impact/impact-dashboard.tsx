"use client";

import { useMemo, useState } from "react";

import { BarChart, GroupedBarChart, HBarChart } from "@/components/charts/bar-charts";
import { ChartShell } from "@/components/charts/chart-shell";
import { LineChart } from "@/components/charts/line-chart";
import { Label } from "@/components/ui/label";
import {
  COMMITMENTS_VS_OUTCOMES,
  MEMBERS_BY_SECTOR,
  MEMBERSHIP_GROWTH,
  PARTICIPANTS_BY_QUARTER,
} from "@/data/indicators";

const RANGES = [
  { id: "all", label: "All quarters (2024 Q1 to 2026 Q3)", quarters: 99, fromYear: 2022 },
  { id: "eight", label: "Last eight quarters", quarters: 8, fromYear: 2024 },
  { id: "four", label: "Last four quarters", quarters: 4, fromYear: 2025 },
] as const;

type RangeId = (typeof RANGES)[number]["id"];

export function ImpactDashboard() {
  const [rangeId, setRangeId] = useState<RangeId>("all");
  const range = RANGES.find((r) => r.id === rangeId) ?? RANGES[0];

  const membership = useMemo(() => MEMBERSHIP_GROWTH.slice(-range.quarters), [range.quarters]);
  const participants = useMemo(() => PARTICIPANTS_BY_QUARTER.slice(-range.quarters), [range.quarters]);
  const commitments = useMemo(
    () => COMMITMENTS_VS_OUTCOMES.filter((row) => Number(row.year) >= range.fromYear),
    [range.fromYear],
  );

  const membershipPoints = membership.map((d) => ({ label: d.period, value: d.value }));
  const participantPoints = participants.map((d) => ({ label: d.period, value: d.value }));
  const sectorPoints = [...MEMBERS_BY_SECTOR]
    .sort((a, b) => b.members - a.members)
    .map((d) => ({ label: d.sector, value: d.members }));

  const membershipChange = membershipPoints.length
    ? membershipPoints[membershipPoints.length - 1].value - membershipPoints[0].value
    : 0;
  const participantsTotal = participantPoints.reduce((sum, d) => sum + d.value, 0);
  const latestCommitment = commitments[commitments.length - 1];
  const reportingRate = latestCommitment
    ? Math.round((latestCommitment.outcomesReported / latestCommitment.commitments) * 100)
    : 0;

  return (
    <div>
      <div className="dashboard-filters flex flex-wrap items-end gap-4 rounded-[var(--radius-2xl)] bg-[var(--card)] p-6 shadow-[var(--shadow-2)] sm:p-[1.875rem]">
        <div className="min-w-60">
          <Label htmlFor="period-range" className="text-sm font-semibold">
            Reporting period
          </Label>
          <select
            id="period-range"
            value={rangeId}
            onChange={(event) => setRangeId(event.target.value as RangeId)}
            className="mt-2 min-h-11 w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--background)] px-3 text-sm"
          >
            {RANGES.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <p
          aria-live="polite"
          className="max-w-[48ch] text-sm text-[var(--muted-foreground)]"
        >
          Showing {membershipPoints.length} quarters. The filter applies to every chart on this
          page except members by sector, which is a snapshot of the latest position.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <ChartShell
          title="Member organisations over time"
          period={`${membershipPoints[0]?.label ?? ""} to ${membershipPoints[membershipPoints.length - 1]?.label ?? ""}`}
          summary={`Membership grew from ${membershipPoints[0]?.value ?? 0} to ${
            membershipPoints[membershipPoints.length - 1]?.value ?? 0
          } organisations over the selected period, an increase of ${membershipChange}. Growth has been steady rather than driven by any single quarter.`}
          table={{
            headers: ["Quarter", "Member organisations"],
            rows: membershipPoints.map((d) => [d.label, d.value]),
          }}
          csvName="kbdn-membership-growth.csv"
        >
          {(width) => <LineChart width={width} data={membershipPoints} />}
        </ChartShell>

        <ChartShell
          title="People reached through events"
          period={`${participantPoints[0]?.label ?? ""} to ${participantPoints[participantPoints.length - 1]?.label ?? ""}`}
          summary={`${participantsTotal.toLocaleString("en-KE")} attendances were recorded across network events in the selected period. The highest quarter was ${
            participantPoints.reduce((best, d) => (d.value > best.value ? d : best), participantPoints[0])?.label
          }.`}
          table={{
            headers: ["Quarter", "People reached"],
            rows: participantPoints.map((d) => [d.label, d.value]),
          }}
          csvName="kbdn-participants.csv"
          note="Counted once per person per event. Gender and disability breakdowns are collected where participants choose to give them."
        >
          {(width) => <BarChart width={width} data={participantPoints} token="--series-3" />}
        </ChartShell>

        <ChartShell
          title="Employer commitments and outcomes reported"
          period={`${commitments[0]?.year ?? ""} to ${latestCommitment?.year ?? ""}`}
          summary={`In ${latestCommitment?.year ?? ""}, members had made ${
            latestCommitment?.commitments ?? 0
          } commitments and reported back on ${latestCommitment?.outcomesReported ?? 0} of them — a reporting rate of ${reportingRate} per cent. Closing that gap is the network's main reporting priority.`}
          legend={[
            { label: "Commitments made", token: "--series-1" },
            { label: "Outcomes reported", token: "--series-2", pattern: true },
          ]}
          table={{
            headers: ["Year", "Commitments made", "Outcomes reported"],
            rows: commitments.map((row) => [row.year, row.commitments, row.outcomesReported]),
          }}
          csvName="kbdn-commitments.csv"
        >
          {(width) => (
            <GroupedBarChart
              width={width}
              data={commitments.map((row) => ({
                label: row.year,
                values: [row.commitments, row.outcomesReported],
              }))}
              seriesLabels={["Commitments made", "Outcomes reported"]}
            />
          )}
        </ChartShell>

        <ChartShell
          title="Members by sector"
          period="Latest position"
          summary={`Financial services is the largest block at ${sectorPoints[0]?.value ?? 0} members, followed by telecommunications and ICT. No sector is absent, but agribusiness and health remain under-represented against their share of formal employment.`}
          table={{
            headers: ["Sector", "Member organisations"],
            rows: sectorPoints.map((d) => [d.label, d.value]),
          }}
          csvName="kbdn-members-by-sector.csv"
          note="A snapshot of the current membership, so the period filter does not change it."
        >
          {(width) => <HBarChart width={width} data={sectorPoints} />}
        </ChartShell>
      </div>
    </div>
  );
}
