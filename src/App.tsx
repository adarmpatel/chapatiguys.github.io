/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import MenuPage, { type MenuItem } from './components/MenuPage';
import MobileNavDrawer from './components/MobileNavDrawer';

const TICKER_ITEMS = [
  'Address 48 Newbank Road, Blackburn BB2 6JW',
  'Phone 07748 786200',
  'Open Monday-Friday 13:00-20:00 / Saturday 17:00-20:00',
  'Sunday Closed',
];

const STORY_LINES = [
  'IN 2023, CHAPATI GUYS STARTED IN BLACKBURN.',
  'WE WANT TO CREATE A FAMILY FRIENDLY NEIGHBORHOOD SHOP',
  'WITH GREAT CHAPATI EXPERIENCES AND LASTING MEMORIES.',
];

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
    image: '/src/assets/images/menu_keema_paratha_1797417524786.jpg',
    alt: 'Keema Paratha triangles filled with spiced minced meat on a white ceramic plate',
  },
  {
    category: 'paratha',
    titleTop: 'Chicken',
    titleBottom: 'Paratha',
    name: 'Chicken Paratha',
    description: 'Crisp layered paratha filled with seasoned chicken.',
    price: '£5.00',
    currency: 'GBP',
    image: '/src/assets/images/menu_chicken_paratha_1797417522808.jpg',
    alt: 'Crisp layered Chicken Paratha quarters on a white ceramic plate',
  },
  {
    category: 'paratha',
    titleTop: 'Special Donner',
    titleBottom: 'Paratha',
    name: 'Special Donner Paratha',
    description: 'Hearty paratha loaded with special donner meat.',
    price: '£6.00',
    currency: 'GBP',
    image: '/src/assets/images/menu_donner_paratha_1797417523650.jpg',
    alt: 'Special Donner Paratha filled with spiced donner meat on a white ceramic plate',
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
    image: '/src/assets/images/menu_aloo_paratha_1797417525268.jpg',
    alt: 'Golden Aloo Paratha wedges with spiced mashed potato filling on a white ceramic plate',
  },
  {
    category: 'sweet',
    titleTop: 'Marga',
    titleBottom: '(Sweet half moon)',
    name: 'Marga (Sweet half moon)',
    description: 'Traditional sweet half-moon pastry.',
    price: '£7.00',
    currency: 'GBP',
    image: '/src/assets/images/menu_marga_sweet_1797417525055.jpg',
    alt: 'Golden Marga sweet half-moon pastries on a white ceramic plate',
  },
  {
    category: 'sweet',
    titleTop: 'Soji',
    titleBottom: 'Ladoo',
    name: 'Soji Ladoo',
    description: 'Classic sweet semolina ladoo.',
    price: '£7.00',
    currency: 'GBP',
    image: '/src/assets/images/menu_soji_ladoo_1797417524313.jpg',
    alt: 'Traditional sweet Soji Ladoo balls on a white ceramic plate',
  },
  {
    category: 'sweet',
    titleTop: 'Sugar',
    titleBottom: 'Ladoo',
    name: 'Sugar Ladoo',
    description: 'Traditional sweet sugar ladoo.',
    price: '£7.00',
    currency: 'GBP',
    image: '/src/assets/images/menu_sugar_ladoo_1797417607293.jpg',
    alt: 'Traditional golden Sugar Ladoo balls on a white ceramic plate',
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
    image: '/src/assets/images/menu_shakar_para_1797417607546.jpg',
    alt: 'Crispy golden diamond-cut Shakar Para bites on a white ceramic plate',
  },
  {
    category: 'savoury',
    titleTop: 'Namak',
    titleBottom: 'Para',
    name: 'Namak Para',
    description: 'Crisp, lightly salted savoury pastry strips.',
    price: '£3.50',
    currency: 'GBP',
    image: '/src/assets/images/menu_namak_para_1797417607757.jpg',
    alt: 'Crispy golden Namak Para strips on a white ceramic plate',
  },
  {
    category: 'savoury',
    titleTop: 'Mehti',
    titleBottom: 'Puri',
    name: 'Mehti Puri',
    description: 'Crispy savoury puris flavoured with fenugreek.',
    price: '£4.50',
    currency: 'GBP',
    image: '/src/assets/images/menu_mehti_puri_1797417608706.jpg',
    alt: 'Crispy fenugreek-spiced Mehti Puri on a white ceramic plate',
  },
  {
    category: 'savoury',
    titleTop: 'Varki',
    titleBottom: 'Puri',
    name: 'Varki Puri',
    description: 'Flaky, multi-layered crispy savoury puri.',
    price: '£5.00',
    currency: 'GBP',
    image: '/src/assets/images/menu_varki_puri_1797417609320.jpg',
    alt: 'Flaky multi-layered Varki Puri on a white ceramic plate',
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
    image: '/src/assets/images/menu_chocolate_blondies_1797417610216.jpg',
    alt: 'Golden Chocolate Blondies studded with chocolate chunks on a white ceramic plate',
  },
  {
    category: 'sweet',
    titleTop: 'Sesame',
    titleBottom: 'Snaps',
    name: 'Sesame Snaps',
    description: 'Crunchy caramelised sesame seed snaps.',
    price: '£2.00',
    currency: 'GBP',
    image: '/src/assets/images/menu_sesame_snaps_1797417713940.jpg',
    alt: 'Crunchy caramelised Sesame Snaps on a white ceramic plate',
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
    image: '/src/assets/images/menu_carrot_pickle_1797417714442.jpg',
    alt: 'Spiced Carrot Pickle in a small bowl on a white ceramic plate',
  },
  {
    category: 'extra',
    titleTop: 'Bombay',
    titleBottom: 'Potatoes',
    name: 'Bombay Potatoes',
    description: 'Spiced, pan-roasted Bombay potatoes.',
    price: '£2.50',
    currency: 'GBP',
    image: '/src/assets/images/menu_bombay_potatoes_1797417706671.jpg',
    alt: 'Spiced pan-roasted Bombay Potatoes on a white ceramic plate',
  },
  {
    category: 'savoury',
    titleTop: 'Khamaan',
    titleBottom: '',
    name: 'Khamaan',
    description: 'Light, spongy savoury steamed gram-flour snack.',
    price: '£3.00',
    currency: 'GBP',
    image: '/src/assets/images/menu_khamaan_1797417707250.jpg',
    alt: 'Golden steamed Khamaan squares with mustard seeds and coriander on a white ceramic plate',
  },
  {
    category: 'savoury',
    titleTop: 'Papri',
    titleBottom: 'Chaat',
    name: 'Papri Chaat',
    description: 'Crispy wafers topped with chutneys, yoghurt, and spices.',
    price: '£4.00',
    currency: 'GBP',
    image: '/src/assets/images/menu_papri_chaat_1797417707996.jpg',
    alt: 'Papri Chaat topped with yoghurt, chutneys, sev, and pomegranate on a white ceramic plate',
  },
  {
    category: 'savoury',
    titleTop: 'Samosa',
    titleBottom: 'Chaat',
    name: 'Samosa Chaat',
    description: 'Crushed samosa layered with chickpeas, chutneys, and yoghurt.',
    price: '£4.00',
    currency: 'GBP',
    image: '/src/assets/images/menu_samosa_chaat_1797417708486.jpg',
    alt: 'Samosa Chaat topped with chickpeas, chutneys, yoghurt, and sev on a white ceramic plate',
  },
  {
    category: 'extra',
    titleTop: 'Veg Pasta /',
    titleBottom: 'Noodles',
    name: 'Veg Pasta / Noodles',
    description: 'Freshly prepared vegetable pasta or noodles.',
    price: '£3.50',
    currency: 'GBP',
    image: '/src/assets/images/menu_veg_pasta_noodles_1797417767283.jpg',
    alt: 'Spiced Vegetable Pasta and Noodles with peppers and sweetcorn on a white ceramic plate',
  },
  {
    category: 'extra',
    titleTop: 'Chicken Pasta /',
    titleBottom: 'Noodles',
    name: 'Chicken Pasta / Noodles',
    description: 'Freshly prepared chicken pasta or noodles.',
    price: '£4.50',
    currency: 'GBP',
    image: '/src/assets/images/menu_chicken_pasta_noodles_1797417972278.jpg',
    alt: 'Spiced Chicken Pasta and Noodles with grilled chicken and peppers on a white ceramic plate',
  },
];

