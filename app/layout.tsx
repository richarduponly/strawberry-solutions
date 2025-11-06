import { Inter } from 'next/font/google'
import { Metadata } from 'next'
import './globals.css'
import {JSX} from "react";

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
    title: 'Strawberry Solutions BV - Strategic Marketing for Creators',
    description: 'Strategic marketing and data-driven growth for content creators. Expert content strategy, community management, and growth solutions.',
    keywords: 'creator marketing, content creation, digital marketing, influencer marketing, brand growth, Belgium',
    authors: [{ name: 'Strawberry Solutions BV' }],
    creator: 'Strawberry Solutions BV',
    publisher: 'Strawberry Solutions BV',
    robots: 'index, follow',
    openGraph: {
        title: 'Strawberry Solutions BV - Strategic Marketing for Creators',
        description: 'Strategic marketing and data-driven growth for content creators.',
        url: 'https://getstrawberrysolutions.com',
        siteName: 'Strawberry Solutions BV',
        locale: 'en_US',
        type: 'website',
        images: [
            {
                url: 'https://getstrawberrysolutions.com/og-image.jpg',
                width: 1200,
                height: 630,
                alt: 'Strawberry Solutions BV - Marketing Excellence',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Strawberry Solutions BV - Strategic Marketing for Creators',
        description: 'Strategic marketing and data-driven growth for content creators.',
        images: ['https://getstrawberrysolutions.com/og-image.jpg'],
    },
}

interface RootLayoutProps {
    children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps): JSX.Element {
    return (
        <html lang="en" className="scroll-smooth">
        <body className={inter.className}>{children}</body>
        </html>
    )
}