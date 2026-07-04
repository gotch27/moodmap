"use client";

export type Envelope<T> = {
  ok: boolean;
  data?: T;
  errors: { message: string; publicMessage?: string }[];
};

export async function moodMapFetch<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {})
    }
  });
  const envelope = (await response.json()) as Envelope<T>;
  if (!response.ok || !envelope.ok) {
    throw new Error(envelope.errors?.[0]?.publicMessage ?? envelope.errors?.[0]?.message ?? "Something went wrong.");
  }
  return envelope.data as T;
}
