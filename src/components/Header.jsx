'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import SantaHat from './SantaHat';

const PHONE_ICON = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
);

const MENU = [
    { label: 'Webdesign', links: [
        ['/leistungen/webdesign', 'Websites'],
        ['/leistungen/e-commerce-entwicklung', 'Onlineshops'],
        ['/leistungen/website-audit', 'Website-Audit'],
        ['/leistungen', 'Alle Leistungen und Preise'],
    ] },
    { label: 'KI & Software', links: [
        ['/website-per-chat-verwalten', 'Website per ChatGPT'],
        ['/leistungen/ki-integration', 'KI-Integration'],
        ['/leistungen/prozessautomatisierung', 'Automatisierung'],
        ['/leistungen/softwareentwicklung', 'Softwareentwicklung'],
    ] },
    { label: 'Marketing', links: [
        ['/leistungen/seo', 'SEO'],
        ['/leistungen/ai-seo', 'AI SEO'],
        ['/leistungen/google-ads', 'Google Ads'],
    ] },
    { label: 'Projekte', links: [
        ['/referenzen', 'Alle Referenzen'],
        ['/referenzen/angebote-per-sprache', 'Demo: Angebote per Sprache'],
        ['/referenzen/website-per-chat', 'Pilot: Website per Chat'],
    ] },
    { label: 'Über mich', links: [
        ['/ueber-uns', 'Vadim Shchepin'],
        ['/wissen', 'Wissen'],
        ['/partner', 'Partner werden'],
    ] },
];

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [openGroup, setOpenGroup] = useState(null);
    const [scrolled, setScrolled] = useState(false);
    const location = usePathname();
    const header = useRef(null);
    const burger = useRef(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const closeMenu = () => { setMenuOpen(false); setOpenGroup(null); };
    useEffect(closeMenu, [location]);

    useEffect(() => {
        if (openGroup === null && !menuOpen) return undefined;
        const onKey = (e) => {
            if (e.key !== 'Escape') return;
            const button = header.current?.querySelector('.nav-top[aria-expanded="true"]');
            closeMenu();
            (menuOpen ? burger.current : button)?.focus();
        };
        const onDown = (e) => { if (!header.current?.contains(e.target)) setOpenGroup(null); };
        document.addEventListener('keydown', onKey);
        document.addEventListener('pointerdown', onDown);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.removeEventListener('pointerdown', onDown);
        };
    }, [openGroup, menuOpen]);

    // Drawer open: keep keyboard focus inside it. Leaving the drawer width closes it.
    useEffect(() => {
        if (!menuOpen) return undefined;
        const behind = document.querySelectorAll('body main, .site-footer, .contact-bubble, .header-vx .logo, .header-phone-mobile');
        behind.forEach((el) => { el.inert = true; });
        const wide = window.matchMedia('(min-width: 1081px)');
        wide.addEventListener('change', closeMenu);
        return () => {
            behind.forEach((el) => { el.inert = false; });
            wide.removeEventListener('change', closeMenu);
        };
    }, [menuOpen]);

    // Desktop: hover opens a group, so a mouse click must not close it again.
    const hover = (e) => e.pointerType === 'mouse' && !menuOpen;
    const onTop = (e, i) => {
        const byMouse = e.detail > 0 && !menuOpen && window.matchMedia('(hover: hover)').matches;
        setOpenGroup(openGroup === i && !byMouse ? null : i);
    };

    return (
        <header ref={header} className={`site-header header-vx${scrolled ? ' header-scrolled' : ''}`}>
            <div className="container header-container">
                <Link href="/" className="logo" aria-label="webseite.hamburg Startseite">
                    <img src="/logo_blue_transparent.webp" alt="webseite.hamburg Logo" width="100" height="93" />
                    <SantaHat />
                    <span className="logo-name" aria-hidden="true">webseite.hamburg</span>
                </Link>

                <a href="tel:+4917632194754" className="header-phone-mobile" aria-label="Anrufen: 0176 321 94 754" data-umami-event="phone-call" data-umami-event-location="header-mobile">
                    {PHONE_ICON}
                </a>

                <button
                    ref={burger}
                    type="button"
                    className={`hamburger${menuOpen ? ' is-active' : ''}`}
                    onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
                    aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
                    aria-expanded={menuOpen}
                    aria-controls="main-nav"
                >
                    <span className="hamburger-line" />
                    <span className="hamburger-line" />
                    <span className="hamburger-line" />
                </button>

                <nav id="main-nav" aria-label="Hauptmenü" className={`main-nav${menuOpen ? ' nav-open' : ''}`}>
                    {MENU.map((g, i) => (
                        <div
                            key={g.label}
                            className={`nav-group${openGroup === i ? ' is-open' : ''}`}
                            onPointerEnter={(e) => hover(e) && setOpenGroup(i)}
                            onPointerLeave={(e) => hover(e) && setOpenGroup(null)}
                            onBlur={(e) => { if (!menuOpen && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpenGroup((o) => (o === i ? null : o)); }}
                        >
                            <button type="button" className="nav-top" aria-expanded={openGroup === i} aria-controls={`nav-${i}`} onClick={(e) => onTop(e, i)}>
                                {g.label}
                                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 3.5l3 3 3-3" /></svg>
                            </button>
                            <div id={`nav-${i}`} className="nav-panel">
                                <div>
                                    {g.links.map(([href, label]) => (
                                        <Link key={href} href={href} onClick={closeMenu} aria-current={location === href ? 'page' : undefined} data-umami-event="nav-click" data-umami-event-target={href}>{label}</Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                    <a href="tel:+4917632194754" className="header-phone" data-umami-event="phone-call" data-umami-event-location="header">
                        {PHONE_ICON}
                        0176 321 94 754
                    </a>
                    <Link href="/kontakt" className="button button-sm" onClick={closeMenu} data-umami-event="cta-click" data-umami-event-location="header">Projekt anfragen</Link>
                </nav>
            </div>

            {menuOpen && <div className="nav-overlay" onClick={closeMenu} />}
        </header>
    );
}
