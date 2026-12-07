/**
 * Persian copy for the 12 weeks, keyed by the English slug in weeks.ts.
 * Used by /fa/ and /fa/curriculum/. The week detail pages stay in English,
 * so Persian cards link to them and say so.
 *
 * Technical terms stay in English where Iranian engineers use them that way
 * (Agent, RAG, Eval, Sandbox): it is how people search for them.
 */
import { WEEKS, type Week } from './weeks';

export interface WeekFa {
  title: string;
  subtitle: string;
  hours: string;
  ship: string;
  summary: string;
}

export const WEEKS_FA: Record<string, WeekFa> = {
  'week-1-your-first-agent': {
    title: 'اولین Agent شما',
    subtitle: 'حلقه‌ای که فکر می‌کند',
    hours: 'حدود ۵ ساعت، کاملاً عملی',
    ship: 'یک Agent کارا که استدلال می‌کند و ابزار صدا می‌زند',
    summary:
      'یک AI Agent همه‌منظوره را در نُه بخش از صفر بسازید: از یک Tool Call ساده تا Agent کامل با Eval، ابزارهای فایل، وب و Shell، مدیریت Context و تأیید انسانی. بدون فریم‌ورک.',
  },
  'week-2-agent-workflows': {
    title: 'الگوهای Agent Workflow',
    subtitle: 'الگوی درست را انتخاب کنید',
    hours: 'حدود ۵ ساعت، کاملاً عملی',
    ship: '۱۳ الگوی Workflow که اجرا، مشاهده و مقایسه می‌کنید',
    summary:
      'هر مسئله‌ای Agent لازم ندارد. از یک فراخوانی LLM تا چند Agent: Prompt Chaining، Routing، Parallelization، ReAct، Plan-and-Execute، Reflection، CodeAct و پنج الگوی Multi-Agent؛ همه اجراشدنی، تا ببینید چه کسی قدم بعد را تعیین می‌کند و هزینه‌اش چقدر است.',
  },
  'week-3-harness-engineering': {
    title: 'Harness Engineering',
    subtitle: 'Agent را برای پروداکشن مقاوم کنید',
    hours: 'حدود ۶ ساعت، کاملاً عملی',
    ship: 'یک Runtime که هر Agent را قابل‌اعتماد اجرا می‌کند',
    summary:
      'لایه‌ای که Agent را در پروداکشن زنده نگه می‌دارد: Durable Execution در برابر کرش، Sandbox برای کدی که مدل می‌نویسد، حافظه محدود، Routing با حداقل دسترسی، اجرای موازی و تأیید انسانی که می‌تواند سه روز منتظر بماند.',
  },
  'week-4-background-agents': {
    title: 'Background Agents',
    subtitle: 'Agentهایی که وقتی خوابید کار می‌کنند',
    hours: 'حدود ۴ ساعت، کاملاً عملی',
    ship: 'یک Incident Agent که می‌توانید روشن رهایش کنید',
    summary:
      'Agent چت با بستن تب متوقف می‌شود. Background Agent با یک رویداد شروع می‌شود، از کرش جان سالم به در می‌برد، منتظر دنیای بیرون می‌ماند، پیش از کار پرریسک از انسان اجازه می‌گیرد و هیچ کاری را دو بار انجام نمی‌دهد. در شش قدم با Python و Inngest.',
  },
  'week-5-evals-and-discipline': {
    title: 'Evals و انضباط مهندسی',
    subtitle: 'خوبش کنید، و ثابتش کنید',
    hours: 'حدود ۱۰ ساعت، کاملاً عملی',
    ship: 'Agentی که می‌توانید اندازه بگیرید و بهتر کنید',
    summary:
      'یک Agent طراحی دیاگرام بسازید، Eval واقعی دورش بگذارید و بعد به‌شکل قابل‌اندازه‌گیری بهترش کنید: Context Engineering، ابزارهای دقیق‌تر، RAG، خروجی غنی‌تر، تأیید انسانی و یک Data Flywheel که هر اصلاح را به تست تبدیل می‌کند.',
  },
  'week-6-chat-interface-and-tools': {
    title: 'رابط چت و ابزارها',
    subtitle: 'محصول شروع می‌شود',
    hours: 'حدود ۸ ساعت، کاملاً عملی',
    ship: 'نسخه ۰٫۱ mycode: یک Coding Agent استریمینگ که فایل‌های شما را با امنیت ویرایش می‌کند',
    summary:
      'پروژه نهایی شروع می‌شود. یک REPL ترمینالی استریمینگ با Slash Command، توقف امن و نمایش زنده هزینه بسازید؛ بعد شش ابزار اصلی یک Coding Agent را به آن بدهید (read، write، edit، bash، glob، grep) به‌همراه سیستم Permission.',
  },
  'week-7-context-and-prompt-engineering': {
    title: 'Context و Prompt Engineering',
    subtitle: 'پنجره Context را در اختیار بگیرید',
    hours: 'حدود ۶ ساعت، کاملاً عملی',
    ship: 'Agentی که قوانین پروژه شما را می‌خواند',
    summary:
      'پربازده‌ترین هفته دوره. System Prompt را سرهم کنید، قوانین پروژه را از فایل AGENTS.md که خود Agent پیدا می‌کند بخوانید و با Compaction در مکالمه‌های طولانی چیزی را که مهم است از دست ندهید.',
  },
  'week-8-rag-and-vector-databases': {
    title: 'RAG و Vector Database',
    subtitle: 'به Agent نقشه بدهید',
    hours: 'حدود ۶ ساعت، کاملاً عملی',
    ship: 'جست‌وجوی معنایی روی هر کدبیس',
    summary:
      'grep فقط رشته دقیق پیدا می‌کند. یک Vector Database از صفر بسازید (Chunking، Embedding، Cosine Similarity، ایندکس‌گذاری افزایشی) و آن را به‌عنوان ابزار به Agent وصل کنید.',
  },
  'week-9-planning-and-memory': {
    title: 'برنامه‌ریزی و حافظه',
    subtitle: 'اول فکر کن، بعد عمل کن، و جایت را گم نکن',
    hours: 'حدود ۸ ساعت، کاملاً عملی',
    ship: 'Agentی که برنامه می‌ریزد، اجرا می‌کند و روزها بعد هم یادش می‌ماند',
    summary:
      'Plan Mode، لیست کارهایی که Agent خودش نگه می‌دارد، تعریف «تمام شد» در Harness، Session قابل‌ازسرگیری، حافظه ماندگار و فایل Handoff تمیز بین روزها.',
  },
  'week-10-artifacts-preview-sandbox': {
    title: 'Artifact، پیش‌نمایش و Sandbox',
    subtitle: 'اجرایش را ببینید، با امنیت',
    hours: 'حدود ۶ ساعت، کاملاً عملی',
    ship: 'پیش‌نمایش زنده از یک Sandbox قفل‌شده',
    summary:
      'رندر Artifact و سرور پیش‌نمایش زنده که با هر ویرایش Agent به‌روز می‌شود، اجرای کارهای طولانی در پس‌زمینه و یک Sandbox واقعی در سطح سیستم‌عامل تا کدی که مدل نوشته به چیزی که نباید دست نزند.',
  },
  'week-11-evals-tracing-reliability': {
    title: 'Eval، Tracing و پایداری',
    subtitle: 'اعتماد کن، ولی بررسی کن',
    hours: 'حدود ۶ ساعت، کاملاً عملی',
    ship: 'Agentی که می‌توانید دیباگش کنید و به آن اعتماد کنید',
    summary:
      'Tracing کامل درخواست‌ها، مانیتورینگ هزینه و Latency، مجموعه Eval برای Agent خودتان و الگوهای پایداری که به Agent اجازه می‌دهد از اشتباه‌های خودش بازگردد.',
  },
  'week-12-multi-agent-orchestration': {
    title: 'Multi-Agent Orchestration',
    subtitle: 'تیمی از Agentها',
    hours: 'حدود ۶ ساعت، کاملاً عملی',
    ship: 'کلون کامل Claude Code شما، در پورتفولیوی شما',
    summary:
      'Sub-Agentها، اجرای موازی و Agentهای کوچک و متمرکز، و بعد سرهم‌کردن پروژه نهایی. آخر هفته یک AI Coding Agent کامل دارید که خودتان ساخته‌اید.',
  },
};

const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
/** Western digits to Persian digits. */
export const faNum = (v: string | number) => String(v).replace(/\d/g, (d) => FA_DIGITS[+d]);

export type WeekWithFa = Week & { fa: WeekFa };

/** Every week with its Persian copy. Fails the build if a week has no translation. */
export const WEEKS_WITH_FA: WeekWithFa[] = WEEKS.map((w) => {
  const fa = WEEKS_FA[w.slug];
  if (!fa) throw new Error(`weeks-fa.ts: no Persian copy for ${w.slug}`);
  return { ...w, fa };
});
