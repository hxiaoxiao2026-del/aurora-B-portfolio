import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  filterCaseStudies,
  getAdjacentCaseStudy,
  getAdjacentExhibitIndex,
  getAudienceLayer,
  getCategoryCounts,
  getTotalExhibitCount,
  matchExperiencePillarToTag,
  resolveActiveSectionId,
  t,
  validateContactForm,
} from './portfolioLogic';
import { splitHighlightedSegments } from './highlightText';
import { FLUID_THEMES, getFluidTheme, type FluidSectionTone } from './fluidThemes';
import { FLUID_TEXTURE_PRESETS, sampleFluidColor } from './fluidTextures';
import { buildBottomCenterTabPath, buildTopTabPath } from './folderTabGeometry';
import {
  ARCHIVE_LINKS,
  BRAND_ROSTER,
  CASE_STUDIES,
  EXPERIENCES,
  FEATURED_REELS,
  GLOBAL_LAUNCH_PILLARS,
  PROFILE,
} from '../data/portfolioData';
import type { CaseStudy, NarrativeScenario } from '../types/portfolio';

const sampleCases: CaseStudy[] = [
  {
    id: 'a810-campaign',
    index: '01',
    category: 'campaign',
    categoryLabel: { zh: '整合事件营销', en: 'Integrated Campaign' },
    year: '2023–2025',
    scope: { zh: '全球新品上市 · 联合宣发', en: 'Global Launch · Joint Media' },
    title: { zh: 'A810 与 M800 影像战役', en: 'A810 & M800 Imaging Campaign' },
    subtitle: { zh: '硬核传感转译', en: 'Optical Sensor Translation' },
    summary: { zh: '联合中关村在线与数字尾巴', en: 'Partnered with ZOL and Dgtle' },
    image: '/assets/portfolio/yunnan-journey.webp',
    imageAlt: { zh: '云南色彩之旅', en: 'Yunnan Color Journey' },
    primaryMetric: { value: '1,000W+', label: { zh: 'A810 摄影联合 PV', en: 'A810 Joint PV' } },
    secondaryMetric: { value: '400W+', label: { zh: 'M800 云南色彩之旅 PV', en: 'M800 Yunnan PV' } },
    challenge: { zh: '挑战', en: 'Challenge' },
    audienceTranslation: {
      public: { zh: '大众', en: 'Public' },
      business: { zh: '行业', en: 'Business' },
      technical: { zh: '技术', en: 'Tech' },
    },
    execution: [{ zh: '执行', en: 'Execution' }],
    postMortem: [{ zh: '复盘', en: 'Post-mortem' }],
    deliverables: { zh: '交付', en: 'Deliverables' },
    exhibits: [
      {
        src: '/assets/portfolio/yunnan-journey.webp',
        tag: { zh: '专题实拍', en: 'Campaign' },
        caption: { zh: '云南色彩之旅', en: 'Yunnan Color Journey' },
      },
      {
        src: '/assets/portfolio/a810-photo.webp',
        tag: { zh: '联合宣发', en: 'Co-Branding' },
        caption: { zh: 'A810 摄影合作', en: 'A810 Photo Collab' },
      },
    ],
    archiveUrl: 'https://example.com',
  },
  {
    id: 'siemens-b2b',
    index: '02',
    category: 'b2b',
    categoryLabel: { zh: 'To B 与 4A 影像', en: 'B2B & Brand Film' },
    year: '2019–2020',
    scope: { zh: '医疗与工业科技', en: 'Medical & Industrial Tech' },
    title: { zh: '西门子超声仪器品牌影片', en: 'Siemens Ultrasound Brand Film' },
    subtitle: { zh: 'B2B 信赖表达', en: 'Enterprise Credibility' },
    summary: { zh: '服务西门子与中联重科', en: 'Crafted films for Siemens and Zoomlion' },
    image: '/assets/portfolio/tvc-sf-sprint.webp',
    imageAlt: { zh: '顺丰同城品牌 TVC', en: 'SF Intra-city TVC' },
    primaryMetric: { value: '30+', label: { zh: '品牌影片', en: 'Brand Films' } },
    secondaryMetric: { value: '4A', label: { zh: '代理体系', en: 'Agency Pedigree' } },
    challenge: { zh: '挑战', en: 'Challenge' },
    audienceTranslation: {
      public: { zh: '大众', en: 'Public' },
      business: { zh: '行业', en: 'Business' },
      technical: { zh: '技术', en: 'Tech' },
    },
    execution: [{ zh: '执行', en: 'Execution' }],
    postMortem: [{ zh: '复盘', en: 'Post-mortem' }],
    deliverables: { zh: '交付', en: 'Deliverables' },
    exhibits: [
      {
        src: '/assets/portfolio/tvc-sf-sprint.webp',
        tag: { zh: 'TVC', en: 'TVC' },
        caption: { zh: '顺丰同城×苏炳添', en: 'SF Intra-city x Su Bingtian' },
      },
    ],
    archiveUrl: 'https://example.com',
  },
];

