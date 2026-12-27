// GEO / answer-engine data: FAQ content (visible on page + FAQPage JSON-LD) and Organization graph.
// Single source of truth for facts: keep numbers in sync with the company record (CR 218012, tax 756903386, D-U-N-S 849222608, ITIDA #11221).

export const SITE = 'https://www.menarushtechnology.com'

export type FaqItem = { q: string; a: string }

export const FAQ_UI: Record<string, { eyebrow: string; h2: string }> = {
  en: { eyebrow: 'FAQ', h2: 'Common questions about MENA market entry.' },
  zh: { eyebrow: '常见问题', h2: '关于 MENA 出海，最常被问到的问题。' },
  ar: { eyebrow: 'الأسئلة الشائعة', h2: 'أسئلة شائعة عن دخول سوق الشرق الأوسط.' },
}

export const FAQ: Record<string, FaqItem[]> = {
  en: [
    {
      q: 'What does MENARUSH TECHNOLOGY do?',
      a: 'MENARUSH TECHNOLOGY is an Egypt-registered, ITIDA-registered company based in Cairo. We help Chinese and international companies enter the Middle East and North Africa (MENA): Egypt company setup, local team 0→1, Arabic localization, local operations and BPO, and Arabic AI customer support.',
    },
    {
      q: 'Can you set up a company in Egypt for us?',
      a: 'Yes. We handle the full process end to end: Egypt LLC registration, ITIDA certification, tax registration, D-U-N-S number, company address, and the paperwork you need to sign contracts, hire staff and invoice in Egypt.',
    },
    {
      q: 'What is included in local operations & BPO?',
      a: 'Live streaming and voice room operations, MCN and creator management (signing, coaching, content planning, payouts), game BPO (Arabic GMs, player support, in-game events and live-ops), app operations, community and content moderation, and building your local team from 0→1 (recruiting, training, KPIs, day-to-day management).',
    },
    {
      q: 'How fast is Arabic localization and what does it cost?',
      a: 'Arabic video localization is delivered in 48 hours, from $95 per video — subtitles, Arabic voiceover and native review included.',
    },
    {
      q: 'How do you use AI in your services?',
      a: 'AI is how we deliver, not a slogan. We run Arabic AI customer support (human + AI), AI content pipelines and automated workflows for localization and operations — so work that used to take a traditional agency weeks is done in days, at lower cost.',
    },
    {
      q: 'Are you an MCN or a platform owner?',
      a: 'Neither. We are a service provider. We do not own platforms and we are not a content provider — we build and run local teams and operations under a B2B contract, with clear separation from your platform and your accounts.',
    },
    {
      q: 'Where are you located and what credentials do you have?',
      a: 'Cairo: 16B Wali Al Ahd St, Unit 614, 6th Floor, Hadayek El Qobba, Cairo, Egypt. Egypt LLC (CR 218012), tax ID 756903386, D-U-N-S 849222608, ITIDA registration #11221, founded in 2023.',
    },
    {
      q: 'Do you only work with Chinese companies?',
      a: 'No. We work with Chinese and international companies in gaming, social and live streaming, e-commerce and other digital businesses entering MENA. Our team works in Chinese, Arabic and English.',
    },
  ],
  zh: [
    {
      q: 'MENARUSH TECHNOLOGY 是做什么的？',
      a: '我们是一家总部在开罗、埃及注册并获 ITIDA 认证的出海服务公司，帮中国和海外企业进入中东北非（MENA）市场：公司落地与资质、本地团队 0→1、阿语本地化、本地运营与 BPO、阿语 AI 客服。',
    },
    {
      q: '你们能帮我在埃及注册公司吗？',
      a: '可以，全程代办：埃及 LLC 注册、ITIDA 认证、税务登记、D-U-N-S 编号、公司地址，以及签约、招人、开票所需的整套资质。',
    },
    {
      q: '本地运营与 BPO 具体包含哪些？',
      a: '直播与语音房运营，MCN 与主播经纪（签约、培训、内容规划、结算），游戏 BPO（阿语 GM、玩家支持、游戏内活动与 live-ops），App 运营，社区与内容审核，以及本地团队 0→1（招聘、培训、KPI、日常管理）。',
    },
    {
      q: '阿语本地化多久交付、怎么收费？',
      a: '阿拉伯语视频本地化 48 小时交付，$95/条起，含字幕、阿语配音与母语审校。',
    },
    {
      q: 'AI 在你们的服务里扮演什么角色？',
      a: 'AI 是我们的交付方式，不是口号：阿语 AI 客服（真人 + AI）、AI 内容流水线和自动化流程——原本传统外包要几周的事，几天就能做完，成本更低。',
    },
    {
      q: '你们是 MCN 机构还是平台方？',
      a: '都不是。我们是服务商：不拥有平台，也不是内容方，只按 B2B 合同帮客户搭本地团队、做本地运营，与客户的平台和账号边界清晰。',
    },
    {
      q: '公司在哪、有哪些资质？',
      a: '开罗：16B Wali Al Ahd St, Unit 614, 6th Floor, Hadayek El Qobba, Cairo。埃及 LLC（CR 218012）、税号 756903386、D-U-N-S 849222608、ITIDA 编号 #11221，成立于 2023 年。',
    },
    {
      q: '你们只服务中国企业吗？',
      a: '不是。我们服务中国及全球的互联网、游戏、社交与直播、电商等要进入 MENA 的公司。团队用中文、阿拉伯语和英语工作。',
    },
  ],
  ar: [
    {
      q: 'ما الذي تقدّمه MENARUSH TECHNOLOGY؟',
      a: 'MENARUSH TECHNOLOGY شركة مسجّلة في مصر لدى ITIDA ومقرها القاهرة. نساعد الشركات الصينية والعالمية على دخول سوق الشرق الأوسط وشمال أفريقيا: تأسيس الشركة في مصر، فريق محلي من 0 إلى 1، التوطين إلى العربية، العمليات المحلية وBPO، ودعم العملاء بالعربية بالذكاء الاصطناعي.',
    },
    {
      q: 'هل يمكنكم تأسيس شركة في مصر لنا؟',
      a: 'نعم. نتولى العملية كاملة: تسجيل شركة LLC في مصر، وشهادة ITIDA، والتسجيل الضريبي، ورقم D-U-N-S، وعنوان الشركة، وكل الأوراق اللازمة لتوقيع العقود وتوظيف الموظفين وإصدار الفواتير في مصر.',
    },
    {
      q: 'ماذا تشمل العمليات المحلية وBPO؟',
      a: 'تشغيل البث المباشر وغرف الصوت، وإدارة MCN وصنّاع المحتوى (التعاقد والتدريب وتخطيط المحتوى والتسويات)، وBPO الألعاب (مديرو حسابات عرب، دعم اللاعبين، فعاليات داخل اللعبة)، وتشغيل التطبيقات، وإدارة المجتمع ومراجعة المحتوى، وبناء فريقك المحلي من 0 إلى 1 (توظيف وتدريب ومؤشرات أداء وإدارة يومية).',
    },
    {
      q: 'كم يستغرق التوطين إلى العربية وما تكلفته؟',
      a: 'تسليم توطين الفيديو بالعربية خلال 48 ساعة، بدءاً من 95$ للفيديو — ويشمل الترجمة والتعليق الصوتي بالعربية والمراجعة اللغوية.',
    },
    {
      q: 'كيف تستخدمون الذكاء الاصطناعي في خدماتكم؟',
      a: 'الذكاء الاصطناعي هو طريقة تنفيذنا وليس شعاراً: دعم عملاء بالعربية (بشري + ذكاء اصطناعي)، وخطوط إنتاج محتوى بالذكاء الاصطناعي، وأتمتة للعمليات — ما كان يستغرق وكالة تقليدية أسابيع نسلّمه في أيام وبتكلفة أقل.',
    },
    {
      q: 'هل أنتم وكالة MCN أم منصة؟',
      a: 'لا هذا ولا ذاك. نحن مزوّد خدمة: لا نملك منصات ولسنا مزوّد محتوى — نبني ونشغّل الفرق والعمليات المحلية بعقد B2B، بحدود واضحة بيننا وبين منصتك وحساباتك.',
    },
    {
      q: 'أين مقركم وما الشهادات التي لديكم؟',
      a: 'القاهرة: 16B Wali Al Ahd St, Unit 614, 6th Floor, Hadayek El Qobba, Cairo, Egypt. شركة LLC مصرية (CR 218012)، رقم ضريبي 756903386، D-U-N-S 849222608، تسجيل ITIDA رقم 11221، تأسست عام 2023.',
    },
    {
      q: 'هل تعملون مع شركات صينية فقط؟',
      a: 'لا. نعمل مع شركات صينية وعالمية في الألعاب والتواصل والبث المباشر والتجارة الإلكترونية والأعمال الرقمية التي تدخل سوق الشرق الأوسط. يعمل فريقنا بالصينية والعربية والإنجليزية.',
    },
  ],
}

