import { NextResponse } from 'next/server';
import { site } from '@/lib/site';

export const runtime = 'nodejs';

/**
 * Booking requests land here and go out on every channel that is configured:
 *
 *   RESEND_API_KEY + LEAD_FROM_ADDRESS   email to LEAD_TO_ADDRESS (default sales4@hth.com.vn)
 *   TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID  a message in the dispatch group
 *   LEAD_WEBHOOK_URL                      JSON POST (Google Sheets script, Zapier, Make, n8n…)
 *
 * `delivered` is true when at least one channel accepted the request. With none
 * configured the booking module falls back to pre-filled Zalo, WhatsApp and
 * mail links, so a lead is never silently swallowed.
 */

const MAX_MESSAGE = 4000;
const MAX_FIELD = 300;

/** Bots fill hidden fields and submit within a second of page load. */
const MIN_FILL_MS = 2500;

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 6;

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 2000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function text(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function cleanFields(value: unknown): Record<string, string> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const out: Record<string, string> = {};
  for (const [key, raw] of Object.entries(value as Record<string, unknown>).slice(0, 30)) {
    if (/^[a-zA-Z][a-zA-Z0-9_]{0,40}$/.test(key)) {
      const v = typeof raw === 'number' || typeof raw === 'boolean' ? String(raw) : text(raw, MAX_FIELD);
      if (v) out[key] = v;
    }
  }
  return out;
}

type Channel = () => Promise<void>;

/**
 * When TELEGRAM_CHAT_ID is wrong, list the chats the bot has recently seen so
 * the right id can be read from the runtime log. Ids and titles only; the
 * token never leaves the server.
 */
async function logKnownChats(botToken: string, configured: string) {
  try {
    const r = await fetch(`https://api.telegram.org/bot${botToken}/getUpdates?limit=50`, { signal: AbortSignal.timeout(5000) });
    const data = (await r.json()) as { result?: { message?: { chat?: { id: number; type: string; title?: string; first_name?: string } }; my_chat_member?: { chat?: { id: number; type: string; title?: string } } }[] };
    const seen = new Map<number, string>();
    for (const u of data.result ?? []) {
      for (const c of [u.message?.chat, u.my_chat_member?.chat]) {
        if (c) seen.set(c.id, `${c.type} "${('title' in c && c.title) || ('first_name' in c && c.first_name) || ''}"`);
      }
    }
    console.error(
      `[lead] TELEGRAM_CHAT_ID (${configured.length} chars, starts "${configured.slice(0, 4)}") not found. Chats the bot has seen:`,
      [...seen].map(([id, label]) => `${id} = ${label}`).join(' | ') || 'none (send the bot a message first)',
    );
  } catch (e) {
    console.error('[lead] could not list chats', e);
  }
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * The dispatch desk reads leads on a phone, so the Telegram message is laid
 * out for that: who and how to call first, then the trip, bold labels, the
 * phone number as a tap-to-call link. Falls back to the plain message when the
 * structured fields are missing.
 */
function languageLine(code: string) {
  const names: Record<string, string> = {
    vi: 'Tiếng Việt', en: 'Tiếng Anh', ko: 'Tiếng Hàn', zh: 'Tiếng Trung giản thể',
    ja: 'Tiếng Nhật', ru: 'Tiếng Nga', th: 'Tiếng Thái',
  };
  const locale = Object.hasOwn(names, code) ? code : 'vi';
  return 'Ngôn ngữ khách: ' + names[locale] + ' (' + locale + ')';
}

function telegramHtml(message: string, f: Record<string, string>): string {
  if (!f.name && !f.phone) return esc(message);
  const row = (label: string, value?: string) => (value ? `<b>${label}:</b> ${esc(value)}` : null);
  const dmy = (iso?: string) => {
    const m = iso?.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? `${m[3]}/${m[2]}/${m[1]}` : iso;
  };
  const digits = (f.phone ?? '').replace(/[^\d+]/g, '');
  // Telegram makes a bare phone number tappable itself; tel: links are not accepted.
  const phone = digits ? `<code>${esc(digits)}</code>` : '';
  const when = [dmy(f.date), f.time].filter(Boolean).join(' ');
  const zalo = digits ? `<a href="https://zalo.me/${esc(digits.replace(/^\+84/, '0'))}">Zalo</a>` : '';
  return [
    '🚘 <b>YÊU CẦU ĐẶT XE MỚI</b>',
    languageLine(f.locale),
    '',
    row('Khách', f.name),
    phone ? `<b>Điện thoại:</b> ${phone}${zalo ? ` · ${zalo}` : ''}` : null,
    '',
    row('Dịch vụ', f.service),
    row('Điểm đón', f.pickup),
    row('Điểm đến', f.dropoff),
    row('Ngày giờ đón', when),
    row('Ngày về', dmy(f.returnDate)),
    row('Số khách', [f.passengers, f.trip].filter(Boolean).join(' · ')),
    row('Dòng xe', f.vehicle),
    row('Giá tạm tính', f.estimate),
    f.note ? '' : null,
    f.note ? `<b>Ghi chú:</b> ${esc(f.note)}` : null,
    '',
    `<i>Gửi từ ${esc(f.page || '/')} · đồng ý xử lý dữ liệu ${esc(f.consentAt || '')}</i>`,
  ]
    .filter((line): line is string => line !== null)
    .join('\n')
    .slice(0, 4000);
}

function channels(summary: string, message: string, fields: Record<string, string>): Channel[] {
  const list: Channel[] = [];

  const apiKey = process.env.RESEND_API_KEY;
  const sender = process.env.LEAD_FROM_ADDRESS;
  if (apiKey && sender) {
    list.push(async () => {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: sender,
          to: [process.env.LEAD_TO_ADDRESS || site.email],
          subject: `Đặt xe: ${summary}`,
          text: message,
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) throw new Error(`resend ${response.status}: ${await response.text()}`);
    });
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  // Pasted values often carry spaces or quotes; Telegram then answers "chat not found".
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim().replace(/^["']|["']$/g, '');
  if (botToken && chatId) {
    list.push(async () => {
      const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: telegramHtml(message, fields),
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) {
        const detail = await response.text();
        if (/chat not found/i.test(detail)) await logKnownChats(botToken, chatId);
        throw new Error(`telegram ${response.status}: ${detail}`);
      }
    });
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    list.push(async () => {
      const response = await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ receivedAt: new Date().toISOString(), summary, message, ...fields }),
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) throw new Error(`webhook ${response.status}`);
    });
  }

  return list;
}

