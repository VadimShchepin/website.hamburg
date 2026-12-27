import Link from 'next/link';
import PageShell, { Section, pageMeta } from '../../../src/components/chatcms/PageShell';
import RequestTabs from '../../../src/components/chatcms/RequestTabs';
import { ArrowIcon, CheckIcon, ClaudeIcon, GptIcon } from '../../../src/components/chatcms/Icons';

const path = '/leistungen/ki-integration';
const DESC = 'Ich verbinde ChatGPT oder Claude mit Website, Shop und Unternehmenssoftware. Sie legen fest, was der Assistent darf und was Sie freigeben. Ab 990 €.';

export const metadata = pageMeta({ path, title: 'KI-Integration für Unternehmen in Hamburg', description: DESC });

const requests = [
    { ask: 'Erstelle eine Seite für unsere neue Leistung.', status: 'live', label: 'Umgesetzt', does: 'legt Text, Aufbau und Menüeintrag als Entwurf auf Ihrer Website an.', you: 'prüfen die Vorschau und geben sie frei.', then: 'ist die Seite online. Die vorherige Fassung bleibt gespeichert.' },
    { ask: 'Bereite aus meiner Sprachnachricht ein Angebot vor.', status: 'live', label: 'Funktionsfähige Demo', does: 'erkennt Leistungen und Mengen und ordnet Preise aus Ihrer Preisliste zu.', you: 'ergänzen fehlende Angaben und prüfen jede Position.', then: 'entsteht das PDF. Ohne vollständige Preise bleibt es gesperrt.' },
    { ask: 'Ändere unsere Öffnungszeiten für nächste Woche.', status: 'live', label: 'In einem Pilotprojekt eingerichtet', does: 'ändert die Zeiten an der zentralen Stelle, aus der alle Seiten sie beziehen.', you: 'sehen vorher, welche Seiten betroffen sind.', then: 'stehen überall dieselben Zeiten.' },
    { ask: 'Welche Kundenanfragen sind noch offen?', status: 'idea', label: 'Beispiel, abhängig von Ihrem System', does: 'liest die offenen Vorgänge aus Ihrem CRM oder Postfach.', you: 'legen fest, welche Daten er sehen darf.', then: 'erhalten Sie eine Liste mit Alter und nächstem Schritt.' },
    { ask: 'Bereite unsere nächste Rabattaktion vor.', status: 'idea', label: 'Beispiel, abhängig von Ihrem System', does: 'stellt Produkte, Preise und Texte der Aktion als Vorschlag zusammen.', you: 'bestätigen Preise und Laufzeit.', then: 'gehen die Änderungen in den Shop.' },
];

const faq = [
    { q: 'Was kostet eine KI-Integration?', a: 'Die Anbindung einer bestehenden Website beginnt bei 990 € einmalig. Integrationen über mehrere Unternehmenssysteme beginnen bei 20.000 €. Für die Automatisierung eines einzelnen Arbeitsablaufs erhalten Sie nach der kostenlosen Ersteinschätzung ein Festpreisangebot. Kosten für ChatGPT oder Claude kommen hinzu.' },
    { q: 'Brauche ich einen bezahlten ChatGPT- oder Claude-Tarif?', a: 'Für die meisten Aufgaben ja. Ob ein Assistent über eigene Anbindungen Daten nur lesen oder auch ändern darf, hängt vom Tarif und von den Einstellungen Ihres Unternehmenskontos ab. Das prüfe ich vor dem Angebot.' },
    { q: 'Welche Daten bekommt der KI-Anbieter zu sehen?', a: 'Die Daten, die der Assistent für eine Aufgabe abruft, werden beim Anbieter verarbeitet. Deshalb begrenze ich den Zugriff auf das Nötige. Bei personenbezogenen Daten klären Sie vorab mit Ihrem Datenschutzbeauftragten Rechtsgrundlage und Auftragsverarbeitung, ich liefere dafür die technische Beschreibung.' },
    { q: 'Funktioniert das mit unserer Branchensoftware?', a: 'Wenn sie eine Schnittstelle oder einen brauchbaren Export hat, in der Regel ja. Fehlt beides, sage ich Ihnen das, bevor Kosten entstehen.' },
];

