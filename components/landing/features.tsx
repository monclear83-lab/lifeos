'use client';

import { useI18n } from '@/lib/i18n';
import { Brain, Target, Briefcase, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

const icons = [Brain, Target, Briefcase, DollarSign];

export function Features() {
  const { t } = useI18n();

  const features = [
    {
      title: t.landing.feature1Title,
      description: t.landing.feature1Description,
    },
    {
      title: t.landing.feature2Title,
      description: t.landing.feature2Description,
    },
    {
      title: t.landing.feature3Title,
      description: t.landing.feature3Description,
    },
    {
      title: t.landing.feature4Title,
      description: t.landing.feature4Description,
    },
  ];

  return (
    <section id="features" className="relative py-24 overflow-hidden">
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
            {t.landing.featuresTitle}
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            {t.landing.featuresSubtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = icons[index];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card rounded-2xl p-6 card-hover group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-white/60 text-sm">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
