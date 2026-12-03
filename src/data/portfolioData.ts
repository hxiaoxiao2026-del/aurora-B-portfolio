import type {
  ArchiveDirectoryLink,
  CaseCategory,
  CaseStudy,
  ExperienceItem,
  GlobalLaunchPillar,
  LocalizedText,
  MediaReelItem,
  MethodologyStage,
  NarrativeScenario,
} from '../types/portfolio';

export const PROFILE = {
  nameZh: '黄友情',
  nameEn: 'Aurora',
  brandMark: {
    zh: 'Aurora 黄友情',
    en: 'Aurora Huang',
  },
  roleTitle: {
    zh: '市场策划主管 / 资深品牌营销 · 科技产品 GTM 与整合营销',
    en: 'Marketing Planning Lead · Tech Product GTM & Integrated Brand Campaigns',
  },
  location: {
    zh: '中国 · 上海',
    en: 'Shanghai, China',
  },
  phone: '15870621206',
  email: '2464686132@qq.com',
  wechat: '15870621206',
  portrait: './assets/portfolio/aurora-portrait.jpg',
  heroVisual: './assets/portfolio/visual-poster-cover.webp',
  heroKicker: {
    zh: '8+ 年品牌营销（甲方 + 4A） · 211 本科 · 上海 · 英语工作语言 · 支持出差',
    en: '8+ Yrs Brand Marketing (In-House + 4A) · Project 211 B.A. · Shanghai · Working English · Travel Ready',
  },
  heroHeadline: {
    zh: '塑造科技品味，驱动品牌增长',
    en: 'Shaping tech taste, driving brand growth',
  },
  heroLead: {
    zh: '历任小米生态链 / 70mai 市场策划主管及 4A 创意策划，横跨消费科技硬件与西门子/联合利华等 To B 消费医疗品牌。专注技术叙事三端转译（大众 / 行业 / 开发者）、国内与 Global 全球新品同步上市、线上线下整合事件及数据归因复盘。',
    en: 'Former Marketing Planning Lead at Xiaomi Ecosystem (70mai) and 4A Creative Strategist across smart hardware and To B leaders (Siemens, Unilever). Specialized in 3-tier technical narrative translation (Public / Enterprise / Developer), synchronized China & Global GTM, online-to-offline events, and post-mortem rigor.',
  },
  heroVisualCaption: {
    zh: '70mai 光学结构爆炸视觉 · 用工程美学将底层传感器与硬件能力转化为直观品牌资产',
    en: '70mai Exploded Optical Architecture — turning sensor engineering into unmistakable brand equity.',
  },
  kpis: [
    {
      value: '8+ Yrs',
      label: { zh: '甲方品牌 + 4A 创意全链路经验', en: 'In-House + 4A Brand Experience' },
      context: { zh: '5+ 年小米生态链科技硬件 · 211 广告学本科', en: '5+ Yrs Xiaomi Ecosystem · Project 211 B.A.' },
    },
    {
      value: '11 S-Tier',
      label: { zh: '国内 + Global 全球新品同步上市', en: 'China + Global S-Tier Launches' },
      context: { zh: '统筹多区域节奏与双语承接 · 多款稳居品类第一', en: 'Multi-Region Sync & Bilingual Kits · Multiple #1 Sellers' },
    },
    {
      value: '3亿+',
      label: { zh: '线上线下整合事件实绩曝光', en: 'Verified O2O Event Reach' },
      context: { zh: 'A810 摄影联合 6000W+ PV · 艺博会展陈 & 快闪', en: 'A810 Collab 60M+ PV · Photofairs & Pop-Ups' },
    },
    {
      value: '30+ / 52',
      label: { zh: 'To B 提案实绩与方法论沉淀', en: 'B2B Pitches & Reusable Playbooks' },
      context: { zh: '西门子/中联重科等 30+ 提案 · 52 份核心策划案', en: '30+ B2B/4A Pitches · 52 Core GTM Playbooks' },
    },
  ],
};

export const NAV_ITEMS: { href: string; label: LocalizedText }[] = [
  { href: '#cases', label: { zh: '核心战役', en: 'Campaigns' } },
  { href: '#narrative', label: { zh: '三端转译', en: 'Translation' } },
  { href: '#experience', label: { zh: '职业履历', en: 'Experience' } },
  { href: '#methodology', label: { zh: '操盘体系', en: 'Playbook' } },
];

