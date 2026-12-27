import Link from 'next/link';
import Image from 'next/image';
import PageShell, { Section, pageMeta } from '../../../src/components/chatcms/PageShell';
import { Clip } from '../../../src/components/chatcms/HomeWork';
import { ArrowIcon, CheckIcon } from '../../../src/components/chatcms/Icons';

const path = '/leistungen/softwareentwicklung';
const DESC = 'Individuelle Software aus Hamburg: Web-Apps, Buchungssysteme und interne Werkzeuge, direkt vom Entwickler. Mit Beispielen aus Handwerk, Schule und Coworking.';

export const metadata = pageMeta({ path, title: 'Softwareentwicklung Hamburg: Software entwickeln lassen', description: DESC });

const projects = [
    { title: 'KinderAlbum', text: 'Foto-Plattform für Schulen und Kitas mit Einwilligungen, Rollen und Protokoll. Als Web-App und iOS-App, laufend in Betrieb.', clip: '/referenzen/home/clips/kinderalbum', href: '/referenzen/kinderalbum' },
    { title: 'GL Sommer: Büro und Baustelle', text: 'Aufträge, Leistungsnachweise und Angebote per Diktat für einen Gartenbaubetrieb. Funktionsfähige Demo, der Kundenpilot ist vorbereitet.', image: '/referenzen/home/glapp.webp', href: '/referenzen/angebote-per-sprache' },
    { title: 'Solovei Beauty', text: 'Buchung von Arbeitsplätzen, Verträge und Rollen für ein Beauty-Coworking in Hamburg, dazu die Website in drei Sprachen.', image: '/referenzen/home/solovei.webp', href: '/referenzen/solovei-beauty' },
];

const faq = [
    { q: 'Was kostet individuelle Software?', a: 'Das hängt vom Umfang ab, deshalb beginne ich mit einer kostenlosen Ersteinschätzung und einem klar begrenzten ersten Teil. Dafür erhalten Sie einen schriftlichen Festpreis. Integrationen über mehrere Unternehmenssysteme beginnen bei 20.000 €.' },
    { q: 'Wann reicht eine fertige Software?', a: 'Wenn sie Ihren Ablauf zu großen Teilen abdeckt. Dann ist sie günstiger und schneller im Einsatz, und ich verbinde sie bei Bedarf mit Ihren anderen Programmen. Eigene Software lohnt sich, wenn Ihr Team sonst dauerhaft um das Programm herumarbeitet.' },
    { q: 'Wem gehört der Code?', a: 'Ihre Daten und Zugänge gehören Ihnen. Die Nutzungsrechte am Code und die Übergabe des Quellcodes legen wir im Angebot schriftlich fest, bevor die Arbeit beginnt.' },
    { q: 'Wer betreut die Software nach dem Start?', a: 'Auf Wunsch ich. Hosting, Updates, Datensicherung und Weiterentwicklung vereinbaren wir getrennt vom Projektpreis. Durch gängige Technik kann auch ein anderer Entwickler übernehmen.' },
];

export default function Page() {
    return (
        <PageShell path={path} crumb="Softwareentwicklung" h1="Individuelle Softwareentwicklung in Hamburg"
            lead="Web-Apps, Buchungssysteme und interne Werkzeuge, zugeschnitten auf Ihren Arbeitsablauf. Sie sprechen direkt mit dem Entwickler, der die Software plant, baut und betreut." cta="Projekt beschreiben"
            schema={{ '@type': 'Service', name: 'Individuelle Softwareentwicklung', description: DESC }} faq={faq}
            form={{ topic: 'software', title: 'Projekt beschreiben', text: 'Ein paar Sätze genügen. Sie erhalten eine Einschätzung zu Machbarkeit, erstem Umfang und Preis.' }}>
            <Section title="Kunden- und Eigenprojekte" text="Vier Anwendungen, die über eine Website hinausgehen.">
                <div className="rf-grid">
                    {projects.map((p) => (
                        <article key={p.title} className="rf-tile">
                            <Link href={p.href} className="hp-slide-media" tabIndex={-1} aria-hidden="true">
                                {p.clip ? <Clip src={`${p.clip}.mp4`} poster={`${p.clip}.webp`} w={1280} h={720} label={p.title} /> : <Image src={p.image} alt="" width={1280} height={720} sizes="(max-width: 900px) 92vw, 580px" />}
                            </Link>
                            <div className="hp-slide-text"><h3>{p.title}</h3><p>{p.text}</p><Link href={p.href} className="hp-more">Projekt ansehen <ArrowIcon size={16} /></Link></div>
                        </article>
                    ))}
                    <article className="sw-card">
                        <h3>Schädlingsbekämpfung: App für den Außendienst</h3>
                        <p>Techniker dokumentieren Einsätze mit Fotos, Mitteln und Unterschrift auf dem Handy. Die App speichert ohne Netz und gleicht sich später ab. Das Büro plant und erstellt Berichte.</p>
                        <p>Die Software läuft nicht öffentlich, die Case Study beschreibt den Aufbau.</p>
                        <Link href="/referenzen/pest-control-saas" className="cc-link">Aufbau lesen</Link>
                    </article>
                </div>
            </Section>
            <Section title="Zusammenarbeit" text="Sie sehen früh etwas Benutzbares und entscheiden dann über den nächsten Teil.">
                <div className="sw-cards">
                    <div className="sw-card"><h3>Ablauf verstehen</h3><p>Ich lasse mir zeigen, wie die Arbeit heute läuft, gern bei Ihnen vor Ort in Hamburg. Daraus entsteht ein erster Umfang mit Festpreis.</p></div>
                    <div className="sw-card"><h3>Mit Beispieldaten testen</h3><p>Ihr Team probiert eine lauffähige Version aus, bevor echte Kundendaten hineinkommen. Rückmeldungen fließen direkt ein.</p></div>
                    <div className="sw-card"><h3>Einführen und betreuen</h3><p>Zugänge, Rollen und Datensicherung werden eingerichtet, Ihr Team wird eingewiesen. Danach geht es auf Wunsch weiter.</p></div>
                </div>
            </Section>
            <Section title="Technik" text="Verbreitete Werkzeuge, damit die Software wartbar bleibt.">
                <ul className="cc-ticks">
                    {['Next.js und React für Oberflächen im Browser und auf dem Handy', 'Laravel oder Node.js für Geschäftslogik und Schnittstellen', 'PostgreSQL oder Supabase für die Daten', 'Automatische Tests für Berechnungen und Zugriffsrechte'].map((t) => <li key={t}><CheckIcon /> {t}</li>)}
                </ul>
            </Section>
        </PageShell>
    );
}