const sampleScenarios: NarrativeScenario[] = [
  {
    id: 'hardware',
    label: { zh: '智能硬件', en: 'Smart Hardware' },
    contextTitle: { zh: '硬件实战', en: 'Hardware Practice' },
    contextSummary: { zh: '摘要', en: 'Summary' },
    layers: [
      {
        id: 'public',
        code: '01',
        title: { zh: '大众', en: 'Public' },
        role: { zh: '公众感知', en: 'Public Perception' },
        coreQuestion: { zh: '问题', en: 'Question' },
        narrativeStrategy: { zh: '策略', en: 'Strategy' },
        proofMechanism: { zh: '实证', en: 'Proof' },
        channelMix: { zh: '渠道', en: 'Channels' },
        headlineSample: { zh: '示例', en: 'Sample' },
      },
    ],
  },
  {
    id: 'embodied_ai',
    label: { zh: '具身智能', en: 'Embodied AI' },
    contextTitle: { zh: '具身推演', en: 'Embodied Blueprint' },
    contextSummary: { zh: '摘要', en: 'Summary' },
    layers: [
      {
        id: 'developer',
        code: '03',
        title: { zh: '开发者', en: 'Developers' },
        role: { zh: '技术表达', en: 'Tech Expression' },
        coreQuestion: { zh: '问题', en: 'Question' },
        narrativeStrategy: { zh: '策略', en: 'Strategy' },
        proofMechanism: { zh: '实证', en: 'Proof' },
        channelMix: { zh: '渠道', en: 'Channels' },
        headlineSample: { zh: '示例', en: 'Sample' },
      },
    ],
  },
];

test('t helper returns localized strings accurately', () => {
  assert.equal(t({ zh: '中文标题', en: 'English Title' }, 'zh'), '中文标题');
  assert.equal(t({ zh: '中文标题', en: 'English Title' }, 'en'), 'English Title');
});

test('filterCaseStudies filters by category and bilingual search query', () => {
  assert.equal(filterCaseStudies(sampleCases, 'all').length, 2);
  assert.equal(filterCaseStudies(sampleCases, 'b2b').length, 1);
  assert.equal(filterCaseStudies(sampleCases, 'gtm').length, 0);
  assert.equal(filterCaseStudies(sampleCases, 'all', 'siemens').length, 1);
  assert.equal(filterCaseStudies(sampleCases, 'all', '数字尾巴').length, 1);
});

test('getCategoryCounts computes accurate distribution', () => {
  const counts = getCategoryCounts(sampleCases);
  assert.deepEqual(counts, {
    all: 2,
    gtm: 0,
    campaign: 1,
    brand: 0,
    b2b: 1,
  });
});

test('getAudienceLayer falls back safely when tier is absent', () => {
  const result = getAudienceLayer(sampleScenarios, 'embodied_ai', 'developer');
  assert.equal(result.scenario.id, 'embodied_ai');
  assert.equal(result.layer.id, 'developer');

  const fallback = getAudienceLayer(sampleScenarios, 'hardware', 'developer');
  assert.equal(fallback.layer.id, 'public');
});

test('validateContactForm rejects empty or invalid inputs and accepts valid submissions', () => {
  const emptyRes = validateContactForm({
    name: '   ',
    email: 'invalid-email',
    organization: '',
    message: 'hi',
  });
  assert.equal(emptyRes.isValid, false);
  assert.ok(emptyRes.errors.name);
  assert.ok(emptyRes.errors.email);
  assert.ok(emptyRes.errors.message);

  const validRes = validateContactForm({
    name: '林女士',
    email: 'hr@antgroup.com',
    organization: '灵波科技',
    message: '邀请参加资深品牌营销专家一面沟通',
  });
  assert.equal(validRes.isValid, true);
  assert.deepEqual(validRes.errors, {});
});

