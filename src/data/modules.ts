export type Lang = 'ar' | 'en';
export type Status = 'draft' | 'planned' | 'published' | 'updated';

export interface ModuleInfo {
  n: number;
  slug: string;
  ar: string;
  en: string;
  count: number;
  blurb: { ar: string; en: string };
}

export interface LessonInfo {
  module: number;
  index: number;
  slug: string;
  ar: string;
  en: string;
  status: Status;
}

export const modules: ModuleInfo[] = [
  { n: 0, slug: 'module-00', ar: 'أساسيات الكمبيوتر والـ Terminal', en: 'Computer, Terminal & Application Foundations', count: 8,
    blurb: { ar: 'أساس كل اللي جاي: الكمبيوتر بيشتغل إزاي، والـ Terminal، والتطبيق من الكود لحد ما يشتغل.', en: 'How a computer works, the terminal, and what an application really is.' } },
  { n: 1, slug: 'module-01', ar: 'Linux', en: 'Linux', count: 10,
    blurb: { ar: 'Linux من جوه: الـ Filesystem، المستخدمين والـPermissions، والعمليات والخدمات.', en: 'Linux from the inside: filesystem, users, permissions, processes and services.' } },
  { n: 2, slug: 'module-02', ar: 'Git وGitHub', en: 'Git & GitHub', count: 8,
    blurb: { ar: 'الفروع، الـ PRs، والمراجعة: إزاي تشتغل مع فريق من غير ما تخسر شغل.', en: 'Branches, pull requests and review: working with a team without losing work.' } },
  { n: 3, slug: 'module-03', ar: 'Bash Scripting', en: 'Bash Scripting', count: 8,
    blurb: { ar: 'سكربتات تخلص الشغل المتكرر بدل ما تعمله بإيدك كل مرة.', en: 'Scripts that replace repetitive manual work.' } },
  { n: 4, slug: 'module-04', ar: 'الشبكات', en: 'Networking', count: 10,
    blurb: { ar: 'IP وDNS وTCP وHTTP: الأساس اللي كل حاجة في DevOps مبنية عليه.', en: 'IP, DNS, TCP and HTTP: the ground everything in DevOps stands on.' } },
  { n: 5, slug: 'module-05', ar: 'Python للـ DevOps', en: 'Python for DevOps', count: 14,
    blurb: { ar: 'Python كأداة شغل يومية: سكربتات، APIs، وأتمتة.', en: 'Python as a daily tool: scripts, APIs and automation.' } },
  { n: 6, slug: 'module-06', ar: 'PostgreSQL', en: 'PostgreSQL', count: 7,
    blurb: { ar: 'تشغيل قاعدة بيانات وإدارتها كـ DevOps: نسخ احتياطي، استرجاع، ومراقبة.', en: 'Running and operating a database as DevOps: backup, restore and monitoring.' } },
  { n: 7, slug: 'module-07', ar: 'Docker وCI/CD', en: 'Docker & CI/CD', count: 14,
    blurb: { ar: 'من commit لـ deploy من غير ما تلمس الـServer بإيدك.', en: 'From commit to deploy without touching the server by hand.' } },
  { n: 8, slug: 'module-08', ar: 'Monitoring وSRE', en: 'Monitoring & SRE', count: 10,
    blurb: { ar: 'تشوف اللي بيحصل في السيستم قبل ما المستخدم يشتكي.', en: 'See what the system is doing before a user complains.' } },
  { n: 9, slug: 'module-09', ar: 'Ansible', en: 'Ansible', count: 8,
    blurb: { ar: 'تجهيز الـServers كود، مرة واحدة، وتتكرر بأمان.', en: 'Server setup as code: written once, repeated safely.' } },
  { n: 10, slug: 'module-10', ar: 'أساسيات الـ Cloud وOpenTofu', en: 'Cloud Fundamentals & OpenTofu', count: 14,
    blurb: { ar: 'الـ Infrastructure تتكتب كود وتتنسخ، وتتجرب محليًا من غير فاتورة.', en: 'Infrastructure as code, tested locally without a bill.' } },
  { n: 11, slug: 'module-11', ar: 'Kubernetes وHelm', en: 'Kubernetes & Helm', count: 14,
    blurb: { ar: 'تشغيل التطبيقات على نطاق أكبر من Server واحد، ببنية واضحة.', en: 'Running applications beyond a single server, with a clear structure.' } },
  { n: 12, slug: 'module-12', ar: 'GitOps وDevSecOps', en: 'GitOps & DevSecOps', count: 16,
    blurb: { ar: 'تأمّن اللي بتبنيه، وخلّي الـ Git هو مصدر الحقيقة للنشر.', en: 'Secure what you build, and make Git the source of truth for delivery.' } },
  { n: 13, slug: 'module-13', ar: 'البورتفوليو والمقابلات', en: 'Portfolio & Career', count: 5,
    blurb: { ar: 'مشروع التخرج: كل اللي اتعلمته يتحول لشغل حقيقي في بورتفوليو.', en: 'The capstone: turning everything you learned into real portfolio work.' } },
];

