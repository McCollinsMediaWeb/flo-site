import { Poppins, Tajawal } from 'next/font/google';
import './site.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  weight: ['500', '700'],
  variable: '--font-tajawal',
  display: 'swap',
});

export const metadata = { title: 'flo | Trusted clean, every day' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${tajawal.variable}`}>
      <body>{children}</body>
    </html>
  );
}
