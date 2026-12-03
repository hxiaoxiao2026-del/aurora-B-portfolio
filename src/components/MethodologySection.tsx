import { useState } from 'react';
import { Check } from 'lucide-react';
import { AI_WORKFLOW_ITEMS, METHODOLOGY_STAGES } from '../data/portfolioData';
import type { Locale } from '../types/portfolio';
import { t } from '../utils/portfolioLogic';
import { FluidColorCard } from './FluidColorCard';
import { HighlightText } from './HighlightText';
import { SpotlightCard } from './SpotlightCard';

interface MethodologySectionProps {
  locale: Locale;
}

export function MethodologySection({ locale }: MethodologySectionProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeStage = METHODOLOGY_STAGES[activeIndex] ?? METHODOLOGY_STAGES[0];

  return (
    <section id="methodology" className="scroll-mt-16 py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        {/* Chapter 04 Sculpted Folder-Tab Backplate (Rose Quartz Marble) + Frosted Glass Header */}
        <FluidColorCard
          tone="peach"
          variant="chapter"
          tabIndex="04"
          tabLabel={locale === 'zh' ? '操盘体系' : 'Operating System'}
          className="mb-10 md:mb-12"
          innerClassName="p-6 sm:p-8 md:p-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3.5">
              <p className="text-[12px] latin-meta text-[#FECDD3]">
                {locale === 'zh' ? 'Operating System & AI Workflow · 全链路操盘体系与 AI 工作流' : 'Operating System & AI Workflow'}
              </p>
              <h2 className="font-display text-[26px] md:text-[34px] lg:text-[36px] font-bold leading-[1.24] tracking-[-0.025em] text-white">
                {locale === 'zh' ? (
                  <>
                    可复制的重大项目闭环，
                    <br className="hidden sm:inline" />
                    叠加 AI 原生提效
                  </>
                ) : (
                  'A repeatable launch system, amplified by AI-native workflows'
                )}
              </h2>
              <p className="text-[14px] md:text-[15px] text-white/75 leading-[1.78] max-w-2xl">
                {locale === 'zh'
                  ? '重大发布战役的成功不靠单点灵感，而靠从洞察建模、创意转译、多方排期风控到复盘沉淀的标准化系统。点击下方阶段切换查看交付物。'
                  : 'Flagship launches succeed through repeatable discipline—from market modeling and creative translation to cross-team delivery and structured post-mortems. Select any phase below to inspect deliverables.'}
              </p>
            </div>

            <p className="text-[12px] latin-meta text-white/65 shrink-0">
              {locale === 'zh'
                ? 'Phase 01 — 04 · 点击切换阶段详情'
                : 'Phase 01 — 04 · Interactive Playbook'}
            </p>
          </div>
        </FluidColorCard>

        {/* Interactive 4-Phase Frosted Glass Selector Rail */}
        <div
          role="tablist"
          aria-label={locale === 'zh' ? '切换全链路操盘阶段' : 'Select operating system phase'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5"
        >
          {METHODOLOGY_STAGES.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <SpotlightCard
                as="button"
                tone="peach"
                key={stage.index}
                type="button"
                role="tab"
                aria-selected={isActive}
                active={isActive}
                onClick={() => setActiveIndex(idx)}
                className="group w-full text-left p-6 rounded-[22px] flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[12px] latin-meta font-semibold ${
                        isActive ? 'text-[#FDA4AF]' : 'text-white/50 group-hover:text-[#FDA4AF]'
                      }`}
                    >
                      PHASE {stage.index}
                    </span>
                    {isActive && (
                      <span className="font-latin text-[10.5px] font-semibold tracking-[0.06em] text-[#F9A8D4]">
                        {locale === 'zh' ? '当前展开' : 'ACTIVE'}
                      </span>
                    )}
                  </div>
                  <h3
                    className={`font-display text-[17px] font-bold leading-[1.38] transition-colors duration-200 ${
                      isActive ? 'text-white' : 'text-white/85 group-hover:text-white'
                    }`}
                  >
                    {t(stage.title, locale)}
                  </h3>
                  <p className="text-[12px] latin-meta text-white/45 group-hover:text-white/65 transition-colors duration-200 leading-[1.5]">
                    {t(stage.subtitle, locale)}
                  </p>
                </div>

                {/* Luminous Rose-Quartz Phase Progress Accent Bar */}
                <div className="h-[2px] w-full rounded-full bg-white/[0.08] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-200 ${
                      isActive
                        ? 'w-full bg-gradient-to-r from-[#FB7185] via-[#F472B6] to-[#E879F9]'
                        : 'w-0 group-hover:w-1/3 bg-[#FDA4AF]/70'
                    }`}
                  />
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Active Phase Frosted Glass Spotlight Panel */}
        <SpotlightCard
          tone="peach"
          interactive={false}
          role="tabpanel"
          data-testid="methodology-phase-panel"
          className="mt-6 p-6 md:p-8 rounded-[22px] min-h-[260px]"
        >
          <div
            key={activeStage.index}
            className="animate-panel-enter grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-[12px] latin-meta">
                <span className="font-semibold text-[#FDA4AF]">
                  Phase {activeStage.index}
                </span>
                <span className="text-white/20" aria-hidden="true">
                  |
                </span>
                <span className="text-white/60">{t(activeStage.subtitle, locale)}</span>
              </div>

              <h3 className="font-display text-[22px] md:text-[26px] font-bold text-white leading-[1.35] tracking-[-0.02em]">
                {t(activeStage.title, locale)}
              </h3>

              <p className="text-[14px] md:text-[15px] text-white/72 leading-[1.85] max-w-[60ch]">
                <HighlightText text={t(activeStage.description, locale)} />
              </p>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <p className="text-[12px] font-medium tracking-[0.02em] text-white/50">
                {locale === 'zh' ? '阶段核心交付与产出 · Key Deliverables' : 'Stage Key Deliverables'}
              </p>
              <ul className="space-y-3">
                {activeStage.outputs.map((output, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 p-4 rounded-[14px] bg-white/[0.04] backdrop-blur-xl border border-white/[0.09] hover:border-[#FDA4AF]/35 transition-colors duration-150"
                  >
                    <span
                      className="mt-0.5 w-5 h-5 rounded-full bg-[#F43F5E]/18 border border-[#FDA4AF]/40 flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <Check className="w-3 h-3 text-[#FDA4AF]" />
                    </span>
                    <span className="text-[14px] font-medium text-white/90 leading-[1.6]">
                      {t(output, locale)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SpotlightCard>

        {/* AI-Native Workflow Ambient Fluid Glass Panel */}
        <FluidColorCard
          tone="peach"
          variant="panel"
          className="mt-8"
          innerClassName="p-6 md:p-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
            <div className="space-y-2">
              <p className="text-[12px] latin-meta text-[#F9A8D4]">
                {locale === 'zh' ? 'AI-Native Workflow · AI 原生工作流实践' : 'AI-Native Creative Workflow'}
              </p>
              <h3 className="font-display text-[19px] md:text-[21px] font-bold text-white leading-[1.38] tracking-[-0.015em]">
                {locale === 'zh'
                  ? '深度使用前沿大模型工具链，加速策略研判、视觉预演与原型沟通'
                  : 'Hands-on fluency with frontier foundation models across research, visuals & prototyping'}
              </h3>
            </div>
            <p className="text-[12px] latin-meta text-[#FDA4AF] shrink-0">
              ChatGPT · Gemini · Codex · Visual/Video Gen
            </p>
          </div>

          <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            {AI_WORKFLOW_ITEMS.map((item) => (
              <SpotlightCard
                tone="peach"
                key={item.name}
                className="group p-6 rounded-[18px] space-y-2.5"
              >
                <h4 className="font-latin text-[15.5px] font-bold tracking-[-0.01em] leading-[1.4] metric-luminous">
                  {item.name}
                </h4>
                <p className="text-[13.5px] text-white/65 leading-[1.75]">
                  <HighlightText text={t(item.role, locale)} />
                </p>
              </SpotlightCard>
            ))}
          </div>
        </FluidColorCard>
      </div>
    </section>
  );
}
