// promise = An object that manage asynchronous operations 
// new Promise( (resolve,reject) => { asynchronous task})

const promise = new Promise((resolve, reject) => {
    // asynchronous task

    if (success) {
        resolve("Success");
    } else {
        reject("Failed");
    }
});

// .then() → when promise succeeds
// .catch() → when promise fails
// .finally() → always runs


const p = new Promise((resolve, reject) => {
    let age = 15;

    if (age >= 18) {
        resolve("You can vote");
    } else {
        reject("You cannot vote");
    }
});

p.then((msg) => {
    console.log(msg);
})
.catch((err) => {
    console.log(err);
});



fetchData()
.then((data) => {
    console.log(data);
})
.catch((err) => {
    console.log(err);
})
.finally(() => {
    console.log("Execution completed");
});



// iife = imideately invoke function execution
// (function without name)();




/*

```
       ASYNC / AWAIT NOTES
```

===========================================

1. What is async/await?

---

async/await is syntax built on top of Promises.
It makes asynchronous code look like synchronous code.

Benefits:
✔ Easier to read
✔ Easier to debug
✔ Avoids Callback Hell
✔ Cleaner than .then() chaining

2. async Function

---

Adding 'async' before a function makes it always return a Promise.

Syntax:

async function myFunction() {
return value;
}

Example:

async function greet() {
return "Hello";
}

console.log(greet());

Output:
Promise { 'Hello' }

3. Getting the Returned Value

---

async function greet() {
return "Hello";
}

greet().then((msg) => {
console.log(msg);
});

Output:
Hello

4. await Keyword

---

await pauses the execution of an async
function until a Promise settles.

Syntax:

let result = await promise;

5. Example

function getData() {
return new Promise((resolve) => {
setTimeout(() => {
resolve("Data received");
}, 2000);
});
}

async function fetchData() {
let data = await getData();
console.log(data);
}

fetchData();

Output after 2 seconds:
Data received

6. Why use await?

---

Without await:

async function fetchData() {
let data = getData();
console.log(data);
}

Output:
Promise { <pending> }

Because getData() returns a Promise object.

With await:

async function fetchData() {
let data = await getData();
console.log(data);
}

Output:
Data received

await waits for the Promise to finish.

7. How await Works Internally

---

async function demo() {
let data = await promise;
console.log(data);
}

Execution Flow:

Start Function
|
v
await promise
|
|---- wait ----
|
Promise Resolved
|
v
Continue Execution

8. Multiple Awaits

async function doTasks() {
await task1();
await task2();
await task3();

```
console.log("Done");
```

}

Execution Order:

task1()
↓
task2()
↓
task3()
↓
Done

9. Error Handling (try...catch)

async function calculate() {
try {
let data = await somePromise();
console.log(data);
}
catch (err) {
console.log(err);
}
}

try:
Code that may fail.

catch:
Handles errors if Promise rejects.

10. Real Example

function walkDog() {
return new Promise((resolve) => {
setTimeout(() => {
console.log("You walk the dog 🐕");
resolve();
}, 1500);
});
}

function cleanKitchen() {
return new Promise((resolve) => {
setTimeout(() => {
console.log("You clean the kitchen 🧹");
resolve();
}, 2000);
});
}

function takeOutTrash() {
return new Promise((resolve) => {
setTimeout(() => {
console.log("You take out the trash 🗑️");
resolve();
}, 1000);
});
}

async function doChores() {
await walkDog();
await cleanKitchen();
await takeOutTrash();

```
console.log("You finished all the chores!");
```

}

doChores();

Output:

You walk the dog 🐕
You clean the kitchen 🧹
You take out the trash 🗑️
You finished all the chores!

11. Important Rules

---

✔ async functions always return a Promise.

✔ await can only be used inside an async function.

✔ await pauses only that async function,
not the entire JavaScript program.

✔ resolve() → Promise completed successfully.

✔ reject() → Promise failed.

✔ If resolve() or reject() is never called,
the Promise remains pending forever and
await keeps waiting.

---

async → makes a function return a Promise.
await → pauses execution until the Promise
resolves or rejects.
==================== */
