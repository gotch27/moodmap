"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { moodMapFetch } from "@/components/moodmap/api";
import { formatShortDate, todayLocalDate } from "@/lib/moodmap/dates";
import type { JournalRecord } from "@/lib/moodmap/types";

const prompts = [
  "What made you feel good today?",
  "What was difficult today?",
  "What is one thing you are proud of?",
  "What could help tomorrow?"
];

export function JournalClient() {
  const [entries, setEntries] = useState<JournalRecord[]>([]);
  const [localDate, setLocalDate] = useState(todayLocalDate());
  const [prompt, setPrompt] = useState(prompts[0]);
  const [body, setBody] = useState("");
  const [saving, setSaving] = useState(false);

  async function load() {
    setEntries(await moodMapFetch<JournalRecord[]>("/api/journal?limit=20"));
  }

  useEffect(() => {
    void load();
  }, []);

  async function save() {
    setSaving(true);
    await moodMapFetch<JournalRecord>("/api/journal", {
      method: "POST",
      body: JSON.stringify({ localDate, prompt, body })
    });
    setBody("");
    await load();
    setSaving(false);
  }

  return (
    <div className="two-column journal-layout">
      <section className="flow-panel">
        <div className="section-heading">
          <p>Reflection journal</p>
          <h1>Private notes</h1>
        </div>
        <div className="field-group">
          <label htmlFor="journalDate">Date</label>
          <input id="journalDate" type="date" value={localDate} onChange={(event) => setLocalDate(event.target.value)} />
        </div>
        <div className="field-group">
          <label htmlFor="prompt">Prompt</label>
          <select id="prompt" value={prompt} onChange={(event) => setPrompt(event.target.value)}>
            {prompts.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
        <div className="field-group">
          <label htmlFor="body">Note</label>
          <textarea id="body" value={body} maxLength={2000} onChange={(event) => setBody(event.target.value)} />
        </div>
        <button className="primary-action" type="button" disabled={!body.trim() || saving} onClick={save}>
          <Save size={18} aria-hidden="true" />
          {saving ? "Saving" : "Save note"}
        </button>
      </section>
      <section className="flow-panel">
        <div className="section-heading">
          <p>Previous entries</p>
          <h2>Look back</h2>
        </div>
        <div className="entry-list">
          {entries.map((entry) => (
            <article key={entry.id} className="entry-card">
              <span>{formatShortDate(entry.localDate)}</span>
              {entry.prompt ? <h3>{entry.prompt}</h3> : null}
              <p>{entry.body}</p>
            </article>
          ))}
          {entries.length === 0 ? <p className="empty-text">Your reflections stay private here.</p> : null}
        </div>
      </section>
    </div>
  );
}
