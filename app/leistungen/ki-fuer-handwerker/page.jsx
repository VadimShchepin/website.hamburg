import Link from 'next/link';
import Image from 'next/image';
import PageShell, { Section, pageMeta } from '../../../src/components/chatcms/PageShell';

const path = '/leistungen/ki-fuer-handwerker';
const DESC = 'KI für Handwerker: Angebote diktieren, Leistungsnachweise aus Notizen erstellen, Anfragen vorsortieren. Mit Bildern aus einer App für den Gartenbau.';

export const metadata = pageMeta({ path, title: 'KI für Handwerker: Angebote und Nachweise per Sprache', description: DESC });

const faq = [
    { q: 'Kann KI Angebote für Handwerker schreiben?', a: 'Sie kann aus einem Diktat einen Entwurf mit Positionen und Mengen machen. Preise sollten aus Ihrer eigenen Preisliste kommen. Eine KI, die Preise schätzt, halte ich für ungeeignet.' },
    { q: 'Versteht die Spracherkennung Fachbegriffe?', a: 'Meistens, wenn sie Ihr Vokabular kennt. Begriffe wie Tiefbord oder Splittbett hinterlege ich vorab. Verhörer kommen trotzdem vor, deshalb zeigt die App den Text und jede Korrektur an.' },
    { q: 'Müssen meine Leute Deutsch diktieren?', a: 'Nein. In der gezeigten App lässt sich auf Deutsch oder Russisch sprechen, das Dokument für den Kunden entsteht auf Deutsch. Weitere Sprachen prüfe ich mit echten Aufnahmen.' },
    { q: 'Was kostet eine solche Lösung?', a: 'Das hängt davon ab, ob ein einzelner Ablauf genügt oder eine App für Büro und Baustelle gebraucht wird. Nach der kostenlosen Ersteinschätzung erhalten Sie einen Festpreis für den ersten Teil.' },
];

export default function Page() {
    return (
        <PageShell path={path} crumb="KI für Handwerker" h1="KI für Handwerker: Angebote und Nachweise per Sprache"
            lead="Angebote und Nachweise entstehen aus dem, was Sie auf der Baustelle ins Handy sprechen. Im Büro wird geprüft und verschickt." cta="Aufgabe aus dem Betrieb nennen"
            schema={{ '@type': 'Service', name: 'KI-Lösungen für Handwerksbetriebe', description: DESC }} faq={faq}
            form={{ topic: 'automatisierung', title: 'Aufgabe aus dem Betrieb nennen', text: 'Nennen Sie den Vorgang, der im Büro am meisten Zeit kostet. Ich sehe mir den Ablauf an, gern vor Ort in Hamburg.' }}>
            <Section title="Von der Baustelle zum Dokument" text="Bilder aus der Demo der App, die ich für den Gartenbaubetrieb GL Sommer entwickle. Namen, Adressen und Preise sind Beispieldaten.">
                <div className="sw-shots">
                    <figure><div className="sw-frame is-phone"><Image src="/referenzen/gl-sommer-app/heute.webp" alt="Handyansicht mit den heutigen Aufträgen eines Mitarbeiters" width={600} height={1298} /></div><figcaption>Die Kolonne sieht ihre Aufträge für heute und hält Leistungen, Fotos und Sprachnotizen fest.</figcaption></figure>
                    <figure><div className="sw-frame"><Image src="/referenzen/gl-sommer-app/leistungsnachweis-pdf.webp" alt="Leistungsnachweis als PDF mit Objekt, ausgeführten Leistungen und Material" width={827} height={1170} /></div><figcaption>Daraus wird ein Leistungsnachweis. Auch was offen blieb und warum, steht darin.</figcaption></figure>
                    <figure><div className="sw-frame is-phone"><Image src="/referenzen/gl-sommer-app/diktat.webp" alt="Aufnahmebildschirm der App mit der Frage: Was soll angeboten werden?" width={600} height={1298} /></div><figcaption>Nach der Besichtigung diktiert der Chef das Angebot. Der Entwurf erscheint am Rechner im Büro.</figcaption></figure>
                </div>
                <p className="lp-more"><Link href="/referenzen/angebote-per-sprache" className="cc-link">Angebot per Diktat ausprobieren</Link></p>
            </Section>
            <Section title="Wo KI im Handwerk hilft" text="Sprache in Text zu verwandeln und Text zu ordnen klappt gut. Entscheidungen über Preise, Haftung und Ausführung bleiben bei Ihnen.">
                <div className="sw-table"><table>
                    <thead><tr><th scope="col">Aufgabe</th><th scope="col">Entwurf durch die KI</th><th scope="col">Bleibt bei Ihnen</th></tr></thead>
                    <tbody>
                        <tr><th scope="row">Angebot</th><td data-label="Entwurf durch die KI">Positionen, Mengen, Beschreibungstexte</td><td data-label="Bleibt bei Ihnen">Preise, Zuschläge, Risiko</td></tr>
                        <tr><th scope="row">Leistungsnachweis</th><td data-label="Entwurf durch die KI">Text aus Notizen und Fotos</td><td data-label="Bleibt bei Ihnen">Prüfung und Unterschrift</td></tr>
                        <tr><th scope="row">Anfragen</th><td data-label="Entwurf durch die KI">Zusammenfassung, fehlende Angaben, Antwortentwurf</td><td data-label="Bleibt bei Ihnen">Zusage und Termin</td></tr>
                    </tbody>
                </table></div>
                <p className="cc-fine">Angebot und Leistungsnachweis sind in der gezeigten App gebaut. Das Sortieren von Anfragen ist ein Beispiel und hängt von Ihrem Postfach oder CRM ab. Wenn Sie zuerst mehr Kunden brauchen, beginnen Sie mit einer <Link href="/leistungen/webdesign-handwerker">Website für Ihren Betrieb</Link>.</p>
            </Section>
        </PageShell>
    );
}