export const CASE_FILTERS: { id: CaseCategory; label: LocalizedText }[] = [
  { id: 'all', label: { zh: '全部战役', en: 'All Cases' } },
  { id: 'campaign', label: { zh: '整合事件营销', en: 'Integrated Campaigns' } },
  { id: 'gtm', label: { zh: '全球 GTM 与攻坚', en: 'Global GTM & Review' } },
  { id: 'brand', label: { zh: '品牌体系与官网', en: 'Brand & Owned Media' } },
  { id: 'b2b', label: { zh: 'To B 与 4A TVC', en: 'B2B & Brand Films' } },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'a810-m800-campaign',
    index: '01',
    category: 'campaign',
    categoryLabel: { zh: '整合事件营销', en: 'Integrated Campaign' },
    year: '2023 — 2025',
    scope: {
      zh: '旗舰发布 · 摄影大师与垂媒共创 · 线下艺术展陈',
      en: 'Flagship Launch · Master Photographer & Tech Press · Offline Exhibition',
    },
    title: {
      zh: '70mai A810 & M800 旗舰影像战役：陈荣辉背书 ×《南疆行》×《云南色彩之旅》',
      en: '70mai A810 & M800 Flagship Imaging: Chen Ronghui × Xinjiang × Yunnan Expeditions',
    },
    subtitle: {
      zh: '把 Sony IMX678 传感器与 4K 暗光算法，转译为高感知文化与摄影艺术事件',
      en: 'Translating Sony IMX678 sensor optics & 4K low-light algorithms into verifiable cultural storytelling',
    },
    summary: {
      zh: '打破车载硬件堆砌参数的同质化传播困境，联动摄影师陈荣辉、中关村在线、数字尾巴及影像上海艺术博览会，以真实极端路况 4K 实拍建立「专业影像品牌」心智。',
      en: 'Broke through hardware spec-sheet fatigue by partnering with documentary photographer Chen Ronghui, ZOL, Dgtle, and Photofairs Shanghai—using raw 4K field footage to establish category optical authority.',
    },
    image: './assets/portfolio/yunnan-journey.webp',
    imageAlt: {
      zh: '70mai M800 联合数字尾巴打造《云南色彩之旅》实拍战役视觉',
      en: '70mai M800 Yunnan Color Journey joint campaign visual with Dgtle',
    },
    featured: true,
    primaryMetric: {
      value: '6000W+ PV',
      label: { zh: 'A810 摄影联合项目复盘实绩（M800 云南之旅另贡献 400W+ PV）', en: 'A810 Photo Collab PV (+ 4M+ PV from M800 Yunnan Journey)' },
    },
    secondaryMetric: {
      value: '6,000 km',
      label: { zh: '真实路测与 13 项场景实拍原片直出对照', en: 'Field Road-Test & 13 Scenario Raw Comparisons' },
    },
    challenge: {
      zh: '当 4K 成为行车记录仪全行业通用卖点，单靠芯片型号与参数表无法支撑 700–1,000 元旗舰溢价。需要把底层传感器、光学镜头组与暗光算法的代际优势，转化为大众看得懂、摄影圈愿意背书、硬核玩家可校验的差异化品牌事件。',
      en: 'As 4K became table stakes in the dashcam category, spec sheets alone could no longer defend a 700–1,000 RMB flagship premium. The task was converting Sony IMX678 hardware, lens optics, and night-vision algorithms into a campaign intelligible to consumers and provable to photographers and tech reviewers.',
    },
    audienceTranslation: {
      public: {
        zh: '联合数字尾巴打造《云南色彩之旅》、中关村在线打造《南疆行》及 M500 父女篇/夫妻篇短片，将记录仪从「冰冷取证工具」升维为「记录沿途风景与家人陪伴的影像载体」。',
        en: 'Elevated dashcams from utilitarian safety tools into emotional road-storytelling companions through Yunnan & Xinjiang documentary expeditions and human-centric brand films.',
      },
      business: {
        zh: '联名摄影师陈荣辉与影像上海艺术博览会（Photofairs）展陈，强化 70mai 在高端车载影像渠道与合作生态中的专业品牌势能。',
        en: 'Anchored offline credibility via photographer Chen Ronghui and Photofairs Shanghai exhibition showcases, reinforcing premium positioning with retail and automotive channel partners.',
      },
      technical: {
        zh: '以 6,000 公里跨场景实测、13 项暗光/逆光/高速同场景动态原片对比及 Sony IMX678 架构拆解，开放无修饰样张供科技垂媒与数码评测校验。',
        en: 'Engineered 6,000 km field tests and 13 controlled low-light, backlit, and high-speed raw footage comparisons alongside Sony IMX678 optical breakdowns for technical validation.',
      },
    },
    execution: [
      {
        zh: '全链路操盘产品关键信息指导文件（Key Message），统一工业渲染、TVC 拍摄、摄影师内容共创与电商详情页的核心主张。',
        en: 'Authored the master Key Messaging Guide aligning industrial renders, TVC production, photographer co-creation, and e-commerce conversion pages.',
      },
      {
        zh: '统筹陈荣辉影像合作、中关村在线《南疆行》、数字尾巴《云南色彩之旅》及影像上海艺博会线下事件，分阶段铺排蓄水、预热与爆发节奏。',
        en: 'Orchestrated tiered rollout waves across Chen Ronghui’s film, ZOL, Dgtle, Photofairs Shanghai, Xiaohongshu, and Douyin.',
      },
      {
        zh: '主导整机爆炸视图、暗光实拍样张库与媒体评测内容审核，确保高审美表达与真实硬件能力严格一致。',
        en: 'Directed exploded hardware visuals, field sample archives, and press review QA to keep aesthetic execution strictly faithful to real engineering.',
      },
    ],
    postMortem: [
      {
        zh: '据项目复盘统计，A810 摄影联合项目贡献 6000W+ PV，M800《云南色彩之旅》贡献超 400 万 PV，直接拉动旗舰机型自然搜索与电商承接。',
        en: 'Post-campaign attribution confirmed 60M+ PV from A810 photography collaborations and 4M+ PV from M800 Yunnan Color Journey, lifting organic search and retail conversion.',
      },
      {
        zh: '沉淀「技术实测 + 艺术/垂媒共创 + 无修饰原片库」可复用打法，后续延展至 X800 云台 4K 与 A810 Plus 迭代发布。',
        en: 'Codified the "Field Benchmark + Cultural/Tech Media Co-Creation + Raw Proof Archive" playbook for reuse across X800 Gimbal 4K and A810 Plus launches.',
      },
    ],
    deliverables: {
      zh: '核心 GTM 策略案 · 大师联合影片 · 垂媒专题与艺博会展陈 · 爆炸图与实拍样张体系 · 复盘报告',
      en: 'GTM Playbook · Master Photographer Film · Media Expeditions & Expo · Hardware Renders · Review',
    },
    exhibits: [
      {
        src: './assets/portfolio/yunnan-journey.webp',
        tag: { zh: '联合宣发专题', en: 'Media Expedition' },
        caption: {
          zh: 'M800 × 数字尾巴《云南色彩之旅》实拍专题（复盘贡献超 400W PV）',
          en: 'M800 × Dgtle Yunnan Color Journey campaign visual (4M+ PV verified)',
        },
      },
      {
        src: './assets/portfolio/a810-photo.webp',
        tag: { zh: '摄影圈层破圈', en: 'Photography Collab' },
        caption: {
          zh: 'A810 联合专业摄影项目宣发物料（复盘贡献 6000W+ PV）',
          en: 'A810 photography collaboration campaign visual (60M+ PV verified)',
        },
      },
      {
        src: './assets/portfolio/tvc-chenronghui.webp',
        tag: { zh: '大师背书影片', en: 'Master Film' },
        caption: {
          zh: '70mai × 摄影师陈荣辉跨界影像短片画面',
          en: '70mai × Photographer Chen Ronghui documentary film frame',
        },
      },
      {
        src: './assets/portfolio/joint-photofair.webp',
        tag: { zh: '线下艺术展陈', en: 'Offline Exhibition' },
        caption: {
          zh: '影像上海艺术博览会（Photofairs）线下品牌联合展陈实景',
          en: 'Photofairs Shanghai offline brand exhibition showcase',
        },
      },
    ],
    archiveUrl: 'https://hxiaoxiao2026-del.github.io/portfoli_Aurora/projects/joint-promotion/',
  },
  {
    id: 'xiaomi-mijia-global-gtm',
    index: '02',
    category: 'gtm',
    categoryLabel: { zh: '全球 GTM 与攻坚', en: 'Global GTM & Review' },
    year: '2020 — 2026',
    scope: {
      zh: '国内 + Global 同步上市 · 预算/排期极限攻坚 · 11 款 S 级新品',
      en: 'Domestic + Global Sync Launch · Budget & Schedule Recovery · 11 S-Tier Products',
    },
    title: {
      zh: '小米智能门铃 4/4Pro 双子星 & 室外摄像机 BW500 全球同步上市攻坚',
      en: 'Xiaomi Smart Doorbell 4/4 Pro Dual Launch & BW500 Global Sync Recovery',
    },
    subtitle: {
      zh: '1.3x 预算双机齐发、4 款新品并发中途接盘与受阻供应商果断替换的真实硬仗',
      en: 'Real-world execution under 1.3x dual-SKU budgets, 4 concurrent launches, and mid-flight vendor recovery',
    },
    summary: {
      zh: '主导小米及米家 11 款 S 级硬件国内及海外上市：在门铃 4/4Pro 项目中以 1.3 倍单品预算应对双机齐发与提前 1 个月上市；在 BW500 项目中并发 4 款新品中途接盘，果断替换质感未达标供应商保障国内众筹与 Global 海外同步交付。',
      en: 'Directed 11 S-tier Xiaomi & Mijia launches across China and overseas: launched Doorbell 4 & 4 Pro simultaneously on 1.3x prior budget with a 1-month accelerated deadline, and rescued BW500’s domestic + Global synchronized launch during a 4-product crunch by decisively replacing a failing render vendor.',
    },
    image: './assets/portfolio/xiaomi-doorbell-4pro-cover.webp',
    imageAlt: {
      zh: '小米智能门铃 4 Pro 超清双摄智能安防主视觉',
      en: 'Xiaomi Smart Doorbell 4 Pro dual-camera key visual',
    },
    featured: true,
    primaryMetric: {
      value: '11 S-Tier',
      label: { zh: '国内及海外新品上市交付 · 多款稳居品类热卖榜第一', en: 'Domestic & Global S-Tier Launches · Multiple #1 Sellers' },
    },
    secondaryMetric: {
      value: '1.3x / -1Mo',
      label: { zh: '门铃双机齐发预算约束与排期前移 1 个月实战交付', en: 'Doorbell Dual-SKU Budget Cap & 1-Month Accelerated Launch' },
    },
    challenge: {
      zh: '真实大厂重大发布往往伴随着极限约束：① 小米智能门铃 4/4Pro 需用仅上一代 1.3 倍预算同步上线两款产品，上市前移约 1 个月且额外承接包装印制协同；② 室外摄像机 BW500 处于 4 款新品（含 X800）并发期中途接盘，不仅需同步国内天猫众筹与 Global 海外版本，原供应商渲染质感未通过验收直接阻塞审批。',
      en: 'High-stakes hardware launches happen under severe real constraints: (1) Doorbell 4 & 4 Pro had to launch simultaneously on 1.3x single-product budget after moving forward by ~1 month while absorbing packaging print work; (2) BW500 was inherited mid-stream during a 4-product peak requiring synchronized Tmall crowdfunding + Global launch, while the incumbent vendor’s renders failed QA and blocked sign-off.',
    },
    audienceTranslation: {
      public: {
        zh: '门铃 4 聚焦高性价比基础护家，门铃 4 Pro 突出 5MP 双摄 / 2.5K / 180° 广角进阶看护；BW500 围绕庭院户外免布线安防场景，让大众一眼读懂型号区隔与选购理由。',
        en: 'Clearly split Doorbell 4 (essential value) vs. 4 Pro (5MP dual-cam / 2.5K / 180° wide-angle) and framed BW500 around wire-free outdoor peace of mind so consumers could choose effortlessly.',
      },
      business: {
        zh: '同步对接小米产品项目组、综管部、宣发部与大市场部，按国内众筹与 Global 海外区域规范交付统一标准的视频、视觉与电商承接物料包。',
        en: 'Aligned Xiaomi PMs, governance, PR, and central marketing to deliver guideline-compliant domestic crowdfunding and Global regional launch kits on schedule.',
      },
      technical: {
        zh: '与产研团队精确校准双摄广角视角、红外夜视、AI 人形/包裹检测与户外防水防尘边界，在高速推进中坚守产品宣称的真实性与合规底线。',
        en: 'Verified dual-camera FOV, night-vision clarity, AI detection boundaries, and weatherproofing ratings directly with R&D to ensure full technical compliance under compressed timelines.',
      },
    },
    execution: [
      {
        zh: '门铃 4/4Pro：拆解 W1–W8 八周 GTM 工作流，前置绑定双机差异化定位与专职视觉人力，在 1.3 倍预算内高质量复用底层资产并按提前排期交付。',
        en: 'Doorbell 4/4 Pro: structured an 8-week (W1–W8) GTM workflow with clear dual-SKU positioning and dedicated visual specialists to maximize asset reuse within the 1.3x budget.',
      },
      {
        zh: 'BW500 全球同步解危：接手后立即重排 4 款并发项目优先级，直连小米 BW500 项目负责人对齐底线，果断切换核心战略供应商重做材质与场景渲染，追回受阻排期。',
        en: 'BW500 Global Recovery: triaged 4 parallel launches, aligned directly with the Xiaomi BW500 owner, and replaced the blocked vendor with a strategic partner to pass QA and hit both domestic and Global launch dates.',
      },
      {
        zh: '覆盖智能门铃 4/4Pro、BW500、BW400 Pro Set Global、智能猫眼 2、米家宠物饮水机/喂食器 2 与 TP07 充气泵等全系新品，形成标准化跨团队验收体系。',
        en: 'Standardized cross-team sign-off gates across Doorbell 4/4 Pro, BW500, BW400 Pro Set Global, Cat-Eye 2, Mijia Pet 2 series, and TP07.',
      },
    ],
    postMortem: [
      {
        zh: '小米智能门铃 4/4Pro、室外摄像机 BW500 及米家智能宠物系列上市后，多款长期稳居细分品类热卖榜第一。',
        en: 'Smart Doorbell 4/4 Pro, Outdoor Camera BW500, and Mijia Smart Pet launches consistently ranked #1 in their respective category bestseller charts.',
      },
      {
        zh: '沉淀「双 SKU 资产分层复用机制」与「高优先级项目供应商熔断替换预案」，在极限资源与时间压力下确保 S 级新品零延误交付。',
        en: 'Institutionalized dual-SKU asset reuse matrices and vendor-escalation contingencies so flagship launches ship on time despite unexpected external bottlenecks.',
      },
    ],
    deliverables: {
      zh: '11 款新品 GTM 方案 · W1–W8 工作流 · 国内及 Global 物料包 · 供应商风控与验收标准',
      en: '11 GTM Launch Plans · W1–W8 Workflow · Domestic & Global Launch Kits · Vendor QA Standards',
    },
    exhibits: [
      {
        src: './assets/portfolio/xiaomi-doorbell-4pro.webp',
        tag: { zh: '门铃 4 Pro 主视觉', en: 'Doorbell 4 Pro Hero' },
        caption: {
          zh: '小米智能门铃 4 Pro 旗舰双摄上市主视觉（1.3x 预算双机齐发交付）',
          en: 'Xiaomi Smart Doorbell 4 Pro launch hero visual delivered under 1.3x dual-SKU budget',
        },
      },
      {
        src: './assets/portfolio/gtm-doorbell-workflow.webp',
        tag: { zh: 'W1–W8 排期表', en: '8-Week Workflow' },
        caption: {
          zh: '智能门铃 4 系列 W1–W8 跨团队上市推进排期与里程碑管控实录',
          en: 'Doorbell 4 series W1–W8 cross-functional launch workflow and milestone board',
        },
      },
      {
        src: './assets/portfolio/gtm-bw500-scene.webp',
        tag: { zh: 'Global 同步攻坚', en: 'Global Sync Visual' },
        caption: {
          zh: '小米室外摄像机 BW500 替换供应商后通过验收的户外场景视觉（国内 + Global 同步）',
          en: 'Xiaomi Outdoor Camera BW500 approved outdoor visual after strategic vendor replacement',
        },
      },
    ],
    archiveUrl: 'https://hxiaoxiao2026-del.github.io/portfoli_Aurora/projects/product-planning/',
  },
  {
    id: 'b2b-4a-industrial-films',
    index: '03',
    category: 'b2b',
    categoryLabel: { zh: 'To B 与 4A TVC', en: 'B2B & Brand Films' },
    year: '2018 — 2026',
    scope: {
      zh: 'To B 医疗与重工科技 · 明星 TVC · 30+ 4A 提案与 17 条成片',
      en: 'B2B Medical & Industrial Tech · Celebrity TVCs · 30+ Pitches & 17 Films',
    },
    title: {
      zh: '西门子超声 · 中联重科 · 中远海运 · 顺丰同城：To B 科技与 4A 品牌战役',
      en: 'Siemens Ultrasound, Zoomlion, COSCO & SF Intra-city: B2B Tech & 4A Campaigns',
    },
    subtitle: {
      zh: '兼顾精密医疗、重工制造 B2B 信赖背书与国民级明星 TVC，具备高阶提案与 Agency 统筹功底',
      en: 'Uniting B2B credibility in clinical hardware & heavy industry with celebrity TVCs and 4A pitch rigor',
    },
    summary: {
      zh: '横跨 To B 精密医疗/重工制造与头部消费品牌，累计操盘 30+ 4A 创意比稿提案与 17 条精选成片——代表作涵盖西门子超声仪器片、中联重科、中远海运、万科汽车小镇，以及顺丰同城×苏炳添、德业×海清与 70mai X800/X200 旗舰技术片。',
      en: 'Led 30+ 4A creative pitches and 17 curated brand films across B2B precision medical/industrial leaders and flagship consumer brands—including Siemens Ultrasound, Zoomlion, COSCO, Vanke Auto Town, SF Intra-city × Su Bingtian, Deye × Hai Qing, and 70mai X800/X200.',
    },
    image: './assets/portfolio/tvc-sf-sprint.webp',
    imageAlt: {
      zh: '顺丰同城急送携手苏炳添 15 秒品牌 TVC 实拍画面',
      en: 'SF Intra-city × Su Bingtian 15s brand TVC production still',
    },
    featured: true,
    primaryMetric: {
      value: '30+ / 17',
      label: { zh: 'To B 与 4A 创意提案实绩及 17 条成片交付', en: '30+ B2B & 4A Pitches · 17 Delivered Films' },
    },
    secondaryMetric: {
      value: 'To B + C',
      label: { zh: '西门子超声、中联重科、中远海运、顺丰同城与德业', en: 'Siemens, Zoomlion, COSCO, SF Intra-city & Deye' },
    },
    challenge: {
      zh: '无论是医疗超声仪器、重工机械与 4K 硬件实验室产品片，还是 15 秒明星快节奏 TVC，都需要在极短时长内兼顾「行业决策者认可的专业精度」与「大众过目不忘的视觉冲击力」，并跨导演、制片、美术与后期守住成片审美与技术准确性。',
      en: 'Whether directing a clinical ultrasound or heavy-industry B2B film or a 15-second celebrity TVC, every frame must reconcile strict enterprise accuracy with instant visual memorability under tight production budgets and schedules.',
    },
    audienceTranslation: {
      public: {
        zh: '在顺丰同城×苏炳添、德业×海清与力士《沉醉星河》中，精准绑定代言人特质与强记忆视觉钩子，放大国民级品牌认知。',
        en: 'Matched celebrity persona and crisp visual hooks in SF Intra-city × Su Bingtian, Deye × Hai Qing, and Lux to maximize mass recall.',
      },
      business: {
        zh: '在西门子超声仪器、中联重科、中远海运与万科杭州汽车小镇项目中，围绕工业精度、可靠交付与产业空间价值构建 B2B 商务信赖。',
        en: 'Focused Siemens Ultrasound, Zoomlion, COSCO, and Vanke films on operational certainty, precision engineering, and enterprise trust.',
      },
      technical: {
        zh: '在西门子医疗片与 70mai X800 超级 4K / 霍尔云台实验室篇中，将复杂医疗成像原理、光学与机械结构拆解为精确可拍的分镜与三维 CG 脚本。',
        en: 'Translated ultrasound workflows, optical systems, and Hall-effect gimbals (X800) into shooting scripts and CG storyboards faithful to engineering truth.',
      },
    },
    execution: [
      {
        zh: '独立负责 30+ To B 及消费品牌影片的创意概念提出、比稿提案 Deck 撰写与高层现场提案，深度打磨商业说服力。',
        en: 'Originated creative concepts, authored commercial pitch decks, and led live executive presentations across 30+ B2B and consumer film projects.',
      },
      {
        zh: '中标后统筹拍摄脚本深化、分镜确认，并协同导演、制片、美术、摄影及 CG 后期把控每一帧成片质感与技术边界。',
        en: 'Guided post-win scripting, storyboards, and production supervision across directors, art departments, cinematographers, and CG post.',
      },
      {
        zh: '兼具 4A 乙方制作功底与甲方市场统筹经验，能够精准撰写创意 Brief、高效管理外部 Agency/导演团队并严控预算与交付风险。',
        en: 'Combines 4A agency craft with brand-side governance—writing sharper briefs, directing external agencies cleanly, and protecting visual standards.',
      },
    ],
    postMortem: [
      {
        zh: '跨越精密医疗、重工制造、航运物流与消费科技的长期影像实战，沉淀了极高的文案审美、视觉判断力与大制作把控能力。',
        en: 'Cross-sector film production built senior-level copywriting taste, visual discernment, and executive pitch fluency.',
      },
    ],
    deliverables: {
      zh: '30+ To B 与品牌 TVC 创意案 · 17 条成片目录 · 现场比稿 Deck · 分镜脚本与拍摄监制',
      en: '30+ B2B & Brand Film Pitches · 17 Curated Films · Executive Decks · Storyboards & Supervision',
    },
    exhibits: [
      {
        src: './assets/portfolio/tvc-sf-sprint.webp',
        tag: { zh: '明星 TVC', en: 'Celebrity TVC' },
        caption: {
          zh: '顺丰同城急送 × 苏炳添 15s 品牌 TVC（速度视觉隐喻与高节奏剪辑）',
          en: 'SF Intra-city × Su Bingtian 15s TVC — speed metaphor and high-impact pacing',
        },
      },
      {
        src: './assets/portfolio/tvc-deye-haiqing.webp',
        tag: { zh: '家电品牌 TVC', en: 'Brand TVC' },
        caption: {
          zh: '德业家电 × 海清品牌 TVC 画面（国民认知与居家信任表达）',
          en: 'Deye Appliances × Hai Qing brand TVC frame',
        },
      },
      {
        src: './assets/portfolio/tvc-x800-4k.webp',
        tag: { zh: '4K 科技产品片', en: '4K Tech Film' },
        caption: {
          zh: '70mai X800《超级 4K》与霍尔云台科技视觉产品片画面',
          en: '70mai X800 Super 4K & Hall-Effect Gimbal product launch film frame',
        },
      },
    ],
    archiveUrl: 'https://hxiaoxiao2026-del.github.io/portfoli_Aurora/projects/video-tvc/',
  },
  {
    id: 'brand-cis-three-tier',
    index: '04',
    category: 'brand',
    categoryLabel: { zh: '品牌体系与官网', en: 'Brand & Owned Media' },
    year: '2024 — 2025',
    scope: {
      zh: '品牌定位与 CIS · 三端战略 · 全年 4 大事件 + 17 节点',
      en: 'Brand CIS · 3-Tier Positioning · 4 Annual Events + 17 Nodes',
    },
    title: {
      zh: '70mai 品牌 CIS 识别体系、三端定位与全年整合传播架构',
      en: '70mai Brand CIS Architecture, 3-Tier Positioning & Annual Integrated Strategy',
    },
    subtitle: {
      zh: '同步定义消费端、行业渠道与生态体系三层认知，建立可复用的组织协同与复盘风控',
      en: 'Aligning consumer, industry channel, and ecosystem positioning with repeatable governance',
    },
    summary: {
      zh: '系统性产出 12 章节市场品牌战略总纲：涵盖品牌定位、CIS 识别推进、全年 4 大品牌事件、17 场营销节点、多业务线自媒体/PR 矩阵与「品牌十大印记」，并前置设计月度/半年度复盘与风控机制。',
      en: 'Authored a 12-chapter brand & marketing masterplan spanning 3-tier positioning, CIS rollout, 4 quarterly flagship events, 17 retail nodes, owned/PR matrices, 10 brand signatures, and structured review & risk governance.',
    },
    image: './assets/portfolio/strat-events.webp',
    imageAlt: {
      zh: '70mai 全年整合传播战役架构与四大品牌事件规划原稿',
      en: '70mai annual integrated campaign architecture and 4 brand events strategy slide',
    },
    primaryMetric: {
      value: '3-Tier',
      label: { zh: '消费端 / 行业渠道 / 生态三端品牌定位架构', en: 'Consumer / Channel / Ecosystem Positioning' },
    },
    secondaryMetric: {
      value: '4 + 17',
      label: { zh: '全年四大品牌事件与 17 场营销节点三级资源分配', en: '4 Quarterly Events & 17 Tiered Campaign Nodes' },
    },
    challenge: {
      zh: '当生态链企业向独立技术品牌演进，容易出现消费端、行业渠道与生态协同认知割裂，以及车载、储能、智能生活多业务线内容产能和视觉规范不统一的组织瓶颈。',
      en: 'Scaling from an ecosystem hardware maker into an independent tech brand risked fragmented perception across consumers, B2B channels, and multi-line teams (automotive, energy storage, smart living).',
    },
    audienceTranslation: {
      public: {
        zh: '面向大众确立鲜明的科技出行品牌个性与语言体系，通过全年四大季度事件制造持续话题与社交记忆点。',
        en: 'Defined a distinct consumer tech voice and visual language sustained by four quarterly tentpole events.',
      },
      business: {
        zh: '面向行业与渠道伙伴强化专业影像标杆定位与线下终端规范，为多品类扩张提供高端信任背书。',
        en: 'Reinforced premium imaging leadership and offline touchpoint consistency across channel partners.',
      },
      technical: {
        zh: '推动市场与客服前置介入产品立项阶段，将真实用户反馈与产研路线同步纳入产品故事与卖点规划。',
        en: 'Embedded marketing and customer-voice insights upstream into product kickoff so R&D roadmaps and brand storytelling stay aligned.',
      },
    },
    execution: [
      {
        zh: '制定 CIS 品牌识别体系建设节奏与校验节点，系统沉淀视觉、文案、IP、产品与终端十大品牌印记。',
        en: 'Defined CIS implementation milestones, QA gates, and governance for 10 long-term brand signatures.',
      },
      {
        zh: '构建车载、储能与智能生活自媒体矩阵及 PR 节奏，规划重要/次要/日常三级资源投放模型覆盖全年 17 场营销节点。',
        en: 'Structured multi-line social and PR matrices with a 3-tier resource allocation model across 17 annual nodes.',
      },
      {
        zh: '建立市场、设计与电商三方统一模板、审校 SOP 及月度/半年度调研复盘，同步预设渠道过渡与产能风控方案。',
        en: 'Standardized cross-team templates, review SOPs, monthly/semi-annual audits, and risk mitigation plans.',
      },
    ],
    postMortem: [
      {
        zh: '推动团队从单点项目执行升级为体系化品牌资产运营，让多产品线并行发布具备统一的策略母本与审校基准。',
        en: 'Shifted marketing operations from isolated launches to unified brand-equity governance scalable across lines.',
      },
      {
        zh: '以月度复盘与半年度品牌调研形成持续优化闭环，提高跨部门协作效率与渠道投入确定性。',
        en: 'Paired monthly campaign reviews with semi-annual user tracking to continually sharpen channel mix and ROI.',
      },
    ],
    deliverables: {
      zh: '12 章节品牌战略总纲 · CIS 校验规范 · 4 大事件与 17 节点日历 · 组织协同与风控体系',
      en: '12-Chapter Brand Strategy · CIS Governance · Annual Campaign Calendar · Cross-Team SOPs',
    },
    exhibits: [
      {
        src: './assets/portfolio/strat-positioning.webp',
        tag: { zh: '三端定位原稿', en: '3-Tier Positioning' },
        caption: {
          zh: '市场品牌战略原稿：消费端 / 行业端 / 生态端三层品牌定位与价值拆解',
          en: 'Original strategy slide: Consumer, Industry, and Ecosystem 3-tier positioning matrix',
        },
      },
      {
        src: './assets/portfolio/strat-events.webp',
        tag: { zh: '整合事件架构', en: 'Annual Events' },
        caption: {
          zh: '脉冲式大事件 + 矩阵化长线运营规划（全年四大核心品牌事件节奏）',
          en: 'Pulsed tentpole events + always-on matrix architecture across 4 quarterly waves',
        },
      },
      {
        src: './assets/portfolio/strat-review.webp',
        tag: { zh: '复盘与风控机制', en: 'Review & Risk' },
        caption: {
          zh: '月度复盘、半年度品牌调研及渠道过渡/内容产能风控预案原稿',
          en: 'Monthly/semi-annual review cadence and channel/capacity risk control slide',
        },
      },
    ],
    archiveUrl: 'https://hxiaoxiao2026-del.github.io/portfoli_Aurora/projects/marketing-strategy/',
  },
  {
    id: 'owned-media-4k-hub-ip',
    index: '05',
    category: 'brand',
    categoryLabel: { zh: '品牌体系与官网', en: 'Brand & Owned Media' },
    year: '2022 — 2025',
    scope: {
      zh: '官网 0-to-1 重构 · 首个 4K 影像平台 · MaiX 品牌 IP 与线下快闪',
      en: 'Website 0-to-1 · First 4K Proof Hub · MaiX IP & Offline Pop-Ups',
    },
    title: {
      zh: '70mai 官网重构、首个 4K 影像平台与 MaiX 品牌 IP 体系建设',
      en: '70mai Website Redesign, First 4K Proof Hub & MaiX IP Ecosystem',
    },
    subtitle: {
      zh: '以「真实能力可视化平台 + 拟人化超级符号」沉淀长期官方阵地与线上线下自发传播',
      en: 'Pairing a verifiable 4K technical showcase hub with a humanized brand IP for lasting O2O affinity',
    },
    summary: {
      zh: '从 0 到 1 主导 70mai 国内官网信息架构、核心产品专题（M800 / X200 等）及前后端开发验收，首创 4K 影像内容平台集中沉淀真实画质实证；同步孵化企业 IP「MaiX 迈克斯」并延展至动画短片与线下快闪事件。',
      en: 'Spearheaded 70mai’s official website rebuild from IA to engineering QA, pioneered its first 4K real-footage hub (M800/X200), and built the MaiX brand IP across launch animations and offline pop-up events.',
    },
    image: './assets/portfolio/brand-website.webp',
    imageAlt: {
      zh: '70mai 品牌官网与旗舰产品专题页面矩阵',
      en: '70mai official brand website and flagship product page showcase',
    },
    primaryMetric: {
      value: '0 → 1',
      label: { zh: '主导品牌官网重构与首个 4K 实拍内容平台上线', en: 'Led Website Rebuild & First 4K Proof Platform' },
    },
    secondaryMetric: {
      value: 'BGC + IP',
      label: { zh: '统筹官网、公号、微博、抖音内容审校与 MaiX 线下快闪', en: 'Unified Owned Channels, QA Governance & MaiX Pop-Ups' },
    },
    challenge: {
      zh: '硬科技品牌容易在新品发布窗口外缺乏权威官方展示枢纽与情感记忆锚点，导致用户、媒体与渠道难以直观校验真实技术实力，也缺乏能跨品类延展的品牌超级符号。',
      en: 'Hardware brands often lose momentum outside launch weeks without an authoritative owned proof hub or a recognizable emotional brand symbol capable of spanning product lines.',
    },
    audienceTranslation: {
      public: {
        zh: '以调皮、机智的星际小熊「MaiX 迈克斯」承载品牌人格，通过角色设定、动画短片与线下快闪降低科技距离感，激发社交互动。',
        en: 'Humanized the brand via MaiX—a playful, clever character deployed across debut animations, merchandise, and pop-up events.',
      },
      business: {
        zh: '重构官网首页及旗舰产品专题页，为媒体记者、渠道代理与跨界合作方提供标准、可信的官方叙事入口。',
        en: 'Delivered a flagship website architecture (homepage + M800/X200 hubs) giving press and distributors an authoritative brand showcase.',
      },
      technical: {
        zh: '首创「4K 影像内容平台」，将夜间、逆光、高速等真实行车原片结构化呈现于官网，让技术爱好者直接在线检验光学实力。',
        en: 'Built the first 4K Footage Platform organizing unedited night, backlit, and high-speed captures directly on the official site for transparent peer verification.',
      },
    },
    execution: [
      {
        zh: '全程负责官网信息架构、旗舰产品文案、视觉评审与开发联调验收，确保线上交互质感与高端品牌定位一致。',
        en: 'Owned site IA, flagship copywriting, art direction, and front-end/back-end QA through production release.',
      },
      {
        zh: '统筹官方公众号、微博、抖音内容规划与全平台 BGC 审校，把控技术准确性、品牌一致性与内容安全。',
        en: 'Directed WeChat, Weibo, and Douyin editorial output alongside strict technical-accuracy and brand-safety BGC reviews.',
      },
      {
        zh: '规划 MaiX IP「角色亮相 → 线下快闪与联合营销 → 新品续篇与社群文化」三阶段长线运营方案。',
        en: 'Structured MaiX’s 3-phase IP lifecycle from origin story to offline pop-up activation and ongoing launch integration.',
      },
    ],
    postMortem: [
      {
        zh: '官网与 4K 影像内容平台成为新品发布、媒体引用与渠道洽谈的长期中枢资产，持续降低重复解释成本。',
        en: 'The website and 4K hub became durable reference infrastructure for product launches, press citations, and partner conversations.',
      },
      {
        zh: '基于用户反馈持续迭代官网及社媒话术，建立「发布 → 反馈 → 卖点优化」的内容运营闭环。',
        en: 'Continuously refined product narratives from real audience feedback, tightening conversion clarity across owned channels.',
      },
    ],
    deliverables: {
      zh: '品牌官网重构与验收 · 4K 影像内容平台 · MaiX IP 设定/短片/周边 · 全平台 BGC 审校规范',
      en: 'Website IA & Launch · 4K Footage Hub · MaiX IP Bible & Film · BGC Editorial QA',
    },
    exhibits: [
      {
        src: './assets/portfolio/web-homepage.webp',
        tag: { zh: '官网首页重构', en: 'Flagship Homepage' },
        caption: {
          zh: '70mai 官方品牌首页整体信息架构与视觉落地效果',
          en: '70mai official brand homepage IA and final production design',
        },
      },
      {
        src: './assets/portfolio/web-x200-4k.webp',
        tag: { zh: '首个 4K 影像平台', en: '4K Proof Hub' },
        caption: {
          zh: 'X200 专题与行业首个 4K 实拍影像内容平台展示页',
          en: 'X200 flagship showcase and first 4K real-footage proof platform',
        },
      },
      {
        src: './assets/portfolio/maix-story.webp',
        tag: { zh: 'MaiX 品牌 IP', en: 'MaiX Brand IP' },
        caption: {
          zh: '企业 IP「MaiX 迈克斯」人设故事、三视图与新品融合应用手册',
          en: 'MaiX brand character bible, worldview storytelling, and product integration',
        },
      },
    ],
    archiveUrl: 'https://hxiaoxiao2026-del.github.io/portfoli_Aurora/projects/brand-website/',
  },
  {
    id: 'a810-gtm-postmortem',
    index: '06',
    category: 'gtm',
    categoryLabel: { zh: '全球 GTM 与攻坚', en: 'Global GTM & Review' },
    year: '2024 — 2025',
    scope: {
      zh: 'TAM/SAM/SOM 复盘 · 宠物 2 代四维定价与中英双语页 · 跨春节 3 个月破局',
      en: 'TAM/SAM/SOM Audit · 4D Pricing & Bilingual Pages · 3-Month CNY Crunch',
    },
    title: {
      zh: 'A810 深度复盘审计 & 米家宠物 2 代定价、双语页与跨春节排期破局',
      en: 'A810 GTM Audit & Mijia Pet 2 Pricing, Bilingual Launch & CNY Timeline Recovery',
    },
    subtitle: {
      zh: '从海外 PCWorld 评测交叉校验、四维定价建模到跨春节供应链停工期的实战复盘方法论',
      en: 'From PCWorld overseas benchmark audits and 4-factor pricing models to shipping across Spring Festival shutdowns',
    },
    summary: {
      zh: '集中展现策略深度与复盘闭环：① 对 A810 上市原案做二次审计，拆解 A800 流失漏斗、引入 PCWorld 海外实测交叉验证与 TAM/SAM/SOM 回测；② 在米家宠物饮水机 2 建立四维定价模型并交付中英双语详情页，在喂食器 2 可视版中攻克跨春节仅 3 个月极密排期。',
      en: 'Demonstrates analytical and operational depth: (1) audited A810’s launch with A800 churn funnels, PCWorld overseas review cross-checks, and TAM/SAM/SOM back-testing; (2) built a 4-dimension pricing model + bilingual CN/EN detail pages for Mijia Pet Fountain 2 and shipped Feeder 2 Visual across a 3-month Spring Festival freeze.',
    },
    image: './assets/portfolio/a810-parking.webp',
    imageAlt: {
      zh: '70mai A810 旗舰影像与停车安防实证视觉',
      en: '70mai A810 flagship imaging and parking security proof visual',
    },
    primaryMetric: {
      value: 'TAM→SOM',
      label: { zh: 'A810 上市研判回测 · 90 天 GTM 节奏与 65% 老客意向拆解', en: 'A810 Sizing Back-Test · 90-Day Rollout & 65% Cohort Audit' },
    },
    secondaryMetric: {
      value: 'CN / EN',
      label: { zh: '宠物饮水机 2 四维定价 + 双语页 · 喂食器 2 跨春节 3 个月交付', en: 'Pet Fountain 2 4D Pricing + Bilingual Page · 3-Mo CNY Delivery' },
    },
    challenge: {
      zh: '重大新品不仅要打赢上市期，更要解决底层商业与运营硬骨头：A810 存在老客调研（65% 升级意向）与平台高新客结构的偏差，需冷静暴露信息缺口；米家宠物饮水机 2 需消化原第三方生态一代历史客诉并搭建海内外双语承接；喂食器 2 可视版更面临 3 个月极限周期且横跨春节供应链停工。',
      en: 'Sustainable growth requires solving unglamorous commercial realities: reconciling A810’s 65% existing-user survey bias against platform new buyers, absorbing legacy 3rd-party v1 customer tickets while building CN/EN pages for Pet Fountain 2, and shipping Feeder 2 Visual in 3 months across the Spring Festival shutdown.',
    },
    audienceTranslation: {
      public: {
        zh: '宠物喂食器 2 可视版摒弃竞品侧拍盲区，提炼「黄金俯拍镜头，出粮余粮一览无余」直击养宠焦虑，并组合「水粮全家桶」套组拉升转化。',
        en: 'Differentiated Feeder 2 Visual with an overhead "golden-eye" bowl camera (zero blind spot vs. rivals’ side lenses) and bundled a Water+Food combo GTM.',
      },
      business: {
        zh: '饮水机 2 建立 BOM 成本、竞品价格带、小米平台扣点与渠道空间「四维定价模型」；A810 重构同一口径 TAM→SAM→SOM 并以渠道净销量回测。',
        en: 'Built a 4-factor pricing model (BOM, rivals, Xiaomi margin, channel space) for Fountain 2 and standardized TAM→SAM→SOM net-sales back-testing for A810.',
      },
      technical: {
        zh: 'A810 引入 PCWorld 等海外专业评测交叉审计光学表现并梳理 90 天 GTM 漏斗；饮水机 2 跨公司拉通研发与客服吸收一代历史工单，逐项反哺二代卖点验证。',
        en: 'Cross-audited A810 optics against PCWorld overseas reviews across a 90-day rollout funnel, and ran a cross-company task force to turn legacy v1 support tickets into v2 product proof.',
      },
    },
    execution: [
      {
        zh: 'A810 深度复盘：拆解 A800 流失原因与购买漏斗、绘制 90 天上市节奏矩阵，明确逐阶段「复盘建议」与「信息缺口」清单。',
        en: 'A810 Post-Mortem: mapped A800 churn drivers and buyer funnels, charted the 90-day GTM rollout, and logged explicit recommendations and data gaps.',
      },
      {
        zh: '米家宠物饮水机 2：以四维定价模型锚定价格策略，跨公司消化一代客诉痛点，同步交付中文与英文双语产品详情页。',
        en: 'Mijia Pet Fountain 2: anchored pricing via the 4-factor model, resolved v1 ecosystem complaints cross-company, and delivered both Chinese and English product detail pages.',
      },
      {
        zh: '米家宠物喂食器 2 可视版：面对横跨春节停工的 3 个月极限排期，前置锁定核心卖点与视觉制作资源，按期上线并登顶品类前列。',
        en: 'Mijia Pet Feeder 2 Visual: front-loaded messaging and visual production ahead of the Spring Festival freeze to ship on time within 3 months.',
      },
    ],
    postMortem: [
      {
        zh: '复盘审计框架直接沉淀为团队立项与上市前置审核清单，显著减少调研失真、渠道错配与安装/售后流失。',
        en: 'Turned the audit ledger into mandatory pre-launch gates, curbing survey bias, channel mismatch, and post-purchase friction.',
      },
      {
        zh: '米家宠物饮水机 2 与喂食器 2 可视版上市后形成高口碑「水粮全家桶」协同效应，长期稳居米家养宠热卖榜前列。',
        en: 'Fountain 2 and Feeder 2 Visual created strong bundle synergy and sustained top rankings in Mijia’s smart pet care category.',
      },
    ],
    deliverables: {
      zh: 'A810 研判与 90 天节奏复盘 · 四维定价模型 · 中英双语详情页 · 跨春节排期方案',
      en: 'A810 Audit & 90-Day Rollout · 4D Pricing Model · CN/EN Detail Pages · CNY Schedule Plan',
    },
    exhibits: [
      {
        src: './assets/portfolio/gtm-a810-funnel.webp',
        tag: { zh: 'A800 流失与漏斗', en: 'Churn & Funnel' },
        caption: {
          zh: 'A810 上市策划原稿：A800 老客流失分析与核心购买转化漏斗拆解',
          en: 'A810 GTM slide: A800 existing-user churn diagnosis and conversion funnel',
        },
      },
      {
        src: './assets/portfolio/gtm-a810-rollout.webp',
        tag: { zh: '90 天 GTM 节奏', en: '90-Day GTM' },
        caption: {
          zh: 'A810 90 天分阶段上市传播排期与媒体/渠道承接规划原稿',
          en: 'A810 90-day phased GTM rollout and media-to-retail orchestration slide',
        },
      },
      {
        src: './assets/portfolio/joint-pet-launch.webp',
        tag: { zh: '米家宠物 2 代上市', en: 'Mijia Pet Launch' },
        caption: {
          zh: '米家智能宠物饮水机 2 & 喂食器 2 可视版上市传播与「水粮全家桶」联动实绩',
          en: 'Mijia Smart Pet Fountain 2 & Feeder 2 Visual integrated launch showcase',
        },
      },
    ],
    archiveUrl: 'https://hxiaoxiao2026-del.github.io/portfoli_Aurora/projects/product-planning/',
  },
];

