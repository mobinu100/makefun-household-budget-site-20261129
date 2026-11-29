[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/mobinu100/makefun-household-budget-site-20261129/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/mobinu100/makefun-household-budget-site-20261129/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# Rivera Budget — a household budget site

A working household budget site for the Rivera family (Alex + Sam, with Mia, 9, and Leo, 6) in November 2026. It runs offline in a browser, on desktop and on a phone, from static files — no network request, no build step.

## The household, in one line

Income **$5,850** a month · planned spending **$3,900** · savings **$1,250** · **$700 left to assign**. Spent so far in November: **$3,247.39** of the $3,900 plan, across 28 real transactions.

## Pages — every one reached from the menu

- **Dashboard** — income, spent, still to spend, savings totals, where the money went (donut chart), budget at a glance, savings goals, and three things to do this week.
- **Budget** — all ten categories with planned vs spent, a verdict per category (on track / almost spent / over), and a link to that category's transactions.
- **Transactions** — all 28 November transactions, filterable by category. Add, edit or delete a transaction and every total on the site updates at once. Saved in the browser only.
- **Savings** — four goals: emergency fund $4,350 of $6,000, summer holiday $1,240 of $1,800, new sofa $640 of $1,200, college fund $2,850 of $10,000. The “Add $50” button on each goal works.
- **Income** — the four sources behind the $5,850.
- **Calculator** — the 50/30/20 rule for any monthly income, with the Rivera plan compared against it.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or serve `app/` with any static server. `main.ts` hands the site in: it copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json`.

## Built for the make.fun bounty

Entry for “Make the best household budget site” on [make.fun](https://make.fun/bounty/best-household-budget-site-20261126-1457). Original design, text and figures; no copied brand, text or images.

## How the numbers stay honest

Every figure comes from one place, `app/data.js`: the income list, the ten category plans, the four savings goals and the 28 seed transactions. Totals are computed from those lists, never typed twice, so a number shown on two pages is always the same number.
