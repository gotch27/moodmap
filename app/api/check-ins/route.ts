import { app } from "@/nextsignal/app";
import { createSafeNextRoute } from "@/nextsignal/safe-route";

export const runtime = "nodejs";
export const GET = createSafeNextRoute(app, "checkIns.list");
export const POST = createSafeNextRoute(app, "checkIns.upsert");
