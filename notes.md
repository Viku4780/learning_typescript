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

- Is age actually number?
- Are types correct?
- Any invalid operations?

Then outputs JS.

Flow:

```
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
```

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


## PART 3 — Understanding tsconfig.json Deeply

This file controls:

- compilation
- strictness
- module system
- output folder
- aliases
- JSX support
- target JS version
- path resolution

Example: 

```
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "rootDir": "./src",
    "outDir": "./dist",
    "strict": true
  }
}
```

### MOST IMPORTANT OPTIONS
---

## 1. target

```
"target": "ES2022"
```

Defines: Which JavaScript version should TS generate?

Example:
TS:

```
const add = (a: number, b: number) => a + b;
```

If target is old ES5:
```
var add = function (a, b) {
  return a + b;
};
```

If modern target:
```
const add = (a, b) => a + b;
```

---

## Common Targets

```
| Target | Meaning                 |
| ------ | ----------------------- |
| ES5    | old browsers            |
| ES2015 | modern JS               |
| ES2020 | async modern apps       |
| ES2022 | recommended modern apps |
```

## 2. module

VERY IMPORTANT.

Controls module system.

```
"module": "NodeNext"
```

### Common Module Systems

```
| Module   | Used In         |
| -------- | --------------- |
| CommonJS | old Node.js     |
| ESNext   | modern frontend |
| NodeNext | modern Node.js  |
| AMD      | old systems     |
```

### CommonJS

Uses:
```
const fs = require("fs");

module.exports = {}
```

### ES Modules

Uses:
```
import fs from "fs";

export default {}
```

Modern apps use ES Modules.


### Recommended

For Node.js:    
```
"module": "NodeNext"
```

For React/Vite:
```
"module": "ESNext"
```

## 3. rootDir
```
"rootDir": "./src"
```

Where TS source files exist.


## 4. outDir
```
"outDir": "./dist"
```

Compiled JS output folder.

Example:  src/index.ts

becomes:  dist/index.js

## 5. strict

MOST IMPORTANT OPTION.
```
"strict": true
```
Enables:
- strict null checks
- safer typing
- better reliability

Professionals ALWAYS enable this.


## 6. noImplicitAny
```
"noImplicitAny": true
```

Bad:
```
function add(a, b) {
  return a + b;
}
```

TS cannot infer properly.

Good:
```
function add(a: number, b: number) {
  return a + b;
}
```

## 7. allowJs

Allows JS + TS together.

```
"allowJs": true
```

Useful during migration.


## 8. checkJs

Type checks JS files too.
```
"checkJs": true
```

## 9. moduleResolution

Controls how imports work.
```
"moduleResolution": "NodeNext"
```

Usually matches module.

## 10. jsx

For React
```
"jsx": "react-jsx"
```

Needed for TSX files.


# PART 4 — Professional Project Structure

## Node.js Backend Structure
```
project/
│
├── src/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── types/
│   └── index.ts
│
├── dist/
├── package.json
├── tsconfig.json
└── .gitignore
```

## React Structure
```
src/
├── components/
├── hooks/
├── pages/
├── services/
├── types/
├── utils/
└── main.tsx
```

## PART 5 — Running TypeScript

## Compile
```
npx tsc
```

Generates JS.

---

## Watch Mode
```
npx tsc --watch
```

Auto recompiles.

---

## Run with Node

```
node dist/index.js
```

---

## Development Setup (Professional)
Install:

```
npm install -D ts-node-dev
```

Package.json:
```
{
  "scripts": {
    "dev": "ts-node-dev src/index.ts"
  }
}
```

Run:
```
npm run dev
```

Hot reloads TS backend.

---

## Type Vs Interface
The core difference is that interface is strictly for defining object shapes and can be extended, while type is a flexible alias for any kind of data (objects, primitives, unions, tuples).

### 1. Extension Mechanics (How they merge)
- interface uses extends: It uses object-oriented syntax to inherit properties.

- type uses Intersections (&): It combines types together using the bitwise AND symbol.

```
// Interface extension
interface Animal { name: string; }
interface Bear extends Animal { honey: boolean; }

// Type extension
type AnimalType = { name: string; };
type BearType = AnimalType & { honey: boolean; };
```

### 2. Declaration Merging (The biggest unique feature)
- interface can be declared twice: If you define two interfaces with the same name, TypeScript automatically merges their properties together.

- type cannot be duplicated: If you try to declare the same type name twice, TypeScript throws a compile error.

```
// This works perfectly with interfaces
interface Window { title: string; }
interface Window { id: number; } 
// Window now has both 'title' and 'id'

// This fails with types
type User = { name: string; };
type User = { id: number; }; // ❌ Error: Duplicate identifier 'User'
```

### 3. Scope of Capability
- interface is locked to objects: It can only describe objects, classes, or functions.

- type can describe anything: It can rename primitives, define unions (this OR that), tuples, and mapped types.

```
// Interfaces CANNOT do these:
type ID = string | number;               // Union type
type Point = [number, number];           // Tuple
type Status = "success" | "error" | "idle"; // Literal union
```

