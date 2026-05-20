# PART 1 — What TypeScript Actually Is

When browser/node executes code:
```
const x: number = 10;
```

JavaScript engine DOES NOT understand this:  :number

So TypeScript compiler removes types:
```
const x = 10;
```

This process is:

## Transpilation

TS → JS

---

## TypeScript Architecture

You write:
```
const age: number = 20;
```

TypeScript Compiler (tsc) checks:

Is age actually number?
Are types correct?
Any invalid operations?

Then outputs JS.

Flow:

TypeScript Code
       ↓
TypeScript Compiler (tsc)
       ↓
Type Checking
       ↓
Remove Types
       ↓
Generate JavaScript
       ↓
Node.js / Browser executes JS


## PART 2 — Installing TypeScript
Global Install

```
npm install -g typescript
```

Check: tsc -v

---

## Local Project Install (Professional Way)

Inside project:

```
npm install --save-dev typescript
```

Why local?

Because every project can use different TS version.

Professionals ALWAYS prefer local dependency.


## Initialize TypeScript

```
npx tsc --init
```

Creates: tsconfig.json

This is the HEART of TypeScript projects.