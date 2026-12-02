export type Lang = 'ar' | 'en'

export interface Dict {
  logo: string
  nav: string[]
  eyebrow: string
  name1: string
  name2: string
  subPre: string
  subBold: string
  subMid: string
  subMark: string
  subPost: string
  cta1: string
  cta2: string
  statPre: string
  statBold: string
  statPost: string
  roleLabel: string
  roleDesc: string
  stackCap: string
  expCap: string
  now: string
  nowLong: string
  workKicker: string
  workTitle: string
  visit: string
  expKicker: string
  expTitle: string
  eduH: string
  awH: string
  cKicker: string
  cBig: string
  cSub: string
  cfTitle: string
  cfName: string
  cfMail: string
  cfMsg: string
  cfSend: string
  cMailName: string
  footerName: string
  footerText: string
  footerFont: string
  marquee: string[]
  title: string
}

export const T: Record<Lang, Dict> = {
  ar: {
    logo: 'عمر',
    nav: ['الرئيسية', 'أعمالي', 'خبرتي', 'تواصل'],
    eyebrow: 'مطوّر واجهات أمامية • القاهرة، مصر',
    name1: 'عمر',
    name2: 'أحمد',
    subPre: 'بحوّل الأفكار لواجهات ويب',
    subBold: 'سريعة ومتجاوبة',
    subMid: 'ومركّزة على المستخدم.',
    subMark: 'React.js',
    subPost: 'هو سلاحي الأساسي، والكود النضيف هو أسلوبي.',
    cta1: 'شوف أعمالي',
    cta2: 'كلّمني',
    statPre: '',
    statBold: 'مستخدم متزامن',
    statPost: 'على تطبيق شات real-time بزمن استجابة أقل من 150 مللي ثانية.',
    roleLabel: 'الدور الحالي',
    roleDesc: 'بقود التقنية في منصة بتجمع مجتمع كورة الشوارع في مصر بماتشات وإحصائيات موثّقة.',
    stackCap: 'الأدوات الأساسية',
    expCap: 'الخبرة والتعليم',
    now: 'حالي',
    nowLong: 'حتى الآن',
    workKicker: 'شغل حقيقي، شغال دلوقتي',
    workTitle: 'أعمالي',
    visit: 'زيارة الموقع',
    expKicker: 'المشوار لحد دلوقتي',
    expTitle: 'خبرتي',
    eduH: 'التعليم',
    awH: 'جوائز',
    cKicker: 'الخطوة الجاية',
    cBig: 'خلّينا نبني حاجة جامدة',
    cSub: 'عندك فكرة مشروع أو واجهة محتاجة تتعمل صح؟ ابعتلي، برد بسرعة.',
    cfTitle: 'ابعتلي رسالة، توصلني على واتساب على طول',
    cfName: 'اسمك',
    cfMail: 'إيميلك',
    cfMsg: 'رسالتك',
    cfSend: 'ابعت على واتساب',
    cMailName: 'إيميل',
    footerName: 'عمر أحمد',
    footerText: 'صُمم واتبنى بحب للتفاصيل • القاهرة، 2026',
    footerFont: 'بخط ثمانية الرسمي',
    marquee: ['متاح لمشاريع فري لانس', 'واجهات React سريعة', 'تصميم UI/UX', 'كود نضيف وقابل للصيانة', 'من الفكرة للنشر'],
    title: 'عمر أحمد • مطوّر واجهات أمامية',
  },
  en: {
    logo: 'Omar',
    nav: ['Home', 'Work', 'Experience', 'Contact'],
    eyebrow: 'Front-End Developer • Cairo, Egypt',
    name1: 'OMAR',
    name2: 'AHMED',
    subPre: 'I turn ideas into',
    subBold: 'fast, responsive',
    subMid: ', user-focused web interfaces.',
    subMark: 'React.js',
    subPost: 'is my main weapon, clean code is my style.',
    cta1: 'See my work',
    cta2: 'Talk to me',
    statPre: '',
    statBold: 'concurrent users',
    statPost: 'on a real-time chat app, with message latency under 150 ms.',
    roleLabel: 'Current role',
    roleDesc: "Leading the tech at the platform uniting Egypt's street-football community with verified matches and stats.",
    stackCap: 'Core stack',
    expCap: 'Experience & education',
    now: 'now',
    nowLong: 'present',
    workKicker: 'Real work, live right now',
    workTitle: 'My Work',
    visit: 'Visit site',
    expKicker: 'The journey so far',
    expTitle: 'Experience',
    eduH: 'Education',
    awH: 'Awards',
    cKicker: 'Next step',
    cBig: "Let's build something great",
    cSub: 'Got a project idea or an interface that needs to be done right? Message me, I reply fast.',
    cfTitle: 'Send me a message, it lands straight on my WhatsApp',
    cfName: 'Your name',
    cfMail: 'Your email',
    cfMsg: 'Your message',
    cfSend: 'Send via WhatsApp',
    cMailName: 'Email',
    footerName: 'Omar Ahmed',
    footerText: 'Designed and built with love for detail • Cairo, 2026',
    footerFont: 'Set in the official Thmanyah typeface',
    marquee: ['Available for freelance', 'Fast React interfaces', 'UI/UX design', 'Clean, maintainable code', 'From idea to launch'],
    title: 'Omar Ahmed • Front-End Developer',
  },
}

