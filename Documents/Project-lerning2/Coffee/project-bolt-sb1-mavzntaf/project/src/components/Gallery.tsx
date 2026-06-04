import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { galleryImages } from '../data/siteData';
import { useInView } from '../hooks/useAnimations';

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const { ref, isInView } = useInView(0.05);

  const openLightbox = (id: number) => setLightbox(id);
  const closeLightbox = () => setLightbox(null);
  const currentImage = galleryImages.find(img => img.id === lightbox);

  return (
    <section id="gallery" className="relative py-24 lg:py-32 bg-white dark:bg-coffee-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="font-body text-sm uppercase tracking-[0.3em] text-gold-600 dark:text-gold-400">
            Our World
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-coffee-900 dark:text-cream-100 mt-3">
            The Art of Coffee
          </h2>
          <div className="w-20 h-1 bg-gold-500 mx-auto mt-6 rounded-full" />
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.id}
              className="relative group break-inside-avoid cursor-pointer rounded-xl overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              onClick={() => openLightbox(img.id)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                  img.id % 3 === 1 ? 'aspect-[3/4]' : img.id % 3 === 2 ? 'aspect-square' : 'aspect-[4/3]'
                }`}
              />
              <div className="absolute inset-0 bg-coffee-950/0 group-hover:bg-coffee-950/40 transition-all duration-500 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <ZoomIn className="w-8 h-8 text-white" />
                </div>
              </div>
              <span className="absolute bottom-3 left-3 px-3 py-1 bg-white/80 dark:bg-coffee-900/80 backdrop-blur-sm rounded-full text-xs font-medium text-coffee-800 dark:text-cream-200">
                {img.category}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && currentImage && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-2 text-white/80 hover:text-white transition-colors z-10"
            >
              <X className="w-8 h-8" />
            </button>

            <motion.div
              className="max-w-4xl max-h-[85vh] w-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={currentImage.src}
                alt={currentImage.alt}
                className="w-full h-full object-contain rounded-lg"
              />
              <p className="text-center text-cream-300 mt-4 font-body text-sm">
                {currentImage.alt} — {currentImage.category}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
