"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Save } from "lucide-react";
import { moodMapFetch } from "@/components/moodmap/api";
import { todayLocalDate } from "@/lib/moodmap/dates";
import type { CheckInRecord } from "@/lib/moodmap/types";

const moods = [
  { value: 1, emoji: ":(", label: "Heavy" },
  { value: 2, emoji: ":|", label: "Low" },
  { value: 3, emoji: ":)", label: "Okay" },
  { value: 4, emoji: ":D", label: "Good" },
  { value: 5, emoji: "<3", label: "Bright" }
];

export function CheckInForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    localDate: todayLocalDate(),
    mood: 3,
    stress: 3,
    sleep: 3,
    school: 3,
    socialConnection: 3,
    botheredBy: "",
    note: ""
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const message = useMemo(() => {
    if (form.stress >= 4) return "Thanks for being honest. A small reset after this could help.";
    if (form.mood >= 4) return "That brighter feeling is worth noticing.";
    return "A steady check-in counts, even when the day is mixed.";
  }, [form.mood, form.stress]);

  async function save() {
    setSaving(true);
    setError(null);
    try {
      await moodMapFetch<CheckInRecord>("/api/check-ins", {
        method: "POST",
        body: JSON.stringify(form)
      });
      router.push("/dashboard");
      router.refresh();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Could not save your check-in.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="flow-panel">
      <div className="section-heading">
        <p>Daily check-in</p>
        <h1>How is today feeling?</h1>
      </div>

      <div className="field-group">
        <label htmlFor="localDate">Date</label>
        <input
          id="localDate"
          type="date"
          value={form.localDate}
          onChange={(event) => setForm((current) => ({ ...current, localDate: event.target.value }))}
        />
      </div>

      <div className="field-group">
        <span className="field-label">Mood</span>
        <div className="emoji-row">
          {moods.map((mood) => (
            <button
              key={mood.value}
              type="button"
              className={form.mood === mood.value ? "emoji-choice selected" : "emoji-choice"}
              onClick={() => setForm((current) => ({ ...current, mood: mood.value }))}
              aria-pressed={form.mood === mood.value}
            >
              <span>{mood.emoji}</span>
              <small>{mood.label}</small>
            </button>
          ))}
        </div>
      </div>

      <Slider label="Stress" value={form.stress} onChange={(stress) => setForm((current) => ({ ...current, stress }))} />
      <Slider label="Sleep quality" value={form.sleep} onChange={(sleep) => setForm((current) => ({ ...current, sleep }))} />
      <Slider label="School day" value={form.school} onChange={(school) => setForm((current) => ({ ...current, school }))} />
      <Slider
        label="Friend connection"
        value={form.socialConnection}
        onChange={(socialConnection) => setForm((current) => ({ ...current, socialConnection }))}
      />

      <div className="field-group">
        <label htmlFor="botheredBy">Anything bothering you?</label>
        <input
          id="botheredBy"
          value={form.botheredBy}
          maxLength={600}
          onChange={(event) => setForm((current) => ({ ...current, botheredBy: event.target.value }))}
          placeholder="Optional"
        />
      </div>

      <div className="field-group">
        <label htmlFor="note">Quick note</label>
        <textarea
          id="note"
          value={form.note}
          maxLength={800}
          onChange={(event) => setForm((current) => ({ ...current, note: event.target.value }))}
          placeholder="Optional"
        />
      </div>

      <p className="soft-message">{message}</p>
      {error ? <p className="error-text">{error}</p> : null}
      <button className="primary-action" type="button" onClick={save} disabled={saving}>
        <Save size={18} aria-hidden="true" />
        {saving ? "Saving" : "Save check-in"}
      </button>
    </section>
  );
}

function Slider({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  return (
    <div className="field-group slider-field">
      <label htmlFor={label}>{label}</label>
      <div className="slider-line">
        <input
          id={label}
          type="range"
          min="1"
          max="5"
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
        />
        <span>{value}/5</span>
      </div>
    </div>
  );
}
