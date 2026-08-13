import Image from 'next/image';

export function FeaturedCollection() {
  return (
    <section className="relative bg-charcoal min-h-screen w-full flex items-center justify-center overflow-hidden" id="collections">
      <div className="absolute inset-0 w-full h-full">
        <Image 
          src="/hex 3b.png" 
          alt="Three handbags" 
          fill 
          className="object-cover object-[center_20%]"
          sizes="100vw"
        />
      </div>
    </section>
  );
}
