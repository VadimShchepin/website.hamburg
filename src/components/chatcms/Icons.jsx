import React from 'react';

// Official brand marks (simple-icons, original brand colors) live in /public/logos.
export function Logo({ name, size = 20, alt = '' }) {
    return <img src={`/logos/${name}.svg`} alt={alt} width={size} height={size} loading="lazy" decoding="async" style={{ display: 'block', flex: 'none' }} />;
}

export const GptIcon = ({ size = 20 }) => <Logo name="openai" size={size} />;
export const ClaudeIcon = ({ size = 20 }) => <Logo name="claude" size={size} />;
export const GeminiIcon = ({ size = 20 }) => <Logo name="googlegemini" size={size} />;

export function CheckIcon({ size = 16 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="20 6 9 17 4 12" />
        </svg>
    );
}

export function ArrowIcon({ size = 18 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
        </svg>
    );
}

export function ExternalIcon({ size = 16 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17L17 7M9 7h8v8" />
        </svg>
    );
}

export const LLM = {
    chatgpt: { label: 'ChatGPT', Icon: GptIcon },
    claude: { label: 'Claude', Icon: ClaudeIcon },
    gemini: { label: 'Gemini', Icon: GeminiIcon },
};