export const FEATURED_REELS: MediaReelItem[] = [
  {
    id: 'reel-sf-sprint',
    title: { zh: '顺丰同城急送 × 苏炳添 15s TVC', en: 'SF Intra-city × Su Bingtian 15s TVC' },
    client: { zh: '顺丰同城 · 4A 品牌影片', en: 'SF Intra-city · 4A TVC' },
    format: { zh: '明星商业 TVC', en: 'Celebrity TVC' },
    image: './assets/portfolio/tvc-sf-sprint.webp',
    archiveUrl: 'https://hxiaoxiao2026-del.github.io/portfoli_Aurora/projects/video-tvc/',
  },
  {
    id: 'reel-deye-haiqing',
    title: { zh: '德业家电 × 海清品牌 TVC', en: 'Deye Appliances × Hai Qing TVC' },
    client: { zh: '德业股份 · 4A 品牌影片', en: 'Deye · 4A Brand Film' },
    format: { zh: '代言人品牌片', en: 'Endorsement TVC' },
    image: './assets/portfolio/tvc-deye-haiqing.webp',
    archiveUrl: 'https://hxiaoxiao2026-del.github.io/portfoli_Aurora/projects/video-tvc/',
  },
  {
    id: 'reel-chenronghui',
    title: { zh: '70mai × 摄影师陈荣辉影像合作片', en: '70mai × Photographer Chen Ronghui Film' },
    client: { zh: '70mai · 跨界纪实合作', en: '70mai · Documentary Collab' },
    format: { zh: '大师背书短片', en: 'Master Documentary' },
    image: './assets/portfolio/tvc-chenronghui.webp',
    archiveUrl: 'https://hxiaoxiao2026-del.github.io/portfoli_Aurora/projects/video-tvc/',
  },
  {
    id: 'reel-x800-4k',
    title: { zh: '70mai X800 超级 4K 与霍尔云台系列片', en: '70mai X800 Super 4K & Gimbal Series' },
    client: { zh: '70mai · 旗舰新品发布', en: '70mai · Flagship Launch' },
    format: { zh: '4 支系列产品片', en: '4-Film Tech Series' },
    image: './assets/portfolio/tvc-x800-4k.webp',
    archiveUrl: 'https://hxiaoxiao2026-del.github.io/portfoli_Aurora/projects/video-tvc/',
  },
];

