import { NextResponse } from 'next/server';
import { NEEDS } from '@/lib/contact';
import { contactHtml, contactText } from '@/lib/contact-email';
import { GENERAL_INFO } from '@/lib/data';

// Best-effort limit per address. Serverless instances do not share memory,
// so the honeypot and the timing check below do most of the work.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

const oneLine = (value: unknown, max: number) =>
    typeof value === 'string' ? value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, max) : '';

const reply = (status: number, error?: string) =>
    NextResponse.json(error ? { ok: false, error } : { ok: true }, { status });

export async function POST(request: Request) {
    // only the site's own form may post here
    const origin = request.headers.get('origin');
    const host = request.headers.get('host');
    if (!origin || !host || new URL(origin).host !== host) return reply(403, 'forbidden');

    if (Number(request.headers.get('content-length')) > 20_000) return reply(413, 'too_large');

    let body: Record<string, unknown>;
    try {
        const parsed = await request.json();
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error();
        body = parsed;
    } catch {
        return reply(400, 'invalid');
    }

    // Bots fill the hidden field or submit faster than a person can type: answer "ok" and send nothing.
    if (body.company_site || !(Number(body.elapsed) > 2500)) return reply(200);

    const name = oneLine(body.name, 80);
    const email = oneLine(body.email, 120);
    const need = NEEDS.find((option) => option === body.need) ?? '';
    const message = typeof body.message === 'string' ? body.message.trim().slice(0, 4000) : '';

    if (!name || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) || message.length < 10) {
        return reply(400, 'invalid');
    }

    const ip = (request.headers.get('x-forwarded-for') ?? 'unknown').split(',')[0].trim();
    const now = Date.now();
    const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
    if (recent.length >= MAX_PER_WINDOW) return reply(429, 'too_many');
    hits.set(ip, [...recent, now]);

    const key = process.env.RESEND_API_KEY;
    if (!key) return reply(503, 'not_configured');

    const sent = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
            from: process.env.CONTACT_FROM ?? 'Portfolio <onboarding@resend.dev>',
            to: process.env.CONTACT_TO ?? GENERAL_INFO.email,
            reply_to: email,
            subject: `Portfolio: ${need || 'message'} from ${name}`,
            // designed version plus a plain one; visitor text is escaped in the HTML
            html: contactHtml({ name, email, need, message }),
            text: contactText({ name, email, need, message }),
        }),
    }).catch(() => null);

    if (!sent?.ok) return reply(502, 'send_failed');
    return reply(200);
}
