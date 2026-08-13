'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { fadeUp, staggerContainer } from '@/animations/variants';
export function Hero() {

  return (
    <section className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-black text-pearl">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        initial={{ scale: 1.08, opacity: 0.76 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
          src="/hero bg.mp4"
        />
      </motion.div>

      <motion.div
        className="absolute bottom-16 md:bottom-28 left-1/2 z-10 flex w-full max-w-7xl -translate-x-1/2 flex-col items-center px-5 text-center"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <motion.div className="flex flex-col gap-3 sm:flex-row" variants={fadeUp}>
          <Button href="#products">Discover the Collection</Button>
          <Button href="#lookbook" variant="ghost">
            View Lookbook
          </Button>
        </motion.div>
      </motion.div>

      <a
        aria-label="Scroll to story"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-[.28em] text-pearl/70"
        href="#story"
      >
        <span>Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
