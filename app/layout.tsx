import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Header from '@/components/Header/Header';
import Relogio from '@/components/Relogio/Relogio';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'React & Next.js | DIW',
  description: 'Laboratórios 9, 10 e 11 de Desenvolvimento de Interfaces Web (React e Next.js)',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const data = new Date();

  return (
    <html lang="pt" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-screen flex-col items-center gap-4 bg-white p-4 md:p-12">
        <Header />
        <main className="min-h-[70vh] w-full max-w-5xl rounded-2xl bg-blue-200 p-5">
          {children}
        </main>
        <footer className="flex flex-wrap items-center justify-center gap-4 text-sm">
          <span>DIW {data.getFullYear()}</span>
          <Relogio />
        </footer>
      </body>
    </html>
  );
}
