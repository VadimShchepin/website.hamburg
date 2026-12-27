import dns from 'node:dns/promises';
import net from 'node:net';
import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Quick CMS check for the lead form (GET) and lead intake (POST).
// With WHATCMS_API_KEY set, WhatCMS answers; otherwise the page HTML is fingerprinted.
// Leads go to LEAD_NOTIFY_EMAIL (set it in Vercel and .env, same recipient as the contact form).

export const runtime = 'nodejs';

const hits = new Map();
function limited(ip, max = 12) {
    const now = Date.now();
    const arr = (hits.get(ip) || []).filter((t) => now - t < 60_000);
    arr.push(now);
    hits.set(ip, arr);
    return arr.length > max;
}

function privateIp(ip) {
    if (net.isIPv6(ip)) return ip === '::1' || /^(fc|fd|fe80)/i.test(ip) || ip.startsWith('::ffff:');
    const [a, b] = ip.split('.').map(Number);
    return a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127);
}

async function safeHost(host) {
    if (!host || host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal')) return false;
    if (net.isIP(host)) return !privateIp(host);
    try {
        const addrs = await dns.lookup(host, { all: true });
        return addrs.length > 0 && addrs.every((a) => !privateIp(a.address));
    } catch {
        return false;
    }
}

function normalize(raw) {
    let v = String(raw || '').trim().slice(0, 300);
    if (!/^https?:\/\//i.test(v)) v = `https://${v}`;
    try {
        const u = new URL(v);
        if (!['http:', 'https:'].includes(u.protocol)) return null;
        return u;
    } catch {
        return null;
    }
}

async function fetchHtml(u) {
    let url = u;
    for (let i = 0; i < 4; i++) {
        if (!(await safeHost(url.hostname))) return null;
        const res = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(6000), headers: { 'user-agent': 'webseite.hamburg-ki-check/1.0', accept: 'text/html' } });
        if (res.status >= 300 && res.status < 400 && res.headers.get('location')) {
            url = new URL(res.headers.get('location'), url);
            continue;
        }
        const text = (await res.text()).slice(0, 400_000);
        return { html: text, headers: res.headers };
    }
    return null;
}

