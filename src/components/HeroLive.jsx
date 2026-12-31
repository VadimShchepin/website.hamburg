import Link from 'next/link';
import '../styles/hero-live.css';
import { Clip } from './chatcms/HomeWork';

// Real material for service heroes: a recording of a client site, a chart from a case
// study, or a working form. No drawn illustrations.
export function HeroClip({ name, label, href, client, text }) {
    const ext = href.startsWith('http');
    const L = ext ? 'a' : Link;
    return (
        <figure className="hl">
            <Clip src={`/referenzen/home/clips/${name}.mp4`} poster={`/referenzen/home/clips/${name}.webp`} w={1280} h={720} label={label} eager />
            <figcaption><L href={href} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{client}</L>, {text}</figcaption>
        </figure>
    );
}

export function HeroChart({ slug, title, alt, source, href, client }) {
    return (
        <figure className="hl hl-panel">
            <p className="hl-title">{title}</p>
            <img src={`/referenzen/charts/${slug}-mobil.svg`} alt={alt} width="380" height="320" />
            <figcaption>{source} <Link href={href}>Case Study {client}</Link></figcaption>
        </figure>
    );
}

export function HeroCheck() {
    return (
        <form className="hl hl-panel" action="/website-check" method="get" data-umami-event="audit-hero-check">
            <p className="hl-title">Erster Blick in rund einer Minute</p>
            <label>Adresse Ihrer Website<input name="website" inputMode="url" autoComplete="url" placeholder="ihre-website.de" required /></label>
            <button type="submit" className="vx-btn vx-btn-dark">Website prüfen</button>
            <p className="hl-note">Geprüft werden Antwortzeit, Komprimierung und SEO-Grundlagen der Startseite. Ohne Anmeldung und ohne E-Mail-Adresse.</p>
        </form>
    );
}

