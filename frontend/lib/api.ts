/**
 * Базовый URL API бекенда. В dev через rewrites используем /api-backend.
 */
const API_BASE =
  typeof window !== "undefined"
    ? "/api-backend"
    : process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export type LeadPayload = {
  name?: string;
  phone: string;
  email?: string;
  company_name?: string;
  comment?: string;
  page_tag: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  area_sotki?: number;
  stage?: string;
  ground_status?: string;
  planned_start?: string;
  volume?: number;
  region?: string;
  object_type?: string;
  cooperation_format?: string;
};

export async function submitLead(data: LeadPayload): Promise<{ id: number; message: string }> {
  const res = await fetch(`${API_BASE}/api/leads/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(JSON.stringify(err));
  }
  return res.json();
}

export async function calculateLawn(volume_sqm?: number, region?: string) {
  const res = await fetch(`${API_BASE}/api/calculator/lawn/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ volume_sqm, region }),
  });
  if (!res.ok) throw new Error("Ошибка расчёта");
  return res.json();
}

export async function requestClientCard(data: {
  phone: string;
  name?: string;
  email?: string;
  page_tag?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
}) {
  const res = await fetch(`${API_BASE}/api/client-cards/request/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(JSON.stringify(err));
  }
  return res.json();
}

/** Читает UTM из URL (клиентский код). */
export function getUtmParams(): { utm_source?: string; utm_medium?: string; utm_campaign?: string } {
  if (typeof window === "undefined") return {};
  const u = new URL(window.location.href);
  return {
    utm_source: u.searchParams.get("utm_source") ?? undefined,
    utm_medium: u.searchParams.get("utm_medium") ?? undefined,
    utm_campaign: u.searchParams.get("utm_campaign") ?? undefined,
  };
}
