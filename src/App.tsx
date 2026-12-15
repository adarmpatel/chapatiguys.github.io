/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import MenuPage, { type MenuItem } from './components/MenuPage';
import MobileNavDrawer from './components/MobileNavDrawer';

const TICKER_ITEMS = [
  'Address 48 Newbank Road, Blackburn BB2 6JW',
  'Phone 07748 786200',
  'Open Monday-Friday 13:00-20:00 / Saturday 17:00-20:00',
  'Sunday Closed',
];

const STORY_LINES = [
  "SINCE 2023, WE'VE BEEN PROUDLY SERVING BLACKBURN",
  'WITH DELICIOUS CHAPATIS AND A LITTLE EXTRA WARMTH,',
  'CREATING A FAMILY-FRIENDLY PLACE WHERE GOOD FOOD',
  'AND GREAT MEMORIES GO HAND IN HAND.',
];

const STORY_PARAGRAPH =
  "SINCE 2023, WE'VE BEEN PROUDLY SERVING BLACKBURN WITH DELICIOUS CHAPATIS AND A LITTLE EXTRA WARMTH, CREATING A FAMILY-FRIENDLY PLACE WHERE GOOD FOOD AND GREAT MEMORIES GO HAND IN HAND.";

const MENU_ITEMS: MenuItem[] = [
  {
    category: 'roti',
    titleTop: 'Roti',
    titleBottom: '',
    name: 'Roti',
    description: 'Traditional hand-rolled wholewheat roti cooked fresh on the tawa.',
    price: '£0.45',
    currency: 'GBP',
    image: '/src/assets/images/menu_plain_chapati_1797323552189.jpg',
    alt: 'Freshly blistered wholewheat Roti on a white ceramic plate',
  },
  {
    category: 'roti',
    titleTop: 'Medium Brown',
    titleBottom: 'Roti',
    name: 'Medium Brown Roti',
    description: 'Medium-sized brown wholewheat roti, soft and freshly toasted.',
    price: '£0.50',
    currency: 'GBP',
    image: '/assets/menu/medium-brown-roti.jpg',
    alt: 'Medium Brown Roti on a white ceramic plate',
  },
  {
    category: 'naan',
    titleTop: 'Plain',
    titleBottom: 'Naan',
    name: 'Plain Naan',
    description: 'Soft, pillowy hand-stretched naan baked fresh.',
    price: '£1.20',
    currency: 'GBP',
    image: '/assets/menu/plain-naan.jpg',
    alt: 'Plain Naan on a white ceramic plate',
  },
  {
    category: 'naan',
    titleTop: 'Garlic',
    titleBottom: 'Naan',
    name: 'Garlic Naan',
    description: 'Hand-stretched naan topped with roasted garlic and herbs.',
    price: '£1.60',
    currency: 'GBP',
    image: '/src/assets/images/menu_garlic_naan_1797323551817.jpg',
    alt: 'Blistered Garlic Naan with fresh coriander leaves on a white plate',
  },
  {
    category: 'paratha',
    titleTop: 'Keema',
    titleBottom: 'Paratha',
    name: 'Keema Paratha',
    description: 'Flaky golden paratha stuffed with spiced minced meat.',
    price: '£5.00',
    currency: 'GBP',
    image: '',
    alt: 'Keema Paratha placeholder',
  },
  {
    category: 'paratha',
    titleTop: 'Chicken',
    titleBottom: 'Paratha',
    name: 'Chicken Paratha',
    description: 'Crisp layered paratha filled with seasoned chicken.',
    price: '£5.00',
    currency: 'GBP',
    image: '',
    alt: 'Chicken Paratha placeholder',
  },
  {
    category: 'paratha',
    titleTop: 'Special Donner',
    titleBottom: 'Paratha',
    name: 'Special Donner Paratha',
    description: 'Hearty paratha loaded with special donner meat.',
    price: '£6.00',
    currency: 'GBP',
    image: '',
    alt: 'Special Donner Paratha placeholder',
  },
  {
    category: 'paratha',
    titleTop: 'Plain',
    titleBottom: 'Paratha',
    name: 'Plain Paratha',
    description: 'Classic flaky, buttery layered paratha cooked crisp.',
    price: '£2.50',
    currency: 'GBP',
    image: '/assets/menu/plain-paratha.jpg',
    alt: 'Plain Paratha on a white ceramic plate',
  },
  {
    category: 'paratha',
    titleTop: 'Aloo',
    titleBottom: 'Paratha',
    name: 'Aloo Paratha',
    description: 'Golden paratha stuffed with spiced mashed potatoes.',
    price: '£4.00',
    currency: 'GBP',
    image: '',
    alt: 'Aloo Paratha placeholder',
  },
  {
    category: 'sweet',
    titleTop: 'Marga',
    titleBottom: '(Sweet half moon)',
    name: 'Marga (Sweet half moon)',
    description: 'Traditional sweet half-moon pastry.',
    price: '£7.00',
    currency: 'GBP',
    image: '',
    alt: 'Marga (Sweet half moon) placeholder',
  },
  {
    category: 'sweet',
    titleTop: 'Soji',
    titleBottom: 'Ladoo',
    name: 'Soji Ladoo',
    description: 'Classic sweet semolina ladoo.',
    price: '£7.00',
    currency: 'GBP',
    image: '',
    alt: 'Soji Ladoo placeholder',
  },
  {
    category: 'sweet',
    titleTop: 'Sugar',
    titleBottom: 'Ladoo',
    name: 'Sugar Ladoo',
    description: 'Traditional sweet sugar ladoo.',
    price: '£7.00',
    currency: 'GBP',
    image: '',
    alt: 'Sugar Ladoo placeholder',
  },
  {
    category: 'savoury',
    titleTop: 'Curry',
    titleBottom: 'Ladoo',
    name: 'Curry Ladoo',
    description: 'Spiced savoury ladoo.',
    price: '£7.00',
    currency: 'GBP',
    image: '/assets/menu/curry-ladoo.jpg',
    alt: 'Curry Ladoo on a white ceramic plate',
  },
  {
    category: 'sweet',
    titleTop: 'Shakar',
    titleBottom: 'Para',
    name: 'Shakar Para',
    description: 'Crispy sweet diamond-cut bites.',
    price: '£3.50',
    currency: 'GBP',
    image: '',
    alt: 'Shakar Para placeholder',
  },
  {
    category: 'savoury',
    titleTop: 'Namak',
    titleBottom: 'Para',
    name: 'Namak Para',
    description: 'Crisp, lightly salted savoury pastry strips.',
    price: '£3.50',
    currency: 'GBP',
    image: '',
    alt: 'Namak Para placeholder',
  },
  {
    category: 'savoury',
    titleTop: 'Mehti',
    titleBottom: 'Puri',
    name: 'Mehti Puri',
    description: 'Crispy savoury puris flavoured with fenugreek.',
    price: '£4.50',
    currency: 'GBP',
    image: '',
    alt: 'Mehti Puri placeholder',
  },
  {
    category: 'savoury',
    titleTop: 'Varki',
    titleBottom: 'Puri',
    name: 'Varki Puri',
    description: 'Flaky, multi-layered crispy savoury puri.',
    price: '£5.00',
    currency: 'GBP',
    image: '',
    alt: 'Varki Puri placeholder',
  },
  {
    category: 'sweet',
    titleTop: 'Chocolate',
    titleBottom: 'Brownies',
    name: 'Chocolate Brownies',
    description: 'Rich, fudgy chocolate brownies.',
    price: '£3.00',
    currency: 'GBP',
    image: '/assets/menu/chocolate-brownies.jpg',
    alt: 'Chocolate Brownies on a white ceramic plate',
  },
  {
    category: 'sweet',
    titleTop: 'Chocolate',
    titleBottom: 'Blondies',
    name: 'Chocolate Blondies',
    description: 'Soft, chewy chocolate blondies.',
    price: '£3.00',
    currency: 'GBP',
    image: '',
    alt: 'Chocolate Blondies placeholder',
  },
  {
    category: 'sweet',
    titleTop: 'Sesame',
    titleBottom: 'Snaps',
    name: 'Sesame Snaps',
    description: 'Crunchy caramelised sesame seed snaps.',
    price: '£2.00',
    currency: 'GBP',
    image: '',
    alt: 'Sesame Snaps placeholder',
  },
  {
    category: 'condiment',
    titleTop: 'Mix',
    titleBottom: 'Achaar',
    name: 'Mix Achaar',
    description: 'Tangy, spiced traditional mixed pickle.',
    price: '£5.50',
    currency: 'GBP',
    image: '/assets/menu/mix-achaar.jpg',
    alt: 'Mix Achaar in a small bowl on a white ceramic plate',
  },
  {
    category: 'condiment',
    titleTop: 'Carrot',
    titleBottom: 'Pickle',
    name: 'Carrot Pickle',
    description: 'Crisp, spiced carrot pickle.',
    price: '£3.00',
    currency: 'GBP',
    image: '',
    alt: 'Carrot Pickle placeholder',
  },
  {
    category: 'extra',
    titleTop: 'Bombay',
    titleBottom: 'Potatoes',
    name: 'Bombay Potatoes',
    description: 'Spiced, pan-roasted Bombay potatoes.',
    price: '£2.50',
    currency: 'GBP',
    image: '',
    alt: 'Bombay Potatoes placeholder',
  },
  {
    category: 'savoury',
    titleTop: 'Khamaan',
    titleBottom: '',
    name: 'Khamaan',
    description: 'Light, spongy savoury steamed gram-flour snack.',
    price: '£3.00',
    currency: 'GBP',
    image: '',
    alt: 'Khamaan placeholder',
  },
  {
    category: 'savoury',
    titleTop: 'Papri',
    titleBottom: 'Chaat',
    name: 'Papri Chaat',
    description: 'Crispy wafers topped with chutneys, yoghurt, and spices.',
    price: '£4.00',
    currency: 'GBP',
    image: '',
    alt: 'Papri Chaat placeholder',
  },
  {
    category: 'savoury',
    titleTop: 'Samosa',
    titleBottom: 'Chaat',
    name: 'Samosa Chaat',
    description: 'Crushed samosa layered with chickpeas, chutneys, and yoghurt.',
    price: '£4.00',
    currency: 'GBP',
    image: '',
    alt: 'Samosa Chaat placeholder',
  },
  {
    category: 'extra',
    titleTop: 'Veg Pasta /',
    titleBottom: 'Noodles',
    name: 'Veg Pasta / Noodles',
    description: 'Freshly prepared vegetable pasta or noodles.',
    price: '£3.50',
    currency: 'GBP',
    image: '',
    alt: 'Veg Pasta / Noodles placeholder',
  },
  {
    category: 'extra',
    titleTop: 'Chicken Pasta /',
    titleBottom: 'Noodles',
    name: 'Chicken Pasta / Noodles',
    description: 'Freshly prepared chicken pasta or noodles.',
    price: '£4.50',
    currency: 'GBP',
    image: '',
    alt: 'Chicken Pasta / Noodles placeholder',
  },
];

