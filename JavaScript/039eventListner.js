/*
==================== Event Listeners ====================

What is an Event?
-----------------
An event is an action that happens in the browser.

Examples:
- Mouse click
- Key press
- Mouse hover
- Form submission
- Input change
- Page loading

What is an Event Listener?
--------------------------
An event listener waits for a specific event to occur
and then executes a function (callback).

Syntax:
--------
element.addEventListener("event", callbackFunction);

General Form:
-------------
element.addEventListener("click", function() {
    // code to execute
});

OR

function greet() {
    console.log("Hello!");
}

element.addEventListener("click", greet);

How it works:
-------------
1. Find the element.
2. Attach an event listener.
3. Browser waits for the event.
4. Event occurs.
5. Callback function executes.

Flow:
------
Element
   ↓
Event Listener Attached
   ↓
User Action (click, keypress, etc.)
   ↓
Callback Function Executes

Common Events:
--------------
"click"      -> User clicks an element
"dblclick"   -> Double click
"mouseover"  -> Mouse enters element
"mouseout"   -> Mouse leaves element
"keydown"    -> Key is pressed
"keyup"      -> Key is released
"input"      -> Input value changes
"change"     -> Value changes and loses focus
"submit"     -> Form submission
"load"       -> Page finishes loading







=========================================================
Example 1: Button Click
=========================================================

HTML:
<button id="btn">Click Me</button>

JS:
const btn = document.getElementById("btn");

btn.addEventListener("click", function() {
    console.log("Button clicked!");
});

=========================================================
Example 2: Change Text
=========================================================

HTML:
<h1 id="title">Hello</h1>
<button id="btn">Change</button>

JS:
const title = document.getElementById("title");
const btn = document.getElementById("btn");

btn.addEventListener("click", function() {
    title.textContent = "Welcome!";
});

=========================================================
Example 3: Input Event
=========================================================

HTML:
<input id="name">

JS:
const input = document.getElementById("name");

input.addEventListener("input", function() {
    console.log(input.value);
});

Every time the user types,
the current value is printed.

=========================================================
Example 4: Keyboard Event
=========================================================

document.addEventListener("keydown", function(event) {
    console.log(event.key);
});

If user presses A:
Output -> a

If user presses Enter:
Output -> Enter

=========================================================
The event Object
=========================================================

Every callback receives an event object.

button.addEventListener("click", function(event) {
    console.log(event);
});

Useful properties:
event.target -> Element that triggered the event
event.type   -> Type of event
event.key    -> Key pressed (keyboard events)

=========================================================







Remember:
---------------------------------------------------------
addEventListener(event, callback)

event    -> What to listen for.
callback -> What to do when it happens.

Think:
"I am listening for THIS event,
and when it happens, run THIS function."
=========================================================
*/



// Find element
const btn = document.getElementById("btn");

// Listen
btn.addEventListener("click", function () {
    // Action
    console.log("Clicked!");
});