const SIGNS = [
    ['WooCommerce', (h) => /wp-content\/plugins\/woocommerce|class="[^"]*woocommerce|wc-ajax=/i.test(h)],
    ['WordPress', (h, hd) => /wp-content|wp-includes|content="WordPress/i.test(h) || /wp-json/i.test(hd.get('link') || '')],
    ['Shopify', (h) => /cdn\.shopify\.com|Shopify\.theme/i.test(h)],
    ['Shopware', (h) => /content="Shopware|\/bundles\/storefront|shopware-storefront/i.test(h)],
    ['Wix', (h) => /static\.parastorage\.com|wixstatic/i.test(h)],
    ['Squarespace', (h) => /static1\.squarespace\.com|content="Squarespace/i.test(h)],
    ['Jimdo', (h) => /jimdo(cdn|static)|content="Jimdo/i.test(h)],
    ['TYPO3', (h) => /content="TYPO3|typo3temp\//i.test(h)],
    ['Joomla', (h) => /content="Joomla/i.test(h)],
    ['Webflow', (h) => /data-wf-(page|site)|assets\.website-files\.com/i.test(h)],
    ['Next.js', (h) => /_next\/static|__NEXT_DATA__/i.test(h)],
];

const MSG = {
    WordPress: 'WordPress erkannt. Dafür gibt es gute Schnittstellen, eine Anbindung ist in der Regel gut machbar.',
    WooCommerce: 'WooCommerce erkannt. Produkte und Angebote lassen sich sehr gut über den Chat pflegen.',
    Shopify: 'Shopify erkannt. Produkte, Sammlungen und Texte lassen sich anbinden.',
    Shopware: 'Shopware erkannt. Das geht über deren Schnittstelle, der Umfang wird in der Einschätzung geklärt.',
    'Next.js': 'Eine Next.js-Website erkannt. Hier kann ich die Anbindung direkt passend bauen.',
};

function result(label) {
    if (!label) return { cms: null, label: '', message: 'Das System konnte ich von außen nicht sicher erkennen. Das ist kein Problem, ich schaue es mir in der Einschätzung genauer an.' };
    return { cms: label, label, message: MSG[label] || `${label} erkannt. Ob und wie sich das anbinden lässt, prüfe ich in der Einschätzung.` };
}

async function viaWhatCms(host) {
    const key = process.env.WHATCMS_API_KEY;
    if (!key) return undefined;
    try {
        const r = await fetch(`https://whatcms.org/API/Tech?key=${encodeURIComponent(key)}&url=${encodeURIComponent(host)}`, { signal: AbortSignal.timeout(7000) });
        const j = await r.json();
        const cms = (j.results || []).find((x) => (x.categories || []).includes('CMS') || (x.categories || []).includes('Ecommerce'));
        return cms ? cms.name : null;
    } catch {
        return undefined;
    }
}

export async function GET(request) {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 'x';
    if (limited(ip)) return NextResponse.json(result(null), { status: 429 });
    const u = normalize(new URL(request.url).searchParams.get('url'));
    if (!u || !(await safeHost(u.hostname))) return NextResponse.json({ cms: null, label: '', message: 'Diese Adresse konnte ich nicht erreichen. Bitte prüfen Sie die Schreibweise.' });

    const viaApi = await viaWhatCms(u.hostname);
    if (viaApi !== undefined) return NextResponse.json(result(viaApi));

    try {
        const page = await fetchHtml(u);
        if (!page) return NextResponse.json(result(null));
        const found = SIGNS.find(([, test]) => test(page.html, page.headers));
        return NextResponse.json(result(found ? found[0] : null));
    } catch {
        return NextResponse.json(result(null));
    }
}

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function POST(request) {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 'x';
    if (limited(ip, 5)) return NextResponse.json({ error: 'Zu viele Anfragen.' }, { status: 429 });
    let b;
    try {
        b = await request.json();
    } catch {
        return NextResponse.json({ error: 'Ungültige Anfrage.' }, { status: 400 });
    }
    if (b.hp) return NextResponse.json({ success: true }); // honeypot
    const email = String(b.email || '').trim().slice(0, 200);
    const website = String(b.website || '').trim().slice(0, 300);
    const tasks = String(b.tasks || '').trim().slice(0, 2000);
    if (!/^\S+@\S+\.\S+$/.test(email) || !website || !tasks) return NextResponse.json({ error: 'Angaben unvollständig.' }, { status: 400 });

    const to = process.env.LEAD_NOTIFY_EMAIL;
    if (!to) {
        console.error('ki-check: LEAD_NOTIFY_EMAIL is not set');
        return NextResponse.json({ error: 'Nicht konfiguriert.' }, { status: 500 });
    }

    const row = (k, v) => `<tr><td style="padding:8px 12px;font-weight:bold;border-bottom:1px solid #eee;">${k}</td><td style="padding:8px 12px;border-bottom:1px solid #eee;">${v}</td></tr>`;
    try {
        const resend = new Resend(process.env.RESEND_API_KEY);
        const { error } = await resend.emails.send({
            from: 'webseite.hamburg KI-Check <hallo@webseite.hamburg>',
            to,
            replyTo: email,
            subject: `KI-Check: ${website}`,
            html: `<h2>Neue Anfrage: Website per Chat verwalten</h2><table style="border-collapse:collapse;width:100%;max-width:560px;">
                ${row('Website', esc(website))}${row('Erkanntes System', esc(b.cms || 'nicht erkannt'))}${row('Assistent', esc(b.llm))}
                ${row('Aufgaben', esc(tasks).replace(/\n/g, '<br>'))}${row('E-Mail', esc(email))}${row('Telefon', esc(b.phone || '-'))}</table>`,
        });
        if (error) throw new Error(`${error.name}: ${error.message}`);
        return NextResponse.json({ success: true });
    } catch (e) {
        console.error('ki-check resend error', e);
        return NextResponse.json({ error: 'E-Mail konnte nicht gesendet werden.' }, { status: 500 });
    }
}
