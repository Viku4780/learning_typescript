const x: number = 3;

// Type system 

// 1. Primitive Types
const name: string = "Vikrant";
const age : number = 25;
const isAdmin: boolean = true;

// 2. Arrays
const nums: number[] = [1,2,3];

// alternative: 
const nums2: Array<number> = [1,2,3];

// 3. Objects
const user: {
    name: string;
    age: number;
} = {
    name: "Viku",
    age: 25
}

// 4. Type Alias
// Professional approach:
type User = {
    name: string;
    age: number;
};

// Usage:
const user2: User = {
    name: "Viku",
    age: 25
}

// 5. interface
interface User2 {
    name: string;
    age: number;
}


// Optional Properties
type User3 = {
  name: string;
  age?: number;
};

// Union Types
let id: string | number;

// Literal Types
type Role = "admin" | "user";


// function  types
function add(a: number, b:number): number{
    return a+b;
}

// void
function log(): void {
  console.log("hello");
}

// Never
function throwError(): never {
    throw new Error();
}
// Means : function never finishes normally


// type inferance
// TS can infer types
const age2 = 20;
// TS knows: number
// No need:
// const age2: number = 20; 


// Any vs unknown
// any (Dangerous)
let data: any;
// TS disables TS safety
// Avoid whenever possible

// unknown(safe)
let data1: unknown;
// must check before usage
if(typeof data1 === "string"){
    console.log(data.toUpperCase());
}


// generic
// without generic
function identity(value: any) {
  return value;
}
// bad

// with generic
function identity1<T>(value: T): T {
  return value;
}

// usage:
identity<string>("hello");
identity1<number>(10);

// Generic Arrays
type ApiResponse<T> = {
  success: boolean;
  data: T;
};
// Usage:
type User = {
  name: string;
};

const response: ApiResponse<User> = {
  success: true,
  data: {
    name: "Viku"
  }
};


// async typescript
// promise types
async function getUser(): Promise<string> {
  return "Viku";
}

// Fetch Example
type User = {
  id: number;
  name: string;
};

async function fetchUser(): Promise<User> {
  const res = await fetch("/api/user");

  return res.json();
}