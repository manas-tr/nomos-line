# 87 / 120

A small, single-page tribute built around hillclimb's Nomos 1 result —
visualizing what an 87/120 on the 2024 Putnam actually means, against
real, cited facts about the competition.

## Why this exists

hillclimb's mission is aggregating human research data and scaling RL
environment creation. The Putnam is about as dense a piece of "human
research data" as exists — 87 years of the hardest math problems written,
solved (mostly not solved — the median score is 0 most years), and
scored. This page puts Nomos 1's headline number in that context, with
nothing invented: every figure on the page is sourced (see the page
footer, or `data.js`).

## Stack

Zero dependencies. No build step. No framework. No chart library.
Just HTML, CSS, and hand-written vanilla JS using the browser's native
SVG path APIs (`getTotalLength`, `getPointAtLength`) to compute the
score→position mapping and animate the climb.

```
index.html   structure
style.css    hillclimb-style minimal visual system
data.js      every number, with an inline source
hill.js      SVG path geometry + animation engine
main.js      wires data to DOM, tooltips, scroll-trigger
```

## Run it

Open `index.html` in any browser. That's it.

## Embedding it in hillclimb.com

The whole thing is a self-contained `<div class="wrap">...</div>` plus
its own stylesheet and three small scripts — it's built to be dropped in
as-is, either as a standalone page (e.g. `hillclimb.com/nomos`) or scoped
inside an existing layout by namespacing `style.css` if hillclimb's site
already defines global styles that would collide.

## Sources

- Nous Research — Nomos 1 launch announcement (30B params, 87/120 on the
  2024 Putnam, rank #2 of 3,988, first step with hillclimb toward a SOTA
  AI mathematician)
- Purdue University, Dept. of Mathematics — 85th Putnam recap (confirms
  ~4,000 nationwide participants for the Dec 2024 exam)
- Georgia Tech, Northwestern & Northeastern Math Departments — median
  score of 0 in most years, the 12-problem / 10-point structure (max
  120), and historical Putnam Fellow scores (e.g. 2021: 119, 110, 99,
  90, 89)

Not affiliated with hillclimb, inc.
