/** @type {import('next').NextConfig} */
const nextConfig = {
    trailingSlash: false,
    async headers() {
        return [
            {
                source: '/_next/static/(.*)',
                headers: [
                    { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
                ],
            },
            {
                // Redesign mockups: never index, they are pitch previews
                source: '/redesign/:path*',
                headers: [
                    { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
                ],
            },
            {
                // Connector previews: private, never indexed
                source: '/vorschau',
                headers: [
                    { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
                    { key: 'Cache-Control', value: 'private, no-store' },
                ],
            },
            {
                source: '/(.*)',
                headers: [
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'X-Frame-Options', value: 'DENY' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
                ],
            },
        ];
    },
    async rewrites() {
        return [
            // Client year reviews, each hosted in its own Vercel project so the content stays out of this public repo.
            // noindex comes from those projects' headers and the page itself.
            {
                source: '/blitz-2026',
                destination: 'https://blitz-jahr-2026.vercel.app/blitz-2026',
            },
            {
                source: '/blitz-2026/:path+',
                destination: 'https://blitz-jahr-2026.vercel.app/blitz-2026/:path+',
            },
            {
                source: '/gl-sommer-2026',
                destination: 'https://gl-sommer-jahr-2026.vercel.app/gl-sommer-2026',
            },
            {
                source: '/gl-sommer-2026/:path+',
                destination: 'https://gl-sommer-jahr-2026.vercel.app/gl-sommer-2026/:path+',
            },
            {
                source: '/dybeauty-2026',
                destination: 'https://dybeauty-jahr-2026.vercel.app/dybeauty-2026',
            },
            {
                source: '/dybeauty-2026/:path+',
                destination: 'https://dybeauty-jahr-2026.vercel.app/dybeauty-2026/:path+',
            },
            // Serve static redesign mockup bundles from public/redesign/<slug>/
            {
                source: '/redesign/:slug',
                destination: '/redesign/:slug/index.html',
            },
            // Language roots inside a bundle, e.g. /redesign/hejzel/pl
            {
                source: '/redesign/:slug/:lang(de|pl|en)',
                destination: '/redesign/:slug/:lang/index.html',
            },
        ];
    },
    async redirects() {
        return [
            // Trailing slash -> no trailing slash
            {
                source: '/:path+/',
                destination: '/:path+',
                permanent: true,
            },
            // Prices live on the services page; /preise is what people type
            {
                source: '/preise',
                destination: '/leistungen',
                permanent: true,
            },
        ];
    },
};

export default nextConfig;
