'use client';

import Link from 'next/link';
import { useI18n } from '@/lib/i18n';

export function Footer() {
  const { t } = useI18n();

  const footerLinks = {
    product: [
      { label: t.landing.featuresTitle.split(' ').slice(0, 2).join(' '), href: '#features' },
      { label: t.landing.pricingTitle.split(' ').slice(0, 2).join(' '), href: '#pricing' },
      { label: t.landing.faqTitle.split(' ').slice(0, 2).join(' '), href: '#faq' },
    ],
    company: [
      { label: t.landing.footerAbout, href: '#' },
      { label: t.landing.footerBlog, href: '#' },
      { label: t.landing.footerCareers, href: '#' },
    ],
    resources: [
      { label: t.landing.footerDocumentation, href: '#' },
      { label: t.landing.footerSupport, href: '#' },
      { label: t.landing.footerApiReference, href: '#' },
    ],
    legal: [
      { label: t.landing.footerPrivacy, href: '#' },
      { label: t.landing.footerTerms, href: '#' },
      { label: t.landing.footerContact, href: '#' },
    ],
  };

  return (
    <footer className="border-t border-white/5 bg-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                <span className="text-white font-bold text-sm">L</span>
              </div>
              <span className="text-xl font-bold text-white">LifeOS</span>
            </div>
            <p className="text-white/60 text-sm">{t.landing.footerDescription}</p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">{t.landing.footerProduct}</h3>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">{t.landing.footerCompany}</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">{t.landing.footerResources}</h3>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">{t.landing.footerLegal}</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-8 pt-8 text-center">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} LifeOS. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
