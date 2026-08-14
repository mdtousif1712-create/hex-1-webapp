'use client';

import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { brand, navItems } from '@/constants/site';
import { useScrollProgress } from '@/hooks/use-scroll-progress';
import { cn } from '@/lib/utils';

const iconLinks = [
  { label: 'Search', icon: Search },
  { label: 'Wishlist', icon: Heart },
  { label: 'Account', icon: User },
  { label: 'Cart', icon: ShoppingBag }
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const progress = useScrollProgress();

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 36);
    update();
    window.addEventListener('scroll', update, { passive: true });

    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          'fixed left-0 top-0 z-50 w-full border-b transition duration-500 ease-luxury',
          solid || menuOpen
            ? 'border-border bg-ink/90 text-pearl backdrop-blur-xl'
            : 'border-transparent bg-transparent text-pearl'
        )}
      >
        <div className="grid h-20 grid-cols-[1fr_auto_1fr] items-center px-5 md:px-10">
          <div className="flex items-center gap-7">
            <button
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="flex min-h-11 items-center gap-3 text-[11px] uppercase tracking-[.22em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pearl"
              onClick={() => setMenuOpen((value) => !value)}
              type="button"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              <span className="hidden sm:inline">Menu</span>
            </button>

          </div>

          <Link
            aria-label={`${brand.name} home`}
            className="relative flex items-center"
            href="/"
          >
            <Image
              src="/hex no bg logo.png"
              alt={`${brand.name} logo`}
              width={160}
              height={50}
              className="h-10 w-auto object-contain"
              priority
            />
          </Link>

          <div className="flex items-center justify-end gap-1 md:gap-2">
            {iconLinks.map(({ label, icon: Icon }) => (
              <Link
                aria-label={label}
                className="grid h-11 w-9 place-items-center text-pearl/80 transition hover:text-pearl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pearl md:w-11"
                href="#newsletter"
                key={label}
                title={label}
              >
                <Icon className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>
        <div className="h-px bg-white/10">
          <motion.div className="h-px bg-pearl" style={{ scaleX: progress, transformOrigin: '0% 50%' }} />
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-ink/96 px-6 pb-20 pt-28 text-pearl backdrop-blur-xl md:px-12"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.nav
              aria-label="Mobile"
              className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_360px]"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } }
              }}
            >
              <div>
                {navItems.map((item, index) => (
                  <motion.div
                    className="border-b border-border"
                    key={item}
                    variants={{
                      hidden: { opacity: 0, y: 28 },
                      visible: { opacity: 1, y: 0 }
                    }}
                  >
                    <Link
                      className="group flex items-end justify-between py-5 font-serif text-2xl font-light leading-none text-pearl transition hover:text-muted md:text-4xl"
                      href="#collections"
                      onClick={() => setMenuOpen(false)}
                    >
                      <span>{item}</span>
                      <span className="pb-2 text-xs font-sans uppercase tracking-luxury text-muted">
                        0{index + 1}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>
              <aside className="mt-8 border-l-0 border-border pl-0 md:mt-0 md:border-l md:pl-9">
                <p className="text-[11px] uppercase tracking-[.28em] text-muted">Concierge</p>
                <p className="mt-6 max-w-xs text-lg leading-8 text-pearl/80">
                  Private styling, atelier appointments, and made-to-order editions available by
                  request.
                </p>
              </aside>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
