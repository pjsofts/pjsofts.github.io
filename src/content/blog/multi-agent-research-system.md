---
title: "How a team of agents does research: a reader's guide to Anthropic's multi-agent research system"
description: "A reader's guide to Anthropic's 'How we built our multi-agent research system': the lead agent and parallel subagents, why it works (it spends tokens), how to brief a subagent, effort scaling, small evals with an LLM judge, and the production last mile."
seoTitle: "Anthropic's Multi-Agent Research System, Explained"
seoDescription: "How Anthropic built Claude's Research feature: a lead agent, parallel subagents, effort scaling, small evals with an LLM judge, and what breaks in production."
week: 12
pubDate: 2026-12-12
tags: ["Agents", "Multi-Agent", "Evals", "Context Engineering", "Anthropic"]
readingTime: 9
---

In June 2025 Anthropic's engineering team published [**How we built our multi-agent research system**](https://www.anthropic.com/engineering/multi-agent-research-system), the story behind Claude's Research feature. It is one of the few public write-ups of a multi-agent system that real users depend on, and it is honest about the costs as well as the wins.

The short version: one agent researches, a team finds the answer, and the team is worth it only when the question is broad and valuable enough to pay for the tokens.

<figure style="max-width:480px;margin:2rem auto">
  <video src="/articles/multi-agent-research.mp4" poster="/articles/multi-agent-research-poster.jpg" aria-label="Animated explainer: a lead agent and parallel subagents, why token spend drives results, briefing subagents, scaling effort, searching wide then narrow, small evals with an LLM judge, and the production last mile" width="1080" height="1350" autoplay loop muted playsinline preload="none" style="width:100%;height:auto"></video>
</figure>

This post walks through the article in order, with my notes on how I would apply each idea to your own agents. The models it names (Claude Opus 4 and Sonnet 4) are a generation old now, so read the numbers as evidence for the design, not as current benchmarks.

## Why research needs more than one agent

Research is path-dependent. You can't write the full plan up front, because what you find in step three decides what you search in step four. A fixed pipeline can't follow that. A single agent can, but it has one context window: every page it reads crowds out the next one.

Subagents fix that by **compressing**. Each one gets its own context window, explores one slice of the question, and hands back a short summary instead of everything it read. The lead agent only sees the distilled findings, so it can cover far more ground than one context could hold.

The result on Anthropic's internal research eval: a lead running on Opus 4 with Sonnet 4 subagents beat a single Opus 4 agent by **90.2%**. The gain was biggest on breadth-first questions, the kind that split naturally into independent searches. Their example was finding the board members of every IT company in the S&P 500.

## The architecture: one lead, many subagents

The pattern is orchestrator-worker:

1. The **lead researcher** reads the question, thinks through an approach and **saves its plan to memory**. That last step matters: if the context grows past 200,000 tokens it gets truncated, and the plan has to survive.
2. It spawns **subagents**, each with a specific research task. They search the web, judge the results with interleaved thinking (reasoning between tool calls), and return their findings.
3. The lead synthesizes, then decides: spawn more subagents, change strategy, or stop.
4. A separate **citation agent** goes through the documents and the final report and ties each claim to the source that supports it.

Note how this differs from RAG. RAG retrieves the chunks most similar to the question, once. This system searches in several steps and changes what it looks for based on what it finds. I cover the single-agent version of this loop in [what is an agent loop](/blog/what-is-an-agent-loop/), and the workflow-versus-agent trade-off in [building effective agents](/blog/building-effective-agents-a-readers-guide/).

## Why it works: it spends more tokens

This is the most important finding in the article, and the least comfortable one. On the BrowseComp benchmark, three factors explained **95%** of the variance in performance, and **token usage alone explained 80%**. The other named factors were the number of tool calls and the choice of model.

In other words, much of the multi-agent advantage is that it lets you spend more tokens in parallel than one context window allows. That has a price. In Anthropic's data, an agent uses about **4× the tokens of a chat**, and a multi-agent system about **15×**.

So the design rule is economic. Use a team for questions where the answer is worth many times the cost of a chat. Don't use one when the agents need to share a lot of context or depend on each other's intermediate results. The article says that rules out most coding tasks, which are less parallel than research, and notes that models were not yet good at coordinating and delegating to each other in real time.

## Brief like a manager

Early versions of the lead wrote vague tasks like "research the semiconductor shortage". The subagents misread the task or duplicated each other's work: one went off to the 2021 car-chip crisis while two others both researched current supply chains.

The fix is to brief each subagent the way you would brief a new colleague. Every task gets:

