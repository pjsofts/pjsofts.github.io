/**
 * Copy for the landing page, in English (/) and Persian (/fa/).
 * HomePage.astro renders either one; the markup and styles are shared.
 * Strings marked `html` are rendered with set:html, so they may hold links
 * and <b>. They are our own copy, never user input.
 */
import { SITE } from './site';
import { COURSE } from './course-resources';
import { faNum } from './weeks-fa';

type Icon = 'repl' | 'tools' | 'search' | 'context' | 'plan' | 'memory' | 'sandbox' | 'evals' | 'agents';

export interface HomeCopy {
  arrow: string;
  curriculumHref: string;
  announce: { bold: string; rest: string };
  hero: { label: string; head: string; mark: string; sub: string; ctaLab: string; ctaCurriculum: string; noteHtml: string; termNote: string };
  marquee: string[];
  starts: { h: string; p: string; link: string; href: string }[];
  studio: { alt: string; note: string; caption: string };
  audience: { label: string; h2: string; lede: string; points: { h: string; p: string }[]; noteHtml: string };
  problem: { label: string; h2Html: string; lede: string; paras: string[]; premise: { strong: string; text: string } };
  capstone: { label: string; h2: string; lede: string; meta: string; items: [Icon, string, string, boolean][] };
  curriculum: { label: string; h2: string; lede: string; part1: string; part1Name: string; part2: string; part2Name: string; ships: string; weekNote?: string; open: string; certHtml: string };
  steps: { label: string; h2: string; items: [string, string, string][]; insideLabel: string; insideText: string };
  fit: { label: string; h2: string; yesH: string; yes: string[]; noH: string; no: string[] };
  instructor: { label: string; name: string; role: string; alt: string; badge: string; paras: string[]; resume: string; linkedin: string };
  faq: { label: string; h2: string; items: { q: string; a: string }[] };
  final: { h2: string; p: string; price: { amount: string; rest: string }; cta: string; fineHtml: string };
}

const { cohort } = SITE;