export const ARCHIVE_LINKS: ArchiveDirectoryLink[] = [
  {
    id: 'arch-planning',
    count: '12 Models',
    title: { zh: '产品上市策划目录（GTM 原档）', en: 'Product Launch GTM Catalog' },
    description: {
      zh: 'A810 / A810 Plus / M800 / X800 / 门铃 4&4Pro / BW500 / 宠物 2 代等完整策划复盘',
      en: 'Full GTM dossiers for A810, M800, X800, Doorbell 4/4 Pro, BW500 & Mijia Pet 2',
    },
    image: './assets/portfolio/archive-launch-catalog.webp',
    imageAlt: {
      zh: '12 款核心硬件产品上市策划目录网格展示图',
      en: '12-model hardware product launch catalog showcase preview',
    },
    imageFit: 'cover',
    href: 'https://hxiaoxiao2026-del.github.io/portfoli_Aurora/projects/product-planning/',
  },
  {
    id: 'arch-video',
    count: '17 Films',
    title: { zh: '品牌视频与 TVC 精选库', en: 'Brand Films & TVC Library' },
    description: {
      zh: '顺丰×苏炳添、德业×海清、70mai×陈荣辉、云南色彩之旅、X800/X200 等 17 条成片',
      en: '17 curated films: SF × Su Bingtian, Deye × Hai Qing, Chen Ronghui, X800 & X200',
    },
    image: './assets/portfolio/tvc-hero-poster.webp',
    imageAlt: {
      zh: '品牌视频与 4K 旗舰 TVC 精选库成片视觉封面',
      en: 'Curated brand films and 4K flagship TVC library visual cover',
    },
    href: 'https://hxiaoxiao2026-del.github.io/portfoli_Aurora/projects/video-tvc/',
  },
  {
    id: 'arch-posters',
    count: '103 Posters',
    title: { zh: '视觉海报全集（含海外版）', en: 'Product Poster Archive (Incl. Overseas)' },
    description: {
      zh: '覆盖 11 个型号共 103 张视觉主图与卖点海报（含 A800SE 海外版、X800、M800 等）',
      en: '103 key visuals across 11 models including A800SE Overseas, X800 & M800',
    },
    image: './assets/portfolio/m800-render.webp',
    imageAlt: {
      zh: '70mai M800 精密光学硬件爆炸渲染海报实绩',
      en: '70mai M800 precision optical hardware exploded render poster',
    },
    href: 'https://hxiaoxiao2026-del.github.io/portfoli_Aurora/projects/ecommerce-collection/',
  },
  {
    id: 'arch-details',
    count: '12 × Dual',
    title: { zh: '电商产品详情页（手淘 + PC / 双语）', en: 'E-Commerce Detail Pages (Mobile + PC / Bilingual)' },
    description: {
      zh: '12 款产品双端详情页，含米家宠物饮水机 2 中英双语页、BW400 Pro Global 与 TP07',
      en: '12 mobile + PC pages including bilingual Pet Fountain 2, BW400 Pro Global & TP07',
    },
    image: './assets/portfolio/archive-detail-pages.webp',
    imageAlt: {
      zh: '产品详情页案例深色移动端与双端实景展示图',
      en: 'Dark-mode mobile and desktop e-commerce product detail pages showcase',
    },
    imageFit: 'contain',
    href: 'https://hxiaoxiao2026-del.github.io/portfoli_Aurora/projects/product-details/',
  },
  {
    id: 'arch-strategy',
    count: '12 Slides',
    title: { zh: '品牌战略与全年整合营销规划', en: 'Brand Strategy & Annual Marketing Plan' },
    description: {
      zh: '三端定位、CIS 推进、4 大品牌事件、17 场营销节点、品牌十大印记与复盘风控',
      en: '3-tier positioning, CIS roadmap, 4 events, 17 nodes, 10 signatures & review controls',
    },
    image: './assets/portfolio/strat-positioning.webp',
    imageAlt: {
      zh: '70mai 品牌战略总纲与 To C / To B / To Mi 三端定位原稿',
      en: '70mai brand strategy masterplan and 3-tier positioning slide',
    },
    imageFit: 'contain',
    href: 'https://hxiaoxiao2026-del.github.io/portfoli_Aurora/projects/marketing-strategy/',
  },
  {
    id: 'arch-website-ip',
    count: 'Web + IP',
    title: { zh: '70mai 官网 / 4K 平台 & MaiX IP 归档', en: '70mai Website, 4K Hub & MaiX IP Archives' },
    description: {
      zh: '官网 0-to-1 重构专题页、行业首个 4K 影像内容平台与 MaiX 品牌 IP 体系全案',
      en: '0-to-1 brand website, first 4K footage hub & MaiX character IP documentation',
    },
    image: './assets/portfolio/web-x200-4k.webp',
    imageAlt: {
      zh: '70mai 品牌官网 X200 专题页与行业首个 4K 影像内容平台界面',
      en: '70mai brand website X200 landing page and 4K footage platform interface',
    },
    href: 'https://hxiaoxiao2026-del.github.io/portfoli_Aurora/projects/brand-website/',
  },
];

