import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { faqItems } from '../data/siteData';
import { useInView } from '../hooks/useAnimations';

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null);
  const { ref, isInView } = useInView(0.1);

  const toggle = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="relative py-24 lg:py-32 bg-white dark:bg-coffee-900" ref={ref}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="font-body text-sm uppercase tracking-[0.3em] text-gold-600 dark:text-gold-400">
            FAQ
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-coffee-900 dark:text-cream-100 mt-3">
            Frequently Asked Questions
          </h2>
          <div className="w-20 h-1 bg-gold-500 mx-auto mt-6 rounded-full" />
        </motion.div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqItems.map((item, i) => (
            <motion.div
              key={item.id}
              className="rounded-xl overflow-hidden border border-cream-200 dark:border-coffee-700/50 bg-cream-50/50 dark:bg-coffee-800/30 hover:border-gold-300 dark:hover:border-gold-600/30 transition-colors duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <button
                onClick={() => toggle(item.id)}
                className="w-full flex items-center justify-between px-6 py-5 text-left"
              >
                <span className="font-display text-lg font-medium text-coffee-900 dark:text-cream-100 pr-4">
                  {item.question}
                </span>
                <motion.div
                  animate={{ rotate: openId === item.id ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="w-5 h-5 text-gold-600 dark:text-gold-400" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openId === item.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5">
                      <div className="h-px bg-cream-200 dark:bg-coffee-700/50 mb-4" />
                      <p className="font-body text-coffee-600 dark:text-cream-400 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
