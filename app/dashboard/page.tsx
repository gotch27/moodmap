import { AppShell } from "@/components/moodmap/app-shell";
import { DashboardClient } from "@/components/moodmap/dashboard-client";

export default function DashboardPage() {
  return (
    <AppShell>
      <DashboardClient />
    </AppShell>
  );
}
