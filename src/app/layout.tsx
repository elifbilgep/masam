import type { Metadata } from 'next';
import { dmSans, instrumentSerif, pixelFont } from '@/lib/fonts';
import './globals.css';

export const metadata: Metadata = {
  title: 'Wraith Desk Studio | Yapay Zeka ile Masa Tasarımı',
  description: 'Yapay zeka ile hayalindeki masa düzeneğini tasarla. Fotoğraf yükle, sıfırdan hayal et veya 3D olarak kur.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${dmSans.variable} ${instrumentSerif.variable} ${pixelFont.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