export const NARRATIVE_SCENARIOS: NarrativeScenario[] = [
  {
    id: 'hardware',
    label: { zh: '已验证实战：智能光学硬件（70mai / 小米）', en: 'Proven Track Record: Smart Optical Hardware' },
    contextTitle: {
      zh: '如何把 IMX678 传感器与 4K 影像算法，转译为三层人群共同认可的品牌资产',
      en: 'How IMX678 optical sensors & 4K algorithms were translated across three distinct audiences',
    },
    contextSummary: {
      zh: '基于 70mai A810 / M800 与小米生态链多款 S 级旗舰实战沉淀，避免「一套通稿打天下」，针对不同决策语境精准切换叙事粒度与证据形式。',
      en: 'Distilled from 70mai A810/M800 and Xiaomi ecosystem S-tier launches—replacing one-size-fits-all copy with audience-calibrated proof and channel rhythms.',
    },
    layers: [
      {
        id: 'public',
        code: '01',
        title: { zh: '面向大众 · 公众感知', en: 'General Public · Cultural Resonance' },
        role: { zh: '建立情感连接、事件话题与破圈记忆点', en: 'Build emotional resonance, cultural topics & organic sharing' },
        coreQuestion: {
          zh: '这项技术与我的真实生活、审美或安全感有什么关系？',
          en: 'Why does this technology matter to my daily life, emotion, or peace of mind?',
        },
        narrativeStrategy: {
          zh: '去参数化、强场景化：将 4K 暗光画质升维为「记录沿途色彩与家人旅程」的情感共鸣，借助《云南色彩之旅》《南疆行》公路事件与 MaiX 品牌 IP 激发自发扩散。',
          en: 'De-jargonize specs into human scenes: frame 4K low-light imaging around road journeys and family memory via Yunnan/Xinjiang cultural campaigns and MaiX IP storytelling.',
        },
        proofMechanism: {
          zh: '电影级人文短片 + 极端地貌实拍视觉奇观 + 真实车主口碑故事',
          en: 'Human-centric brand films + dramatic landscape footage + authentic owner stories',
        },
        channelMix: {
          zh: '品牌 TVC · 小红书/抖音话题挑战 · 影像艺术展陈 · 跨界文化媒体',
          en: 'Brand TVC · Xiaohongshu & Douyin · Art Exhibitions · Lifestyle & Culture Media',
        },
        headlineSample: {
          zh: '「不只记录意外，更留住一路奔赴的光影与色彩。」',
          en: '“Capture more than the unexpected—preserve every hue of the journey.”',
        },
      },
      {
        id: 'business',
        code: '02',
        title: { zh: '面向行业客户 · 商业价值', en: 'Industry & Enterprise · Commercial Value' },
        role: { zh: '强化专业信赖、品类标杆与确定性回报', en: 'Establish category leadership, reliability & commercial certainty' },
        coreQuestion: {
          zh: '为什么它值得渠道投入、行业合作与长期信任？',
          en: 'Why is this platform defensible, reliable, and commercially rewarding to partner with?',
        },
        narrativeStrategy: {
          zh: '凸显品类领先位置、权威机构背书与稳定交付能力：通过 CIS 品牌识别体系、摄影大师陈荣辉与影像上海艺博会背书，为国内外渠道与 B2B 伙伴提供溢价底气。',
          en: 'Foreground category authority, institutional partnerships, and consistent delivery—using CIS governance, Photofairs presence, and #1 bestseller proof to strengthen B2B partner conviction.',
        },
        proofMechanism: {
          zh: '品类热卖榜排名 + 行业权威展陈与摄影大师联名 + 标准化国内/Global 物料包',
          en: '#1 category rankings + authoritative exhibition/master co-branding + standardized Launch Kits',
        },
        channelMix: {
          zh: '行业峰会与艺博会 · 权威财经/产业媒体 · 官方旗舰官网 · 渠道赋能手册',
          en: 'Industry Expos · Trade & Business Press · Official Flagship Hub · Partner Enablement',
        },
        headlineSample: {
          zh: '「以专业影像标准重塑车载硬件天花板，助力全球伙伴赢得高端增长。」',
          en: '“Redefining automotive imaging standards to drive premium growth for global partners.”',
        },
      },
      {
        id: 'developer',
        code: '03',
        title: { zh: '面向极客与专业人群 · 技术实证', en: 'Tech Enthusiasts & Experts · Verifiable Proof' },
        role: { zh: '提供透明基准、底层逻辑与硬核认同', en: 'Deliver transparent benchmarks, architecture clarity & peer respect' },
        coreQuestion: {
          zh: '底层硬件与算法究竟领先在哪里？有没有未经修饰的实测证据？',
          en: 'Where is the real architectural breakthrough, and can I verify it without marketing spin?',
        },
        narrativeStrategy: {
          zh: '克制宣传、开放原片：采用「6,000 公里实测 → 13 项同场景动态原片对比 → Sony IMX678 传感器与算法拆解」逻辑，结合 PCWorld 等海外评测让专业人群自行验证技术代差。',
          en: 'Drop hype and show raw evidence: follow a strict "6,000 km road test → 13 side-by-side raw captures → chipset teardown" flow cross-checked with PCWorld reviews inside an open 4K hub.',
        },
        proofMechanism: {
          zh: '4K 无修饰实拍原片库 + 13 项同场景竞品对照 + 海外权威垂媒（PCWorld）实测交叉验证',
          en: 'Unedited 4K raw archive + 13 controlled rival comparisons + PCWorld overseas benchmark cross-checks',
        },
        channelMix: {
          zh: '头部科技垂媒（中关村在线/数字尾巴/PCWorld） · 官网 4K 实测平台 · 专业评测 KOL',
          en: 'Tier-1 Tech Media (ZOL/Dgtle/PCWorld) · Owned 4K Proof Hub · Technical Reviewers',
        },
        headlineSample: {
          zh: '「Sony IMX678 硬件底气，全链路暗光原片直出对比验证。」',
          en: '“Sony IMX678 optical architecture—validated through unedited low-light side-by-side captures.”',
        },
      },
    ],
  },
  {
    id: 'embodied_ai',
    label: { zh: '迁移推演：具身基础大模型（Embodied AI）全球发布', en: 'Strategic Transfer: Embodied Foundation Model Global Launch' },
    contextTitle: {
      zh: '将成熟的技术转译与全球整合操盘体系，迁移至具身智能模型与机器人发布战役',
      en: 'Applying the proven 3-tier translation & global GTM operating system to Embodied AI model launches',
    },
    contextSummary: {
      zh: '面对具身基础大模型这一前沿赛道，最大的品牌挑战在于平衡「科幻想象」与「真实技术边界」。以下推演展示我如何面向全球三类核心受众设计分层发布架构。',
      en: 'In frontier embodied AI, brand marketing must bridge visionary ambition with strict engineering honesty. This blueprint demonstrates how my playbook structures a global model & robotics launch.',
    },
    layers: [
      {
        id: 'public',
        code: '01',
        title: { zh: '面向大众 · 公众感知', en: 'General Public · Human-Centered Trust' },
        role: { zh: '消除冰冷距离感，建立可理解、有温度的具身智能未来共识', en: 'Replace sci-fi anxiety with relatable, trustworthy real-world utility' },
        coreQuestion: {
          zh: '具身大模型进入物理世界后，如何真正帮到普通人的日常生活？',
          en: 'When embodied models enter the physical world, how do they genuinely help human life?',
        },
        narrativeStrategy: {
          zh: '以「一镜到底的真实生活任务」取代炫技特效：围绕家庭服务、康养陪伴或城市生活微场景策划全球纪实短片与线下可交互体验事件，传递安全、自然、可信赖的技术人文感。',
          en: 'Favor single-take real-world tasks over CGI spectacle: anchor global documentary shorts and interactive offline pop-ups around everyday care and living scenarios to build warmth and trust.',
        },
        proofMechanism: {
          zh: '真实环境无剪辑任务纪实 + 线下开放体验事件 + 大众科技媒体深度故事',
          en: 'Uncut real-environment task documentaries + live public demos + mainstream tech features',
        },
        channelMix: {
          zh: '全球发布主影片 · YouTube / X / 抖音 / 小红书 · 城市地标线下体验事件 · 国际主流媒体',
          en: 'Global Launch Film · YouTube / X / Douyin / Xiaohongshu · City Live Demos · Global Press',
        },
        headlineSample: {
          zh: '「让通用智能走出屏幕，真正理解并温柔托举现实世界。」',
          en: '“Bringing general intelligence beyond the screen—to understand and assist the physical world.”',
        },
      },
      {
        id: 'business',
        code: '02',
        title: { zh: '面向行业客户 · 商业价值', en: 'Industry Clients · Deployment Certainty' },
        role: { zh: '验证泛化能力、场景 ROI 与规模化落地可靠性', en: 'Prove task generalization, operational ROI & enterprise scalability' },
        coreQuestion: {
          zh: '相比传统自动化，具身基础大模型能解决哪些非标场景痛点并跑通商业闭环？',
          en: 'What unstructured real-world bottlenecks does this embodied model solve with viable ROI?',
        },
        narrativeStrategy: {
          zh: '聚焦「长尾非标场景泛化 + 跨本体适配效率」：围绕商业服务、精密制造、物流与康养等标杆试点，输出可量化的任务成功率、部署周期与安全冗余案例白皮书。',
          en: 'Focus on unstructured task generalization and cross-embodiment transfer: showcase lighthouse pilots in services, manufacturing, and logistics with hard task-completion rates and deployment speed.',
        },
        proofMechanism: {
          zh: '标杆客户实地部署案例 + 跨场景泛化数据面板 + 安全与合规验证报告',
          en: 'Lighthouse enterprise pilot case studies + generalization benchmarks + safety assurance briefs',
        },
        channelMix: {
          zh: '世界人工智能大会/CES/国际机器人峰会 · 行业解决方案白皮书 · LinkedIn 与全球财经科技媒体',
          en: 'WAIC / CES / Global Robotics Summits · Enterprise Whitepapers · LinkedIn & Tier-1 Business Press',
        },
        headlineSample: {
          zh: '「一次泛化训练，跨越多元非标场景——迈向可规模交付的具身生产力。」',
          en: '“Generalize once, deploy across unstructured environments—embodied intelligence ready for scale.”',
        },
      },
      {
        id: 'developer',
        code: '03',
        title: { zh: '面向开发者 · 专业技术表达', en: 'Developers & Researchers · Technical Credibility' },
        role: { zh: '赢得全球 AI 研究者与机器人开发者社区的尊重与生态参与', en: 'Earn peer respect and ecosystem adoption across global AI & robotics builders' },
        coreQuestion: {
          zh: '模型架构、多模态空间理解、真机数据闭环与开放工具链有何本质突破？',
          en: 'What is genuinely novel in the model architecture, spatial reasoning, real-world data loop, and SDK?',
        },
        narrativeStrategy: {
          zh: '拒绝加速剪辑与科幻透支，坚持「工程师对工程师」的克制表达：同步技术报告、开源基准与 1x 原速真机失败/自纠错实录，确保品牌表达与真实技术能力严格一致。',
          en: 'Reject sped-up hype and sci-fi overclaiming—speak engineer-to-engineer with technical reports, open benchmarks, and 1x real-speed robot recovery footage faithful to real capabilities.',
        },
        proofMechanism: {
          zh: 'Technical Report + 1x 原速真机实测视频 + 开源 Benchmark / 开发者沙龙与黑客松',
          en: 'Technical Report + 1x real-speed robot evals + Open Benchmarks / Developer Hackathons',
        },
        channelMix: {
          zh: 'GitHub / Hugging Face / arXiv 同步发布 · 技术博客 · 国际顶会（ICRA/CoRL）工作坊 · 开发者社区',
          en: 'GitHub / Hugging Face / arXiv · Engineering Blog · ICRA/CoRL Workshops · Global Dev Communities',
        },
        headlineSample: {
          zh: '「1x 原速实机验证：从视觉-语言-动作（VLA）联合表征到零样本真机泛化。」',
          en: '“1x real-speed validation: from unified VLA representation to zero-shot physical generalization.”',
        },
      },
    ],
  },
];

