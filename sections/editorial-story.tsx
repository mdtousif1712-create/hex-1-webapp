'use client';

import { useRef } from 'react';
import { ImageFrame } from '@/components/ui/image-frame';
import { images } from '@/constants/images';
import { useGsapParallax } from '@/hooks/use-gsap-parallax';

export function EditorialStory() {
  const imageRef = useRef<HTMLDivElement>(null);
  useGsapParallax(imageRef, -70);

  return (
    <section
      className="bg-ink px-5 py-24 text-pearl md:px-10 lg:py-36"
      id="story"
      aria-labelledby="story-title"
    >
      <div className="mx-auto grid max-w-[1600px] items-center gap-14 lg:grid-cols-2">
        <div ref={imageRef} className="col-span-1 lg:col-start-1 lg:col-end-3 max-w-2xl mx-auto w-full">
          <ImageFrame
            alt="Editorial model in dark tailored clothing"
            className="aspect-[4/5] min-h-[520px]"
            fill
            src={images.story}
          />
        </div>
      </div>
    </section>
  );
}
