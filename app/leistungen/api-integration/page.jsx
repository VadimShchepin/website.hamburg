import Link from 'next/link';
import PageShell, { Section, pageMeta } from '../../../src/components/chatcms/PageShell';

const path = '/leistungen/api-integration';
const DESC = 'Schnittstellen programmieren lassen: Shop, Buchhaltung, CRM und Website tauschen Daten automatisch aus. Mit Praxisbeispielen für Shopify, sevdesk und Google.';

export const metadata = pageMeta({ path, title: 'Schnittstellen programmieren lassen: API-Integration', description: DESC });

const faq = [
    { q: 'Woran erkenne ich, ob mein Programm eine Schnittstelle hat?', a: 'Suchen Sie in der Hilfe nach API, REST oder Webhook, oder nennen Sie mir das Programm, dann sehe ich nach. Manche Anbieter schalten die Schnittstelle erst in höheren Tarifen frei.' },
    { q: 'Geht es auch ohne Schnittstelle?', a: 'Manchmal, über regelmäßige Exporte als CSV- oder Excel-Datei. Das ist einfacher, aber nicht in Echtzeit. Automatisiertes Klicken in fremden Oberflächen biete ich nicht an, weil es bei jeder Änderung bricht.' },
    { q: 'Reicht ein Dienst wie Zapier oder Make?', a: 'Für einfache Übergaben zwischen zwei gängigen Programmen oft ja, dann sage ich Ihnen das. Eigene Entwicklung lohnt sich bei vielen Datensätzen, eigenen Regeln oder wenn Daten auf Ihrem Server bleiben sollen.' },
    { q: 'Was passiert, wenn ein Anbieter seine Schnittstelle ändert?', a: 'Dann muss die Verbindung angepasst werden. Ich baue eine Fehlermeldung ein, damit der Ausfall sofort auffällt. Anpassungen lassen sich einzeln oder über eine Wartungsvereinbarung abrechnen.' },
];

export default function Page() {
    return (
        <PageShell path={path} crumb="Schnittstellen" h1="Schnittstellen und API-Integration"
            lead="Shop, Buchhaltung, CRM und Website tauschen Daten direkt aus. Das Übertragen von Hand entfällt, und alle Programme arbeiten mit demselben Stand." cta="Systeme nennen"
            schema={{ '@type': 'Service', name: 'Schnittstellen und API-Integration', description: DESC }} faq={faq}
            form={{ topic: 'automatisierung', title: 'Systeme nennen', text: 'Welche Programme sollen Daten austauschen, und was übertragen Sie heute von Hand? Ich prüfe die Schnittstellen.', submit: 'Schnittstelle prüfen lassen' }}>
            <Section title="Schnittstellen, mit denen ich gearbeitet habe">
                <div className="sw-table"><table>
                    <thead><tr><th scope="col">System</th><th scope="col">Was übertragen wird</th><th scope="col">Zugriff</th></tr></thead>
                    <tbody>
                        <tr><th scope="row">Shopify</th><td data-label="Was übertragen wird">Produkttitel, Kategorietexte, Übersetzungen und Weiterleitungen eines Shops, mit Sicherung vor jeder Änderung</td><td data-label="Zugriff">Lesen und schreiben</td></tr>
                        <tr><th scope="row">sevdesk</th><td data-label="Was übertragen wird">Kontakte und frühere Angebote und Rechnungen, durchsuchbar in einer eigenen Anwendung</td><td data-label="Zugriff">Nur lesen</td></tr>
                        <tr><th scope="row">Google Ads und Search Console</th><td data-label="Was übertragen wird">Kosten, Suchbegriffe und Klicks für Monatsberichte</td><td data-label="Zugriff">Nur lesen</td></tr>
                        <tr><th scope="row">ChatGPT und Claude</th><td data-label="Was übertragen wird">Seiten und Inhalte einer Website, mit Vorschau und Freigabe</td><td data-label="Zugriff">Lesen und schreiben</td></tr>
                    </tbody>
                </table></div>
                <p className="cc-fine">Weitere Systeme prüfe ich anhand ihrer Dokumentation, bevor ich ein Angebot mache.</p>
            </Section>
            <Section title="Regeln für den Datenabgleich" text="Diese Punkte lege ich bei jeder Schnittstelle vor dem Programmieren fest.">
                <div className="sw-cards">
                    <div className="sw-card"><h3>Führendes System</h3><p>Für jede Angabe steht fest, welches Programm recht hat. So überschreiben sich Preise und Adressen nicht gegenseitig.</p></div>
                    <div className="sw-card"><h3>Erst lesen, dann schreiben</h3><p>Die Verbindung startet mit Lesezugriff. Schreiben wird freigeschaltet, wenn die Zuordnung an echten Datensätzen geprüft ist.</p></div>
                    <div className="sw-card"><h3>Fehler werden gemeldet</h3><p>Datensätze, die nicht passen, landen in einer Liste mit Grund. Der Rest läuft weiter.</p></div>
                </div>
                <p className="cc-fine">Soll ein KI-Assistent auf die Daten zugreifen, ist ein <Link href="/leistungen/mcp-server" className="cc-link">MCP-Server</Link> der passende Aufbau.</p>
            </Section>
        </PageShell>
    );
}
