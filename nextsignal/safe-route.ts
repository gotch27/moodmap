import type { NextRouteContext } from "@gotch/nextsignal/next";
import type { NextSignalApp } from "@gotch/nextsignal";
import { systemFail, type Result } from "@gotch/nextsignal";

export function createSafeNextRoute(app: NextSignalApp, processName: string) {
  return async function safeNextSignalRoute(request: Request, routeContext: NextRouteContext = {}) {
    try {
      const process = app.processes.get(processName);
      if (process && process.kind !== "api") {
        return resultToResponse(systemFail(new Error(`Process is not an API process: ${processName}`)));
      }

      const input = await bindRequest(request, routeContext);
      const result = await app.dispatch(processName, input, {
        request: {
          method: request.method,
          url: request.url,
          headers: Object.fromEntries(request.headers.entries())
        },
        runtime: "api"
      });

      return resultToResponse(result);
    } catch (error) {
      return resultToResponse(systemFail(error));
    }
  };
}

async function bindRequest(request: Request, routeContext: NextRouteContext) {
  const url = new URL(request.url);
  const query = Object.fromEntries(url.searchParams.entries());
  const params = routeContext.params ? await routeContext.params : {};
  const body = await readBody(request);

  return {
    ...params,
    ...query,
    ...(isPlainObject(body) ? body : body === undefined ? {} : { body })
  };
}

async function readBody(request: Request): Promise<unknown> {
  if (request.method === "GET" || request.method === "HEAD") return undefined;

  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) return request.json();

  const text = await request.text();
  return text ? text : undefined;
}

function resultToResponse(result: Result<unknown>) {
  const safeResult = sanitizeResult(result);
  return Response.json(safeResult, {
    status: resultStatus(safeResult),
    headers: {
      "Cache-Control": "private, no-cache, no-store, must-revalidate, max-age=0"
    }
  });
}

function sanitizeResult<T>(result: Result<T>): Result<T> {
  return {
    ...result,
    errors: result.errors.map((error) => ({
      code: error.code,
      message: error.message,
      publicMessage: error.publicMessage,
      details: summarizeDetails(error.details)
    }))
  };
}

function summarizeDetails(details: unknown) {
  if (!details) return undefined;
  if (details instanceof Error) return { name: details.name, message: details.message };
  if (typeof details === "string") return details;
  if (typeof details === "number" || typeof details === "boolean") return details;
  return { message: "Internal details omitted." };
}

function resultStatus(result: Result<unknown>) {
  if (result.ok) return 200;
  if (result.meta.kind === "auth") return 401;
  if (result.meta.kind === "forbidden") return 403;
  if (result.meta.kind === "notFound") return 404;
  if (result.meta.kind === "system") return 500;
  return 400;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}
