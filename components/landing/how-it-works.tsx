'use client';

import { useI18n } from '@/lib/i18n';
import { PenLine, Sparkles, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';

const icons = [PenLine, Sparkles, Rocket];

export function HowItWorks() {
  const { t } = useI18n();

  const steps = [
    {
      title: t.landing.step1Title,
      description: t.landing.step1Description,
    },
    {
      title: t.landing.step2Title,
      description: t.landing.step2Description,
    },
    {
      title: t.landing.step3Title,
      description: t.landing.step3Description,
    },
  ];

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {t.landing.howItWorksTitle}
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            {t.landing.howItWorksSubtitle}
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => {
              const Icon = icons[index];
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="relative text-center"
                >
                  <div className="relative z-10 glass-card rounded-2xl p-8 card-hover">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/25">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                      {index + 1}
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-white/60">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