const SERVICE_NAMES: Record<string, string[]> = {
  en: [
    'Egypt company setup and licensing',
    'Local team 0→1',
    'Local operations and BPO',
    'Arabic localization',
    'Arabic AI customer support',
    'Software and platform engineering',
  ],
  zh: ['公司落地与资质', '本地团队 0→1', '本地运营与 BPO', '阿语本地化', '阿语 AI 客服', '软件与平台工程'],
  ar: [
    'تأسيس الشركة والتراخيص في مصر',
    'فريق محلي من 0 إلى 1',
    'العمليات المحلية و BPO',
    'التوطين إلى العربية',
    'دعم العملاء بالعربية بالذكاء الاصطناعي',
    'هندسة البرمجيات والمنصات',
  ],
}

export function organizationJsonLd(lang: string): Record<string, unknown> {
  const names = SERVICE_NAMES[lang] ?? SERVICE_NAMES.en
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE}/#organization`,
        name: 'MENARUSH TECHNOLOGY',
        alternateName: '米娜科技',
        url: SITE,
        logo: `${SITE}/icon.svg`,
        description:
          'Egypt-registered, ITIDA-registered company in Cairo providing AI-powered MENA market entry services: Egypt company setup, local teams, Arabic localization, local operations and BPO, and Arabic AI customer support.',
        foundingDate: '2023',
        email: 'support@menarushtechnology.com',
        telephone: '+201018499764',
        taxID: '756903386',
        areaServed: ['EG', 'SA', 'AE', 'MENA'],
        knowsLanguage: ['zh', 'ar', 'en'],
        address: {
          '@type': 'PostalAddress',
          streetAddress: '16B Wali Al Ahd St, Unit 614, 6th Floor, Hadayek El Qobba',
          addressLocality: 'Cairo',
          addressRegion: 'Cairo Governorate',
          addressCountry: 'EG',
        },
        identifier: [
          { '@type': 'PropertyValue', propertyID: 'DUNS', value: '849222608' },
          { '@type': 'PropertyValue', propertyID: 'ITIDA', value: '11221' },
          { '@type': 'PropertyValue', propertyID: 'CommercialRegistration', value: '218012' },
        ],
        sameAs: [
          'https://www.linkedin.com/company/menarush-technology/',
          'https://x.com/menarush_tech',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'MENA market entry services',
          itemListElement: names.map((n) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: n, provider: { '@id': `${SITE}/#organization` } },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        url: SITE,
        name: 'MENARUSH TECHNOLOGY',
        inLanguage: lang,
        publisher: { '@id': `${SITE}/#organization` },
      },
    ],
  }
}

// FAQPage must only be emitted on the page where the FAQ is visible (home).
export function faqJsonLd(lang: string): Record<string, unknown> {
  const faq = FAQ[lang] ?? FAQ.en
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE}/${lang}#faq`,
    inLanguage: lang,
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}
