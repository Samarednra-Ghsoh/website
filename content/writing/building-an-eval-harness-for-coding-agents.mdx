---
title: "Building an Eval Harness for Coding Agents"
date: "2026-11-20"
description: "A practical guide to setting up a fast, local eval harness for coding agents."
tags: ["learn"]
---

I wanted a way to tell if a coding agent was actually getting better, not just sounding more confident. The setup I use now is a small local harness: a folder of tasks, a runner, and a score I can read in a terminal.

## 1. Define the tasks

Start with work you already know how to grade. I pick tasks from my own repos: a failing test, a missing type, a Fastify route that should reject bad input. Each task is a fixture, not a prompt dump.

```ts
export type EvalTask = {
  id: string;
  prompt: string;
  cwd: string;
  pass: (files: Map<string, string>) => boolean;
};
```

If I cannot write `pass()` without watching the model, the task is too vague.

## 2. Keep the runner boring

The runner clones the fixture, sends the prompt, waits, and scores. I do not let the harness “help” the agent. Help belongs in the product, not in the score.

I run this on my machine with Ollama or a hosted model. Local first, because I will run the same 20 tasks a dozen times in an afternoon.

## 3. Read the score, then stop

A harness that prints a novel is unused. I want a table: task, pass/fail, tokens, time. Then I change one thing in the agent and run it again.

That is the whole point. Evals are a loop, not a dashboard.
