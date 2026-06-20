/*
==================== DOM (Document Object Model) ====================

What is DOM?
-------------
The DOM is a tree-like representation of an HTML document.
The browser converts every HTML element into an object that
JavaScript can access and modify.

Example:
<body>
    <h1 id="title">Hello</h1>
    <button>Click</button>
</body>

DOM Tree:
document
 └── html
      └── body
           ├── h1
           └── button

Why do we need DOM?
-------------------
DOM allows JavaScript to:
1. Access HTML elements
2. Change content and styles
3. Handle user events (click, input, etc.)
4. Create or remove elements dynamically

Common DOM Methods:
-------------------
document.getElementById("id")
    -> Returns an element with the given id.

document.querySelector("selector")
    -> Returns the first matching element.

document.querySelectorAll("selector")
    -> Returns all matching elements.

document.getElementsByClassName("class")
    -> Returns elements with the given class.

document.getElementsByTagName("tag")
    -> Returns elements with the given tag.

Changing Content:
-----------------
element.textContent = "Hello";
element.innerHTML = "<h1>Hello</h1>";
element.value = "123";

Changing CSS:
-------------
element.style.color = "red";
element.style.backgroundColor = "black";

Event Handling:
---------------
element.onclick = function() { ... };

or

element.addEventListener("click", function() {
    ...
});

Example (Calculator):
---------------------
const display = document.getElementById("display");

display.value += "7";

Explanation:
1. document -> entire webpage
2. getElementById("display") -> finds input element
3. display becomes a reference to that input box
4. display.value reads or changes the text inside the input

Flow:
HTML -> Browser creates DOM -> JavaScript accesses DOM
     -> User clicks button -> JS updates DOM
     -> Browser shows updated page

Remember:
----------
JavaScript does NOT directly modify HTML files.
It modifies the DOM objects created by the browser.
====================================================================
*/

