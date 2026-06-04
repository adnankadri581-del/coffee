import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

export default function OpeningAnimation({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<'bean' | 'split' | 'reveal' | 'done'>('bean');
  const [particles] = useState<Particle[]>(() =>
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 200,
      y: (Math.random() - 0.5) * 200,
      size: Math.random() * 6 + 2,
      delay: Math.random() * 1,
      duration: Math.random() * 1.5 + 1,
    }))
  );
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const shown = localStorage.getItem('velvet-brew-intro');
    if (shown) {
      setPhase('done');
      onComplete();
      return;
    }

    const timer1 = setTimeout(() => setPhase('split'), 800);
    const timer2 = setTimeout(() => setPhase('reveal'), 1800);
    const timer3 = setTimeout(() => {
      setPhase('done');
      localStorage.setItem('velvet-brew-intro', '1');
      onComplete();
    }, 3200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  return (
    <AnimatePresence>
      <motion.div
        ref={containerRef}
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-coffee-950 overflow-hidden"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-radial from-coffee-900/50 via-coffee-950 to-black" />

        {/* Particles */}
        {phase !== 'bean' && particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-coffee-400/60"
            style={{
              width: p.size,
              height: p.size,
              left: '50%',
              top: '50%',
            }}
            initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
            animate={{
              x: p.x * 3,
              y: p.y * 3,
              opacity: [0, 0.8, 0],
              scale: [0, 1.5, 0.5],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: 'easeOut',
            }}
          />
        ))}

        {/* Glow effect */}
        <motion.div
          className="absolute w-64 h-64 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(212,160,23,0.3) 0%, rgba(184,110,36,0.1) 40%, transparent 70%)',
          }}
          animate={{
            scale: phase === 'bean' ? 1 : phase === 'split' ? 2.5 : 4,
            opacity: phase === 'reveal' ? 0 : 1,
          }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />

        {/* Left half of coffee bean */}
        <motion.div
          className="absolute"
          initial={{ x: 0, rotateY: 0 }}
          animate={{
            x: phase === 'bean' ? 0 : phase === 'split' ? '-55vw' : '-120vw',
            rotateY: phase === 'bean' ? 0 : -30,
            opacity: phase === 'reveal' ? 0 : 1,
          }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <CoffeeBeanHalf side="left" />
        </motion.div>

        {/* Right half of coffee bean */}
        <motion.div
          className="absolute"
          initial={{ x: 0, rotateY: 0 }}
          animate={{
            x: phase === 'bean' ? 0 : phase === 'split' ? '55vw' : '120vw',
            rotateY: phase === 'bean' ? 0 : 30,
            opacity: phase === 'reveal' ? 0 : 1,
          }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <CoffeeBeanHalf side="right" />
        </motion.div>

        {/* Brand text reveal */}
        <motion.div
          className="absolute text-center z-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: phase === 'bean' ? 1 : 0,
            scale: phase === 'bean' ? 1 : 1.5,
          }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-display text-5xl md:text-7xl text-cream-100 tracking-wider">
            VELVET BREW
          </h1>
          <div className="h-0.5 w-32 mx-auto mt-4 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
        </motion.div>

        {/* Center line / crack */}
        <motion.div
          className="absolute w-px bg-gradient-to-b from-transparent via-gold-400 to-transparent"
          initial={{ height: 0, opacity: 0 }}
          animate={{
            height: phase === 'bean' ? 0 : '200px',
            opacity: phase === 'bean' ? 0 : phase === 'split' ? 1 : 0,
          }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />

        {/* 3D Coffee Cup with Steam */}
        <motion.div
          className="absolute"
          initial={{ opacity: 0, y: 40, scale: 0.6 }}
          animate={{
            opacity: phase === 'reveal' ? 1 : 0,
            y: phase === 'reveal' ? 0 : 40,
            scale: phase === 'reveal' ? 1 : 0.6,
          }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <CoffeeCupWithSteam />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function CoffeeBeanHalf({ side }: { side: 'left' | 'right' }) {
  const isLeft = side === 'left';
  return (
    <svg
      width="160"
      height="220"
      viewBox="0 0 160 220"
      className="drop-shadow-2xl"
      style={{ filter: 'drop-shadow(0 0 30px rgba(212,160,23,0.3))' }}
    >
      <defs>
        <linearGradient id={`bean-${side}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#8B6914" />
          <stop offset="30%" stopColor="#6B4F12" />
          <stop offset="60%" stopColor="#4A3510" />
          <stop offset="100%" stopColor="#3a2210" />
        </linearGradient>
        <radialGradient id={`bean-shine-${side}`} cx="0.3" cy="0.3" r="0.6">
          <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      <path
        d={
          isLeft
            ? "M80 10 C40 10, 8 50, 8 110 C8 170, 40 210, 80 210 L80 10 Z"
            : "M80 10 C120 10, 152 50, 152 110 C152 170, 120 210, 80 210 L80 10 Z"
        }
        fill={`url(#bean-${side})`}
      />
      <path
        d={
          isLeft
            ? "M80 10 C40 10, 8 50, 8 110 C8 170, 40 210, 80 210 L80 10 Z"
            : "M80 10 C120 10, 152 50, 152 110 C152 170, 120 210, 80 210 L80 10 Z"
        }
        fill={`url(#bean-shine-${side})`}
      />
      {/* Center crack line */}
      <line
        x1="80" y1="30" x2="80" y2="190"
        stroke="#2a1808"
        strokeWidth="2"
        opacity="0.5"
      />
      {/* Inner texture lines */}
      {isLeft ? (
        <>
          <path d="M60 40 C40 70, 30 120, 35 160" stroke="#5a3a12" strokeWidth="1" fill="none" opacity="0.4" />
          <path d="M50 50 C35 80, 25 25 130, 28 170" stroke="#5a3a12" strokeWidth="0.5" fill="none" opacity="0.3" />
        </>
      ) : (
        <>
          <path d="M100 40 C120 70, 130 120, 125 160" stroke="#5a3a12" strokeWidth="1" fill="none" opacity="0.4" />
          <path d="M110 50 C125 80, 135 130, 132 170" stroke="#5a3a12" strokeWidth="0.5" fill="none" opacity="0.3" />
        </>
      )}
    </svg>
  );
}

function CoffeeCupWithSteam() {
  return (
    <div className="relative flex flex-col items-center">
      {/* Steam lines */}
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 flex gap-4">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="steam-line"
            style={{
              animationDelay: `${i * 0.5}s`,
              left: `${(i - 2) * 12}px`,
            }}
          />
        ))}
      </div>

      {/* Cup SVG */}
      <svg width="120" height="100" viewBox="0 0 120 100" className="drop-shadow-2xl">
        <defs>
          <linearGradient id="cup-body" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#f5e3b8" />
            <stop offset="50%" stopColor="#e6c06c" />
            <stop offset="100%" stopColor="#d4a017" />
          </linearGradient>
          <linearGradient id="cup-coffee" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#4A3510" />
            <stop offset="100%" stopColor="#3a1c0e" />
          </linearGradient>
          <radialGradient id="cup-shine" cx="0.35" cy="0.3" r="0.5">
            <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        {/* Cup body */}
        <path d="M20 25 L25 85 C25 95, 95 95, 95 85 L100 25 Z" fill="url(#cup-body)" />
        <path d="M20 25 L25 85 C25 95, 95 95, 95 85 L100 25 Z" fill="url(#cup-shine)" />
        {/* Coffee surface */}
        <ellipse cx="60" cy="28" rx="38" ry="8" fill="url(#cup-coffee)" />
        {/* Cup rim */}
        <ellipse cx="60" cy="25" rx="40" ry="9" fill="none" stroke="#d4a017" strokeWidth="2" />
        {/* Handle */}
        <path d="M100 35 C115 35, 115 65, 100 65" fill="none" stroke="#d4a017" strokeWidth="4" strokeLinecap="round" />
        {/* Saucer */}
        <ellipse cx="60" cy="92" rx="50" ry="8" fill="#e6c06c" />
        <ellipse cx="60" cy="90" rx="45" ry="6" fill="#f5e3b8" opacity="0.5" />
      </svg>
    </div>
  );
}
