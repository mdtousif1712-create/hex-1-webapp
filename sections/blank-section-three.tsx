import Image from 'next/image';

export function BlankSectionThree() {
  return (
    <section className="relative flex w-full flex-col items-center justify-center w-full">
      <div className="relative w-full aspect-[16/9] sm:aspect-video lg:h-screen">
        <Image 
          src="/hex group.png" 
          alt="HEXING models group photo" 
          fill 
          className="object-cover object-center" 
          sizes="100vw"
        />
      </div>
    </section>
  );
}
