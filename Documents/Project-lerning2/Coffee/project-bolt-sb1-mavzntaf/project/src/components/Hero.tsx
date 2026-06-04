import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Coffee background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70 dark:from-coffee-950/80 dark:via-coffee-950/60 dark:to-coffee-950/90" />
      </div>

      {/* Floating coffee beans */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-coffee-400/20 dark:text-coffee-600/20 pointer-events-none select-none"
          style={{
            top: `${15 + i * 14}%`,
            left: `${5 + i * 17}%`,
            fontSize: `${24 + i * 8}px`,
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.5,
          }}
        >
          ☕
        </motion.div>
      ))}

      {/* Steam effects in background */}
      <div className="absolute bottom-1/4 left-1/4 pointer-events-none">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="steam-particle"
            style={{ animationDelay: `${i * 1.2}s` }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-5 py-2 mb-8 rounded-full bg-white/10 dark:bg-coffee-900/40 backdrop-blur-md border border-white/10 dark:border-coffee-700/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.4 }}
        >
          <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
          <span className="font-body text-sm text-cream-200 dark:text-cream-300 tracking-wide">
            Premium Coffee Since 2011
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white dark:text-cream-50 leading-[1.1] mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3.6, ease: [0.22, 1, 0.36, 1] }}
        >
          Crafted For
          <br />
          <span className="bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 bg-clip-text text-transparent">
            Coffee Lovers
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="font-body text-lg sm:text-xl text-cream-300/90 dark:text-cream-400/90 max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3.9, ease: [0.22, 1, 0.36, 1] }}
        >
          Experience the finest hand-roasted coffee from around the world.
          <br className="hidden sm:block" />
          Every cup tells a story of passion, precision, and perfection.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 4.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <button
            onClick={() => handleScroll('#collection')}
            className="group px-8 py-4 bg-gold-600 hover:bg-gold-700 text-white font-body text-base font-semibold rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/30 hover:-translate-y-0.5 flex items-center gap-2"
          >
            Order Now
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => handleScroll('#features')}
            className="group px-8 py-4 bg-white/10 dark:bg-coffee-900/40 hover:bg-white/20 dark:hover:bg-coffee-800/50 text-white dark:text-cream-200 font-body text-base font-semibold rounded-full backdrop-blur-md border border-white/20 dark:border-coffee-600/30 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2"
          >
            <Play className="w-4 h-4" />
            Explore Menu
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 5, duration: 1 }}
        >
          <motion.div
            className="w-6 h-10 rounded-full border-2 border-white/30 dark:border-cream-400/30 flex items-start justify-center p-1"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="w-1.5 h-3 rounded-full bg-white/60 dark:bg-cream-400/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
