'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowIcon } from './Icons';

const WEEKS = 46; // 52 minus vacation and public holidays, stated next to the result

export default function TimeCalculator() {
    const [minutes, setMinutes] = useState(20);
    const [perWeek, setPerWeek] = useState(10);
    const hours = Math.round((minutes * perWeek * WEEKS) / 60);
    return (
        <div className="tc2">
            <div className="tc2-in">
                <label>
                    <span>Dauer je Vorgang <b>{minutes} Minuten</b></span>
                    <input type="range" min="5" max="120" step="5" value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} aria-valuetext={`${minutes} Minuten`} />
                </label>
                <label>
                    <span>Vorgänge pro Woche <b>{perWeek}</b></span>
                    <input type="range" min="1" max="60" step="1" value={perWeek} onChange={(e) => setPerWeek(Number(e.target.value))} />
                </label>
                <p className="cc-fine">Gerechnet mit {WEEKS} Arbeitswochen im Jahr. Voreingestellt sind Beispielwerte.</p>
            </div>
            <div className="tc2-out">
                <output><strong>{hours.toLocaleString('de-DE')} Stunden</strong> Arbeitszeit im Jahr</output>
                <p>So viel Zeit steckt heute in dieser Aufgabe. Welcher Teil davon wegfallen kann, zeigt sich, wenn ich den Ablauf mit Ihnen durchgehe.</p>
                <Link href={`/kontakt?thema=automatisierung&minuten=${minutes}&woche=${perWeek}`} className="vx-btn vx-btn-dark" data-umami-event="time-calculator">Diesen Ablauf besprechen <ArrowIcon /></Link>
            </div>
        </div>
    );
}
