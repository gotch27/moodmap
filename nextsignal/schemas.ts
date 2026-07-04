import { z } from "zod";

export const healthInputSchema = z.object({}).passthrough();

const localDateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format.");
const scoreSchema = z.coerce.number().int().min(1).max(5);

export const upsertCheckInSchema = z.object({
  localDate: localDateSchema.optional(),
  mood: scoreSchema,
  stress: scoreSchema,
  sleep: scoreSchema,
  school: scoreSchema,
  socialConnection: scoreSchema,
  botheredBy: z.string().max(600).optional().nullable(),
  note: z.string().max(800).optional().nullable()
});

export const listCheckInsSchema = z
  .object({
    period: z.enum(["week", "month"]).optional(),
    startDate: localDateSchema.optional(),
    endDate: localDateSchema.optional()
  })
  .refine((input) => (!input.startDate && !input.endDate) || (input.startDate && input.endDate), {
    message: "Provide both startDate and endDate."
  });

export const upsertJournalSchema = z.object({
  id: z.string().optional(),
  localDate: localDateSchema.optional(),
  prompt: z.string().max(140).optional().nullable(),
  body: z.string().trim().min(1).max(2000)
});

export const listJournalSchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).optional()
});

export const weeklySummarySchema = z.object({
  anchorDate: localDateSchema.optional()
});

export type HealthInput = z.infer<typeof healthInputSchema>;
export type UpsertCheckInInput = z.infer<typeof upsertCheckInSchema>;
export type ListCheckInsInput = z.infer<typeof listCheckInsSchema>;
export type UpsertJournalInput = z.infer<typeof upsertJournalSchema>;
export type ListJournalInput = z.infer<typeof listJournalSchema>;
export type WeeklySummaryInput = z.infer<typeof weeklySummarySchema>;
