import type {
  AudienceLayer,
  AudienceTierId,
  CaseCategory,
  CaseStudy,
  ContactFormValues,
  ContactValidationResult,
  Locale,
  LocalizedText,
  NarrativeScenario,
  NarrativeScenarioId,
} from '../types/portfolio';

export function t(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

export function filterCaseStudies(
  cases: CaseStudy[],
  category: CaseCategory,
  searchQuery = ''
): CaseStudy[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return cases.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchable = [
      item.title.zh,
      item.title.en,
      item.subtitle.zh,
      item.subtitle.en,
      item.summary.zh,
      item.summary.en,
      item.scope.zh,
      item.scope.en,
      item.categoryLabel.zh,
      item.categoryLabel.en,
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(normalizedQuery);
  });
}

export function getCategoryCounts(cases: CaseStudy[]): Record<CaseCategory, number> {
  const counts: Record<CaseCategory, number> = {
    all: cases.length,
    gtm: 0,
    campaign: 0,
    brand: 0,
    b2b: 0,
  };

  for (const item of cases) {
    counts[item.category] += 1;
  }

  return counts;
}

export function getAudienceLayer(
  scenarios: NarrativeScenario[],
  scenarioId: NarrativeScenarioId,
  tierId: AudienceTierId
): { scenario: NarrativeScenario; layer: AudienceLayer } {
  const scenario = scenarios.find((s) => s.id === scenarioId) ?? scenarios[0];
  const layer = scenario.layers.find((l) => l.id === tierId) ?? scenario.layers[0];
  return { scenario, layer };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const errors: ContactValidationResult['errors'] = {};

  if (!values.name.trim()) {
    errors.name = {
      zh: '请填写您的姓名或称呼',
      en: 'Please enter your name',
    };
  }

  const trimmedEmail = values.email.trim();
  if (trimmedEmail && !EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = {
      zh: '请输入有效的电子邮箱地址',
      en: 'Please enter a valid email address',
    };
  }

  const trimmedMessage = values.message.trim();
  if (!trimmedMessage) {
    errors.message = {
      zh: '请简述面谈意向或岗位沟通信息',
      en: 'Please briefly describe the role or conversation topic',
    };
  } else if (trimmedMessage.length < 6) {
    errors.message = {
      zh: '请至少输入 6 个字符以便了解您的需求',
      en: 'Please enter at least 6 characters so I have enough context',
    };
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(
  recipient: string,
  values: ContactFormValues,
  locale: Locale
): string {
  const orgSuffix = values.organization.trim() ? ` (${values.organization.trim()})` : '';
  const subject =
    locale === 'zh'
      ? `面谈与品牌营销合作沟通 — ${values.name.trim()}${orgSuffix}`
      : `Interview & Brand Marketing Inquiry — ${values.name.trim()}${orgSuffix}`;

  const lines = [
    locale === 'zh' ? `联系人：${values.name.trim()}` : `From: ${values.name.trim()}`,
    values.organization.trim()
      ? locale === 'zh'
        ? `公司 / 团队：${values.organization.trim()}`
        : `Organization: ${values.organization.trim()}`
      : '',
    values.email.trim()
      ? locale === 'zh'
        ? `联系邮箱：${values.email.trim()}`
        : `Reply Email: ${values.email.trim()}`
      : '',
    '',
    values.message.trim(),
  ].filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''));

  const params = new URLSearchParams({
    subject,
    body: lines.join('\n'),
  });

  return `mailto:${recipient}?${params.toString().replace(/\+/g, '%20')}`;
}

export function getTotalExhibitCount(cases: CaseStudy[]): number {
  return cases.reduce((sum, item) => sum + item.exhibits.length, 0);
}

export function getAdjacentExhibitIndex(
  currentIndex: number,
  total: number,
  direction: 'prev' | 'next'
): number {
  if (total <= 0) {
    return 0;
  }
  const delta = direction === 'next' ? 1 : -1;
  return (currentIndex + delta + total) % total;
}

export function getAdjacentCaseStudy(
  cases: CaseStudy[],
  currentId: string,
  direction: 'prev' | 'next'
): CaseStudy | null {
  if (cases.length === 0) {
    return null;
  }
  const idx = cases.findIndex((item) => item.id === currentId);
  if (idx === -1) {
    return cases[0];
  }
  const nextIdx = getAdjacentExhibitIndex(idx, cases.length, direction);
  return cases[nextIdx] ?? null;
}

const EXPERIENCE_TAG_KEYWORDS: Record<string, readonly string[]> = {
  // 70mai / Xiaomi (zh)
  '国内及海外新品 GTM': ['上市', 'gtm', 'global', '双语', '11 款'],
  '品牌 CIS 与三端定位': ['key message', '品牌', 'gtm', '定位', 'ip'],
  '头部科技媒体战役': ['数字尾巴', '中关村在线', '陈荣辉', '媒体', '艺博会', 'pcworld', 'tvc'],
  '官网与 4K 内容平台': ['官网', '4k', '内容平台', 'bgc', 'maix'],
  '供应商风控与多线并发': ['供应商', '并发', '中途接盘', '1.3x', '排期'],
  '数据复盘': ['四维定价', 'pcworld', '6000w', '400w', '反馈', '交叉验证', '热卖榜'],
  // 70mai / Xiaomi (en)
  'Domestic & Global GTM': ['launches', 'gtm', 'global', 'bilingual', '11 s-tier'],
  'Brand CIS & Positioning': ['key messaging', 'brand', 'gtm', 'positioning', 'ip'],
  'Tech Media Campaigns': ['dgtle', 'zol', 'chen ronghui', 'photofairs', 'pcworld', 'tvcs', 'media'],
  'Official Website & 4K Hub': ['website', '4k', 'footage platform', 'bgc', 'maix'],
  'Vendor Risk Control': ['vendor', '4-sku', '1.3x', 'agencies', 'on-time'],
  'Attribution Review': ['4d pricing', 'pcworld', '60m+', '4m+', 'bestsellers', 'cross-audits'],
};

/**
 * Semantically matches an interactive skill chip to its relevant responsibility pillar(s).
 * Guarantees that single-pillar roles never dim out and multi-pillar roles match with intent.
 */
export function matchExperiencePillarToTag(
  tag: string,
  pillarTitle: string,
  pillarPoints: string[],
  totalPillars: number
): boolean {
  if (!tag.trim() || totalPillars <= 1) {
    return true;
  }

  const haystack = `${pillarTitle} ${pillarPoints.join(' ')}`.toLowerCase();
  const curated = EXPERIENCE_TAG_KEYWORDS[tag.trim()];
  if (curated) {
    return curated.some((keyword) => haystack.includes(keyword.toLowerCase()));
  }

  const tokens = tag
    .toLowerCase()
    .split(/[\s/&·、，,与及和]+/)
    .filter((tok) => tok.length >= 2);

  if (tokens.length === 0) {
    return haystack.includes(tag.trim().toLowerCase());
  }

  return tokens.some((tok) => haystack.includes(tok));
}

/**
 * Pure scroll-spy resolver: returns the active section ID whose top has crossed
 * the viewport reading anchor, or '' if the user is still above the first chapter.
 */
export function resolveActiveSectionId(
  sections: readonly { id: string; top: number }[],
  viewportAnchor = 140
): string {
  let active = '';
  for (const section of sections) {
    if (section.top <= viewportAnchor) {
      active = section.id;
    }
  }
  return active;
}