/* ---------------- stack wall ---------------- */
export interface StackItem { name: string; icon: string }
export const STACK: StackItem[] = [
  { name: 'React.js', icon: 'react' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'Redux', icon: 'redux' },
  { name: 'Tailwind', icon: 'tailwindcss' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'Three.js', icon: 'threedotjs' },
  { name: 'Supabase', icon: 'supabase' },
  { name: 'Vite', icon: 'vite' },
  { name: 'Git', icon: 'git' },
  { name: 'Socket.IO', icon: 'socketdotio' },
]

/* ---------------- home mini rows ---------------- */
export interface MiniRow { icon: string; title: LocalText; sub: LocalText; when: LocalText }
export interface LocalText { ar: string; en: string }
export const MINI_ROWS: MiniRow[] = [
  {
    icon: 'briefcase',
    title: { ar: 'Codveda Technologies · Front-End Intern', en: 'Codveda Technologies · Front-End Intern' },
    sub: { ar: 'تطوير واجهات React لمشاريع عملاء دوليين', en: 'React interfaces for international client projects' },
    when: { ar: 'حالي', en: 'now' },
  },
  {
    icon: 'code-xml',
    title: { ar: 'DEPI · Front-End Developer', en: 'DEPI · Front-End Developer' },
    sub: { ar: 'مبادرة رواد مصر الرقمية، وزارة الاتصالات', en: 'Digital Egypt Pioneers Initiative, Ministry of Communications' },
    when: { ar: '2024 – 2025', en: '2024 – 2025' },
  },
  {
    icon: 'graduation-cap',
    title: { ar: 'هندسة الحاسبات، السنة النهائية', en: 'Computer Engineering, final year' },
    sub: { ar: 'معهد السفوة العالي للهندسة، القاهرة', en: 'Al Safwa High Institute of Engineering, Cairo' },
    when: { ar: '2022 • حتى الآن', en: '2022 • present' },
  },
]

