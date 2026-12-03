export type Locale = 'zh' | 'en';

export type CaseCategory = 'all' | 'gtm' | 'campaign' | 'brand' | 'b2b';

export interface LocalizedText {
  zh: string;
  en: string;
}

export interface CaseMetric {
  value: string;
  label: LocalizedText;
}

export interface CaseExhibit {
  src: string;
  caption: LocalizedText;
  tag: LocalizedText;
}

export interface CaseStudy {
  id: string;
  index: string;
  category: Exclude<CaseCategory, 'all'>;
  categoryLabel: LocalizedText;
  year: string;
  scope: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  imageFit?: 'cover' | 'contain';
  featured?: boolean;
  primaryMetric: CaseMetric;
  secondaryMetric: CaseMetric;
  challenge: LocalizedText;
  audienceTranslation: {
    public: LocalizedText;
    business: LocalizedText;
    technical: LocalizedText;
  };
  execution: LocalizedText[];
  postMortem: LocalizedText[];
  deliverables: LocalizedText;
  exhibits: CaseExhibit[];
  archiveUrl: string;
}

export interface MediaReelItem {
  id: string;
  title: LocalizedText;
  client: LocalizedText;
  format: LocalizedText;
  image: string;
  archiveUrl: string;
}

export interface ArchiveDirectoryLink {
  id: string;
  count: string;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  imageFit?: 'cover' | 'contain';
  href: string;
}

export type NarrativeScenarioId = 'hardware' | 'embodied_ai';
export type AudienceTierId = 'public' | 'business' | 'developer';

export interface AudienceLayer {
  id: AudienceTierId;
  code: string;
  title: LocalizedText;
  role: LocalizedText;
  coreQuestion: LocalizedText;
  narrativeStrategy: LocalizedText;
  proofMechanism: LocalizedText;
  channelMix: LocalizedText;
  headlineSample: LocalizedText;
}

export interface NarrativeScenario {
  id: NarrativeScenarioId;
  label: LocalizedText;
  contextTitle: LocalizedText;
  contextSummary: LocalizedText;
  layers: AudienceLayer[];
}

export interface GlobalLaunchPillar {
  index: string;
  tag: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ExperienceItem {
  id: string;
  index: string;
  period: string;
  company: LocalizedText;
  role: LocalizedText;
  location: LocalizedText;
  summary: LocalizedText;
  capabilities: LocalizedText;
  pillars: {
    title: LocalizedText;
    points: LocalizedText[];
  }[];
  outcomes: {
    metric: string;
    detail: LocalizedText;
  }[];
  logos?: {
    src: string;
    alt: string;
  }[];
}

export interface MethodologyStage {
  index: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  outputs: LocalizedText[];
}

export interface ContactFormValues {
  name: string;
  email: string;
  organization: string;
  message: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormValues, LocalizedText>>;
}
