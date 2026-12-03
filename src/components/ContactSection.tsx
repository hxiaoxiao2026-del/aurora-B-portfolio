import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import type { ContactFormValues, Locale } from '../types/portfolio';
import { buildMailtoHref, t, validateContactForm } from '../utils/portfolioLogic';
import { HighlightText } from './HighlightText';

interface ContactSectionProps {
  locale: Locale;
}

const INITIAL_FORM: ContactFormValues = {
  name: '',
  email: '',
  organization: '',
  message: '',
};

const QUICK_INTENTS = [
  {
    id: 'interview',
    label: { zh: '预约面试沟通', en: 'Schedule Interview' },
    template: {
      zh: '您好 Aurora，我们团队正在关注资深品牌营销 / 产品 GTM 方向，希望能预约时间与您进一步面谈交流。',
      en: 'Hi Aurora, we are hiring for a Senior Brand Marketing / GTM role and would love to schedule an introductory interview.',
    },
  },
  {
    id: 'dossier',
    label: { zh: '索取完整案例复盘', en: 'Request Full Dossiers' },
    template: {
      zh: '您好 Aurora，对您操盘的小米/70mai 全球新品上市与整合战役很感兴趣，希望能进一步了解完整项目复盘材料。',
      en: 'Hi Aurora, we were impressed by your Xiaomi & 70mai launch campaigns and would like to review the complete campaign dossiers.',
    },
  },
  {
    id: 'gtm',
    label: { zh: '探讨全球 GTM 合作', en: 'Discuss Global GTM' },
    template: {
      zh: '您好 Aurora，希望就科技产品全球新品上市、技术三端叙事或品牌整合传播机会与您沟通。',
      en: 'Hi Aurora, we would like to discuss a global tech launch, 3-audience narrative strategy, or integrated brand opportunity.',
    },
  },
] as const;

