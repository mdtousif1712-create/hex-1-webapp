'use client';



export function BrandStory() {
  const platforms = [
    { name: 'Myntra', src: '/myn.jpg', scaleClass: 'h-12 md:h-20 lg:h-24 scale-[1.3]' },
    { name: 'AJIO', src: '/ajio.png', scaleClass: 'h-10 md:h-16 lg:h-20 scale-[1.5]' },
    { name: 'Amazon', src: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg', scaleClass: 'h-8 md:h-12 lg:h-16' },
    { name: 'Flipkart', src: '/flip.png', scaleClass: 'h-12 md:h-20 lg:h-24 scale-[1.4]' }
  ];

  // Duplicate for smooth marquee effect
  const scrollingLogos = [...platforms, ...platforms, ...platforms, ...platforms, ...platforms];

  return (
    <section className="w-full bg-[#FAFAFA] py-12 md:py-20 lg:py-28 overflow-hidden">
      <div className="flex flex-col items-center justify-center">
        <h2 className="mb-10 md:mb-16 text-center font-serif font-light text-2xl sm:text-3xl lg:text-4xl leading-relaxed tracking-wide text-[#111]">
          We Are Available On
        </h2>

        <div className="w-full overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-24 px-12 hover:[animation-play-state:paused]">
            {scrollingLogos.map((platform, index) => (
              <div key={`${platform.name}-${index}`} className="flex shrink-0 items-center justify-center transition-all duration-300">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={platform.src} 
                  alt={platform.name} 
                  className={`w-auto object-contain ${platform.scaleClass}`} 
                  onError={(e) => {
                    // Fallback to text if logo fails to load
                    (e.target as HTMLImageElement).style.display = 'none';
                    (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                  }}
                />
                <span className="hidden font-sans text-2xl font-bold text-gray-800 uppercase tracking-widest">
                  {platform.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
