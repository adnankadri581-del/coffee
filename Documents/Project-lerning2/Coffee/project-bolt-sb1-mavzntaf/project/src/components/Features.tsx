import { motion } from 'framer-motion';
import { Bean, Flame, Truck, Leaf } from 'lucide-react';
import { features } from '../data/siteData';
import { useInView } from '../hooks/useAnimations';

const iconMap: Record<string, React.ElementType> = { Bean, Flame, Truck, Leaf };

export default function Features() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="features" className="relative py-24 lg:py-32 bg-cream-50 dark:bg-coffee-950">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="font-body text-sm uppercase tracking-[0.3em] text-gold-600 dark:text-gold-400">
            Why Choose Us
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-coffee-900 dark:text-cream-100 mt-3">
            The Velvet Brew Difference
          </h2>
          <div className="w-20 h-1 bg-gold-500 mx-auto mt-6 rounded-full" />
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            return (
              <motion.div
                key={feature.id}
                className="group relative bg-white dark:bg-coffee-900/60 rounded-2xl p-8 border border-cream-200 dark:border-coffee-800/50 hover:border-gold-300 dark:hover:border-gold-600/50 transition-all duration-500 hover:shadow-2xl hover:shadow-gold-500/10 dark:hover:shadow-gold-400/5 hover:-translate-y-2"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold-400/0 to-gold-600/0 group-hover:from-gold-400/5 group-hover:to-gold-600/5 transition-all duration-500" />

                {/* Icon */}
                <div className="relative w-14 h-14 flex items-center justify-center rounded-xl bg-gold-50 dark:bg-gold-900/30 text-gold-600 dark:text-gold-400 mb-6 group-hover:scale-110 group-hover:bg-gold-100 dark:group-hover:bg-gold-800/40 transition-all duration-500">
                  {Icon && <Icon className="w-7 h-7" />}
                </div>

                {/* Content */}
                <h3 className="relative font-display text-xl font-semibold text-coffee-900 dark:text-cream-100 mb-3">
                  {feature.title}
                </h3>
                <p className="relative font-body text-coffee-600 dark:text-cream-400 leading-relaxed text-sm">
                  {feature.description}
                </p>

                {/* Bottom accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-400 to-gold-600 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
