import { AppShell } from "@/components/moodmap/app-shell";
import { JournalClient } from "@/components/moodmap/journal-client";

export default function JournalPage() {
  return (
    <AppShell>
      <JournalClient />
    </AppShell>
  );
}