const SHOP_SLIDES = [
  {
    src: '/src/assets/images/chapati_shop_interior_1_1797274500121.jpg',
    alt: 'Chapati Guys interior counter',
    sizeClass: 'w-[140px] sm:w-[170px] h-[250px] sm:h-[310px]',
  },
  {
    src: '/src/assets/images/chapati_shop_interior_2_1797274499978.jpg',
    alt: 'Chapati Guys storefront exterior',
    sizeClass: 'w-[220px] sm:w-[270px] h-[320px] sm:h-[395px]',
  },
  {
    src: '/src/assets/images/menu_craft_landscape_1797324285386.jpg',
    alt: 'Fresh ghee-brushed chapati on cast-iron tawa',
    sizeClass: 'w-[190px] sm:w-[235px] h-[250px] sm:h-[310px]',
  },
  {
    src: '/src/assets/images/chapati_shop_interior_3_1797274499998.jpg',
    alt: 'Chapati Guys dining area',
    sizeClass: 'w-[155px] sm:w-[190px] h-[285px] sm:h-[350px]',
  },
  {
    src: '/src/assets/images/chapati_dough_rolling_inset_1797273274708.jpg',
    alt: 'Hand-rolling fresh wholewheat dough',
    sizeClass: 'w-[205px] sm:w-[250px] h-[300px] sm:h-[370px]',
  },
  {
    src: '/src/assets/images/chapati_panoramic_showcase_1797273276586.jpg',
    alt: 'Fresh blistered chapatis straight from the tawa',
    sizeClass: 'w-[175px] sm:w-[215px] h-[250px] sm:h-[310px]',
  },
];

