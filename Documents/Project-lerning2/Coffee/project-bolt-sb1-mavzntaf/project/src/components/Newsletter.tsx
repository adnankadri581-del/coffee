import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail } from 'lucide-react';
import { useInView } from '../hooks/useAnimations';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { ref, isInView } = useInView(0.1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <section id="newsletter" className="relative py-24 lg:py-32 bg-cream-50 dark:bg-coffee-950 overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gold-400/10 dark:bg-gold-400/5 rounded-full blur-3xl" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="font-body text-sm uppercase tracking-[0.3em] text-gold-600 dark:text-gold-400">
            Stay Connected
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-coffee-900 dark:text-cream-100 mt-3">
            Join Our Coffee Circle
          </h2>
          <div className="w-20 h-1 bg-gold-500 mx-auto mt-6 rounded-full" />
          <p className="font-body text-coffee-600 dark:text-cream-400 mt-6 leading-relaxed max-w-lg mx-auto">
            Subscribe to receive exclusive offers, brewing tips, and early access
            to our limited edition roasts delivered straight to your inbox.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          className="mt-10 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="relative flex-1">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-coffee-400 dark:text-cream-500" />
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white dark:bg-coffee-900/80 border border-cream-200 dark:border-coffee-700/50 rounded-xl font-body text-coffee-900 dark:text-cream-100 placeholder:text-coffee-400 dark:placeholder:text-cream-500 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all duration-300"
              required
            />
          </div>
          <button
            type="submit"
            className="px-8 py-4 bg-gold-600 hover:bg-gold-700 text-white font-body font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/25 hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            Subscribe
          </button>
        </motion.form>

        {submitted && (
          <motion.p
            className="mt-4 font-body text-gold-600 dark:text-gold-400"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Welcome to the Velvet Brew family! Check your inbox for a special surprise.
          </motion.p>
        )}

        <p className="mt-4 font-body text-xs text-coffee-400 dark:text-cream-600">
          No spam, ever. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