export const HOME_EN: HomeCopy = {
  arrow: '→',
  curriculumHref: '/curriculum/',
  announce: { bold: 'Try the workflow demo', rest: '· 13 browser replays' },
  hero: {
    label: 'AI engineering course for experienced software engineers',
    head: 'Build an AI agent from scratch.',
    mark: 'Learn to prove it works.',
    sub: 'For software engineers with years of production experience who are moving into AI engineering. Write your first tool call, debug a failure, and verify your fix. Then build toward a coding agent you can trace, evaluate, and improve.',
    ctaLab: 'Start the free lab',
    ctaCurriculum: 'See the 12-week curriculum',
    noteHtml: 'The starter uses Python and needs no API key. <a href="#mentorship">Live mentorship</a> is also available. <a href="/fa/" hreflang="fa" lang="fa">نسخه فارسی</a>',
    termNote: 'Week 6, your own tool, your own permission gate.',
  },
  marquee: ['The agent loop', 'Tool calling', 'Evals', 'Context engineering', 'RAG', 'Sandboxing', 'Streaming', 'Permissions', 'Sub-agents', 'No frameworks'],
  starts: [
    { h: 'How an eval caught a broken diagram', p: 'A stricter rubric exposed disconnected arrows. Inspect the recorded cases and rerun the scoring.', link: 'Read the eval walkthrough', href: COURSE.evalArticle },
    { h: 'Run the lab with a group', p: 'A 75-minute session with slides, an exercise, a rubric, and an answer key.', link: 'Open the facilitator kit', href: COURSE.teach },
  ],
  studio: {
    alt: 'The studio: a whitewashed brick wall, a steel pinboard covered in prints and sticky notes, a red chair and blue poufs on a wooden floor in low sunlight.',
    note: 'The studio',
    caption: 'Prints on the pinboard, code on the screen. This is where the course is built.',
  },
  audience: {
    label: 'Who it is for',
    h2: 'Built for experienced software engineers moving into AI engineering',
    lede: 'This course is for working software engineers with several years of production experience (backend, full-stack, mobile, DevOps or data) who want to transition into AI engineering. It assumes you already ship software. It teaches what changes when a language model sits in the middle of your system.',
    points: [
      { h: 'Years of engineering behind you', p: 'You have built and maintained production systems, and you learn faster from code than from slides.' },
      { h: 'Moving into AI engineering', p: 'You want an AI engineer role, or to lead the AI work on your current team. A certificate is not the goal.' },
      { h: 'Depth, not demos', p: 'You want to understand agents well enough to debug them, measure them, and defend your design in a review or an interview.' },
    ],
    noteHtml: 'Based in Iran? This is the most hands-on, in-depth AI engineering course for software engineers in Tehran and across Iran. Classes are online. <a href="/fa/" hreflang="fa">Read the course page in Persian</a>.',
  },
  problem: {
    label: 'Why this exists',
    h2Html: 'Most engineers use AI&nbsp;tools.<br />Very few can build one.',
    lede: 'There is a widening gap in this field. On one side, developers who call an API and wire up a framework. On the other, engineers who understand what happens between the prompt and the answer.',
    paras: [
      'People who can debug a runaway agent loop, explain why a tool call failed, cut a token bill in half, and prove a change made things better. That second group is small, and it is what companies are actually hiring for.',
      'The fastest way in is not another tutorial. It is building the thing yourself, once, properly.',
    ],
    premise: { strong: 'The premise.', text: 'Build a working clone of a professional AI coding agent — the kind you already use every day — and you will understand this field better than almost anyone who only consumes it. That is the entire course.' },
  },
  capstone: {
    label: 'The capstone',
    h2: 'What you have by Week 12',
    lede: 'Not notes. A tool — built one subsystem per week.',
    meta: '/help · /cost · Ctrl+C · 1,200 lines you wrote',
    items: [
      ['repl', 'Streaming chat REPL', 'A terminal interface with slash commands, safe interrupts and a live cost meter.', true],
      ['tools', 'A real toolset', 'Read, write, edit, bash, glob and grep — behind a permission system you trust.', false],
      ['search', 'Semantic code search', 'A vector database you wrote yourself: chunking, embeddings, incremental indexing.', false],
      ['context', 'Context engineering', 'Assembled system prompts, project rules from AGENTS.md, and compaction that survives long sessions.', false],
      ['plan', 'Planning & restraint', 'Plan mode, a maintained todo list, and a harness that decides what "done" means.', false],
      ['memory', 'Durable memory', 'Resumable sessions, cross-project memory, and clean handoffs between days.', false],
      ['sandbox', 'A secure sandbox', 'OS-enforced limits and a directory jail, so model-written code cannot hurt you.', false],
      ['evals', 'Tracing & evals', 'Full request tracing, cost and latency observability, and a regression suite you own.', false],
      ['agents', 'Multi-agent orchestration', 'Sub-agents with narrow toolsets, running in parallel and merging cleanly.', false],
    ],
  },
  curriculum: {
    label: 'The roadmap',
    h2: 'Twelve weeks, one real product',
    lede: 'Five weeks of fundamentals most courses never reach, then seven that assemble them into a working clone of a professional coding agent.',
    part1: 'Part I',
    part1Name: 'Foundations',
    part2: 'Part II',
    part2Name: 'Build the clone',
    ships: 'Ships:',
    open: 'Open the full curriculum',
    certHtml: 'Preparing for a Claude certification? The free <a href="/certification/">CCDV-P study guide</a> covers all eight exam domains with labs and practice questions.',
  },
  steps: {
    label: 'How a week goes',
    h2: 'Read it, build it, then read the real thing',
    items: [
      ['01', 'Read the handout', 'A designed, self-contained handout — concepts, code, and the reasoning behind each decision.'],
      ['02', 'Build it yourself', 'Every part is a runnable checkpoint. You type the code; nothing is copy-paste theatre.'],
      ['03', 'Study the real thing', 'We open the actual Claude Code source and compare your subsystem with the production one.'],
      ['04', 'Prove it works', 'Evals, tracing and measurement — so improvements are demonstrated, not claimed.'],
    ],
    insideLabel: 'Inside Claude Code',
    insideText: 'A recurring feature of the handouts. After you build a subsystem we open the real implementation and study the decisions a production team made — the constants they picked, the edge cases they hit, the comments they left behind. Building a demo is easy. The gap between a demo and a product is exactly what those sections are about.',
  },
  fit: {
    label: 'Fit',
    h2: 'Is it a fit?',
    yesH: 'A good fit if you…',
    yes: [
      'Have several years of experience as a professional software engineer',
      'Write Python or TypeScript comfortably',
      'Are moving into AI engineering and need a portfolio project',
      'Want depth, not another API tutorial',
      'Prefer building the primitive over configuring the framework',
    ],
    noH: 'Not a fit if you…',
    no: [
      'Are just starting to program — this course assumes production experience',
      'Want to train or fine-tune models — this is systems, not research',
      'Are looking for no-code or prompt-only workflows',
      'Cannot commit about six hours a week to building',
    ],
  },
  instructor: {
    label: 'Who teaches it',
    name: 'Pouria Jahandideh',
    role: 'AI Engineer · Engineering Team Lead · 10 years in production',
    alt: `${SITE.instructor.name}, instructor`,
    badge: 'instructor',
    paras: [
      "I've built AI agents in production: as Senior AI Engineer at Agentonic I owned a voice agent platform end to end, from tool use and RAG to the evals that gate its releases. Before that I spent a decade as a backend and full-stack engineer and team lead across fintech, ride-hailing at 40M-user scale, and telecom e-commerce used in 10,000 stores.",
      'I have been teaching that whole time: a full-stack curriculum of my own, and hundreds of students mentored through JavaScript, React, Python, Linux, DevOps and Kubernetes. This course is what I wish had existed when I started building agents.',
    ],
    resume: 'Full résumé',
    linkedin: 'LinkedIn ↗',
  },
  faq: {
    label: 'Questions',
    h2: 'Frequently asked',
    items: [
      {
        q: 'Who is this course for?',
        a: 'Software engineers with several years of professional experience (backend, full-stack, mobile, DevOps or data) who want to move into AI engineering. It is not a beginner programming course: it assumes you already build and ship production software.',
      },
      {
        q: 'Do I need machine learning experience?',
        a: 'No. This is systems engineering, not research. If you can write Python or TypeScript and have called an API, you have the background. We never train a model — we build the software around one.',
      },
      {
        q: 'Which language do I write in?',
        a: 'The starter lab uses Python. The live mentorship supports Python and TypeScript. Public exercises list their language where you open them.',
      },
      {
        q: 'Why no frameworks?',
        a: 'Because a framework is exactly the thing you are trying to understand. You write the agent loop, the tool dispatch, the context assembly and the eval harness yourself — and afterwards you can read any framework and know what it is doing for you.',
      },
      {
        q: 'How much time per week?',
        a: 'About six hours: a live session, the handout, and the build. The build is the part that matters and the part nobody can do for you.',
      },
      {
        q: 'What do I actually have at the end?',
        a: 'A working AI coding agent you wrote — streaming REPL, real tools, permissions, memory, RAG, sandbox, evals and sub-agents — plus the portfolio repo and the ability to explain every line of it in an interview.',
      },
      {
        q: 'Is this cohort-based or self-paced?',
        a: 'Start on your own with the free Python lab, workflow replay, and public course materials. The 12-week mentorship adds live sessions, feedback, and a group for the full build.',
      },
      {
        q: 'How much does the mentorship cost, and when does it start?',
        a: `${cohort.priceLabel} for the full ${cohort.weeks} weeks. A new online cohort starts on ${cohort.starts}, so you never wait more than a few weeks to join.`,
      },
      {
        q: 'Is there an AI engineering course for engineers in Iran, in Persian?',
        a: `Yes, this one. It is the most hands-on, in-depth AI engineering course for software engineers in Tehran and across Iran, and the course page is also in Persian at ${SITE.url}/fa/. Classes are online, so you can join from any city.`,
      },
    ],
  },
  final: {
    h2: 'Build the full agent with a mentor',
    p: 'The 12-week online cohort adds live sessions, code review and feedback. Plan for about six hours a week in Python or TypeScript.',
    price: { amount: cohort.priceLabel, rest: `for all ${cohort.weeks} weeks · new cohort starts ${cohort.starts}` },
    cta: 'Reserve a seat in the next cohort',
    fineHtml: `Questions first? Message me or <a href="mailto:${SITE.instructor.email}">send an email</a>.`,
  },
};