// Smooth Chapati Cursor Tracker component for desktop
function ChapatiCursorTracker() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // Only enable on desktop with fine mouse pointer
    const checkPointer = () => {
      const fine = window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 768;
      setIsDesktop(fine);
    };

    checkPointer();
    window.addEventListener('resize', checkPointer);

    return () => window.removeEventListener('resize', checkPointer);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    let animId: number;
    let prevX = targetPos.current.x;
    let tilt = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetPos.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    const animate = () => {
      // Smooth lerp follow
      const dx = targetPos.current.x - currentPos.current.x;
      const dy = targetPos.current.y - currentPos.current.y;

      currentPos.current.x += dx * 0.12;
      currentPos.current.y += dy * 0.12;

      // Subtle dynamic tilt based on horizontal velocity
      const vx = targetPos.current.x - prevX;
      prevX = targetPos.current.x;
      tilt += (vx * 1.3 - tilt) * 0.12;
      const clampedTilt = Math.max(-18, Math.min(18, tilt));

      if (cursorRef.current) {
        // Position chapati above the cursor tip with a clear gap (70px above cursor tip)
        cursorRef.current.style.transform = `translate3d(${currentPos.current.x - 28}px, ${currentPos.current.y - 70}px, 0) rotate(${clampedTilt}deg)`;
      }

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isDesktop, visible]);

  if (!isDesktop) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none z-[60] transition-opacity duration-200 will-change-transform"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <img
        src="/assets/chapati-cursor.png"
        alt=""
        className="w-[56px] h-auto drop-shadow-[0_8px_14px_rgba(48,21,15,0.18)] select-none"
        draggable={false}
      />
    </div>
  );
}

