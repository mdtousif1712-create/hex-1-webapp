import { SectionHeading } from '@/components/ui/section-heading';
import { Star } from 'lucide-react';

const videoIds = [
  'ss9wBkNgji8',
  'Ua620hMTITk',
  'gs1eO1Qu8bg',
  'xgCRw1XQ_Rw'
];

const reviewsData = [
  {
    type: 'summary',
    rating: 'EXCELLENT',
    stars: 5,
    reviewsCount: 42
  },
  {
    type: 'review',
    name: 'Farzana kaladgi',
    time: '1 year ago',
    stars: 4,
    text: "It's ok",
    initial: 'F',
    color: 'bg-green-700'
  },
  {
    type: 'review',
    name: 'Sulaiman Sulai',
    time: '3 years ago',
    stars: 5,
    text: "We are doing business almost 20 years .. not only reason for quality it's gud bonding with every customer",
    initial: 'S',
    color: 'bg-blue-600'
  },
  {
    type: 'review',
    name: 'mohammed sanaulla',
    time: '3 years ago',
    stars: 5,
    text: "Can I have phone no.",
    initial: 'M',
    color: 'bg-blue-700'
  },
  {
    type: 'review',
    name: 'Gadwalkar Bhavana',
    time: '3 years ago',
    stars: 5,
    text: "It was nice visiting the place very good quality bags.",
    initial: 'G',
    color: 'bg-orange-600'
  }
];

const reviewsLoop = [...reviewsData, ...reviewsData, ...reviewsData, ...reviewsData];

export function BlankSectionTwo() {
  return (
    <section className="relative w-full min-h-[70vh] bg-charcoal py-16 text-pearl lg:py-20 flex flex-col overflow-hidden">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col px-5 md:px-10">
        <SectionHeading
          align="center"
          title="HEXING bag blogs"
          copy="watch us on youtube"
        />

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 flex-1">
          {videoIds.map((id, index) => (
            <div 
              key={index} 
              className="relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-ink border border-white/10"
            >
              {id ? (
                <iframe
                  src={`https://www.youtube.com/embed/${id}`}
                  title={`YouTube video ${index + 1}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              ) : (
                <span className="text-[11px] uppercase tracking-[.24em] text-muted">
                  Video {index + 1} (Coming Soon)
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-32 w-full flex flex-col items-center">
        <SectionHeading
          align="center"
          title="what people think about us"
        />
      </div>

      <div className="mt-10 w-full overflow-hidden py-6 border-y border-white/10 bg-black">
        <div className="flex w-max animate-marquee gap-6 px-6 hover:[animation-play-state:paused]">
          {reviewsLoop.map((item, index) => (
            <div key={`review-${index}`} className="shrink-0">
              {item.type === 'summary' ? (
                <div className="w-[240px] h-full rounded-2xl bg-[#f5f5f5] border border-gray-200 p-5 flex flex-col items-center justify-center gap-3 transition-colors hover:bg-[#eaeaea]">
                  <h3 className="text-lg font-semibold tracking-wide text-black">{item.rating}</h3>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#fbbc04] text-[#fbbc04]" />
                    ))}
                  </div>
                  <p className="text-xs text-gray-600">Based on <b className="text-black">{item.reviewsCount} reviews</b></p>
                  <div className="text-xl font-bold flex gap-[2px] items-center mt-2 font-sans tracking-tighter">
                    <span className="text-[#4285F4]">G</span>
                    <span className="text-[#EA4335]">o</span>
                    <span className="text-[#FBBC05]">o</span>
                    <span className="text-[#4285F4]">g</span>
                    <span className="text-[#34A853]">l</span>
                    <span className="text-[#EA4335]">e</span>
                  </div>
                </div>
              ) : (
                <div className="w-[260px] h-full rounded-2xl bg-[#f5f5f5] border border-gray-200 p-5 flex flex-col gap-3 transition-colors hover:bg-[#eaeaea]">
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-white font-semibold text-sm ${item.color}`}>
                      {item.initial}
                    </div>
                    <div className="flex flex-col flex-1 overflow-hidden">
                      <span className="font-medium text-black text-sm truncate">{item.name}</span>
                      <span className="text-[11px] text-gray-500 mt-0.5">{item.time}</span>
                    </div>
                    <div className="w-5 h-5 shrink-0 flex items-center justify-center text-lg font-bold font-sans">
                      <span className="text-[#4285F4]">G</span>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3 h-3 ${i < (item.stars || 0) ? 'fill-[#fbbc04] text-[#fbbc04]' : 'fill-gray-300 text-gray-300'}`} />
                    ))}
                  </div>
                  <p className="text-xs text-black/80 leading-relaxed overflow-hidden">
                    {item.text}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
