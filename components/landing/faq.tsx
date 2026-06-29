'use client';

import { useI18n } from '@/lib/i18n';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { motion } from 'framer-motion';

const faqs = [
  { question: 'faq1Question', answer: 'faq1Answer' },
  { question: 'faq2Question', answer: 'faq2Answer' },
  { question: 'faq3Question', answer: 'faq3Answer' },
  { question: 'faq4Question', answer: 'faq4Answer' },
];

export function FAQ() {
  const { t } = useI18n();

  return (
    <section id="faq" className="relative py-24 overflow-hidden">
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {t.landing.faqTitle}
          </h2>
          <p className="text-lg text-white/60">
            {t.landing.faqSubtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`item-${index}`}
                className="glass-card rounded-xl px-6 border-0 data-[state=open]:ring-1 data-[state=open]:ring-blue-500/30"
              >
                <AccordionTrigger className="text-left text-white hover:text-cyan-400 py-4">
                  {t.landing[faq.question as keyof typeof t.landing]}
                </AccordionTrigger>
                <AccordionContent className="text-white/60 pb-4">
                  {t.landing[faq.answer as keyof typeof t.landing]}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
