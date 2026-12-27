import Link from 'next/link';
import PageShell, { Section, pageMeta } from '../../../src/components/chatcms/PageShell';
import TimeCalculator from '../../../src/components/chatcms/TimeCalculator';
import { ArrowIcon } from '../../../src/components/chatcms/Icons';

const path = '/leistungen/prozessautomatisierung';
const DESC = 'Wiederkehrende Büroarbeit automatisieren: Angebote, Berichte, Datenübertragung. Zeitaufwand selbst berechnen, Ablauf prüfen lassen, Festpreis erhalten.';

export const metadata = pageMeta({ path, title: 'Geschäftsprozesse automatisieren: Rechner und Beispiele', description: DESC });

const faq = [
    { q: 'Welche Abläufe eignen sich für die Automatisierung?', a: 'Aufgaben, die oft vorkommen, ähnlich ablaufen und deren Ergebnis sich leicht prüfen lässt. Typisch sind Angebote aus Notizen, Berichte aus mehreren Quellen und das Übertragen von Daten zwischen zwei Programmen.' },
    { q: 'Brauche ich dafür künstliche Intelligenz?', a: 'Oft nicht. Feste Regeln sind günstiger und liefern jedes Mal dasselbe Ergebnis. KI setze ich dort ein, wo Sprache, Freitext oder Dokumente verstanden werden müssen.' },
    { q: 'Was passiert bei Fehlern oder Sonderfällen?', a: 'Der Ablauf hält an und meldet, was fehlt. Wo Geld, Kunden oder Veröffentlichungen betroffen sind, bleibt eine Freigabe durch einen Menschen eingeplant.' },
    { q: 'Was kostet die Automatisierung eines Ablaufs?', a: 'Den Festpreis nenne ich nach der kostenlosen Ersteinschätzung. Er hängt davon ab, wie viele Programme beteiligt sind und ob sie Schnittstellen haben. Laufende Kosten für Hosting oder KI-Dienste weise ich getrennt aus.' },
];

export default function Page() {
    return (
        <PageShell path={path} crumb="Prozessautomatisierung" h1="Geschäftsprozesse automatisieren"
            lead="Wenn jemand in Ihrem Büro jede Woche dieselben Daten abtippt, zusammensucht oder formatiert, kann das Software übernehmen. Ihr Team prüft das Ergebnis." cta="Ablauf beschreiben"
            schema={{ '@type': 'Service', name: 'Prozessautomatisierung', description: DESC }} faq={faq}
            form={{ topic: 'automatisierung', title: 'Ablauf beschreiben', text: 'Beschreiben Sie den Vorgang so, wie Sie ihn einer neuen Kollegin erklären würden. Ich antworte mit einer Einschätzung.', submit: 'Ablauf prüfen lassen' }}>
            <Section title="Zeitaufwand berechnen" text="Denken Sie an eine bestimmte Aufgabe und stellen Sie ein, wie lange sie dauert und wie oft sie vorkommt.">
                <TimeCalculator />
            </Section>
            <Section title="Beispiele aus meiner Arbeit" text="Diese Abläufe habe ich gebaut, für Kunden und für den eigenen Betrieb.">
                <div className="sw-table"><table>
                    <thead><tr><th scope="col">Eingang</th><th scope="col">Was die Software übernimmt</th><th scope="col">Was der Mensch prüft</th></tr></thead>
                    <tbody>
                        <tr><td>Diktat nach der Besichtigung</td><td data-label="Was die Software übernimmt">Angebotsentwurf mit Positionen, Mengen und Preisen aus der Preisliste</td><td data-label="Was der Mensch prüft">Fehlende Preise, Kunde, Freigabe des PDF</td></tr>
                        <tr><td>Notizen und Fotos vom Einsatz</td><td data-label="Was die Software übernimmt">Entwurf des Leistungsnachweises</td><td data-label="Was der Mensch prüft">Text, Mängel, Unterschriften</td></tr>
                        <tr><td>Daten aus Google Ads, Search Console und Webanalyse</td><td data-label="Was die Software übernimmt">Abruf und Aufbereitung für den Monatsbericht</td><td data-label="Was der Mensch prüft">Bewertung und Empfehlungen</td></tr>
                        <tr><td>Hunderte Produkttitel im Shop</td><td data-label="Was die Software übernimmt">Export, Prüfung gegen Regeln, Rückspielen über die Schnittstelle</td><td data-label="Was der Mensch prüft">Freigabe der neuen Titel</td></tr>
                    </tbody>
                </table></div>
                <p className="cc-fine">Die beiden ersten Abläufe sind Teil einer funktionsfähigen Demo mit Beispieldaten.</p>
                <p className="lp-more"><Link href="/referenzen/angebote-per-sprache" className="cc-link">Angebotsablauf ausprobieren <ArrowIcon size={16} /></Link></p>
            </Section>
            <Section title="Vorgehen">
                <div className="sw-prose">
                    <p>Zuerst gehen wir einen echten Fall gemeinsam durch, vom Eingang bis zum fertigen Ergebnis. Dabei zeigt sich, welche Teile festen Regeln folgen und wo Ihre Erfahrung gebraucht wird.</p>
                    <p>Danach automatisiere ich einen abgegrenzten Teil. Er läuft eine Zeit lang neben dem bisherigen Weg, damit Sie die Ergebnisse vergleichen können. Erst wenn sie stimmen, ersetzt er den alten Ablauf.</p>
                </div>
            </Section>
        </PageShell>
    );
}
