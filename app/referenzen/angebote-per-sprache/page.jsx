import Link from 'next/link';
import Image from 'next/image';
import PageShell, { Section, pageMeta } from '../../../src/components/chatcms/PageShell';
import QuoteDemo from '../../../src/components/chatcms/QuoteDemo';

const path = '/referenzen/angebote-per-sprache';
const TITLE = 'Angebote per Sprache: Software für GL Sommer';
const DESC = 'Vom Diktat nach der Besichtigung zum Angebotsentwurf: eine App für den Gartenbau. Zum Ausprobieren, mit fester Regel für Preise und Bildern aus der Demo.';

export const metadata = pageMeta({ path, title: TITLE, description: DESC, type: 'article' });

const article = {
    '@type': 'Article', headline: TITLE, description: DESC, datePublished: '2026-12-27', dateModified: '2026-12-27',
    author: { '@type': 'Person', name: 'Vadim Shchepin', url: 'https://webseite.hamburg/ueber-uns' },
    publisher: { '@type': 'Organization', '@id': 'https://webseite.hamburg/#organization' },
    image: 'https://webseite.hamburg/referenzen/home/glapp.webp', mainEntityOfPage: `https://webseite.hamburg${path}`,
};

export default function Page() {
    return (
        <PageShell path={path} parent={{ label: 'Referenzen', href: '/referenzen' }} crumb="Angebote per Sprache" h1="Vom Baustellentermin zum Angebotsentwurf"
            lead="Nach der Besichtigung spricht der Gartenbauer ins Handy, was gemacht werden soll. Im Büro liegt kurz darauf ein Entwurf mit Positionen, Mengen und Preisen aus der eigenen Preisliste." cta="Ablauf ausprobieren" ctaHref="#demo"
            schema={article}
            form={{ topic: 'software', title: 'Ähnlichen Ablauf besprechen', text: 'Diktat, Prüfung und Dokument lassen sich auf andere Gewerke übertragen. Beschreiben Sie, wie Angebote bei Ihnen heute entstehen.' }}>
            <Section id="demo" title="Der Ablauf zum Ausprobieren" text="Spielen Sie das Beispieldiktat ab. Eine Position hat keinen Preis: Tragen Sie ihn ein oder streichen Sie die Position.">
                <QuoteDemo />
            </Section>
            <Section title="Stand des Projekts">
                <div className="sw-prose">
                    <p>Die App ist eine funktionsfähige Demo mit Beispieldaten. Der Pilot mit GL Sommer, einem Garten- und Landschaftsbaubetrieb in Hamburg, ist vorbereitet. Gemessene Zeitersparnis gibt es deshalb noch nicht. Sobald der Pilot Zahlen liefert, stehen sie hier.</p>
                    <p>Für GL Sommer betreue ich außerdem Website und Google Ads. Die Ergebnisse stehen in einer <Link href="/referenzen/gl-sommer">eigenen Case Study</Link>.</p>
                </div>
            </Section>
            <Section title="Die Preisregel" text="Die KI darf keinen Preis erfinden oder schätzen.">
                <div className="sw-cards">
                    <div className="sw-card"><h3>Erlaubte Quellen</h3><p>Ein Preis kommt aus der Preisliste des Betriebs, aus dem Diktat selbst oder von einem Menschen, der ihn eintippt.</p></div>
                    <div className="sw-card"><h3>Prüfung im Programm</h3><p>Nach jeder Antwort der KI vergleicht die Software die Preise mit diesen Quellen. Alles andere wird verworfen und als verworfen angezeigt.</p></div>
                    <div className="sw-card"><h3>Sperre bis zur Klärung</h3><p>Solange eine Position ohne Preis oder Menge bleibt, gibt es kein PDF und keinen Versand.</p></div>
                </div>
            </Section>
            <Section title="Die App in Bildern" text="Aufnahme am Handy und das fertige Dokument. Kundin, Adresse und Preise sind erfunden.">
                <div className="sw-shots is-two">
                    <figure><div className="sw-frame is-phone"><Image src="/referenzen/gl-sommer-app/diktat.webp" alt="Aufnahmebildschirm am Handy: Was soll angeboten werden? Aufnahme läuft" width={600} height={1298} /></div><figcaption>Ein QR-Code am Rechner öffnet die Aufnahme am Handy. Eine Anmeldung ist dort nicht nötig, der Link läuft nach kurzer Zeit ab.</figcaption></figure>
                    <figure><div className="sw-frame"><Image src="/referenzen/gl-sommer-app/angebot-pdf.webp" alt="Angebot als PDF mit drei Positionen, Netto, Mehrwertsteuer und Gesamtbetrag" width={827} height={1170} /></div><figcaption>Das Angebot als PDF, wie es aus dem Beispiel oben ohne das Halteverbot entsteht.</figcaption></figure>
                </div>
            </Section>
            <Section title="Was sonst noch dazugehört">
                <div className="sw-prose">
                    <p>Diktiert wird auf Deutsch oder Russisch, auch gemischt. Das Angebot entsteht auf Deutsch. Verhörte Fachbegriffe berichtigt die App und zeigt die Änderung an, der ursprüngliche Text bleibt erhalten. Ein Nachtrag wie "noch 20 Meter Zaun dazu" ergänzt denselben Entwurf.</p>
                    <p>Dieselbe App verwaltet Aufträge und Objekte und erstellt Leistungsnachweise für die Kolonnen. Weitere Beispiele stehen unter <Link href="/leistungen/ki-fuer-handwerker">KI für Handwerker</Link>.</p>
                </div>
            </Section>
        </PageShell>
    );
}
