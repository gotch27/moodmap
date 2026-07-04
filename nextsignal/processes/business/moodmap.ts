import { businessProcess, ok, value } from "@gotch/nextsignal";
import type { CheckInRecord, Insight, JournalRecord, WeeklySummary, WellnessTip } from "@/lib/moodmap/types";
import type { AppServices } from "@/nextsignal/services";
import type {
  ListCheckInsInput,
  ListJournalInput,
  UpsertCheckInInput,
  UpsertJournalInput,
  WeeklySummaryInput
} from "@/nextsignal/schemas";

export const upsertCheckInBusiness = businessProcess<UpsertCheckInInput & { userId: string }, CheckInRecord, AppServices>({
  name: "checkIns.upsertBusiness",
  metadata: {
    description: "Creates or updates one daily mood check-in for the signed-in user.",
    tags: ["check-ins"],
    owner: "wellbeing",
    version: "0.1.0"
  },
  auth: () => ok(),
  validate: () => ok(),
  async handle(ctx, input) {
    return value(await ctx.services.checkIns.upsert(input.userId, input));
  }
});

export const listCheckInsBusiness = businessProcess<ListCheckInsInput & { userId: string }, CheckInRecord[], AppServices>({
  name: "checkIns.listBusiness",
  metadata: {
    description: "Lists user-owned check-ins for a week, month, or explicit date range.",
    tags: ["check-ins"],
    owner: "wellbeing",
    version: "0.1.0"
  },
  auth: () => ok(),
  validate: () => ok(),
  async handle(ctx, input) {
    return value(await ctx.services.checkIns.list(input.userId, input));
  }
});

export const upsertJournalBusiness = businessProcess<UpsertJournalInput & { userId: string }, JournalRecord, AppServices>({
  name: "journal.upsertBusiness",
  metadata: {
    description: "Creates or updates a private reflection journal entry.",
    tags: ["journal"],
    owner: "wellbeing",
    version: "0.1.0"
  },
  auth: () => ok(),
  validate: () => ok(),
  async handle(ctx, input) {
    return value(await ctx.services.journal.upsert(input.userId, input));
  }
});

export const listJournalBusiness = businessProcess<ListJournalInput & { userId: string }, JournalRecord[], AppServices>({
  name: "journal.listBusiness",
  metadata: {
    description: "Lists private journal entries for the signed-in user.",
    tags: ["journal"],
    owner: "wellbeing",
    version: "0.1.0"
  },
  auth: () => ok(),
  validate: () => ok(),
  async handle(ctx, input) {
    const limit = input.limit === undefined ? undefined : Number(input.limit);
    return value(await ctx.services.journal.list(input.userId, limit));
  }
});

export const listInsightsBusiness = businessProcess<{ userId: string }, Insight[], AppServices>({
  name: "insights.listBusiness",
  metadata: {
    description: "Builds supportive rule-based insights from recent check-ins.",
    tags: ["insights"],
    owner: "wellbeing",
    version: "0.1.0"
  },
  auth: () => ok(),
  validate: () => ok(),
  async handle(ctx, input) {
    return value(await ctx.services.insights.list(input.userId));
  }
});

export const getWeeklySummaryBusiness = businessProcess<WeeklySummaryInput & { userId: string }, WeeklySummary, AppServices>({
  name: "weeklySummary.getBusiness",
  metadata: {
    description: "Builds the user's calm weekly reflection summary.",
    tags: ["weekly-summary"],
    owner: "wellbeing",
    version: "0.1.0"
  },
  auth: () => ok(),
  validate: () => ok(),
  async handle(ctx, input) {
    return value(await ctx.services.weeklySummary.get(input.userId, input.anchorDate));
  }
});

export const listWellnessTipsBusiness = businessProcess<Record<string, never>, WellnessTip[], AppServices>({
  name: "wellnessTips.listBusiness",
  metadata: {
    description: "Lists teen-appropriate wellness tips.",
    tags: ["wellness-tips"],
    owner: "wellbeing",
    version: "0.1.0"
  },
  auth: () => ok(),
  validate: () => ok(),
  async handle(ctx) {
    return value(ctx.services.wellnessTips.list());
  }
});
