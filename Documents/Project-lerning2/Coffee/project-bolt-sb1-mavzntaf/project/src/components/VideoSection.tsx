import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, X } from 'lucide-react';
import { useInView } from '../hooks/useAnimations';

export default function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const { ref, isInView } = useInView(0.1);

  return (
    <section className="relative py-24 lg:py-32 bg-coffee-950 overflow-hidden" ref={ref}>
      {/* Video Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/982587/pexels-photo-982587.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Coffee brewing video background"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-coffee-950 via-coffee-950/80 to-coffee-950/60" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="font-body text-sm uppercase tracking-[0.3em] text-gold-400">
              Watch Our Process
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-cream-100 mt-3 leading-tight">
              From Bean to
              <br />
              Your Cup
            </h2>
            <div className="w-20 h-1 bg-gold-500 mt-6 rounded-full" />
            <p className="font-body text-cream-400/80 mt-6 leading-relaxed max-w-md">
              Witness the meticulous process behind every cup of Velvet Brew. From hand-picking
              on mountain slopes to the perfect roast, every step matters.
            </p>
          </motion.div>

          {/* Play Button */}
          <motion.div
            className="flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <button
              onClick={() => setIsPlaying(true)}
              className="group relative"
            >
              {/* Pulse rings */}
              <div className="absolute inset-0 rounded-full border-2 border-gold-400/30 animate-ping" />
              <div className="absolute inset-0 rounded-full border border-gold-400/20" style={{ animation: 'pulseGlow 2s ease-in-out infinite' }} />

              {/* Button */}
              <div className="relative w-24 h-24 lg:w-32 lg:h-32 rounded-full bg-gold-600/20 backdrop-blur-sm border border-gold-400/30 flex items-center justify-center group-hover:bg-gold-600/30 group-hover:border-gold-400/50 transition-all duration-300">
                <Play className="w-8 h-8 lg:w-10 lg:h-10 text-gold-400 ml-1 group-hover:scale-110 transition-transform" />
              </div>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Video Modal */}
      {isPlaying && (
        <motion.div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setIsPlaying(false)}
        >
          <button
            onClick={() => setIsPlaying(false)}
            className="absolute top-6 right-6 p-2 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          <div
            className="max-w-4xl w-full aspect-video rounded-xl overflow-hidden bg-coffee-950"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full h-full flex items-center justify-center text-cream-400">
              <div className="text-center">
                <Play className="w-16 h-16 mx-auto mb-4 text-gold-400" />
                <p className="font-display text-xl">Coffee Brewing Experience</p>
                <p className="font-body text-sm mt-2 text-cream-500">Video content would play here</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </section>
  );
}
