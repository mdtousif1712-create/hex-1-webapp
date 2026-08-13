'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';

export function Cursor() {
  const [active, setActive] = useState(false);
  const [label, setLabel] = useState('');
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 180, damping: 26, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 180, damping: 26, mass: 0.3 });

  useEffect(() => {
    if (prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const move = (event: PointerEvent) => {
      x.set(event.clientX - 18);
      y.set(event.clientY - 18);
    };

    const over = (event: PointerEvent) => {
      const target = event.target as HTMLElement;
      const cursorLabel = target.closest<HTMLElement>('[data-cursor]')?.dataset.cursor;
      setActive(Boolean(cursorLabel));
      setLabel(cursorLabel ?? '');
    };

    window.addEventListener('pointermove', move);
    document.addEventListener('pointerover', over);

    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
    };
  }, [prefersReducedMotion, x, y]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-14 w-14 items-center justify-center rounded-full border border-black md:flex overflow-hidden"
      style={{ x: springX, y: springY }}
      animate={{ scale: active ? 1.5 : 1 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Text fallback for cursor */}
      <span className="text-[14px] font-serif text-black antialiased">H</span>
      
      {/* Label overlays on top if active */}
      {label && (
        <span className="absolute whitespace-nowrap text-[6px] font-bold uppercase tracking-luxury text-black opacity-90">
          {label}
        </span>
      )}
    </motion.div>
  );
}
