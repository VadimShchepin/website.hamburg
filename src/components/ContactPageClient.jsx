import '../styles/chatcms.css';
import '../styles/software.css';
import Image from 'next/image';
import Link from 'next/link';
import { Geist } from 'next/font/google';
import ProjectForm from './chatcms/ProjectForm';

const sans = Geist({ subsets: ['latin'], variable: '--cp-sans', display: 'swap' });

export default function ContactPage() {
    return (
        <div className={`cc cp vx hp sw ${sans.variable}`}>
            <section className="rf-hero">
                <div className="container">
                    <h1>Was möchten Sie umsetzen?</h1>
                    <p className="cc-lead">Wählen Sie ein Thema und beschreiben Sie kurz, worum es geht. Ich antworte innerhalb von 24 Stunden mit einer ersten Einschätzung.</p>
                </div>
            </section>
            <section className="cc-sec">
                <div className="container kt">
                    <ProjectForm location="contact-page" />
                    <aside className="kt-side">
                        <Image src="/referenzen/vadim-shchepin-quadrat.webp" alt="Vadim Shchepin, Webentwickler aus Hamburg" width={640} height={640} sizes="120px" />
                        <p>Ihre Anfrage landet direkt bei mir, Vadim Shchepin. Ich lese sie selbst und melde mich persönlich.</p>
                        <div className="kt-links">
                            <a href="tel:+4917632194754" data-umami-event="phone-call" data-umami-event-location="contact-page">0176 321 94 754</a>
                            <a href="https://wa.me/4917632194754" target="_blank" rel="noopener noreferrer" data-umami-event="whatsapp-click" data-umami-event-location="contact-page">WhatsApp</a>
                            <a href="mailto:hallo@webseite.hamburg" data-umami-event="email-click" data-umami-event-location="contact-page">hallo@webseite.hamburg</a>
                        </div>
                        <p>Treffen in Hamburg nach Absprache, sonst per Video. Eine ausführliche Prüfung Ihrer Website erhalten Sie kostenlos über das <Link href="/leistungen/website-audit" className="cc-link">Website-Audit</Link>.</p>
                    </aside>
                </div>
            </section>
        </div>
    );
}
