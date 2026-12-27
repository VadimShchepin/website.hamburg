import Link from 'next/link';
import PageShell, { Section, pageMeta } from '../../../src/components/chatcms/PageShell';
import TaskCheck from '../../../src/components/chatcms/TaskCheck';

const path = '/leistungen/wordpress-chatgpt';
const DESC = 'WordPress mit ChatGPT oder Claude verbinden: Plugin, MCP Adapter oder eigene Anbindung im Vergleich. Einrichtung mit Entwürfen und Freigabe ab 990 €.';

export const metadata = pageMeta({ path, title: 'WordPress mit ChatGPT verbinden: Wege und Einrichtung', description: DESC });

const faq = [
    { q: 'Kann ChatGPT direkt in WordPress schreiben?', a: 'Ja, über eine Anbindung wie den MCP Adapter und mit einem ChatGPT-Tarif, der schreibende Verbindungen erlaubt. Ohne Anbindung bleibt es beim Kopieren von Texten.' },
    { q: 'Funktioniert das mit Elementor?', a: 'Texte in bestehenden Elementor-Seiten lassen sich gezielt ändern, dafür braucht es eine Anbindung, die das Datenformat von Elementor kennt. Größere Umbauten am Layout mache ich weiterhin im Editor.' },
    { q: 'Welche WordPress-Version brauche ich?', a: 'Der offizielle MCP Adapter setzt laut Plugin-Verzeichnis WordPress 6.9 oder neuer voraus. Ältere Installationen aktualisiere ich vorher, mit Sicherung und Test der Plugins.' },
    { q: 'Ist das sicher?', a: 'Der Assistent bekommt ein eigenes Benutzerkonto mit begrenzten Rechten. Neue Inhalte entstehen als Entwurf, und vor der Einrichtung wird die Website gesichert.' },
];

export default function Page() {
    return (
        <PageShell path={path} crumb="WordPress mit ChatGPT" h1="WordPress mit ChatGPT verbinden"
            lead="Beiträge, Seiten und Texte entstehen im Chat und landen als Entwurf in Ihrem WordPress. Sie prüfen und veröffentlichen. Ihr Theme und Ihre Plugins bleiben, wie sie sind." cta="Meine Website prüfen" ctaHref="#check"
            schema={{ '@type': 'Service', name: 'WordPress mit ChatGPT oder Claude verbinden', description: DESC }} faq={faq}>
            <Section title="Drei Wege im Vergleich" text="Welcher passt, hängt davon ab, wo Sie arbeiten möchten und wie Ihre Seiten gebaut sind.">
                <div className="sw-table"><table>
                    <thead><tr><th scope="col">Weg</th><th scope="col">Geeignet für</th><th scope="col">Grenzen</th></tr></thead>
                    <tbody>
                        <tr><th scope="row">KI-Plugin in WordPress</th><td data-label="Geeignet für">Texte im Editor schreiben und umformulieren</td><td data-label="Grenzen">Sie arbeiten weiter in WordPress, oft kommen Kosten für einen API-Zugang hinzu</td></tr>
                        <tr><th scope="row">Offizieller MCP Adapter</th><td data-label="Geeignet für">WordPress aus ChatGPT oder Claude heraus bedienen</td><td data-label="Grenzen">Welche Aktionen es gibt, muss erst freigeschaltet oder ergänzt werden</td></tr>
                        <tr><th scope="row">Eigene Anbindung</th><td data-label="Geeignet für">Elementor-Seiten, eigene Inhaltstypen, feste Freigaberegeln</td><td data-label="Grenzen">Einmaliger Entwicklungsaufwand</td></tr>
                    </tbody>
                </table></div>
                <p className="cc-fine">Mehr zum MCP Adapter im <a href="https://developer.wordpress.org/news/2026/02/from-abilities-to-ai-agents-introducing-the-wordpress-mcp-adapter/" target="_blank" rel="noopener noreferrer" className="cc-link">Entwicklerblog von WordPress</a>.</p>
            </Section>
            <Section title="Einrichtung ab 990 €" text="Wenn der offizielle Adapter genügt, nehme ich ihn. Bezahlt wird die Einrichtung für Ihre Aufgaben.">
                <div className="sw-cards">
                    <div className="sw-card"><h3>Prüfung</h3><p>WordPress-Version, Theme, Page-Builder und Plugins, dazu Ihr Tarif bei ChatGPT oder Claude.</p></div>
                    <div className="sw-card"><h3>Rechte</h3><p>Eigenes Benutzerkonto für den Assistenten, freigeschaltet sind nur die vereinbarten Aktionen.</p></div>
                    <div className="sw-card"><h3>Übergabe</h3><p>Wir ändern gemeinsam eine echte Seite, vom Chat über den Entwurf bis zur Veröffentlichung.</p></div>
                </div>
            </Section>
            <Section title="Erfahrung mit WordPress im laufenden Betrieb">
                <div className="sw-prose">
                    <p>Für ein Umzugsunternehmen aus Hamburg habe ich Inhalte einer zweisprachigen Elementor-Website über einen MCP-Server gepflegt, Seite für Seite auf der laufenden Website. Der Assistent liest dabei zuerst den aktuellen Stand und ändert dann nur die betroffene Stelle. So bleibt das Layout erhalten.</p>
                    <p>Was WordPress sonst an Pflege braucht, steht im Ratgeber <Link href="/wissen/wordpress-sicherheit-wartung">WordPress absichern und warten</Link>.</p>
                </div>
            </Section>
            <section className="cc-sec cc-grain" id="check">
                <div className="container">
                    <div className="cc-head"><h2>Eigene Website prüfen</h2><p>Tragen Sie die Adresse ein. Das System wird erkannt, wenn die Website es preisgibt, danach wählen Sie Ihre Aufgaben.</p></div>
                    <TaskCheck autoFocus={false} />
                </div>
            </section>
        </PageShell>
    );
}
