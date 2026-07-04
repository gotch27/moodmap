"use client";

import { useEffect, useState } from "react";
import { moodMapFetch } from "@/components/moodmap/api";
import type { Insight } from "@/lib/moodmap/types";

export function InsightsClient() {
  const [insights, setInsights] = useState<Insight[]>([]);

  useEffect(() => {
    void moodMapFetch<Insight[]>("/api/insights").then(setInsights);
  }, []);

  return (
    <section className="flow-panel full-width-panel">
      <div className="section-heading">
        <p>Insights</p>
        <h1>Kind patterns</h1>
      </div>
      <div className="card-grid">
        {insights.map((insight) => (
          <article key={insight.title} className={`insight-card ${insight.tone}`}>
            <h2>{insight.title}</h2>
            <p>{insight.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
