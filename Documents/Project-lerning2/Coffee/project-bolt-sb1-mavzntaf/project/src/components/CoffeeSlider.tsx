import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { sliderProducts } from '../data/siteData';
import { useInView } from '../hooks/useAnimations';
import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay, EffectCreative } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-creative';

export default function CoffeeSlider() {
  const swiperRef = useRef<HTMLDivElement>(null);
  const swiperInstance = useRef<Swiper | null>(null);
  const { ref, isInView } = useInView(0.1);

  useEffect(() => {
    if (!swiperRef.current) return;
    swiperInstance.current = new Swiper(swiperRef.current, {
      modules: [Navigation, Pagination, Autoplay, EffectCreative],
      effect: 'creative',
      creativeEffect: {
        prev: { translate: ['-20%', 0, -1],
          opacity: 0.5,
          scale: 0.85,
        },
        next: { translate: ['20%', 0, -1],
          opacity: 0.5,
          scale: 0.85,
        },
      },
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      breakpoints: {
        640: { slidesPerView: 1.2 },
        768: { slidesPerView: 1.5 },
        1024: { slidesPerView: 2.2 },
        1280: { slidesPerView: 2.5 },
      },
    });
    return () => { swiperInstance.current?.destroy(); };
  }, []);

  return (
    <section className="relative py-24 lg:py-32 bg-coffee-950 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-coffee-950 via-coffee-900/50 to-coffee-950" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="font-body text-sm uppercase tracking-[0.3em] text-gold-400">
            Signature Blends
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-cream-100 mt-3">
            Our Premium Selections
          </h2>
          <div className="w-20 h-1 bg-gold-500 mx-auto mt-6 rounded-full" />
        </motion.div>

        {/* Swiper */}
        <div ref={swiperRef} className="swiper coffee-swiper pb-16">
          <div className="swiper-wrapper">
            {sliderProducts.map((product) => (
              <div key={product.id} className="swiper-slide">
                <div className="group relative rounded-2xl overflow-hidden bg-coffee-900/80 border border-coffee-700/30 hover:border-gold-500/30 transition-all duration-500">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/90 via-coffee-950/40 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="text-gold-400 text-xs uppercase tracking-[0.2em] font-body font-semibold">
                      {product.subtitle}
                    </span>
                    <h3 className="font-display text-2xl lg:text-3xl font-bold text-cream-100 mt-1">
                      {product.name}
                    </h3>
                    <p className="text-cream-400/80 text-sm mt-2 leading-relaxed line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-gold-400 font-display text-lg font-semibold">
                        {product.price}
                      </span>
                      <button className="flex items-center gap-1.5 px-4 py-2 bg-gold-600/20 border border-gold-500/30 text-gold-400 text-sm font-medium rounded-full hover:bg-gold-600 hover:text-white hover:border-gold-600 transition-all duration-300">
                        View
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="swiper-button-prev !text-gold-400 !hover:text-gold-300" />
          <div className="swiper-button-next !text-gold-400 !hover:text-gold-300" />
          <div className="swiper-pagination !bottom-4" />
        </div>
      </div>
    </section>
  );
}
