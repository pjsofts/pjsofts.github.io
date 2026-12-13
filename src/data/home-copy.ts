import { SITE } from './site';
import { faNum } from './weeks-fa';

const { cohort } = SITE;
const weeksFa = faNum(cohort.weeks);
const priceFa = `${faNum(cohort.price)} دلار`;

export const HOME_EN = {
  hero: {
    label: 'Live AI engineering course',
    head: 'Build your own', accent: 'coding agent.',
    sub: 'Turn your software engineering experience into a working AI coding agent. Write the tool calls, wire up memory, and build the evals that tell you when it breaks.',
    join: 'Explore the live cohort', lab: 'Try the free lab',
    taughtBy: 'Taught by', instructor: SITE.instructor.name,
    figure: 'Anatomy of a coding agent', layers: 'Tools / Memory / Evals',
  },
  facts: [
    { label: 'Duration', value: `${cohort.weeks} weeks` },
    { label: 'Workload', value: '~6 hours / week' },
    { label: 'Format', value: 'Live online' },
    { label: 'Full tuition', value: `${cohort.priceLabel} total` },
  ],
  lab: {
    label: 'Inside the free starter lab', title: 'Find the bug in your first tool call.',
    text: 'The agent picks the right tool, yet its inventory lookup fails. Follow the trace, fix the Python function, and see all five checks pass.',
    action: 'Open the Python lab', note: 'Runs locally with Python 3. No API key needed.',
    preview: 'Sample lab results', before: 'Before the fix', after: 'After the fix',
    demo: 'Explore 13 workflow replays', eval: 'Read an eval case study',
  },
  curriculum: {
    label: 'Curriculum', title: 'One agent, built in layers.',
    text: 'Start with one tool call. Finish with a coding agent that can search a repository, ask before it edits files, and resume work across sessions.',
    phases: ['Agent foundations', 'Build the coding agent', 'Evaluate and orchestrate'],
    range: 'Weeks', week: 'Week', full: 'See the full curriculum', href: '/curriculum/',
  },
  mentor: {
    label: 'Your instructor', title: SITE.instructor.name,
    role: 'AI engineer and engineering team lead',
    text: 'At Agentonic, Pouria built a production voice-agent platform, from its retrieval tools to the evals behind each release. He brings a decade of backend and full-stack engineering to the course.',
    link: 'Read Pouria’s résumé', imageAlt: 'Pouria Jahandideh', studioAlt: 'The course studio with its red chair and pinboard of working notes.',
    fitTitle: 'Who should join?', fit: 'For engineers with several years of shipping software, a working knowledge of Python or TypeScript, and experience calling an API.',
  },
  offer: {
    label: 'Live mentorship', title: 'Build it with a mentor.',
    text: 'Bring your code to live sessions, get it reviewed, and work through the hard parts with Pouria and the cohort.',
    includes: ['Weekly online sessions', 'Code review and feedback', 'A portfolio-ready coding agent'],
    price: cohort.priceLabel, term: `for all ${cohort.weeks} weeks`, starts: `Cohorts start on ${cohort.starts}.`,
    email: 'Request a seat by email', linkedin: 'Message Pouria on LinkedIn',
    subject: 'AI engineering course — next cohort', body: 'Hi Pouria,\n\nI’d like to join the next AI engineering cohort. Please send me the start date and enrollment details.',
  },
  faq: {
    title: 'Before you join',
    items: [
      { q: 'What experience do I need?', a: 'The course assumes professional software engineering experience. If you can write Python or TypeScript and have used an HTTP API, you have the background. Prior machine learning experience is optional.' },
      { q: 'What can I try for free?', a: 'The Python starter lab, recorded workflow replays, and public curriculum are free. The mentorship adds live sessions, code review, and feedback on the full build.' },
      { q: 'Which language will I use?', a: 'The free starter lab uses Python. In the live cohort you can build in Python or TypeScript.' },
      { q: 'What will I have at the end?', a: 'A portfolio repository with your own coding agent, including a streaming interface, tools, permissions, retrieval, memory, sandboxing, and a regression suite.' },
      { q: 'When do cohorts start and what do they cost?', a: `A new online cohort starts on ${cohort.starts}. Tuition is ${cohort.priceLabel} for the full ${cohort.weeks} weeks. Plan for about six hours each week.` },
      { q: 'Can I join from Iran?', a: 'Yes. Classes run online, and the course overview and all twelve weekly outlines are available in Persian.' },
    ],
  },
};
export type HomeCopy = typeof HOME_EN;

