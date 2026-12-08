---
title: "نوشتن Tool برای AI Agent: حلقه Eval و پنج اصل از Anthropic"
description: "راهنمای خواندن مقاله Anthropic درباره نوشتن Tool برای Agentها: چرا Tool قراردادی با یک فراخواننده غیرقطعی است، حلقه نمونه‌سازی، ارزیابی و بهبود، و پنج اصلی که از آن بیرون آمد، همراه با کد."
seoTitle: "نوشتن Tool برای AI Agent: خلاصه راهنمای Anthropic"
seoDescription: "راهنمای Anthropic برای نوشتن Tool برای AI Agent به فارسی: حلقه Eval، Tool کمتر، Namespace، پاسخ کوتاه، محدودیت توکن و نوشتن توضیح Tool."
week: 6
pubDate: 2026-12-08
tags: ["Agent", "Tool Design", "Eval", "MCP", "Anthropic"]
readingTime: 11
---

در سپتامبر ۲۰۲۵ شرکت Anthropic مقاله‌ای منتشر کرد با عنوان [**Writing effective tools for agents — with agents**](https://www.anthropic.com/research/writing-tools-for-agents). تیم Anthropic Toolهای داخلی خودش را با کمک Claude Code بهتر کرد و این مقاله حاصل همان تجربه است. از میان همه نوشته‌های Anthropic درباره Agentها، این کاربردی‌ترینی است که می‌شناسم.

نقطه شروع مقاله یک ایده است. یک تابع معمولی قراردادی است بین دو برنامه قطعی: ورودی یکسان، خروجی یکسان. اما Tool قراردادی است بین یک برنامه قطعی و یک **فراخواننده غیرقطعی**. از یک Agent بپرسید چتر ببرم یا نه. ممکن است Tool هواشناسی را صدا بزند، از دانسته‌های خودش جواب بدهد، یا اول بپرسد کجا هستید. ممکن است Tool را اشتباه هم صدا بزند. پس نمی‌شود Tool را مثل API برای یک برنامه‌نویس دیگر طراحی کرد. Tool را برای Agent طراحی می‌کنید و با اندازه‌گیری رفتار Agent آن را می‌سنجید.

این نوشته بخش به بخش مقاله را مرور می‌کند و برای هر ایده کدی را که خودم می‌نوشتم اضافه می‌کند. مقاله اصلی را هم بخوانید. این نوشته شرح آن است، نه جایگزینش.

## حلقه: نمونه‌سازی، ارزیابی، بهبود

مقاله با قانون شروع نمی‌کند. با یک فرایند شروع می‌کند و قانون‌ها از دل همان فرایند بیرون می‌آیند.

**۱. سریع نمونه بسازید.** مستندات API و SDKهایی را که Tool شما از آن‌ها استفاده می‌کند به Claude Code بدهید. خیلی از سایت‌های مستندات حالا دقیقاً برای همین کار یک فایل `llms.txt` منتشر می‌کنند. Toolها را در یک MCP Server محلی بپیچید و وصلش کنید:

```bash
claude mcp add tickets -- python tickets_server.py
```

بعد مدتی خودتان با Toolها کار کنید. مشکلات واضح در ده دقیقه پیدا می‌شوند.

**۲. Eval را از کارهای واقعی بسازید.** بیشتر تیم‌ها همین‌جا کوتاه می‌آیند. یک تسک ضعیف این است: «درخواست لغو شماره ۴۸۱۲ را پیدا کن». یک تسک قوی این است: «از این مشتری سه بار پول کم شده؛ بفهم چرا و ببین کس دیگری هم آسیب دیده یا نه». یعنی کاری که چندین Tool Call روی لاگ‌ها، صورت‌حساب‌ها و یادداشت‌ها لازم دارد. تسک‌ها را بر اساس داده واقعی بسازید، نه یک محیط آزمایشی ساده.

برای هر تسک جوابی بگذارید که قابل بررسی باشد، با تطبیق رشته یا با یک LLM به‌عنوان داور. بررسی‌کننده را آن‌قدر سخت‌گیر نکنید که جواب درست را به خاطر یک علامت نگارشی رد کند، و ترتیب دقیق Toolها را هم ثابت نکنید. ممکن است بیش از یک راه درست وجود داشته باشد.

**۳. با یک حلقه ساده اجرا کنید.** به فریم‌ورک نیازی ندارید. برای هر تسک یک حلقه `while` که مستقیم API مدل را صدا می‌زند:

```python
def run_task(task, tools, max_turns=30):
    messages = [{"role": "user", "content": task.prompt}]
    stats = {"tool_calls": 0, "tool_errors": 0, "tokens": 0}
    for _ in range(max_turns):
        resp = client.messages.create(
            model=MODEL, max_tokens=4096, system=EVAL_SYSTEM,
            tools=[t.schema for t in tools], messages=messages,
        )
        stats["tokens"] += resp.usage.input_tokens + resp.usage.output_tokens
        messages.append({"role": "assistant", "content": resp.content})
        if resp.stop_reason != "tool_use":
            return task.check(final_text(resp)), stats, messages
        results = []
        for call in (b for b in resp.content if b.type == "tool_use"):
            stats["tool_calls"] += 1
            out, is_error = dispatch(tools, call)
            stats["tool_errors"] += is_error
            results.append({"type": "tool_result", "tool_use_id": call.id,
                            "content": out, "is_error": is_error})
        messages.append({"role": "user", "content": results})
    return False, stats, messages
```

فقط قبول یا رد را ثبت نکنید. تعداد Tool Callها، توکن‌ها، زمان اجرا و خطاهای Tool را هم ثبت کنید. تسکی که بعد از ۴۰ Tool Call قبول شده، باز هم یک مشکل را نشان داده است. در System Prompt مربوط به Eval از Agent بخواهید قبل از هر Tool Call استدلال و بازخوردش را بنویسد. این یادداشت‌ها نشان می‌دهند می‌خواسته چه کار کند.

**۴. Transcriptها را بخوانید.** عددها نشان می‌دهند کجا را نگاه کنید و Transcriptها نشان می‌دهند چه چیزی خراب شده است. اگر یک Call چند بار تکرار شده، معمولاً صفحه‌بندی یا کوتاه‌سازی خروجی اشکال دارد. اگر خطای پارامتر نامعتبر زیاد است، توضیح Tool گنگ است. مثال مقاله از Tool جست‌وجوی وب خود Anthropic است: Claude مدام سال جاری را به عبارت جست‌وجو اضافه می‌کرد و نتیجه‌ها کج می‌شد. راه‌حل، توضیح بهتر برای Tool بود، نه مدل دیگر.

**۵. بگذارید Agent خودش Toolها را درست کند.** Transcriptها را به Claude Code بدهید و بخواهید Toolها را بازنویسی کند: توضیح‌ها را دوباره بنویسد، Toolها را ادغام کند و قالب پاسخ را عوض کند. یک مجموعه تسک جدا هم نگه دارید که هیچ‌وقت نمی‌بیند، وگرنه Toolها فقط برای Eval خودتان تنظیم می‌شوند. روی Toolهای داخلی Slack و Asana در Anthropic، نسخه‌هایی که Claude بهینه کرده بود روی همان مجموعه جدا نتیجه بهتری از نسخه‌های مهندسان خودشان گرفتند.

ایده اصلی مقاله همین است: **رابط Tool چیزی است که اندازه می‌گیرید و بهتر می‌کنید، درست مثل Prompt مدل.** همین استدلال را درباره Agentها به‌طور کلی در مقاله [why your AI agent needs evals](/blog/why-your-ai-agent-needs-evals) (انگلیسی) آورده‌ام.

## اصل اول: Toolهای کمتر و متناسب با کار

رایج‌ترین اشتباهی که مقاله نام می‌برد این است که هر Endpoint یک API را به یک Tool تبدیل کنیم. Context یک Agent محدود و گران است و حافظه کامپیوتر نه، پس Toolی که یک فهرست کامل را بیرون می‌ریزد معامله بدی است. Agent بعد باید آن فهرست را توکن به توکن بخواند.

| به‌جای | بسازید |
| --- | --- |
| `list_contacts` | `search_contacts(query)` |
| `list_users` + `list_events` + `create_event` | `schedule_event(attendees, window, title)` |
| `read_logs` | `search_logs(pattern, around=5)` |
| `get_customer_by_id` + `list_transactions` + `list_notes` | `get_customer_context(customer_id)` |

هر Tool در ستون دوم همان قدم‌هایی را که یک آدم به‌هرحال برمی‌داشت، در یک Call انجام می‌دهد. با چند Tool برای Workflowهایی که Eval شما پوشش می‌دهد شروع کنید و فقط وقتی Eval نشان داد لازم است Tool اضافه کنید. Toolهای هم‌پوشان Agent را گیج می‌کنند: اگر دو Tool بتوانند یک کار را انجام دهند، Agent باید حدس بزند.

## اصل دوم: برای Toolها Namespace بگذارید

وقتی چند MCP Server به یک Agent وصل است، به‌راحتی ممکن است سه Tool به اسم `search` ببیند. پیشوند این مشکل را حل می‌کند: `asana_search`، `jira_search`، `asana_projects_search`، `asana_users_search`. مقاله نکته‌ای می‌گوید که راحت از چشم می‌افتد: این‌که اسم سرویس اول بیاید یا آخر، نتیجه Eval را به‌طور محسوسی عوض کرد و انتخاب بهتر به مدل بستگی داشت. شیوه نام‌گذاری را با سلیقه انتخاب نکنید. آزمایشش کنید.

## اصل سوم: Context معنادار برگردانید

چیزی را برگردانید که Agent با آن استدلال می‌کند: `name`، `file_type`، `image_url`. جزئیات فنی را کنار بگذارید: `uuid`، `mime_type`، `256px_image_url`. Anthropic دید که جایگزین کردن UUIDها با اسم‌های خوانا، یا حتی با شماره‌های ساده از صفر، دقت بازیابی را بالا برد و IDهای ساختگی را کم کرد.

گاهی Agent واقعاً برای Call بعدی به ID نیاز دارد. راه‌حل مقاله این است که بگذارید خود Agent میزان جزئیات را انتخاب کند:

```python
from enum import Enum

class ResponseFormat(str, Enum):
    CONCISE = "concise"    # content only: what the agent reads
    DETAILED = "detailed"  # adds the IDs needed for follow-up calls

def search_threads(query: str, response_format: ResponseFormat = ResponseFormat.CONCISE):
    ...
```

در مثال Slack مقاله، پاسخ مفصل ۲۰۶ توکن بود و پاسخ کوتاه ۷۲ توکن، حدود یک‌سوم. Agent فقط وقتی نسخه مفصل را می‌خواهد که برای Call بعدی به `thread_ts` یا `channel_id` نیاز داشته باشد.

قالب پاسخ (JSON، XML یا Markdown) هم روی نتیجه اثر دارد. مقاله می‌گوید قالبی وجود ندارد که همیشه بهترین باشد، پس آن را هم آزمایش کنید.

## اصل چهارم: توکن را آگاهانه خرج کنید

هر Toolی که ممکن است داده زیادی برگرداند، به صفحه‌بندی، فیلتر، انتخاب بازه یا کوتاه‌سازی با پیش‌فرض‌های معقول نیاز دارد. برای مقایسه، Claude Code به‌طور پیش‌فرض پاسخ هر Tool را به ۲۵٬۰۰۰ توکن محدود می‌کند.

وقتی خروجی را کوتاه می‌کنید، در خود پاسخ بگویید و به Agent بگویید بقیه را چطور بگیرد:

```text
Showing 50 of 1,284 matching lines. Narrow the pattern or pass
since="2026-12-01" to see fewer; use page=2 for the next 50.
```

همین درباره خطاها هم صدق می‌کند. یک Traceback یا `ERR_400` چیزی به Agent نمی‌گوید. خطایی که مشکل را نام می‌برد و یک ورودی درست نشان می‌دهد، به Agent کمک می‌کند Call بعدی را درست کند:

```text
Invalid date "next tuesday". Use ISO 8601, e.g. start="2026-12-15T10:00".
```

## اصل پنجم: توضیح Tool را مثل یادداشت آشنایی برای همکار جدید بنویسید

مقاله این را مؤثرترین تغییری می‌داند که می‌توانید بدهید و تجربه من هم همین است. توضیح Tool مستقیم وارد Context مدل می‌شود، پس به اندازه System Prompt مهندسی Prompt است. آن را طوری بنویسید که روز اول به یک همکار تازه‌وارد توضیح می‌دهید: چیزهایی را که تیم شما بدیهی می‌داند صریح بنویسید، از جمله نحو Query، اصطلاحات داخلی و رابطه منابع با هم.

به‌طور مشخص:

- پارامترها را طوری نام‌گذاری کنید که اشتباه خوانده نشوند: `user_id`، نه `user`.
- برای ورودی و خروجی Schema سخت‌گیرانه بگذارید.
- بگویید Tool را کجا *نباید* استفاده کرد و به‌جایش کدام Tool را.
- در MCP با Tool Annotationها Toolهایی را که تغییر غیرقابل‌برگشت می‌دهند یا به وب باز وصل می‌شوند علامت بزنید.

تغییرات کوچک در متن، تفاوت بزرگ می‌سازند. Anthropic بخشی از رکورد Claude Sonnet 3.5 در SWE-bench Verified را مدیون اصلاح دقیق توضیح Toolها می‌داند. این همان درس پیوست Tool در مقاله [Building Effective Agents](/blog/building-effective-agents-a-readers-guide) (انگلیسی) است: وقتی Agent مدام یک اشتباه را تکرار می‌کند، قبل از مقصر دانستن مدل، رابط را نگاه کنید.

## جمع‌بندی

مقاله با این نکته تمام می‌شود که شیوه استفاده Agentها از Toolها با نسخه‌های جدید MCP و مدل‌های بهتر عوض خواهد شد. فرایند اما همان می‌ماند:

1. چند Tool متناسب با کار بسازید، نه پوسته‌ای دور API.
2. آن‌ها را با تسک‌های واقعی و چندمرحله‌ای که جوابشان قابل بررسی است آزمایش کنید.
3. Transcriptها را بخوانید، بعد بگذارید یک Agent Toolها را بازنویسی کند و نتیجه را روی تسک‌های جدا بسنجید.
4. پاسخ‌ها را کوتاه و خوانا نگه دارید، خروجی بلند را صفحه‌بندی کنید و هر خطا را طوری بنویسید که بگوید قدم بعدی چیست.
5. توضیح هر Tool را بخشی از Prompt خودتان بدانید.

برای ادامه، مقاله [designing tools for AI agents](/blog/designing-tools-for-ai-agents) درباره این‌که چرا شکست Agentها معمولاً شکست Toolهاست، و [reading Claude Code's tool layer](/blog/reading-the-claude-code-tool-layer) درباره این‌که یک Agent واقعی این ایده‌ها را چطور پیاده کرده است را بخوانید (هر دو انگلیسی).

---

*منبع: [Writing effective tools for agents — with agents](https://www.anthropic.com/research/writing-tools-for-agents)، Anthropic، سپتامبر ۲۰۲۵. اعداد (۲۰۶ در برابر ۷۲ توکن، سقف ۲۵٬۰۰۰ توکن، نتایج Slack و Asana) از مقاله اصلی است. نمونه کدها از من است.*

*طراحی Tool موضوع [هفته ۶](/fa/curriculum/) دوره مهندسی هوش مصنوعی است که در آن لایه Tool یک Coding Agent را خودتان می‌سازید و ارزیابی می‌کنید.*

*این مقاله [به انگلیسی](/blog/writing-tools-for-agents/) هم در دسترس است.*
