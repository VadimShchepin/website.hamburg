import Link from 'next/link';
import PageShell, { Section, pageMeta } from '../../../src/components/chatcms/PageShell';
import CourseChat from '../../../src/components/chatcms/CourseChat';

const path = '/referenzen/website-per-chat';
const TITLE = 'Website per Chat gebaut: Pilot mit einer Fahrschule';
const DESC = 'Pilotprojekt mit einer Fahrschule in Hamburg: B197-Seite und Kursseiten entstanden im Chat, mit Entwurf, Vorschau und Freigabe. Ablauf, Stand und Grenzen.';

export const metadata = pageMeta({ path, title: TITLE, description: DESC, type: 'article' });

const article = {
    '@type': 'Article', headline: TITLE, description: DESC, datePublished: '2026-12-27', dateModified: '2026-12-27',
    author: { '@type': 'Person', name: 'Vadim Shchepin', url: 'https://webseite.hamburg/ueber-uns' },
    publisher: { '@type': 'Organization', '@id': 'https://webseite.hamburg/#organization' }, mainEntityOfPage: `https://webseite.hamburg${path}`,
};

export default function Page() {
    return (
        <PageShell path={path} parent={{ label: 'Referenzen', href: '/referenzen' }} crumb="Website per Chat" h1="Neue Seiten per Chat: Pilot mit einer Fahrschule"
            lead="Für eine Fahrschule in Hamburg entsteht eine neue Website, die sich im Chat erweitern lässt. Mehrere Kursseiten sind bereits auf diesem Weg entstanden." cta="Ablauf ansehen" ctaHref="#ablauf"
            schema={article}
            form={{ topic: 'website-neu', title: 'Neue Website besprechen', text: 'Eine neue Website mit eingebauter Verwaltung per Chat beginnt bei 5.000 €. Beschreiben Sie kurz Ihr Unternehmen und was Sie später selbst ändern möchten.' }}>
            <Section id="ablauf" title="Eine Kursseite entsteht" text="Nachgestellt und gekürzt am Beispiel der Seite zur Schlüsselzahl B197. Die Schritte entsprechen dem tatsächlichen Ablauf.">
                <CourseChat />
            </Section>
            <Section title="Ergebnis bisher">
                <div className="sw-table"><table>
                    <thead><tr><th scope="col">Im Chat entstanden</th><th scope="col">Inhalt</th></tr></thead>
                    <tbody>
                        <tr><th scope="row">Seite zu B197</th><td data-label="Inhalt">Vergleichstabelle, häufige Fragen, zwei Bilder in mehreren Größen, eigener WhatsApp-Link</td></tr>
                        <tr><th scope="row">Sechs weitere Kursseiten</th><td data-label="Inhalt">Eigenes Layout je Führerscheinklasse oder Anliegen, mit passender WhatsApp-Nachricht</td></tr>
                        <tr><th scope="row">Kursübersicht</th><td data-label="Inhalt">Alle Kurse auf einer Seite, dazu ein neuer Menüpunkt</td></tr>
                        <tr><th scope="row">Startbereich</th><td data-label="Inhalt">Neue Anordnung von Foto und Überschrift auf der Startseite</td></tr>
                    </tbody>
                </table></div>
            </Section>
            <Section title="Stand des Projekts">
                <div className="sw-prose">
                    <p>Die neue Website läuft auf einer geschützten Projektseite, die bisherige Website der Fahrschule ist unverändert online. Deshalb nenne ich hier weder Namen noch Adresse. Die Seiten habe ich selbst im Chat angelegt, die Übergabe an die Fahrschule steht noch aus.</p>
                </div>
            </Section>
            <Section title="Was gut ging und wo Handarbeit blieb">
                <div className="sw-cards">
                    <div className="sw-card"><h3>Gut im Chat</h3><p>Neue Seiten in vorhandener Gestaltung, Texte, Tabellen, Bilder und Menüpunkte. Jede Änderung war vorher als Vorschau zu sehen.</p></div>
                    <div className="sw-card"><h3>Weiter Handarbeit</h3><p>Das Grunddesign, die Auswahl echter Fotos und die fachliche Prüfung. Auch Einwilligungen abgebildeter Personen klärt kein Assistent.</p></div>
                    <div className="sw-card"><h3>Technische Absicherung</h3><p>Entwürfe werden vor der Veröffentlichung geprüft. Jede veröffentlichte Fassung ist gespeichert und lässt sich zurückholen.</p></div>
                </div>
                <p className="lp-more"><Link href="/website-per-chat-verwalten" className="cc-link">Ihre bestehende Website auf Anbindung prüfen</Link></p>
            </Section>
        </PageShell>
    );
}
