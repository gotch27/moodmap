import { apiProcess, forwardFault, requireUser, validateWith, value } from "@gotch/nextsignal";
import type { ProcessContext } from "@gotch/nextsignal";
import type { CheckInRecord, Insight, JournalRecord, MoodMapUser, WeeklySummary, WellnessTip } from "@/lib/moodmap/types";
import type { AppServices } from "@/nextsignal/services";
import {
  listCheckInsSchema,
  listJournalSchema,
  upsertCheckInSchema,
  upsertJournalSchema,
  weeklySummarySchema,
  type ListCheckInsInput,
  type ListJournalInput,
  type UpsertCheckInInput,
  type UpsertJournalInput,
  type WeeklySummaryInput
} from "@/nextsignal/schemas";

export const upsertCheckInApi = apiProcess<UpsertCheckInInput, CheckInRecord, AppServices>({
  name: "checkIns.upsert",
  metadata: {
    description: "Signed-in endpoint for today's check-in.",
    tags: ["check-ins", "api"],
    owner: "wellbeing",
    version: "0.1.0"
  },
  auth: requireUser<MoodMapUser>(),
  validate: validateWith(upsertCheckInSchema),
  async handle(ctx, input) {
    const user = await currentUser(ctx);
    const result = await ctx.mediator.dispatch<UpsertCheckInInput & { userId: string }, CheckInRecord>("checkIns.upsertBusiness", {
      ...input,
      userId: user.id
    });
    return result.ok ? value(result.data!) : forwardFault(result);
  }
});

export const listCheckInsApi = apiProcess<ListCheckInsInput, CheckInRecord[], AppServices>({
  name: "checkIns.list",
  metadata: {
    description: "Signed-in endpoint for mood history.",
    tags: ["check-ins", "api"],
    owner: "wellbeing",
    version: "0.1.0"
  },
  auth: requireUser<MoodMapUser>(),
  validate: validateWith(listCheckInsSchema),
  async handle(ctx, input) {
    const user = await currentUser(ctx);
    const result = await ctx.mediator.dispatch<ListCheckInsInput & { userId: string }, CheckInRecord[]>("checkIns.listBusiness", {
      ...input,
      userId: user.id
    });
    return result.ok ? value(result.data!) : forwardFault(result);
  }
});

export const upsertJournalApi = apiProcess<UpsertJournalInput, JournalRecord, AppServices>({
  name: "journal.upsert",
  metadata: {
    description: "Signed-in endpoint for private journal reflections.",
    tags: ["journal", "api"],
    owner: "wellbeing",
    version: "0.1.0"
  },
  auth: requireUser<MoodMapUser>(),
  validate: validateWith(upsertJournalSchema),
  async handle(ctx, input) {
    const user = await currentUser(ctx);
    const result = await ctx.mediator.dispatch<UpsertJournalInput & { userId: string }, JournalRecord>("journal.upsertBusiness", {
      ...input,
      userId: user.id
    });
    return result.ok ? value(result.data!) : forwardFault(result);
  }
});

export const listJournalApi = apiProcess<ListJournalInput, JournalRecord[], AppServices>({
  name: "journal.list",
  metadata: {
    description: "Signed-in endpoint for previous journal entries.",
    tags: ["journal", "api"],
    owner: "wellbeing",
    version: "0.1.0"
  },
  auth: requireUser<MoodMapUser>(),
  validate: validateWith(listJournalSchema),
  async handle(ctx, input) {
    const user = await currentUser(ctx);
    const result = await ctx.mediator.dispatch<ListJournalInput & { userId: string }, JournalRecord[]>("journal.listBusiness", {
      ...input,
      userId: user.id
    });
    return result.ok ? value(result.data!) : forwardFault(result);
  }
});

export const listInsightsApi = apiProcess<Record<string, never>, Insight[], AppServices>({
  name: "insights.list",
  metadata: {
    description: "Signed-in endpoint for personalized rule-based insights.",
    tags: ["insights", "api"],
    owner: "wellbeing",
    version: "0.1.0"
  },
  auth: requireUser<MoodMapUser>(),
  validate: () => value(undefined),
  async handle(ctx) {
    const user = await currentUser(ctx);
    const result = await ctx.mediator.dispatch<{ userId: string }, Insight[]>("insights.listBusiness", { userId: user.id });
    return result.ok ? value(result.data!) : forwardFault(result);
  }
});

export const getWeeklySummaryApi = apiProcess<WeeklySummaryInput, WeeklySummary, AppServices>({
  name: "weeklySummary.get",
  metadata: {
    description: "Signed-in endpoint for weekly summary.",
    tags: ["weekly-summary", "api"],
    owner: "wellbeing",
    version: "0.1.0"
  },
  auth: requireUser<MoodMapUser>(),
  validate: validateWith(weeklySummarySchema),
  async handle(ctx, input) {
    const user = await currentUser(ctx);
    const result = await ctx.mediator.dispatch<WeeklySummaryInput & { userId: string }, WeeklySummary>("weeklySummary.getBusiness", {
      ...input,
      userId: user.id
    });
    return result.ok ? value(result.data!) : forwardFault(result);
  }
});

export const listWellnessTipsApi = apiProcess<Record<string, never>, WellnessTip[], AppServices>({
  name: "wellnessTips.list",
  metadata: {
    description: "Public supportive tips grouped for the app.",
    tags: ["wellness-tips", "api"],
    owner: "wellbeing",
    version: "0.1.0"
  },
  auth: requireUser<MoodMapUser>(),
  validate: () => value(undefined),
  async handle(ctx) {
    const result = await ctx.mediator.dispatch<Record<string, never>, WellnessTip[]>("wellnessTips.listBusiness", {});
    return result.ok ? value(result.data!) : forwardFault(result);
  }
});

async function currentUser(ctx: ProcessContext<AppServices>) {
  const readUser = ctx.auth.currentUser as
    | ((context: ProcessContext<AppServices>) => MoodMapUser | null | Promise<MoodMapUser | null>)
    | undefined;
  const user = (await readUser?.(ctx)) ?? null;
  if (!user) throw new Error("Authenticated process had no current user.");
  return user;
}
