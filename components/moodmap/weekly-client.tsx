"use client";

import { useEffect, useState } from "react";
import { moodMapFetch } from "@/components/moodmap/api";
import type { WeeklySummary } from "@/lib/moodmap/types";

export function WeeklyClient() {
  const [summary, setSummary] = useState<WeeklySummary | null>(null);

  useEffect(() => {
    void moodMapFetch<WeeklySummary>("/api/weekly-summary").then(setSummary);
  }, []);

  return (
    <section className="flow-panel full-width-panel">
      <div className="section-heading">
        <p>Weekly summary</p>
        <h1>A calm look back</h1>
      </div>
      {summary ? (
        <>
          <div className="metrics-grid">
            <Metric label="Average mood" value={summary.averageMood?.toString() ?? "--"} />
            <Metric label="Average stress" value={summary.averageStress?.toString() ?? "--"} />
            <Metric label="Best day" value={summary.bestDay ?? "--"} />
            <Metric label="Most stressful" value={summary.mostStressfulDay ?? "--"} />
          </div>
          <p className="large-note">{summary.sleepPattern}</p>
          <div className="two-column">
            <ListBlock title="Positive moments" items={summary.positiveMoments} empty="Small wins will appear here." />
            <ListBlock title="Difficult moments" items={summary.difficultMoments} empty="Harder patterns will appear here gently." />
          </div>
          <div className="goal-band">
            <span>Next small goal</span>
            <strong>{summary.suggestedGoal}</strong>
          </div>
        </>
      ) : (
        <p className="empty-text">Loading your week.</p>
      )}
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="metric-card">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function ListBlock({ title, items, empty }: { title: string; items: string[]; empty: string }) {
  return (
    <div className="summary-list">
      <h2>{title}</h2>
      {items.length ? (
        <ul>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        <p>{empty}</p>
      )}
    </div>
  );
}
