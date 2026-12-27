import '../../src/styles/chatcms.css';
import '../../src/styles/software.css';
import Link from 'next/link';
import Breadcrumbs from '../../src/components/Breadcrumbs';
import FaqPanel from '../../src/components/chatcms/FaqPanel';
import { Fraunces, Geist } from 'next/font/google';
import SiteBuilder from '../../src/components/chatcms/SiteBuilder';
import ConnectBlock from '../../src/components/chatcms/ConnectBlock';
import TaskCheck from '../../src/components/chatcms/TaskCheck';
import { ArrowIcon, CheckIcon, Logo } from '../../src/components/chatcms/Icons';
import { BUSINESS } from '../../src/lib/schema';

const serif = Fraunces({ subsets: ['latin'], axes: ['SOFT', 'opsz'], variable: '--cp-serif', display: 'swap' });
const sans = Geist({ subsets: ['latin'], variable: '--cp-sans', display: 'swap' });

const SYSTEMS = [
    ['wordpress', 'WordPress'],
    ['woocommerce', 'WooCommerce'],
    ['shopify', 'Shopify'],
    ['shopware', 'Shopware'],
    ['nextdotjs', 'Next.js'],
];

const URL = 'https://webseite.hamburg/website-per-chat-verwalten';
const TITLE = 'Website per ChatGPT verwalten: Anbindung und Einrichtung';
const DESC = 'Ihre Website direkt aus ChatGPT oder Claude verwalten: Seiten erstellen, Texte und Preise ändern, mit Vorschau und Freigabe. Anbindung ab 990 €.';

export const metadata = {
    title: TITLE,
    description: DESC,
    alternates: { canonical: URL },
    openGraph: { siteName: 'webseite.hamburg', locale: 'de_DE', title: TITLE, description: DESC, url: URL, type: 'website' },
};


const faqItems = [
    { q: 'Kann ich meine Website direkt mit ChatGPT verwalten?', a: 'Ja, wenn Ihre Website über einen Connector angebunden ist und Ihr ChatGPT-Zugang die Nutzung solcher Anbindungen erlaubt. Welche Aufgaben möglich sind, hängt von Ihrem System ab. Das prüfe ich vor der Einrichtung.' },
    { q: 'Funktioniert das auch mit Claude?', a: 'Ja. Der Connector nutzt einen offenen Standard und läuft mit Claude, sofern Ihr Zugang und die Einrichtung kompatibel sind.' },
    { q: 'Was passiert, wenn der Assistent etwas falsch ändert?', a: 'Änderungen erscheinen zuerst als Vorschau, kritische Aktionen brauchen Ihre Freigabe, und frühere Fassungen bleiben als Revision erhalten. So lässt sich eine Änderung zurücknehmen.' },
    { q: 'Muss ich mein bisheriges CMS ersetzen?', a: 'Nein. Bei geeigneten Schnittstellen bleibt Ihr System bestehen. Für neue Websites kann die Verwaltung per Chat von Anfang an eingebaut werden.' },
    { q: 'Was kostet die Anbindung?', a: 'Die Anbindung einer bestehenden Website beginnt bei 990 € einmalig. Der genaue Preis hängt vom System und vom Umfang ab und steht nach der kostenlosen Ersteinschätzung fest. Kosten für ChatGPT oder Claude kommen hinzu.' },
];

