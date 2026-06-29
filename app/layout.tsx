import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'LifeOS - AI-Powered Life Operating System',
  description: 'Design your future with AI. Get a personalized roadmap for your life in minutes.',
  openGraph: {
    title: 'LifeOS - AI-Powered Life Operating System',
    description: 'Design your future with AI. Get a personalized roadmap for your life in minutes.',
    images: [
      {
        url: 'https://images.pexels.com/photos/5740718/pexels-photo-5740718.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LifeOS - AI-Powered Life Operating System',
    description: 'Design your future with AI. Get a personalized roadmap for your life in minutes.',
    images: [
      {
        url: 'https://images.pexels.com/photos/5740718/pexels-photo-5740718.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
