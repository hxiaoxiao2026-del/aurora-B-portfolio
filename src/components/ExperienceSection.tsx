import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { BRAND_ROSTER, EDUCATION, EXPERIENCES } from '../data/portfolioData';
import type { Locale } from '../types/portfolio';
import { matchExperiencePillarToTag, t } from '../utils/portfolioLogic';
import { FluidColorCard } from './FluidColorCard';
import { HighlightText } from './HighlightText';
import { ResilientImage } from './ResilientImage';
import { SpotlightCard } from './SpotlightCard';

interface ExperienceSectionProps {
  locale: Locale;
}

const CHIP_TONE_CLASSES = [
  'exp-chip-tone-0',
  'exp-chip-tone-1',
  'exp-chip-tone-2',
  'exp-chip-tone-3',
  'exp-chip-tone-4',
  'exp-chip-tone-5',
] as const;

export function ExperienceSection({ locale }: ExperienceSectionProps) {
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCES[0].id);
  const [activeTagByExp, setActiveTagByExp] = useState<Record<string, string | null>>({});

  const toggleItem = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  const toggleSkillTag = (expId: string, tag: string) => {
    setActiveTagByExp((prev) => ({
      ...prev,
      [expId]: prev[expId] === tag ? null : tag,
    }));
  };

  return (
    <section id="experience" className="scroll-mt-16 py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        {/* Chapter 03 Sculpted Folder-Tab Backplate (Aurora Jade Silk) + Frosted Glass Header */}
        <FluidColorCard
          tone="mint"
          variant="chapter"
          tabIndex="03"
          tabLabel={locale === 'zh' ? '职业履历' : 'Career Trajectory'}
          className="mb-10"
          innerClassName="p-6 sm:p-8 md:p-10"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-3.5 max-w-2xl">
              <p className="text-[12px] latin-meta text-[#99F6E4]">
                {locale === 'zh' ? 'Career Trajectory & Brand Roster · 职业履历与服务品牌' : 'Career Trajectory & Brand Roster'}
              </p>
              <h2 className="font-display text-[26px] md:text-[34px] lg:text-[36px] font-bold leading-[1.24] tracking-[-0.025em] text-white">
                {locale === 'zh'
                  ? '8 年甲乙方双向实战：从 4A 影视到科技品牌操盘'
                  : '8 years across 4A agency craft and Xiaomi ecosystem brand leadership'}
              </h2>
            </div>

            <div className="melt-glass-bar inline-flex flex-wrap items-center gap-6 px-6 py-4 rounded-[18px] shrink-0">
              <div>
                <span className="block font-latin tabular-nums text-[20px] font-bold tracking-[-0.02em] text-white leading-[1.2]">
                  2018 — 2026
                </span>
                <span className="mt-1 block text-[12px] text-white/60">
                  {locale === 'zh' ? '持续深耕品牌营销' : 'Brand Marketing Tenure'}
                </span>
              </div>
              <div className="w-px h-8 bg-white/15" aria-hidden="true" />
              <div>
                <span className="block font-latin tabular-nums text-[20px] font-bold tracking-[-0.02em] text-[#5EEAD4] leading-[1.2]">
                  5+ Yrs
                </span>
                <span className="mt-1 block text-[12px] text-white/60">
                  {locale === 'zh' ? '消费科技与智能硬件' : 'Smart Hardware & Tech'}
                </span>
              </div>
            </div>
          </div>
        </FluidColorCard>

        {/* Editorial Vertical Timeline Accordion */}
        <div className="relative pt-2 lg:pl-12">
          {/* Left Timeline Rail (2026 -> 2018) on Desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:flex flex-col items-center absolute left-0 top-6 bottom-6 w-8 select-none"
          >
            <span className="font-latin tabular-nums text-[10px] font-medium tracking-[0.06em] text-[#5EEAD4]/80 mb-2">
              2026
            </span>
            <div className="w-px flex-1 bg-gradient-to-b from-[#2DD4BF]/65 via-white/[0.12] to-white/[0.04]" />
            <span className="font-latin tabular-nums text-[10px] font-medium tracking-[0.06em] text-white/35 mt-2">
              2018
            </span>
          </div>

          <div className="divide-y divide-white/[0.08]">
            {EXPERIENCES.map((exp) => {
              const isExpanded = expandedId === exp.id;
              const skillTags = t(exp.capabilities, locale)
                .split('·')
                .map((s) => s.trim())
                .filter(Boolean);
              const selectedTag = activeTagByExp[exp.id] ?? null;

              return (
                <article key={exp.id} className="relative py-7 md:py-9">
                  {/* Timeline Node Marker */}
                  <span
                    aria-hidden="true"
                    className={`hidden lg:block absolute -left-[35px] top-[42px] w-2 h-2 rounded-full transition-all duration-200 ${
                      isExpanded
                        ? 'bg-[#2DD4BF] shadow-[0_0_12px_rgba(45,212,191,0.9)]'
                        : 'bg-white/25'
                    }`}
                  />

                  {/* Role Header Row */}
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleItem(exp.id)}
                    className="group w-full text-left flex flex-col lg:flex-row lg:items-start justify-between gap-5 lg:gap-8"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-baseline gap-3 lg:gap-10 flex-1 min-w-0">
                      {/* Left Column: /01 + Period + Location */}
                      <div className="flex flex-wrap lg:flex-col gap-x-3 gap-y-1 lg:w-44 shrink-0 pt-1">
                        <div className="flex items-center gap-2.5 text-[12px]">
                          <span
                            className={`font-latin tabular-nums font-semibold tracking-[0.04em] ${
                              isExpanded ? 'text-[#5EEAD4]' : 'text-white/45 group-hover:text-[#5EEAD4]'
                            }`}
                          >
                            /{exp.index}
                          </span>
                          <time className="latin-meta text-white/60 group-hover:text-white/85 transition-colors">
                            {exp.period}
                          </time>
                        </div>
                        <span className="text-[12px] text-white/45 lg:pl-7">
                          {t(exp.location, locale)}
                        </span>
                      </div>

                      {/* Center Column: Company Heading + Role + Concise Lead */}
                      <div className="space-y-2 flex-1 min-w-0">
                        <h3 className="font-display text-[21px] md:text-[26px] font-bold text-white group-hover:text-[#CCFBF1] transition-colors leading-[1.3] tracking-[-0.02em]">
                          {t(exp.company, locale)}
                        </h3>
                        <p className="text-[14px] md:text-[15px] font-medium text-white/60 leading-[1.5]">
                          {t(exp.role, locale)}
                        </p>
                        <p className="pt-1 text-[14px] text-white/65 leading-[1.78] max-w-[68ch]">
                          <HighlightText text={t(exp.summary, locale)} />
                        </p>
                      </div>
                    </div>

                    {/* Right Action: Circular - / + Toggle Button */}
                    <span
                      aria-hidden="true"
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200 shrink-0 self-end lg:self-start mt-1 ${
                        isExpanded
                          ? 'bg-white text-[#0B0B0B] shadow-[0_8px_22px_-6px_rgba(255,255,255,0.45)]'
                          : 'melt-glass-bar text-white/75 group-hover:border-[#5EEAD4]/50 group-hover:text-white'
                      }`}
                    >
                      {isExpanded ? (
                        <Minus className="w-4 h-4 stroke-[2.2]" />
                      ) : (
                        <Plus className="w-4 h-4 stroke-[2]" />
                      )}
                    </span>
                  </button>

                  {/* Expanded Detail Content */}
                  {isExpanded && (
                    <div className="animate-panel-enter mt-7 lg:pl-[216px] space-y-8">
                      {/* Luminous Frosted-Glass Skill Tag Buttons */}
                      <div className="space-y-2.5">
                        <div
                          role="group"
                          aria-label={
                            locale === 'zh'
                              ? `${exp.company.zh} 核心技能标签`
                              : `${exp.company.en} core capabilities`
                          }
                          className="flex flex-wrap items-center gap-2"
                        >
                          {skillTags.map((tag, tagIdx) => {
                            const isTagActive = selectedTag === tag;
                            const toneClass = CHIP_TONE_CLASSES[tagIdx % CHIP_TONE_CLASSES.length];
                            return (
                              <button
                                key={tag}
                                type="button"
                                aria-pressed={isTagActive}
                                onClick={() => toggleSkillTag(exp.id, tag)}
                                className={`exp-skill-chip ${toneClass} ${
                                  isTagActive ? 'exp-skill-chip-active' : ''
                                }`}
                              >
                                {tag}
                              </button>
                            );
                          })}
                        </div>
                        {selectedTag && (
                          <p className="text-[12px] text-[#5EEAD4] leading-[1.5]">
                            {locale === 'zh'
                              ? `已聚焦能力域：「${selectedTag}」（再次点击取消聚焦）`
                              : `Focused capability: “${selectedTag}” (click again to reset)`}
                          </p>
                        )}
                      </div>

                      {/* Clean Stacked Editorial Responsibilities */}
                      <div className="space-y-6">
                        <p className="text-[12px] font-semibold tracking-[0.04em] text-white/55">
                          {locale === 'zh' ? '核心职责' : 'Core Responsibilities'}
                        </p>

                        <div className="space-y-7">
                          {exp.pillars.map((pillar, idx) => {
                            const pillarTitle = t(pillar.title, locale);
                            const pillarPoints = pillar.points.map((p) => t(p, locale));
                            const isTagMatch =
                              selectedTag === null ||
                              matchExperiencePillarToTag(
                                selectedTag,
                                pillarTitle,
                                pillarPoints,
                                exp.pillars.length
                              );

                            return (
                              <div
                                key={idx}
                                data-pillar-matched={isTagMatch ? 'true' : 'false'}
                                className={`space-y-3 transition-opacity duration-200 ${
                                  selectedTag && !isTagMatch ? 'opacity-38' : 'opacity-100'
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <span
                                    aria-hidden="true"
                                    className="w-[3px] h-[18px] rounded-full bg-gradient-to-b from-[#2DD4BF] to-[#7DD3FC] shrink-0"
                                  />
                                  <h4 className="font-display text-[16px] md:text-[17px] font-bold text-white leading-[1.4] tracking-[-0.015em]">
                                    {pillarTitle}
                                  </h4>
                                </div>

                                <div className="pl-[15px] space-y-3 text-[14px] md:text-[14.5px] text-white/65 leading-[1.85] max-w-[74ch]">
                                  {pillar.points.map((point, pIdx) => (
                                    <p key={pIdx}>
                                      <HighlightText text={t(point, locale)} />
                                    </p>
                                  ))}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Role-Specific Brand Logos Strip */}
                      {exp.logos && exp.logos.length > 0 && (
                        <div className="pt-2 flex flex-wrap items-center gap-3">
                          {exp.logos.map((logo) => (
                            <div
                              key={logo.alt}
                              className="h-9 px-3.5 rounded-[10px] bg-white/95 hover:bg-white transition-colors duration-150 flex items-center justify-center"
                            >
                              <ResilientImage
                                src={logo.src}
                                alt={logo.alt}
                                fallbackTitle={logo.alt}
                                className="max-h-4 max-w-[78px] object-contain"
                              />
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Quantified Outcomes Glass Cards */}
                      <div className="pt-5 border-t border-white/[0.08] space-y-4">
                        <p className="text-[12px] font-semibold tracking-[0.06em] text-[#5EEAD4]">
                          {locale === 'zh'
                            ? '成果与代表项目'
                            : 'KEY OUTCOMES & REPRESENTATIVE WORK'}
                        </p>

                        <div
                          className={`grid grid-cols-1 gap-4 ${
                            exp.outcomes.length === 1
                              ? 'sm:grid-cols-1 max-w-xl'
                              : exp.outcomes.length === 2
                                ? 'sm:grid-cols-2'
                                : 'sm:grid-cols-3'
                          }`}
                        >
                          {exp.outcomes.map((outcome, oIdx) => (
                            <SpotlightCard
                              tone="mint"
                              key={oIdx}
                              className="group p-5 rounded-[18px] flex flex-col justify-between gap-2.5"
                            >
                              <div className="space-y-1">
                                <span className="block font-latin text-[11px] font-semibold tracking-[0.05em] text-[#5EEAD4]">
                                  {locale === 'zh' ? `0${oIdx + 1} · 核心实绩` : `0${oIdx + 1} · Outcome`}
                                </span>
                                <p className="font-latin tabular-nums text-[20px] font-bold tracking-[-0.02em] metric-luminous leading-[1.2]">
                                  {outcome.metric}
                                </p>
                              </div>
                              <p className="text-[12.5px] text-white/60 group-hover:text-white/80 transition-colors leading-[1.65]">
                                {t(outcome.detail, locale)}
                              </p>
                            </SpotlightCard>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* Education & Verified Brand Roster Frosted Glass Split */}
        <div className="mt-10 pt-10 border-t border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-7 items-stretch">
          {/* Education Glass Card */}
          <SpotlightCard
            tone="mint"
            className="group lg:col-span-5 p-6 md:p-8 rounded-[22px] flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 min-w-0">
                  <div className="w-12 h-12 rounded-[12px] bg-white/95 p-1.5 flex items-center justify-center shrink-0">
                    <ResilientImage
                      src={EDUCATION.logo}
                      alt={t(EDUCATION.school, locale)}
                      fallbackTitle="NCU"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <p className="text-[11.5px] latin-meta text-white/55">{EDUCATION.period}</p>
                    <h3 className="font-display text-[19px] md:text-[20px] font-bold text-white leading-[1.35]">
                      {t(EDUCATION.school, locale)}
                    </h3>
                    <p className="text-[13.5px] text-white/60">{t(EDUCATION.degree, locale)}</p>
                  </div>
                </div>
                <span className="font-latin tabular-nums text-[12px] font-semibold text-[#5EEAD4] shrink-0 pt-0.5">
                  GPA 3.6
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/[0.08]">
              {EDUCATION.highlights.map((item) => (
                <div key={item.value} className="space-y-1.5">
                  <p className="font-latin tabular-nums text-[18px] font-bold tracking-[-0.02em] metric-luminous leading-[1.2]">
                    {item.value}
                  </p>
                  <p className="text-[12px] text-white/60 leading-[1.6]">
                    {t(item.label, locale)}
                  </p>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Verified Brand Roster Glass Card */}
          <SpotlightCard
            tone="mint"
            className="group lg:col-span-7 p-6 md:p-8 rounded-[22px] flex flex-col justify-between gap-6"
          >
            <div className="space-y-2">
              <p className="text-[11.5px] latin-meta tracking-[0.05em] text-[#5EEAD4]">
                {locale === 'zh'
                  ? 'Selected Brands · 历年服务与协同品牌矩阵'
                  : 'Selected Brands & Ecosystem Partners'}
              </p>
              <h3 className="font-display text-[19px] md:text-[21px] font-bold text-white leading-[1.35] tracking-[-0.015em]">
                {locale === 'zh'
                  ? '跨越消费科技、精密医疗与全球制造业'
                  : 'Across consumer tech, medical precision & global industry'}
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5 pt-6 border-t border-white/[0.08] items-center">
              {BRAND_ROSTER.map((brand) => (
                <div
                  key={brand.name}
                  className="h-12 px-3 rounded-[10px] bg-[#F4F4F5] hover:bg-white transition-all duration-150 hover:-translate-y-0.5 flex items-center justify-center"
                >
                  <ResilientImage
                    src={brand.logo}
                    alt={brand.name}
                    fallbackTitle={brand.name}
                    className="max-h-6 max-w-full object-contain opacity-90 hover:opacity-100 transition-opacity duration-150"
                  />
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
