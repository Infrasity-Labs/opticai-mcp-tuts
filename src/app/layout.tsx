import './global.css';
import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Source_Serif_4 } from 'next/font/google';
import { RootProvider } from 'fumadocs-ui/provider/next';
import type { ReactNode } from 'react';
import { SiteHeader } from '@/components/site-header';

const sans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const mono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });
// Claude's reply text is a serif; this is the closest free match.
const serif = Source_Serif_4({ variable: '--font-serif', subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: { default: 'Optic MCP Tutorials', template: '%s · Optic Tutorials' },
  description:
    'Step-by-step guides for using Optic from Claude over MCP: AI visibility, prompts, competitors, Reddit and audits.',
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${serif.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <RootProvider
          search={{ options: { api: '/api/search' } }}
          theme={{ defaultTheme: 'system', enableSystem: true }}
        >
          <SiteHeader />
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
