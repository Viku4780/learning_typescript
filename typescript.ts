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