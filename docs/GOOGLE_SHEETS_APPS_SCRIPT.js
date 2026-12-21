/**
 * Google Apps Script — Agência SCLM (Leads -> Google Sheets + E-mail em Português)
 *
 * Como instalar (2 minutos):
 * 1. Abra a planilha "DB geral" no Google Sheets:
 *    https://docs.google.com/spreadsheets/d/16osMcZ_5qQYMFjxXHr0Dgqvf_LXCFupouazk7W-F21w/edit
 * 2. Vá em: Extensões -> Apps Script
 * 3. Apague o código padrão e cole todo este arquivo.
 * 4. Clique em "Salvar" (ícone de disquete).
 * 5. Clique em "Implantar" -> "Nova implantação".
 *    - Tipo: "App da Web"
 *    - Executar como: "Eu" (sua conta Google)
 *    - Quem pode acessar: "Qualquer pessoa"
 * 6. Autorize as permissões (Sheets + envio de e-mail) e copie a "URL do app da Web".
 * 7. No Cloudflare Pages -> Settings -> Environment variables, crie:
 *    LEADS_WEBHOOK_URL = <URL do app da Web copiada>
 *    (e faça um novo deploy).
 */

const SPREADSHEET_ID = '16osMcZ_5qQYMFjxXHr0Dgqvf_LXCFupouazk7W-F21w';
const LEADS_SHEET_NAME = 'Leads';
const NOTIFY_EMAILS = ['lompardiab2@gmail.com', 'jps.scala@gmail.com'];

const SERVICE_LABELS = {
  'pack-combinado': 'Pacote Completo (Site + Anúncios)',
  'criacao-de-sites': 'Criação de Site',
  'trafego-pago': 'Anúncios Pagos',
  outro: 'Ainda está avaliando',
};

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    // Honeypot anti-spam
    if (data.website && String(data.website).trim() !== '') {
      return jsonResponse({ ok: true });
    }

    const name = String(data.name || '').trim();
    const phone = String(data.phone || '').trim();
    const email = String(data.email || '').trim();
    const serviceKey = String(data.service || 'outro').trim();
    const serviceLabel = SERVICE_LABELS[serviceKey] || serviceKey;
    const message = String(data.message || '').trim();
    const source = String(data.source || 'Site Agência SCLM').trim();

    if (!name || !phone) {
      return jsonResponse({ ok: false, error: 'Nome e telefone são obrigatórios.' });
    }

    const now = Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'dd/MM/yyyy HH:mm');

    // 1. Grava o lead na aba "Leads"
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = ss.getSheetByName(LEADS_SHEET_NAME);
    if (!sheet) {
      throw new Error('Aba "Leads" não encontrada na planilha.');
    }

    sheet.appendRow([
      now,
      name,
      phone,
      email || 'Não informado',
      serviceLabel,
      message || 'Sem mensagem adicional',
      source,
      'Novo',
      '',
      '',
    ]);

    // 2. Envia e-mail em português com mini resumo para Benicio e Scala
    const subject = `[Novo Lead — Agência SCLM] ${name} (${serviceLabel})`;

    const plainBody = [
      'Olá! Chegou um novo pedido de contato pelo site da Agência SCLM.',
      '',
      `Data/Hora: ${now}`,
      `Nome: ${name}`,
      `WhatsApp / Telefone: ${phone}`,
      `E-mail: ${email || 'Não informado'}`,
      `Interesse: ${serviceLabel}`,
      `Mensagem: ${message || 'Não informada'}`,
      '',
      `Abrir planilha de Leads: https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/edit#gid=0`,
    ].join('\n');

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 560px; color: #242E20; background: #F8F4E6; padding: 24px; border-radius: 12px;">
        <p style="margin: 0 0 6px; font-size: 11px; font-weight: bold; letter-spacing: 0.14em; color: #55682D; text-transform: uppercase;">
          AGÊNCIA SCLM · NOVO LEAD
        </p>
        <h2 style="margin: 0 0 16px; font-family: Georgia, serif; font-style: italic; font-weight: normal; font-size: 26px; color: #242E20;">
          Novo pedido de contato recebido
        </h2>
        <div style="background: #FFFFFF; border: 1px solid rgba(36,46,32,0.12); border-radius: 10px; padding: 16px;">
          <p style="margin: 0 0 8px;"><strong>Nome:</strong> ${escapeHtml(name)}</p>
          <p style="margin: 0 0 8px;"><strong>WhatsApp / Telefone:</strong> ${escapeHtml(phone)}</p>
          <p style="margin: 0 0 8px;"><strong>E-mail:</strong> ${escapeHtml(email || 'Não informado')}</p>
          <p style="margin: 0 0 8px;"><strong>Serviço de interesse:</strong> ${escapeHtml(serviceLabel)}</p>
          <p style="margin: 0 0 8px;"><strong>Mensagem:</strong> ${escapeHtml(message || 'Não informada')}</p>
          <p style="margin: 0; font-size: 12px; color: #525B4E;"><strong>Recebido em:</strong> ${now} (Horário de Brasília)</p>
        </div>
        <p style="margin: 18px 0 0;">
          <a href="https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/edit#gid=0"
             style="display: inline-block; background: #242E20; color: #F8F4E6; text-decoration: none; font-weight: bold; font-size: 13px; padding: 10px 18px; border-radius: 999px;">
            Abrir planilha de Leads →
          </a>
        </p>
      </div>
    `;

    MailApp.sendEmail({
      to: NOTIFY_EMAILS.join(','),
      subject: subject,
      body: plainBody,
      htmlBody: htmlBody,
      name: 'Agência SCLM — Site',
    });

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
