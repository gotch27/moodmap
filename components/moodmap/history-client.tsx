"use client";

import { useEffect, useState } from "react";
import { moodMapFetch } from "@/components/moodmap/api";
import { formatShortDate } from "@/lib/moodmap/dates";
import type { CheckInRecord } from "@/lib/moodmap/types";

type Period = "week" | "month";

export function HistoryClient() {
  const [period, setPeriod] = useState<Period>("week");
  const [checkIns, setCheckIns] = useState<CheckInRecord[]>([]);

  useEffect(() => {
    void moodMapFetch<CheckInRecord[]>(`/api/check-ins?period=${period}`).then(setCheckIns);
  }, [period]);

  return (
    <section className="flow-panel full-width-panel">
      <div className="section-heading row-heading">
        <div>
          <p>Mood history</p>
          <h1>Patterns over time</h1>
        </div>
        <div className="segmented-control">
          <button className={period === "week" ? "active" : ""} onClick={() => setPeriod("week")} type="button">
            Week
          </button>
          <button className={period === "month" ? "active" : ""} onClick={() => setPeriod("month")} type="button">
            Month
          </button>
        </div>
      </div>
      <div className="history-chart">
        {checkIns.map((entry) => (
          <article key={entry.id} className="history-day">
            <span>{formatShortDate(entry.localDate)}</span>
            <Bar label="Mood" value={entry.mood} className="mood" />
            <Bar label="Stress" value={entry.stress} className="stress" />
            <Bar label="Sleep" value={entry.sleep} className="sleep" />
          </article>
        ))}
        {checkIns.length === 0 ? <p className="empty-text">Your history will appear after a check-in.</p> : null}
      </div>
    </section>
  );
}

function Bar({ label, value, className }: { label: string; value: number; className: string }) {
  return (
    <div className="history-bar-row">
      <small>{label}</small>
      <span className="history-track">
        <span className={`history-fill ${className}`} style={{ width: `${value * 20}%` }} />
      </span>
      <strong>{value}</strong>
    </div>
  );
}