/* ---------------- projects ---------------- */
export interface Project {
  num: string
  meta: string
  name: LocalText
  role: LocalText
  desc: LocalText
  tags: StackItem[]
  url: string
  img: string
}
export const PROJECTS: Project[] = [
  {
    num: '01',
    meta: 'PWA · 38+ screens',
    name: { ar: 'ELKAWERA', en: 'ELKAWERA' },
    role: { ar: 'CTO • كل التقنية من أول سطر', en: 'CTO • all the tech from the first line' },
    desc: {
      ar: 'منصة ومجتمع كورة الشوارع في مصر: ماتشات موثّقة، كروت لاعبين بنظام FUT، دوريات وتسجيل أهداف.',
      en: "Egypt's street-football community platform: verified matches, FUT-style player cards, leagues and goal tracking.",
    },
    tags: [
      { name: 'React', icon: 'react' },
      { name: 'Vite PWA', icon: 'vite' },
      { name: 'Realtime', icon: 'socketdotio' },
    ],
    url: 'https://elkawera.com',
    img: '/assets/proj/elkawera.png',
  },
  {
    num: '02',
    meta: 'React · Supabase',
    name: { ar: 'تتبعني', en: 'Tatab3ny' },
    role: { ar: 'مساعد مالي شخصي', en: 'Personal finance assistant' },
    desc: {
      ar: 'مساعد مالي شخصي لمصر والمنطقة: مصروفات وجمعيات وأهداف مالية، بلوحة تحكم تفاعلية ورسوم بيانية لحظية.',
      en: 'Personal finance assistant for Egypt and MENA: expenses, gameya rotations and money goals, with live interactive dashboards.',
    },
    tags: [
      { name: 'React', icon: 'react' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Supabase', icon: 'supabase' },
    ],
    url: 'https://tatab3ny.vercel.app/',
    img: '/assets/proj/tatab3ny.png',
  },
  {
    num: '03',
    meta: 'React · Gemini AI',
    name: { ar: 'CareerSync', en: 'CareerSync' },
    role: { ar: 'محرك توظيف بالذكاء الاصطناعي', en: 'AI-powered recruitment engine' },
    desc: {
      ar: 'بيحلل الـ CV ضد أنظمة ATS وبيقترح تحسينات فورية عشان توظيفك يعدّي.',
      en: 'Scores your CV against ATS systems and suggests instant fixes so your application gets through.',
    },
    tags: [
      { name: 'React', icon: 'react' },
      { name: 'Gemini AI', icon: 'rocket' },
      { name: 'Tailwind', icon: 'tailwindcss' },
    ],
    url: 'https://career-sync-beta.vercel.app/',
    img: '/assets/proj/careersync.png',
  },
]

/* ---------------- experience ---------------- */
export interface XpRow { icon: string; co: string; role: LocalText; desc: LocalText; when: LocalText; whenBold: boolean }
export const XP: XpRow[] = [
  {
    icon: 'briefcase',
    co: 'Codveda Technologies',
    role: { ar: 'Front-End Developer Intern • Remote', en: 'Front-End Developer Intern • Remote' },
    desc: { ar: 'تطوير واجهات React لمشاريع عملاء دوليين، من التصميم للنشر.', en: 'React interfaces for international client projects, from design to ship.' },
    when: { ar: 'حالي', en: 'now' },
    whenBold: true,
  },
  {
    icon: 'shield',
    co: 'ELKAWERA',
    role: { ar: 'Chief Technology Officer • القاهرة', en: 'Chief Technology Officer • Cairo' },
    desc: { ar: 'قيادة التقنية كاملة: معمارية الـ PWA، الـ realtime، وخارطة طريق المنتج.', en: 'Full tech leadership: PWA architecture, realtime stack and product roadmap.' },
    when: { ar: 'حالي', en: 'now' },
    whenBold: true,
  },
  {
    icon: 'code-xml',
    co: 'DEPI',
    role: { ar: 'Front-End Developer • القاهرة', en: 'Front-End Developer • Cairo' },
    desc: { ar: 'مبادرة رواد مصر الرقمية، وزارة الاتصالات وتكنولوجيا المعلومات.', en: 'Digital Egypt Pioneers Initiative, Ministry of Communications and IT.' },
    when: { ar: '2024 – 2025', en: '2024 – 2025' },
    whenBold: false,
  },
]

export interface EaRow { title: LocalText; sub: LocalText; year: LocalText }
export const EDU: EaRow[] = [
  {
    title: { ar: 'هندسة الحاسبات، السنة النهائية', en: 'Computer Engineering, final year' },
    sub: { ar: 'معهد السفوة العالي للهندسة، القاهرة', en: 'Al Safwa High Institute of Engineering, Cairo' },
    year: { ar: '2022 • حتى الآن', en: '2022 • present' },
  },
]
export const AWARDS: EaRow[] = [
  {
    title: { ar: 'أفضل مشروع للترم', en: 'Best Project of the Semester' },
    sub: { ar: 'نظام بنكي بـ C++ (تصميم وأمان)', en: 'C++ bank system (design and security)' },
    year: { ar: 'يونيو 2024', en: 'Jun 2024' },
  },
  {
    title: { ar: 'شهادة تقدير، وزارة الاتصالات', en: 'Certificate of Recognition, Ministry of Communications' },
    sub: { ar: 'قيادة فريق حفل تخرج رواد مصر الرقمية', en: 'Leading the Digital Pioneers graduation team' },
    year: { ar: 'أكتوبر 2024', en: 'Oct 2024' },
  },
]

/* ---------------- contact ---------------- */
export interface ContactLink { name: string; handle: string; url: string; icon: string; external: boolean }
export const CONTACTS: ContactLink[] = [
  { name: '__mail__', handle: 'omarahmedt2460@gmail.com', url: 'mailto:omarahmedt2460@gmail.com', icon: 'gmail', external: false },
  { name: 'WhatsApp', handle: '+20 111 178 0618', url: 'https://wa.me/201111780618', icon: 'whatsapp', external: true },
  { name: 'GitHub', handle: 'omar-ahmed2', url: 'https://github.com/omar-ahmed2', icon: 'github', external: true },
]
export const WHATSAPP_NUMBER = '201111780618'