export default function Page() {
    return (
        <PageShell path={path} crumb="KI-Integration" h1="KI-Integration für Unternehmen in Hamburg"
            lead="Ich verbinde ChatGPT oder Claude mit Ihrer Website, Ihrem Onlineshop und Ihrer Software. Aufgaben erledigen Sie dann im Chat. Sie entscheiden, was der Assistent selbst tun darf und was Sie persönlich freigeben."
            schema={{ '@type': 'Service', name: 'KI-Integration für Unternehmen', description: DESC }} faq={faq}
            form={{ topic: 'ki', title: 'Aufgabe beschreiben', text: 'Nennen Sie eine Aufgabe, die Sie oder Ihr Team regelmäßig Zeit kostet. Ich prüfe, ob und wie sie sich anbinden lässt.', submit: 'Machbarkeit prüfen lassen' }}>
            <Section title="Aufgaben im Chat" text="Drei dieser Aufgaben habe ich bereits gebaut, zwei zeigen, was mit passenden Systemen möglich ist. Der Status steht jeweils dabei.">
                <RequestTabs items={requests} />
                <p className="lp-more"><Link href="/referenzen/angebote-per-sprache" className="cc-link">Angebote per Sprache ausprobieren <ArrowIcon size={16} /></Link></p>
            </Section>
            <Section title="Ihre bestehenden Systeme bleiben" text="Zwischen Assistent und Software liegt eine eigene Verbindung. Sie kennt die erlaubten Aktionen und hält sich daran, unabhängig davon, was im Chat steht.">
                <div className="sw-map">
                    <div><h3>Ihr Assistent</h3><ul><li><GptIcon size={22} /> ChatGPT</li><li><ClaudeIcon size={22} /> Claude</li></ul></div>
                    <ArrowIcon size={26} />
                    <div className="is-mid"><h3>Verbindung</h3><ul><li><CheckIcon /> Anmeldung und Rechte</li><li><CheckIcon /> Vorschau und Freigabe</li><li><CheckIcon /> Frühere Fassungen</li></ul></div>
                    <ArrowIcon size={26} />
                    <div><h3>Ihre Systeme</h3><ul><li>Website und CMS</li><li>Onlineshop</li><li>CRM und Buchhaltung</li><li>Eigene Software und Dokumente</li></ul></div>
                </div>
                <p className="cc-fine">Andere Assistenten sind möglich, wenn sie denselben offenen Standard (MCP) unterstützen. Das teste ich vor der Zusage.</p>
            </Section>
            <Section title="Der passende Einstieg" text="Beginnen Sie mit einer Aufgabe, die oft vorkommt und deren Ergebnis Sie leicht prüfen können.">
                <div className="sw-cards">
                    <div className="sw-card"><h3>Website im Chat pflegen</h3><p className="lp-price">ab 990 €</p><p>Texte, Seiten und Preise Ihrer bestehenden Website ändern.</p><Link href="/website-per-chat-verwalten" className="cc-link">Website prüfen</Link></div>
                    <div className="sw-card"><h3>Einen Ablauf automatisieren</h3><p className="lp-price">Festpreis nach Ersteinschätzung</p><p>Ein wiederkehrender Vorgang mit klarem Anfang und Ende.</p><Link href="/leistungen/prozessautomatisierung" className="cc-link">Zeitaufwand berechnen</Link></div>
                    <div className="sw-card"><h3>Mehrere Systeme verbinden</h3><p className="lp-price">ab 20.000 €</p><p>CRM, Buchhaltung und interne Abläufe mit eigenem Rechtekonzept.</p><Link href="/leistungen/api-integration" className="cc-link">Schnittstellen ansehen</Link></div>
                </div>
            </Section>
        </PageShell>
    );
}
