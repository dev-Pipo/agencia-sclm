export interface LeadPayload {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: 'criacao-de-sites' | 'trafego-pago' | 'pack-combinado' | 'outro';
  message: string;
  website?: string; // Honeypot field
}

export interface LeadResult {
  ok: boolean;
  mode: 'prototype' | 'supabase';
  error?: string;
}

/**
 * Prototype lead submission handler.
 *
 * TODO (Phase 2 — Supabase integration):
 * 1. Create an Astro API route at `src/pages/api/leads.ts` (with SSR/serverless adapter).
 * 2. Install `@supabase/supabase-js` and configure `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`.
 * 3. Validate payload server-side, verify honeypot is empty, and insert into the `leads` table.
 * 4. Optional: trigger email notification via Resend or webhook.
 * 5. Replace the simulated delay below with `fetch('/api/leads', { method: 'POST', ... })`.
 */
export async function submitLead(payload: LeadPayload): Promise<LeadResult> {
  // Basic honeypot protection
  if (payload.website && payload.website.trim().length > 0) {
    return { ok: true, mode: 'prototype' };
  }

  // Simulated network latency for prototype UX
  await new Promise((resolve) => setTimeout(resolve, 750));

  if (typeof window !== 'undefined') {
    console.info('[Agência SCLM · Prototype Lead]', {
      ...payload,
      submittedAt: new Date().toISOString(),
    });
  }

  return { ok: true, mode: 'prototype' };
}
