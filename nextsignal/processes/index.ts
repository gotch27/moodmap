import { healthApi } from "@/nextsignal/processes/api/health";
import {
  getWeeklySummaryApi,
  listCheckInsApi,
  listInsightsApi,
  listJournalApi,
  listWellnessTipsApi,
  upsertCheckInApi,
  upsertJournalApi
} from "@/nextsignal/processes/api/moodmap";
import { healthBusiness } from "@/nextsignal/processes/business/health";
import {
  getWeeklySummaryBusiness,
  listCheckInsBusiness,
  listInsightsBusiness,
  listJournalBusiness,
  listWellnessTipsBusiness,
  upsertCheckInBusiness,
  upsertJournalBusiness
} from "@/nextsignal/processes/business/moodmap";

// Register every process here. Process names must be unique.
//
// Suggested folders:
// - api: route-facing processes
// - business: reusable application logic
// - distributed: queue-backed work
// - recurring: scheduled work
export const processes = [
  healthApi,
  healthBusiness,
  upsertCheckInApi,
  listCheckInsApi,
  upsertJournalApi,
  listJournalApi,
  listInsightsApi,
  getWeeklySummaryApi,
  listWellnessTipsApi,
  upsertCheckInBusiness,
  listCheckInsBusiness,
  upsertJournalBusiness,
  listJournalBusiness,
  listInsightsBusiness,
  getWeeklySummaryBusiness,
  listWellnessTipsBusiness
];
