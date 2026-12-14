---
title: "When AI aces your hiring test: a reader's guide to Anthropic's AI-resistant technical evaluations"
description: "A reader's guide to Anthropic's 'Designing AI-resistant technical evaluations': a performance take-home that hired a team, how Claude Opus 4 and Opus 4.5 each broke it, the fixes that failed, the puzzle-based redesign that works, and what it means for evals and for engineers."
seoTitle: "Designing AI-Resistant Technical Evaluations, Explained"
seoDescription: "How Claude kept beating Anthropic's performance take-home, why banning AI or raising the bar failed, and why novel puzzles now beat realistic tasks."
week: 5
pubDate: 2026-12-14
tags: ["Evals", "Hiring", "Claude Code", "Performance", "Anthropic"]
readingTime: 8
---

In January 2026 Tristan Hume, who leads Anthropic's performance optimization team, published [**Designing AI-resistant technical evaluations**](https://www.anthropic.com/research/AI-resistant-technical-evaluations). It is the story of one take-home test that Anthropic had to redesign three times because each new Claude model got good enough to pass it.

It reads as a hiring story, but it is really about evaluation. Any test, whether it scores candidates or models, stops being useful once the thing being tested can solve it without showing the skill you care about.

<figure style="max-width:480px;margin:2rem auto">
  <video src="/articles/ai-resistant-evals.mp4" poster="/articles/ai-resistant-evals-poster.jpg" aria-label="Animated explainer: a take-home test that hired a team, the fake accelerator it uses, Claude Opus 4 breaking version 1, version 2 starting where the model got stuck, Claude Opus 4.5 breaking version 2, the fixes that failed, puzzle-style problems that still work, and the open 1487-cycle challenge" width="1080" height="1350" autoplay loop muted playsinline preload="none" style="width:100%;height:auto"></video>
</figure>

This post follows the article in order, with my notes on what I'd take from each part. Read the original too. This is a guide to it, not a replacement.

## The test that worked

In late 2023 Anthropic needed many performance engineers for its new TPU, GPU and Trainium clusters. A single tweet brought in more candidates than the interview pipeline could handle, so Hume spent about two weeks building a take-home. It had four goals:

- **Representative of real work.** Doing well on the test should look like doing well on the job.
- **High signal.** A wide spread of scores, with enough depth that strong candidates never run out of things to improve.
- **No domain knowledge required.** Fundamentals should win, not familiarity with one framework.
- **Fun.** Fast feedback loops and problems with depth.

The task is to optimize a program for a **fake accelerator**, simulated in Python, with features like a TPU:

- **manually managed scratchpad memory**: you decide what data lives where;
- **VLIW**: several execution units run in the same cycle, if you pack the instructions;
- **SIMD**: vector operations over many values at once;
- **multicore**, in the first version.

The program is a parallel tree traversal, chosen on purpose to have nothing to do with deep learning. You start from fully serial code, parallelize it across cores, then choose between vectorizing and packing instructions. The score is the number of clock cycles, and lower is better. Every instruction shows up in a hot-reloading trace view, and the first version also had a bug to find before you could start, which tested how candidates build their own tools.

AI tools were allowed, unlike most take-homes. Since early 2024, **more than 1,000 candidates** took it, and dozens of them now work at Anthropic, including most of the current performance team.

## Claude Opus 4 breaks version 1

By May 2025 the trend was clear. Even Claude 3.7 Sonnet was good enough that more than half of the candidates would have scored higher by handing the whole test to Claude Code. Then a pre-release Claude Opus 4 produced a more optimized solution than almost every human managed within the 4-hour limit.

At that point the test had lost its job. A high score no longer told you whether the candidate was strong or had just pasted in the prompt.

## Version 2: start where the model gets stuck

The fix I find most reusable is how Hume chose the new difficulty. He ran Opus 4 on the test, found the point where it started to struggle, and made that point the **starting line** of version 2. The model was used to find the edge of its own ability, and the test was built just past it.

Other changes:

- **Multicore was removed.** It added work without adding much insight.
- **The time limit went from 4 hours to 2.** Scheduling 4-hour sessions was causing delays of weeks.
- **Insight over volume.** Less debugging and code writing, more weight on finding the right optimization idea.

This version held for several months.

## Claude Opus 4.5 breaks version 2

