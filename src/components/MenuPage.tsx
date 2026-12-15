import { useEffect } from 'react';

export interface MenuItem {
  category: string;
  titleTop: string;
  titleBottom: string;
  name: string;
  japaneseTag?: string;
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
    <div className="min-h-screen w-full bg-[#FAF5EC] text-[#30150F] selection:bg-[#30150F] selection:text-[#FAF5EC]">
      {/* Fixed Left Column (Desktop lg+ only; mobile uses bottom logo + fixed bottom-right CLOSE pill) */}
      <aside
        aria-label="Menu navigation sidebar"
        className="hidden lg:flex lg:fixed lg:top-0 lg:left-0 lg:bottom-0 lg:w-[31.7%] bg-[#FAF5EC] lg:border-r border-[#30150F] flex-col items-start justify-between px-9 py-8 z-30"
      >
        {/* Top-Left Solid Pill CLOSE Button */}
        <button
          type="button"
          onClick={onClose}
          className="bg-[#30150F] text-[#FAF5EC] rounded-full h-[36px] px-9 font-display text-[11px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap inline-flex items-center justify-center hover:bg-[#4a2218] transition-colors cursor-pointer"
        >
          CLOSE
        </button>

        {/* Bottom-Left Brand Logo */}
        <div className="flex items-end justify-start w-full">
          <img
            src="/assets/chapati-guys-logo@2x.png"
            srcSet="/assets/chapati-guys-logo.png 1x, /assets/chapati-guys-logo@2x.png 2x"
            alt="Chapati Guys"
            referrerPolicy="no-referrer"
            className="w-[290px] max-w-full object-contain select-none -rotate-[8deg] origin-bottom-left mb-2"
          />
        </div>
      </aside>

      {/* Right Column: Vertical Scrollable Menu List + Bottom Full-Bleed Craft Photo */}
      <main className="w-full lg:ml-[31.7%] lg:w-[68.3%] min-h-screen bg-[#FAF5EC]">
        <div className="pt-4 sm:pt-6 lg:pt-10 border-b border-[#30150F]" />

        {/* Individual Menu Items */}
        <div className="divide-y divide-[#30150F] border-b border-[#30150F]">
          {items.map((item) => (
            <article
              key={item.name}
              className="px-6 sm:px-10 lg:px-12 py-10 sm:py-12 lg:py-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 sm:gap-10"
            >
              {/* Left Text Details */}
              <div className="flex-1 min-w-0 max-w-[400px]">
                <span className="inline-flex items-center justify-center rounded-full border border-[#30150F] px-5 py-1 font-display text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.04em] text-[#30150F]">
                  {item.category}
                </span>

                <h1 className="font-display font-bold text-[#30150F] text-[40px] sm:text-[52px] lg:text-[62px] leading-[0.95] tracking-[-0.02em] mt-4">
                  <span className="block">{item.titleTop}</span>
                  <span className="block">{item.titleBottom}</span>
                </h1>

                {item.japaneseTag && (
                  <p className="font-display text-[11px] font-semibold tracking-[0.04em] text-[#30150F]/85 mt-4 uppercase">
                    {item.japaneseTag}
                  </p>
                )}

                <p className="font-editorial text-[#30150F] text-[15px] sm:text-[17px] leading-[1.45] mt-2">
                  {item.description}
                </p>

                <p className="font-display font-bold text-[#30150F] text-[20px] sm:text-[22px] tracking-tight mt-5">
                  {item.price}
                  <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.04em] ml-1.5 uppercase">
                    {item.currency}
                  </span>
                </p>
              </div>

              {/* Right Overhead Ceramic Plate Photo / Circular Placeholder */}
              <div className="w-[215px] h-[215px] sm:w-[245px] sm:h-[245px] lg:w-[285px] lg:h-[285px] rounded-full overflow-hidden shrink-0 self-end sm:self-center bg-[#30150F]/10 border border-[#30150F]/20 flex items-center justify-center">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover scale-[1.34] select-none"
                  />
                ) : null}
              </div>
            </article>
          ))}

          {/* Special Sharing Pack Row above Full-Bleed Image */}
          <article className="px-6 sm:px-10 lg:px-12 py-10 sm:py-12">
            <span className="inline-flex items-center justify-center rounded-full border border-[#30150F] px-5 py-1 font-display text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.04em] text-[#30150F]">
              SHARING BOX
            </span>

            <h2 className="font-display font-bold text-[#30150F] text-[32px] sm:text-[42px] lg:text-[48px] leading-[0.98] tracking-[-0.02em] mt-4">
              Family Chapati Stack
            </h2>

            <p className="font-editorial text-[#30150F] text-[15px] sm:text-[17px] leading-[1.45] mt-3 max-w-[460px]">
              Six hot hand-rolled chapatis brushed lightly with warm desi ghee, wrapped in foil for the table.
            </p>
            <p className="font-editorial text-[#30150F]/80 text-[13px] sm:text-[14px] mt-1">
              *Prepared fresh to order daily while dough lasts.
            </p>

            <p className="font-display font-bold text-[#30150F] text-[18px] sm:text-[20px] tracking-tight mt-5">
              Box of 6 &nbsp; £9.50
              <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.04em] ml-1.5 uppercase">
                GBP
              </span>
            </p>
          </article>
        </div>

        {/* Bottom Full-Bleed Landscape Craft Image with Hand-Drawn Brand Accent */}
        <section
          aria-label="Fresh ghee-brushed chapati on cast-iron tawa"
          className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-[#30150F]"
        >
          <img
            src="/src/assets/images/menu_craft_landscape_1797324285386.jpg"
            alt="Artisan hands brushing golden melted ghee onto a freshly blistered chapati on a cast-iron tawa"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover select-none"
          />

          {/* Bold Espresso-Brown Hand-Drawn Loop & Double Accent Strokes */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 675"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none select-none"
          >
            <path
              d="M 1030 340 C 860 285, 510 290, 250 375 C 95 428, 70 505, 195 552 C 365 612, 815 618, 1085 538 C 1225 496, 1215 395, 1065 348 C 1020 334, 965 322, 920 310"
              fill="none"
              stroke="#30150F"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 215 588 C 280 608, 365 620, 445 624"
              fill="none"
              stroke="#30150F"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <path
              d="M 320 634 C 395 648, 485 654, 575 648"
              fill="none"
              stroke="#30150F"
              strokeWidth="11"
              strokeLinecap="round"
            />
          </svg>
        </section>

        {/* Mobile Bottom Tilted Brand Logo below Craft Image */}
        <div className="lg:hidden w-full bg-[#FAF5EC] pt-14 pb-24 px-6 flex items-center justify-center">
          <img
            src="/assets/chapati-guys-logo@2x.png"
            srcSet="/assets/chapati-guys-logo.png 1x, /assets/chapati-guys-logo@2x.png 2x"
            alt="Chapati Guys"
            referrerPolicy="no-referrer"
            className="w-[220px] max-w-full h-auto object-contain select-none -rotate-[8deg]"
          />
        </div>
      </main>

      {/* Mobile Fixed Bottom-Right CLOSE Pill Button */}
      <button
        type="button"
        onClick={onClose}
        className="fixed bottom-5 right-5 z-40 lg:hidden bg-[#30150F] text-[#FAF5EC] rounded-full h-[34px] px-7 font-display text-[10.5px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap inline-flex items-center justify-center shadow-lg hover:bg-[#4a2218] transition-colors cursor-pointer"
      >
        CLOSE
      </button>
    </div>
  );
}