export default function App() {
  const [scrollY, setScrollY] = useState(0);
  const [activeMenuIndex, setActiveMenuIndex] = useState(0);
  const [showMenuPage, setShowMenuPage] = useState(() => window.location.hash === '#menu');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveMenuIndex((prev) => (prev + 1) % MENU_ITEMS.length);
    }, 2400);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setShowMenuPage(window.location.hash === '#menu');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openMenuPage = () => {
    if (window.location.hash !== '#menu') {
      window.location.hash = 'menu';
    }
    setShowMenuPage(true);
  };

  const closeMenuPage = () => {
    if (window.location.hash === '#menu') {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setShowMenuPage(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="top" className="min-h-screen w-full bg-[#30150F] text-[#30150F] flex flex-col justify-between overflow-x-hidden selection:bg-[#30150F] selection:text-[#FAF5EC] pb-[88px] md:pb-[46px]">
      {/* Smooth Chapati Cursor Tracker */}
      <ChapatiCursorTracker />

      {/* Hero Section */}
      <section className="min-h-[100svh] w-full bg-[#FAF5EC] flex flex-col justify-between relative">
        {/* Top Navigation Header - Mobile: left logo + right 2-line hamburger; Desktop: pills + centered logo + mode */}
        <header className="w-full px-4 sm:px-8 lg:px-[68px] pt-4 lg:pt-[22px] pb-2">
          <div className="w-full grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] items-center">
            {/* Left Navigation Pills (Desktop only) */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex md:col-start-1 items-center gap-[6px] justify-start"
            >
              <button
                type="button"
                onClick={openMenuPage}
                className="h-[28px] sm:h-[30px] min-w-[86px] sm:min-w-[94px] px-[14px] sm:px-[16px] rounded-full border-[1.5px] border-[#30150F] font-display text-[9.5px] sm:text-[10px] font-medium tracking-[0.04em] uppercase whitespace-nowrap shrink-0 inline-flex items-center justify-center hover:bg-[#30150F] hover:text-[#FAF5EC] transition-colors duration-150 cursor-pointer"
              >
                <span className="inline-block scale-x-[1.08]">OUR MENU</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('shop')}
                className="h-[28px] sm:h-[30px] min-w-[68px] sm:min-w-[76px] px-[14px] sm:px-[16px] rounded-full border-[1.5px] border-[#30150F] font-display text-[9.5px] sm:text-[10px] font-medium tracking-[0.04em] uppercase whitespace-nowrap shrink-0 inline-flex items-center justify-center hover:bg-[#30150F] hover:text-[#FAF5EC] transition-colors duration-150 cursor-pointer"
              >
                <span className="inline-block scale-x-[1.08]">SHOP</span>
              </button>
              <button
                type="button"
                className="h-[28px] sm:h-[30px] min-w-[98px] sm:min-w-[106px] px-[14px] sm:px-[16px] rounded-full border-[1.5px] border-[#30150F] font-display text-[9.5px] sm:text-[10px] font-medium tracking-[0.04em] uppercase whitespace-nowrap shrink-0 inline-flex items-center justify-center hover:bg-[#30150F] hover:text-[#FAF5EC] transition-colors duration-150 cursor-pointer"
              >
                <span className="inline-block scale-x-[1.08]">INSTAGRAM</span>
              </button>
            </nav>

            {/* Brand Logo - Left aligned on mobile, centered on desktop */}
            <div className="col-start-1 justify-self-start md:col-start-2 md:justify-self-center flex items-center md:px-4">
              <a href="#top" className="inline-block">
                <img
                  src="/assets/chapati-guys-logo@2x.png"
                  srcSet="/assets/chapati-guys-logo.png 1x, /assets/chapati-guys-logo@2x.png 2x"
                  alt="Chapati Guys"
                  referrerPolicy="no-referrer"
                  className="h-[48px] sm:h-[56px] md:h-[88px] lg:h-[96px] w-auto max-h-[102px] object-contain select-none"
                />
              </a>
            </div>

            {/* Mobile Hamburger Button - Top right, 2 clean horizontal lines with no border */}
            <div className="col-start-2 justify-self-end flex md:hidden items-center">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open mobile navigation menu"
                className="p-2 -mr-2 flex flex-col items-center justify-center gap-[7px] cursor-pointer bg-transparent border-none"
              >
                <span className="w-[26px] h-[1.5px] bg-[#30150F] block" />
                <span className="w-[26px] h-[1.5px] bg-[#30150F] block" />
              </button>
            </div>

            {/* Right Order Now Button (Desktop only) */}
            <div
              aria-label="Order action"
              className="hidden md:flex md:col-start-3 items-center justify-end shrink-0"
            >
              <button
                type="button"
                className="h-[30px] sm:h-[32px] px-5 sm:px-6 rounded-full bg-[#30150F] text-[#FAF5EC] font-display text-[9.5px] sm:text-[10px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap inline-flex items-center justify-center shadow-sm cursor-default select-none"
              >
                <span className="inline-block scale-x-[1.08]">ORDER NOW</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Hero Centerpiece */}
        <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 pt-4 pb-[92px] md:pt-[8px] md:pb-[14px]">
          <div className="w-full md:w-fit max-w-full mx-auto flex flex-col items-center">
            {/* Extended Display Headline: 4 stacked lines on mobile, 2 lines on md+ */}
            <h1 className="font-display font-black uppercase text-center leading-[1.03] md:leading-[0.98] tracking-[-0.015em] text-[38px] sm:text-[52px] md:text-[64px] lg:text-[80px] w-full">
              <span className="block md:whitespace-nowrap">
                HOT,
                <br className="md:hidden" />{' '}
                FRESH
              </span>
              <span className="block md:whitespace-nowrap mt-[2px] md:mt-[4px]">
                AND
                <br className="md:hidden" />{' '}
                DELICIOUS!
              </span>
            </h1>

            {/* Mobile Centered Story Copy between headline and mascot */}
            <p className="md:hidden font-editorial font-semibold uppercase text-[9.5px] sm:text-[10px] leading-[1.45] tracking-[-0.01em] text-center mt-5 mb-4 max-w-[330px]">
              {STORY_PARAGRAPH}
            </p>

            {/* Symmetrical Flanking Editorial Copy (Desktop) + Centered Character */}
            <div className="w-full mt-1 md:mt-[18px] flex flex-col items-center md:grid md:grid-cols-[1fr_auto_1fr] md:items-start">
              {/* Left Copy (Desktop only) */}
              <div className="hidden md:flex justify-start pt-[14px] lg:pt-[20px]">
                <p className="font-editorial font-semibold uppercase text-[10px] leading-[1.32] tracking-[-0.015em] text-left whitespace-nowrap">
                  {STORY_LINES.map((line) => (
                    <span key={`left-${line}`} className="block text-[10px]">
                      {line}
                    </span>
                  ))}
                </p>
              </div>

              {/* Center Character Illustration: High-res dot-free mascot */}
              <div className="w-[205px] sm:w-[230px] md:w-[250px] h-auto md:h-[240px] flex items-center justify-center shrink-0">
                <img
                  src="/src/assets/images/chapati_guy_clean_1797334242594.jpg"
                  alt="Chapati guy chef mascot in suit and hat giving OK sign"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto md:w-[240px] md:h-[240px] object-contain mix-blend-multiply select-none pointer-events-none"
                />
              </div>

              {/* Right Copy (Desktop only) */}
              <div className="hidden md:flex justify-end pt-[14px] lg:pt-[20px]">
                <p className="font-editorial font-semibold uppercase text-[10px] leading-[1.32] tracking-[-0.015em] text-right whitespace-nowrap">
                  {STORY_LINES.map((line) => (
                    <span key={`right-${line}`} className="block text-[10px]">
                      {line}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>
        </main>
      </section>

      {/* Second Showcase Section: 852px high with 3-panel close-up roti background */}
      <section className="h-[852px] min-h-[852px] max-h-[852px] w-full relative flex items-center justify-center overflow-hidden bg-[#1e120d]">
        {/* 3-panel staggered-width close-up roti background (middle widest, left & right narrower) */}
        <div
          id="js-slidePic"
          className="absolute inset-x-0 w-full h-[120%] -top-[10%] flex will-change-transform select-none"
          data-astro-cid-j7pv25f6=""
          style={{
            transform: `translateY(${scrollY * 0.08}px)`,
          }}
        >
          <div
            className="hidden sm:block sm:w-[34%] h-full bg-cover bg-center border-r border-black/15"
            style={{ backgroundImage: `url('/src/assets/images/roti_closeup_background_1797326275604.jpg')` }}
          />
          <div
            className="w-full sm:w-[59%] h-full bg-cover bg-center sm:border-r border-black/15"
            style={{ backgroundImage: `url('/src/assets/images/roti_closeup_background_1797326275604.jpg')` }}
          />
          <div
            className="hidden sm:block sm:w-[7%] h-full bg-cover bg-left"
            style={{ backgroundImage: `url('/src/assets/images/roti_closeup_background_1797326275604.jpg')` }}
          />
        </div>

        {/* Subtle contrast scrim for crisp white typography */}
        <div className="absolute inset-0 bg-black/30" />

        {/* Foreground Content Container: vertically centered on mobile, bottom-90px aligned on lg+ */}
        <div className="relative lg:absolute lg:bottom-0 lg:pb-[90px] py-10 lg:py-0 z-10 w-full max-w-[1140px] mx-auto px-6 sm:px-10 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 lg:gap-20">
          {/* Left Inset Card: 215x322 on mobile, 300x450 on lg+ */}
          <div className="w-[215px] h-[322px] sm:w-[250px] sm:h-[375px] lg:w-[300px] lg:h-[450px] shrink-0 overflow-hidden bg-neutral-900 shadow-[0_20px_45px_rgba(0,0,0,0.35)]">
            <img
              src="/src/assets/images/chapati_dough_rolling_inset_1797273274708.jpg"
              alt="Hands hand-rolling round fresh chapati dough on marble counter"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Text Lockup matching p-index__sec01-content */}
          <div
            className="p-index__sec01-content flex flex-col items-center text-center text-white lg:-mt-[4px]"
            data-astro-cid-j7pv25f6=""
          >
            <h2
              className="p-index__sec01-heading font-display font-black text-white text-[24px] sm:text-[28px] leading-[1.06] tracking-[0.02em] uppercase text-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
              data-astro-cid-j7pv25f6=""
            >
              BRINGING
              <br data-astro-cid-j7pv25f6="" />
              QUALITY
              <br data-astro-cid-j7pv25f6="" />
              TO
              <br data-astro-cid-j7pv25f6="" />
              HOME
            </h2>

            <p
              className="p-index__sec01-text font-editorial uppercase text-white text-[10px] sm:text-[11px] leading-[1.55] tracking-[0.015em] text-center mt-6 sm:mt-8 lg:mt-10 max-w-[325px] sm:max-w-[325px] drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]"
              data-astro-cid-j7pv25f6=""
            >
              AT CHAPATI GUYS, WE BELIEVE GREAT FOOD STARTS WITH QUALITY INGREDIENTS AND A LITTLE HOME-COOKED MAGIC.
              <br className="hidden sm:inline" data-astro-cid-j7pv25f6="" />{' '}
              EVERY BITE IS PREPARED WITH CARE, TRADITION AND ATTENTION TO DETAIL, BRINGING YOU THE COMFORTING TASTE OF HOME
              <br className="hidden sm:inline" data-astro-cid-j7pv25f6="" />{' '}
              AND DELICIOUS FLAVOURS TO ENJOY WITH FAMILY AND FRIENDS!
            </p>
          </div>
        </div>
      </section>

      {/* ( OUR MENU ) Section above Shop */}
      <section
        id="our-menu"
        className="p-index__sec02 w-full bg-[#FAF5EC] text-[#30150F] pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24 relative overflow-hidden"
        data-astro-cid-j7pv25f6=""
      >
        <h2
          className="p-index__sec02-heading font-editorial text-[#30150F] text-[20px] sm:text-[24px] lg:text-[26px] tracking-[0.04em] uppercase text-center font-normal"
          data-astro-cid-j7pv25f6=""
        >
          OUR MENU
        </h2>

        <div
          className="p-index__sec02-button js-modalOpen flex justify-center mt-5 sm:mt-6"
          data-astro-cid-j7pv25f6=""
        >
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              openMenuPage();
            }}
            className="c-button-rounded--large h-[34px] sm:h-[38px] px-7 sm:px-9 rounded-full border-[1.5px] border-[#30150F] font-display text-[10px] sm:text-[11px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap inline-flex items-center justify-center hover:bg-[#30150F] hover:text-[#FAF5EC] transition-colors duration-150"
            data-astro-cid-2sfkhb5n=""
          >
            VIEW ALL
          </a>
        </div>

        <div
          className="p-index__sec02-bg relative mt-10 sm:mt-12 lg:mt-16"
          data-astro-cid-j7pv25f6=""
        >
          <div
            className="c-menu-slider__container relative w-full min-h-[280px] sm:min-h-[340px] lg:min-h-[400px] flex items-center justify-center"
            data-astro-cid-sbiomm3z=""
          >
            {/* Sliding Marquee Text Layered ON TOP OF the plate images (z-20), clicks pass through */}
            <div
              id="js-menuSlider"
              className="c-menu-slider swiper relative z-20 w-full overflow-hidden select-none pointer-events-none"
              data-astro-cid-sbiomm3z=""
            >
              <div
                className="c-menu-slider__wrapper swiper-wrapper animate-menu-marquee flex items-center whitespace-nowrap"
                data-astro-cid-sbiomm3z=""
              >
                {[0, 1].map((dupIndex) => (
                  <div
                    key={dupIndex}
                    aria-hidden={dupIndex === 1}
                    className="flex items-center shrink-0"
                  >
                    {MENU_ITEMS.map((item, idx) => (
                      <div
                        key={`${dupIndex}-${item.name}`}
                        className={`c-menu-slider__slide swiper-slide font-display font-black uppercase text-[#30150F] text-[48px] sm:text-[72px] md:text-[88px] lg:text-[104px] leading-none tracking-[-0.02em] pr-5 sm:pr-7 shrink-0 ${
                          idx === activeMenuIndex ? 'swiper-slide-active' : ''
                        }`}
                        data-astro-cid-sbiomm3z=""
                        data-swiper-slide-index={idx}
                      >
                        {item.name} /&nbsp;
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Plate Overlay (z-10) - Clicking opens the Menu page */}
            <div
              className="c-menu-slider__pic-wrap js-modalOpen absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer"
              data-astro-cid-sbiomm3z=""
              role="button"
              tabIndex={0}
              aria-label="Open full chapati menu page"
              onClick={openMenuPage}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openMenuPage();
                }
              }}
            >
              <div
                className="c-menu-slider__pic relative w-[220px] h-[220px] sm:w-[290px] sm:h-[290px] lg:w-[350px] lg:h-[350px] rounded-full overflow-hidden bg-[#FAF5EC] shadow-[0_14px_34px_rgba(48,21,15,0.14)]"
                data-astro-cid-sbiomm3z=""
              >
                {MENU_ITEMS.map((item, idx) =>
                  item.image ? (
                    <img
                      key={item.name}
                      src={item.image}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      className={`absolute inset-0 w-full h-full object-cover scale-[1.34] select-none transition-opacity duration-200 ${
                        idx === activeMenuIndex ? 'is-current opacity-100 z-10' : 'opacity-0 z-0'
                      }`}
                      data-astro-cid-sbiomm3z=""
                    />
                  ) : (
                    <div
                      key={item.name}
                      aria-label={item.alt}
                      className={`absolute inset-0 w-full h-full rounded-full bg-[#30150F]/10 border border-[#30150F]/20 transition-opacity duration-200 ${
                        idx === activeMenuIndex ? 'is-current opacity-100 z-10' : 'opacity-0 z-0'
                      }`}
                    />
                  )
                )}
              </div>
            </div>

            {/* Arrow Overlay (z-30) anchored to top-right of the plate, above sliding text (z-20) */}
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] sm:w-[290px] sm:h-[290px] lg:w-[350px] lg:h-[350px] z-30 pointer-events-none select-none"
              aria-hidden="true"
            >
              <div
                className="c-menu-slider__pic-arrow animate-which-arrow absolute -top-9 -right-6 sm:-top-11 sm:-right-11 w-[135px] h-[135px]"
                data-astro-cid-sbiomm3z=""
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 135 135"
                  width="135"
                  height="135"
                  className="w-[135px] h-[135px] block"
                  aria-hidden="true"
                  data-astro-cid-sbiomm3z=""
                >
                  <g transform="rotate(38, 67.5, 67.5)">
                    <text
                      x="67.5"
                      y="22"
                      textAnchor="middle"
                      fill="#30150F"
                      fontFamily="'Archivo', sans-serif"
                      fontWeight="900"
                      fontSize="13.5"
                      letterSpacing="0.03em"
                    >
                      WHICH
                    </text>
                    <text
                      x="67.5"
                      y="37"
                      textAnchor="middle"
                      fill="#30150F"
                      fontFamily="'Archivo', sans-serif"
                      fontWeight="900"
                      fontSize="13.5"
                      letterSpacing="0.03em"
                    >
                      ONE DO YOU
                    </text>
                    <text
                      x="67.5"
                      y="52"
                      textAnchor="middle"
                      fill="#30150F"
                      fontFamily="'Archivo', sans-serif"
                      fontWeight="900"
                      fontSize="13.5"
                      letterSpacing="0.03em"
                    >
                      CHOOSE
                    </text>
                    <path
                      d="M 48 61 L 87 61 L 87 86 L 106 86 L 67.5 119 L 29 86 L 48 86 Z"
                      fill="none"
                      stroke="#30150F"
                      strokeWidth="3.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Third Section: Shop Info & Multi-Size Continuous Slider matching reference screenshot */}
      <section
        id="shop"
        className="p-index__sec03 w-full bg-[#FAF5EC] pt-16 sm:pt-24 lg:pt-28 px-6 sm:px-10 lg:px-16 relative z-20 rounded-b-[40px] sm:rounded-b-[60px] lg:rounded-b-[80px] pb-24 sm:pb-36 lg:pb-44 mb-[-40px] sm:mb-[-60px] lg:mb-[-80px]"
        data-astro-cid-j7pv25f6=""
      >
        <div
          className="p-index__sec03-inner max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-[340px_1fr] items-center gap-12 lg:gap-16"
          data-astro-cid-j7pv25f6=""
        >
          {/* Left Column: Centered on mobile, left-aligned on lg+ */}
          <div
            className="p-index__sec03-content flex flex-col items-center text-center lg:items-start lg:text-left"
            data-astro-cid-j7pv25f6=""
          >
            <h2
              className="p-index__sec03-heading font-display font-black text-[#30150F] text-[20px] sm:text-[22px] tracking-[0.02em] uppercase mb-9 sm:mb-11"
              data-astro-cid-j7pv25f6=""
            >
              SHOP
            </h2>

            <div className="c-shop-info-list font-editorial text-[#30150F] w-full flex flex-col items-center lg:items-start" data-astro-cid-dsiyzz5u="">
              {/* ADDRESS */}
              <dl className="c-shop-info-list__item--address" data-astro-cid-dsiyzz5u="">
                <dt
                  className="c-shop-info-list__item-heading font-editorial text-[10.5px] sm:text-[11px] uppercase tracking-[0.04em] underline underline-offset-[3px] decoration-[1px]"
                  data-astro-cid-dsiyzz5u=""
                >
                  ADDRESS
                </dt>
                <dd
                  className="c-shop-info-list__item-content text-[16px] sm:text-[17px] leading-[1.35] mt-1.5"
                  data-astro-cid-dsiyzz5u=""
                >
                  48 Newbank Road, Blackburn BB2 6JW
                  <div>
                    <a
                      href="https://www.google.com/maps/dir/?api=1&destination=48+Newbank+Road,+Blackburn+BB2+6JW"
                      className="c-shop-info-list__item-content-btn inline-flex items-center justify-center mt-4 mb-4 w-[104px] h-[50px] rounded-[50%] border border-[#30150F] font-editorial text-[10.5px] tracking-[0.04em] uppercase hover:bg-[#30150F] hover:text-[#FAF5EC] transition-colors"
                      target="_blank"
                      rel="noreferrer"
                      data-astro-cid-dsiyzz5u=""
                    >
                      GOOGLE MAP
                    </a>
                  </div>
                  <p
                    className="c-shop-info-list__item-content-text text-[11px] sm:text-[12px] leading-[1.7] text-[#30150F] mt-1"
                    data-astro-cid-dsiyzz5u=""
                  >
                    Blackburn Station (Main Exit) 2 mins walk<br data-astro-cid-dsiyzz5u="" />
                    Bus Interchange (Stop A) 7 mins walk<br data-astro-cid-dsiyzz5u="" />
                    Town Centre (King William St) 9 mins walk
                  </p>
                </dd>
              </dl>

              {/* PHONE */}
              <dl className="c-shop-info-list__item--phone mt-7 sm:mt-8" data-astro-cid-dsiyzz5u="">
                <dt
                  className="c-shop-info-list__item-heading font-editorial text-[10.5px] sm:text-[11px] uppercase tracking-[0.04em] underline underline-offset-[3px] decoration-[1px]"
                  data-astro-cid-dsiyzz5u=""
                >
                  PHONE
                </dt>
                <dd
                  className="c-shop-info-list__item-content text-[16px] sm:text-[17px] leading-[1.35] mt-1.5"
                  data-astro-cid-dsiyzz5u=""
                >
                  <a href="tel:07748786200" className="hover:underline" data-astro-cid-dsiyzz5u="">
                    07748 786200
                  </a>
                </dd>
              </dl>

              {/* OPEN & CLOSE: Stacked vertically on mobile, inline columns with clean gap on lg+ */}
              <div className="mt-7 sm:mt-8 flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-10 w-full">
                <dl className="c-shop-info-list__item--open shrink-0" data-astro-cid-dsiyzz5u="">
                  <dt
                    className="c-shop-info-list__item-heading font-editorial text-[10.5px] sm:text-[11px] uppercase tracking-[0.04em] underline underline-offset-[3px] decoration-[1px]"
                    data-astro-cid-dsiyzz5u=""
                  >
                    OPEN
                  </dt>
                  <dd
                    className="c-shop-info-list__item-content text-[15px] sm:text-[16px] leading-[1.35] mt-1.5"
                    data-astro-cid-dsiyzz5u=""
                  >
                    <span className="block whitespace-nowrap">Monday to Friday 13:00~20:00</span>
                    <span className="block whitespace-nowrap">Saturday 17:00~20:00</span>
                  </dd>
                </dl>
                <dl className="c-shop-info-list__item--close shrink-0" data-astro-cid-dsiyzz5u="">
                  <dt
                    className="c-shop-info-list__item-heading font-editorial text-[10.5px] sm:text-[11px] uppercase tracking-[0.04em] underline underline-offset-[3px] decoration-[1px]"
                    data-astro-cid-dsiyzz5u=""
                  >
                    CLOSE
                  </dt>
                  <dd
                    className="c-shop-info-list__item-content text-[15px] sm:text-[16px] leading-[1.35] mt-1.5 whitespace-nowrap"
                    data-astro-cid-dsiyzz5u=""
                  >
                    Sunday
                  </dd>
                </dl>
              </div>
            </div>
          </div>

          {/* Right Column: Continuous Horizontal Staggered-Size Shop Gallery Slider (0px gap, square corners) */}
          <div className="p-index__sec03-img w-full overflow-hidden" data-astro-cid-j7pv25f6="">
            <div
              id="js-shopSlider"
              className="c-shop-slider w-full overflow-hidden"
              data-astro-cid-uttuprhb=""
            >
              <div
                className="c-shop-slider__wrapper animate-shop-slider flex items-center"
                data-astro-cid-uttuprhb=""
              >
                {[0, 1].map((dupIndex) => (
                  <div
                    key={dupIndex}
                    aria-hidden={dupIndex === 1}
                    className="flex items-center shrink-0"
                  >
                    {SHOP_SLIDES.map((slide, idx) => (
                      <div
                        key={`${dupIndex}-${slide.src}-${idx}`}
                        className={`c-shop-slider__slide shrink-0 overflow-hidden bg-neutral-200 ${slide.sizeClass}`}
                        data-astro-cid-uttuprhb=""
                      >
                        <img
                          src={slide.src}
                          alt={slide.alt}
                          referrerPolicy="no-referrer"
                          className="c-shop-slider__slide-img w-full h-full object-cover select-none"
                          data-astro-cid-uttuprhb=""
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section - Responsive height on mobile, 400px high on desktop layered behind shop */}
      <footer className="w-full h-[250px] sm:h-[320px] lg:h-[400px] lg:min-h-[400px] lg:max-h-[400px] bg-[#30150F] text-[#FAF5EC] pt-6 sm:pt-8 lg:pt-10 px-6 sm:px-12 lg:px-16 flex flex-col items-center justify-center relative overflow-hidden z-0">
        <div className="inline-flex flex-col items-start max-w-full">
          {/* Massive Italic Brand Name across the center */}
          <h2 className="font-display italic font-bold text-[#FAF5EC] text-[46px] sm:text-[84px] md:text-[110px] lg:text-[132px] tracking-tight leading-none whitespace-nowrap select-none">
            Chapati Guys
          </h2>

          {/* Copyright aligned to the bottom-left edge of the italicized wordmark */}
          <p className="font-editorial text-[#FAF5EC]/90 text-[9.5px] sm:text-[11px] lg:text-[12px] tracking-wide mt-1 sm:mt-1.5 pl-1 sm:pl-2 lg:pl-3 text-left">
            Copyright © Chapati Guys All Rights Reserved.
          </p>
        </div>
      </footer>

      {/* Mobile Fixed Floating Controls above bottom ticker (< md) */}
      <div className="fixed bottom-[40px] left-0 right-0 z-30 flex md:hidden flex-col items-end gap-2 px-4 pb-2.5 pointer-events-none">
        {/* Bottom-Right Floating ORDER NOW Button (Filled) */}
        <button
          type="button"
          className="pointer-events-auto bg-[#30150F] text-[#FAF5EC] rounded-full w-[116px] h-[32px] font-display text-[10px] font-semibold uppercase tracking-[0.06em] inline-flex items-center justify-center shadow-sm cursor-default select-none"
        >
          <span className="inline-block scale-x-[1.08]">ORDER NOW</span>
        </button>

        {/* Bottom-Right Floating OUR MENU Pill */}
        <button
          type="button"
          onClick={openMenuPage}
          className="pointer-events-auto bg-[#FAF5EC] border-[1.5px] border-[#30150F] text-[#30150F] rounded-full w-[116px] h-[32px] font-display text-[10px] font-semibold uppercase tracking-[0.05em] inline-flex items-center justify-center shadow-sm hover:bg-[#30150F] hover:text-[#FAF5EC] transition-colors cursor-pointer"
        >
          <span className="inline-block scale-x-[1.08]">OUR MENU</span>
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <MobileNavDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenMenu={openMenuPage}
        onScrollToShop={() => scrollToSection('shop')}
      />

      {/* Full Menu Page Overlay */}
      <AnimatePresence>
        {showMenuPage && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] overflow-y-auto bg-[#FAF5EC]"
          >
            <MenuPage items={MENU_ITEMS} onClose={closeMenuPage} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Bottom Rotating Ticker Bar - Always pinned to the bottom of the viewport */}
      <aside
        aria-label="Store Information Ticker"
        className="fixed bottom-0 left-0 right-0 z-40 bg-[#FAF5EC] border-t-[1.5px] border-[#30150F] overflow-hidden py-[9px] lg:py-[12px] shadow-lg"
      >
        <div className="animate-chapati-marquee">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex items-center shrink-0"
            >
              {[0, 1].map((copyIndex) => (
                <div
                  key={`${dupIndex}-${copyIndex}`}
                  className="flex items-center gap-[24px] md:gap-[28px] pr-[24px] md:pr-[28px] shrink-0"
                >
                  {TICKER_ITEMS.map((item) => (
                    <span
                      key={`${dupIndex}-${copyIndex}-${item}`}
                      className="font-editorial font-medium text-[15px] sm:text-[18px] lg:text-[22px] leading-none tracking-[-0.015em] whitespace-nowrap"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
