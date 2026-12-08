---
title: "Writing tools for AI agents: the eval loop and five principles from Anthropic"
description: "A reader's guide to Anthropic's 'Writing effective tools for agents': why a tool is a contract with a non-deterministic caller, the prototype-evaluate-improve loop, and the five principles that came out of it, with code."
seoTitle: "Writing Tools for AI Agents: Anthropic's Guide Explained"
seoDescription: "Anthropic's guide to writing tools for AI agents, explained: the eval loop, fewer tools, namespacing, concise responses, token limits and tool descriptions."
week: 6
pubDate: 2026-12-08
tags: ["Agents", "Tool Design", "Evals", "MCP", "Anthropic"]
readingTime: 10
---

In September 2025 Anthropic published [**Writing effective tools for agents — with agents**](https://www.anthropic.com/research/writing-tools-for-agents). Anthropic tuned its own internal tools with Claude Code, and the post is what they learned doing it. Of everything Anthropic has written about agents, it's the most practical piece I know.

Its starting point is one idea. A normal function is a contract between two deterministic programs: same input, same output. A tool is a contract between a deterministic program and a **non-deterministic caller**. Ask an agent whether to bring an umbrella. It might call the weather tool, answer from what it already knows, or ask where you are first. It might also call the tool wrong. So you can't design a tool the way you'd design an API for another developer. You design it for the agent, and you check it by measuring what the agent does.

This post goes through the article section by section and adds the code I'd write for each idea. Read the original too: this is commentary, not a replacement.

## The loop: prototype, evaluate, improve

The article doesn't start with rules. It starts with a process, and the rules come out of that process.

**1. Prototype fast.** Give Claude Code the docs for the APIs and SDKs your tool wraps. Many docs sites now publish an `llms.txt` file for exactly this. Wrap the tools in a local MCP server and connect it:

```bash
claude mcp add tickets -- python tickets_server.py
```

Then use the tools yourself for a while. You'll find the obvious problems in ten minutes.

**2. Build an evaluation from real tasks.** This is where most teams cut corners. A weak eval task is "find cancellation request #4812". A strong one is "this customer was charged three times; find out why and whether anyone else was affected", the kind of task that takes many tool calls across logs, billing and notes. Base the tasks on realistic data, not a toy sandbox.

Pair each task with an answer you can check, either by string match or with an LLM judge. Don't make the checker so strict that it fails a correct answer over punctuation, and don't hard-code the exact tool sequence you expect. More than one strategy can be correct.

**3. Run it as a plain loop.** You don't need a framework. One `while` loop per task, calling the model API directly:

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

Record more than pass or fail: tool call count, tokens, runtime and tool errors. A task that passes after 40 tool calls has still found a problem. In the eval system prompt, ask the agent to write out its reasoning and feedback before each tool call. Those notes tell you what it was trying to do.

**4. Read the transcripts.** The numbers show where to look, and the transcripts show what went wrong. The same call made several times usually means your pagination or truncation is wrong. Lots of invalid-parameter errors mean the description is unclear. The article's example comes from Anthropic's own web search tool: Claude kept adding the current year to its search queries, which skewed the results. The fix was a better tool description, not a different model.

**5. Let the agent fix the tools.** Paste the transcripts into Claude Code and ask it to refactor the tools: rewrite descriptions, merge tools, change response formats. Keep a held-out set of tasks it never sees, or you'll only tune the tools to your own eval. On Anthropic's internal Slack and Asana tools, the versions Claude optimized scored better on the held-out set than the ones their own engineers wrote.

That's the main idea of the article: **the tool interface is something you measure and improve, like a model prompt.** I make the same argument about agents in general in [why your AI agent needs evals](/blog/why-your-ai-agent-needs-evals).

## Principle 1: fewer, task-shaped tools

The most common mistake the article names is wrapping every API endpoint as a tool. An agent's context is limited and expensive, and computer memory isn't, so a tool that dumps a full list is a bad trade. The agent then reads through the list one token at a time.

| Instead of | Build |
| --- | --- |
| `list_contacts` | `search_contacts(query)` |
| `list_users` + `list_events` + `create_event` | `schedule_event(attendees, window, title)` |
| `read_logs` | `search_logs(pattern, around=5)` |
| `get_customer_by_id` + `list_transactions` + `list_notes` | `get_customer_context(customer_id)` |

Each tool on the right does the steps a person would do anyway, in one call. Start with a few tools for the workflows your eval covers, and add more only when the eval shows you need them. Tools that overlap confuse the agent: if two could do the job, it has to guess.

## Principle 2: namespace your tools

Once an agent has several MCP servers connected, it can easily see three tools called `search`. Prefixes fix that: `asana_search`, `jira_search`, `asana_projects_search`, `asana_users_search`. The article notes something easy to miss: whether you put the service name first or last changed eval results noticeably, and the better choice depended on the model. Don't pick the naming scheme by taste. Test it.

## Principle 3: return meaningful context

Return what the agent will reason with: `name`, `file_type`, `image_url`. Leave out the plumbing: `uuid`, `mime_type`, `256px_image_url`. Anthropic found that replacing UUIDs with readable names, or even with simple 0-based indices, made retrieval more accurate and reduced hallucinated IDs.

Sometimes the agent does need the ID for the next call. The article's answer is to let the agent choose how much detail it gets:

```python
from enum import Enum

class ResponseFormat(str, Enum):
    CONCISE = "concise"    # content only: what the agent reads
    DETAILED = "detailed"  # adds the IDs needed for follow-up calls

def search_threads(query: str, response_format: ResponseFormat = ResponseFormat.CONCISE):
    ...
```

In their Slack example, the detailed response took 206 tokens and the concise one 72, about a third. The agent asks for the detailed version only when it needs a `thread_ts` or `channel_id` for the next call.

The format of the response (JSON, XML or Markdown) affects results too. The article says there's no format that's always best, so test that as well.

## Principle 4: spend tokens on purpose

Any tool that can return a lot of data needs pagination, filtering, range selection or truncation, with sensible defaults. For reference, Claude Code caps a single tool response at 25,000 tokens by default.

When you truncate, say so in the response and tell the agent how to get the rest:

```text
Showing 50 of 1,284 matching lines. Narrow the pattern or pass
since="2026-12-01" to see fewer; use page=2 for the next 50.
```

The same applies to errors. A traceback or `ERR_400` tells the agent nothing. An error that names the problem and shows a valid input lets the agent fix its next call:

```text
Invalid date "next tuesday". Use ISO 8601, e.g. start="2026-12-15T10:00".
```

## Principle 5: write tool descriptions like onboarding notes

The article calls this the most effective change you can make, and that matches my experience. The tool description goes straight into the agent's context, so it's prompt engineering as much as the system prompt is. Write it the way you'd brief a new hire on their first day: spell out what your team takes for granted, including query syntax, internal terms and how resources relate to each other.

Concretely:

- Name parameters so they can't be misread: `user_id`, not `user`.
- Use strict input and output schemas.
- Say when *not* to use the tool, and which tool to use instead.
- In MCP, use tool annotations to mark tools that are destructive or reach the open web.

Small wording changes make big differences. Anthropic credits precise changes to tool descriptions for part of Claude Sonnet 3.5's state-of-the-art SWE-bench Verified result. It's the same lesson as the tool appendix of [Building Effective Agents](/blog/building-effective-agents-a-readers-guide): when the agent keeps making the same mistake, look at the interface before blaming the model.

## What to take away

The article ends by saying the ways agents use tools will keep changing, with new MCP versions and better models. The process stays the same:

1. Build a few task-shaped tools, not wrappers around your API.
2. Test them with realistic, multi-step tasks that have answers you can check.
3. Read the transcripts, then let an agent refactor the tools, and check the result on held-out tasks.
4. Keep responses short and readable, page long results, and make every error tell the agent what to do next.
5. Treat each tool description as part of your prompt.

For more on this, see [designing tools for AI agents](/blog/designing-tools-for-ai-agents) for why agent failures are usually tool failures, and [reading Claude Code's tool layer](/blog/reading-the-claude-code-tool-layer) for how a production agent puts these ideas into practice.

---

*Source: [Writing effective tools for agents — with agents](https://www.anthropic.com/research/writing-tools-for-agents), Anthropic, September 2025. Figures (206 vs. 72 tokens, the 25,000-token cap, the Slack and Asana results) are from the original. Code samples are mine.*

*Tool design is [Week 6](/curriculum/week-6-chat-interface-and-tools/) of the AI Engineering course, where you build and evaluate the tool layer of your own coding agent.*

*This article is also available [in Persian](/fa/blog/writing-tools-for-agents/).*
