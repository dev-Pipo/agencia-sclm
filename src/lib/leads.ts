export interface LeadPayload {
  name: string;
  phone: string;
  email?: string;
  service: 'criacao-de-sites' | 'trafego-pago' | 'pack-combinado' | 'outro';
  message?: string;
  /** Honeypot anti-spam field — must stay empty for real users */
  website?: string;
}

export interface LeadSubmitResult {
  ok: boolean;
  error?: string;
}

/**
 * Envia o lead para a Cloudflare Pages Function (/api/leads),
 * que encaminha de forma segura para o Google Sheets (aba "Leads")
 * e dispara o e-mail em português para Benicio e Scala.
 *
 * Em ambiente local (npm run dev / GitHub Pages), faz fallback seguro para simulação.
 */
export async function submitLead(payload: LeadPayload): Promise<LeadSubmitResult> {
  if (payload.website && payload.website.trim().length > 0) {
    return { ok: true };
  }

  try {
    const response = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    // If running on static preview (GitHub Pages / local dev without Cloudflare Functions)
    if (response.status === 404 || response.status === 405) {
      console.info('[Agência SCLM · Modo local/estático] Lead capturado:', {
        ...payload,
        submittedAt: new Date().toISOString(),
      });
      return { ok: true };
    }

    const data = (await response.json().catch(() => ({}))) as LeadSubmitResult;
    if (!response.ok || data.ok === false) {
      return {
        ok: false,
        error: data.error ?? 'Não foi possível enviar agora. Tente novamente em instantes.',
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: 'Sem conexão no momento. Verifique sua internet e tente novamente.',
    };
  }
}
