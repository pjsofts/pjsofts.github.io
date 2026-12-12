---
title: "The AI engineer roadmap in 8 stops: what to learn, what to build, what to skip"
description: "Most AI engineer roadmaps have 200 boxes. This one has 8 stops, in order, for software engineers moving into AI engineering. Each stop has three skills to learn, one project that proves them, and one detour that quietly costs months."
seoTitle: "AI Engineer Roadmap 2027: 8 Stops, 8 Projects"
seoDescription: "An AI engineer roadmap for software engineers: 8 stops in order, each with 3 skills to learn, 1 project to build and 1 detour to skip. No PhD, no model training."
week: 1
pubDate: 2026-12-12
tags: ["Career", "AI Engineering", "Agents", "RAG", "Evals"]
readingTime: 8
---

Most AI engineer roadmaps have 200 boxes. You don't need 200. You need 8 stops, in the right order, and the discipline to skip the detours.

This roadmap is for software engineers who already ship production code and want to move into AI engineering. That means building products on top of models, not training them. No PhD, no linear algebra refresher, no GPU cluster.

<figure style="max-width:480px;margin:2rem auto">
  <video src="/articles/ai-engineer-roadmap.mp4" poster="/articles/ai-engineer-roadmap-poster.jpg" aria-label="Animated roadmap drawn as a metro line with 8 stops: code and APIs, how LLMs behave, prompts to structure, retrieval, tools and agents, context and memory, evals, and ship it. Each stop shows what to learn, what to build and what to skip" width="1080" height="1350" autoplay loop muted playsinline preload="none" style="width:100%;height:auto"></video>
</figure>

## How to read the map

Every stop has three parts:

- **Learn:** three skills. Not twenty. The three that everything else at that stop rests on.
- **Build:** one project that proves you learned them. If you can't build it, you haven't finished the stop.
- **Skip:** one detour that looks productive and quietly eats months.

By the end you have a portfolio of things you actually shipped, which is worth more in an interview than any certificate.

## Stop 1: Code & APIs

*An AI engineer is a software engineer first.*

- **Learn:** Python or TypeScript; async code, HTTP and JSON; git, the shell and environment variables.
- **Build:** a command-line tool that streams answers from an LLM API.
- **Skip:** training a model from scratch.

If you're already a working engineer, this stop takes a weekend. The point of the project is to stop thinking of the model as magic: it's an HTTP endpoint that takes JSON and streams tokens back.

## Stop 2: How LLMs behave

*Know the machine before you blame it.*

- **Learn:** tokens and the context window; temperature and sampling; the trade-off between cost, latency and quality.
- **Build:** a meter that logs the tokens, cost and latency of every call.
- **Skip:** treating the model like a database.

Most "the model is bad" complaints are really "I don't know what I sent it". A cost meter changes how you design everything after this, and [prompt caching](/blog/prompt-caching-and-agent-cost/) is the first place it pays off.

## Stop 3: Prompts → structure

*Prompts are code: typed, tested, versioned.*

- **Learn:** system prompts and few-shot examples; JSON schema outputs; validate, retry, then fall back.
- **Build:** an extractor that takes invoices in and returns typed JSON.
- **Skip:** collecting "magic prompt" templates.

The skill isn't clever wording. It's getting output your code can trust, and handling the times it doesn't come back right.

## Stop 4: Retrieval (RAG)

*Give the model your data instead of hoping.*

- **Learn:** embeddings and chunking; hybrid search plus reranking; citations a user can check.
- **Build:** a "chat with your docs" app that cites its sources.
- **Skip:** buying a vector database before you have a baseline.

Start with the simplest retrieval that works, measure it, and only then add complexity. Sometimes the right answer is [plain web search](/blog/give-your-agent-web-search/), not a vector store.

## Stop 5: Tools & agents

*An agent is a loop: think, call a tool, look, repeat.*

- **Learn:** tool calling and the agent loop; MCP servers and clients; workflows before agents.
- **Build:** an agent that reads, edits and tests your repo.
- **Skip:** hopping between agent frameworks.

Write the loop yourself once. It's [about 40 lines](/blog/what-is-an-agent-loop/), and after that every framework reads like documentation instead of magic. Then learn when *not* to use an agent: [a fixed workflow is often better](/blog/building-effective-agents-a-readers-guide/).

## Stop 6: Context & memory

*Before you change the model, change what it sees.*

- **Learn:** context engineering; compaction and subagents; long-term memory files.
- **Build:** an agent that remembers your project between sessions.
- **Skip:** believing a bigger context window fixes it.

Quality drops as the context fills up, long before you hit the limit. The fix is deciding what goes in: see [context engineering for agents](/blog/context-engineering-for-agents/) and [context management for long-running agents](/blog/context-management-for-long-running-agents/).

## Stop 7: Evals

*If you can't measure it, you're guessing.*

- **Learn:** golden datasets built from real inputs; code checks plus LLM judges; regression evals in CI.
- **Build:** an eval suite that blocks a bad prompt change from merging.
- **Skip:** vibe checks.

This is the stop that separates AI engineers from people who've used an API. Hiring managers ask about it because it's rare: [here's what a high-paying evals role actually asks for](/blog/what-a-500k-evals-engineer-role-requires/). To start, [build evals in an afternoon](/blog/why-your-ai-agent-needs-evals/).

## Stop 8: Ship it

*A demo is not a product. Production has traces.*

- **Learn:** tracing and observability; sandboxes and guardrails; human approval for risky actions.
- **Build:** a deployed agent with traces, limits and a kill switch.
- **Skip:** shipping demo-ware.

The last stop is where most of the real work is: [sandboxing](/blog/sandboxing-agent-code-execution/), [durable execution](/blog/durable-execution-for-agents/), and approvals for anything that can't be undone.

## Your portfolio at the end

Eight stops, and each one ends in something you shipped:

1. An LLM CLI with a cost meter
2. An invoice-to-JSON extractor
3. A docs chat with citations
4. A coding agent with MCP tools
5. An eval suite in CI
6. A deployed, traced agent

That's six projects (the first two stops share the CLI). Put each in its own repo, with a README that explains the decisions and links to a live demo.

## Where the course fits

The [12-week AI engineering course](/curriculum/) covers stops 2 through 8 while you build your own coding agent from scratch:

| Stop | Course weeks |
| --- | --- |
| How LLMs behave | Week 1 |
| Prompts → structure | Weeks 1 and 6 |
| Retrieval (RAG) | Week 8 |
| Tools & agents | Weeks 1, 2, 6 and 12 |
| Context & memory | Weeks 7 and 9 |
| Evals | Week 5 |
| Ship it | Weeks 3, 4, 10 and 11 |

Stop 1 is the prerequisite: if you already ship software for a living, you're there. Start with the [free first-agent lab](/labs/first-agent/) to see if the pace fits you.
