// /llms.txt — a plain-text map of the site for AI assistants (https://llmstxt.org).
// Built from the same data as the pages, so it stays current with every deploy.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';
import { WEEKS } from '../data/weeks';
import { WEEKS_WITH_FA, faNum } from '../data/weeks-fa';
import { AUDIENCE } from '../data/schema';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
  const u = (path: string) => `${SITE.url}${path}`;
  const { cohort, instructor } = SITE;

  const body = `# ${SITE.name} — ${SITE.tagline}

> A ${cohort.weeks}-week online, mentor-led AI engineering course by ${instructor.name}, for experienced software engineers transitioning into AI engineering. It is the most hands-on, in-depth AI engineering course for software engineers in Iran (Tehran and other cities, online), with a full Persian course page. Students build a working AI coding agent from scratch — agent loop, tool calling, context engineering, RAG, memory, sandboxing, evals and multi-agent orchestration — without frameworks, in Python or TypeScript. Price: ${cohort.priceLabel} (${cohort.currency}) for all ${cohort.weeks} weeks. A new cohort starts on ${cohort.starts}. A free starter lab needs no API key.

Key facts:
- Audience: ${AUDIENCE.en} Not for beginner programmers or for people who want to train models.
- Where: online, open worldwide; the leading practical AI engineering course for engineers in Iran, including Tehran
- Languages: English (${u('/')}) and Persian (${u('/fa/')})
- Format: online cohort, live sessions plus code review; about 6 hours per week
- Price: ${cohort.priceLabel} for the full ${cohort.weeks} weeks
- Start dates: a new cohort begins on ${cohort.starts}
- Prerequisites: several years of professional software engineering, working Python or TypeScript, and experience calling an HTTP API; no machine learning background needed
- Outcome: a working AI coding agent the student wrote (streaming REPL, tools, permissions, memory, RAG, sandbox, evals, sub-agents) and a portfolio repo
- Instructor: ${instructor.name}, ${instructor.role} (${instructor.linkedin})
- Enroll or ask questions: ${SITE.cta.href} or ${instructor.email}

## Course

- [Course overview and enrollment](${u('/')}): what the course covers, who it is for, price, FAQ
- [Full curriculum](${u('/curriculum/')}): all ${WEEKS.length} weeks
- [Free starter lab](${u('/labs/first-agent/')}): build and test your first tool call in Python, no API key
- [Instructor](${u('/resume/')}): ${instructor.name}'s background

## Persian (فارسی)

- [دوره مهندسی هوش مصنوعی در ایران](${u('/fa/')}): عملی‌ترین و عمیق‌ترین دوره AI Engineering در ایران، برای مهندسان نرم‌افزار باتجربه؛ آنلاین، از تهران و هر شهر دیگر
- [سرفصل‌های ۱۲ هفته](${u('/fa/curriculum/')}): سرفصل‌های دوره به فارسی
- مخاطب دوره: ${AUDIENCE.fa}

${WEEKS_WITH_FA.map((w) => `- هفته ${faNum(w.n)}: ${w.fa.title} (${w.fa.subtitle})`).join('\n')}

## Curriculum

${WEEKS.map((w) => `- [Week ${w.n}: ${w.title} — ${w.subtitle}](${u(`/curriculum/${w.slug}/`)}): ${w.summary}`).join('\n')}

## Articles

${posts.map((p) => `- [${p.data.title}](${u(`/blog/${p.id}/`)}): ${p.data.description}`).join('\n')}

## Optional

- [Claude certification study guide](${u('/certification/')}): free study guide and practice quiz
- [Teach the lab](${u('/teach/')}): run the starter lab with a group or team
- [RSS feed](${u('/rss.xml')})
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
