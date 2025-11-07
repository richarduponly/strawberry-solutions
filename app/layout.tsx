import { Inter } from 'next/font/google'
import { Metadata } from 'next'
import './globals.css'
import {JSX} from "react";
import { LanguageProvider } from './LanguageContext'

const inter = Inter({
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-inter',
})

export const metadata: Metadata = {
    title: {
        default: 'Strawberry Solutions BV - Strategic Marketing for Content Creators',
        template: '%s | Strawberry Solutions BV'
    },
    description: 'Belgian digital marketing agency specializing in strategic marketing, audience growth, and monetization for content creators across YouTube, TikTok, Instagram, and podcasts. Serving creators since 2022.',
    keywords: [
        'creator marketing',
        'content creator agency',
        'digital marketing Belgium',
        'YouTube marketing',
        'TikTok marketing',
        'influencer marketing',
        'content strategy',
        'creator monetization',
        'social media marketing',
        'Belgium marketing agency',
        'Mechelen',
        'creator business growth',
        'multi-platform marketing',
        'data-driven marketing'
    ],
    authors: [{ name: 'Strawberry Solutions BV', url: 'https://getstrawberrysolutions.com' }],
    creator: 'Strawberry Solutions BV',
    publisher: 'Strawberry Solutions BV',
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://getstrawberrysolutions.com',
        siteName: 'Strawberry Solutions BV',
        title: 'Strawberry Solutions BV - Strategic Marketing for Content Creators',
        description: 'Belgian digital marketing agency specializing in creator growth, monetization, and multi-platform content strategy. Serving creators since 2022.',
        images: [
            {
                url: 'https://getstrawberrysolutions.com/og-image.jpg',
                width: 1200,
                height: 630,
                alt: 'Strawberry Solutions BV - Creator Marketing Agency',
                type: 'image/jpeg',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Strawberry Solutions BV - Strategic Marketing for Content Creators',
        description: 'Belgian digital marketing agency specializing in creator growth and monetization. Serving creators since 2022.',
        images: ['https://getstrawberrysolutions.com/og-image.jpg'],
        creator: '@StrawberrySolBV',
    },
    alternates: {
        canonical: 'https://getstrawberrysolutions.com',
    },
    category: 'Digital Marketing',
    classification: 'Business',
    verification: {
        // Add your verification codes here when available
        // google: 'your-google-verification-code',
        // yandex: 'your-yandex-verification-code',
        // bing: 'your-bing-verification-code',
    },
    other: {
        'company-name': 'Strawberry Solutions BV',
        'company-location': 'Mechelen, Belgium',
        'business-type': 'Digital Marketing Agency',
        'service-area': 'Global',
        'founded': '2022',
    },
}

interface RootLayoutProps {
    children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps): JSX.Element {
    return (
        <html lang="en" className={`scroll-smooth ${inter.variable}`} suppressHydrationWarning>
        <head>
            <link rel="icon" href="/favicon.ico" sizes="any" />
            <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
            <link rel="manifest" href="/manifest.json" />
            <meta name="theme-color" content="#000000" />
            <meta name="color-scheme" content="dark light" />
            <script dangerouslySetInnerHTML={{
                __html: `
                        (function() {
                            try {
                                const theme = localStorage.getItem('theme');
                                const html = document.documentElement;
                                
                                if (theme === 'dark') {
                                    html.classList.add('dark');
                                    html.style.colorScheme = 'dark';
                                } else {
                                    html.classList.remove('dark');
                                    html.style.colorScheme = 'light';
                                }
                            } catch (e) {
                                console.error('Theme init error:', e);
                            }
                        })();
                    `
            }} />
        </head>
        <body className={inter.className} suppressHydrationWarning>
        <LanguageProvider>
            {children}
        </LanguageProvider>
        </body>
        </html>
    )
}