const SHOP_SLIDES = [
  {
    src: '/src/assets/images/shop_carousel_grill_donner_1797419187762.jpg',
    alt: 'Chef cooking spiced donner meat and peppers on the flat grill at Chapati Guys',
    sizeClass: 'w-[170px] sm:w-[205px] h-[250px] sm:h-[310px]',
  },
  {
    src: '/src/assets/images/shop_carousel_exterior_dusk_1797419189766.jpg',
    alt: 'Chapati Guys storefront exterior at dusk with illuminated yellow sign',
    sizeClass: 'w-[220px] sm:w-[270px] h-[320px] sm:h-[395px]',
  },
  {
    src: '/src/assets/images/shop_carousel_rolling_dough_1797419189153.jpg',
    alt: 'Hand-rolling fresh paratha dough in a Chapati Guys apron',
    sizeClass: 'w-[190px] sm:w-[235px] h-[250px] sm:h-[310px]',
  },
  {
    src: '/src/assets/images/shop_carousel_chai_mug_bun_1797419191313.jpg',
    alt: 'Chapati Guys mug of frothy chai alongside a freshly toasted breakfast bun',
    sizeClass: 'w-[165px] sm:w-[200px] h-[285px] sm:h-[350px]',
  },
  {
    src: '/src/assets/images/shop_carousel_exterior_night_1797419191356.jpg',
    alt: 'Chapati Guys illuminated storefront exterior at night showing the open kitchen',
    sizeClass: 'w-[205px] sm:w-[250px] h-[300px] sm:h-[370px]',
  },
  {
    src: '/src/assets/images/shop_carousel_khamaan_tray_1797419190906.jpg',
    alt: 'Freshly prepared Khamaan garnished with mustard seeds, chillies, and herb yoghurt dip',
    sizeClass: 'w-[180px] sm:w-[220px] h-[250px] sm:h-[310px]',
  },
];

