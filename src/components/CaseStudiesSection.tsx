import { useMemo, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, ExternalLink, Film } from 'lucide-react';
import {
  ARCHIVE_LINKS,
  CASE_FILTERS,
  CASE_STUDIES,
} from '../data/portfolioData';
import type { CaseCategory, CaseStudy, Locale } from '../types/portfolio';
import { filterCaseStudies, getCategoryCounts, t } from '../utils/portfolioLogic';
import { FluidColorCard } from './FluidColorCard';
import { HighlightText } from './HighlightText';
import { ResilientImage } from './ResilientImage';
import { SpotlightCard } from './SpotlightCard';

interface CaseStudiesSectionProps {
  locale: Locale;
  onSelectCase: (caseStudy: CaseStudy) => void;
}

export function CaseStudiesSection({ locale, onSelectCase }: CaseStudiesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CaseCategory>('all');
  const [archiveOpen, setArchiveOpen] = useState(false);

  const counts = useMemo(() => getCategoryCounts(CASE_STUDIES), []);
  const filteredCases = useMemo(
    () => filterCaseStudies(CASE_STUDIES, activeCategory),
    [activeCategory]
  );

  return (
    <section id="cases" className="scroll-mt-16 py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        {/* Chapter 01 Sculpted Folder-Tab Backplate (Glacier Silk Wave) + Frosted Glass Header */}
        <FluidColorCard
          tone="azure"
          variant="chapter"
          tabIndex="01"
          tabLabel={locale === 'zh' ? '核心战役' : 'Flagship Campaigns'}
          className="mb-10 md:mb-14"
          innerClassName="p-6 sm:p-8 md:p-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-3.5 max-w-2xl">
              <p className="text-[12px] latin-meta text-[#BAE6FD]">
                {locale === 'zh' ? 'Selected Full-Chain Campaigns · 核心整合营销战役' : 'Selected Full-Chain Campaigns'}
              </p>
              <h2 className="font-display text-[26px] md:text-[34px] lg:text-[36px] font-bold leading-[1.24] tracking-[-0.025em] text-white">
                {locale === 'zh'
                  ? '从策略洞察到复盘沉淀的实战案例'
                  : 'Proven from insight to global launch and review'}
              </h2>
              <p className="text-[14px] md:text-[15px] text-white/75 leading-[1.78]">
                {locale === 'zh'
                  ? '每个案例均可按需展开查看「背景命题 → 三端受众转译 → 攻坚执行 → 量化复盘」及多张实景物料与方案原图。'
                  : 'Open any case for the complete breakdown—challenge, 3-audience translation, execution, post-mortem, and on-demand visual exhibits.'}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={locale === 'zh' ? '筛选案例类型' : 'Filter case studies by category'}
              className="melt-glass-bar flex flex-wrap lg:flex-nowrap items-center gap-1 p-1 rounded-full self-start lg:self-end shrink-0"
            >
              {CASE_FILTERS.map((filter) => {
                const isActive = activeCategory === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(filter.id)}
                    className={`inline-flex items-center justify-center h-9 px-4 text-[12px] leading-none font-medium rounded-full transition-all duration-150 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-[#0B0B0B] shadow-sm'
                        : 'text-white/75 hover:text-white hover:bg-white/[0.06]'
                    }`}
                  >
                    <span>{t(filter.label, locale)}</span>
                    <span
                      className={`ml-1.5 font-latin tabular-nums text-[11px] font-medium tracking-[0.04em] ${
                        isActive ? 'text-[#52525B]' : 'text-white/45'
                      }`}
                    >
                      {counts[filter.id]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </FluidColorCard>

        {/* Frosted Glass Case Cards Grid: Concentric 22px Outer / 14px Inner Radius */}
        <div
          data-testid="case-studies-grid"
          className={`grid grid-cols-1 gap-6 md:gap-7 ${
            filteredCases.length === 1
              ? 'md:grid-cols-1 max-w-2xl'
              : filteredCases.length === 2
                ? 'md:grid-cols-2'
                : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {filteredCases.map((item) => (
            <SpotlightCard
              as="article"
              tone="azure"
              key={item.id}
              className="group rounded-[22px] p-2.5 flex flex-col"
            >
              {/* Concentric 14px Interactive Visual Frame */}
              <button
                type="button"
                onClick={() => onSelectCase(item)}
                aria-label={
                  locale === 'zh'
                    ? `打开案例封面：${item.title.zh}`
                    : `Open case study visual: ${item.title.en}`
                }
                className="relative block w-full text-left overflow-hidden bg-[#04070D] img-shimmer-surface aspect-[16/10] rounded-[14px] border border-white/[0.08] group-hover:border-[#7DD3FC]/30 transition-colors duration-200 flex items-center justify-center"
              >
                <ResilientImage
                  src={item.image}
                  alt={t(item.imageAlt, locale)}
                  fallbackTitle={t(item.title, locale)}
                  className={`w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.035] ${
                    item.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                  }`}
                  loading="lazy"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#090B11]/72 backdrop-blur-md border border-white/[0.16] text-[11px] font-medium text-white/90 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200"
                >
                  <span>{locale === 'zh' ? '查看复盘' : 'Inspect'}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </button>

              <div className="px-4 pt-5 pb-4 flex-1 flex flex-col justify-between gap-6">
                <div>
                  {/* Metadata Row */}
                  <div className="flex flex-wrap items-center gap-2 text-[11.5px] leading-[1.4]">
                    <span className="latin-meta text-[#7DD3FC] font-semibold">
                      {item.index}
                    </span>
                    <span className="text-white/15 select-none" aria-hidden="true">
                      |
                    </span>
                    <span className="font-medium text-white/65 group-hover:text-white/85 transition-colors duration-200">
                      {t(item.categoryLabel, locale)}
                    </span>
                    <span className="text-white/15 select-none" aria-hidden="true">
                      |
                    </span>
                    <span className="latin-meta text-white/45">
                      {item.year}
                    </span>
                  </div>

                  {/* Card Title (directly clickable for effortless scanning) */}
                  <h3 className="mt-3 font-display text-[19px] sm:text-[20.5px] font-bold text-white leading-[1.36] tracking-[-0.02em]">
                    <button
                      type="button"
                      onClick={() => onSelectCase(item)}
                      className="text-left hover:text-[#E0F2FE] transition-colors duration-150"
                    >
                      {t(item.title, locale)}
                    </button>
                  </h3>

                  {/* Summary */}
                  <p className="mt-3 text-[11.5px] sm:text-[12px] text-white/65 leading-[1.78]">
                    <HighlightText text={t(item.summary, locale)} />
                  </p>
                </div>

                {/* Metric Anchor + MeltKit White Action Button */}
                <div className="pt-5 border-t border-white/[0.08] group-hover:border-[#7DD3FC]/25 transition-colors duration-200 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-latin tabular-nums text-[26px] font-bold leading-[1.15] tracking-[-0.025em] metric-luminous">
                      {item.primaryMetric.value}
                    </p>
                    <p className="mt-1.5 text-[11px] text-white/50 group-hover:text-white/70 transition-colors duration-200 leading-[1.5] line-clamp-1">
                      {t(item.primaryMetric.label, locale)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectCase(item)}
                    aria-label={
                      locale === 'zh'
                        ? `查看案例详情：${item.title.zh}`
                        : `Open case study: ${item.title.en}`
                    }
                    className="inline-flex items-center justify-center gap-1.5 h-9 px-4 text-[13px] leading-none font-semibold text-[#0B0B0B] bg-white hover:bg-[#E0F2FE] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>{locale === 'zh' ? '完整复盘' : 'Read Case'}</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* On-Demand Media & Archive Glass Disclosure */}
        <div className="mt-8 md:mt-10 rounded-[22px] bg-white/[0.035] backdrop-blur-2xl backdrop-saturate-150 border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] overflow-hidden">
          <button
            type="button"
            aria-expanded={archiveOpen}
            aria-controls="works-archive-drawer"
            onClick={() => setArchiveOpen((prev) => !prev)}
            className="w-full px-6 md:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left hover:bg-white/[0.03] transition-colors"
          >
            <div className="space-y-2 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[12px] text-white/55">
                <Film className="w-3.5 h-3.5 text-[#7DD3FC] shrink-0" aria-hidden="true" />
                <span className="latin-meta text-[#7DD3FC]">
                  {locale === 'zh' ? '按需展开 · 完整物料与成片索引' : 'ON-DEMAND · FULL MEDIA & ARCHIVE INDEX'}
                </span>
                <span className="text-white/20" aria-hidden="true">
                  |
                </span>
                <span className="latin-meta text-white/50">
                  {locale === 'zh'
                    ? '17 条 TVC · 103 张海报 · 12 套双端详情页 · 12 款新品策划'
                    : '17 Films · 103 Posters · 12 Dual Detail Pages · 12 Launch Dossiers'}
                </span>
              </div>
              <p className="font-display text-[16px] md:text-[18px] font-semibold text-white leading-[1.4]">
                {locale === 'zh'
                  ? '浏览原作品集 6 大模块实景封面与无删减素材直达目录'
                  : 'Inspect all 6 original portfolio modules with visual previews & direct archive links'}
              </p>
            </div>

            <span className="melt-glass-bar inline-flex items-center justify-center gap-1.5 h-9 px-4 text-[12px] leading-none font-semibold text-white/90 hover:text-white rounded-full whitespace-nowrap shrink-0 self-start sm:self-center">
              <span>
                {archiveOpen
                  ? locale === 'zh'
                    ? '收起原档目录'
                    : 'Collapse Archive'
                  : locale === 'zh'
                    ? '展开原档目录'
                    : 'Expand Archive'}
              </span>
              {archiveOpen ? (
                <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
            </span>
          </button>

          {archiveOpen && (
            <div
              id="works-archive-drawer"
              data-testid="works-archive-drawer"
              className="px-6 md:px-8 pb-8 pt-6 border-t border-white/[0.08] bg-[#0B0C10]/65"
            >
              <div className="space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[14px] font-semibold text-white">
                    {locale === 'zh'
                      ? '原作品集分模块素材直达（无删减核验入口）'
                      : 'Direct Module Links to Complete Original Portfolio Archives'}
                  </h3>
                  <span className="text-[12px] latin-meta text-white/50">
                    {locale === 'zh' ? '6 大归档模块 · 点击直达原档' : '6 ARCHIVE MODULES · DIRECT ACCESS'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {ARCHIVE_LINKS.map((link) => (
                    <SpotlightCard
                      as="a"
                      tone="azure"
                      key={link.id}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-2.5 rounded-[20px] flex flex-col"
                    >
                      <div className="relative overflow-hidden aspect-[16/10] rounded-[12px] bg-[#0B0C10] img-shimmer-surface border border-white/[0.06] group-hover:border-[#7DD3FC]/25 transition-colors duration-200 flex items-center justify-center">
                        <ResilientImage
                          src={link.image}
                          alt={t(link.imageAlt, locale)}
                          fallbackTitle={t(link.title, locale)}
                          className={`w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.035] ${
                            link.imageFit === 'contain'
                              ? 'object-contain'
                              : 'object-cover object-top'
                          }`}
                          loading="lazy"
                        />
                        {link.imageFit !== 'contain' && (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0B0B0E]/55 to-transparent"
                          />
                        )}
                      </div>

                      <div className="px-3.5 pt-4 pb-3.5 flex-1 flex flex-col justify-between gap-3">
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-latin tabular-nums text-[12px] font-semibold uppercase tracking-[0.06em] text-[#7DD3FC]">
                              {link.count}
                            </span>
                            <ExternalLink
                              className="w-3.5 h-3.5 text-white/45 group-hover:text-[#7DD3FC] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="font-display text-[17px] md:text-[18px] font-bold text-white leading-[1.35] tracking-[-0.015em]">
                            {t(link.title, locale)}
                          </p>
                          <p className="text-[13px] text-white/60 leading-[1.7]">
                            <HighlightText text={t(link.description, locale)} />
                          </p>
                        </div>
                      </div>
                    </SpotlightCard>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
