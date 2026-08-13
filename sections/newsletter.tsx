'use client';

import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { fadeUp, staggerContainer } from '@/animations/variants';

export function Newsletter() {
  return (
    <section className="bg-charcoal px-5 py-12 md:py-24 text-pearl md:px-10 lg:py-32" id="newsletter">
      <motion.div
        className="mx-auto max-w-3xl text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-10%' }}
        variants={staggerContainer}
      >
        <motion.p className="text-[11px] uppercase tracking-[.3em] text-muted" variants={fadeUp}>
          Private List
        </motion.p>
        <motion.h2
          className="mt-6 font-serif font-light text-2xl sm:text-3xl lg:text-4xl leading-relaxed tracking-wide"
          variants={fadeUp}
        >
          Receive the edit before it is released.
        </motion.h2>
        <motion.form
          aria-label="Newsletter signup"
          className="mx-auto mt-12 max-w-xl"
          variants={fadeUp}
        >
          <div className="group relative border-b border-white/30 text-left transition focus-within:border-pearl">
            <input
              aria-label="Email address"
              className="peer h-16 w-full bg-transparent pr-14 text-lg text-pearl outline-none placeholder:text-transparent"
              id="email"
              placeholder="Email address"
              type="email"
            />
            <label
              className="pointer-events-none absolute left-0 top-5 text-sm uppercase tracking-[.2em] text-muted transition-all peer-focus:-top-3 peer-focus:text-[10px] peer-focus:text-pearl peer-[:not(:placeholder-shown)]:-top-3 peer-[:not(:placeholder-shown)]:text-[10px]"
              htmlFor="email"
            >
              Email address
            </label>
            <button
              aria-label="Submit email"
              className="absolute right-0 top-2 grid h-12 w-12 place-items-center border border-border transition hover:border-pearl hover:bg-pearl hover:text-ink"
              type="submit"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-5 text-xs leading-6 text-muted">
            By subscribing, you agree to receive fictional HEXING communications.
          </p>
        </motion.form>
      </motion.div>
    </section>
  );
}
