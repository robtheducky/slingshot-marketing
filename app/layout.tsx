import type { Metadata } from 'next';
import { Atkinson_Hyperlegible, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Analytics } from '@vercel/analytics/next';

export const metadata: Metadata = {
  title: 'Slingshot IEP',
  description: 'Upload your child\'s IEP, log what you notice at home, and walk into the meeting with a record tied to each goal. Built by a BCASE-certified special education advocate.',
  openGraph: {
    title: 'Slingshot IEP',
    description: 'No parent should walk into an IEP meeting alone.',
    url: 'https://slingshotiep.com',
    siteName: 'Slingshot IEP',
    type: 'website',
  },
};

// Atkinson Hyperlegible: designed by the Braille Institute for readers with low vision.
const atkinson = Atkinson_Hyperlegible({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-sans',
});

// Plus Jakarta Sans for headings: the app's own display face, so the site and
// the product read as one thing. Body text stays Atkinson Hyperlegible.
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${atkinson.variable} ${jakarta.variable}`}>
      <body className="min-h-screen antialiased flex flex-col font-sans bg-[#F5F2F7]">
        <div className="flex-1">{children}</div>
        <footer className="border-t border-[#E2DCE8] px-6 py-5">
          <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-3 text-xs text-[#5A5068]">
            <span>2026 Slingshot Labs Benefit LLC</span>
            <div className="flex gap-5">
              <a href="/privacy"          className="hover:text-[#2E2443] transition-colors">Privacy Policy</a>
              <a href="/terms"            className="hover:text-[#2E2443] transition-colors">Terms of Use</a>
              <a href="mailto:hello@slingshotiep.com" className="hover:text-[#2E2443] transition-colors">Contact</a>
            </div>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
