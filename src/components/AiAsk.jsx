'use client';

import { useState } from 'react';

// Hero of /leistungen/ai-seo: the visitor's own question, opened in the real assistant.
export default function AiAsk() {
    const [trade, setTrade] = useState('Steuerberater');
    const [place, setPlace] = useState('Hamburg');
    const q = `Ich suche in ${place.trim() || 'Hamburg'}: ${trade.trim() || 'Steuerberater'}. Wen empfiehlst du? Nenne bitte deine Quellen.`;
    const e = encodeURIComponent(q);
    return (
        <div className="hl hl-panel">
            <p className="hl-title">Werden Sie von der KI genannt?</p>
            <div className="hl-two">
                <label>Branche<input value={trade} maxLength={60} onChange={(x) => setTrade(x.target.value)} /></label>
                <label>Ort<input value={place} maxLength={60} onChange={(x) => setPlace(x.target.value)} /></label>
            </div>
            <p className="hl-q">{q}</p>
            <div className="hl-row">
                <a href={`https://chatgpt.com/?q=${e}`} target="_blank" rel="noopener noreferrer" className="vx-btn vx-btn-dark" data-umami-event="ai-ask" data-umami-event-tool="chatgpt">In ChatGPT fragen</a>
                <a href={`https://www.perplexity.ai/search?q=${e}`} target="_blank" rel="noopener noreferrer" className="vx-btn hl-btn-line" data-umami-event="ai-ask" data-umami-event-tool="perplexity">In Perplexity fragen</a>
            </div>
            <p className="hl-note">Die Frage öffnet sich in einem neuen Tab beim jeweiligen Anbieter. Antworten können jedes Mal anders ausfallen.</p>
        </div>
    );
}
