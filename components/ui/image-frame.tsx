'use client';

import Image, { type ImageProps } from 'next/image';
import { motion } from 'framer-motion';
import { maskReveal } from '@/animations/variants';
import { cn } from '@/lib/utils';

type ImageFrameProps = Omit<ImageProps, 'className'> & {
  className?: string;
  imageClassName?: string;
  priority?: boolean;
};

export function ImageFrame({ className, imageClassName, alt, ...props }: ImageFrameProps) {
  return (
    <motion.div
      className={cn('relative isolate overflow-hidden bg-charcoal', className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-12%' }}
      variants={maskReveal}
    >
      <div className="absolute inset-0 z-10 overflow-hidden">
        <div className="h-full w-1/2 animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>
      <Image
        alt={alt}
        className={cn('h-full w-full object-cover transition duration-700 ease-luxury', imageClassName)}
        sizes="(max-width: 768px) 100vw, 50vw"
        {...props}
      />
    </motion.div>
  );
}
