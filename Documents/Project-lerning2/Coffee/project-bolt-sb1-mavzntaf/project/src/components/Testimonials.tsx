import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '../data/siteData';
import { useInView } from '../hooks/useAnimations';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const { ref, isInView } = useInView(0.1);

  const next = useCallback(() => {
    setCurrent(prev => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent(prev => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const t = testimonials[current];

  return (
    <section className="relative py-24 lg:py-32 bg-cream-50 dark:bg-coffee-950 overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute top-20 right-10 opacity-5 dark:opacity-10">
        <Quote className="w-64 h-64 text-coffee-800 dark:text-cream-200" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="font-body text-sm uppercase tracking-[0.3em] text-gold-600 dark:text-gold-400">
            Testimonials
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-coffee-900 dark:text-cream-100 mt-3">
            What Our Customers Say
          </h2>
          <div className="w-20 h-1 bg-gold-500 mx-auto mt-6 rounded-full" />
        </motion.div>

        {/* Testimonial Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className="relative bg-white/60 dark:bg-coffee-900/60 backdrop-blur-xl rounded-2xl p-8 md:p-12 border border-cream-200/50 dark:border-coffee-700/30 shadow-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            {/* Quote icon */}
            <Quote className="w-10 h-10 text-gold-400/30 mb-6" />

            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {[...Array(t.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-gold-500 fill-gold-500" />
              ))}
            </div>

            {/* Text */}
            <p className="font-display text-xl md:text-2xl text-coffee-800 dark:text-cream-200 leading-relaxed italic">
              "{t.text}"
            </p>

            {/* Author */}
            <div className="flex items-center gap-4 mt-8">
              <img
                src={t.avatar}
                alt={t.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-gold-400/30"
              />
              <div>
                <p className="font-display text-lg font-semibold text-coffee-900 dark:text-cream-100">
                  {t.name}
                </p>
                <p className="font-body text-sm text-coffee-500 dark:text-cream-500">
                  {t.role}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-6 mt-8">
          <button
            onClick={prev}
            className="p-3 rounded-full bg-white dark:bg-coffee-900 border border-cream-200 dark:border-coffee-700 text-coffee-700 dark:text-cream-300 hover:bg-gold-50 dark:hover:bg-coffee-800 hover:border-gold-300 dark:hover:border-gold-600 transition-all duration-300"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current ? 'w-8 bg-gold-500' : 'w-2 bg-cream-300 dark:bg-coffee-700'
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="p-3 rounded-full bg-white dark:bg-coffee-900 border border-cream-200 dark:border-coffee-700 text-coffee-700 dark:text-cream-300 hover:bg-gold-50 dark:hover:bg-coffee-800 hover:border-gold-300 dark:hover:border-gold-600 transition-all duration-300"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