export const GLOBAL_LAUNCH_PILLARS: GlobalLaunchPillar[] = [
  {
    index: '01',
    tag: { zh: 'GLOBAL MASTER', en: 'GLOBAL MASTER' },
    title: { zh: '全球统一主张与技术真实红线', en: 'Unified Claim & Truth Redline' },
    description: {
      zh: '输出单一母本 Key Message 与研发边界校验清单，跨区域同步发布时确保品牌核心主张一致、杜绝夸大与失真。',
      en: 'Anchor every region to one Master Key Message and R&D claim-boundary checklist so global perception stays unified and technically honest.',
    },
  },
  {
    index: '02',
    tag: { zh: 'MULTI-REGION', en: 'MULTI-REGION' },
    title: { zh: '时区、语言与文化本地化协同', en: 'Timezone & Cultural Localization' },
    description: {
      zh: '兼顾国内与海外时区、双语表达习惯及媒体生态差异，分阶段规划 Embargo 预热、同步解禁与区域二次扩散节奏。',
      en: 'Coordinate China and overseas timezones, bilingual nuance, and media norms across phased embargoes, synchronized drops, and local waves.',
    },
  },
  {
    index: '03',
    tag: { zh: 'O2O TOUCHPOINTS', en: 'O2O TOUCHPOINTS' },
    title: { zh: '线上线下与 PR / GTM 整合编排', en: 'Online + Offline Event Orchestration' },
    description: {
      zh: '协同 PR、社媒、GTM、Agency 及 KOL，打通发布主影片、国际峰会/艺博会/快闪线下体验与开发者社区自发传播。',
      en: 'Align PR, social, GTM, agencies, and KOLs across launch films, summits/expos/pop-ups, and organic developer community amplification.',
    },
  },
  {
    index: '04',
    tag: { zh: 'ATTRIBUTION', en: 'ATTRIBUTION' },
    title: { zh: '分市场评估与可复用资产沉淀', en: 'Cross-Market Review & Playbooks' },
    description: {
      zh: '围绕各区域品牌认知、核心信息转述率、受众参与与传播质量做数据复盘，将有效打法固化为可复用发布 SOP。',
      en: 'Audit regional awareness, message accuracy, engagement, and media quality—converting winning plays into repeatable launch SOPs.',
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: '70mai-xiaomi',
    index: '01',
    period: '2020.11 — 2026.05',
    company: {
      zh: '七十迈数字科技有限公司（小米生态链）',
      en: '70mai Digital Technology Co., Ltd. (Xiaomi Ecosystem)',
    },
    role: {
      zh: '市场策划主管 · 品牌营销与新品上市（GTM）',
      en: 'Marketing Planning Lead · Brand Marketing & Global GTM',
    },
    location: { zh: '上海', en: 'Shanghai' },
    summary: {
      zh: '全面负责小米、米家及 70mai 自研品牌在国内与海外（含 Global 版与双语承接）的新品上市传播、整合战役、官网平台及跨部门项目统筹，覆盖智能安防、智能养宠与车载光学影像三大硬件线。',
      en: 'Led domestic and international (including Global & bilingual) product launches, integrated brand campaigns, owned platforms, and cross-functional delivery across Xiaomi, Mijia, and 70mai smart security, pet care, and automotive imaging lines.',
    },
    capabilities: {
      zh: '国内及海外新品 GTM · 品牌 CIS 与三端定位 · 头部科技媒体战役 · 官网与 4K 内容平台 · 供应商风控与多线并发 · 数据复盘',
      en: 'Domestic & Global GTM · Brand CIS & Positioning · Tech Media Campaigns · Official Website & 4K Hub · Vendor Risk Control · Attribution Review',
    },
    pillars: [
      {
        title: { zh: '小米 / 米家新品国内外上市与多线并发攻坚', en: 'Xiaomi / Mijia Domestic & Global Launches & Crisis Delivery' },
        points: [
          {
            zh: '主导小米智能门铃 4/4Pro（1.3x 预算双机齐发、排期前移 1 个月）、室外摄像机 BW500（4 款并发中途接盘，果断替换受阻供应商保障国内众筹 + Global 海外同步上市）、智能猫眼 2 及米家智能宠物喂食器/饮水机 2（四维定价模型、中英双语页与跨春节 3 个月交付）等 11 款 S 级产品上市，多款常居品类热卖榜第一。',
            en: 'Directed 11 S-tier launches including Smart Doorbell 4/4 Pro (1.3x dual-SKU budget, 1-month earlier launch), Outdoor Camera BW500 (mid-stream 4-SKU crunch, vendor replacement securing domestic + Global sync), Cat-Eye 2, and Mijia Pet 2 series (4D pricing, CN/EN pages, 3-month CNY delivery)—achieving multiple #1 category bestsellers.',
          },
          {
            zh: '高效联动小米产品项目组、综管部、宣发部及大市场部，按国内与 Global 品牌规范统筹多方供应商，确保高标准按期交付。',
            en: 'Aligned Xiaomi PMs, central PR, governance, and global marketing teams while managing external agencies for on-time, high-craft launches.',
          },
        ],
      },
      {
        title: { zh: '70mai 自研旗舰从 0 到 1 整合操盘与事件营销', en: '70mai Flagship Integrated Campaigns & Brand Events' },
        points: [
          {
            zh: '制定 GTM 策略、产品关键信息指导文件（Key Message）与 90 天上市排期，统筹平面拍摄、TVC 制作、媒体公关与交付验收，并引入 6,000 公里实测与 PCWorld 海外评测交叉验证。',
            en: 'Authored GTM strategies, Key Messaging Guides, and 90-day rollout plans governing photography, TVCs, PR, 6,000 km road tests, and PCWorld overseas benchmark cross-audits.',
          },
          {
            zh: '联合数字尾巴打造《云南色彩之旅》（400W+ PV）、中关村在线《南疆行》及摄影师陈荣辉合作（A810 摄影联合贡献 6000W+ PV），联动国家地理级别视觉资源与影像上海艺术博览会。',
            en: 'Co-created flagship campaigns with Dgtle (4M+ PV), ZOL, photographer Chen Ronghui (A810 photo collab 60M+ PV), and Photofairs Shanghai.',
          },
        ],
      },
      {
        title: { zh: '品牌官网、4K 影像平台与 MaiX IP 长线建设', en: 'Owned Media Hub, 4K Proof Platform & MaiX IP' },
        points: [
          {
            zh: '主导 70mai 国内官网重构并首创 4K 影像内容平台；统筹公号、微博、抖音内容输出与全平台 BGC 审校机制，结合用户反馈持续迭代表达。',
            en: 'Led 70mai’s official website rebuild and pioneered its 4K Footage Platform; governed official social channels and BGC brand-safety reviews.',
          },
          {
            zh: '建设企业 IP 形象 MaiX 迈克斯并融入新品发布与线下快闪；对接 PR 与科技数码媒体审核评测内容，确保品牌表达与真实技术一致。',
            en: 'Built and activated the MaiX brand IP across launches and pop-ups while reviewing tech-media evaluations to keep brand claims aligned with real product performance.',
          },
        ],
      },
    ],
    outcomes: [
      { metric: '11 款 S 级', detail: { zh: '主导国内及海外上市传播，多款稳居品类热卖榜第一', en: 'Domestic & Global S-tier launches with multiple #1 bestsellers' } },
      { metric: '52 份核心案', detail: { zh: '累计产出 1,000+ 视觉素材与 16+ 条品牌长视频', en: 'Core playbooks producing 1,000+ visuals & 16+ hero films' } },
      { metric: '6000W+ / 400W+', detail: { zh: 'A810 摄影联合 6000W+ PV · M800 云南之旅超 400W PV', en: 'Verified reach: A810 collab 60M+ PV & M800 Yunnan 4M+ PV' } },
    ],
    logos: [
      { src: './assets/portfolio/logo-xiaomi.webp', alt: 'Xiaomi' },
      { src: './assets/portfolio/logo-70mai.webp', alt: '70mai' },
    ],
  },
  {
    id: 'shundong-4a',
    index: '02',
    period: '2019.09 — 2020.11',
    company: {
      zh: '顺动国际传媒（4A 广告体系）',
      en: 'Shundong International Media (4A Advertising Agency)',
    },
    role: {
      zh: '创意策划 · 品牌影片与比稿提案',
      en: 'Creative Strategist · Brand Films & Commercial Pitches',
    },
    location: { zh: '上海', en: 'Shanghai' },
    summary: {
      zh: '为医疗精密仪器、工业重工、家电与跨国日化头部品牌策划 TVC 与企业宣传片，积累深厚的商业提案、明星 TVC 与大型制作协同经验。',
      en: 'Developed celebrity TVCs, corporate films, and winning pitch strategies for global leaders across medical technology, heavy industry, appliances, and FMCG.',
    },
    capabilities: {
      zh: '4A 创意提案 · 商业比稿 · 明星 TVC 脚本 · To B 工业与医疗叙事 · 导演制片协同',
      en: '4A Creative Direction · Pitch Leadership · Celebrity TVC Scripting · B2B Medical & Industrial Films · Production Coordination',
    },
    pillars: [
      {
        title: { zh: '高难度跨行业创意提案与执行落地', en: 'Cross-Industry Creative Pitching & Film Execution' },
        points: [
          {
            zh: '独立提出创意方向并撰写品牌 TVC 与企业宣传片方案、文案，深度参与现场比稿提案，累计操盘 30+ 创意项目。',
            en: 'Originated creative concepts, film scripts, and live client pitch presentations across 30+ commercial campaigns.',
          },
          {
            zh: '中标后深化拍摄脚本，协同制片与导演把控美术、摄影及后期成片质量，代表作涵盖顺丰同城×苏炳添、德业×海清、西门子超声仪器、中联重科、林内、力士与奥妙等。',
            en: 'Translated winning pitches into production scripts and collaborated with directors and producers for SF Intra-city × Su Bingtian, Deye × Hai Qing, Siemens Ultrasound, Zoomlion, Rinnai, Lux, and OMO.',
          },
        ],
      },
    ],
    outcomes: [
      { metric: '30+ 项目', detail: { zh: '独立负责创意方案、文案与现场提案落地', en: 'Commercial films & corporate campaigns pitched and delivered' } },
      { metric: '跨国客户矩阵', detail: { zh: '西门子、联合利华、顺丰、中远海运、中联重科、德业、林内', en: 'Siemens, Unilever, SF Express, COSCO, Zoomlion, Deye & Rinnai' } },
    ],
    logos: [
      { src: './assets/portfolio/logo-siemens.webp', alt: 'Siemens' },
      { src: './assets/portfolio/logo-unilever.webp', alt: 'Unilever' },
      { src: './assets/portfolio/logo-sf.webp', alt: 'SF Express' },
      { src: './assets/portfolio/logo-cosco.webp', alt: 'COSCO' },
      { src: './assets/portfolio/logo-deye.webp', alt: 'Deye' },
      { src: './assets/portfolio/logo-zoomlion.webp', alt: 'Zoomlion' },
      { src: './assets/portfolio/logo-rinnai.webp', alt: 'Rinnai' },
    ],
  },
  {
    id: 'frontop',
    index: '03',
    period: '2018.03 — 2019.07',
    company: {
      zh: '凡拓数创（A 股创业板上市数字创意企业）',
      en: 'Frontop Digital Creative (Listed Digital Creative Group)',
    },
    role: {
      zh: '影视策划 · 空间叙事与数字影像',
      en: 'Film Strategist · Spatial Storytelling & Digital Media',
    },
    location: { zh: '杭州 / 上海', en: 'Hangzhou / Shanghai' },
    summary: {
      zh: '为大型城市综合体与产业小镇提炼空间与商业核心价值，推进数字影片创意提案、三维分镜脚本与后期制作。',
      en: 'Distilled spatial and commercial value propositions for large-scale urban developments, owning film concepts, 3D storyboards, and post-production coordination.',
    },
    capabilities: {
      zh: '影视策划 · 卖点提炼 · 现场提案 · 分镜脚本 · 三维视觉协同',
      en: 'Film Strategy · Value Distillation · Client Pitching · Storyboarding · 3D CG Production',
    },
    pillars: [
      {
        title: { zh: '大型客户数字影像叙事与分镜落地', en: 'Enterprise Digital Film Narrative & Delivery' },
        points: [
          {
            zh: '服务万科、中建、碧桂园、华侨城及港中旅等头部企业，撰写影片策划案、核心解说词与执行脚本。',
            en: 'Authored film strategies, voiceover narratives, and execution scripts for Vanke, CSCEC, Country Garden, and OCT.',
          },
          {
            zh: '协助导演细化分镜并跟进 CG 三维及后期成片交付，代表作品包括万科杭州汽车小镇、上阳集团天禧时代等。',
            en: 'Partnered with directors on CG storyboards and final post-production across flagship projects including Vanke Hangzhou Auto Town.',
          },
        ],
      },
    ],
    outcomes: [
      { metric: '核心标杆', detail: { zh: '万科杭州汽车小镇、上阳天禧时代、碧桂园与港中旅项目交付', en: 'Delivered flagship digital films for Vanke, CSCEC, OCT & CTG' } },
    ],
    logos: [{ src: './assets/portfolio/logo-frontop.webp', alt: 'Frontop' }],
  },
];

export const EDUCATION = {
  period: '2014.09 — 2018.06',
  logo: './assets/portfolio/logo-ncu.webp',
  school: { zh: '南昌大学（211 重点高校）', en: 'Nanchang University (Project 211)' },
  degree: { zh: '广告学（传播学类） · 文学学士', en: 'B.A. in Advertising & Communication' },
  highlights: [
    { value: 'Top 10%', label: { zh: '专业排名前 10% · GPA 3.6 / 4.0', en: 'Top 10% of Cohort · GPA 3.6 / 4.0' } },
    { value: '6 National', label: { zh: '获 6 项国家级及近 16 项各级奖项与奖学金', en: '6 National Awards & ~16 Total Honors' } },
    { value: 'Honors', label: { zh: '2018 届优秀毕业生 · 系统修读广告策略、媒介战略与视觉美学', en: '2018 Outstanding Graduate · Media Strategy & Visual Aesthetics' } },
  ],
};

export const BRAND_ROSTER = [
  { name: 'Xiaomi', logo: './assets/portfolio/logo-xiaomi.webp' },
  { name: '70mai', logo: './assets/portfolio/logo-70mai.webp' },
  { name: 'Siemens', logo: './assets/portfolio/logo-siemens.webp' },
  { name: 'Unilever', logo: './assets/portfolio/logo-unilever.webp' },
  { name: 'SF Express', logo: './assets/portfolio/logo-sf.webp' },
  { name: 'COSCO Shipping', logo: './assets/portfolio/logo-cosco.webp' },
  { name: 'Deye', logo: './assets/portfolio/logo-deye.webp' },
  { name: 'Zoomlion', logo: './assets/portfolio/logo-zoomlion.webp' },
  { name: 'Rinnai', logo: './assets/portfolio/logo-rinnai.webp' },
  { name: 'Frontop', logo: './assets/portfolio/logo-frontop.webp' },
];

export const METHODOLOGY_STAGES: MethodologyStage[] = [
  {
    index: '01',
    title: { zh: '策略洞察与市场研判', en: 'Insight & Market Sizing' },
    subtitle: { zh: 'Insight · TAM/SAM/SOM · 4D Pricing', en: 'Insight · TAM/SAM/SOM · 4D Pricing' },
    description: {
      zh: '穿透行业趋势、竞品动态与受众分层，结合 TAM/SAM/SOM 测算、四维定价模型与海外评测交叉校验，锚定清晰、有差异化的策划方向。',
      en: 'Cut through industry trends, rival positioning, and cohort behavior using TAM/SAM/SOM sizing, 4-factor pricing, and overseas benchmark cross-checks.',
    },
    outputs: [
      { zh: '行业趋势与竞品差异诊断', en: 'Competitive landscape & white-space diagnosis' },
      { zh: '客群分层与决策链角色拆解', en: 'Audience segmentation & buyer-role mapping' },
      { zh: 'GTM 战略总纲与四维定价对齐', en: 'Master GTM strategy & 4D pricing alignment' },
    ],
  },
  {
    index: '02',
    title: { zh: '技术转译与三端品牌主张', en: 'Tech-to-Brand Translation' },
    subtitle: { zh: 'Public · B2B Enterprise · Developer Proof', en: 'Public · B2B Enterprise · Developer Proof' },
    description: {
      zh: '快速理解前沿技术边界与应用场景，将复杂工程能力转化为兼顾公众感知、行业商业价值与极客/开发者专业认同的辨识度主张与创意概念。',
      en: 'Rapidly absorb complex technical architectures and translate them into distinct narratives for mass audiences, enterprise buyers, and technical communities without distortion.',
    },
    outputs: [
      { zh: '产品关键信息指导文件（Key Message）', en: 'Master Key Messaging & Claim Architecture' },
      { zh: '品牌战役核心创意与事件话题设计', en: 'Campaign big idea & cultural event hooks' },
      { zh: '高审美视觉规范与品牌影片脚本把控', en: 'Visual art direction & hero film scripting' },
    ],
  },
  {
    index: '03',
    title: { zh: '全球节奏与并发攻坚交付', en: 'Global Rhythm & Crisis Delivery' },
    subtitle: { zh: 'Domestic + Global · W1–W8 · Risk Control', en: 'Domestic + Global · W1–W8 · Risk Control' },
    description: {
      zh: '面向全球及多区域市场规划分阶段传播节奏，统筹产品、技术、设计、PR、GTM 及外部 Agency/KOL，严控排期、预算与风险并确保品牌表达与真实技术一致。',
      en: 'Orchestrate phased global & regional launch calendars across product, R&D, PR, GTM, agencies, and KOLs—governing schedule, budget, risk, and technical truth under pressure.',
    },
    outputs: [
      { zh: 'W1–W8 与 90 天多区域分阶段排期', en: 'W1–W8 & 90-day multi-region rollout calendars' },
      { zh: '国内/Global 标准物料包与线下事件方案', en: 'Domestic/Global Launch Kits & offline event plans' },
      { zh: 'Agency/KOL 协同与供应商风控验收', en: 'Agency/KOL governance & vendor QA rubrics' },
    ],
  },
  {
    index: '04',
    title: { zh: '效果评估与可复用资产沉淀', en: 'Attribution & Reusable Playbooks' },
    subtitle: { zh: 'Brand Lift · Message Quality · AI Workflow', en: 'Brand Lift · Message Quality · AI Workflow' },
    description: {
      zh: '围绕不同市场的品牌认知、核心信息传递、目标人群参与及传播质量建立评估复盘机制，诚实记录信息缺口，持续沉淀可复用的创意内容资产与操盘流程。',
      en: 'Evaluate regional brand awareness, key-message retention, audience engagement, and media quality—turning candid audits into repeatable SOPs and durable brand assets.',
    },
    outputs: [
      { zh: '分市场品牌认知与传播质量归因复盘', en: 'Regional awareness & media-quality attribution' },
      { zh: '可复用创意模板、审校节点与品牌印记库', en: 'Repeatable SOPs, QA gates & brand asset library' },
      { zh: 'AI 工具链驱动策略预演与原型提效', en: 'AI-native prototyping & creative acceleration' },
    ],
  },
];

export const AI_WORKFLOW_ITEMS: { name: string; role: LocalizedText }[] = [
  {
    name: 'LLM Strategy & Research',
    role: { zh: 'ChatGPT / Gemini 深度用于全球行业扫描、双语文案校准与竞品结构化拆解', en: 'ChatGPT & Gemini for global trend synthesis, bilingual copy QA, and structured competitor audits' },
  },
  {
    name: 'AI Visual & Video Prototyping',
    role: { zh: 'AI 图像与视频生成结合提示词设计，在提案阶段高效推进分镜预演与视觉风格定调', en: 'Prompt-engineered AI image & video prototyping to accelerate storyboards and visual direction before shoot' },
  },
  {
    name: 'Vibe Coding & Rapid Demos',
    role: { zh: '借助 Codex 等 AI 编程工具快速构建交互式专题页原型，大幅降低与研发团队的沟通损耗', en: 'Rapid interactive web prototyping with Codex to bridge brand concepts and engineering implementation directly' },
  },
];
