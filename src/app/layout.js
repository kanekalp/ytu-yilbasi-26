import "./globals.css";
import localFont from 'next/font/local';
import { Lobster } from 'next/font/google';

const satoshiFont = localFont({
  src: '../assets/Satoshi-Variable.ttf',
  display: 'swap',
  variable: '--font-satoshi',
});

const lobsterFont = Lobster({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-lobster',
  display: 'swap',
});

export const metadata = {
  title: "Yıldız'da Yılbaşı Başkadır",
  description: "Birine anonim bir tebessüm gönder!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className={`${satoshiFont.variable} ${lobsterFont.variable}`}>
      <body className="font-sans">
        {children}
      </body>
    </html>
  );
}