test('buildMailtoHref formats recipient, subject, and encoded body cleanly', () => {
  const href = buildMailtoHref(
    '2464686132@qq.com',
    {
      name: 'Alex Chen',
      email: 'alex@company.com',
      organization: 'Lingbo Tech',
      message: 'Let us schedule a brand marketing interview next week.',
    },
    'en'
  );
  assert.ok(href.startsWith('mailto:2464686132@qq.com?'));
  assert.ok(href.includes('Alex%20Chen'));
  assert.ok(href.includes('Lingbo%20Tech'));
});

test('exhibit helpers compute totals and circular lightbox navigation', () => {
  assert.equal(getTotalExhibitCount(sampleCases), 3);
  assert.equal(getAdjacentExhibitIndex(0, 3, 'prev'), 2);
  assert.equal(getAdjacentExhibitIndex(2, 3, 'next'), 0);
  assert.equal(getAdjacentExhibitIndex(0, 0, 'next'), 0);
});

test('production portfolio data uses 100% authentic local portfolio assets and exhibits', () => {
  assert.equal(CASE_STUDIES.length, 6);
  for (const item of CASE_STUDIES) {
    assert.ok(
      item.image.startsWith('./assets/portfolio/') && item.image.endsWith('.webp'),
      `Case ${item.id} must use optimized subpath-safe WebP portfolio image`
    );
    assert.ok(item.exhibits.length >= 3, `Case ${item.id} should include at least 3 real exhibits`);
    for (const ex of item.exhibits) {
      assert.ok(
        ex.src.startsWith('./assets/portfolio/') && ex.src.endsWith('.webp'),
        `Exhibit in ${item.id} must use optimized subpath-safe WebP portfolio asset`
      );
    }
  }
  assert.ok(FEATURED_REELS.length >= 4);
  assert.ok(ARCHIVE_LINKS.length >= 6);
  for (const link of ARCHIVE_LINKS) {
    assert.ok(
      link.image.startsWith('./assets/portfolio/') && link.image.endsWith('.webp'),
      `Archive link ${link.id} must use optimized subpath-safe WebP portfolio image`
    );
  }
  assert.ok(BRAND_ROSTER.length >= 10);
  assert.equal(GLOBAL_LAUNCH_PILLARS.length, 4);
  assert.equal(CASE_STUDIES[2].category, 'b2b');
  assert.equal(CASE_STUDIES[2].index, '03');
  assert.ok(PROFILE.heroHeadline.zh.length <= 14);
  assert.ok(!PROFILE.heroVisualCaption.zh.includes('实绩作品'));
});

test('splitHighlightedSegments highlights curated phrases cleanly without dropping text', () => {
  const input = '主导小米生态链 11 款 S 级智能硬件上市，实现 6000W+ PV 传播声量。';
  const segments = splitHighlightedSegments(input);
  assert.equal(
    segments.map((s) => s.text).join(''),
    input
  );
  const highlighted = segments.filter((s) => s.highlighted).map((s) => s.text);
  assert.deepEqual(highlighted, ['小米生态链', '11 款 S 级', '6000W+ PV']);
  assert.deepEqual(splitHighlightedSegments(''), []);
});

test('fluid section themes define distinct clean color palettes for all 4 major sections', () => {
  const sectionTones: FluidSectionTone[] = ['azure', 'iris', 'mint', 'peach'];
  const meshClasses = new Set(sectionTones.map((tone) => getFluidTheme(tone).meshClass));
  const cardTones = new Set(sectionTones.map((tone) => getFluidTheme(tone).cardToneClass));
  const textureModes = new Set(sectionTones.map((tone) => FLUID_TEXTURE_PRESETS[tone].mode));
  assert.equal(meshClasses.size, 4);
  assert.equal(cardTones.size, 4);
  assert.equal(textureModes.size, 4);
  assert.ok(FLUID_THEMES.hero.meshClass.includes('hero'));
  assert.ok(FLUID_THEMES.footer.meshClass.includes('footer'));
});

