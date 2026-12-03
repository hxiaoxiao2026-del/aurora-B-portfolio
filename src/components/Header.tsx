import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import type { Locale } from '../types/portfolio';
import { resolveActiveSectionId, t } from '../utils/portfolioLogic';

interface HeaderProps {
  locale: Locale;
}

const SECTION_ACCENTS: Record<string, string> = {
  cases: 'border-[#7DD3FC] text-white',
  narrative: 'border-[#C4B5FD] text-white',
  experience: 'border-[#5EEAD4] text-white',
  methodology: 'border-[#FDA4AF] text-white',
};

export function Header({ locale }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(progress);

      const offsets = NAV_ITEMS.map((item) => {
        const id = item.href.replace(/^#/, '');
        const el = document.getElementById(id);
        return {
          id,
          top: el ? el.getBoundingClientRect().top : Number.POSITIVE_INFINITY,
        };
      });
      setActiveSection(resolveActiveSectionId(offsets, 148));
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#0B0B0B]/74 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/[0.08] shadow-[inset_0_-1px_0_rgba(255,255,255,0.04)]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-[17px] font-semibold leading-none tracking-[-0.02em] text-white whitespace-nowrap shrink-0 hover:text-[#E0F2FE] transition-colors duration-150"
        >
          {t(PROFILE.brandMark, locale)}
        </a>

        {/* Zone 2: 4 clean single-line navigation links with live chapter orientation */}
        <nav
          aria-label={locale === 'zh' ? '主导航' : 'Primary navigation'}
          className="hidden md:flex items-center gap-8 text-[14px] font-medium leading-none text-white/60"
        >
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace(/^#/, '');
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`py-2 whitespace-nowrap shrink-0 border-b-[1.5px] transition-colors duration-150 ${
                  isActive
                    ? SECTION_ACCENTS[id] ?? 'border-white text-white'
                    : 'border-transparent text-white/60 hover:text-white hover:border-white/50'
                }`}
              >
                {t(item.label, locale)}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single high-contrast white primary CTA (desktop) + menu button (mobile) */}
        <div className="flex items-center gap-4 shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center h-9 px-5 text-[13px] leading-none font-semibold text-[#0B0B0B] bg-white hover:bg-[#F4F4F5] rounded-full shadow-[0_6px_22px_-6px_rgba(255,255,255,0.4)] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
          >
            {locale === 'zh' ? '预约面谈' : 'Schedule Talk'}
          </a>
          <button
            type="button"
            aria-label={
              mobileOpen
                ? locale === 'zh'
                  ? '关闭导航菜单'
                  : 'Close navigation menu'
                : locale === 'zh'
                  ? '打开导航菜单'
                  : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-white hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Razor-thin 1.5px reading progress hairline anchored along bottom edge of sticky bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-transparent overflow-hidden"
      >
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-[#7DD3FC] via-[#C4B5FD] via-[#5EEAD4] to-[#FDA4AF] opacity-85 transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#0F1014]/94 backdrop-blur-2xl px-6 py-4 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace(/^#/, '');
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => setMobileOpen(false)}
                className={`block py-3 text-[14px] font-medium border-b border-white/[0.06] last:border-b-0 transition-colors ${
                  isActive ? 'text-white font-semibold' : 'text-white/75 hover:text-white'
                }`}
              >
                {t(item.label, locale)}
              </a>
            );
          })}
          <div className="pt-3">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center w-full h-12 px-6 text-[14px] leading-none font-semibold text-[#0B0B0B] bg-white hover:bg-[#E4E4E7] rounded-full transition-colors"
            >
              {locale === 'zh' ? '预约面谈' : 'Schedule Talk'}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
