/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useAudioPreview } from '../context/AudioPreviewContext';

interface BackToTopButtonProps {
  isLightTheme: boolean;
}

export const BackToTopButton: React.FC<BackToTopButtonProps> = ({ isLightTheme }) => {
  const [visible, setVisible] = useState(false);
  const { isMiniPlayerVisible } = useAudioPreview();

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY > 700;
      const modalOpen =
        document.body.dataset.modalOpen === 'true' ||
        document.body.getAttribute('data-sanctum-open') === 'true';
      setVisible(scrolled && !modalOpen);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('unbroken:sanctumStateChange', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('unbroken:sanctumStateChange', onScroll);
    };
  }, []);

  if (!visible) return null;

  const scrollToTop = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      className={`fixed right-4 z-30 inline-flex h-10 w-10 items-center justify-center rounded-md border shadow-lg backdrop-blur-md transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 sm:right-6 ${
        isMiniPlayerVisible ? 'bottom-20' : 'bottom-5'
      } ${
        isLightTheme
          ? 'border-slate-300 bg-white/92 text-slate-800 hover:border-emerald-600 hover:text-emerald-700'
          : 'border-amber-400/35 bg-[#12151E]/92 text-amber-300 hover:border-amber-300 hover:bg-amber-500/15 hover:text-white'
      }`}
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
};