test('folderTabGeometry generates valid closed arc paths with concave fillets across desktop and mobile sizes', () => {
  const desktopTop = buildTopTabPath({
    width: 1120,
    height: 248,
    tabWidth: 248,
    tabHeight: 42,
  });
  assert.ok(desktopTop.startsWith('M '));
  assert.ok(desktopTop.endsWith('Z'));
  assert.ok(desktopTop.includes('A '), 'Should include true circular corner arcs');
  assert.ok(desktopTop.includes('C '), 'Should include smooth concave-to-convex tab shoulder fillets');
  assert.ok(!desktopTop.includes('NaN'));

  const mobileTop = buildTopTabPath({
    width: 342,
    height: 280,
    tabWidth: 260,
    tabHeight: 38,
  });
  assert.ok(mobileTop.startsWith('M ') && mobileTop.endsWith('Z'));
  assert.ok(!mobileTop.includes('NaN'));

  const heroBottom = buildBottomCenterTabPath({
    width: 1120,
    height: 490,
    tabWidth: 256,
    tabHeight: 36,
  });
  assert.ok(heroBottom.startsWith('M ') && heroBottom.endsWith('Z'));
  assert.ok(heroBottom.includes('A ') && heroBottom.includes('C '));
  assert.ok(!heroBottom.includes('NaN'));
});

test('procedural silk ribbon and marble shader outputs valid RGB values that animate smoothly over time', () => {
  const tones: FluidSectionTone[] = ['hero', 'azure', 'iris', 'mint', 'peach', 'footer'];
  for (const tone of tones) {
    const preset = FLUID_TEXTURE_PRESETS[tone];
    const [r0, g0, b0] = sampleFluidColor(preset, 0.35, 0.45, 0.5);
    const [r1, g1, b1] = sampleFluidColor(preset, 0.35, 0.45, 3.2);
    for (const c of [r0, g0, b0, r1, g1, b1]) {
      assert.ok(Number.isInteger(c) && c >= 0 && c <= 255);
    }
    const delta = Math.abs(r1 - r0) + Math.abs(g1 - g0) + Math.abs(b1 - b0);
    assert.ok(delta > 2, `Fluid texture "${tone}" should visibly flow over time`);
  }
});

test('matchExperiencePillarToTag matches at least one pillar for every real experience skill chip', () => {
  for (const exp of EXPERIENCES) {
    for (const locale of ['zh', 'en'] as const) {
      const tags = t(exp.capabilities, locale)
        .split('·')
        .map((s) => s.trim())
        .filter(Boolean);
      for (const tag of tags) {
        const matched = exp.pillars.filter((pillar) =>
          matchExperiencePillarToTag(
            tag,
            t(pillar.title, locale),
            pillar.points.map((p) => t(p, locale)),
            exp.pillars.length
          )
        );
        assert.ok(
          matched.length >= 1,
          `Skill chip "${tag}" (${locale}) in ${exp.id} must match at least 1 pillar`
        );
      }
    }
  }
});

test('getAdjacentCaseStudy navigates circularly across cases', () => {
  assert.equal(getAdjacentCaseStudy(CASE_STUDIES, CASE_STUDIES[0].id, 'next')?.id, CASE_STUDIES[1].id);
  assert.equal(
    getAdjacentCaseStudy(CASE_STUDIES, CASE_STUDIES[0].id, 'prev')?.id,
    CASE_STUDIES[CASE_STUDIES.length - 1].id
  );
  assert.equal(getAdjacentCaseStudy([], 'missing', 'next'), null);
});

test('resolveActiveSectionId accurately tracks the active chapter during scroll', () => {
  const offsets = [
    { id: 'cases', top: 480 },
    { id: 'narrative', top: 1480 },
    { id: 'experience', top: 2480 },
    { id: 'methodology', top: 3480 },
  ];
  assert.equal(resolveActiveSectionId(offsets, 140), '');
  assert.equal(
    resolveActiveSectionId(
      offsets.map((o) => ({ ...o, top: o.top - 500 })),
      140
    ),
    'cases'
  );
  assert.equal(
    resolveActiveSectionId(
      offsets.map((o) => ({ ...o, top: o.top - 2400 })),
      140
    ),
    'experience'
  );
});

