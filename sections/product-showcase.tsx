'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/section-heading';
import { products } from '@/constants/products';
import { fadeUp, staggerContainer } from '@/animations/variants';

export function ProductShowcase() {
  return (
    <section className="bg-ink px-5 py-12 md:px-10 md:py-24 text-pearl lg:py-32" id="products">
      <div className="mx-auto max-w-[1600px]">
        <SectionHeading
          align="center"
          eyebrow="Product Showcase"
          title="New in collection of HEXING"
        />

        <motion.div
          className="mt-10 md:mt-16 grid gap-x-5 gap-y-12 sm:grid-cols-2 xl:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-8%' }}
          variants={staggerContainer}
        >
          {products.map((product) => (
            <motion.article className="group" key={product.id} variants={fadeUp}>
              <Link data-cursor="Shop" href="#" className="block">
                <div className="relative aspect-[4/5] overflow-hidden bg-charcoal">
                  {product.isNew ? (
                    <span className="absolute left-4 top-4 z-10 border border-black/20 bg-white/70 px-3 py-2 text-[10px] uppercase tracking-[.22em] backdrop-blur">
                      New
                    </span>
                  ) : null}
                  <Image
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-700 ease-luxury group-hover:opacity-0 group-hover:scale-105"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    src={product.image}
                  />
                  <Image
                    alt=""
                    className="h-full w-full scale-105 object-cover opacity-0 transition duration-700 ease-luxury group-hover:scale-100 group-hover:opacity-100"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    src={product.hoverImage}
                  />
                </div>
              </Link>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[.24em] text-muted">{product.category}</p>
                  <h3 className="mt-2 font-serif text-2xl font-light">{product.name}</h3>
                  <p className="mt-2 text-sm text-muted">{product.price}</p>
                </div>
                <button
                  aria-label={`Add ${product.name} to wishlist`}
                  className="grid h-11 w-11 shrink-0 place-items-center border border-border transition hover:border-pearl hover:bg-pearl hover:text-ink"
                  type="button"
                >
                  <Heart className="h-4 w-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
