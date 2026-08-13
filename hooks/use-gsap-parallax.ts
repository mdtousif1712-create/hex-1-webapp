'use client';

import { RefObject, useEffect } from 'react';
import { useReducedMotion } from './use-reduced-motion';

export function useGsapParallax(target: RefObject<HTMLElement | null>, amount = 80) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !target.current) {
      return;
    }

    let cleanup = () => {};

    async function setup() {
      const gsapModule = await import('gsap');
      const scrollTriggerModule = await import('gsap/ScrollTrigger');
      const gsap = gsapModule.gsap;
      const ScrollTrigger = scrollTriggerModule.ScrollTrigger;

      gsap.registerPlugin(ScrollTrigger);

      const tween = gsap.to(target.current, {
        y: amount,
        ease: 'none',
        scrollTrigger: {
          trigger: target.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });

      cleanup = () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    }

    setup();

    return () => cleanup();
  }, [amount, prefersReducedMotion, target]);
}