## Generics
Generics are variables for types. They allow you to write reusable, flexible code that works with multiple data types while still maintaining strict type safety.

### The problem generics solve
Imagine you want a function that takes a value and returns an array containing that value. Without generics, you have two bad options:

1. Duplicate the code for every type (e.g., makeStringArray, makeNumberArray)

2. Use any, which completely disables TypeScript's safety features:

```
function makeArrayWithAny(item: any): any[] {
  return [item];
}

const arr = makeArrayWithAny("hello"); 
// TypeScript thinks 'arr' is any[], so it won't stop you from doing this:
arr[0].toUpperCase(); 

const numArr = makeArrayWithAny(42);
numArr[0].toUpperCase(); // ❌ Crash! Numbers don't have toUpperCase(), but TS allowed it.
```

### The Solution: Using a Generic (<T>)
Instead of locking the type down or using any, you use a placeholder variable, usually called T (short for Type). You place it inside angle brackets < >.

```
function makeArray<T>(item: T): T[] {
  return [item];
}

// 1. Explicitly passing the type
const stringArray = makeArray<string>("hello"); // Type is string[]

// 2. TypeScript automatically infers the type (Most common)
const numArray = makeArray(42); // TypeScript automatically knows this is number[]

numArray[0].toUpperCase(); // ❌ TypeScript catches this error immediately before your code runs!
```

### Where to Use Generics
Generics are not just for functions. They are used everywhere in TypeScript.

#### 1. In Interfaces and Types
You can make your data structures flexible.

```
interface ApiResponse<DataSlot> {
  status: number;
  errors: string[];
  data: DataSlot; // This can change depending on the API call
}

// Usage for a User response
type UserResponse = ApiResponse<{ name: string; age: number }>;

// Usage for a Product response
type ProductResponse = ApiResponse<{ title: string; price: number }>;
```

#### 2. Constraints (Limiting the Generic)
Sometimes T is too flexible. You can use the extends keyword to force the generic to have certain properties.

```
interface HasLength {
  length: number;
}

// T can be anything, as long as it has a .length property (like strings or arrays)
function logLength<T extends HasLength>(item: T): void {
  console.log(item.length);
}

logLength("hello"); // ✅ Works (strings have length)
logLength([1, 2]);  // ✅ Works (arrays have length)
logLength(123);     // ❌ Error: Numbers do not have a length property
```


## typescript with react
create react ts project

react ts config
usually already configured

### React Component
```
type Props = {
  name: string;
};

function UserCard({ name }: Props) {
  return <h1>{name}</h1>;
}
```

### useState Types
```
const [count, setCount] = useState<number>(0);
```

### Event Types
```
function handleClick(
  e: React.MouseEvent<HTMLButtonElement>
) {
  console.log(e);
}
```

### Form Input Type
```
function handleChange(
  e: React.ChangeEvent<HTMLInputElement>
) {
  console.log(e.target.value);
}
```


## Utility Types
### partial

```
type User = {
  name: string;
  age: number;
};

type PartialUser = Partial<User>;
```
Everything optional.


## Enums

Usually avoid enums nowadays.

Prefer union literals.

Instead of:
```
enum Role {
  ADMIN,
  USER
}
```

Prefer:
```
type Role = "admin" | "user";
```
Cleaner JS output.


## Common Professional Settings
### Strict Professional Config

```
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true
  }
}
```

## Path Aliases

This is one of the most useful professional TypeScript features.

Without path aliases, imports become ugly.

```
import Button from "../../../../components/Button";
```

Problem:

- hard to read
- easy to break
- painful in large projects
- difficult when moving files

So we create:

## Alias

Alias means:
-  a shortcut name for a path

Like: @ = src folder

Then: import Button from "@/components/Button";

Much cleaner

## Real Folder Structure
```
project/
│
├── src/
│   ├── components/
│   │   └── Button.ts
│   │
│   ├── pages/
│   │   └── Home.ts
│   │
│   └── utils/
```

Suppose inside Home.ts:

Without alias: import Button from "../components/Button";

But imagine deeply nested folders:
```
import Button from "../../../../components/Button";
```
this becomes horrible


## How Alias Works Internally

TypeScript normally resolves imports like:
```
../
./
```

But with aliases, we tell TypeScript:
When you see @/
it means src/

### Configuration

Inside: tsconfig.json

