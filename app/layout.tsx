import type { Metadata } from 'next';
import { Playfair_Display, Raleway, Lato, Roboto_Mono } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const raleway = Raleway({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-body',
  display: 'swap',
});

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Dosa.Inn — South Indian Restaurant in Manicktala, Kolkata | ⭐ 4.9 Rating',
  description: "Dosa.Inn — Kolkata's most loved South Indian vegetarian restaurant in Manicktala. Crispy dosas, filter coffee & more. Priced ₹1-₹200. Rating: 4.9/5 (129 reviews). Call 091474 20026.",
  keywords: ['dosa restaurant Kolkata', 'South Indian food Manicktala', 'vegetarian restaurant Kolkata', 'sweet corn cheese dosa', 'best dosa Kolkata'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${raleway.variable} ${lato.variable} ${robotoMono.variable} scroll-smooth`}>
      <body suppressHydrationWarning className="bg-surface text-text-dark font-body">
        {children}
      </body>
    </html>
  );
}
