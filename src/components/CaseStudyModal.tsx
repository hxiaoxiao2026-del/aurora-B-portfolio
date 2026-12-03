import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Expand, X } from 'lucide-react';
import { CASE_STUDIES } from '../data/portfolioData';
import type { CaseStudy, Locale } from '../types/portfolio';
import { getAdjacentCaseStudy, getAdjacentExhibitIndex, t } from '../utils/portfolioLogic';
import { HighlightText } from './HighlightText';
import { ResilientImage } from './ResilientImage';

interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  locale: Locale;
  onSelectCase: (nextCase: CaseStudy) => void;
  onClose: () => void;
}

export function CaseStudyModal({
  caseStudy,
  locale,
  onSelectCase,
  onClose,
}: CaseStudyModalProps) {
  const [zoomIndex, setZoomIndex] = useState<number | null>(null);
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setZoomIndex(null);
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [caseStudy?.id]);

  useEffect(() => {
    if (!caseStudy) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (zoomIndex !== null) {
          setZoomIndex(null);
        } else {
          onClose();
        }
      } else if (zoomIndex !== null && event.key === 'ArrowRight') {
        setZoomIndex((prev) =>
          prev === null ? null : getAdjacentExhibitIndex(prev, caseStudy.exhibits.length, 'next')
        );
      } else if (zoomIndex !== null && event.key === 'ArrowLeft') {
        setZoomIndex((prev) =>
          prev === null ? null : getAdjacentExhibitIndex(prev, caseStudy.exhibits.length, 'prev')
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [caseStudy, onClose, zoomIndex]);

  if (!caseStudy) return null;

  const activeExhibit = zoomIndex !== null ? caseStudy.exhibits[zoomIndex] : null;
  const prevCase = getAdjacentCaseStudy(CASE_STUDIES, caseStudy.id, 'prev');
  const nextCase = getAdjacentCaseStudy(CASE_STUDIES, caseStudy.id, 'next');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 bg-black/78 backdrop-blur-xl"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-panel-enter relative w-full max-w-4xl max-h-[92vh] bg-[#0D1017]/92 backdrop-blur-2xl backdrop-saturate-180 text-white/80 rounded-[24px] border border-white/[0.15] shadow-[inset_0_1px_0_rgba(255,255,255,0.20),0_32px_90px_-24px_rgba(0,0,0,0.92)] overflow-hidden flex flex-col">
        {/* Sticky Top Bar inside Modal */}
        <div className="px-6 md:px-8 py-4 border-b border-white/[0.08] flex items-center justify-between gap-4 bg-white/[0.025] backdrop-blur-xl shrink-0">
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-white/50 min-w-0">
            <span className="latin-meta font-semibold text-[#7DD3FC]">
              {caseStudy.index}
            </span>
            <span className="text-white/20" aria-hidden="true">
              |
            </span>
            <span className="font-medium text-white/75">{t(caseStudy.categoryLabel, locale)}</span>
            <span className="text-white/20" aria-hidden="true">
              |
            </span>
            <span className="latin-meta text-white/50">{caseStudy.year}</span>
            <span className="hidden sm:inline text-white/20" aria-hidden="true">
              |
            </span>
            <span className="hidden sm:inline truncate text-white/45">
              {t(caseStudy.scope, locale)}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={locale === 'zh' ? '关闭案例详情' : 'Close case study detail'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-white/65 hover:text-white hover:bg-white/10 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Executive Breakdown Body */}
        <div
          ref={scrollBodyRef}
          key={caseStudy.id}
          className="animate-panel-enter overflow-y-auto px-6 md:px-8 py-6 md:py-8 space-y-8"
        >
          <div className="space-y-3">
            <h2
              id="case-modal-title"
              className="font-display text-[22px] sm:text-[26px] md:text-[30px] font-bold text-white leading-[1.26] tracking-[-0.02em]"
            >
              {t(caseStudy.title, locale)}
            </h2>
            <p className="text-[14px] md:text-[15px] text-white/65 leading-[1.75]">
              {t(caseStudy.subtitle, locale)}
            </p>
          </div>

          {/* Visual + Key Quantitative Outcomes */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 items-stretch">
            <div className="md:col-span-7 rounded-[16px] overflow-hidden border border-white/[0.10] bg-[#04070D] flex items-center justify-center aspect-[16/10]">
              <ResilientImage
                src={caseStudy.image}
                alt={t(caseStudy.imageAlt, locale)}
                className={`w-full h-full object-center ${
                  caseStudy.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                }`}
                loading="eager"
              />
            </div>
            <div className="md:col-span-5 flex flex-col justify-between gap-4 p-5 md:p-6 rounded-[16px] bg-white/[0.04] backdrop-blur-xl border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
              <div className="space-y-1">
                <p className="text-[11.5px] font-medium tracking-[0.04em] text-[#7DD3FC]">
                  {locale === 'zh' ? '核心成果指标' : 'Primary Outcome'}
                </p>
                <p className="font-latin tabular-nums text-[26px] font-bold tracking-[-0.02em] leading-[1.18] metric-luminous-active metric-luminous">
                  {caseStudy.primaryMetric.value}
                </p>
                <p className="text-[12px] text-white/60 leading-[1.6]">
                  {t(caseStudy.primaryMetric.label, locale)}
                </p>
              </div>
              <div className="pt-4 border-t border-white/[0.08] space-y-1">
                <p className="text-[11.5px] font-medium tracking-[0.04em] text-white/50">
                  {locale === 'zh' ? '实证与规模' : 'Scale & Proof'}
                </p>
                <p className="font-latin tabular-nums text-[20px] font-bold tracking-[-0.015em] leading-[1.2] text-white">
                  {caseStudy.secondaryMetric.value}
                </p>
                <p className="text-[12px] text-white/60 leading-[1.6]">
                  {t(caseStudy.secondaryMetric.label, locale)}
                </p>
              </div>
              <div className="pt-4 border-t border-white/[0.08]">
                <p className="text-[11.5px] text-white/50 leading-[1.6]">
                  {t(caseStudy.deliverables, locale)}
                </p>
              </div>
            </div>
          </div>

          {/* 01. Challenge & Strategic Context */}
          <div className="space-y-3 pt-6 border-t border-white/[0.08]">
            <h3 className="text-[14px] font-semibold text-white">
              {locale === 'zh' ? '01. 背景洞察与核心命题' : '01. Strategic Context & Challenge'}
            </h3>
            <p className="text-[14px] md:text-[15px] text-white/75 leading-[1.82]">
              <HighlightText text={t(caseStudy.challenge, locale)} />
            </p>
          </div>

          {/* 02. Three-Tier Audience Translation */}
          <div className="space-y-4 pt-6 border-t border-white/[0.08]">
            <h3 className="text-[14px] font-semibold text-white">
              {locale === 'zh'
                ? '02. 三端受众价值转译（大众 / 行业 / 技术实证）'
                : '02. Three-Tier Audience Translation'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-[14px] bg-white/[0.035] border border-white/[0.09] space-y-2">
                <p className="text-[12px] font-semibold text-[#7DD3FC]">
                  {locale === 'zh' ? '公众感知 · Public' : 'Public Perception'}
                </p>
                <p className="text-[13px] text-white/70 leading-[1.75]">
                  <HighlightText text={t(caseStudy.audienceTranslation.public, locale)} />
                </p>
              </div>
              <div className="p-4 rounded-[14px] bg-white/[0.035] border border-white/[0.09] space-y-2">
                <p className="text-[12px] font-semibold text-[#C4B5FD]">
                  {locale === 'zh' ? '商业与行业价值 · B2B' : 'Commercial & Channel Value'}
                </p>
                <p className="text-[13px] text-white/70 leading-[1.75]">
                  <HighlightText text={t(caseStudy.audienceTranslation.business, locale)} />
                </p>
              </div>
              <div className="p-4 rounded-[14px] bg-white/[0.035] border border-white/[0.09] space-y-2">
                <p className="text-[12px] font-semibold text-[#5EEAD4]">
                  {locale === 'zh' ? '专业技术实证 · Technical' : 'Technical Verification'}
                </p>
                <p className="text-[13px] text-white/70 leading-[1.75]">
                  <HighlightText text={t(caseStudy.audienceTranslation.technical, locale)} />
                </p>
              </div>
            </div>
          </div>

          {/* 03. Full-Chain Execution & 04. Post-Mortem */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-white/[0.08]">
            <div className="space-y-4">
              <h3 className="text-[14px] font-semibold text-white">
                {locale === 'zh' ? '03. 全链路协同与节奏执行' : '03. Full-Chain Execution & Orchestration'}
              </h3>
              <ul className="space-y-3 text-[13.5px] md:text-[14px] text-white/70 leading-[1.8]">
                {caseStudy.execution.map((point, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="latin-meta text-[12px] text-white/40 mt-1 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>
                      <HighlightText text={t(point, locale)} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-[14px] font-semibold text-white">
                {locale === 'zh' ? '04. 量化复盘与方法沉淀' : '04. Post-Mortem & Playbook Takeaways'}
              </h3>
              <ul className="space-y-3 text-[13.5px] md:text-[14px] text-white/70 leading-[1.8]">
                {caseStudy.postMortem.map((point, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="latin-meta text-[12px] text-[#7DD3FC] mt-1 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>
                      <HighlightText text={t(point, locale)} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 05. On-Demand Visual Exhibits */}
          {caseStudy.exhibits.length > 0 && (
            <div className="space-y-4 pt-6 border-t border-white/[0.08]">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[14px] font-semibold text-white">
                  {locale === 'zh'
                    ? '05. 实景物料与方案原图（按需加载 · 点击放大）'
                    : '05. Verified Visual Exhibits & Strategy Slides (Click to Zoom)'}
                </h3>
                <span className="text-[12px] latin-meta text-white/50">
                  {caseStudy.exhibits.length} {locale === 'zh' ? '项实绩原图' : 'exhibits'}
                </span>
              </div>

              <div
                data-testid="modal-exhibits-grid"
                className={`grid grid-cols-1 gap-4 ${
                  caseStudy.exhibits.length === 4 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
                }`}
              >
                {caseStudy.exhibits.map((exhibit, idx) => (
                  <button
                    key={exhibit.src}
                    type="button"
                    onClick={() => setZoomIndex(idx)}
                    aria-label={
                      locale === 'zh'
                        ? `放大查看原图：${exhibit.caption.zh}`
                        : `Zoom exhibit: ${exhibit.caption.en}`
                    }
                    className="group text-left rounded-[16px] p-2.5 border border-white/[0.09] hover:border-[#7DD3FC]/35 bg-white/[0.03] hover:bg-white/[0.05] transition-all duration-150 flex flex-col"
                  >
                    <div className="relative aspect-[16/10] w-full rounded-[10px] overflow-hidden bg-[#06080D]">
                      <ResilientImage
                        src={exhibit.src}
                        alt={t(exhibit.caption, locale)}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-2 right-2 inline-flex items-center justify-center w-7 h-7 rounded-full bg-black/72 backdrop-blur-md text-white group-hover:bg-white group-hover:text-[#09090B] transition-colors"
                      >
                        <Expand className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <div className="px-1.5 pt-3 pb-1 space-y-1">
                      <p className="text-[11px] latin-meta text-[#7DD3FC]">
                        {t(exhibit.tag, locale)}
                      </p>
                      <p className="text-[12px] text-white/70 leading-[1.6] line-clamp-2">
                        {t(exhibit.caption, locale)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer with Original Archive Link & Seamless Prev/Next Case Deck Navigation */}
        <div className="px-6 md:px-8 py-4 border-t border-white/[0.08] bg-[#090B10]/90 backdrop-blur-xl flex flex-wrap items-center justify-between gap-3 shrink-0">
          <a
            href={caseStudy.archiveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#7DD3FC] hover:text-white underline underline-offset-4 transition-colors"
          >
            <span>
              {locale === 'zh'
                ? '访问原作品集完整素材归档'
                : 'View original asset archive'}
            </span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>

          <div className="flex items-center gap-2 ml-auto">
            {prevCase && (
              <button
                type="button"
                onClick={() => onSelectCase(prevCase)}
                aria-label={locale === 'zh' ? `上一篇案例：${prevCase.title.zh}` : `Previous case: ${prevCase.title.en}`}
                className="melt-glass-bar inline-flex items-center justify-center gap-1 h-9 px-3.5 text-[12px] leading-none font-medium text-white/85 hover:text-white hover:border-white/25 rounded-full transition-colors whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{locale === 'zh' ? '上一篇' : 'Prev'}</span>
              </button>
            )}
            {nextCase && (
              <button
                type="button"
                onClick={() => onSelectCase(nextCase)}
                aria-label={locale === 'zh' ? `下一篇案例：${nextCase.title.zh}` : `Next case: ${nextCase.title.en}`}
                className="melt-glass-bar inline-flex items-center justify-center gap-1 h-9 px-3.5 text-[12px] leading-none font-medium text-white/85 hover:text-white hover:border-white/25 rounded-full transition-colors whitespace-nowrap shrink-0"
              >
                <span>{locale === 'zh' ? '下一篇' : 'Next'}</span>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center h-9 px-5 text-[12.5px] leading-none font-semibold text-[#09090B] bg-white hover:bg-[#E0F2FE] rounded-full transition-colors whitespace-nowrap shrink-0"
            >
              {locale === 'zh' ? '返回列表' : 'Close'}
            </button>
          </div>
        </div>
      </div>

      {/* Full-View Exhibit Lightbox */}
      {activeExhibit && zoomIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={locale === 'zh' ? '原图放大预览' : 'Exhibit full preview'}
          data-testid="exhibit-lightbox"
          className="fixed inset-0 z-[60] bg-[#050507]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 md:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) setZoomIndex(null);
          }}
        >
          <div className="w-full max-w-5xl flex items-center justify-between gap-4 pb-4 text-white">
            <p className="text-[12px] latin-meta text-white/60">
              {zoomIndex + 1} / {caseStudy.exhibits.length} · {t(activeExhibit.tag, locale)}
            </p>
            <button
              type="button"
              onClick={() => setZoomIndex(null)}
              aria-label={locale === 'zh' ? '关闭原图预览' : 'Close exhibit preview'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative w-full max-w-5xl flex items-center justify-center">
            <img
              src={activeExhibit.src}
              alt={t(activeExhibit.caption, locale)}
              className="max-h-[72vh] max-w-full object-contain rounded-[14px] border border-white/15 bg-[#09090B]"
            />
          </div>

          <div className="w-full max-w-5xl pt-4 flex flex-wrap items-center justify-between gap-4 text-white">
            <p className="text-[14px] text-white/80 max-w-2xl leading-[1.7]">
              {t(activeExhibit.caption, locale)}
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setZoomIndex(
                    getAdjacentExhibitIndex(zoomIndex, caseStudy.exhibits.length, 'prev')
                  )
                }
                aria-label={locale === 'zh' ? '上一张原图' : 'Previous exhibit'}
                className="inline-flex items-center justify-center gap-1 h-9 px-4 text-[12px] leading-none font-medium bg-white/10 hover:bg-white/20 rounded-full transition-colors"
              >
                <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{locale === 'zh' ? '上一张' : 'Prev'}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setZoomIndex(
                    getAdjacentExhibitIndex(zoomIndex, caseStudy.exhibits.length, 'next')
                  )
                }
                aria-label={locale === 'zh' ? '下一张原图' : 'Next exhibit'}
                className="inline-flex items-center justify-center gap-1 h-9 px-4 text-[12px] leading-none font-medium bg-white/10 hover:bg-white/20 rounded-full transition-colors"
              >
                <span>{locale === 'zh' ? '下一张' : 'Next'}</span>
                <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
