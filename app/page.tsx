'use client';

import { I18nProvider } from '@/lib/i18n';
import { AuthProvider } from '@/lib/auth';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import {
  Hero,
  Features,
  HowItWorks,
  Testimonials,
  Pricing,
  FAQ,
} from '@/components/landing';

export default function Home() {
  return (
    <I18nProvider>
      <AuthProvider>
        <main className="min-h-screen">
          <Navbar />
          <Hero />
          <Features />
          <HowItWorks />
          <Testimonials />
          <Pricing />
          <FAQ />
          <Footer />
        </main>
      </AuthProvider>
    </I18nProvider>
  );
}
