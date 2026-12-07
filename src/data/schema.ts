/**
 * Structured data shared by the English and Persian landing pages.
 * The audience, the languages and the area served are spelled out here
 * because search engines and AI assistants read them when they decide
 * who a course is for and where it is offered.
 */
import { SITE } from './site';

export const AUDIENCE = {
  en: 'Software engineers with several years of professional experience (backend, full-stack, mobile, DevOps or data) who are transitioning into AI engineering.',
  fa: 'مهندسان نرم‌افزار با چند سال سابقه کار حرفه‌ای (بک‌اند، فول‌استک، موبایل، DevOps یا دیتا) که می‌خواهند وارد مهندسی هوش مصنوعی شوند.',
};

const TEACHES = [
  'Agent loops and tool calling',
  'Evals and golden datasets',
  'Context engineering',
  'RAG and vector search',
  'Sandboxing and permissions',
  'Multi-agent orchestration',
];

export function courseSchema(lang: 'en' | 'fa', description: string) {
  const fa = lang === 'fa';
  const url = fa ? `${SITE.url}/fa/` : `${SITE.url}/`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    '@id': `${url}#course`,
    name: fa
      ? 'دوره مهندسی هوش مصنوعی (AI Engineering): ساخت AI Agent از صفر'
      : 'AI Engineering Course: Build an AI Agent From Scratch',
    alternateName: fa ? 'AI Engineering Course: Build an AI Agent From Scratch' : 'دوره مهندسی هوش مصنوعی',
    description,
    provider: { '@id': `${SITE.url}/#org` },
    url,
    image: `${SITE.url}/og-default.png`,
    inLanguage: lang,
    availableLanguage: ['fa', 'en'],
    educationalLevel: 'Advanced',
    audience: {
      '@type': 'EducationalAudience',
      educationalRole: 'professional',
      audienceType: AUDIENCE[lang],
    },
    coursePrerequisites: fa
      ? 'چند سال سابقه کار حرفه‌ای در مهندسی نرم‌افزار، تسلط به Python یا TypeScript و تجربه کار با HTTP API.'
      : 'Several years of professional software engineering experience, working knowledge of Python or TypeScript, and experience calling an HTTP API.',
    teaches: TEACHES,
    keywords: fa
      ? 'دوره هوش مصنوعی, دوره مهندسی هوش مصنوعی, AI Engineering, دوره AI Agent, آموزش ساخت ایجنت هوش مصنوعی, دوره هوش مصنوعی برای برنامه‌نویسان, دوره هوش مصنوعی تهران, LLM, RAG'
      : 'AI engineering course, AI agents, LLM engineering, evals, RAG, context engineering, career transition to AI engineering',
    offers: {
      '@type': 'Offer',
      category: 'Paid',
      price: SITE.cohort.price,
      priceCurrency: SITE.cohort.currency,
      availability: 'https://schema.org/InStock',
      url: `${url}#mentorship`,
      areaServed: [
        { '@type': 'Country', name: 'Iran' },
        { '@type': 'City', name: 'Tehran' },
        { '@type': 'Place', name: 'Worldwide (online)' },
      ],
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'Online',
      courseWorkload: 'PT72H',
      courseSchedule: { '@type': 'Schedule', repeatFrequency: 'Weekly', repeatCount: SITE.cohort.weeks, duration: 'PT6H' },
      instructor: { '@id': `${SITE.url}/#instructor` },
    },
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
