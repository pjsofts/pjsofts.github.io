---
title: "Harness design for long-running agents: planner, generator and evaluator, from Anthropic"
description: "A reader's guide to Anthropic's 'Harness design for long-running application development': why one agent fails on hours-long builds, how a planner, a generator and a skeptical evaluator fix it, and why the harness has to change with every new model."
seoTitle: "Harness Design for Long-Running Agents, Explained"
seoDescription: "Anthropic's harness for agents that build full apps for hours, explained: planner, generator, evaluator, sprint contracts, Playwright QA, costs and results."
week: 3
pubDate: 2026-12-11
tags: ["Agents", "Harness", "Evals", "Claude Code", "Anthropic"]
readingTime: 10
---

In March 2026 Anthropic published [**Harness design for long-running application development**](https://www.anthropic.com/research/harness-design-long-running-apps), by Prithvi Rajasekaran of Anthropic Labs. The question it asks is simple: how do you get an agent to build a whole application, frontend to database, on its own, for hours, and have the result be good?

The answer isn't a better prompt or a bigger model. It's a **harness**: a small set of specialized agents around the model, each covering something the model can't do reliably on its own. And the most useful part of the article is the ending, where a new model arrives and half that harness turns out to be unnecessary.

<figure style="max-width:480px;margin:2rem auto">
  <video src="/articles/harness-design.mp4" poster="/articles/harness-design-poster.jpg" aria-label="Animated explainer: the two failure modes, the generator and evaluator loop, the planner, sprint contracts, Playwright QA, solo vs. harness results, and the simplified harness" width="1080" height="1350" autoplay loop muted playsinline preload="none" style="width:100%;height:auto"></video>
</figure>

This post goes through the article in order and adds my notes on how I'd build each piece. Read the original too: this is commentary, not a replacement.

## Why one agent fails on long tasks

The article names two failure modes.

**Context anxiety.** As the context window fills, models lose coherence. Some do something worse: they start wrapping up early because they think they're near their limit. There are two remedies. *Compaction* summarizes the history in place, so the agent keeps going but never gets a clean slate. A *context reset* starts a fresh agent with a structured handoff file. With Claude Sonnet 4.5 the anxiety was strong enough that resets were essential, at the cost of more orchestration, tokens and latency. I cover both techniques in [context management for long-running agents](/blog/context-management-for-long-running-agents).

**Grading its own work.** Ask an agent to evaluate what it just built and it will confidently praise mediocre output. This is worst on subjective work like design, where there's no test to fail. The fix is structural: split the agent that does the work from the agent that judges it. The judge is still an LLM, and still too lenient by default, but the article's point is that tuning a standalone evaluator to be skeptical is "far more tractable" than making a generator critical of its own work.

## Step one: a generator and an evaluator

The first experiment was frontend design only, and the setup borrows its shape from GANs:

- The **generator** writes an HTML/CSS/JS page from the user's prompt.
- The **evaluator** opens the live page with the Playwright MCP, takes screenshots, studies it, scores it and writes a detailed critique.
- The critique goes back to the generator for the next iteration.

Each run took 5 to 15 iterations and up to four hours. After each round the generator decided whether to refine the current direction or, if scores were flat, pivot to a different aesthetic.

The interesting part is how they made taste gradable. Both agents get the same four criteria:

| Criterion | What it checks | Weight |
| --- | --- | --- |
| Design quality | A coherent whole, not a collection of parts | High |
| Originality | Custom decisions; template layouts, library defaults and "AI-generated patterns" fail | High |
| Craft | Typography, spacing, color harmony, contrast | Lower |
| Functionality | Usable, independent of the looks | Lower |

Craft and functionality are weighted lower because Claude already does those well by default. The weight goes where the model is weak. The evaluator was calibrated with few-shot examples that came with detailed score breakdowns, which reduced score drift between runs.

Two results stand out. Even the first iteration beat a baseline with no criteria, which means the wording of the criteria alone pushed the model away from generic defaults. And the loop produced real jumps: on a Dutch art museum site, iteration 9 was a clean dark landing page, and on iteration 10 the generator threw it away and built a 3D gallery room with a perspective floor and doorways between galleries. The flip side: phrases in the criteria such as "museum quality" also pulled designs toward a particular look. Your rubric shapes the output, for better and worse.

## Step two: the full-stack harness

For whole applications, the harness grew to three agents. With Claude Opus 4.5, context anxiety had largely gone, so this version dropped context resets and ran as one continuous session with the Agent SDK's automatic compaction.

**1. Planner.** It takes a one-to-four sentence prompt and expands it into a full product spec. It's told to be ambitious about scope and to weave AI features into the product, but to stay at the level of product and high-level design. The reason is worth remembering: a wrong low-level technical detail in the spec cascades into every sprint built on it.

**2. Sprint contract.** Before each sprint, the generator and the evaluator agree on what "done" means. The generator proposes what it will build and how success will be checked. The evaluator reviews it, and they iterate until they agree. They communicate through files: one agent writes a file, the other reads it and replies. In the game example below, one sprint's contract had 27 criteria for the level editor alone. A contract might look like this (my sketch, not from the article):

```markdown
## Sprint 3: level editor
- [ ] Click and drag places tiles along the whole path
- [ ] Rectangle fill fills every cell in the dragged area
- [ ] Delete removes the selected entity
- [ ] Saving a level persists it and reloading restores it
```

**3. Generator.** It works one sprint at a time (React, Vite, FastAPI and SQLite, later PostgreSQL), uses git, checks its own work at the end of the sprint and hands off to QA.

**4. Evaluator as QA.** It drives the running app with Playwright like a user would, clicking through UI features and checking API endpoints and database state. It grades the sprint on product depth, functionality, visual design and code quality, each with a **hard threshold**. If any criterion falls below its threshold, the sprint fails and the generator gets detailed feedback.

The QA findings in the article are the kind a careful human tester writes: a rectangle fill tool that only placed tiles at the start and end of the drag; a Delete key bug with a file and line number (`LevelEditor.tsx:892`); a FastAPI route-ordering bug that made `PUT /frames/reorder` return 422.

Getting there took work. The author calls Claude "a poor QA agent" out of the box: it found real problems, then talked itself into approving the work anyway, and it tested shallowly. The fix was a tuning loop: read the evaluator's logs, find where its judgment differed from the author's, and update the QA prompt. That's the same loop you'd use on any eval, which is why I think of the evaluator as an [eval](/blog/why-your-ai-agent-needs-evals) that runs inside the harness.

Reduced to its skeleton, the V1 orchestration is short. This is my sketch, not code from the article:

```python
spec = planner.run(user_prompt)                       # product-level spec
for sprint in spec.sprints:
    contract = negotiate(generator, evaluator, sprint) # files on disk
    while True:
        generator.build(contract)
        report = evaluator.qa(app_url, contract)       # Playwright MCP
        if all(score >= THRESHOLD[c] for c, score in report.scores.items()):
            break
        generator.feedback(report)                     # detailed bug list
```

## What it bought: solo vs. harness

They gave the same prompt to a single agent and to the full harness: "Create a 2D retro game maker with features including a level editor, sprite editor, entity behaviors, and a playable test mode."

| Harness | Time | Cost | Result |
| --- | --- | --- | --- |
| Solo agent | 20 min | $9 | Entities appeared, but nothing responded to input |
| Full harness (Opus 4.5) | 6 hours | $200 | 16 features over 10 sprints; playable, with some rough physics |

That's over 20 times the cost. The author's verdict is that the quality difference was "immediately apparent." The solo version looked finished and wasn't: the wiring between entities and the game runtime was broken, and nothing checked it.

## Step three: simplify when the model improves

The last part of the article is the one I'd most want every AI engineer to read. Its principle:

> "Every component in a harness encodes an assumption about what the model can't do on its own."

When Claude Opus 4.6 arrived, those assumptions were tested again, one component at a time. (They first tried cutting a lot at once; performance dropped and it was impossible to tell which piece had mattered.)

- **Sprints were removed.** The generator built coherently for over two hours without breaking the work into sprints.
- **The planner stayed.** Without it, the generator under-scoped the app.
- **The evaluator moved to the end.** One QA pass after each build round, not one per sprint.

The run for "Build a fully featured DAW in the browser using the Web Audio API" looked like this:

| Phase | Time | Cost |
| --- | --- | --- |
| Planner | 4.7 min | $0.46 |
| Build, round 1 | 2 h 7 min | $71.08 |
| QA, round 1 | 8.8 min | $3.24 |
| Build, round 2 | 1 h 2 min | $36.89 |
| QA, round 2 | 6.8 min | $3.09 |
| Build, round 3 | 10.9 min | $5.88 |
| QA, round 3 | 9.6 min | $4.06 |
| **Total** | **3 h 50 min** | **$124.70** |

QA still earned its cost. Round 1 praised the design but found core features that were display-only: clips you couldn't drag, no synth or drum UI, effects without real controls. Round 2 still found stubbed audio recording and missing clip editing. The final app had a working arrangement view, mixer and transport, and an agent inside it could set tempo and key, write a melody, build drums and add reverb from prompts. The author is honest about the limits: it's "far from a professional music production program", and Claude "can't actually hear", which weakens QA on musical taste.

## What to take away

The article closes with this: "the space of interesting harness combinations doesn't shrink as models improve. Instead, it moves." In practice:

1. Separate the agent that builds from the agent that judges, and tune the judge to be skeptical.
2. Make quality gradable with explicit criteria and few-shot examples, and remember the criteria's wording shapes the output.
3. Test the running software the way a user would, not by reading the code.
4. Agree on what "done" means before building, and fail work that misses a hard threshold.
5. Write down what each harness component assumes the model can't do, and re-test that when a new model lands, one component at a time.

For the pieces underneath this harness, see [what an agent loop really is](/blog/what-is-an-agent-loop), [durable execution](/blog/durable-execution-for-agents) for runs that last hours, and how [Claude Code, Grok Build and DeepSeek](/blog/claude-code-vs-grok-vs-deepseek-harness) made different harness choices.

---

*Source: [Harness design for long-running application development](https://www.anthropic.com/research/harness-design-long-running-apps), Prithvi Rajasekaran, Anthropic, March 2026. The figures, quotes and examples are from the original. The contract and orchestration sketches are mine.*

*Harness engineering is [Week 3](/curriculum/week-3-harness-engineering/) of the AI Engineering course, where you build the harness around your own coding agent.*

*This article is also available [in Persian](/fa/blog/harness-design-for-long-running-agents/).*
