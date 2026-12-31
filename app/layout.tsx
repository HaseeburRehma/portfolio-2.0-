import type { Metadata } from 'next';
import { Anton, Geist, Geist_Mono } from 'next/font/google';
import { ReactLenis } from 'lenis/react';

import 'lenis/dist/lenis.css';
import './globals.css';
import Footer from '@/components/Footer';
import { GENERAL_INFO } from '@/lib/data';
import Navbar from '@/components/Navbar';
import Analytics from '@/components/Analytics';
import ContactDialog from '@/components/ContactDialog';
import CustomCursor from '@/components/CustomCursor';
import SiteMotion from '@/components/SiteMotion';

const antonFont = Anton({
    weight: '400',
    style: 'normal',
    subsets: ['latin'],
    variable: '--font-anton',
});

// Variable fonts (all weights in one file).
const geist = Geist({
    subsets: ['latin'],
    variable: '--font-geist',
});

const geistMono = Geist_Mono({
    subsets: ['latin'],
    variable: '--font-geist-mono',
});

const description =
    'Haseeb Ur Rehman is a full-stack developer in Islamabad, Pakistan. He builds websites, web apps and mobile apps with Next.js, React, React Native, Node.js and PostgreSQL.';

export const metadata: Metadata = {
    metadataBase: new URL(GENERAL_INFO.siteUrl),
    title: {
        default: 'Haseeb Ur Rehman | Full-Stack Developer (Next.js, React Native)',
        template: '%s | Haseeb Ur Rehman',
    },
    description,
    applicationName: GENERAL_INFO.name,
    authors: [{ name: GENERAL_INFO.name, url: GENERAL_INFO.siteUrl }],
    creator: GENERAL_INFO.name,
    alternates: { canonical: '/' },
    openGraph: {
        type: 'website',
        url: '/',
        siteName: GENERAL_INFO.name,
        title: 'Haseeb Ur Rehman | Full-Stack Developer',
        description,
        locale: 'en_US',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Haseeb Ur Rehman | Full-Stack Developer',
        description,
    },
    robots: {
        index: true,
        follow: true,
        googleBot: { 'max-image-preview': 'large', 'max-snippet': -1 },
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${antonFont.variable} ${geist.variable} ${geistMono.variable} antialiased`}
            >
                {/* wave shapes used as section edges */}
                <svg width="0" height="0" className="absolute" aria-hidden="true">
                    <defs>
                        <clipPath id="wave" clipPathUnits="objectBoundingBox">
                            <path d="M0,1 V0.42 C0.16,0.02 0.3,0.95 0.52,0.8 C0.72,0.66 0.84,0.05 1,0.36 V1 Z" />
                        </clipPath>
                        <clipPath id="wave-flip" clipPathUnits="objectBoundingBox">
                            <path d="M0,0 V0.58 C0.16,0.98 0.3,0.05 0.52,0.2 C0.72,0.34 0.84,0.95 1,0.64 V0 Z" />
                        </clipPath>
                    </defs>
                </svg>

                <ReactLenis
                    root
                    options={{
                        lerp: 0.1,
                        duration: 1.4,
                    }}
                >
                    <Navbar />
                    <main>{children}</main>
                    <Footer />

                    <ContactDialog />
                    <CustomCursor />
                    <SiteMotion />
                    <Analytics />
                </ReactLenis>
            </body>
        </html>
    );
}
