import Link from "next/link";
import { BarChart3, BookOpen, CalendarDays, HeartPulse, Lightbulb, Map, PenLine } from "lucide-react";
import type { ReactNode } from "react";

const nav = [
  { href: "/dashboard", label: "Home", icon: HeartPulse },
  { href: "/check-in", label: "Check-In", icon: PenLine },
  { href: "/history", label: "History", icon: BarChart3 },
  { href: "/insights", label: "Insights", icon: Map },
  { href: "/tips", label: "Tips", icon: Lightbulb },
  { href: "/journal", label: "Journal", icon: BookOpen },
  { href: "/weekly", label: "Weekly", icon: CalendarDays }
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="app-frame">
      <aside className="side-nav" aria-label="MoodMap navigation">
        <Link className="brand" href="/dashboard">
          <span className="brand-mark">M</span>
          <span>MoodMap</span>
        </Link>
        <nav className="nav-links">
          {nav.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className="nav-link">
                <Icon aria-hidden="true" size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <a className="logout-link" href="/logout">
          Sign out
        </a>
      </aside>
      <main className="app-main">{children}</main>
    </div>
  );
}
