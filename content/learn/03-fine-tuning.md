---
title: "03 Fine-Tuning"
description: "A practical pass at fine-tuning: when I do it, when I do not, and how I check it."
---

I fine-tune when prompting and retrieval keep missing the same house style: field names, ERP quirks, the way we talk about a sync error. I do not fine-tune to “make it smarter.”

## 1. Start smaller than you think

A few hundred clean pairs beat a few thousand noisy ones. I run a short train on a local or small hosted job so I can throw it away without guilt.

## 2. Measure with the holdout, not the vibe

I reuse the eval tasks from later modules. Did it keep the product names? Did it stop inventing APIs? If the loss went down and the holdout got worse, I stop.

```bash
ollama run my-tuned-model < holdout/prompt.txt
```

## 3. Prefer the base model plus files

Most of my work still uses a strong base model and the repo in context. Fine-tuning is a tool. It is not the default path for appse.ai or this site.

If you have a model that behaves on your holdout, the last module is how you put it in a loop.