export async function POST(request: Request) {
  // Same-origin only. Browsers always send Origin on a cross-site POST.
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return NextResponse.json({ delivered: false, error: 'forbidden' }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ delivered: false, error: 'forbidden' }, { status: 403 });
    }
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ delivered: false, error: 'bad-request' }, { status: 400 });
  }

  const summary = text(body.summary, 400);
  const message = text(body.message, MAX_MESSAGE);
  const fields = cleanFields(body.fields);

  if (!summary || !message) {
    return NextResponse.json({ delivered: false, error: 'bad-request' }, { status: 400 });
  }

  // Spam: answer as if accepted so the bot learns nothing, but send nothing.
  const elapsed = typeof body.elapsed === 'number' ? body.elapsed : Infinity;
  if (text(body.company, 200) || elapsed < MIN_FILL_MS) {
    console.warn('[lead] dropped as spam');
    return NextResponse.json({ delivered: true });
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (limited(ip)) {
    return NextResponse.json({ delivered: false, reason: 'rate-limited' }, { status: 429 });
  }

  const configured = channels(summary, message + '\n' + languageLine(fields.locale), fields);
  if (configured.length === 0) {
    console.warn('[lead] no delivery channel configured, falling back to direct messaging');
    return NextResponse.json({ delivered: false, reason: 'not-configured' });
  }

  const results = await Promise.allSettled(configured.map((send) => send()));
  results.forEach((result) => {
    if (result.status === 'rejected') console.error('[lead] channel failed', result.reason);
  });

  const delivered = results.some((result) => result.status === 'fulfilled');
  return NextResponse.json(delivered ? { delivered: true } : { delivered: false, reason: 'provider-error' });
}
