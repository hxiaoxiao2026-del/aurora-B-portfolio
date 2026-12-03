import { useState } from 'react';
import { GLOBAL_LAUNCH_PILLARS, NARRATIVE_SCENARIOS } from '../data/portfolioData';
import type { AudienceTierId, Locale, NarrativeScenarioId } from '../types/portfolio';
import { getAudienceLayer, t } from '../utils/portfolioLogic';
import { FluidColorCard } from './FluidColorCard';
import { HighlightText } from './HighlightText';
import { SpotlightCard } from './SpotlightCard';

interface NarrativeMatrixSectionProps {
  locale: Locale;
}

export function NarrativeMatrixSection({ locale }: NarrativeMatrixSectionProps) {
  const [scenarioId, setScenarioId] = useState<NarrativeScenarioId>('embodied_ai');
  const [tierId, setTierId] = useState<AudienceTierId>('public');

  const { scenario, layer } = getAudienceLayer(NARRATIVE_SCENARIOS, scenarioId, tierId);

  return (
    <section id="narrative" className="scroll-mt-16 py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        {/* Chapter 02 Sculpted Folder-Tab Backplate (Prism Liquid Marble) + Frosted Glass Header */}
        <FluidColorCard
          tone="iris"
          variant="chapter"
          tabIndex="02"
          tabLabel={locale === 'zh' ? '三端转译' : 'Narrative Matrix'}
          className="mb-10"
          innerClassName="p-6 sm:p-8 md:p-10 space-y-6"
        >
          <div className="space-y-3.5 max-w-2xl">
            <p className="text-[12px] latin-meta text-[#DDD6FE]">
              {locale === 'zh' ? 'Technical Narrative Architecture · 复杂技术三端转译框架' : 'Technical Narrative Architecture'}
            </p>
            <h2 className="font-display text-[26px] md:text-[34px] lg:text-[36px] font-bold leading-[1.24] tracking-[-0.025em] text-white">
              {locale === 'zh'
                ? '同一项底层技术，精准对话大众、行业与开发者'
                : 'One underlying breakthrough, calibrated for three audiences'}
            </h2>
            <p className="text-[14px] md:text-[15px] text-white/75 leading-[1.78]">
              {locale === 'zh'
                ? '技术品牌营销的核心壁垒在于「转译精度」：既不因过度简化而失真，也不因堆砌术语而失去传播力。切换下方场景，对比已验证硬件打法与具身大模型迁移推演。'
                : 'Great tech brand marketing hinges on translation precision—never distorting engineering truth, yet never burying value in jargon. Compare my proven hardware track record against an embodied AI launch blueprint.'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={locale === 'zh' ? '切换技术叙事场景' : 'Switch technical narrative scenario'}
            className="melt-glass-bar inline-flex flex-col sm:flex-row sm:items-center gap-1 p-1 rounded-[16px] sm:rounded-full max-w-full"
          >
            {NARRATIVE_SCENARIOS.map((item) => {
              const active = item.id === scenarioId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setScenarioId(item.id)}
                  className={`inline-flex items-center justify-center h-9 px-4 text-[12px] leading-none font-medium rounded-[10px] sm:rounded-full transition-all duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#0B0B0B] shadow-sm'
                      : 'text-white/75 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  {t(item.label, locale)}
                </button>
              );
            })}
          </div>
        </FluidColorCard>

        {/* Scenario Context Header */}
        <div className="py-7 border-b border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline">
          <h3 className="lg:col-span-7 font-display text-[18px] md:text-[20px] font-semibold text-white leading-[1.4] tracking-[-0.015em]">
            {t(scenario.contextTitle, locale)}
          </h3>
          <p className="lg:col-span-5 text-[14px] text-white/65 leading-[1.75]">
            {t(scenario.contextSummary, locale)}
          </p>
        </div>

        {/* Interactive 3-Tier Frosted Glass Matrix */}
        <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
          {/* Left Rail: 3 Audience Tier Glass Selectors */}
          <div
            role="tablist"
            aria-label={locale === 'zh' ? '选择受众层级' : 'Select target audience tier'}
            className="lg:col-span-4 flex flex-col gap-4"
          >
            {scenario.layers.map((item) => {
              const active = item.id === layer.id;
              return (
                <SpotlightCard
                  as="button"
                  tone="iris"
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  active={active}
                  onClick={() => setTierId(item.id)}
                  className="group w-full text-left p-6 rounded-[22px]"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-[12px] latin-meta font-semibold ${
                        active ? 'text-[#C4B5FD]' : 'text-white/45 group-hover:text-[#C4B5FD]'
                      }`}
                    >
                      {item.code}
                    </span>
                    <span
                      className={`text-[12px] latin-meta transition-colors duration-200 ${
                        active ? 'text-[#DDD6FE]' : 'text-white/45 group-hover:text-white/75'
                      }`}
                    >
                      {item.id === 'public'
                        ? 'To C / Public'
                        : item.id === 'business'
                          ? 'To B / Industry'
                          : 'To D / Technical'}
                    </span>
                  </div>
                  <p
                    className={`font-display text-[16px] font-semibold leading-[1.4] transition-colors duration-200 ${
                      active ? 'text-white' : 'text-white/85 group-hover:text-white'
                    }`}
                  >
                    {t(item.title, locale)}
                  </p>
                  <p className="mt-2 text-[13px] text-white/55 group-hover:text-white/70 transition-colors duration-200 leading-[1.65]">
                    {t(item.role, locale)}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>

          {/* Right Panel: Frosted Glass Narrative Breakdown (no nested box-in-box clutter) */}
          <SpotlightCard
            tone="iris"
            interactive={false}
            role="tabpanel"
            data-testid="narrative-detail-panel"
            className="lg:col-span-8 p-6 md:p-9 rounded-[22px] min-h-[416px] flex flex-col justify-between"
          >
            <div key={`${scenario.id}-${layer.id}`} className="animate-panel-enter space-y-7">
              {/* Focal Core Narrative Pull-Quote Zone */}
              <div className="pb-6 border-b border-white/[0.08] space-y-2.5">
                <p className="text-[12px] font-medium tracking-[0.03em] text-[#C4B5FD]">
                  {locale === 'zh' ? '核心主张示例 · Core Claim' : 'Core Narrative Claim'}
                </p>
                <p className="font-display melt-claim-gradient text-[22px] sm:text-[26px] md:text-[29px] font-bold leading-[1.35] tracking-[-0.02em] text-balance">
                  {t(layer.headlineSample, locale)}
                </p>
              </div>

              {/* Two Equal-Width Columns: Core Question & Proof Mechanism */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div className="space-y-2">
                  <p className="text-[12px] font-medium tracking-[0.02em] text-white/50">
                    {locale === 'zh' ? '受众核心追问 · Core Question' : 'Audience Core Question'}
                  </p>
                  <p className="text-[14px] text-white/88 leading-[1.78]">
                    {t(layer.coreQuestion, locale)}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-[12px] font-medium tracking-[0.02em] text-[#C4B5FD]">
                    {locale === 'zh' ? '可信证据机制 · Proof Mechanism' : 'Proof Mechanism'}
                  </p>
                  <p className="text-[14px] text-white/88 leading-[1.78]">
                    <HighlightText text={t(layer.proofMechanism, locale)} />
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-white/[0.08] space-y-2">
                <p className="text-[12px] font-medium tracking-[0.02em] text-white/50">
                  {locale === 'zh' ? '转译策略与创意落点 · Translation Strategy' : 'Translation Strategy & Creative Angle'}
                </p>
                <p className="text-[14px] md:text-[15px] text-white/75 leading-[1.82]">
                  <HighlightText text={t(layer.narrativeStrategy, locale)} />
                </p>
              </div>

              <div className="pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-[12px] font-medium tracking-[0.02em] text-white/45 shrink-0">
                  {locale === 'zh' ? '核心触点组合 · Channel Mix' : 'Channel & Touchpoint Mix'}
                </span>
                <span className="text-[13px] md:text-[13.5px] font-medium text-[#DDD6FE] leading-[1.6] sm:text-right">
                  {t(layer.channelMix, locale)}
                </span>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Global Multi-Region Launch Rhythm Strip */}
        <div
          data-testid="global-launch-pillars"
          className="mt-12 pt-12 border-t border-white/[0.08] space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-[12px] latin-meta text-[#C4B5FD]">
                {locale === 'zh'
                  ? 'Global Launch Architecture · 多区域全球发布协同机制'
                  : 'Global Launch Architecture · Multi-Region Orchestration'}
              </p>
              <h3 className="font-display text-[20px] md:text-[24px] font-bold text-white leading-[1.35] tracking-[-0.015em]">
                {locale === 'zh'
                  ? '兼顾时区、语言与文化差异，确保全球品牌主张与技术真实性高度一致'
                  : 'Synchronized across timezones, languages, and cultures without diluting engineering truth'}
              </h3>
            </div>
            <p className="text-[13px] text-white/55 md:text-right shrink-0">
              {locale === 'zh'
                ? '国内 + Global 同步统筹 · 线上线下触点闭环'
                : 'China + Global Sync · Online-to-Offline Loop'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {GLOBAL_LAUNCH_PILLARS.map((pillar) => (
              <SpotlightCard
                as="article"
                tone="iris"
                key={pillar.index}
                className="group p-6 rounded-[20px] flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[11.5px] latin-meta">
                    <span className="text-[15px] font-bold metric-luminous">{pillar.index}</span>
                    <span className="text-white/45 group-hover:text-[#C4B5FD] transition-colors duration-200">
                      {t(pillar.tag, locale)}
                    </span>
                  </div>
                  <h4 className="font-display text-[16.5px] font-bold text-white leading-[1.4]">
                    {t(pillar.title, locale)}
                  </h4>
                  <p className="text-[13px] text-white/65 leading-[1.75]">
                    <HighlightText text={t(pillar.description, locale)} />
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
