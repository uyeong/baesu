# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Single static HTML file (inline CSS and JS, no build step, no external requests). Deployed to GitHub Pages so the iPad can open it over https and add it to the Home Screen; a service worker beside it provides offline use.

## Users

- Primary: one Korean 4th-grade student solving multiples problems (배수) on an iPad, often with an Apple Pencil. Mostly alone; a parent sometimes sits beside them.
- The child knows the basic facts (multiples, LCM, multiplication, division) but solves by intuition. When intuition fails on multi-condition problems, they get frustrated, feel treated unfairly, and sometimes cry.
- Secondary: the parent, who checks progress afterwards to see where the child gets stuck.

## Product Purpose

Build the habit of reasoning through a problem instead of guessing. Every problem runs the same four-step routine: (1) what is being asked (answer shape), (2) find every condition, (3) write candidates, (4) check each condition. Success means the child carries this routine to paper worksheets and gets stuck less on problems like "largest 3-digit even multiple of 3".

## Positioning

Wrong answers are split by condition ("3의 배수 ✓, 짝수 ✗") rather than judged whole, so partial understanding is acknowledged and the child sees exactly where to look again. Each problem is followed by a same-structure "twin" with different numbers, never a harder one.

## Operating Context

- iPad Safari or Home Screen web app, landscape and portrait, finger and Apple Pencil.
- A scratch canvas (연습장) sits beside every problem; writing candidates is part of the routine.
- Sessions are short; there are no timers.

## Capabilities and Constraints

- 50 problems in 5 types of 10 each: blank digit (□), two conditions, number cards, dice, find the rule. These mirror the child's actual worksheet (problems 11–15).
- Step-by-step solution viewer, a three-level hint ladder, twin problems generated from the same template, and a divisibility rule reference (2, 3, 4, 5, 6, 9, 10, even/odd) that explains why each rule works.
- A parent view behind a press-and-hold gate: per-problem record, which step stalls, and which check types fail most.
- Progress is stored locally (localStorage) only. No accounts, no network calls.
- Rewards are light: process praise, progress, a small celebration. No scores, streak pressure, or time limits.

## Brand Commitments

- Child-facing copy is Korean 해요체, warm and concrete; it never says only "틀렸어요".
- Parent-facing copy is Korean 합니다체.

## Evidence on Hand

- Photo of the child's worksheet, kept outside the repo (problems 11–15 with the child's answers: 999 for 996, 7512 for 7520, 3 for 665).

## Product Principles

1. The routine is the lesson; numbers are practice material.
2. Acknowledge what is right before showing what to recheck.
3. Never raise difficulty as a reward for success.
4. Tell the child why a rule works, not just what it is.
5. Make writing candidates on the canvas the easy path.

## Accessibility & Inclusion

- A 10-year-old reader: short sentences and large type (problem text at least 22px).
- Touch targets at least 56px; no hover-only affordances.
- Honor reduced motion. Never rely on color alone: always pair ✓/✗ marks with text.
