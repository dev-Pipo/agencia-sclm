interface Env {
  LEADS_WEBHOOK_URL?: string;
}

interface LeadRequestBody {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
  website?: string;
}

export const onRequestPost = async (context: {
  request: Request;
  env: Env;
}): Promise<Response> => {
  try {
    const body = (await context.request.json()) as LeadRequestBody;

    // Silent honeypot drop for bots
    if (body.website && body.website.trim().length > 0) {
      return Response.json({ ok: true });
    }

    const name = String(body.name ?? '').trim();
    const phone = String(body.phone ?? '').trim();
    const email = String(body.email ?? '').trim();
    const service = String(body.service ?? 'pack-combinado').trim();
    const message = String(body.message ?? '').trim();

    if (!name || !phone) {
      return Response.json(
        { ok: false, error: 'Por favor, informe seu nome e WhatsApp ou telefone.' },
        { status: 400 }
      );
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (!/^[\d+\-()\s]+$/.test(phone) || phoneDigits.length < 8 || phoneDigits.length > 15) {
      return Response.json(
        { ok: false, error: 'Informe um número de WhatsApp ou telefone válido.' },
        { status: 400 }
      );
    }

    const webhookUrl = context.env.LEADS_WEBHOOK_URL;
    if (!webhookUrl) {
      return Response.json(
        { ok: false, error: 'Webhook de leads ainda não configurado no Cloudflare Pages.' },
        { status: 500 }
      );
    }

    const upstream = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        phone,
        email,
        service,
        message,
        source: context.request.headers.get('origin') || 'Site Agência SCLM',
      }),
    });

    if (!upstream.ok) {
      return Response.json(
        { ok: false, error: 'Não foi possível registrar seu contato agora. Tente novamente.' },
        { status: 502 }
      );
    }

    const result = (await upstream.json().catch(() => ({ ok: true }))) as {
      ok?: boolean;
      error?: string;
    };

    if (result.ok === false) {
      return Response.json(
        { ok: false, error: result.error ?? 'Erro ao salvar contato.' },
        { status: 502 }
      );
    }

    return Response.json({ ok: true });
  } catch {
    return Response.json(
      { ok: false, error: 'Erro inesperado ao processar o formulário.' },
      { status: 500 }
    );
  }
};
