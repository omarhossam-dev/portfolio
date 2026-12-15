export type Lang = 'en' | 'ar';

export interface ProjectItem {
  id: string;
  title: Record<Lang, string>;
  tag: Record<Lang, string>;
  image: string;
  githubUrl: string;
  bullets: Record<Lang, string[]>;
}

export interface StackGroup {
  category: Record<Lang, string>;
  items: string[];
}

export interface CourseItem {
  title: Record<Lang, string>;
  provider: Record<Lang, string>;
  focus: Record<Lang, string>;
  url: string;
}

export interface EmailItem {
  label: Record<Lang, string>;
  address: string;
}

export interface EducationItem {
  stage: Record<Lang, string>;
  school: Record<Lang, string>;
  url?: string;
}

export interface CertificateItem {
  id: string;
  title: Record<Lang, string>;
  image: string;
  certificateText: Record<Lang, string>;
}

export const PROFILE = {
  name: { en: 'Omar Hossam', ar: 'عمر حسام' },
  role: {
    en: 'Grade 12 Math & Science Student • Full-Stack Developer',
    ar: 'طالب الصف الثالث الثانوي (علمي رياضة) • مطور ويب متكامل',
  },
  location: {
    en: 'Alexandria, Egypt',
    ar: 'الإسكندرية، مصر',
  },
  openTo: {
    en: 'Open to freelance, open source, and social good projects.',
    ar: 'منفتح على العمل الحر (Freelance)، والمصادر المفتوحة (Open Source)، ومشاريع الأثر المجتمعي.',
  },
  bio: {
    en: 'Omar Hossam is a Grade 12 Math & Science student in Alexandria, Egypt, and a full-stack developer building fast, accessible, privacy-first web applications. Active in JPLP (NTA) and CKP 2027, studying Full Stack Open and 1 Million Prompt Engineers, and open to freelance, open source, and social good projects.',
    ar: 'عمر حسام طالب بالصف الثالث الثانوي (علمي رياضة) في الإسكندرية، مصر، ومطور ويب متكامل يبني تطبيقات ويب سريعة وواضحة تركز على الخصوصية والأثر المجتمعي. يشارك في البرنامج الرئاسي للنشء (الأكاديمية الوطنية للتدريب) وجائزة المبدع الصغير 2027، ويدرس Full Stack Open ومبادرة مليون مبرمج ذكاء اصطناعي، ومنفتح على العمل الحر والمصادر المفتوحة ومشاريع الخير والأثر المجتمعي.',
  },
  photo: '/images/omar.jpg',
  website: 'https://omarhossam.dev',
  emails: [
    {
      label: { en: 'Primary Email', ar: 'البريد الأساسي' },
      address: 'omar@omarhossam.dev',
    },
    {
      label: { en: 'Academic & Social', ar: 'الأكاديمي و الاجتماعي' },
      address: 'omarhossam50@proton.me',
    },
  ] as EmailItem[],
  socials: [
    { name: 'GitHub', url: 'https://github.com/omarhossam-dev' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/omarhossamdev' },
    { name: 'Dev.to', url: 'https://www.dev.to/omarhossam-dev' },
    { name: 'Facebook', url: 'https://www.facebook.com/omarhossamdev' },
    { name: 'Hackatime', url: 'https://hackatime.hackclub.com/@omarhossam-dev' },
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    stage: { en: 'High School (Grade 12 — Math & Science)', ar: 'المرحلة الثانوية (الصف الثالث الثانوي — علمي رياضة)' },
    school: {
      en: 'El Abbassia Secondary Military School for Boys, Alexandria',
      ar: 'مدرسة العباسية الثانوية العسكرية بنين بالإسكندرية',
    },
    url: 'https://ar.wikipedia.org/wiki/%D9%85%D8%AF%D8%B1%D8%B3%D8%A9_%D8%A7%D9%84%D8%B9%D8%A8%D8%A7%D8%B3%D9%8A%D8%A9_%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%88%D9%8A%D8%A9',
  },
  {
    stage: { en: 'Preparatory School', ar: 'المرحلة الإعدادية' },
    school: {
      en: 'Abu El Ezz El Hariry Preparatory School',
      ar: 'مدرسة أبو العز الحريري الإعدادية',
    },
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'kangaroo-math-2025',
    title: {
      en: 'Kangaroo Math — Certificate of Excellence (Egypt Autumn 2025)',
      ar: 'كانجارو للرياضيات — شهادة التميز (خريف مصر 2025)',
    },
    image: '/images/cert-kangaroo-math.png',
    certificateText: {
      en: 'Kangaroo Math (Egypt Autumn 2025) — Kangaroo Without Borders international initiative: Certificate of Excellence recognizing outstanding achievement.',
      ar: 'كانجارو للرياضيات (خريف مصر 2025) — مبادرة كانجارو بلا حدود الدولية: شهادة تميز تقديراً للإنجاز المتميز.',
    },
  },
  {
    id: 'kangaroo-english-2025',
    title: {
      en: 'Kangaroo International Linguistics Contest — English (Dec 19–20, 2025)',
      ar: 'مسابقة كانجارو الدولية للغة الإنجليزية (19–20 ديسمبر 2025)',
    },
    image: '/images/cert-kangaroo-english.png',
    certificateText: {
      en: 'Kangaroo International Linguistics Contest (English 2025), held December 19–20, 2025, featuring the Romanian stamp from Dr. Boris Singer, PhD, with signature.',
      ar: 'مسابقة كانجارو الدولية للغويات — اللغة الإنجليزية 2025، المنعقدة يومي 19 و20 ديسمبر 2025، وتحمل الختم الروماني من د. بوريس سينجر (Dr. Boris Singer, PhD) مع التوقيع.',
    },
  },
  {
    id: 'freecodecamp-rwd-2024',
    title: {
      en: 'freeCodeCamp Legacy Responsive Web Design (300 Hours • Oct 4, 2024)',
      ar: 'شهادة تصميم الويب المتجاوب من freeCodeCamp (300 ساعة • 4 أكتوبر 2024)',
    },
    image: '/images/cert-freecodecamp-rwd.png',
    certificateText: {
      en: 'freeCodeCamp Legacy Responsive Web Design developer certification representing approximately 300 hours of coursework in HTML5, CSS, Flexbox, CSS Grid, and responsive layouts, issued October 4, 2024.',
      ar: 'شهادة مطور Legacy Responsive Web Design من freeCodeCamp الممثلة لنحو 300 ساعة من العمل التطبيقي في HTML وCSS وFlexbox وCSS Grid والتصميم المتجاوب، بتاريخ 4 أكتوبر 2024.',
    },
  },
];

export const STACK: StackGroup[] = [
  {
    category: { en: 'Frontend & Frameworks', ar: 'الواجهات وأطر العمل' },
    items: ['Astro', 'Next.js (App Router)', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS v3', '11ty'],
  },
  {
    category: { en: 'Backend, Auth & Data', ar: 'الخلفية وقواعد البيانات' },
    items: ['Node.js', 'Drizzle ORM', 'Better Auth', 'Turso (libSQL)', 'SQLite', 'Dexie.js', 'ImageKit'],
  },
  {
    category: { en: 'Testing, Tools & Deploy', ar: 'الاختبار والأدوات والنشر' },
    items: ['Vitest', 'React Testing Library', 'pnpm', 'Git & GitHub', 'Vercel', 'Linux'],
  },
];

export const COURSES: CourseItem[] = [
  {
    title: { en: 'Full Stack Open', ar: 'Full Stack Open' },
    provider: { en: 'University of Helsinki', ar: 'جامعة هلسنكي' },
    focus: {
      en: 'Modern full-stack web engineering with React, Node.js, TypeScript, APIs, and testing.',
      ar: 'تطوير الويب المتكامل الحديث باستخدام React وNode.js وTypeScript والواجهات البرمجية والاختبار.',
    },
    url: 'https://www.fullstackopen.com',
  },
  {
    title: { en: '1 Million Prompt Engineers', ar: 'مبادرة مليون مبرمج ذكاء اصطناعي' },
    provider: { en: 'Dubai Future Foundation', ar: 'مؤسسة دبي للمستقبل' },
    focus: {
      en: 'Practical prompt engineering, AI workflows, and effective human-AI collaboration.',
      ar: 'هندسة الأوامر العملية، ومسارات عمل الذكاء الاصطناعي، والتعاون الفعّال مع نماذج الذكاء الاصطناعي.',
    },
    url: 'https://dub.ai/en/omp/',
  },
  {
    title: { en: 'Junior Presidential Leadership Program (JPLP)', ar: 'البرنامج الرئاسي لتأهيل النشء للقيادة (JPLP)' },
    provider: { en: 'National Training Academy (NTA)', ar: 'الأكاديمية الوطنية للتدريب' },
    focus: {
      en: 'Leadership, strategic thinking, public impact, and youth development in Egypt.',
      ar: 'القيادة، والتفكير الاستراتيجي، والأثر المجتمعي، وتأهيل النشء في مصر.',
    },
    url: 'https://nta.gov.eg/junior-plp.html',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tatawwa-egypt',
    title: { en: 'Tatawwa Egypt', ar: 'تطوع مصر — Tatawwa Egypt' },
    tag: { en: 'CKP 2027 Entry', ar: 'مشاركة جائزة المبدع الصغير 2027' },
    image: '/images/parveender-coming-soon-hour-glass-4721933_1920.png',
    githubUrl: 'https://github.com/omarhossam-dev/tatawwa-egypt',
    bullets: {
      en: [
        'Built to connect youth and volunteers with structured community initiatives across Egypt.',
        'Focused on clean UX, fast load times, and practical workflows for organizers and volunteers.',
        'Actively developed and tracked as part of my Creative Kid Award 2027 submission.',
      ],
      ar: [
        'صُمم لربط الشباب والمتطوعين بالمبادرات المجتمعية المنظمة في مختلف أنحاء مصر.',
        'يركز على واجهة بسيطة وسرعة تحميل عالية لتسهيل تجربة المنظمين والمتطوعين.',
        'يُطوّر باستمرار ضمن مشاركتي في جائزة الدولة للمبدع الصغير 2027.',
      ],
    },
  },
  {
    id: 'carebridge',
    title: { en: 'CareBridge', ar: 'CareBridge — كير بريدج' },
    tag: { en: 'GNEC Hackathon 2026 • Team Lead', ar: 'هاكاثون GNEC 2026 • قائد فريق' },
    image: '/images/carebridge.png',
    githubUrl: 'https://github.com/omarhossam-dev/CareBridge',
    bullets: {
      en: [
        'Led a 5-member student team across 4 countries and time zones to ship a working MVP.',
        'Designed a privacy-first medical donation flow with zero patient photos or exposed real names.',
        'Aligned with UNSDG #3 to connect verified hospitals, patients, and donors transparently.',
      ],
      ar: [
        'قدت فريقاً طلابياً من 5 أعضاء عبر 4 دول ومناطق زمنية مختلفة لبناء نموذج أولي متكامل.',
        'صممت تدفق تبرع طبي يحفظ خصوصية المرضى دون صور شخصية أو كشف الأسماء الحقيقية.',
        'يتوافق مع هدف التنمية المستدامة الثالث لدعم المستشفيات المعتمدة والمرضى بشفافية.',
      ],
    },
  },
  {
    id: 'mongez',
    title: { en: 'Mongez', ar: 'منجز — Mongez' },
    tag: { en: 'Offline-First Productivity', ar: 'إنتاجية بدون إنترنت' },
    image: '/images/mongez.png',
    githubUrl: 'https://github.com/omarhossam-dev/mongez',
    bullets: {
      en: [
        'Tracks focus sessions, goals, daily tasks, and mistakes completely offline with zero sign-in friction.',
        'Built for speed and local persistence so your workflow never stalls on spotty connections.',
        'Designed around distraction-free daily execution and personal accountability.',
      ],
      ar: [
        'يتتبع جلسات التركيز والأهداف والمهام اليومية والأخطاء بالكامل دون الحاجة للإنترنت أو تسجيل الدخول.',
        'مبني لسرعة الأداء وحفظ البيانات محلياً لضمان استمرار العمل في أي وقت.',
        'يركز على التنفيذ اليومي البسيط والمنظم بعيداً عن التعقيد.',
      ],
    },
  },
];