const m0Titles: { ar: string; en: string; status: Status }[] = [
  { ar: 'الكمبيوتر بيشتغل إزاي؟', en: 'How Does a Computer Work?', status: 'published' },
  { ar: 'الملفات والمجلدات والمسارات والامتدادات', en: 'Files, Folders, Paths and Extensions', status: 'published' },
  { ar: 'الـ Terminal: أول أداة في إيدك', en: 'The Terminal: Your First Tool', status: 'published' },
  { ar: 'التعامل مع الملفات والمجلدات', en: 'Working with Files & Directories', status: 'planned' },
  { ar: 'يعني إيه Process؟', en: 'What Is a Process?', status: 'planned' },
  { ar: 'من الكود للتطبيق اللي شغال', en: 'From Code to a Running Application', status: 'planned' },
  { ar: 'ليه الـ DevOps موجود؟', en: 'Why DevOps Exists', status: 'planned' },
  { ar: 'مراجعة Module 0 والتحدي العملي', en: 'Module 0 Review and Challenge', status: 'planned' },
];

export const totalLessons = modules.reduce((sum, m) => sum + m.count, 0);

export function lessonsOf(m: ModuleInfo): LessonInfo[] {
  const out: LessonInfo[] = [];
  for (let i = 1; i <= m.count; i++) {
    const known = m.n === 0 ? m0Titles[i - 1] : undefined;
    const num = String(i).padStart(2, '0');
    out.push({
      module: m.n,
      index: i,
      slug: `module-${String(m.n).padStart(2, '0')}-lesson-${num}`,
      ar: known ? known.ar : `الدرس ${i}`,
      en: known ? known.en : `Lesson ${i}`,
      status: known ? known.status : 'planned',
    });
  }
  return out;
}

export const allLessons: LessonInfo[] = modules.flatMap(lessonsOf);

export const publishedLessons = allLessons.filter((l) => l.status === 'published' || l.status === 'updated');

