import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Eye, Star } from 'lucide-react';
import { products } from '../data/siteData';
import { useInView } from '../hooks/useAnimations';

export default function CoffeeCollection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [quickView, setQuickView] = useState<number | null>(null);
  const { ref, isInView } = useInView(0.05);

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];
  const filtered = activeCategory === 'All' ? products : products.filter(p => p.category === activeCategory);

  return (
    <section id="collection" className="relative py-24 lg:py-32 bg-white dark:bg-coffee-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="font-body text-sm uppercase tracking-[0.3em] text-gold-600 dark:text-gold-400">
            Our Collection
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-coffee-900 dark:text-cream-100 mt-3">
            Handpicked Coffee Selection
          </h2>
          <div className="w-20 h-1 bg-gold-500 mx-auto mt-6 rounded-full" />
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full font-body text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gold-600 text-white shadow-lg shadow-gold-500/25'
                  : 'bg-cream-100 dark:bg-coffee-800 text-coffee-700 dark:text-cream-300 hover:bg-cream-200 dark:hover:bg-coffee-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              index={i}
              isInView={isInView}
              onQuickView={setQuickView}
            />
          ))}
        </div>
      </div>

      {/* Quick View Modal */}
      {quickView !== null && (
        <QuickViewModal
          product={products.find(p => p.id === quickView)!}
          onClose={() => setQuickView(null)}
        />
      )}
    </section>
  );
}

function ProductCard({
  product,
  index,
  isInView,
  onQuickView,
}: {
  product: typeof products[0];
  index: number;
  isInView: boolean;
  onQuickView: (id: number | null) => void;
}) {
  return (
    <motion.div
      className="group relative bg-cream-50 dark:bg-coffee-800/60 rounded-2xl overflow-hidden border border-cream-200 dark:border-coffee-700/40 hover:border-gold-300 dark:hover:border-gold-600/50 transition-all duration-500 hover:shadow-2xl hover:shadow-gold-500/10"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Overlay buttons */}
        <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={() => onQuickView(product.id)}
            className="p-3 bg-white/90 dark:bg-coffee-900/90 rounded-full text-coffee-800 dark:text-cream-200 hover:bg-gold-500 hover:text-white transition-all duration-300 hover:scale-110 shadow-lg"
          >
            <Eye className="w-5 h-5" />
          </button>
          <button className="p-3 bg-gold-600 rounded-full text-white hover:bg-gold-700 transition-all duration-300 hover:scale-110 shadow-lg shadow-gold-500/30">
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>

        {/* Category Badge */}
        <span className="absolute top-4 left-4 px-3 py-1 bg-gold-600/90 backdrop-blur-sm text-white text-xs font-semibold rounded-full">
          {product.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${
                i < Math.floor(product.rating)
                  ? 'text-gold-500 fill-gold-500'
                  : 'text-cream-300 dark:text-coffee-600'
              }`}
            />
          ))}
          <span className="ml-1 text-xs text-coffee-500 dark:text-cream-500">
            ({product.reviews})
          </span>
        </div>
        <h3 className="font-display text-lg font-semibold text-coffee-900 dark:text-cream-100 mb-1">
          {product.name}
        </h3>
        <p className="text-sm text-coffee-500 dark:text-cream-500 mb-3">
          Origin: {product.origin}
        </p>
        <div className="flex items-center justify-between">
          <span className="font-display text-xl font-bold text-gold-600 dark:text-gold-400">
            ${product.price}
          </span>
          <button className="px-4 py-2 bg-coffee-900 dark:bg-gold-600 text-white text-sm font-medium rounded-full hover:bg-coffee-800 dark:hover:bg-gold-700 transition-colors">
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function QuickViewModal({
  product,
  onClose,
}: {
  product: typeof products[0];
  onClose: () => void;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white dark:bg-coffee-900 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="aspect-[16/10] overflow-hidden">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>
        <div className="p-6">
          <h3 className="font-display text-2xl font-bold text-coffee-900 dark:text-cream-100">
            {product.name}
          </h3>
          <p className="text-sm text-coffee-500 dark:text-cream-500 mt-1">
            {product.origin} | {product.category}
          </p>
          <p className="text-coffee-600 dark:text-cream-400 mt-3 leading-relaxed">
            {product.description}
          </p>
          <div className="flex items-center justify-between mt-6">
            <span className="font-display text-2xl font-bold text-gold-600 dark:text-gold-400">
              ${product.price}
            </span>
            <button className="px-6 py-3 bg-gold-600 hover:bg-gold-700 text-white font-semibold rounded-full transition-colors shadow-lg shadow-gold-500/25">
              Add to Cart
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
