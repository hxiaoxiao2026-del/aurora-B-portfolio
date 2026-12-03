export type FluidSectionTone = 'hero' | 'azure' | 'iris' | 'mint' | 'peach' | 'footer';

export interface FluidThemeSpec {
  id: FluidSectionTone;
  /** CSS class controlling the fallback backdrop & CSS custom properties */
  meshClass: string;
  /** CSS class tinting pointer spotlight cards inside this section */
  cardToneClass: string;
  /** Clean high-contrast kicker & eyebrow color */
  accentTextClass: string;
  /** Soft glowing hairline accent for section dividers and progress bars */
  accentBarClass: string;
  /** Clean luminous border accent for active glass controls */
  activeRingClass: string;
  /** Subtle section label for backplate folder-tab */
  textureName: { zh: string; en: string };
}

/**
 * Curated analogous fluid palettes inspired by MeltKit's luminous gradients.
 * Every palette stays within a clean analogous arc (never crossing gray with muddy
 * complementary mixes) so real-time flowing silk & marble textures remain crystal-pure.
 */
export const FLUID_THEMES: Record<FluidSectionTone, FluidThemeSpec> = {
  hero: {
    id: 'hero',
    meshClass: 'melt-fluid-hero',
    cardToneClass: 'glass-tone-azure',
    accentTextClass: 'text-[#BAE6FD]',
    accentBarClass: 'from-[#7DD3FC] via-[#A5B4FC] to-[#F0ABFC]',
    activeRingClass: 'border-[#93C5FD]/45',
    textureName: { zh: '流光丝带', en: 'Iridescent Ribbon' },
  },
  azure: {
    id: 'azure',
    meshClass: 'melt-fluid-azure',
    cardToneClass: 'glass-tone-azure',
    accentTextClass: 'text-[#7DD3FC]',
    accentBarClass: 'from-[#38BDF8] via-[#60A5FA] to-[#67E8F9]',
    activeRingClass: 'border-[#38BDF8]/45',
    textureName: { zh: '冰川流丝', en: 'Glacier Silk' },
  },
  iris: {
    id: 'iris',
    meshClass: 'melt-fluid-iris',
    cardToneClass: 'glass-tone-iris',
    accentTextClass: 'text-[#C4B5FD]',
    accentBarClass: 'from-[#818CF8] via-[#A78BFA] to-[#C084FC]',
    activeRingClass: 'border-[#A78BFA]/45',
    textureName: { zh: '棱镜大理石', en: 'Prism Marble' },
  },
  mint: {
    id: 'mint',
    meshClass: 'melt-fluid-mint',
    cardToneClass: 'glass-tone-mint',
    accentTextClass: 'text-[#5EEAD4]',
    accentBarClass: 'from-[#2DD4BF] via-[#34D399] to-[#67E8F9]',
    activeRingClass: 'border-[#2DD4BF]/45',
    textureName: { zh: '极光翡翠丝', en: 'Aurora Silk' },
  },
  peach: {
    id: 'peach',
    meshClass: 'melt-fluid-peach',
    cardToneClass: 'glass-tone-peach',
    accentTextClass: 'text-[#FDA4AF]',
    accentBarClass: 'from-[#FB7185] via-[#F472B6] to-[#E879F9]',
    activeRingClass: 'border-[#FDA4AF]/45',
    textureName: { zh: '玫瑰石英石', en: 'Rose Quartz' },
  },
  footer: {
    id: 'footer',
    meshClass: 'melt-fluid-footer',
    cardToneClass: 'glass-tone-iris',
    accentTextClass: 'text-[#DDD6FE]',
    accentBarClass: 'from-[#7DD3FC] via-[#C084FC] to-[#FDA4AF]',
    activeRingClass: 'border-white/25',
    textureName: { zh: '流光棱镜', en: 'Prism Ribbon' },
  },
};

export function getFluidTheme(tone: FluidSectionTone): FluidThemeSpec {
  return FLUID_THEMES[tone];
}
