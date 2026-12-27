import Link from 'next/link';
import PageShell, { Section, pageMeta } from '../../../src/components/chatcms/PageShell';
import { CheckIcon } from '../../../src/components/chatcms/Icons';

const path = '/leistungen/mcp-server';
const DESC = 'MCP-Server für ChatGPT und Claude entwickeln lassen: mit Anmeldung, begrenzten Rechten, Vorschau und Revisionen. Aufbau am Beispiel von webseite.hamburg.';

export const metadata = pageMeta({ path, title: 'MCP-Server entwickeln lassen für ChatGPT und Claude', description: DESC });

const tools = [
    ['get_site_context', 'Tonfall, Fakten und Regeln der Website abrufen', 'Lesen'],
    ['list_content, get_content', 'Vorhandene Seiten auflisten und öffnen', 'Lesen'],
    ['create_draft, update_content', 'Seite anlegen oder ändern, zunächst als Entwurf', 'Schreiben'],
    ['get_preview', 'Privaten Vorschaulink erzeugen', 'Lesen'],
    ['publish_content', 'Freigegebenen Entwurf veröffentlichen', 'Live'],
    ['list_revisions, restore_revision', 'Frühere Fassungen ansehen und zurückholen', 'Schreiben'],
    ['archive_content', 'Seite ausblenden, ohne sie zu löschen', 'Live'],
];

const faq = [
    { q: 'Was ist ein MCP-Server?', a: 'Ein Programm, das einem KI-Assistenten eine feste Auswahl an Funktionen Ihres Systems anbietet. MCP steht für Model Context Protocol, einen offenen Standard, den unter anderem ChatGPT und Claude unterstützen.' },
    { q: 'Wann reicht ein fertiger MCP-Server?', a: 'Wenn der Hersteller Ihrer Software einen anbietet, der Ihre Aufgaben und Rechte abdeckt. Shopify und WordPress haben zum Beispiel eigene Angebote. Ein eigener Server lohnt sich bei eigener Software, eigenen Regeln oder Abläufen über mehrere Systeme.' },
    { q: 'Wo läuft der Server?', a: 'Auf Ihrem eigenen Server oder bei einem Hoster Ihrer Wahl. Er braucht eine per HTTPS erreichbare Adresse, damit ChatGPT oder Claude im Browser darauf zugreifen kann.' },
    { q: 'Was kostet ein eigener MCP-Server?', a: 'Die Anbindung einer bestehenden Website beginnt bei 990 €. Für eigene Software hängt der Preis von Zahl und Risiko der Funktionen ab, Sie erhalten nach der Ersteinschätzung einen Festpreis.' },
];

export default function Page() {
    return (
        <PageShell path={path} crumb="MCP-Server" h1="MCP-Server entwickeln lassen"
            lead="Ein MCP-Server macht Ihre Software für ChatGPT und Claude nutzbar. Er bietet genau die Funktionen an, die Sie freigeben, und prüft jede Anfrage selbst." cta="Anwendung beschreiben"
            schema={{ '@type': 'Service', name: 'Entwicklung individueller MCP-Server', description: DESC }} faq={faq}
            form={{ topic: 'ki', title: 'Anwendung beschreiben', text: 'Welche Software soll angebunden werden, und was soll der Assistent darin tun? Eine vorhandene API-Dokumentation hilft bei der Einschätzung.', submit: 'Machbarkeit prüfen lassen' }}>
            <Section title="Beispiel: der MCP-Server dieser Website" text="Neue Artikel und Seiten auf webseite.hamburg lassen sich über einen eigenen MCP-Server anlegen. Das sind seine wichtigsten Funktionen.">
                <div className="sw-table"><table>
                    <thead><tr><th scope="col">Funktion</th><th scope="col">Aufgabe</th><th scope="col">Zugriff</th></tr></thead>
                    <tbody>{tools.map(([n, d, a]) => <tr key={n}><td><code>{n}</code></td><td data-label="Aufgabe">{d}</td><td data-label="Zugriff">{a}</td></tr>)}</tbody>
                </table></div>
                <p className="cc-fine">Der Assistent ist angewiesen, erst auf Ihre ausdrückliche Freigabe zu veröffentlichen. Handgebaute Seiten wie diese hier sind Code und für ihn gesperrt.</p>
            </Section>
            <Section title="Was der Server selbst durchsetzt" text="Diese Regeln gelten unabhängig davon, was im Chat steht. Die Freigabe vor dem Veröffentlichen ist ein Schritt im Chat, eine zusätzliche Sperre baue ich auf Wunsch ein.">
                <ul className="cc-ticks">
                    {['Anmeldung über OAuth mit kurzlebigen Zugriffsschlüsseln', 'Lesende und schreibende Funktionen getrennt gekennzeichnet', 'Eingaben werden geprüft und bereinigt, unzulässige Texte abgelehnt', 'Jeder neue Seiteninhalt wird als Revision gespeichert', 'Vorschau mit privatem, zeitlich begrenztem Link'].map((t) => <li key={t}><CheckIcon /> {t}</li>)}
                </ul>
            </Section>
            <Section title="Erfahrung aus dem Einsatz">
                <div className="sw-prose">
                    <p>Neben dem Server für webseite.hamburg habe ich zwei weitere für Kundenwebsites gebaut. Einer läuft auf einer öffentlichen Website, der andere auf einer geschützten Projektseite, auf der eine Fahrschule ihre neue Website vorbereitet. <Link href="/referenzen/website-per-chat">Zum Bericht über die Fahrschule</Link></p>
                    <p>Wenn Sie keine eigene Software haben und nur Ihre Website im Chat pflegen möchten, ist <Link href="/website-per-chat-verwalten">Website per ChatGPT verwalten</Link> der kürzere Weg.</p>
                </div>
            </Section>
        </PageShell>
    );
}
