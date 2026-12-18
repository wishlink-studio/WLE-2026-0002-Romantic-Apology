import type { Metadata } from 'next';
import { Cormorant_Garamond, Noto_Sans_Myanmar, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const notoMyanmar = Noto_Sans_Myanmar({
  subsets: ['myanmar'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-myanmar',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-editorial',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'I’m Truly Sorry, My Love ♥ — WishLink Events',
  description:
    'A romantic animated interactive apology letter crafted with love by WishLink Events (WishLink Studio).',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="my"
      className={`${notoMyanmar.variable} ${cormorant.variable} ${jakarta.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-rose-500/40 selection:text-white">
        {children}
      </body>
    </html>
  );
}
