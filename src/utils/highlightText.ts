export interface TextSegment {
  text: string;
  highlighted: boolean;
}

/**
 * Default high-signal proof terms highlighted softly in executive prose.
 * Curated for restraint: only core credentials, quantitative proof, and strategic concepts.
 */
export const PORTFOLIO_HIGHLIGHT_TERMS: readonly string[] = [
  // Chinese high-signal brand, scale, and method anchors
  '小米生态链',
  '线上线下整合事件',
  '数据归因复盘',
  '复杂技术转译',
  '三端转译',
  '英语可作为工作语言',
  '全球多区域',
  '6000W+ PV',
  '6000w+pv',
  '400W+ PV',
  '11 款 S 级',
  '11款 S 级',
  '1.3 倍',
  '1x 原速',
  '零加速',
  '一镜到底',
  '西门子',
  '联合利华',
  '中联重科',
  '顺丰同城',
  '中关村在线',
  '数字尾巴',
  '具身大模型',
  '具身智能',
  '4A',
  'Global',
  'To B',
  'To D',
  'To C',
  'TAM/SAM/SOM',
  'PCWorld',
  'STARVIS 2',
  '4K 60fps',
  '4K 双摄',
  '3亿+',
  '30+ 品牌影片',
  '17 条',
  '103 张',
  '12 套',
  '90 天',
  '20 分钟',
  '25%',
  // English equivalents
  'Xiaomi Ecosystem',
  '11 S-tier',
  '60M+ PV',
  '4M+ PV',
  '300M+',
  '1.3×',
  '1x real-time',
  'Siemens',
  'Unilever',
  'Zoomlion',
  'SF Intra-city',
  '3-audience',
  'Embodied AI',
  'working English',
  'English as a working language',
  'data-driven post-mortems',
  'full-chain',
];

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Pure tokenizer splitting prose into plain and highlighted segments.
 * Matches longest phrases first to avoid partial overlaps.
 */
export function splitHighlightedSegments(
  text: string,
  terms: readonly string[] = PORTFOLIO_HIGHLIGHT_TERMS
): TextSegment[] {
  if (!text) return [];

  const uniqueTerms = Array.from(
    new Set(terms.map((item) => item.trim()).filter(Boolean))
  ).sort((a, b) => b.length - a.length);

  if (uniqueTerms.length === 0) {
    return [{ text, highlighted: false }];
  }

  const pattern = new RegExp(`(${uniqueTerms.map(escapeRegExp).join('|')})`, 'gi');
  const parts = text.split(pattern);
  const segments: TextSegment[] = [];

  for (let i = 0; i < parts.length; i += 1) {
    const part = parts[i];
    if (!part) continue;
    // Capturing group matches appear at odd indices in String.prototype.split
    segments.push({
      text: part,
      highlighted: i % 2 === 1,
    });
  }

  return segments;
}
