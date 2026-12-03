import { useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { getFluidTheme, type FluidSectionTone } from '../utils/fluidThemes';
import { FLUID_TEXTURE_PRESETS } from '../utils/fluidTextures';
import { buildBottomCenterTabPath, buildTopTabPath } from '../utils/folderTabGeometry';
import { FluidTextureCanvas } from './FluidTextureCanvas';

interface FluidColorCardProps {
  tone: FluidSectionTone;
  /**
   * - `frame`: MeltKit showcase frame with live flowing silk ribbon bezel + optional sculpted bottom-center tab
   * - `chapter`: Architectural top-left folder-tab backplate with live silk/marble texture + curved specular rim + frosted glass typography layer
   * - `panel`: Exposed flowing fluid frame with frosted glass inner panel for secondary callouts
   */
  variant?: 'frame' | 'chapter' | 'panel';
  /** Short chapter index shown in the sculpted top-left folder tab (e.g. "01") */
  tabIndex?: string;
  /** Short chapter label shown in the sculpted top-left folder tab (e.g. "核心战役") */
  tabLabel?: string;
  /** Optional MeltKit-style signature text inside a sculpted bottom-center tab (for `frame` variant) */
  bottomTabLabel?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}

interface MeasuredBox {
  width: number;
  height: number;
}

/**
 * MeltKit-inspired real-time flowing Silk Ribbon & Liquid Marble backplate card.
 * Features mathematically smooth folder-tab & concave-fillet arc borders, crisp 1px
 * optical specular highlights, live translucent color bleed, and a dedicated frosted
 * glassmorphism layer behind card typography for effortless legibility.
 */
export function FluidColorCard({
  tone,
  variant = 'chapter',
  tabIndex,
  tabLabel,
  bottomTabLabel,
  className = '',
  innerClassName = '',
  children,
}: FluidColorCardProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [box, setBox] = useState<MeasuredBox>({ width: 0, height: 0 });

  const theme = getFluidTheme(tone);
  const preset = FLUID_TEXTURE_PRESETS[tone];

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      if (w > 0 && h > 0) {
        setBox((prev) => (prev.width === w && prev.height === h ? prev : { width: w, height: h }));
      }
    };

    measure();

    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const hasMeasured = box.width > 80 && box.height > 60;
  const clipId = `fluid-clip-${uid}`;
  const rimGradId = `fluid-rim-${uid}`;
  const glowGradId = `fluid-glow-${uid}`;

  // ---------------------------------------------------------------------------
  // VARIANT 1: `chapter` — Sculpted Top-Left Folder-Tab Backplate + Frosted Glass Pane
  // ---------------------------------------------------------------------------
  if (variant === 'chapter') {
    const isNarrow = box.width > 0 && box.width < 560;
    const tabHeight = isNarrow ? 40 : 44;
    const computedTabWidth = isNarrow
      ? Math.min(220, Math.max(170, box.width * 0.56))
      : Math.min(268, Math.max(200, (tabLabel?.length ?? 6) * 15 + 124));

    const outerPath = hasMeasured
      ? buildTopTabPath({
          width: box.width,
          height: box.height,
          tabWidth: computedTabWidth,
          tabHeight,
          outerRadius: 26,
          tabRadius: 18,
          filletRadius: 24,
          inset: 0,
        })
      : '';

    const strokePath = hasMeasured
      ? buildTopTabPath({
          width: box.width,
          height: box.height,
          tabWidth: computedTabWidth,
          tabHeight,
          outerRadius: 25.5,
          tabRadius: 17.5,
          filletRadius: 24,
          inset: 0.75,
        })
      : '';

    return (
      <div
        ref={containerRef}
        data-fluid-tone={tone}
        data-fluid-shape="folder-tab"
        className={`relative ${className}`}
        style={{
          filter: 'drop-shadow(0 28px 54px rgba(0, 0, 0, 0.72))',
        }}
      >
        {/* SVG ClipPath & Specular Rim Definitions */}
        {hasMeasured && (
          <svg
            aria-hidden="true"
            width={box.width}
            height={box.height}
            viewBox={`0 0 ${box.width} ${box.height}`}
            className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
            style={{ zIndex: 25 }}
          >
            <defs>
              <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
                <path d={outerPath} />
              </clipPath>
              <linearGradient id={rimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
                <stop offset="22%" stopColor={preset.rimHighlight} stopOpacity="0.68" />
                <stop offset="56%" stopColor="#FFFFFF" stopOpacity="0.26" />
                <stop offset="100%" stopColor={preset.rimHighlight} stopOpacity="0.38" />
              </linearGradient>
              <linearGradient id={glowGradId} x1="0%" y1="0%" x2="55%" y2="22%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                <stop offset="38%" stopColor="#FFFFFF" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Primary crisp 1px machined-crystal hairline perimeter */}
            <path
              d={strokePath}
              fill="none"
              stroke={`url(#${rimGradId})`}
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
            />
            {/* Secondary top-left optical specular catch */}
            <path
              d={strokePath}
              fill="none"
              stroke={`url(#${glowGradId})`}
              strokeWidth="1"
              opacity="0.9"
            />
          </svg>
        )}

        {/* Sculpted Clipped Real-Time Silk / Marble Backplate */}
        <div
          className={`melt-fluid-surface ${theme.meshClass} absolute inset-0 overflow-hidden ${
            hasMeasured ? '' : 'rounded-[26px]'
          }`}
          style={hasMeasured ? { clipPath: `url(#${clipId})` } : undefined}
          aria-hidden="true"
        >
          <FluidTextureCanvas tone={tone} className="w-full h-full" />
          {/* Slow glossy specular silk sheen sweep */}
          <div className="melt-silk-sheen" />
          {/* Delicate fine-art organic grain */}
          <div className="melt-fluid-grain" />
        </div>

        {/* Sculpted Top-Left Folder-Tab Ear Label (clean unboxed typography resting directly on the live silk/marble tab) */}
        <div
          className="relative z-20 flex items-center"
          style={{ height: `${tabHeight}px`, paddingLeft: '22px', paddingTop: '4px' }}
        >
          <div className="inline-flex items-center gap-2.5 [text-shadow:0_1px_12px_rgba(0,0,0,0.55)]">
            {tabIndex && (
              <span className="font-latin tabular-nums text-[12px] font-bold tracking-[0.08em] text-white/95">
                {tabIndex}
              </span>
            )}
            {tabIndex && tabLabel && (
              <span className="w-px h-3 bg-white/45" aria-hidden="true" />
            )}
            {tabLabel && (
              <span className="text-[12.5px] font-semibold tracking-[0.04em] text-white whitespace-nowrap">
                {tabLabel}
              </span>
            )}
          </div>
        </div>

        {/* Main Card Body: Exposed Flowing Silk/Marble Rim + Dedicated Frosted Glass Typography Plane */}
        <div className="relative z-10 px-3 pb-3 pt-2 sm:px-4 sm:pb-4 sm:pt-3">
          <div
            className={`melt-frosted-text-pane relative rounded-[20px] overflow-hidden ${innerClassName}`}
          >
            {children}
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // VARIANT 2: `frame` — MeltKit Showcase Window (Optional Sculpted Bottom-Center Tab)
  // ---------------------------------------------------------------------------
  if (variant === 'frame') {
    const hasBottomTab = Boolean(bottomTabLabel);
    const tabHeight = 36;
    const isNarrow = box.width > 0 && box.width < 560;
    const tabWidth = isNarrow ? 200 : 256;

    const outerPath =
      hasMeasured && hasBottomTab
        ? buildBottomCenterTabPath({
            width: box.width,
            height: box.height,
            tabWidth,
            tabHeight,
            outerRadius: 28,
            tabRadius: 15,
            filletRadius: 22,
            inset: 0,
          })
        : '';

    const strokePath =
      hasMeasured && hasBottomTab
        ? buildBottomCenterTabPath({
            width: box.width,
            height: box.height,
            tabWidth,
            tabHeight,
            outerRadius: 27.5,
            tabRadius: 14.5,
            filletRadius: 22,
            inset: 0.75,
          })
        : '';

    return (
      <div
        ref={containerRef}
        data-fluid-tone={tone}
        data-fluid-shape={hasBottomTab ? 'bottom-tab-frame' : 'arc-frame'}
        className={`relative ${className}`}
        style={{
          filter: 'drop-shadow(0 32px 68px rgba(0, 0, 0, 0.82))',
        }}
      >
        {/* Sculpted SVG Specular Rim + ClipPath for Bottom-Center Tab */}
        {hasMeasured && hasBottomTab && (
          <svg
            aria-hidden="true"
            width={box.width}
            height={box.height}
            viewBox={`0 0 ${box.width} ${box.height}`}
            className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
            style={{ zIndex: 25 }}
          >
            <defs>
              <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
                <path d={outerPath} />
              </clipPath>
              <linearGradient id={rimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.78" />
                <stop offset="30%" stopColor={preset.rimHighlight} stopOpacity="0.58" />
                <stop offset="68%" stopColor="#FFFFFF" stopOpacity="0.22" />
                <stop offset="100%" stopColor={preset.rimHighlight} stopOpacity="0.46" />
              </linearGradient>
            </defs>
            <path
              d={strokePath}
              fill="none"
              stroke={`url(#${rimGradId})`}
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        )}

        {/* Flowing Live Silk Ribbon Backplate */}
        <div
          className={`melt-fluid-surface ${theme.meshClass} absolute inset-0 overflow-hidden ${
            hasMeasured && hasBottomTab
              ? ''
              : 'rounded-[28px] border border-white/[0.26] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]'
          }`}
          style={hasMeasured && hasBottomTab ? { clipPath: `url(#${clipId})` } : undefined}
          aria-hidden="true"
        >
          <FluidTextureCanvas tone={tone} className="w-full h-full" />
          <div className="melt-silk-sheen" />
          <div className="melt-fluid-grain" />
        </div>

        {/* Inner Optical Frosted Glass Stage */}
        <div
          className={`relative z-10 p-2.5 sm:p-3.5 ${
            hasBottomTab ? 'pb-[46px] sm:pb-[50px]' : ''
          }`}
        >
          <div
            className={`relative rounded-[20px] overflow-hidden bg-[#0A0C12]/74 backdrop-blur-2xl backdrop-saturate-180 border border-white/[0.20] shadow-[inset_0_1px_0_rgba(255,255,255,0.26),0_12px_36px_-18px_rgba(0,0,0,0.7)] ${innerClassName}`}
          >
            {children}
          </div>
        </div>

        {/* Sculpted MeltKit-Style Bottom-Center Signature Tab */}
        {hasBottomTab && (
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-center justify-center"
            style={{ height: `${tabHeight}px` }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A0C12]/42 backdrop-blur-md border border-white/[0.22] text-[11.5px] font-medium tracking-[0.04em] text-white/95 whitespace-nowrap">
              {bottomTabLabel}
            </span>
          </div>
        )}
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // VARIANT 3: `panel` — Luminous Exposed Fluid Bezel + Dedicated Frosted Glass Pane
  // ---------------------------------------------------------------------------
  return (
    <div
      ref={containerRef}
      data-fluid-tone={tone}
      data-fluid-shape="arc-panel"
      className={`melt-fluid-surface ${theme.meshClass} relative overflow-hidden rounded-[26px] p-2 sm:p-2.5 border border-white/[0.24] shadow-[inset_0_1px_0_rgba(255,255,255,0.42),0_26px_64px_-32px_rgba(0,0,0,0.85)] ${className}`}
    >
      <div className="absolute inset-0 overflow-hidden rounded-[26px]" aria-hidden="true">
        <FluidTextureCanvas tone={tone} className="w-full h-full" />
        <div className="melt-silk-sheen" />
        <div className="melt-fluid-grain" />
      </div>

      <div
        className={`melt-frosted-text-pane relative z-10 rounded-[19px] overflow-hidden ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
