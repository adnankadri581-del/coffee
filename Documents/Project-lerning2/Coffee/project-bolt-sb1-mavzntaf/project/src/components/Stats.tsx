import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { stats } from '../data/siteData';
import { useInView, useCountUp } from '../hooks/useAnimations';

function StatCounter({ value, suffix, label, isInView, delay }: {
  value: number;
  suffix: string;
  label: string;
  isInView: boolean;
  delay: number;
}) {
  const { count, startCount } = useCountUp(value, 2000);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(startCount, delay);
      return () => clearTimeout(timer);
    }
  }, [isInView, delay, startCount]);

  const formatNumber = (n: number) => {
    if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
    if (n >= 1000) return `${Math.round(n / 1000)}K`;
    return n.toString();
  };

  return (
    <motion.div
      className="text-center"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: delay / 1000 }}
    >
      <p className="font-display text-4xl lg:text-5xl font-bold text-gold-600 dark:text-gold-400">
        {formatNumber(count)}{suffix}
      </p>
      <p className="font-body text-sm uppercase tracking-[0.2em] text-coffee-600 dark:text-cream-400 mt-2">
        {label}
      </p>
    </motion.div>
  );
}

export default function Stats() {
  const { ref, isInView } = useInView(0.2);

  return (
    <section className="relative py-20 lg:py-24 bg-coffee-900 dark:bg-coffee-950 overflow-hidden" ref={ref}>
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 text-gold-400" style={{
          backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }} />
      </div>

      {/* Decorative line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, i) => (
            <StatCounter
              key={stat.id}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              isInView={isInView}
              delay={i * 200}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
