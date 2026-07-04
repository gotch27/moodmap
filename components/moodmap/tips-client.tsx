"use client";

import { useEffect, useMemo, useState } from "react";
import { moodMapFetch } from "@/components/moodmap/api";
import type { WellnessTip } from "@/lib/moodmap/types";

export function TipsClient() {
  const [tips, setTips] = useState<WellnessTip[]>([]);

  useEffect(() => {
    void moodMapFetch<WellnessTip[]>("/api/wellness-tips").then(setTips);
  }, []);

  const categories = useMemo(() => Array.from(new Set(tips.map((tip) => tip.category))), [tips]);

  return (
    <section className="flow-panel full-width-panel">
      <div className="section-heading">
        <p>Wellness tips</p>
        <h1>Small things to try</h1>
      </div>
      <div className="tip-groups">
        {categories.map((category) => (
          <section key={category} className="tip-group">
            <h2>{category}</h2>
            <div className="card-grid tight">
              {tips
                .filter((tip) => tip.category === category)
                .map((tip) => (
                  <article key={tip.title} className="tip-card">
                    <h3>{tip.title}</h3>
                    <p>{tip.body}</p>
                  </article>
                ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
