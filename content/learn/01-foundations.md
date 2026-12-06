---
title: "01 Foundations"
description: "What I mean by models, context, and tools before we touch training or agents."
---

I start here because most confusion later is vocabulary. You do not need a research paper. You need a working picture of what the model sees.

## 1. Tokens, not words

The model does not read English the way you do. It reads tokens. That is why a “short” prompt can be expensive, and why code with long paths burns context.

## 2. Context is the working memory

Everything you paste — files, errors, this paragraph — competes for the same window. If I want a good edit, I put the relevant file in and leave the rest out.

```ts
type Prompt = {
  system: string;
  files: { path: string; content: string }[];
  question: string;
};
```

## 3. Tools are just functions

When people say “agent,” I hear: a model that can call functions in a loop. Read file, run test, patch, repeat. The intelligence is the loop plus the tools, not a new kind of model.

Work through this module until that sentence feels obvious. Then data prep will make more sense.