Then a pre-release Opus 4.5 checkpoint ran on it in an ordinary Claude Code session. It reached the passing threshold **in under an hour**, and then it stopped. It believed it had hit a memory-bandwidth bottleneck and that there was nothing left to gain.

Hume told it the cycle count that was actually achievable. With that one hint, it found a trick that exploits the structure of the problem, and within 2 hours it **matched the best human score**. That human had also used Claude, while steering it.

Two things stand out to me. The model's main limit was a wrong belief about where the ceiling was, not a lack of skill. And the steering that helped most was a single fact: what good looks like. When you work with an agent, telling it the target is often worth more than telling it the method.

## The fixes that didn't work

Hume's colleagues suggested the obvious options.

**Ban AI.** He rejected it. The job is done with AI, so the test should let people stand out *while* using it, the way they will at work.

**Raise the bar** to "substantially outperform what Claude Code achieves alone". His worry: if the model alone gets most of the way, a human steering it is always behind, and the best strategy becomes to sit back and watch. A test where watching wins tells you nothing about the person.

**A harder realistic problem.** He tried one taken from real accelerator work: transposing data in 2D registers without bank conflicts. Opus 4.5, thinking longer with Claude Code's "ultrathink", solved it, in part by transposing the whole computation instead of the data. The problem had to be patched to rule that route out.

The lesson from that last attempt is the core of the article. Realistic problems are realistic because people have solved them before, often in public. That means there is training data, and the model has probably seen something close.

## What works now: go weirder

The current version goes the other way. It is inspired by programming-puzzle games like Zachtronics' Shenzhen I/O: programs split across small chips, each with around ten instructions and one or two registers, where state has to be stored in odd places like the instruction pointer or branch flags.

- **Out of distribution.** There is very little training data for this style of problem, so the model can't lean on experience.
- **No visualizer and no debugger.** The starter code only checks that a solution is valid. Deciding what tools to build is part of the test.
- **Many small sub-problems.** That gives a score made of several independent results.

Opus 4.5 failed a medium-hard puzzle that colleagues could still solve. Early results look good: scores line up with the quality of people's past work, and one strong colleague scored higher than any candidate so far. Hume notes that the many independent sub-problems may also give it lower variance.

The trade-off is realism. In his words: "The original worked because it resembled real work. The replacement works because it simulates novel work."

## The original is now public

Anthropic released the original take-home, using version 2's single-core instruction set, as an open challenge. The scores, in clock cycles:

| Result | Cycles |
| --- | --- |
| Claude Opus 4, many hours in a test-time-compute harness | 2164 |
| Claude Opus 4.5, casual Claude Code session (about the best 2-hour human) | 1790 |
| Claude Opus 4.5, 2 hours in the harness | 1579 |
| Claude Sonnet 4.5, well over 2 hours of harness compute | 1548 |
| Claude Opus 4.5, 11.5 hours in the harness | 1487 |
| Claude Opus 4.5, improved harness, many hours | 1363 |

With unlimited time, the fastest human submission is still well ahead of what Claude has achieved. If you get below **1487 cycles**, Claude's best at launch, Anthropic asks you to send your code and resume to its performance recruiting team. The code is on [GitHub](https://github.com/anthropics/original_performance_takehome).

## What I'd take from it

1. **An eval the model can solve measures nothing.** This applies to your own [agent evals](/blog/why-your-ai-agent-needs-evals/) too. Once your system scores near 100% on a suite, the suite has stopped telling you anything. Add harder cases.
2. **Use the model to find the edge.** Run the strongest model on your candidate tasks and start where it fails. That is a cheap way to calibrate difficulty for hiring tests and for evals.
3. **Novel beats realistic, for now.** If a task looks like something on the internet, assume the model has seen it. Out-of-distribution problems are where human judgment still shows.
4. **Tell the agent what good looks like.** Opus 4.5 needed one fact, the achievable target, to get past a wrong belief. A target in the prompt is often worth more than steps.
5. **Ask what you add on top of the model.** For engineers, this is the career question. The candidates who still stand out are the ones who can find an idea the model missed, build the right tool quickly, and know when the model is wrong. I wrote more about how roles are changing in [what a $500K evals engineer role requires](/blog/what-a-500k-evals-engineer-role-requires/).

We build eval suites that keep up with improving models, from golden datasets and automated scorers to a measured baseline you improve against, in [Week 5 of the AI engineering course: evals and discipline](/curriculum/week-5-evals-and-discipline/).