export const HOME_FA: HomeCopy = {
  hero: {
    label: 'دوره زنده مهندسی هوش مصنوعی',
    head: 'ایجنت کدنویسی', accent: 'خودتان را بسازید.',
    sub: 'با تکیه بر تجربه مهندسی نرم‌افزارتان، یک ایجنت کدنویسی از صفر بسازید. ابزارهایش را بنویسید، به آن حافظه بدهید و با تست بفهمید کجا اشتباه می‌کند.',
    join: 'جزئیات دوره زنده', lab: 'آزمایشگاه رایگان',
    taughtBy: 'با تدریس', instructor: 'پوریا جهاندیده',
    figure: 'اجزای یک ایجنت کدنویسی', layers: 'ابزار / حافظه / ارزیابی',
  },
  facts: [
    { label: 'طول دوره', value: `${weeksFa} هفته` },
    { label: 'زمان مورد نیاز', value: 'حدود ۶ ساعت در هفته' },
    { label: 'نحوه برگزاری', value: 'آنلاین و زنده' },
    { label: 'شهریه کل دوره', value: priceFa },
  ],
  lab: {
    label: 'نمونه آزمایشگاه رایگان', title: 'خطای اولین فراخوانی ابزار را پیدا کنید.',
    text: 'ایجنت ابزار درست را انتخاب می‌کند، اما موجودی کالا را پیدا نمی‌کند. مسیر اجرا را دنبال کنید و تابع پایتون را طوری اصلاح کنید که هر پنج تست پاس شوند.',
    action: 'ورود به آزمایشگاه پایتون', note: 'تمرین به انگلیسی است و با پایتون ۳، بدون کلید API، روی سیستم شما اجرا می‌شود.',
    preview: 'نمونه نتایج آزمایشگاه', before: 'قبل از اصلاح', after: 'بعد از اصلاح',
    demo: 'مشاهده ۱۳ اجرای ضبط‌شده', eval: 'مطالعه یک نمونه ارزیابی',
  },
  curriculum: {
    label: 'سرفصل‌های دوره', title: 'یک ایجنت را لایه‌به‌لایه بسازید.',
    text: 'از یک فراخوانی ابزار شروع کنید و به ایجنتی برسید که در کد جست‌وجو می‌کند، پیش از ویرایش فایل اجازه می‌گیرد و در جلسه بعد کارش را ادامه می‌دهد.',
    phases: ['مبانی ساخت ایجنت', 'ساخت ایجنت کدنویسی', 'ارزیابی و هماهنگی چند ایجنت'],
    range: 'هفته‌های', week: 'هفته', full: 'مشاهده همه سرفصل‌ها', href: '/fa/curriculum/',
  },
  mentor: {
    label: 'مدرس دوره', title: 'پوریا جهاندیده', role: 'مهندس هوش مصنوعی و سرپرست تیم مهندسی',
    text: 'پوریا در Agentonic یک پلتفرم ایجنت صوتی برای استفاده واقعی ساخت؛ از ابزارهای بازیابی اطلاعات تا تست‌های ارزیابی هر نسخه. او تجربه ده سال کار بک‌اند و فول‌استک را به این دوره آورده است.',
    link: 'رزومه پوریا به انگلیسی', imageAlt: 'پوریا جهاندیده', studioAlt: 'استودیوی دوره با صندلی قرمز و تابلوی یادداشت‌ها.',
    fitTitle: 'این دوره برای چه کسی است؟', fit: 'برای مهندسانی که چند سال تجربه ساخت و انتشار نرم‌افزار دارند، با پایتون یا تایپ‌اسکریپت کد می‌نویسند و با API کار کرده‌اند.',
  },
  offer: {
    label: 'دوره زنده با منتور', title: 'در کنار منتور بسازید.',
    text: 'کدتان را به جلسه زنده بیاورید، بازخورد بگیرید و بخش‌های دشوار پروژه را همراه پوریا و هم‌دوره‌ای‌ها پیش ببرید.',
    includes: ['جلسه آنلاین هفتگی', 'بازبینی کد و بازخورد', 'یک ایجنت کدنویسی برای پورتفولیو'],
    price: priceFa, term: `برای کل ${weeksFa} هفته`, starts: 'دوره جدید اول هر ماه میلادی شروع می‌شود.',
    email: 'درخواست ثبت‌نام با ایمیل', linkedin: 'ارسال پیام به پوریا در لینکدین',
    subject: 'ثبت‌نام دوره بعدی مهندسی هوش مصنوعی', body: 'سلام پوریا،\n\nمی‌خواهم در دوره بعدی مهندسی هوش مصنوعی شرکت کنم. لطفاً تاریخ شروع و جزئیات ثبت‌نام را برایم بفرستید.',
  },
  faq: {
    title: 'پیش از ثبت‌نام',
    items: [
      { q: 'چه پیش‌نیازی لازم است؟', a: 'دوره برای افرادی با تجربه حرفه‌ای مهندسی نرم‌افزار طراحی شده است. اگر با پایتون یا تایپ‌اسکریپت کد می‌نویسید و با HTTP API کار کرده‌اید، آمادگی لازم را دارید. آشنایی قبلی با یادگیری ماشین اختیاری است.' },
      { q: 'کدام بخش‌ها رایگان است؟', a: 'آزمایشگاه مقدماتی پایتون، بازپخش اجرای گردش‌کارها و سرفصل‌های عمومی رایگان هستند. در دوره زنده، جلسه هفتگی و بازبینی کد و بازخورد روی پروژه کامل را هم دریافت می‌کنید.' },
      { q: 'با چه زبانی کد می‌نویسم؟', a: 'آزمایشگاه رایگان با پایتون است. در دوره زنده می‌توانید پروژه را با پایتون یا تایپ‌اسکریپت بسازید.' },
      { q: 'در پایان دوره چه چیزی می‌سازم؟', a: 'یک مخزن کد برای پورتفولیوی خود دارید که شامل ایجنت کدنویسی، رابط استریمینگ، ابزارها، سیستم مجوز، بازیابی اطلاعات، حافظه، محیط ایزوله و تست‌های رگرسیون است.' },
      { q: 'دوره چه زمانی شروع می‌شود و هزینه آن چقدر است؟', a: `اول هر ماه میلادی یک دوره آنلاین شروع می‌شود. شهریه کل ${weeksFa} هفته ${priceFa} است. برای دوره حدود شش ساعت در هفته زمان در نظر بگیرید.` },
      { q: 'از کدام شهرها می‌توانم شرکت کنم؟', a: 'کلاس‌ها آنلاین هستند. از تهران، شهرهای دیگر ایران و خارج از ایران می‌توانید در دوره شرکت کنید.' },
    ],
  },
};