export const ui = {
  ar: {
    dir: 'rtl',
    brand: 'ورشة البرمجة',
    brandLatin: 'WARSHET BARMAGA',
    tagline: 'اتفرج، نفّذ، اختبر، وابنِ.',
    nav: { home: 'الرئيسية', about: 'عن الورشة', roadmap: 'خارطة التعلم', projects: 'المشاريع', resources: 'المكتبة' },
    switchTo: 'English',
    heroKicker: 'DevOps وDevSecOps من الصفر',
    heroLead: 'ورشة برمجة بالعربي: 14 موديول و146 درس من الأساسيات لحد البورتفوليو. كل درس بشرح عربي، وكل خطوة بتنفّذها على جهازك أو من المتصفح.',
    start: 'ابدأ التعلم',
    seeRoadmap: 'شوف خارطة التعلم',
    freeNote: 'التدريب كله محلي ومجاني: مفيش اشتراكات ولا سيرفرات مدفوعة عشان تبدأ.',
    roadmapTitle: 'خارطة التعلم',
    roadmapLead: '14 موديول و146 درس، بالترتيب. كل موديول بيبني على اللي قبله.',
    lessonsWord: 'درس',
    modulesWord: 'موديول',
    totalWord: 'الإجمالي',
    latestTitle: 'آخر الدروس المنشورة',
    latestEmpty: 'لسه مفيش دروس منشورة غير الدرس الأول. الباقي بيظهر هنا أول ما يتراجع وينشر.',
    openLesson: 'افتح الدرس',
    openModule: 'افتح الموديول',
    howTitle: 'طريقة التعلم',
    how: [
      { t: 'اتفرج', d: 'فيديو قصير لكل درس على القناة، بالعربي.' },
      { t: 'نفّذ', d: 'نفس الخطوات على جهازك، أو على لاب تفاعلي في المتصفح.' },
      { t: 'اختبر', d: 'تحدي بعد كل موديول يثبت إن اللي اتعلمته اتقفل.' },
      { t: 'وابنِ', d: 'مشروع بيكبر معاك لحد ما يبقى بورتفوليو تتكلم عنه.' },
    ],
    projectTitle: 'المشروع التراكمي: Warsha Deploy',
    projectBody: 'مشروع واحد بتكبره مع كل موديول: كود، CI/CD، نشر، ومراقبة. في الآخر بيبقى الحاجة اللي بتتكلم عنها في المقابلة.',
    status: { draft: 'مسودة', planned: 'قادم', published: 'منشور', updated: 'محدّث' },
    statusNote: 'حالة كل درس ظاهرة في الخارطة: القادم متاح كعنوان، والمنشور بس اللي بيتفتح.',
    lessonLabel: 'الدرس',
    moduleLabel: 'الموديول',
    duration: 'المدة',
    prereq: 'المتطلبات السابقة',
    prev: 'الدرس السابق',
    next: 'الدرس التالي',
    watch: 'اتفرج على الشرح',
    watchOnYouTube: 'اتفرج على يوتيوب',
    noVideo: 'فيديو الدرس هيتضاف هنا أول ما ينشر على القناة.',
    quizTitle: 'اختبار سريع',
    quizIntro: 'حل الأسئلة بعد الفيديو. التصحيح فوري، ومن غير ما تسجّل أو تبعت حاجة.',
    quizCorrect: 'صح.',
    quizWrong: 'مش إجابة صح. جرّب اختيار تاني.',
    quizReset: 'امسح الإجابات',
    onGitHub: 'الكود على GitHub',
    footerNote: 'ورشة برمجة بالعربي: DevOps وDevSecOps من الصفر. التدريب كله محلي ومجاني.',
    skip: 'تخطَّ إلى المحتوى',
    menu: 'القائمة',
    channel: 'القناة على يوتيوب',
    labs: 'لابات Killercoda',
    repo: 'المستودع على GitHub',
  },
  en: {
    dir: 'ltr',
    brand: 'Warshet Barmaga',
    brandLatin: 'A WORKSHOP IN ARABIC',
    tagline: 'Watch, build, test, ship.',
    nav: { home: 'Home', about: 'About', roadmap: 'Roadmap', projects: 'Projects', resources: 'Resources' },
    switchTo: 'Arabic',
    heroKicker: 'DevOps and DevSecOps from zero',
    heroLead: 'A hands-on workshop in Arabic: 14 modules and 146 lessons from the foundations to a portfolio. Every lesson is taught in Arabic and every step runs on your own machine or in the browser.',
    start: 'Start learning',
    seeRoadmap: 'See the roadmap',
    freeNote: 'Everything runs locally and for free: no subscriptions, no paid servers to begin.',
    roadmapTitle: 'Learning roadmap',
    roadmapLead: '14 modules and 146 lessons, in order. Each module builds on the one before it.',
    lessonsWord: 'lessons',
    modulesWord: 'modules',
    totalWord: 'Total',
    latestTitle: 'Latest published lessons',
    latestEmpty: 'Only the first lesson is published so far. The rest appear here once they are reviewed and published.',
    openLesson: 'Open lesson',
    openModule: 'Open module',
    howTitle: 'How the workshop works',
    how: [
      { t: 'Watch', d: 'A short video for every lesson on the channel, in Arabic.' },
      { t: 'Build', d: 'The same steps on your machine, or in an interactive browser lab.' },
      { t: 'Test', d: 'A challenge after each module that proves the material stuck.' },
      { t: 'Ship', d: 'One project that grows with you until it is portfolio work.' },
    ],
    projectTitle: 'The running project: Warsha Deploy',
    projectBody: 'One project you grow with every module: code, CI/CD, deployment and monitoring. By the end it is the thing you talk about in interviews.',
    status: { draft: 'Draft', planned: 'Planned', published: 'Published', updated: 'Updated' },
    statusNote: 'Every lesson shows its status on the roadmap: planned lessons are titles only, published lessons open.',
    lessonLabel: 'Lesson',
    moduleLabel: 'Module',
    duration: 'Duration',
    prereq: 'Prerequisites',
    prev: 'Previous lesson',
    next: 'Next lesson',
    watch: 'Watch the lesson',
    watchOnYouTube: 'Watch on YouTube',
    noVideo: 'The lesson video appears here once it is published on the channel.',
    quizTitle: 'Quick quiz',
    quizIntro: 'Answer these after the video. Correction is instant, with no sign-up and nothing to submit.',
    quizCorrect: 'Correct.',
    quizWrong: 'Not the right answer. Try another option.',
    quizReset: 'Clear answers',
    onGitHub: 'Code on GitHub',
    footerNote: 'A workshop in Arabic: DevOps and DevSecOps from zero. Everything runs locally and for free.',
    skip: 'Skip to content',
    menu: 'Menu',
    channel: 'YouTube channel',
    labs: 'Killercoda labs',
    repo: 'GitHub repository',
  },
} as const;

export const links = {
  youtube: 'https://www.youtube.com/@warshet_barmaga',
  github: 'https://github.com/warshet-barmaga',
  roadmapRepo: 'https://github.com/warshet-barmaga/devops-roadmap',
  killercoda: 'https://killercoda.com/warshet-barmaga',
};