// Smooth Chapati Cursor Tracker for desktop (sleeps rAF loop when pointer settles)
const ChapatiCursorTracker = memo(function ChapatiCursorTracker() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const pointerQuery = window.matchMedia('(pointer: fine) and (min-width: 768px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setIsDesktop(pointerQuery.matches && !motionQuery.matches);

    update();
    pointerQuery.addEventListener('change', update);
    motionQuery.addEventListener('change', update);
    return () => {
      pointerQuery.removeEventListener('change', update);
      motionQuery.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };
    let prevX = -100;
    let tilt = 0;
    let animId = 0;
    let isRunning = false;
    let isVisible = false;

    const setOpacity = (opacity: '0' | '1') => {
      if (cursorRef.current) {
        cursorRef.current.style.opacity = opacity;
      }
    };

    const animate = () => {
      const dx = target.x - current.x;
      const dy = target.y - current.y;

      current.x += dx * 0.12;
      current.y += dy * 0.12;

      const vx = target.x - prevX;
      prevX = target.x;
      tilt += (vx * 1.3 - tilt) * 0.12;
      const clampedTilt = Math.max(-18, Math.min(18, tilt));

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${current.x - 28}px, ${current.y - 70}px, 0) rotate(${clampedTilt}deg)`;
      }

      if (
        Math.abs(dx) < 0.2 &&
        Math.abs(dy) < 0.2 &&
        Math.abs(vx) < 0.2 &&
        Math.abs(clampedTilt) < 0.15
      ) {
        isRunning = false;
        return;
      }

      animId = requestAnimationFrame(animate);
    };

    const wake = () => {
      if (!isRunning) {
        isRunning = true;
        animId = requestAnimationFrame(animate);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) {
        current.x = e.clientX;
        current.y = e.clientY;
        prevX = e.clientX;
        isVisible = true;
        setOpacity('1');
      }
      target.x = e.clientX;
      target.y = e.clientY;
      wake();
    };

    const handleMouseLeave = () => {
      isVisible = false;
      setOpacity('0');
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isDesktop]);

  if (!isDesktop) return null;

  return (
    <div
      ref={cursorRef}
      style={{ opacity: 0 }}
      className="fixed top-0 left-0 pointer-events-none z-[100] transition-opacity duration-200 will-change-transform"
    >
      <img
        src="/assets/chapati-cursor.png"
        alt=""
        decoding="async"
        className="w-[56px] h-auto drop-shadow-[0_8px_14px_rgba(48,21,15,0.18)] select-none"
        draggable={false}
      />
    </div>
  );
});

// Isolated plate match-cut cycler so 533ms ticks never re-render the rest of the page
const MenuPlateCycler = memo(function MenuPlateCycler({
  onOpenMenu,
  paused,
}: {
  onOpenMenu: () => void;
  paused: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [slideState, setSlideState] = useState({ current: 0, prev: 0 });
  const readySetRef = useRef<Set<number>>(new Set([0]));

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '250px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Preload and pre-decode all plate bitmaps in memory so match-cut frames never flash
  useEffect(() => {
    let cancelled = false;

    MENU_ITEMS.forEach((item, idx) => {
      const img = new Image();
      img.src = item.image;
      const markReady = () => {
        if (!cancelled) {
          readySetRef.current.add(idx);
        }
      };

      if (typeof img.decode === 'function') {
        img.decode().then(markReady).catch(() => {
          if (img.complete) markReady();
        });
      }
      img.onload = markReady;
      if (img.complete) markReady();
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (paused || !inView) return;

    const interval = window.setInterval(() => {
      setSlideState((prevState) => {
        // Advance to the next already-decoded plate so we never reveal an unloaded frame
        for (let step = 1; step <= MENU_ITEMS.length; step++) {
          const candidate = (prevState.current + step) % MENU_ITEMS.length;
          if (readySetRef.current.has(candidate)) {
            return { current: candidate, prev: prevState.current };
          }
        }
        return prevState;
      });
    }, 533);
    return () => window.clearInterval(interval);
  }, [paused, inView]);

  return (
    <div
      ref={containerRef}
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer"
      role="button"
      tabIndex={0}
      aria-label="Open full chapati menu page"
      onClick={onOpenMenu}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenMenu();
        }
      }}
    >
      <div className="relative w-[220px] h-[220px] sm:w-[290px] sm:h-[290px] lg:w-[350px] lg:h-[350px] rounded-full overflow-hidden bg-[#FAF5EC] shadow-[0_14px_34px_rgba(48,21,15,0.14)]">
        {MENU_ITEMS.map((item, idx) => {
          const isActive = idx === slideState.current;
          const isPrev = idx === slideState.prev && !isActive;

          return (
            <img
              key={item.name}
              src={item.image}
              alt={item.alt}
              loading="eager"
              decoding="sync"
              onLoad={() => {
                readySetRef.current.add(idx);
              }}
              className={`absolute inset-0 w-full h-full object-cover scale-[1.34] select-none ${
                isActive
                  ? 'opacity-100 z-10'
                  : isPrev
                    ? 'opacity-100 z-[5] pointer-events-none'
                    : 'opacity-0 z-0 pointer-events-none'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
});

export default function App() {
  const slidePicRef = useRef<HTMLDivElement>(null);
  const [showMenuPage, setShowMenuPage] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Direct DOM transform parallax via rAF — zero React re-renders on scroll
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      if (!slidePicRef.current) return;
      if (motionQuery.matches) {
        slidePicRef.current.style.transform = 'translate3d(0, 0, 0)';
        return;
      }
      const offset = Math.max(-115, Math.min(115, (window.scrollY - 650) * 0.1));
      slidePicRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', handleScroll, { passive: true });
    motionQuery.addEventListener('change', updateParallax);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      motionQuery.removeEventListener('change', updateParallax);
    };
  }, []);

  useEffect(() => {
    if (window.location.hash === '#menu') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }

    // Warm the bottom MenuPage grill editorial photo quietly after first paint so it never flashes when opening the menu
    const timer = window.setTimeout(() => {
      const preload = new Image();
      preload.src = '/src/assets/images/menu_grill_editorial_16x9_1797423680568.jpg';
      if (typeof preload.decode === 'function') {
        preload.decode().catch(() => {});
      }
    }, 300);

    return () => window.clearTimeout(timer);
  }, []);

  const openMenuPage = useCallback(() => {
    setShowMenuPage(true);
  }, []);

  const closeMenuPage = useCallback(() => {
    if (window.location.hash === '#menu') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    setShowMenuPage(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  const scrollToShop = useCallback(() => {
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        className="min-h-screen w-full bg-[#F2C656] text-[#30150F] flex flex-col justify-between overflow-x-hidden selection:bg-[#F2C656] selection:text-[#30150F] pb-[88px] md:pb-[46px]"
      >
        <ChapatiCursorTracker />

        {/* Hero Section */}
        <section className="min-h-[calc(100svh-46px)] md:min-h-[100svh] w-full bg-[#FAF5EC] flex flex-col justify-between relative">
          {/* Top Navigation Header */}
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
                  className="h-[28px] sm:h-[30px] min-w-[86px] sm:min-w-[94px] px-[14px] sm:px-[16px] rounded-full border-[1.5px] border-[#30150F] font-display text-[9.5px] sm:text-[10px] font-medium tracking-[0.04em] uppercase whitespace-nowrap shrink-0 inline-flex items-center justify-center hover:bg-[#F2C656] hover:text-[#30150F] transition-colors duration-150 cursor-pointer"
                >
                  <span className="inline-block scale-x-[1.08]">OUR MENU</span>
                </button>
                <button
                  type="button"
                  onClick={scrollToShop}
                  className="h-[28px] sm:h-[30px] min-w-[68px] sm:min-w-[76px] px-[14px] sm:px-[16px] rounded-full border-[1.5px] border-[#30150F] font-display text-[9.5px] sm:text-[10px] font-medium tracking-[0.04em] uppercase whitespace-nowrap shrink-0 inline-flex items-center justify-center hover:bg-[#F2C656] hover:text-[#30150F] transition-colors duration-150 cursor-pointer"
                >
                  <span className="inline-block scale-x-[1.08]">SHOP</span>
                </button>
                <a
                  href="https://www.instagram.com/chapatiguys_"
                  target="_blank"
                  rel="noreferrer"
                  className="h-[28px] sm:h-[30px] min-w-[98px] sm:min-w-[106px] px-[14px] sm:px-[16px] rounded-full border-[1.5px] border-[#30150F] font-display text-[9.5px] sm:text-[10px] font-medium tracking-[0.04em] uppercase whitespace-nowrap shrink-0 inline-flex items-center justify-center hover:bg-[#F2C656] hover:text-[#30150F] transition-colors duration-150 cursor-pointer"
                >
                  <span className="inline-block scale-x-[1.08]">INSTAGRAM</span>
                </a>
              </nav>

              {/* Brand Logo - Centered inside a perfect square container */}
              <div className="col-start-1 justify-self-start md:col-start-2 md:justify-self-center flex items-center justify-center md:px-4">
                <a
                  href="#top"
                  className="inline-flex items-center justify-center w-[56px] h-[56px] sm:w-[64px] sm:h-[64px] md:w-[96px] md:h-[96px] lg:w-[104px] lg:h-[104px] aspect-square shrink-0"
                >
                  <img
                    src="/assets/chapati-guys-emblem.png"
                    alt="Chapati Guys"
                    fetchPriority="high"
                    className="w-full h-full object-contain select-none"
                  />
                </a>
              </div>

              {/* Mobile Hamburger Button */}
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
                <a
                  href="tel:07748786200"
                  className="h-[30px] sm:h-[32px] px-5 sm:px-6 rounded-full bg-[#F2C656] border-[1.5px] border-[#30150F] text-[#30150F] font-display text-[9.5px] sm:text-[10px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap inline-flex items-center justify-center shadow-sm hover:bg-[#30150F] hover:text-[#FAF5EC] transition-colors cursor-pointer"
                >
                  <span className="inline-block scale-x-[1.08]">ORDER NOW</span>
                </a>
              </div>
            </div>
          </header>

          {/* Main Hero Centerpiece */}
          <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 pt-3 pb-[28px] md:pt-[8px] md:pb-[14px]">
            <div className="w-full md:w-fit max-w-full mx-auto flex flex-col items-center">
              {/* Extended Display Headline: 4 stacked lines on mobile (1 word per line), 2 lines on md+ */}
              <h1 className="font-display font-black uppercase text-center leading-[1.03] md:leading-[0.98] tracking-[-0.015em] text-[36px] sm:text-[50px] md:text-[62px] lg:text-[78px] w-full">
                <span className="block md:whitespace-nowrap">
                  Best
                  <br className="md:hidden" />{' '}
                  Chapatis
                </span>
                <span className="block md:whitespace-nowrap mt-[2px] md:mt-[4px]">
                  in
                  <br className="md:hidden" />{' '}
                  Blackburn!
                </span>
              </h1>

              {/* Mobile Centered Story Copy between headline and mascot */}
              <p className="md:hidden font-editorial font-semibold uppercase text-[clamp(8.5px,2.45vw,10.5px)] leading-[1.45] tracking-[-0.01em] text-center mt-5 mb-4 w-full max-w-full">
                {STORY_LINES.map((line) => (
                  <span key={`mobile-${line}`} className="block whitespace-nowrap">
                    {line}
                  </span>
                ))}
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

                {/* Center Character Illustration */}
                <div className="relative w-[205px] sm:w-[230px] md:w-[250px] h-[205px] sm:h-[230px] md:h-[240px] flex items-center justify-center shrink-0">
                  <img
                    src="/src/assets/images/chapati_guy_five_fingers_1797420465807.jpg"
                    alt="Chapati guy chef mascot in suit and hat giving OK sign"
                    fetchPriority="high"
                    className="w-full h-full md:w-[240px] md:h-[240px] object-contain mix-blend-multiply select-none pointer-events-none"
                  />

                  {/* Always-on 3-heart curved floating trail */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute right-[10%] sm:right-[11%] md:right-[12%] top-[0%] w-[52px] h-[74px] sm:h-[82px] md:h-[85px]"
                  >
                    {[0, 0.6, 1.2].map((delay) => (
                      <svg
                        key={delay}
                        viewBox="0 0 24 22"
                        className="absolute bottom-[4px] left-1/2 w-[19px] h-[17px] sm:w-[21px] sm:h-[20px] md:w-[22px] md:h-[20px] animate-chapati-heart-float"
                        style={{ animationDelay: `${delay}s` }}
                        fill="#F2C656"
                      >
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    ))}
                  </div>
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

        {/* Second Showcase Section: 852px high with 3-panel close-up chapatis background & scroll parallax */}
        <section className="h-[852px] min-h-[852px] max-h-[852px] w-full relative flex items-center justify-center overflow-hidden bg-[#1e120d]">
          {/* 3-panel staggered-width close-up chapatis background using identical image scale and right edge */}
          <div
            ref={slidePicRef}
            className="absolute inset-x-0 w-full h-[130%] -top-[15%] flex will-change-transform select-none"
          >
            <div
              className="hidden sm:block sm:w-[34%] h-full bg-no-repeat"
              style={{
                backgroundImage: `url('/src/assets/images/chapatis_closeup_bg_1797422047931.jpg')`,
                backgroundSize: 'max(59vw, 835px) auto',
                backgroundPosition: 'right center',
              }}
            />
            <div
              className="w-full sm:w-[59%] h-full bg-no-repeat bg-center sm:bg-right"
              style={{
                backgroundImage: `url('/src/assets/images/chapatis_closeup_bg_1797422047931.jpg')`,
                backgroundSize: 'max(59vw, 835px) auto',
              }}
            />
            <div
              className="hidden sm:block sm:w-[7%] h-full bg-no-repeat"
              style={{
                backgroundImage: `url('/src/assets/images/chapatis_closeup_bg_1797422047931.jpg')`,
                backgroundSize: 'max(59vw, 835px) auto',
                backgroundPosition: 'right center',
              }}
            />
          </div>

          <div className="absolute inset-0 bg-black/40" />

          {/* Foreground Content Container */}
          <div className="relative lg:absolute lg:bottom-0 lg:pb-[90px] py-10 lg:py-0 z-10 w-full max-w-[1140px] mx-auto px-6 sm:px-10 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 lg:gap-20">
            <div className="w-[215px] h-[322px] sm:w-[250px] sm:h-[375px] lg:w-[300px] lg:h-[450px] shrink-0 overflow-hidden bg-neutral-900 shadow-[0_20px_45px_rgba(0,0,0,0.35)]">
              <img
                src="/assets/aistudio/image_4db14d40.png"
                alt="Chef in yellow Chapati Guys apron rolling fresh dough with a wooden rolling pin"
                loading="eager"
                decoding="sync"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col items-center text-center text-[#FAF5EC] lg:-mt-[4px]">
              <h2 className="font-display font-black text-[#FAF5EC] text-[24px] sm:text-[28px] leading-[1.06] tracking-[0.02em] uppercase text-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                BRINGING
                <br />
                <span className="text-[#F2C656]">QUALITY</span>
                <br />
                TO
                <br />
                HOME
              </h2>

              <p className="font-editorial uppercase text-[#FAF5EC] text-[clamp(9px,2.6vw,10px)] sm:text-[11px] leading-[1.55] tracking-[0.015em] text-center mt-6 sm:mt-8 lg:mt-10 max-w-[340px] drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]">
                <span className="block whitespace-nowrap">AT CHAPATI GUYS, GREAT FOOD STARTS WITH</span>
                <span className="block whitespace-nowrap">QUALITY INGREDIENTS AND HOME-COOKED MAGIC.</span>
                <span className="block whitespace-nowrap">CRAFTED WITH CARE AND TRADITION, WE BRING</span>
                <span className="block whitespace-nowrap">WARM FLAVOURS FOR FAMILY AND FRIENDS.</span>
              </p>
            </div>
          </div>
        </section>

        {/* OUR MENU Showcase Section */}
        <section
          id="our-menu"
          className="w-full bg-[#FAF5EC] text-[#30150F] pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24 relative overflow-hidden"
        >
          <h2 className="font-editorial text-[#30150F] text-[20px] sm:text-[24px] lg:text-[26px] tracking-[0.04em] uppercase text-center font-normal">
            OUR MENU
          </h2>

          <div className="flex justify-center mt-5 sm:mt-6">
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                openMenuPage();
              }}
              className="h-[34px] sm:h-[38px] px-7 sm:px-9 rounded-full border-[1.5px] border-[#30150F] font-display text-[10px] sm:text-[11px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap inline-flex items-center justify-center hover:bg-[#F2C656] hover:text-[#30150F] transition-colors duration-150"
            >
              VIEW ALL
            </a>
          </div>

          <div className="relative mt-10 sm:mt-12 lg:mt-16">
            <div className="relative w-full min-h-[280px] sm:min-h-[340px] lg:min-h-[400px] flex items-center justify-center">
              {/* Sliding Marquee Text Layered ON TOP OF the plate images (z-20) */}
              <div className="relative z-20 w-full overflow-hidden select-none pointer-events-none">
                <div className="animate-menu-marquee flex items-center whitespace-nowrap">
                  {[0, 1].map((dupIndex) => (
                    <div
                      key={dupIndex}
                      aria-hidden={dupIndex === 1}
                      className="flex items-center shrink-0"
                    >
                      {MENU_ITEMS.map((item) => (
                        <div
                          key={`${dupIndex}-${item.name}`}
                          className="font-display font-black uppercase text-[#30150F] text-[48px] sm:text-[72px] md:text-[88px] lg:text-[104px] leading-none tracking-[-0.02em] pr-5 sm:pr-7 shrink-0"
                        >
                          {item.name} <span className="text-[#F2C656]">/</span>&nbsp;
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Plate Match-Cut Overlay (z-10) */}
              <MenuPlateCycler onOpenMenu={openMenuPage} paused={showMenuPage} />

              {/* Arrow Overlay (z-30) anchored to top-right of the plate */}
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] sm:w-[290px] sm:h-[290px] lg:w-[350px] lg:h-[350px] z-30 pointer-events-none select-none"
                aria-hidden="true"
              >
                <div className="animate-which-arrow absolute -top-16 -right-12 sm:-top-11 sm:-right-11 w-[124px] h-[124px] sm:w-[135px] sm:h-[135px]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 135 135"
                    width="135"
                    height="135"
                    className="w-full h-full block"
                    aria-hidden="true"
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
                        fill="#F2C656"
                        stroke="#30150F"
                        strokeWidth="3.2"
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

        {/* SHOP Section: Info & Multi-Size Continuous Gallery */}
        <section
          id="shop"
          className="w-full bg-[#FAF5EC] pt-16 sm:pt-24 lg:pt-28 px-0 lg:px-16 relative z-20 rounded-b-[40px] sm:rounded-b-[60px] lg:rounded-b-[80px] pb-24 sm:pb-36 lg:pb-44 mb-[-40px] sm:mb-[-60px] lg:mb-[-80px]"
        >
          <div className="max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-[340px_1fr] items-center gap-12 lg:gap-16">
            {/* Left Column: Shop Info */}
            <div className="px-6 sm:px-10 lg:px-0 flex flex-col items-center text-center lg:items-start lg:text-left">
              <h2 className="font-display font-black text-[#30150F] text-[20px] sm:text-[22px] tracking-[0.02em] uppercase mb-9 sm:mb-11">
                SHOP
              </h2>

              <div className="font-editorial text-[#30150F] w-full flex flex-col items-center lg:items-start">
                <dl>
                  <dt className="font-editorial text-[10.5px] sm:text-[11px] uppercase tracking-[0.04em] underline underline-offset-[3px] decoration-[1.5px] decoration-[#F2C656]">
                    ADDRESS
                  </dt>
                  <dd className="text-[16px] sm:text-[17px] leading-[1.35] mt-1.5">
                    48 Newbank Road, Blackburn BB2 6JW
                    <div>
                      <a
                        href="https://www.google.com/maps/dir/?api=1&destination=48+Newbank+Road,+Blackburn+BB2+6JW"
                        className="inline-flex items-center justify-center mt-4 mb-4 w-[104px] h-[50px] rounded-[50%] bg-[#F2C656] border-[1.5px] border-[#30150F] text-[#30150F] font-editorial text-[10.5px] tracking-[0.04em] uppercase hover:bg-[#30150F] hover:text-[#FAF5EC] transition-colors"
                        target="_blank"
                        rel="noreferrer"
                      >
                        GOOGLE MAP
                      </a>
                    </div>
                    <p className="text-[11px] sm:text-[12px] leading-[1.7] text-[#30150F] mt-1">
                      Blackburn Station (Main Exit) 2 mins walk
                      <br />
                      Bus Interchange (Stop A) 7 mins walk
                      <br />
                      Town Centre (King William St) 9 mins walk
                    </p>
                  </dd>
                </dl>

                <dl className="mt-7 sm:mt-8">
                  <dt className="font-editorial text-[10.5px] sm:text-[11px] uppercase tracking-[0.04em] underline underline-offset-[3px] decoration-[1.5px] decoration-[#F2C656]">
                    PHONE
                  </dt>
                  <dd className="text-[16px] sm:text-[17px] leading-[1.35] mt-1.5">
                    <a href="tel:07748786200" className="hover:underline">
                      07748 786200
                    </a>
                  </dd>
                </dl>

                <div className="mt-7 sm:mt-8 flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-10 w-full">
                  <dl className="shrink-0">
                    <dt className="font-editorial text-[10.5px] sm:text-[11px] uppercase tracking-[0.04em] underline underline-offset-[3px] decoration-[1.5px] decoration-[#F2C656]">
                      OPEN
                    </dt>
                    <dd className="text-[15px] sm:text-[16px] leading-[1.35] mt-1.5">
                      <span className="block whitespace-nowrap">Monday to Friday 13:00~20:00</span>
                      <span className="block whitespace-nowrap">Saturday 17:00~20:00</span>
                    </dd>
                  </dl>
                  <dl className="shrink-0">
                    <dt className="font-editorial text-[10.5px] sm:text-[11px] uppercase tracking-[0.04em] underline underline-offset-[3px] decoration-[1.5px] decoration-[#F2C656]">
                      CLOSE
                    </dt>
                    <dd className="text-[15px] sm:text-[16px] leading-[1.35] mt-1.5 whitespace-nowrap">
                      Sunday
                    </dd>
                  </dl>
                </div>
              </div>
            </div>

            {/* Right Column: Continuous Horizontal Staggered-Size Shop Gallery Slider */}
            <div className="w-full overflow-hidden">
              <div className="w-full overflow-hidden">
                <div className="animate-shop-slider flex items-center">
                  {[0, 1].map((dupIndex) => (
                    <div
                      key={dupIndex}
                      aria-hidden={dupIndex === 1}
                      className="flex items-center shrink-0"
                    >
                      {SHOP_SLIDES.map((slide, idx) => (
                        <div
                          key={`${dupIndex}-${slide.src}-${idx}`}
                          className={`shrink-0 overflow-hidden bg-[#30150F]/10 ${slide.sizeClass}`}
                        >
                          <img
                            src={slide.src}
                            alt={slide.alt}
                            loading="eager"
                            decoding="sync"
                            className="w-full h-full object-cover select-none contrast-[1.03] saturate-[0.96] sepia-[0.06]"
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

        {/* Footer Section */}
        <footer className="w-full h-[250px] sm:h-[320px] lg:h-[400px] lg:min-h-[400px] lg:max-h-[400px] bg-[#F2C656] text-[#30150F] pt-6 sm:pt-8 lg:pt-10 px-6 sm:px-12 lg:px-16 flex flex-col items-center justify-center relative overflow-hidden z-0">
          <div className="inline-flex flex-col items-start max-w-full">
            <h2 className="font-display italic font-bold text-[#30150F] text-[42px] min-[375px]:text-[46px] sm:text-[84px] md:text-[110px] lg:text-[132px] tracking-tight leading-none whitespace-nowrap select-none">
              Chapati Guys
            </h2>
            <p className="font-editorial text-[#30150F]/90 text-[9.5px] sm:text-[11px] lg:text-[12px] tracking-wide mt-1 sm:mt-1.5 pl-1 sm:pl-2 lg:pl-3 text-left">
              Copyright © Chapati Guys All Rights Reserved.
            </p>
          </div>
        </footer>

        {/* Mobile Fixed Floating Controls above bottom ticker (< md) */}
        <div className="fixed bottom-[40px] left-0 right-0 z-30 flex md:hidden flex-col items-end gap-2 px-4 pb-2.5 pointer-events-none">
          <a
            href="tel:07748786200"
            className="pointer-events-auto bg-[#F2C656] border-[1.5px] border-[#30150F] text-[#30150F] rounded-full w-[116px] h-[32px] font-display text-[10px] font-semibold uppercase tracking-[0.06em] inline-flex items-center justify-center shadow-sm hover:bg-[#30150F] hover:text-[#FAF5EC] transition-colors cursor-pointer"
          >
            <span className="inline-block scale-x-[1.08]">ORDER NOW</span>
          </a>

          <button
            type="button"
            onClick={openMenuPage}
            className="pointer-events-auto bg-[#FAF5EC] border-[1.5px] border-[#30150F] text-[#30150F] rounded-full w-[116px] h-[32px] font-display text-[10px] font-semibold uppercase tracking-[0.05em] inline-flex items-center justify-center shadow-sm hover:bg-[#F2C656] hover:text-[#30150F] transition-colors cursor-pointer"
          >
            <span className="inline-block scale-x-[1.08]">OUR MENU</span>
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <MobileNavDrawer
          isOpen={mobileMenuOpen}
          onClose={closeMobileMenu}
          onOpenMenu={openMenuPage}
          onScrollToShop={scrollToShop}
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

        {/* Sticky Bottom Rotating Ticker Bar */}
        <aside
          aria-label="Store Information Ticker"
          className="fixed bottom-0 left-0 right-0 z-40 bg-[#FAF5EC] border-y-[1.5px] border-[#30150F] overflow-hidden py-[9px] lg:py-[12px] shadow-lg"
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
                        className="font-editorial font-medium text-[15px] sm:text-[18px] lg:text-[22px] leading-none tracking-[-0.015em] whitespace-nowrap inline-flex items-center gap-[24px] md:gap-[28px]"
                      >
                        <span>{item}</span>
                        <span aria-hidden="true" className="text-[#F2C656] font-bold">
                          /
                        </span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </aside>
      </div>
    </MotionConfig>
  );
}