- an **objective**: what question this subagent answers;
- an **output format**: what to hand back, and how long;
- **tools and sources**: where to look, and which tool to use for it;
- **boundaries**: what is out of scope, so two subagents don't overlap.

In code, I make this a typed object instead of free text, so a missing field fails loudly:

```python
from dataclasses import dataclass

@dataclass
class SubagentTask:
    objective: str           # "Which EU export rules on AI chips changed in 2025?"
    output_format: str       # "5 bullets, each with a source URL"
    tools: list[str]         # ["web_search", "fetch_page"]
    boundaries: str          # "EU only. US rules are another subagent's job."
    max_tool_calls: int = 15
```

## Scale effort to the question

Agents are bad at judging how much work a question deserves. One early failure: spawning **50 subagents** for a simple query. The fix was explicit rules in the prompt:

| Question | Agents | Tool calls |
| --- | --- | --- |
| A simple fact | 1 agent | 3–10 |
| A direct comparison | 2–4 subagents | 10–15 each |
| Complex research | 10+ subagents | split by responsibility |

I'd add one thing: put the same limits in the harness, not only in the prompt. A hard cap on subagents and tool calls per run is the guardrail that saves you when the prompt rule is ignored.

## Search wide, then narrow, in parallel

Agents tend to start with long, overly specific queries that return almost nothing. Good researchers do the opposite: start with short, broad queries, see what's out there, then narrow down. The article prompts for exactly that.

The other speed-up is parallelism at two levels. The lead starts 3–5 subagents at once instead of one after another, and each subagent makes 3 or more tool calls at once. Together, that cut research time by **up to 90%** on complex questions.

## Tools, and agents that fix their own prompts

Two tool lessons stand out. First, each tool needs a distinct purpose and a clear description. An agent that has to guess between two overlapping tools will guess wrong. Second, the models were good enough to improve their own tooling: a tool-testing agent that used a flawed MCP tool and then rewrote its description led to a **40% drop in task completion time** for later agents. I go deeper on this in [writing tools for agents](/blog/writing-tools-for-agents/).

## Evaluate early, small, and by outcome

The evaluation advice is the part I'd copy first.

- **Start small.** You don't need hundreds of test cases to start. About **20 real queries** were enough to see a prompt change move the success rate from 30% to 80%. Early on, effects are large and a small set shows them.
- **Grade the outcome, not the path.** Two runs can take completely different, equally valid routes to the same answer. Check where the agent ended up, and whether the process was reasonable, not whether it followed the steps you expected.
- **One LLM judge, one rubric.** The rubric covered factual accuracy, citation accuracy, completeness, source quality and tool efficiency. A single LLM call that returns a 0.0–1.0 score and a pass/fail grade was the most consistent and agreed best with human judgment.
- **Keep humans in the loop.** Testers caught something the judge missed: early agents preferred SEO content farms over authoritative sources like academic PDFs. The fix was source-quality guidance in the prompt.

If you haven't built evals before, [why your AI agent needs evals](/blog/why-your-ai-agent-needs-evals/) shows a minimal version you can write in an afternoon.

## Production is the last mile

The article closes with what broke once real users arrived. Its line that sums it up: "the last mile often becomes most of the journey."

- **Errors compound.** Agents run long and keep state, so a small failure early can derail everything after it. Restarting from scratch is expensive and frustrating. They resume from checkpoints, retry, and tell the agent when a tool is failing so it can adapt. That is [durable execution](/blog/durable-execution-for-agents/) applied to agents.
- **Debugging needs tracing.** Agents make different decisions on identical inputs. They added full production tracing that records decision patterns and interaction structure without reading conversation content.
- **Deploys can't interrupt running agents.** At any moment many agents are mid-task. They use *rainbow deployments*: old and new versions run side by side while traffic shifts gradually.
- **Synchronous execution is a bottleneck.** The lead waits for each batch of subagents to finish before it continues. Asynchronous execution would be faster, but makes coordination, state and error handling harder.

## What I'd take from it

1. **Start with one agent.** Move to a team only when the question is broad, splits into independent parts, and the answer is worth roughly 15× the tokens.
2. **Write briefs, not prompts.** Objective, output format, tools and sources, boundaries.
3. **Cap effort in the prompt and in code.** Rules for how many agents a question deserves, and hard limits the harness enforces.
4. **Run 20 real queries through an LLM judge before tuning anything**, and read some transcripts yourself.
5. **Budget for the last mile.** Checkpoints, tracing and safe deploys are most of the work.

We build this pattern, a lead agent with parallel workers, plus the evals that keep it honest, in [Week 12 of the AI engineering course: multi-agent orchestration](/curriculum/week-12-multi-agent-orchestration/).