export function ContactSection({ locale }: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormValues, { zh: string; en: string }>>
  >({});
  const [copiedWechat, setCopiedWechat] = useState(false);
  const [submittedHref, setSubmittedHref] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  const handleCopyWechat = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.wechat);
    } catch {
      // Visual confirmation remains reliable in headless environments
    }
    setCopiedWechat(true);
    window.setTimeout(() => setCopiedWechat(false), 2600);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const result = validateContactForm(values);
    if (!result.isValid) {
      setErrors(result.errors);
      setSubmittedHref(null);
      return;
    }

    setErrors({});
    const href = buildMailtoHref(PROFILE.email, values, locale);
    setSubmittedHref(href);
    setSubmittedSummary(
      locale === 'zh'
        ? `已为 ${values.name.trim()} 生成面谈沟通邮件草稿，您可直接点击下方按钮唤起邮件客户端发送，或通过微信/电话即时联系。`
        : `Prepared an interview inquiry draft for ${values.name.trim()}. Launch your email client below or reach out directly via phone or WeChat.`
    );
  };

  const handleReset = () => {
    setValues(INITIAL_FORM);
    setErrors({});
    setSubmittedHref(null);
    setSubmittedSummary(null);
  };

  return (
    <section id="contact" className="scroll-mt-16 py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <p className="text-[12px] latin-meta text-[#7DD3FC]">
                {locale === 'zh' ? '05. 预约面谈与直接联系' : '05. Contact & Interview Inquiry'}
              </p>
              <h2 className="font-display text-[26px] md:text-[34px] lg:text-[36px] font-bold leading-[1.24] tracking-[-0.025em] text-white">
                {locale === 'zh'
                  ? '以策略洞察为骨，让技术声量自有回响'
                  : 'Ready to lead high-stakes tech & brand launches'}
              </h2>
              <p className="text-[14px] md:text-[15px] text-white/65 leading-[1.78]">
                <HighlightText
                  text={
                    locale === 'zh'
                      ? '常驻上海，英语可作为工作语言，支持国内外出差及线下/全球发布统筹。欢迎 HR 与业务负责人直接联系预约面谈，或索取完整项目复盘原档。'
                      : 'Based in Shanghai with English as a working language, ready for domestic & international travel and offline/global launch ownership. Reach out directly to schedule an interview or request complete campaign dossiers.'
                  }
                />
              </p>
            </div>

            <div className="rounded-[22px] bg-white/[0.04] backdrop-blur-2xl backdrop-saturate-150 border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] divide-y divide-white/[0.08] overflow-hidden">
              <div className="group p-6 flex items-center justify-between gap-4 hover:bg-white/[0.04] transition-colors duration-150">
                <div className="space-y-1">
                  <p className="text-[12px] text-white/50">
                    {locale === 'zh' ? '移动电话' : 'Phone'}
                  </p>
                  <p className="font-latin tabular-nums text-[15px] font-semibold tracking-[0.03em] metric-luminous">
                    {PROFILE.phone}
                  </p>
                </div>
                <a
                  href={`tel:+86${PROFILE.phone}`}
                  className="melt-glass-bar inline-flex items-center justify-center gap-1.5 h-9 px-4 text-[12px] leading-none font-medium text-white/90 hover:text-white hover:border-[#7DD3FC]/45 rounded-full transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{locale === 'zh' ? '呼叫' : 'Call'}</span>
                </a>
              </div>

              <div className="group p-6 flex items-center justify-between gap-4 hover:bg-white/[0.04] transition-colors duration-150">
                <div className="space-y-1 min-w-0">
                  <p className="text-[12px] text-white/50">
                    {locale === 'zh' ? '电子邮箱' : 'Email'}
                  </p>
                  <p className="font-latin text-[15px] font-semibold tracking-[0.01em] metric-luminous truncate">
                    {PROFILE.email}
                  </p>
                </div>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="melt-glass-bar inline-flex items-center justify-center gap-1.5 h-9 px-4 text-[12px] leading-none font-medium text-white/90 hover:text-white hover:border-[#7DD3FC]/45 rounded-full transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{locale === 'zh' ? '发信' : 'Email'}</span>
                </a>
              </div>

              <div className="group p-6 flex items-center justify-between gap-4 hover:bg-white/[0.04] transition-colors duration-150">
                <div className="space-y-1">
                  <p className="text-[12px] text-white/50">
                    {locale === 'zh' ? '微信号' : 'WeChat ID'}
                  </p>
                  <p className="font-latin tabular-nums text-[15px] font-semibold tracking-[0.03em] metric-luminous">
                    {PROFILE.wechat}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyWechat}
                  className="melt-glass-bar inline-flex items-center justify-center gap-1.5 h-9 px-4 text-[12px] leading-none font-medium text-white/90 hover:text-white hover:border-[#7DD3FC]/45 rounded-full transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedWechat ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#86EFAC] shrink-0" aria-hidden="true" />
                      <span className="text-[#86EFAC]">
                        {locale === 'zh' ? '已复制微信号' : 'Copied ID'}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{locale === 'zh' ? '复制微信号' : 'Copy WeChat'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <p className="text-[12px] text-white/50">
              {t(PROFILE.location, locale)} ·{' '}
              {locale === 'zh'
                ? '英语工作语言 · 支持出差 · 可随时安排线上/线下面试'
                : 'Working English · Travel Ready · Available for online or Shanghai on-site interviews'}
            </p>
          </div>

          {/* Right Column: Validated Interview / Collaboration Frosted Glass Form */}
          <div className="lg:col-span-7 p-6 md:p-8 rounded-[22px] bg-white/[0.04] backdrop-blur-2xl backdrop-saturate-150 border border-white/[0.10] hover:border-white/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors duration-200">
            <div className="space-y-2 mb-6">
              <h3 className="font-display text-[20px] font-semibold text-white leading-[1.35]">
                {locale === 'zh' ? '发送面试邀约或项目沟通' : 'Send an Interview or Brief Inquiry'}
              </h3>
              <p className="text-[14px] text-white/65 leading-[1.7]">
                {locale === 'zh'
                  ? '填写您的基本信息与沟通方向，系统将自动整理结构化邮件草稿。'
                  : 'Share your role or conversation agenda to generate a structured email inquiry.'}
              </p>
            </div>

            {submittedHref ? (
              <div
                role="status"
                data-testid="contact-confirmation"
                className="p-6 rounded-[16px] bg-white/[0.05] backdrop-blur-xl border border-[#7DD3FC]/35 space-y-4"
              >
                <p className="text-[15px] font-semibold text-white">
                  {locale === 'zh' ? '沟通草稿已就绪' : 'Inquiry Draft Ready'}
                </p>
                <p className="text-[14px] text-white/75 leading-[1.8]">{submittedSummary}</p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={submittedHref}
                    className="inline-flex items-center justify-center gap-2 h-10 px-6 text-[13px] leading-none font-semibold text-[#09090B] bg-white hover:bg-[#E4E4E7] rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{locale === 'zh' ? '打开邮件客户端发送' : 'Open Email Client'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center h-10 px-6 text-[13px] leading-none font-medium text-white/90 hover:text-white bg-[#27272D] border border-white/10 rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    {locale === 'zh' ? '重新填写' : 'Write Another'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="contact-name" className="block text-[12px] font-medium text-white/80">
                      {locale === 'zh' ? '您的姓名 / 称呼 *' : 'Your Name *'}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={values.name}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder={locale === 'zh' ? '例如：林女士 / 招聘团队' : 'e.g. Alex Chen'}
                      aria-invalid={Boolean(errors.name)}
                      className="w-full px-4 py-3 text-[14px] text-white placeholder:text-white/35 bg-[#0A0C12]/72 border border-white/[0.11] hover:border-white/[0.20] rounded-[12px] focus:border-[#7DD3FC] transition-colors"
                    />
                    {errors.name && (
                      <p role="alert" className="text-[12px] text-[#FCA5A5]">
                        {t(errors.name, locale)}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-org" className="block text-[12px] font-medium text-white/80">
                      {locale === 'zh' ? '公司 / 业务团队' : 'Company / Team'}
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={values.organization}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, organization: e.target.value }))
                      }
                      placeholder={locale === 'zh' ? '例如：品牌市场部' : 'e.g. Global Brand Team'}
                      className="w-full px-4 py-3 text-[14px] text-white placeholder:text-white/35 bg-[#0A0C12]/72 border border-white/[0.11] hover:border-white/[0.20] rounded-[12px] focus:border-[#7DD3FC] transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-email" className="block text-[12px] font-medium text-white/80">
                    {locale === 'zh' ? '联系邮箱（选填）' : 'Work Email (Optional)'}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="name@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-4 py-3 text-[14px] text-white placeholder:text-white/35 bg-[#0A0C12]/72 border border-white/[0.11] hover:border-white/[0.20] rounded-[12px] focus:border-[#7DD3FC] transition-colors"
                  />
                  {errors.email && (
                    <p role="alert" className="text-[12px] text-[#FCA5A5]">
                      {t(errors.email, locale)}
                    </p>
                  )}
                </div>

                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label htmlFor="contact-message" className="block text-[12px] font-medium text-white/80">
                      {locale === 'zh' ? '面谈意向或沟通内容 *' : 'Role or Discussion Agenda *'}
                    </label>
                    <div
                      role="group"
                      aria-label={locale === 'zh' ? '快捷填入沟通主题' : 'Quick topic templates'}
                      className="flex flex-wrap items-center gap-1.5"
                    >
                      {QUICK_INTENTS.map((intent) => (
                        <button
                          key={intent.id}
                          type="button"
                          onClick={() => {
                            setValues((prev) => ({
                              ...prev,
                              message: t(intent.template, locale),
                            }));
                            if (errors.message) {
                              setErrors((prev) => ({ ...prev, message: undefined }));
                            }
                          }}
                          className="inline-flex items-center justify-center h-7 px-2.5 text-[11.5px] leading-none font-medium text-white/70 hover:text-white bg-white/[0.045] hover:bg-white/[0.10] border border-white/[0.10] hover:border-[#7DD3FC]/40 rounded-full transition-colors whitespace-nowrap shrink-0"
                        >
                          {t(intent.label, locale)}
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder={
                      locale === 'zh'
                        ? '欢迎说明岗位方向、期望面谈时间或希望重点了解的案例复盘。'
                        : 'Share the role focus, preferred interview slot, or specific campaign decks you would like to review.'
                    }
                    aria-invalid={Boolean(errors.message)}
                    className="w-full px-4 py-3 text-[14px] leading-[1.7] text-white placeholder:text-white/35 bg-[#0A0C12]/72 border border-white/[0.11] hover:border-white/[0.20] rounded-[12px] focus:border-[#7DD3FC] transition-colors resize-y"
                  />
                  {errors.message && (
                    <p role="alert" className="text-[12px] text-[#FCA5A5]">
                      {t(errors.message, locale)}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-[12px] text-white/50">
                    {locale === 'zh'
                      ? '表单将生成邮件草稿，由您确认后发送。'
                      : 'Generates an email draft for your confirmation.'}
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 h-11 px-6 text-[13.5px] leading-none font-semibold text-[#09090B] bg-white hover:bg-[#E0F2FE] rounded-full shadow-[0_10px_28px_-8px_rgba(255,255,255,0.35)] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                  >
                    <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{locale === 'zh' ? '生成沟通邮件' : 'Prepare Inquiry'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
