import { Resend } from 'resend';
import { NextResponse } from 'next/server';
import { isEmail, isPhone, topicByKey } from '../../../src/lib/contactTopics';

// Intake for the project form (ProjectForm.jsx) and the chat bubble (ContactBubble.jsx).
// Needs a name plus an email address or a phone number.

const hits = new Map();
function limited(ip, max = 6) {
    const now = Date.now();
    const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000);
    recent.push(now);
    if (hits.size > 5000) hits.clear();
    hits.set(ip, recent);
    return recent.length > max;
}

const text = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const line = (v, max) => text(v, max).replace(/[\r\n\t]+/g, ' ');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fail = (error, status) => NextResponse.json({ error }, { status });

export async function POST(request) {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 'x';
    if (limited(ip)) return fail('Zu viele Anfragen. Bitte versuchen Sie es in einer Minute erneut.', 429);

    let body;
    try {
        body = await request.json();
    } catch {
        return fail('Ungültige Anfrage.', 400);
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) return fail('Ungültige Anfrage.', 400);
    if (body.hp) return NextResponse.json({ success: true }); // honeypot

    const name = line(body.name, 120);
    const email = line(body.email, 200);
    const phone = line(body.phone, 60);
    const website = line(body.website, 300);
    const message = text(body.message, 5000);
    const topic = topicByKey(body.thema);

    if (!name) return fail('Bitte geben Sie Ihren Namen an.', 400);
    if (email && !isEmail(email)) return fail('Bitte prüfen Sie die E-Mail-Adresse.', 400);
    if (phone && !isPhone(phone)) return fail('Bitte prüfen Sie die Telefonnummer.', 400);
    if (!email && !phone) return fail('Bitte geben Sie eine E-Mail-Adresse oder eine Telefonnummer an.', 400);

    const rows = [['Name', name]];
    if (topic) rows.push(['Thema', topic.label]);
    if (email) rows.push(['E-Mail', email]);
    if (phone) rows.push(['Telefon', phone]);
    if (website) rows.push(['Website', website]);
    const details = body.details && typeof body.details === 'object' ? body.details : {};
    for (const f of topic?.fields || []) {
        if (f.name === 'website') continue;
        const value = line(details[f.name], 500);
        if (value && (f.type !== 'choice' || f.options.includes(value))) rows.push([f.label, value]);
    }
    if (message) rows.push(['Nachricht', message]);

    const cell = 'padding:8px 12px;border-bottom:1px solid #eee;vertical-align:top;';
    try {
        const resend = new Resend(process.env.RESEND_API_KEY);
        // Resend reports most failures in `error` instead of throwing.
        const { error } = await resend.emails.send({
            from: 'webseite.hamburg Kontaktformular <hallo@webseite.hamburg>',
            to: 'vadim.shchepin.it@gmail.com',
            ...(email ? { replyTo: email } : {}),
            subject: `Neue Anfrage von ${name}${topic ? `: ${topic.label}` : ''}`,
            html: `<h2>Neue Anfrage über webseite.hamburg</h2><table style="border-collapse:collapse;width:100%;max-width:600px;">${rows
                .map(([k, v]) => `<tr><td style="${cell}font-weight:bold;">${esc(k)}</td><td style="${cell}">${esc(v).replace(/\n/g, '<br>')}</td></tr>`)
                .join('')}</table>`,
        });
        if (error) throw new Error(`${error.name}: ${error.message}`);
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('contact: resend failed', error);
        return fail('E-Mail konnte nicht gesendet werden.', 500);
    }
}
