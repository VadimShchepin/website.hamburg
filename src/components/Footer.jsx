import React from 'react';
import Link from 'next/link';
import { SOCIAL_LINKS } from '../lib/schema';
import ContactBubble from './ContactBubble';

export default function Footer() {
    // The chat bubble lives here because the footer renders on every page.
    return (
        <>
        <footer className="site-footer">
            <div className="container footer-grid">
                <div className="footer-brand">
                    <img src="/logo_red_transparent.webp" alt="webseite.hamburg Logo" width="80" height="75" />
                    <p className="mt-2" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                        Webdesign, Softwareentwicklung und KI-Integration aus Hamburg. Dazu SEO und Google Ads.
                    </p>
                    <p className="mt-2" style={{ fontSize: '0.8rem' }}>
                        <a href="https://aiseo.hamburg/" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.45)' }}>
                            Auch erreichbar unter aiseo.hamburg
                        </a>
                    </p>
                </div>
                <div className="footer-links">
                    <h4>Leistungen</h4>
                    <Link href="/leistungen/webdesign">Webdesign & Entwicklung</Link>
                    <Link href="/leistungen/seo">SEO für lokale Unternehmen</Link>
                    <Link href="/leistungen/ai-seo">AI SEO</Link>
                    <Link href="/leistungen/conversion-optimierung">Conversion-Optimierung</Link>
                    <Link href="/leistungen/google-ads">Google Ads Management</Link>
                    <Link href="/leistungen/chatgpt-ads">ChatGPT Ads</Link>
                    <Link href="/leistungen/website-audit">Website-Audit</Link>
                    <Link href="/website-check">Kostenloser Website-Check</Link>
                    <Link href="/leistungen/website-erstellen-lassen">Website erstellen lassen</Link>
                </div>
                <div className="footer-links">
                    <h4>KI &amp; Software</h4>
                    <Link href="/website-per-chat-verwalten">Website per ChatGPT verwalten</Link>
                    <Link href="/leistungen/ki-integration">KI-Integration</Link>
                    <Link href="/leistungen/prozessautomatisierung">Prozessautomatisierung</Link>
                    <Link href="/leistungen/softwareentwicklung">Softwareentwicklung</Link>
                    <Link href="/leistungen/api-integration">Schnittstellen</Link>
                    <Link href="/leistungen/mcp-server">MCP-Server</Link>
                    <Link href="/leistungen/wordpress-chatgpt">WordPress mit ChatGPT</Link>
                    <Link href="/leistungen/ki-fuer-handwerker">KI für Handwerker</Link>
                </div>
                <div className="footer-links">
                    <h4>Branchen</h4>
                    <Link href="/leistungen/webdesign-handwerker">Handwerker</Link>
                    <Link href="/leistungen/webdesign-aerzte">Arztpraxen</Link>
                    <Link href="/leistungen/webdesign-anwaelte">Anwälte &amp; Kanzleien</Link>
                    <Link href="/leistungen/webdesign-steuerberater">Steuerberater</Link>
                    <Link href="/leistungen/webdesign-gastronomie">Restaurants &amp; Cafés</Link>
                    <Link href="/leistungen/webdesign-hotels">Hotels</Link>
                    <Link href="/leistungen/webdesign-immobilienmakler">Immobilienmakler</Link>
                </div>
                <div className="footer-links">
                    <h4>Unternehmen</h4>
                    <Link href="/ueber-uns">Über uns</Link>
                    <Link href="/wissen">Wissen</Link>
                    <Link href="/referenzen">Referenzen</Link>
                    <Link href="/partner">Partner werden</Link>
                    <Link href="/kontakt">Kontakt</Link>
                    <Link href="/faq">FAQ</Link>
                    <a href="mailto:hallo@webseite.hamburg" data-umami-event="email-click" data-umami-event-location="footer">hallo@webseite.hamburg</a>
                    <a href="tel:+4917632194754" data-umami-event="phone-call" data-umami-event-location="footer">0176 / 321 94 754</a>
                    <div className="footer-social">
                        {SOCIAL_LINKS.map((link) => (
                            <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.name} className="footer-social-link">
                                {link.name === 'Google Business' ? (
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                                    </svg>
                                ) : (
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                        <path d={link.icon} />
                                    </svg>
                                )}
                            </a>
                        ))}
                    </div>
                    <div className="footer-legal">
                        <Link href="/impressum">Impressum</Link>
                        <Link href="/datenschutz">Datenschutz</Link>
                    </div>
                </div>
            </div>
            <div className="container footer-bottom">
                <p>&copy; {(new Date()).getFullYear()} webseite.hamburg. Alle Rechte vorbehalten.</p>
            </div>
        </footer>
        <ContactBubble />
        </>
    );
}