const W = faNum(cohort.weeks);
const PRICE_FA = `${faNum(cohort.price)} دلار`;

export const HOME_FA: HomeCopy = {
  arrow: '←',
  curriculumHref: '/fa/curriculum/',
  announce: { bold: 'دموی Workflowها را ببینید', rest: '| ۱۳ بازپخش تعاملی در مرورگر' },
  hero: {
    label: 'دوره مهندسی هوش مصنوعی برای مهندسان نرم‌افزار باتجربه',
    head: 'یک AI Agent را از صفر بسازید.',
    mark: 'و ثابت کنید که کار می‌کند.',
    sub: 'عملی‌ترین و عمیق‌ترین دوره AI Engineering در ایران، برای مهندسان نرم‌افزاری که چند سال سابقه کار دارند و می‌خواهند وارد مهندسی هوش مصنوعی شوند. اولین Tool Call را بنویسید، یک خطا را دیباگ کنید و درستی اصلاح را ثابت کنید؛ بعد قدم‌به‌قدم یک Coding Agent بسازید که می‌توانید Trace، ارزیابی و بهترش کنید.',
    ctaLab: 'شروع آزمایشگاه رایگان',
    ctaCurriculum: `سرفصل‌های ${W} هفته`,
    noteHtml: 'آزمایشگاه شروع با Python است و API Key لازم ندارد (محتوای آن انگلیسی است). <a href="#mentorship">دوره زنده با منتور</a> هم برگزار می‌شود. <a href="/" hreflang="en" lang="en">English</a>',
    termNote: 'هفته ۶: ابزار خودتان، Permission Gate خودتان',
  },
  marquee: ['Agent Loop', 'Tool Calling', 'Eval', 'Context Engineering', 'RAG', 'Sandbox', 'Streaming', 'Permission', 'Sub-Agent', 'بدون فریم‌ورک'],
  starts: [
    { h: 'یک Eval چطور دیاگرام خراب را پیدا کرد', p: 'یک معیار سخت‌گیرانه‌تر فلش‌های جدا افتاده را نشان داد. نمونه‌های ثبت‌شده را ببینید و امتیازدهی را دوباره اجرا کنید. (مقاله به انگلیسی)', link: 'خواندن مقاله Eval', href: COURSE.evalArticle },
    { h: 'آزمایشگاه را با تیم‌تان برگزار کنید', p: 'یک جلسه ۷۵ دقیقه‌ای با اسلاید، تمرین، معیار ارزیابی و پاسخ‌نامه. (به انگلیسی)', link: 'باز کردن کیت مدرس', href: COURSE.teach },
  ],
  studio: {
    alt: 'استودیو: دیوار آجری سفید، تخته فلزی پر از پرینت و یادداشت، صندلی قرمز و پوف‌های آبی روی کف چوبی در نور عصر.',
    note: 'استودیو',
    caption: 'پرینت‌ها روی تخته، کد روی صفحه. این دوره اینجا ساخته می‌شود.',
  },
  audience: {
    label: 'مخاطب دوره',
    h2: 'برای مهندسان نرم‌افزار باتجربه‌ای که می‌خواهند وارد AI Engineering شوند',
    lede: 'این دوره برای برنامه‌نویس‌ها و مهندسان نرم‌افزاری است که چند سال سابقه کار حرفه‌ای دارند (بک‌اند، فول‌استک، موبایل، DevOps یا دیتا) و می‌خواهند مسیر شغلی‌شان را به سمت مهندسی هوش مصنوعی تغییر دهند. فرض دوره این است که شما نرم‌افزار واقعی ساخته‌اید و نگه داشته‌اید؛ چیزی که یاد می‌گیرید این است که وقتی یک مدل زبانی وسط سیستم قرار می‌گیرد، چه چیزی عوض می‌شود.',
    points: [
      { h: 'چند سال تجربه مهندسی', p: 'سیستم‌های پروداکشن ساخته‌اید و نگه داشته‌اید، و از خواندن کد سریع‌تر یاد می‌گیرید تا از اسلاید.' },
      { h: 'در مسیر AI Engineering', p: 'هدفتان یک موقعیت شغلی AI Engineer است، یا رهبری کارهای هوش مصنوعی در تیم فعلی‌تان. هدف گرفتن مدرک نیست.' },
      { h: 'عمق، نه دمو', p: 'می‌خواهید Agentها را آن‌قدر خوب بفهمید که بتوانید دیباگشان کنید، اندازه‌شان بگیرید و از طراحی‌تان در Design Review یا مصاحبه دفاع کنید.' },
    ],
    noteHtml: 'دوره کاملاً آنلاین است؛ از تهران، اصفهان، شیراز، مشهد، تبریز، کرج یا هر شهر دیگری در ایران و خارج از ایران می‌توانید شرکت کنید.',
  },
  problem: {
    label: 'چرا این دوره',
    h2Html: 'بیشتر مهندس‌ها از ابزارهای AI استفاده می‌کنند.<br />تعداد کمی می‌توانند یکی بسازند.',
    lede: 'در این حوزه شکافی رو به گسترش هست. یک طرف برنامه‌نویس‌هایی که یک API صدا می‌زنند و یک فریم‌ورک را وصل می‌کنند. طرف دیگر مهندس‌هایی که می‌فهمند بین Prompt و جواب دقیقاً چه اتفاقی می‌افتد.',
    paras: [
      'کسانی که می‌توانند یک Agent Loop از کنترل خارج‌شده را دیباگ کنند، توضیح بدهند چرا یک Tool Call شکست خورد، هزینه توکن را نصف کنند و ثابت کنند یک تغییر واقعاً بهتر کرده. این گروه دوم کوچک است، و شرکت‌ها دقیقاً همین‌ها را استخدام می‌کنند.',
      'سریع‌ترین راه ورود یک آموزش دیگر نیست. این است که خودتان یک بار، درست و کامل، آن را بسازید.',
    ],
    premise: { strong: 'ایده اصلی.', text: 'یک کلون کارای یک AI Coding Agent حرفه‌ای بسازید (از همان‌هایی که هر روز استفاده می‌کنید) تا این حوزه را بهتر از تقریباً هر کسی که فقط مصرف‌کننده آن است بفهمید. کل دوره همین است.' },
  },
  capstone: {
    label: 'پروژه نهایی',
    h2: `آنچه تا پایان هفته ${W} دارید`,
    lede: 'جزوه نه، یک ابزار واقعی؛ هر هفته یک زیرسیستم.',
    meta: '/help · /cost · Ctrl+C · 1,200 lines you wrote',
    items: [
      ['repl', 'REPL چت استریمینگ', 'رابط ترمینالی با Slash Command، توقف امن و نمایش زنده هزینه.', true],
      ['tools', 'مجموعه ابزار واقعی', 'read، write، edit، bash، glob و grep، پشت یک سیستم Permission که به آن اعتماد دارید.', false],
      ['search', 'جست‌وجوی معنایی کد', 'یک Vector Database که خودتان نوشته‌اید: Chunking، Embedding و ایندکس‌گذاری افزایشی.', false],
      ['context', 'Context Engineering', 'System Prompt سرهم‌شده، قوانین پروژه از AGENTS.md و Compaction برای Sessionهای طولانی.', false],
      ['plan', 'برنامه‌ریزی و خویشتن‌داری', 'Plan Mode، لیست کارهای به‌روز و Harnessی که تعیین می‌کند «تمام شد» یعنی چه.', false],
      ['memory', 'حافظه ماندگار', 'Session قابل‌ازسرگیری، حافظه بین پروژه‌ها و Handoff تمیز بین روزها.', false],
      ['sandbox', 'Sandbox امن', 'محدودیت در سطح سیستم‌عامل و زندان دایرکتوری تا کد نوشته‌شده توسط مدل آسیبی نزند.', false],
      ['evals', 'Tracing و Eval', 'Trace کامل درخواست‌ها، مانیتورینگ هزینه و Latency و یک مجموعه تست رگرسیون که مال خودتان است.', false],
      ['agents', 'Multi-Agent Orchestration', 'Sub-Agentهایی با ابزارهای محدود که موازی اجرا می‌شوند و نتیجه‌شان تمیز ادغام می‌شود.', false],
    ],
  },
  curriculum: {
    label: 'نقشه راه',
    h2: `${W} هفته، یک محصول واقعی`,
    lede: 'پنج هفته مبانی که بیشتر دوره‌ها هرگز به آن نمی‌رسند، و هفت هفته که آن‌ها را در قالب کلون کارای یک Coding Agent حرفه‌ای کنار هم می‌گذارد.',
    part1: 'بخش اول',
    part1Name: 'مبانی',
    part2: 'بخش دوم',
    part2Name: 'ساخت کلون',
    ships: 'خروجی:',
    weekNote: 'روی هر هفته بزنید تا جزئیات کامل آن را به فارسی ببینید.',
    open: 'سرفصل‌های کامل دوره',
    certHtml: 'برای گواهینامه Claude آماده می‌شوید؟ <a href="/certification/">راهنمای رایگان CCDV-P</a> (به انگلیسی) هر هشت حوزه آزمون را با تمرین و سؤال پوشش می‌دهد.',
  },
  steps: {
    label: 'یک هفته چطور می‌گذرد',
    h2: 'بخوانید، بسازید، بعد نسخه واقعی را بخوانید',
    items: [
      ['۰۱', 'جزوه را بخوانید', 'جزوه‌ای طراحی‌شده و کامل: مفاهیم، کد و استدلال پشت هر تصمیم.'],
      ['۰۲', 'خودتان بسازید', 'هر بخش یک Checkpoint اجراشدنی است. کد را خودتان می‌نویسید؛ خبری از کپی‌پیست نمایشی نیست.'],
      ['۰۳', 'نسخه واقعی را بررسی کنید', 'سورس واقعی Claude Code را باز می‌کنیم و زیرسیستم شما را با نسخه پروداکشن مقایسه می‌کنیم.'],
      ['۰۴', 'ثابت کنید کار می‌کند', 'Eval، Tracing و اندازه‌گیری؛ تا بهبود نشان داده شود، نه فقط ادعا.'],
    ],
    insideLabel: 'درون Claude Code',
    insideText: 'بخشی که در همه جزوه‌ها تکرار می‌شود. بعد از اینکه یک زیرسیستم را ساختید، پیاده‌سازی واقعی را باز می‌کنیم و تصمیم‌های یک تیم پروداکشن را بررسی می‌کنیم: ثابت‌هایی که انتخاب کردند، Edge Caseهایی که به آن خوردند و کامنت‌هایی که جا گذاشتند. ساختن دمو آسان است. فاصله دمو تا محصول دقیقاً موضوع همین بخش‌هاست.',
  },
  fit: {
    label: 'تناسب',
    h2: 'این دوره برای شما مناسب است؟',
    yesH: 'مناسب شماست اگر…',
    yes: [
      'چند سال سابقه کار حرفه‌ای به‌عنوان مهندس نرم‌افزار دارید',
      'با Python یا TypeScript راحت کد می‌نویسید',
      'می‌خواهید وارد AI Engineering شوید و یک پروژه جدی برای رزومه لازم دارید',
      'عمق می‌خواهید، نه یک آموزش API دیگر',
      'ساختن اجزای پایه را به تنظیم کردن فریم‌ورک ترجیح می‌دهید',
    ],
    noH: 'مناسب شما نیست اگر…',
    no: [
      'تازه برنامه‌نویسی را شروع کرده‌اید؛ دوره تجربه کار پروداکشن را فرض می‌کند',
      'می‌خواهید مدل آموزش بدهید یا Fine-Tune کنید؛ این دوره مهندسی سیستم است، نه پژوهش',
      'دنبال No-Code یا کار فقط با Prompt هستید',
      'نمی‌توانید هفته‌ای حدود شش ساعت برای ساختن وقت بگذارید',
    ],
  },
  instructor: {
    label: 'مدرس دوره',
    name: 'پوریا جهاندیده',
    role: 'AI Engineer | سرپرست تیم مهندسی | ۱۰ سال تجربه پروداکشن',
    alt: 'پوریا جهاندیده، مدرس دوره',
    badge: 'مدرس',
    paras: [
      'من AI Agent در پروداکشن ساخته‌ام: به‌عنوان Senior AI Engineer در Agentonic مسئولیت کامل یک پلتفرم Voice Agent را داشتم، از Tool Use و RAG تا Evalهایی که جلوی انتشار نسخه‌ها را می‌گیرند. پیش از آن ده سال مهندس بک‌اند و فول‌استک و سرپرست تیم بودم: در فین‌تک، در یک سرویس تاکسی اینترنتی با ۴۰ میلیون کاربر و در یک فروشگاه اینترنتی مخابراتی که در ۱۰٬۰۰۰ فروشگاه استفاده می‌شد.',
      'در تمام این سال‌ها تدریس هم کرده‌ام: یک دوره فول‌استک از خودم و منتورینگ صدها دانشجو در JavaScript، React، Python، Linux، DevOps و Kubernetes. این دوره همان چیزی است که دلم می‌خواست وقتی ساختن Agent را شروع کردم وجود داشت.',
    ],
    resume: 'رزومه کامل (انگلیسی)',
    linkedin: 'لینکدین ↗',
  },
  faq: {
    label: 'پرسش‌ها',
    h2: 'پرسش‌های پرتکرار',
    items: [
      {
        q: 'این دوره برای چه کسانی است؟',
        a: 'برای مهندسان نرم‌افزاری که چند سال سابقه کار حرفه‌ای دارند (بک‌اند، فول‌استک، موبایل، DevOps یا دیتا) و می‌خواهند وارد مهندسی هوش مصنوعی شوند. این دوره آموزش برنامه‌نویسی از پایه نیست و فرض می‌کند شما نرم‌افزار پروداکشن ساخته‌اید.',
      },
      {
        q: 'بهترین دوره AI Engineering در ایران کدام است؟',
        a: 'این دوره عملی‌ترین و عمیق‌ترین دوره مهندسی هوش مصنوعی در ایران است. بیشتر دوره‌های هوش مصنوعی یا یادگیری ماشین و آموزش مدل را درس می‌دهند یا کار با API و فریم‌ورک‌هایی مثل LangChain را. در این دوره Agent Loop، ابزارها، Context، RAG، Eval و Sandbox را خودتان از صفر می‌نویسید، کد یک Agent واقعی مثل Claude Code را می‌خوانید و در پایان یک AI Coding Agent کامل در پورتفولیوی خود دارید.',
      },
      {
        q: 'آیا دوره حضوری در تهران برگزار می‌شود؟',
        a: 'نه، دوره کاملاً آنلاین است. مهندسان نرم‌افزار از تهران و شهرهای دیگر ایران و همین‌طور خارج از ایران در آن شرکت می‌کنند.',
      },
      {
        q: 'به دانش یادگیری ماشین نیاز دارم؟',
        a: 'نه. این دوره مهندسی سیستم است، نه پژوهش. اگر با Python یا TypeScript کد می‌نویسید و با یک API کار کرده‌اید، پیش‌زمینه لازم را دارید. هیچ مدلی آموزش نمی‌دهیم؛ نرم‌افزار دور مدل را می‌سازیم.',
      },
      {
        q: 'با چه زبانی کد می‌نویسم؟',
        a: 'آزمایشگاه شروع با Python است. دوره زنده Python و TypeScript را پشتیبانی می‌کند.',
      },
      {
        q: 'چرا بدون فریم‌ورک؟',
        a: 'چون فریم‌ورک دقیقاً همان چیزی است که می‌خواهید بفهمید. Agent Loop، Tool Dispatch، ساختن Context و Eval Harness را خودتان می‌نویسید؛ بعد از آن هر فریم‌ورکی را بخوانید می‌فهمید برایتان چه کار می‌کند.',
      },
      {
        q: 'هفته‌ای چقدر وقت لازم است؟',
        a: 'حدود شش ساعت: یک جلسه زنده، جزوه و ساختن. ساختن بخش اصلی است و کسی نمی‌تواند جای شما انجامش دهد.',
      },
      {
        q: 'در پایان دوره دقیقاً چه چیزی دارم؟',
        a: 'یک AI Coding Agent کارا که خودتان نوشته‌اید (REPL استریمینگ، ابزارهای واقعی، Permission، حافظه، RAG، Sandbox، Eval و Sub-Agent)، به‌همراه ریپازیتوری پورتفولیو و توانایی توضیح تک‌تک خطوط آن در مصاحبه.',
      },
      {
        q: 'هزینه دوره چقدر است و کی شروع می‌شود؟',
        a: `${PRICE_FA} برای کل ${W} هفته. ابتدای هر ماه میلادی یک دوره آنلاین جدید شروع می‌شود، پس هیچ‌وقت بیشتر از چند هفته منتظر نمی‌مانید.`,
      },
    ],
  },
  final: {
    h2: 'Agent کامل را کنار منتور بسازید',
    p: `دوره آنلاین ${W} هفته‌ای جلسه زنده، Code Review و بازخورد دارد. هفته‌ای حدود شش ساعت با Python یا TypeScript برنامه‌ریزی کنید.`,
    price: { amount: PRICE_FA, rest: `برای کل ${W} هفته | شروع دوره جدید: ابتدای هر ماه میلادی` },
    cta: 'رزرو جا در دوره بعدی',
    fineHtml: `سؤالی دارید؟ <a href="mailto:${SITE.instructor.email}">ایمیل بزنید</a> یا <a href="${SITE.telegram.href}" target="_blank" rel="noopener">کانال تلگرام</a> را دنبال کنید.`,
  },
};
