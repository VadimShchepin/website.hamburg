import '../../src/styles/chatcms.css';
import Link from 'next/link';
import Breadcrumbs from '../../src/components/Breadcrumbs';
import FaqSection from '../../src/components/FaqSection';
import HeroDemo from '../../src/components/chatcms/HeroDemo';
import UseCases from '../../src/components/chatcms/UseCases';
import Systems from '../../src/components/chatcms/Systems';
import Guardrails from '../../src/components/chatcms/Guardrails';
import Architecture from '../../src/components/chatcms/Architecture';
import Pricing from '../../src/components/chatcms/Pricing';
import LeadForm from '../../src/components/chatcms/LeadForm';
import { ArrowIcon } from '../../src/components/chatcms/Icons';
import { BUSINESS } from '../../src/lib/schema';

const URL = 'https://webseite.hamburg/chatgpt-statt-cms';
const TITLE = 'ChatGPT statt CMS: Website per Chat verwalten';
const DESC = 'Verwalten Sie Ihre Website in ChatGPT oder Claude: Seiten erstellen, Texte ändern, Vorschau prüfen und freigeben. Für WordPress, Shops und neue Websites.';

export const metadata = {
    title: TITLE,
    description: DESC,
    alternates: { canonical: URL },
    openGraph: { siteName: 'webseite.hamburg', locale: 'de_DE', title: TITLE, description: DESC, url: URL, type: 'website' },
};

const faqItems = [
    { q: 'Kann ich meine Website direkt mit ChatGPT bearbeiten?', a: 'Ja, wenn Ihre Website über eine geeignete Integration angebunden ist und Ihr ChatGPT-Zugang die erforderlichen Funktionen unterstützt. Der genaue Umfang hängt von Ihrem System ab.' },
    { q: 'Funktioniert das auch mit Claude?', a: 'Ja. Die Anbindung nutzt einen offenen Standard und läuft deshalb auch mit Claude, sofern Ihr Zugang und die gewählte Integration kompatibel sind. Das prüfe ich vor der Einrichtung.' },
    { q: 'Muss ich WordPress oder mein bisheriges CMS ersetzen?', a: 'Nein. Bei geeigneten Schnittstellen bleibt Ihr CMS bestehen. Für neue Websites kann die KI-Verwaltung von Anfang an eingebaut werden.' },
    { q: 'Kann die KI versehentlich meine Website beschädigen?', a: 'Fehler sind möglich. Deshalb sind Rechte technisch begrenzt, kritische Änderungen brauchen Ihre Freigabe, und alle Aktionen werden protokolliert. Wiederherstellung und Backups richte ich je nach System ein.' },
    { q: 'Benötige ich ein monatliches Abonnement?', a: 'Die Einrichtung wird einmalig berechnet. Hosting, Wartung und Updates können separat vereinbart werden. Für ChatGPT, Claude oder andere Anbieter fallen eigene Kosten an.' },
];

export default function ChatCmsPage() {
    const serviceLd = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Website per ChatGPT oder Claude verwalten',
        provider: BUSINESS,
        areaServed: { '@type': 'Country', name: 'Deutschland' },
        url: URL,
        description: DESC,
    };

    return (
        <main className="cc vx">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />

            <section className="cc-hero">
                <div className="container">
                    <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Leistungen', href: '/leistungen' }, { label: 'ChatGPT statt CMS' }]} />
                    <div className="cc-hero-head">
                        <h1>ChatGPT statt CMS.</h1>
                        <p className="cc-lead">Ihr KI-Assistent (ChatGPT oder Claude) wird mit Ihrer Website und Ihren Geschäftstools verbunden. Sie geben Aufgaben im Chat ein. Änderungen erscheinen zuerst als Vorschau und werden erst nach Ihrer Freigabe veröffentlicht.</p>
                        <p className="cc-fine"><Link href="/website-per-chat-verwalten">Nur die Anbindung einer bestehenden Website? Zur Kurzfassung</Link></p>
                        <div className="cc-hero-cta">
                            <Link href="#check" className="vx-btn vx-btn-dark" data-umami-event="ki-cms-hero-cta">Meine Website prüfen lassen <ArrowIcon /></Link>
                            <span>Kostenlos und unverbindlich</span>
                        </div>
                    </div>
                    <HeroDemo />
                </div>
            </section>

            <section className="cc-sec cc-alt">
                <div className="container">
                    <div className="cc-head">
                        <h2>Beispiele: Aufgaben, die im Chat erledigt werden</h2>
                        <p>Links der Chat, rechts das Ergebnis im jeweiligen System. Zuerst Website und Shop (Seite erstellen, Seite ändern, Produkte pflegen), danach angebundene Dienste wie Search Console, Google-Unternehmensprofil und Google Ads.</p>
                    </div>
                    <UseCases />
                </div>
            </section>

            <section className="cc-sec">
                <div className="container">
                    <div className="cc-head">
                        <h2>Unterstützte Systeme: bestehende Website anbinden oder neue entwickeln</h2>
                    </div>
                    <Systems />
                </div>
            </section>

            <section className="cc-sec">
                <div className="container">
                    <div className="cc-head">
                        <h2>Sicherheit: Freigaben, Protokoll und Wiederherstellung</h2>
                        <p>Sie legen fest, was der Assistent lesen und ändern darf. Die Anbindung setzt das technisch durch. Kritische Aktionen brauchen Ihre Bestätigung, jede Aktion wird protokolliert, und Änderungen lassen sich zurücknehmen.</p>
                    </div>
                    <Guardrails />
                </div>
            </section>

            <section className="cc-sec cc-alt">
                <div className="container">
                    <div className="cc-head">
                        <h2>Aufbau: Assistent, Connector und angebundene Systeme</h2>
                        <p>Der Assistent spricht nur mit dem Connector. Der Connector prüft Rechte und Freigaben und gibt Anfragen erst dann an Website, Shop oder weitere Systeme weiter. Optional lassen sich CRM, ERP, Projektverwaltung und eine Wissensdatenbank anbinden.</p>
                    </div>
                    <Architecture />
                </div>
            </section>

            <section className="cc-sec">
                <div className="container">
                    <div className="cc-head">
                        <h2>Preise</h2>
                        <p>Drei Stufen, je nach Umfang: Anbindung einer vorhandenen Website, neue KI-native Website, individuelle Unternehmensintegration. Alle Preise sind Einstiegspreise und gelten einmalig.</p>
                    </div>
                    <Pricing />
                </div>
            </section>

            <section className="cc-sec cc-alt" id="check">
                <div className="container cc-check-grid">
                    <div className="cc-head cc-head-l">
                        <h2>Kostenlose Einschätzung anfordern</h2>
                        <p>In zwei Schritten: Website und Aufgaben angeben, dann Ihre E-Mail-Adresse. Ich prüfe, welche Aufgaben sich bei Ihnen im Chat erledigen lassen.</p>
                        <ul className="cc-ticks">
                            <li>Kostenlos und unverbindlich</li>
                            <li>Antwort per E-Mail, in der Regel binnen eines Werktags</li>
                            <li>Telefonnummer ist optional</li>
                        </ul>
                    </div>
                    <LeadForm />
                </div>
            </section>

            <FaqSection items={faqItems} />
        </main>
    );
}
