'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/section-heading';
import { images } from '@/constants/images';
import { fadeUp, staggerContainer } from '@/animations/variants';

const lookbook = [
  {
    title: 'The Glass Arcade',
    image: images.lookbookTall,
    className: 'md:row-span-2'
  },
  {
    title: 'Silk, Almost Liquid',
    image: images.lookbookWide,
    className: ''
  },
  {
    title: 'A Black Coat at Midnight',
    image: images.lookbookDetail,
    className: 'md:row-span-2'
  },
  {
    title: 'Objects for Arrival',
    image: images.videoPoster,
    className: ''
  }
];

export function Lookbook() {
  return (
    <section className="bg-charcoal px-5 py-24 text-pearl md:px-10 lg:py-32" id="lookbook">
      <div className="mx-auto max-w-[1600px]">
        <SectionHeading
          eyebrow="Lookbook"
          title="Editorial fragments from the nocturne wardrobe."
          copy="A masonry-inspired composition with hover reveals, oversized imagery, and typography scaled for editorial browsing."
        />

        <motion.div
          className="mt-16 grid auto-rows-[360px] gap-5 md:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-8%' }}
          variants={staggerContainer}
        >
          {lookbook.map((item) => (
            <motion.article
              className={`group relative overflow-hidden bg-ink ${item.className}`}
              data-cursor="Read"
              key={item.title}
              variants={fadeUp}
            >
              <Image
                alt={item.title}
                className="h-full w-full object-cover transition duration-700 ease-luxury group-hover:scale-105"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                src={item.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/8 to-transparent opacity-80" />
              <div className="absolute inset-x-0 bottom-0 translate-y-5 p-7 transition duration-500 ease-luxury group-hover:translate-y-0">
                <p className="text-[10px] uppercase tracking-[.26em] text-white/70">Chapter</p>
                <h3 className="mt-3 font-serif font-light text-2xl sm:text-3xl lg:text-4xl leading-relaxed tracking-wide text-white">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-xs text-sm leading-6 text-white/78 opacity-0 transition duration-500 group-hover:opacity-100">
                  Explore silhouettes, gestures, and detail studies from the seasonal campaign.
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