export default function WebsitePerChatPage() {
    const serviceLd = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Website per ChatGPT verwalten',
        provider: BUSINESS,
        areaServed: { '@type': 'Country', name: 'Deutschland' },
        url: URL,
        description: DESC,
    };

    return (
        <main className={`cc cp vx ${serif.variable} ${sans.variable}`}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />

            <section className="cc-hero cc-grain">
                <div className="container">
                    <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Leistungen', href: '/leistungen' }, { label: 'Website per ChatGPT verwalten' }]} />
                    <div className="cc-hero-head">
                        <h1>Website per ChatGPT verwalten.</h1>
                        <p className="cc-lead">Sie schreiben im Chat, was sich ändern soll. Der Assistent ändert Ihre Website, Sie prüfen die Vorschau und geben frei.</p>
                        <div className="cc-hero-cta">
                            <Link href="#check" className="vx-btn vx-btn-dark" data-umami-event="cp-hero-cta">Sofort-Check starten <ArrowIcon /></Link>
                            <span>Kostenlos und unverbindlich</span>
                        </div>
                    </div>
                    <SiteBuilder />
                </div>
            </section>

            <section className="cc-sec">
                <div className="container">
                    <div className="cc-head">
                        <h2>Vorhandene oder neue Website</h2>
                    </div>
                    <div className="sw-paths">
                        <div className="sw-path">
                            <h3>Ich habe bereits eine Website</h3>
                            <p className="lp-price">Anbindung ab 990 €, einmalig</p>
                            <p>Ihr vorhandenes System bleibt. Im Preis enthalten:</p>
                            <ul className="cc-ticks">
                                {['Prüfung von System und Schnittstellen', 'Verbindung mit ChatGPT oder Claude', 'Rechte, Vorschau und Freigabe', 'Einweisung an einer echten Seite'].map((t) => <li key={t}><CheckIcon /> {t}</li>)}
                            </ul>
                            <p>Umfangreiche Umbauten, Hosting und der Tarif für den Assistenten kommen hinzu.</p>
                            <Link href="#check" className="vx-btn vx-btn-dark" data-umami-event="cp-path" data-umami-event-path="bestand">Website prüfen <ArrowIcon /></Link>
                        </div>
                        <div className="sw-path">
                            <h3>Ich brauche eine neue Website</h3>
                            <p className="lp-price">ab 5.000 €, einmalig</p>
                            <p>Website und Verwaltung entstehen zusammen. Im Preis enthalten:</p>
                            <ul className="cc-ticks">
                                {['Design, Texte und SEO-Grundlage', 'Eigenes System mit Vorschau und Freigabe', 'Frühere Fassungen zum Zurückholen', 'Anbindung Ihres Assistenten'].map((t) => <li key={t}><CheckIcon /> {t}</li>)}
                            </ul>
                            <p>Wie Seiten auf diesem Weg entstehen, zeigt der <Link href="/referenzen/website-per-chat" className="cc-link">Pilot mit einer Fahrschule</Link>.</p>
                            <Link href="/kontakt?thema=website-neu&pflege=chat" className="vx-btn vx-btn-dark" data-umami-event="cp-path" data-umami-event-path="neu">Projekt besprechen <ArrowIcon /></Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="cc-sec">
                <div className="container">
                    <div className="cc-head">
                        <h2>Schon jetzt anbindbar</h2>
                        <p>Diese Systeme verbinde ich mit ChatGPT und Claude. Eigene Websites und Branchenprogramme sind über deren Schnittstelle ebenfalls möglich.</p>
                    </div>
                    <div className="cp-systems">
                        {SYSTEMS.map(([k, label]) => (
                            <div key={k} className="cp-sys">
                                <Logo name={k} size={k === 'woocommerce' ? 72 : 36} />
                                <span>{label}</span>
                            </div>
                        ))}
                        <div className="cp-sys">
                            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#171717" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></svg>
                            <span>Eigene Website</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="cc-sec">
                <div className="container">
                    <div className="cc-head">
                        <h2>Verbindung: direkt in ChatGPT oder Claude hinzufügen</h2>
                        <p>Adresse des Connectors einfügen, anmelden, loslegen. Mehr ist nicht nötig.</p>
                    </div>
                    <ConnectBlock />
                </div>
            </section>

            <section className="cc-sec cc-grain" id="check">
                <div className="container">
                    <div className="cc-head">
                        <h2>Kann das <u>Ihre</u> Website? <span style={{ whiteSpace: "nowrap" }}>Sofort-Check</span></h2>
                        <p>Tragen Sie die Adresse ein. Das System wird erkannt, wenn die Website es preisgibt, danach wählen Sie Ihre Aufgaben.</p>
                    </div>
                    <TaskCheck autoFocus={false} />
                </div>
            </section>

            <section className="cc-sec">
                <div className="container">
                    <div className="cc-head">
                        <h2>Fragen und Antworten</h2>
                    </div>
                    <FaqPanel items={faqItems} />
                </div>
            </section>
        </main>
    );
}
