import { ArrowDownRight, ArrowUpRight, Globe } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import type { Locale } from '../types/portfolio';
import { t } from '../utils/portfolioLogic';
import { FluidColorCard } from './FluidColorCard';
import { HighlightText } from './HighlightText';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
}

export function HeroSection({ locale, onLocaleChange }: HeroSectionProps) {
  return (
    <section id="top" className="pt-8 pb-20 md:pt-12 md:pb-28">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        {/* Quiet Top Utility Row: Auditable Kicker + Frosted Glass Bilingual Switch */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-12 md:pb-16">
          <p className="text-[12px] md:text-[13px] font-medium text-white/50 tracking-[0.03em] leading-[1.6]">
            {t(PROFILE.heroKicker, locale)}
          </p>

          <div
            role="group"
            aria-label={locale === 'zh' ? '切换中英文语言' : 'Switch portfolio language'}
            className="melt-glass-bar inline-flex items-center gap-1 p-1 rounded-full shrink-0"
          >
            <Globe className="w-3.5 h-3.5 text-white/50 ml-2 mr-1" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onLocaleChange('zh')}
              aria-pressed={locale === 'zh'}
              className={`inline-flex items-center justify-center h-7 px-3 text-[12px] leading-none font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 ${
                locale === 'zh'
                  ? 'bg-white text-[#0B0B0B] shadow-sm'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              中文
            </button>
            <button
              type="button"
              onClick={() => onLocaleChange('en')}
              aria-pressed={locale === 'en'}
              className={`inline-flex items-center justify-center h-7 px-3 text-[12px] leading-none font-latin font-medium tracking-[0.03em] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 ${
                locale === 'en'
                  ? 'bg-white text-[#0B0B0B] shadow-sm'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              English
            </button>
          </div>
        </div>

        {/* MeltKit-Inspired Sculptural Centered Minimalist Hero */}
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          {/* Portrait Identity Signature inside Frosted Glass Lockup */}
          <div className="melt-glass-bar inline-flex items-center gap-3.5 pl-2 pr-5 py-2 rounded-full mb-9">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20 bg-[#18181B] shadow-md shrink-0">
              <ResilientImage
                src={PROFILE.portrait}
                alt={locale === 'zh' ? '黄友情 Aurora 头像' : 'Aurora Huang portrait'}
                className="w-full h-full object-cover"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div className="text-left space-y-0.5">
              <p className="text-[13.5px] font-semibold leading-[1.3] text-white tracking-[-0.01em]">
                {PROFILE.nameZh} · <span className="font-latin tracking-[0.02em]">{PROFILE.nameEn}</span>
              </p>
              <p className="text-[11.5px] text-white/60 leading-[1.35]">
                {t(PROFILE.roleTitle, locale)}
              </p>
            </div>
          </div>

          {/* Commanding Tight-Tracked Headline with MeltKit Live Flowing Iridescence */}
          <h1 className="font-display melt-headline-gradient text-[clamp(2.35rem,5.2vw,4.35rem)] font-bold leading-[1.18] tracking-[-0.025em] max-w-4xl">
            {t(PROFILE.heroHeadline, locale)}
          </h1>

          {/* Concise Executive Lead */}
          <p className="mt-6 text-[14.5px] md:text-[15.5px] leading-[1.85] text-white/65 max-w-[60ch]">
            <HighlightText text={t(PROFILE.heroLead, locale)} />
          </p>

          {/* Primary MeltKit White CTA + Frosted Glass Secondary Action */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#cases"
              className="group inline-flex items-center justify-center gap-2 h-12 px-7 text-[14px] leading-none font-semibold text-[#0B0B0B] bg-white hover:bg-[#F4F4F5] rounded-full transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 shadow-[0_12px_32px_-8px_rgba(255,255,255,0.38)]"
            >
              <span>{locale === 'zh' ? '深度浏览核心战役' : 'Explore Flagship Campaigns'}</span>
              <ArrowDownRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#narrative"
              className="melt-glass-bar group inline-flex items-center justify-center gap-2 h-12 px-7 text-[14px] leading-none font-medium text-white/90 hover:text-white hover:border-white/25 rounded-full transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              <span>{locale === 'zh' ? '查看技术三端转译框架' : '3-Audience Narrative Matrix'}</span>
              <ArrowUpRight
                className="w-4 h-4 text-white/60 group-hover:text-[#7DD3FC] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* MeltKit Signature Showcase Window: Live Flowing Silk Ribbon Frame + Frosted Glass Interior */}
        <div className="mt-14 md:mt-16">
          <FluidColorCard tone="hero" variant="frame">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Featured Real Portfolio Optical Visual */}
              <div className="lg:col-span-7 relative min-h-[272px] sm:min-h-[352px] lg:min-h-[430px] bg-[#07080B] img-shimmer-surface overflow-hidden">
                <ResilientImage
                  src={PROFILE.heroVisual}
                  alt={
                    locale === 'zh'
                      ? '70mai 光学镜头组结构爆炸视觉实绩作品'
                      : '70mai exploded optical lens architecture featured portfolio visual'
                  }
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                  fetchPriority="high"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08090E]/94 via-[#08090E]/72 to-transparent pt-20 px-6 pb-6 md:px-8 md:pb-8">
                  <p className="text-[11.5px] latin-meta text-[#BAE6FD] mb-2">
                    {locale === 'zh'
                      ? '70mai · 精密光学结构爆炸视觉'
                      : '70mai · Precision Optical Exploded Architecture'}
                  </p>
                  <p className="text-[14px] text-white/90 leading-[1.7] max-w-xl">
                    {locale === 'zh'
                      ? '用工程美学将底层传感器与硬件能力转化为直观品牌资产'
                      : 'Turning sensor engineering and optical architecture into unmistakable brand equity.'}
                  </p>
                </div>
              </div>

              {/* 4 Auditable Quantitative Proof Cells inside Translucent Frosted Glass */}
              <div className="lg:col-span-5 bg-[#0A0C12]/48 backdrop-blur-2xl backdrop-saturate-150 border-t lg:border-t-0 lg:border-l border-white/[0.14] grid grid-cols-2 divide-x divide-y divide-white/[0.09]">
                {PROFILE.kpis.map((kpi, idx) => {
                  const cellTags =
                    locale === 'zh'
                      ? ['01 · 资历沉淀', '02 · 全球 GTM', '03 · 整合声量', '04 · B2B / 4A']
                      : ['01 · TENURE', '02 · GLOBAL GTM', '03 · REACH', '04 · B2B / 4A'];
                  return (
                    <div
                      key={kpi.value}
                      className="group relative p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors duration-200 hover:bg-white/[0.05]"
                    >
                      <div className="space-y-1.5">
                        <span className="block font-latin text-[11px] font-medium tracking-[0.04em] text-white/45 group-hover:text-[#7DD3FC] transition-colors duration-200">
                          {cellTags[idx]}
                        </span>
                        <p className="font-latin tabular-nums text-[26px] xl:text-[30px] font-bold tracking-[-0.03em] leading-[1.12] whitespace-nowrap metric-luminous">
                          {kpi.value}
                        </p>
                      </div>

                      <div className="pt-3.5 border-t border-white/[0.08] group-hover:border-white/[0.16] transition-colors duration-200 space-y-1.5">
                        <p className="text-[13.5px] font-semibold text-white transition-colors duration-200 leading-[1.4]">
                          {t(kpi.label, locale)}
                        </p>
                        <p className="text-[12px] text-white/60 group-hover:text-white/80 transition-colors duration-200 leading-[1.6]">
                          <HighlightText text={t(kpi.context, locale)} />
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </FluidColorCard>
        </div>
      </div>
    </section>
  );
}
