"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, CalendarDays, PenLine } from "lucide-react";
import { moodMapFetch } from "@/components/moodmap/api";
import { formatWeekday, todayLocalDate } from "@/lib/moodmap/dates";
import type { CheckInRecord, Insight } from "@/lib/moodmap/types";

export function DashboardClient() {
  const [checkIns, setCheckIns] = useState<CheckInRecord[]>([]);
  const [insights, setInsights] = useState<Insight[]>([]);
  const today = todayLocalDate();

  useEffect(() => {
    void Promise.all([
      moodMapFetch<CheckInRecord[]>("/api/check-ins?period=week").then(setCheckIns),
      moodMapFetch<Insight[]>("/api/insights").then(setInsights)
    ]);
  }, []);

  const todayEntry = checkIns.find((entry) => entry.localDate === today);
  const supportive = useMemo(() => {
    if (!todayEntry) return "A quick check-in can turn a busy day into something easier to understand.";
    if (todayEntry.stress >= 4) return "You marked stress today. Try giving yourself one calm moment before the next thing.";
    if (todayEntry.mood >= 4) return "Today has some brightness in it. Notice what helped.";
    return "Thanks for checking in with yourself today.";
  }, [todayEntry]);

  return (
    <div className="page-stack">
      <section className="hero-band dashboard-hero">
        <div>
          <p>{formatWeekday(today)}</p>
          <h1>{todayEntry ? "Today is mapped" : "Ready for today?"}</h1>
          <span>{supportive}</span>
        </div>
        <Link className="primary-action compact" href="/check-in">
          <PenLine size={18} aria-hidden="true" />
          Check in
        </Link>
      </section>

      <section className="metrics-grid">
        <Metric label="Mood" value={todayEntry ? `${todayEntry.mood}/5` : "--"} />
        <Metric label="Stress" value={todayEntry ? `${todayEntry.stress}/5` : "--"} />
        <Metric label="Sleep" value={todayEntry ? `${todayEntry.sleep}/5` : "--"} />
      </section>

      <section className="two-column">
        <div className="flow-panel">
          <div className="section-heading">
            <p>This week</p>
            <h2>Recent rhythm</h2>
          </div>
          <div className="mini-chart">
            {checkIns.map((entry) => (
              <div key={entry.id} className="mini-bar-wrap">
                <span className="mini-bar" style={{ height: `${entry.mood * 18}%` }} />
                <small>{formatWeekday(entry.localDate)}</small>
              </div>
            ))}
            {checkIns.length === 0 ? <p className="empty-text">No check-ins yet this week.</p> : null}
          </div>
        </div>
        <div className="flow-panel">
          <div className="section-heading">
            <p>Gentle note</p>
            <h2>Latest insight</h2>
          </div>
          <p className="large-note">{insights[0]?.body ?? "MoodMap will show patterns as you add check-ins."}</p>
          <div className="action-row">
            <Link className="secondary-action" href="/journal">
              <BookOpen size={17} aria-hidden="true" />
              Journal
            </Link>
            <Link className="secondary-action" href="/weekly">
              <CalendarDays size={17} aria-hidden="true" />
              Weekly
            </Link>
          </div>
        </div>
      </section>
    </div>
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
