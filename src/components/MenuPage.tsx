import { useEffect } from 'react';

export interface MenuItem {
  category: string;
  titleTop: string;
  titleBottom: string;
  name: string;
  description: string;
  price: string;
  currency: string;
  image: string;
  alt: string;
}

interface MenuPageProps {
  items: MenuItem[];
  onClose: () => void;
}

export default function MenuPage({ items, onClose }: MenuPageProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="min-h-screen w-full bg-[#FAF5EC] text-[#30150F] selection:bg-[#F2C656] selection:text-[#30150F]">
      {/* Fixed Left Column (Desktop lg+ only; mobile uses bottom logo + fixed bottom-right CLOSE pill) */}
      <aside
        aria-label="Menu navigation sidebar"
        className="hidden lg:flex lg:fixed lg:top-0 lg:left-0 lg:bottom-0 lg:w-[31.7%] bg-[#FAF5EC] lg:border-r border-[#30150F] flex-col items-start justify-between px-9 py-8 z-30"
      >
        {/* Top-Left Solid Pill CLOSE Button */}
        <button
          type="button"
          onClick={onClose}
          className="bg-[#F2C656] border-[1.5px] border-[#30150F] text-[#30150F] rounded-full h-[36px] px-9 font-display text-[11px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap inline-flex items-center justify-center hover:bg-[#30150F] hover:text-[#FAF5EC] transition-colors cursor-pointer"
        >
          CLOSE
        </button>

        {/* Bottom-Left Brand Logo */}
        <div className="flex items-end justify-start w-full">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer bg-transparent border-none p-0 inline-flex items-center justify-center w-[210px] h-[210px] aspect-square"
            aria-label="Go to home"
          >
            <img
              src="/assets/chapati-guys-emblem.png"
              alt="Chapati Guys"
              decoding="async"
              className="w-full h-full object-contain select-none mb-2"
            />
          </button>
        </div>
      </aside>

      {/* Right Column: Vertical Scrollable Menu List + Bottom Full-Bleed Craft Photo */}
      <main className="w-full lg:ml-[31.7%] lg:w-[68.3%] min-h-screen bg-[#FAF5EC]">
        <div className="pt-4 sm:pt-6 lg:pt-10 border-b border-[#30150F]" />

        {/* Individual Menu Items */}
        <div className="divide-y divide-[#30150F]">
          {items.map((item) => (
            <article
              key={item.name}
              className="px-6 sm:px-10 lg:px-12 py-10 sm:py-12 lg:py-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 sm:gap-10"
            >
              {/* Left Text Details */}
              <div className="flex-1 min-w-0 max-w-[400px]">
                <span className="inline-flex items-center justify-center rounded-full border border-[#30150F] bg-[#F2C656]/25 px-5 py-1 font-display text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.04em] text-[#30150F]">
                  {item.category}
                </span>

                <h1 className="font-display font-bold text-[#30150F] text-[40px] sm:text-[52px] lg:text-[62px] leading-[0.95] tracking-[-0.02em] mt-4">
                  <span className="block">{item.titleTop}</span>
                  {item.titleBottom && <span className="block">{item.titleBottom}</span>}
                </h1>

                <p className="font-editorial text-[#30150F] text-[15px] sm:text-[17px] leading-[1.45] mt-2">
                  {item.description}
                </p>

                <p className="font-display font-bold text-[#30150F] text-[20px] sm:text-[22px] tracking-tight mt-5">
                  {item.price}
                  <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.04em] ml-1.5 uppercase text-[#F2C656]">
                    {item.currency}
                  </span>
                </p>
              </div>

              {/* Right Overhead Ceramic Plate Photo */}
              <div className="w-[215px] h-[215px] sm:w-[245px] sm:h-[245px] lg:w-[285px] lg:h-[285px] rounded-full overflow-hidden shrink-0 self-end sm:self-center bg-[#F2EFE8] flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="eager"
                  decoding="sync"
                  className="w-full h-full object-cover scale-[1.34] select-none"
                />
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Full-Bleed Landscape Kitchen Grill Image */}
        <section
          aria-label="Chef cooking spiced donner meat and peppers on the flat grill"
          className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-[#30150F]"
        >
          <img
            src="/src/assets/images/menu_grill_editorial_16x9_1797423680568.jpg"
            alt="Chef in mustard yellow sweatshirt and black glove cooking spiced donner meat, red onions, and peppers on a flat grill"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="w-full h-full object-cover select-none contrast-[1.03] saturate-[0.96] sepia-[0.06]"
          />
        </section>

        {/* Mobile Bottom Brand Logo below Craft Image */}
        <div className="lg:hidden w-full bg-[#FAF5EC] pt-14 pb-24 px-6 flex items-center justify-center">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer bg-transparent border-none p-0 inline-flex items-center justify-center w-[160px] h-[160px] aspect-square"
            aria-label="Go to home"
          >
            <img
              src="/assets/chapati-guys-emblem.png"
              alt="Chapati Guys"
              loading="eager"
              decoding="sync"
              className="w-full h-full object-contain select-none"
            />
          </button>
        </div>
      </main>

      {/* Mobile Fixed Bottom-Right CLOSE Pill Button */}
      <button
        type="button"
        onClick={onClose}
        className="fixed bottom-5 right-5 z-40 lg:hidden bg-[#F2C656] border-[1.5px] border-[#30150F] text-[#30150F] rounded-full h-[34px] px-7 font-display text-[10.5px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap inline-flex items-center justify-center shadow-lg hover:bg-[#30150F] hover:text-[#FAF5EC] transition-colors cursor-pointer"
      >
        CLOSE
      </button>
    </div>
  );
}
