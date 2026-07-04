import Link from "next/link";
import { ArrowRight, HeartPulse, LockKeyhole, Sparkles } from "lucide-react";

export default function WelcomePage() {
  return (
    <main className="welcome-page">
      <section className="welcome-hero">
        <div className="welcome-copy">
          <span className="brand-pill">
            <HeartPulse size={16} aria-hidden="true" />
            MoodMap
          </span>
          <h1>MoodMap</h1>
          <p>
            A calm daily check-in space for mood, stress, sleep, school pressure, friendships, and private reflection.
          </p>
          <div className="welcome-actions">
            <Link className="primary-action" href="/login?returnTo=/check-in">
              Start check-in
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link className="secondary-action" href="/login?returnTo=/dashboard">
              Sign in
            </Link>
          </div>
        </div>
        <div className="mood-orbit" aria-hidden="true">
          <span className="orbit-card high">Good sleep</span>
          <span className="orbit-card mid">School felt mixed</span>
          <span className="orbit-card low">Talked with friends</span>
          <strong>Today</strong>
        </div>
      </section>
      <section className="welcome-strip">
        <article>
          <Sparkles size={19} aria-hidden="true" />
          <span>Supportive insights</span>
        </article>
        <article>
          <LockKeyhole size={19} aria-hidden="true" />
          <span>Private journal</span>
        </article>
        <article>
          <HeartPulse size={19} aria-hidden="true" />
          <span>Gentle weekly summaries</span>
        </article>
      </section>
    </main>
  );
}
