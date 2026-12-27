import Link from 'next/link';
import PageShell, { Section, pageMeta } from '../../src/components/chatcms/PageShell';

const path = '/partner';
const DESC = 'Entwicklungspartner für IT-Dienstleister, Berater, Designer und Marketing-Freelancer: Sie stellen den Kontakt her, ich übernehme Technik und Umsetzung.';

// Not indexed until the commission terms are final.
export const metadata = { ...pageMeta({ path, title: 'Partner werden: Webentwicklung und Software aus Hamburg', description: DESC }), robots: { index: false, follow: true } };

const faq = [
    { q: 'Wie hoch ist die Provision?', a: 'Wir vereinbaren sie schriftlich, bevor Sie den ersten Kontakt herstellen. Voraussetzung ist, dass aus der Empfehlung ein Auftrag wird.' },
    { q: 'Muss ich verkaufen oder Kunden kalt ansprechen?', a: 'Nein. Sie stellen mich vor, wenn ein Unternehmen eine konkrete Aufgabe hat und mit der Weitergabe einverstanden ist. Kaltanrufe und Massenmails möchte ich ausdrücklich nicht.' },
    { q: 'Wer ist Vertragspartner des Kunden?', a: 'Bei einer Empfehlung schließt der Kunde den Vertrag direkt mit mir. Wenn Sie mich als Entwickler in Ihr eigenes Projekt holen, bleiben Sie Vertragspartner und ich arbeite in Ihrem Auftrag.' },
    { q: 'Bleibt der Kunde mein Kunde?', a: 'Die Beziehung zu Ihrem Kunden bleibt bei Ihnen. Welche Leistungen Sie selbst anbieten und welche ich übernehme, halten wir vor dem ersten Projekt schriftlich fest.' },
];

export default function Page() {
    return (
        <PageShell path={path} parent={null} crumb="Partner" h1="Sie kennen die Unternehmen. Ich kümmere mich um die Technik."
            lead="Sie können mich für technische Aufgaben in Ihren Projekten beauftragen oder Ihren Kunden empfehlen. Für erfolgreiche Empfehlungen vereinbaren wir eine Provision." cta="Partnerschaft anfragen"
            schema={{ '@type': 'WebPage', name: 'Partner von webseite.hamburg', description: DESC }} faq={faq}
            form={{ topic: 'partner', title: 'Partnerschaft anfragen', text: 'Schreiben Sie kurz, welche Unternehmen Sie betreuen und welche Anfragen dort auftauchen. Kundennamen brauche ich dafür nicht.' }}>
            <Section title="Zwei Arten der Zusammenarbeit">
                <div className="sw-paths">
                    <div className="sw-path"><h3>Empfehlung</h3><p>Sie stellen den Kontakt mit Einverständnis des Unternehmens her. Ich übernehme Gespräch, Angebot, Umsetzung und Betreuung. Kommt ein Auftrag zustande, erhalten Sie die vereinbarte Provision.</p></div>
                    <div className="sw-path"><h3>Entwicklung in Ihrem Projekt</h3><p>Sie führen das Projekt und die Kundenbeziehung, ich liefere den technischen Teil zum Festpreis. Ob ich gegenüber Ihrem Kunden auftrete, legen wir vorher fest.</p></div>
                </div>
            </Section>
            <Section title="Passende Partner" text="Entscheidend ist der persönliche Kontakt zu Unternehmen, die Größe Ihres Netzwerks ist zweitrangig.">
                <div className="sw-cards">
                    <div className="sw-card"><h3>IT-Dienstleister und Systemhäuser</h3><p>Ihre Kunden fragen nach Website, Formularen oder einer Verbindung zwischen zwei Programmen.</p></div>
                    <div className="sw-card"><h3>Unternehmens- und Prozessberater</h3><p>Sie haben den Ablauf bereits analysiert, jetzt fehlt die Software dafür.</p></div>
                    <div className="sw-card"><h3>Marketing, Design und Fotografie</h3><p>Sie liefern Konzept oder Bilder und brauchen jemanden, der sie sauber umsetzt.</p></div>
                </div>
            </Section>
            <Section title="Was ich für Ihre Kunden baue">
                <ul className="lp-articles">
                    {[['/leistungen/webdesign', 'Websites'], ['/leistungen/e-commerce-entwicklung', 'Onlineshops'], ['/leistungen/ki-integration', 'KI-Integration'], ['/leistungen/prozessautomatisierung', 'Prozessautomatisierung'], ['/leistungen/softwareentwicklung', 'Individuelle Software'], ['/referenzen', 'Referenzen ansehen']].map(([h, l]) => <li key={h}><Link href={h}>{l}</Link></li>)}
                </ul>
            </Section>
        </PageShell>
    );
}
