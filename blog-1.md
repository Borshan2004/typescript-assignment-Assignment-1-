How TypeScript Generics Build Truly Reusable Code

Intoduction:

When building a large application, we often run into a common dilemma: we want our code to be flexible enough to handle different types of data, but you don't want to lose the safety of strict typing. Using any might seem like an easy fix, but it's a shortcut that leads to bugs that are hard to track down.Generics are the professional solution to this problem. They allow you to define "templates" for your interfaces, types, and functions. Instead of locking a component into one specific data structure, you use a placeholder that gets filled in when the code is actually used.


1.Dynamic Interfaces:

In a real-world project, we might have a standard object structure—like a Developer profile—but the specific details (like what gadgets they own) vary from person to person. Instead of creating five different interfaces, we can use Generics to pass in those details dynamically.

Code:

```
interface Developer<T, X = null>{
    name: string;
    salary: number;
    device: {
        brand: string;
        model: string;
        releasedYear: string;
    };
    smartWatch: T;
    bike?: X;
}


interface LocalWatch {
    heartrate: number;
    stopwatch: boolean;
}

const PoorDeveloper: Developer<LocalWatch> = {
    name: "Borshan",
    salary: 1000,
    device: { brand: "Xiaomi", model: "Redmi Note 10 Pro", releasedYear: "2021" },
    smartWatch: { heartrate: 80, stopwatch: true }
};

interface InternationalWatch {
    heartrate: number;
    stopwatch: boolean;
    gps: boolean;
    compass: boolean;
}

interface Honda {
    model: string;
    year: string;
}

const RichDeveloper: Developer<InternationalWatch, Honda> = {
    name: "Borshan Sabbir",
    salary: 1000,
    device: { brand: "Apple", model: "Apple Watch Series 6", releasedYear: "2021" },
    smartWatch: { heartrate: 80, stopwatch: true, gps: true, compass: true },
    bike: { model: "Honda CBR", year: "2020" }
};
```


2.Reusable Functions:

Generics are especially powerful in functions. They allow the function to capture the type of the argument passed into it. This means the return value is automatically typed correctly without  manually define it every time.


Code:

```
const createArraywithGeneric = <T>(value: T) => {
    return [value];
}

const res1 = createArraywithGeneric(20);       
const res2 = createArraywithGeneric("Hello");   


const createTuplewithGeneric = <X, Y>(parms1: X, parms2: Y) => {
    return [parms1, parms2];
}

const res3 = createTuplewithGeneric("Borshan", 22);
const res4 = createTuplewithGeneric("hello", { name: "Borshan", age: 22 });

```

3.Clean Type Aliases:

Generics aren't just for logic; they are great for keeping type definitions clean. We can create generic aliases for arrays and tuples to make our code more readable across a large project.


Code:

```
type GenericArray<T> = Array<T>;

const friends: GenericArray<string> = ['Borshan', 'Sabbir', 'Shawon'];
const rollnumbers: GenericArray<number> = [1, 2, 3, 4, 5];

type GenericTuple<X, Y> = [X, Y];

const coordinates: GenericTuple<number, number> = [10, 20];
const user: GenericTuple<string, number> = ['Borshan', 22];

```

Conclusion:

Generics are about working smarter, not harder. Instead of writing the same logic over and over for different data types, we can build one flexible template that works for everything.Whether we are creating a list of names or a complex profile for a developer, Generics make sure our code stays organized and safe from bugs. It’s the best way to keep a large TypeScript project clean, easy to manage, and—most importantly—reusable.
