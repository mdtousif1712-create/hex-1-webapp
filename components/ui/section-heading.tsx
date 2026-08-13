'use client';

import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '@/animations/variants';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  copy?: string;
  align?: 'left' | 'center';
  className?: string;
};

export function SectionHeading({ eyebrow, title, copy, align = 'left', className }: SectionHeadingProps) {
  return (
    <motion.div
      className={cn(
        'mx-auto flex max-w-5xl flex-col gap-5',
        align === 'center' && 'items-center text-center',
        className
      )}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-15%' }}
      variants={staggerContainer}
    >
      {eyebrow && (
        <motion.p className="text-[11px] uppercase tracking-[.28em] text-muted" variants={fadeUp}>
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        className="max-w-4xl font-serif font-light text-2xl sm:text-3xl lg:text-4xl leading-relaxed tracking-wide text-pearl"
        variants={fadeUp}
      >
        {title}
      </motion.h2>
      {copy ? (
        <motion.p className="max-w-2xl text-base leading-8 text-muted md:text-lg" variants={fadeUp}>
          {copy}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
