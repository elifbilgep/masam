import { DM_Sans, Instrument_Serif, Pixelify_Sans } from 'next/font/google';

export const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const instrumentSerif = Instrument_Serif({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

export const pixelFont = Pixelify_Sans({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-pixel',
  display: 'swap',
});
