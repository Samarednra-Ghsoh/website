---
title: "Guardrails for AI in the SDLC"
date: "2026-10-22"
description: "How I keep coding agents useful on a product team without turning the repo into a prompt playground."
tags: ["teams"]
---

A team can adopt coding agents in a week. Keeping the repo readable takes longer. The difference is usually a few boring rules.

## 1. Agents work in the same PR shape as people

Same branch naming, same checks, same review. If the agent opened a special lane, nobody would trust the diffs.

## 2. Put the constraints in the repo

I would rather write `AGENTS.md` than repeat myself in chat. Models forget. Files do not. Product names, voice, and “do not install this package” belong next to the code.

## 3. Review the plan, then the diff

I ask for a short plan before a large edit. If the plan is wrong, I stop there. Reviewing 40 files after the fact is how you ship a second design system by accident.

AI is leverage. Guardrails are how the leverage stays pointed at the product.
