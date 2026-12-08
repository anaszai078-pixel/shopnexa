import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CartDrawer } from './CartDrawer';
import { SearchOverlay } from './SearchOverlay';
import { StoreFooter } from './StoreFooter';
import { StoreHeader } from './StoreHeader';
import { TemplateCustomizerDrawer } from './TemplateCustomizerDrawer';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const { setIsCustomizerOpen } = useStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const isAdmin = pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-[var(--sn-bg)] text-[var(--sn-text)]">
      {!isAdmin && <StoreHeader />}
      <main className="flex-1">{children}</main>
      {!isAdmin && <StoreFooter />}

      {/* Global Drawers */}
      <CartDrawer />
      <SearchOverlay />
      <TemplateCustomizerDrawer />

      {/* Subtle desktop floating customizer button for template buyers */}
      {!isAdmin && (
        <button
          type="button"
          onClick={() => setIsCustomizerOpen(true)}
          aria-label="Open Live Template Customizer"
          className="hidden md:inline-flex fixed bottom-5 right-5 z-30 items-center gap-2 px-4 py-2.5 bg-[var(--sn-surface-ink)] text-white text-xs uppercase tracking-widest border border-white/15 shadow-lg hover:bg-[var(--sn-accent)] transition-colors cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Customize</span>
        </button>
      )}
    </div>
  );
};
