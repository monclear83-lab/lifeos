'use client';

import { useI18n } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const tiers = [
  {
    name: 'free',
    price: '$0',
    features: [
      '1 roadmap generation',
      'Basic daily tasks',
      'Community support',
      'English language',
    ],
  },
  {
    name: 'pro',
    price: '$19',
    popular: true,
    features: [
      'Unlimited roadmaps',
      'AI Coach chat',
      'PDF export',
      'Priority support',
      'All languages',
      'Goal tracking',
    ],
  },
  {
    name: 'enterprise',
    price: '$99',
    features: [
      'Everything in Pro',
      'Team management',
      'API access',
      'Custom integrations',
      'Dedicated support',
      'SLA guarantee',
    ],
  },
];

export function Pricing() {
  const { t } = useI18n();

  return (
    <section id="pricing" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {t.landing.pricingTitle}
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            {t.landing.pricingSubtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative glass-card rounded-2xl p-8 ${
                tier.popular ? 'ring-2 ring-blue-500/50 glow' : ''
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-medium px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              <h3 className="text-xl font-semibold text-white mb-2">
                {tier.name === 'free' && t.landing.pricingFree}
                {tier.name === 'pro' && t.landing.pricingPro}
                {tier.name === 'enterprise' && t.landing.pricingEnterprise}
              </h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">{tier.price}</span>
                <span className="text-white/60">{t.landing.perMonth}</span>
              </div>
              <p className="text-white/60 text-sm mb-6">
                {tier.name === 'free' && t.landing.pricingFreeDescription}
                {tier.name === 'pro' && t.landing.pricingProDescription}
                {tier.name === 'enterprise' && t.landing.pricingEnterpriseDescription}
              </p>
              <ul className="space-y-3 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-white/80">
                    <Check className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className={`w-full ${
                  tier.popular ? 'btn-primary' : 'btn-secondary'
                }`}
              >
                {t.common.getStarted}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