Add:
```
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

### Understanding This Carefully

## baseUrl
```
"baseUrl": "."
```

Means:
 - start path resolution from project root

The dot means: current project directory

---

## paths
```
"paths": {
  "@/*": ["src/*"]
}
```

Means:
```
@/something
=
src/something
```

Example

Import: import Button from "@/components/Button";

TS converts mentally into: import Button from "src/components/Button";


## Common Professional Aliases
React/Vite
```
{
  "paths": {
    "@/*": ["src/*"]
  }
}
```

Backend Example
```
{
  "paths": {
    "@controllers/*": ["src/controllers/*"],
    "@services/*": ["src/services/*"],
    "@utils/*": ["src/utils/*"]
  }
}
```

Usage:

import authService from "@services/authService";


TypeScript only understands aliases during development.

Node.js DOES NOT automatically understand them.

So in backend apps:

You may need tools like:
- tsconfig-paths
- tsx
- bundlers


## Declaration Files (.d.ts)

### The Core Problem

TypeScript needs to know:
- function shapes
- parameter types
- return types
- object structures

But many libraries are written in JavaScript.

Example:
```
npm install express
```

Express is mostly JS.

JS has NO types.

So TypeScript asks:

"How do I know what express provides?"

Answer:

Declaration files


### What is a Declaration File?
File ending with:

.d.ts

Example:

index.d.ts

These files contain:
# ONLY TYPE INFORMATION

No actual logic.

## Think of It Like Documentation for TypeScript

Example:

Real JS library:
```
function add(a, b) {
  return a + b;
}
```

Declaration file:
```
declare function add(a: number, b: number): number;
```

This teaches TypeScript:

- parameters are numbers
- return is number

Important

.d.ts files DO NOT RUN.

They only help TypeScript understand code.


Real Example — Express

You write:

@types/express

## Installing Type Definitions
```
npm install -D @types/express
```

Now TS understands Express.


## Why @types Exists

Because many JS libraries were created BEFORE TypeScript became popular.

So community created type definitions separately.

---

## Common @types Packages
```
@types/node
@types/react
@types/express
@types/ws
```

## Without Declaration Files

TS sees: any

No autocomplete.
No safety.

## With Declaration Files

You get:

autocomplete
parameter hints
error checking
intelligent suggestions


## Simple Custom Declaration Example

Suppose you import:

import config from "./config.json";

TS may complain.

You can create:

global.d.ts
```
declare module "*.json" {
  const value: any;
  export default value;
}
```

This tells TS:

Any .json import is valid


Suppose library has NO types.

You can manually declare.

Example:
```
declare module "my-library" {
  export function hello(name: string): void;
}
```
Now TS understands that library.

Important Keyword — declare

This means:

"This thing exists somewhere else."

You are NOT implementing it.

You are only describing it.

Declaration files are:

"Type blueprints for JavaScript code"

They help TS understand external code.


## Utility Types
Utility types help transform existing types.

Instead of rewriting types repeatedly.

The Problem

Suppose:
```
type User = {
  name: string;
  age: number;
  email: string;
};
```

Now imagine:

- update form
- partial API update
- preview card
- admin version

You DON'T want to rewrite types again and again.

So TS gives utility types.

### 1. Partial<T>

Makes ALL properties optional.

Normal Type
```
type User = {
  name: string;
  age: number;
};
```

Normally:
```
const user: User = {
  name: "Viku"
};
```
ERROR:

age missing

Using Partial
```
type PartialUser = Partial<User>;
```

Equivalent to:
```
type PartialUser = {
  name?: string;
  age?: number;
};
```

Now:
```
const user: PartialUser = {
  name: "Viku"
};
```
Works.


Update API:
```
function updateUser(data: Partial<User>) {

}
```
User may update:

- only name
- only age
- only email


Partial means:
"make everything optional"

### 2. Required<T>

Opposite of Partial.

Makes all fields required.

Example
```
type User = {
  name?: string;
  age?: number;
};
```
Now:
```
type FullUser = Required<User>;
```

Becomes:
```
{
  name: string;
  age: number;
}
```

Required means:

"make everything mandatory"

### 3. Pick<T, K>

Pick only certain properties.

Example
```
type User = {
  name: string;
  age: number;
  email: string;
};
```

Now:
```
type UserPreview = Pick<User, "name" | "email">;
```

Result:
```
{
  name: string;
  email: string;
}
```


Frontend card:

You only need:

- name
- image
- id

Not full database object.

Pick means:

"select only these fields"

### 4. Omit<T, K>

Opposite of Pick.

Removes fields.

Example
```
type UserWithoutPassword =
  Omit<User, "password">;
  ```
Real Usage

Never send password to frontend.

Omit means:

"remove these fields"

### 5. Record<K, T>

Creates object types dynamically.

Example
```
type Users = Record<string, number>;
```

Equivalent to:
```
{
  [key: string]: number;
}
```

Example Usage
```
const scores: Record<string, number> = {
  viku: 100,
  rahul: 90
};
```
Real World Usage

Dictionaries/maps.

### 6. Readonly<T>

Prevents modification.

Example
```
type User = {
  name: string;
};

type ReadonlyUser = Readonly<User>;
```

Equivalent:
```
{
  readonly name: string;
}
```

Now:
```
user.name = "new";
```

ERROR.

Real Usage

Immutable state.

Utility Types Save HUGE Time

Without utility types:

You constantly rewrite types.

With them:

You transform types instantly.

Real Professional Example

Backend:
```
type User = {
  id: string;
  name: string;
  password: string;
  email: string;
};
```

Frontend response:
```
type SafeUser =
  Omit<User, "password">;
```

Update API:
```
type UpdateUser =
  Partial<SafeUser>;
```

Admin preview:
```
type UserPreview =
  Pick<User, "id" | "name">;
```

See the power?

One base type.
Many transformed versions.
