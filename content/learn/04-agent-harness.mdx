---
title: "04 Agent Harness"
description: "How I wrap a model in tools, a workspace, and a score so it can actually change code."
---

An agent without a harness is a chat window. A harness is the boring shell: tools, a working directory, and a way to know if the job is done.

## 1. Give it a small toolbox

Read, write, grep, run tests. That is enough for most coding work. I do not start with a browser and a calendar.

```ts
const tools = {
  readFile: (path: string) => fs.readFileSync(path, "utf8"),
  writeFile: (path: string, content: string) => fs.writeFileSync(path, content),
  run: (cmd: string) => execSync(cmd, { encoding: "utf8" }),
};
```

## 2. Bound the loop

I cap steps. I cap tokens. When the tests pass, I stop. Infinite loops are not “agentic.” They are a bill.

## 3. Score it like module 01

The eval harness from the writing archive is the same idea: fixtures in, pass/fail out. If I cannot score the agent, I cannot improve it.

You now have the four pieces I actually use: foundations, data, optional fine-tuning, and a loop with tools. The rest is taste and patience.
