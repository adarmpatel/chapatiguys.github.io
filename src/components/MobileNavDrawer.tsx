import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenMenu: () => void;
  onScrollToShop: () => void;
}

export default function MobileNavDrawer({
  isOpen,
  onClose,
  onOpenMenu,
  onScrollToShop,
}: MobileNavDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          initial={{ y: '-100%', opacity: 0.6 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 bg-[#F2C656] text-[#30150F] flex flex-col items-center justify-start pt-8 pb-12 px-6 overflow-y-auto"
        >
          {/* Top Centered Square Brand Emblem Logo */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="w-full flex justify-center pt-1"
          >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onClose();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center justify-center w-[132px] h-[132px] sm:w-[156px] sm:h-[156px] aspect-square mx-auto"
        >
          <img
            src="/assets/chapati-guys-emblem.png"
            alt="Chapati Guys"
            decoding="async"
            className="w-full h-full object-contain select-none"
          />
        </a>
          </motion.div>

          {/* Middle Vertical Stack of Cream Pill Buttons with Brown Border + CLOSE MENU */}
          <motion.nav
            aria-label="Mobile navigation links"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center justify-center gap-3.5 mt-4 mb-6"
          >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onClose();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="bg-[#FAF5EC] border-[1.5px] border-[#30150F] text-[#30150F] rounded-full w-[134px] h-[36px] font-display text-[10.5px] font-semibold uppercase tracking-[0.05em] inline-flex items-center justify-center hover:bg-[#30150F] hover:text-[#FAF5EC] transition-colors"
        >
          HOME
        </a>
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenMenu();
          }}
          className="bg-[#FAF5EC] border-[1.5px] border-[#30150F] text-[#30150F] rounded-full w-[134px] h-[36px] font-display text-[10.5px] font-semibold uppercase tracking-[0.05em] inline-flex items-center justify-center hover:bg-[#30150F] hover:text-[#FAF5EC] transition-colors cursor-pointer"
        >
          OUR MENU
        </button>
        <button
          type="button"
          onClick={() => {
            onClose();
            onScrollToShop();
          }}
          className="bg-[#FAF5EC] border-[1.5px] border-[#30150F] text-[#30150F] rounded-full w-[134px] h-[36px] font-display text-[10.5px] font-semibold uppercase tracking-[0.05em] inline-flex items-center justify-center hover:bg-[#30150F] hover:text-[#FAF5EC] transition-colors cursor-pointer"
        >
          SHOP
        </button>
        <a
          href="https://www.instagram.com/chapatiguys_"
          target="_blank"
          rel="noreferrer"
          className="bg-[#FAF5EC] border-[1.5px] border-[#30150F] text-[#30150F] rounded-full w-[134px] h-[36px] font-display text-[10.5px] font-semibold uppercase tracking-[0.05em] inline-flex items-center justify-center hover:bg-[#30150F] hover:text-[#FAF5EC] transition-colors"
        >
          INSTAGRAM
        </a>
        <button
          type="button"
          onClick={onClose}
          className="mt-4 font-display text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#30150F] hover:opacity-75 transition-opacity cursor-pointer bg-transparent border-none"
        >
          CLOSE MENU
        </button>
          </motion.nav>

          {/* Bottom Sharp Rectangular Storefront Photo & Copyright */}
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="w-full flex flex-col items-center gap-4 mt-auto mb-2"
          >
        <div className="w-[190px] h-[112px] overflow-hidden bg-[#30150F]/15 border border-[#30150F]/25">
          <img
            src="/assets/chapati-guys-storefront.jpg"
            alt="Chapati Guys storefront"
            decoding="async"
            className="w-full h-full object-cover select-none brightness-[0.88] contrast-[1.08] saturate-[0.96] sepia-[0.18]"
          />
        </div>
        <p className="font-editorial text-[10px] tracking-[0.02em] text-[#30150F]/90 text-center">
          Copyright © Chapati Guys All Rights Reserved.
        </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
