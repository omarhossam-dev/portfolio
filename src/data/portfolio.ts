export type Lang = 'en' | 'ar';

export interface ProjectItem {
  id: string;
  title: Record<Lang, string>;
  tag: Record<Lang, string>;
  image: string;
  githubUrl: string;
  bullets: Record<Lang, string[]>;
}

export const PROFILE = {
  name: { en: 'Omar Hossam', ar: 'عمر حسام' },
  role: {
    en: 'Full-Stack Developer & JPLP Fellow',
    ar: 'مطور ويب متكامل ومشارك في البرنامج الرئاسي للنشء',
  },
  bio: {
    en: '17 y/o developer from Egypt building fast, privacy-first web apps and community tools. Currently in JPLP (NTA), CKP 2027, Full Stack Open, and 1 Million Prompt Engineers.',
    ar: 'مطور ويب من مصر (17 سنة) أبني تطبيقات ويب سريعة تركز على الخصوصية والأثر المجتمعي. أشارك حالياً في البرنامج الرئاسي للنشء (الأكاديمية الوطنية للتدريب) وجائزة المبدع الصغير 2027، وأدرس Full Stack Open ومبادرة مليون مبرمج ذكاء اصطناعي.',
  },
  photo: '/images/omar.jpg',
  email: 'omar@omarhossam.dev',
  website: 'https://omarhossam.dev',
  socials: [
    { name: 'GitHub', url: 'https://github.com/omarhossam-dev' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/omarhossamdev' },
    { name: 'Dev.to', url: 'https://www.dev.to/omarhossam-dev' },
    { name: 'Facebook', url: 'https://www.facebook.com/omarhossamdev' },
    { name: 'Hackatime', url: 'https://hackatime.hackclub.com/@omarhossam-dev' },
  ],
};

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