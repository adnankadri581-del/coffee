import { motion } from 'framer-motion';
import { Award, Clock, Heart } from 'lucide-react';
import { useInView } from '../hooks/useAnimations';

export default function About() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="about" className="relative py-24 lg:py-32 bg-cream-50 dark:bg-coffee-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/6205745/pexels-photo-6205745.jpeg"
                alt="About Velvet Brew"
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/40 to-transparent" />
            </div>

            {/* Floating stat card */}
            <motion.div
              className="absolute -bottom-6 -right-6 sm:bottom-8 sm:right-8 bg-white dark:bg-coffee-900 rounded-2xl px-6 py-4 shadow-xl border border-cream-200 dark:border-coffee-700"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <p className="font-display text-3xl font-bold text-gold-600 dark:text-gold-400">15+</p>
              <p className="font-body text-sm text-coffee-600 dark:text-cream-400">Years of Excellence</p>
            </motion.div>

            {/* Decorative element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-gold-400/30 rounded-tl-2xl" />
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="font-body text-sm uppercase tracking-[0.3em] text-gold-600 dark:text-gold-400">
              Our Story
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-coffee-900 dark:text-cream-100 mt-3 leading-tight">
              A Legacy Brewed
              <br />
              With Passion
            </h2>
            <div className="w-20 h-1 bg-gold-500 mt-6 rounded-full" />

            <p className="font-body text-coffee-600 dark:text-cream-400 mt-6 leading-relaxed">
              Founded in 2011, Velvet Brew began as a small roastery in the heart of Portland. Our founder,
              driven by an unrelenting pursuit of the perfect cup, traveled to coffee estates across
              three continents to source the finest beans the world has to offer.
            </p>
            <p className="font-body text-coffee-600 dark:text-cream-400 mt-4 leading-relaxed">
              Today, we continue that tradition of excellence. Every batch is hand-roasted in small
              quantities, ensuring each bean reaches its full potential. From our family to yours,
              we bring the art of coffee to your daily ritual.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10">
              {[
                { icon: Award, value: '12+', label: 'Countries' },
                { icon: Clock, value: '30+', label: 'Roast Profiles' },
                { icon: Heart, value: '50K+', label: 'Customers' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + i * 0.1 }}
                >
                  <stat.icon className="w-6 h-6 text-gold-500 mx-auto mb-2" />
                  <p className="font-display text-2xl font-bold text-coffee-900 dark:text-cream-100">
                    {stat.value}
                  </p>
                  <p className="font-body text-xs text-coffee-500 dark:text-cream-500 uppercase tracking-wider">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            <button className="mt-8 px-8 py-3.5 bg-coffee-900 dark:bg-gold-600 hover:bg-coffee-800 dark:hover:bg-gold-700 text-white font-body font-semibold rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-coffee-900/20 dark:hover:shadow-gold-500/25 hover:-translate-y-0.5 inline-flex items-center gap-2">
              Learn More About Us
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
