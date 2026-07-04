import { AppShell } from "@/components/moodmap/app-shell";
import { InsightsClient } from "@/components/moodmap/insights-client";

export default function InsightsPage() {
  return (
    <AppShell>
      <InsightsClient />
    </AppShell>
  );
}
