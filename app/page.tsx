import { TextBox } from '@/sections/text-box';
import { BrandStory } from '@/sections/brand-story';
import { FeaturedCollection } from '@/sections/featured-collection';
import { Hero } from '@/sections/hero';
import { Newsletter } from '@/sections/newsletter';
import { ProductShowcase } from '@/sections/product-showcase';


import { BlankSectionThree } from '@/sections/blank-section-three';

export default function Home() {
  return (
    <main>
      <Hero />
      <TextBox />
      <FeaturedCollection />
      <ProductShowcase />


      <BlankSectionThree />
      <BrandStory />
      <Newsletter />
    </main>
  );
}
