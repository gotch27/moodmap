import { prisma } from "@/lib/db/prisma";
import { buildInsights, buildWeeklySummary } from "@/lib/moodmap/analytics";
import { rangeForPeriod, todayLocalDate } from "@/lib/moodmap/dates";
import { wellnessTips } from "@/lib/moodmap/tips";
import type { CheckInRecord, JournalRecord, MoodMapUser } from "@/lib/moodmap/types";

export type HealthSnapshot = {
  status: "ok";
  appName: string;
  checkedAt: string;
};

export const services = {
  health: {
    async check(appName: string): Promise<HealthSnapshot> {
      return {
        status: "ok",
        appName,
        checkedAt: new Date().toISOString()
      };
    }
  },
  users: {
    async ensureFromWorkos(input: {
      workosUserId: string;
      email: string;
      displayName?: string | null;
    }): Promise<MoodMapUser> {
      const user = await prisma.user.upsert({
        where: { workosUserId: input.workosUserId },
        create: {
          workosUserId: input.workosUserId,
          email: input.email,
          displayName: input.displayName ?? null
        },
        update: {
          email: input.email,
          displayName: input.displayName ?? null
        }
      });

      return toUser(user);
    }
  },
  checkIns: {
    async upsert(
      userId: string,
      input: {
        localDate?: string;
        mood: number;
        stress: number;
        sleep: number;
        school: number;
        socialConnection: number;
        botheredBy?: string | null;
        note?: string | null;
      }
    ): Promise<CheckInRecord> {
      const localDate = input.localDate ?? todayLocalDate();
      const checkIn = await prisma.checkIn.upsert({
        where: { userId_localDate: { userId, localDate } },
        create: {
          userId,
          localDate,
          mood: input.mood,
          stress: input.stress,
          sleep: input.sleep,
          school: input.school,
          socialConnection: input.socialConnection,
          botheredBy: normalizeOptionalText(input.botheredBy),
          note: normalizeOptionalText(input.note)
        },
        update: {
          mood: input.mood,
          stress: input.stress,
          sleep: input.sleep,
          school: input.school,
          socialConnection: input.socialConnection,
          botheredBy: normalizeOptionalText(input.botheredBy),
          note: normalizeOptionalText(input.note)
        }
      });

      return toCheckIn(checkIn);
    },
    async list(
      userId: string,
      input: { period?: "week" | "month"; startDate?: string; endDate?: string } = {}
    ): Promise<CheckInRecord[]> {
      const range =
        input.startDate && input.endDate
          ? { startDate: input.startDate, endDate: input.endDate }
          : rangeForPeriod(input.period ?? "week");

      const checkIns = await prisma.checkIn.findMany({
        where: {
          userId,
          localDate: {
            gte: range.startDate,
            lte: range.endDate
          }
        },
        orderBy: { localDate: "asc" }
      });

      return checkIns.map(toCheckIn);
    },
    async listRecent(userId: string, days = 45): Promise<CheckInRecord[]> {
      const endDate = todayLocalDate();
      const start = new Date();
      start.setDate(start.getDate() - days);

      const checkIns = await prisma.checkIn.findMany({
        where: {
          userId,
          localDate: {
            gte: `${start.getFullYear()}-${`${start.getMonth() + 1}`.padStart(2, "0")}-${`${start.getDate()}`.padStart(2, "0")}`,
            lte: endDate
          }
        },
        orderBy: { localDate: "asc" }
      });

      return checkIns.map(toCheckIn);
    }
  },
  journal: {
    async upsert(
      userId: string,
      input: { id?: string; localDate?: string; prompt?: string | null; body: string }
    ): Promise<JournalRecord> {
      const data = {
        userId,
        localDate: input.localDate ?? todayLocalDate(),
        prompt: normalizeOptionalText(input.prompt),
        body: input.body.trim()
      };

      const entry = input.id
        ? await prisma.journalEntry.update({
            where: { id: input.id, userId },
            data
          })
        : await prisma.journalEntry.create({ data });

      return toJournal(entry);
    },
    async list(userId: string, limit = 30): Promise<JournalRecord[]> {
      const entries = await prisma.journalEntry.findMany({
        where: { userId },
        orderBy: [{ localDate: "desc" }, { createdAt: "desc" }],
        take: limit
      });

      return entries.map(toJournal);
    }
  },
  insights: {
    async list(userId: string) {
      return buildInsights(await services.checkIns.listRecent(userId));
    }
  },
  weeklySummary: {
    async get(userId: string, anchorDate?: string) {
      return buildWeeklySummary(await services.checkIns.listRecent(userId), anchorDate);
    }
  },
  wellnessTips: {
    list() {
      return wellnessTips;
    }
  }
};

export type AppServices = typeof services;

function normalizeOptionalText(value: string | null | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function toUser(user: { id: string; workosUserId: string; email: string; displayName: string | null }): MoodMapUser {
  return {
    id: user.id,
    workosUserId: user.workosUserId,
    email: user.email,
    displayName: user.displayName
  };
}

function toCheckIn(checkIn: {
  id: string;
  localDate: string;
  mood: number;
  stress: number;
  sleep: number;
  school: number;
  socialConnection: number;
  botheredBy: string | null;
  note: string | null;
  createdAt: Date;
  updatedAt: Date;
}): CheckInRecord {
  return {
    ...checkIn,
    createdAt: checkIn.createdAt.toISOString(),
    updatedAt: checkIn.updatedAt.toISOString()
  };
}

function toJournal(entry: {
  id: string;
  localDate: string;
  prompt: string | null;
  body: string;
  createdAt: Date;
  updatedAt: Date;
}): JournalRecord {
  return {
    ...entry,
    createdAt: entry.createdAt.toISOString(),
    updatedAt: entry.updatedAt.toISOString()
  };
}
