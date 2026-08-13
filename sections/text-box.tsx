import Image from "next/image";

export function TextBox() {
  const categories = [
    { name: "Women Handbags", img1: "/products/hex hb 1.png", img2: "/products/hex hb 2.png" },
    { name: "Women Slings", img1: "/products/hex sli 1.png", img2: "/products/hex sli 2.png" },
    { name: "Duffel Bags", img1: "/products/hex duff 1.png", img2: "/products/hex duff 2.png" },
    { name: "Men Side Bags", img1: "/products/hex man side 1.png", img2: "/products/hex men sb 2.png" },
    { name: "Office Bags", img1: "/products/hex off b 1.png", img2: "/products/hex off b 2.png" },
    { name: "Travel Bags", img1: "/products/hex tra 1.png", img2: "/products/hex tra 2.png" },
    { name: "School Bags", img1: "/products/hex sb 1.png", img2: "/products/hex sb 2.png" },
    { name: "Lunch Bags", img1: "/products/hex lb 1.png", img2: "/products/hex lb 2.png" }
  ];

  return (
    <section className="bg-white py-16 md:py-24 flex flex-col items-center w-full">
      <h2 className="mb-16 text-2xl sm:text-3xl lg:text-4xl font-serif font-light text-center text-black max-w-3xl px-5 leading-relaxed tracking-wide">
        Explore the creations of HEXING
      </h2>

      <div className="w-full max-w-[1600px] px-5 md:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-12 md:gap-x-6 lg:gap-x-10">
          {categories.map((category, index) => (
            <div key={index} className="flex flex-col items-center group cursor-pointer">
              <div className="relative w-full aspect-[4/5] bg-[#F6F6F6] mb-5 overflow-hidden transition-colors duration-300 group-hover:bg-[#EBEBEB]">
                <Image
                  src={category.img1}
                  alt={category.name}
                  fill
                  className="object-cover transition-opacity duration-300 group-hover:opacity-0"
                />
                <Image
                  src={category.img2}
                  alt={`${category.name} hover`}
                  fill
                  className="object-cover absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </div>
              <span className="text-center text-sm sm:text-base text-black tracking-wide font-sans px-2 leading-relaxed">
                {category.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
