import { ArrowUp, Mail } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import type { Locale } from '../types/portfolio';
import { t } from '../utils/portfolioLogic';
import { FluidColorCard } from './FluidColorCard';

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  return (
    <footer className="pt-10 pb-14 bg-[#0B0B0B]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <FluidColorCard
          tone="footer"
          variant="frame"
          innerClassName="px-6 sm:px-12 py-12 md:py-16 bg-[#0A0C12]/62"
        >
          {/* Quiet Closing Statement */}
          <div className="text-center max-w-2xl mx-auto pb-12 border-b border-white/[0.10]">
            <h2 className="font-display melt-headline-gradient text-[28px] sm:text-[34px] md:text-[42px] font-bold tracking-[-0.025em] leading-[1.24]">
              {locale === 'zh'
                ? '让值得托付的PA，被世界记住'
                : 'Make trustworthy PA unforgettable.'}
            </h2>
            <p className="mt-4 text-[14px] text-white/65 leading-[1.7]">
              {locale === 'zh'
                ? '上海常驻 · 英语可作工作语言 · 支持出差与国内/Global 重大发布统筹'
                : 'Shanghai · Working English · Travel Ready · Domestic & Global Launch Leadership'}
            </p>
            <div className="mt-8 flex items-center justify-center">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center justify-center gap-2 h-12 px-7 text-[14px] leading-none font-semibold text-[#0B0B0B] bg-white hover:bg-[#F4F4F5] rounded-full shadow-[0_12px_32px_-8px_rgba(255,255,255,0.38)] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{locale === 'zh' ? '直接邮件联系 Aurora' : 'Email Aurora Directly'}</span>
              </a>
            </div>
          </div>

          {/* Clean Structured Footer Columns */}
          <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-[12px] text-white/60">
            <div className="space-y-1">
              <p className="font-display text-[14px] font-semibold text-white">
                {t(PROFILE.brandMark, locale)}
              </p>
              <p className="text-white/50">
                {locale === 'zh'
                  ? '品牌战略 · 全球 GTM · 技术叙事 · 整合营销'
                  : 'Brand Strategy · Global GTM · Tech Storytelling · Integrated Marketing'}
              </p>
            </div>

            <nav
              aria-label={locale === 'zh' ? '页脚导航' : 'Footer navigation'}
              className="flex flex-wrap items-center gap-6"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="hover:text-white transition-colors whitespace-nowrap"
                >
                  {t(item.label, locale)}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-6">
              <span className="font-latin text-white/50">© 2026 {PROFILE.nameZh}</span>
              <a
                href="#top"
                className="inline-flex items-center gap-1 text-white/90 hover:text-[#7DD3FC] font-medium leading-none transition-colors whitespace-nowrap shrink-0"
              >
                <span>{locale === 'zh' ? '返回顶部' : 'Back to top'}</span>
                <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </FluidColorCard>
      </div>
    </footer>
  );
}
