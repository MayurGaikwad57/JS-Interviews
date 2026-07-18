// function incrementCounter() {
//   let x = 0;
//   return function incFun() {
//     x += 5;
//     console.log(x);
//   };
// }

// const val = incrementCounter();

// const run = incrementCounter();

// val();
// val();
// val();

// run();

// Implementing an counter function to explain how closiures in javascript owrks okay
/*  1) CLisures is when an outer funciton maintains an refernec to an inner functions variables or objects 
2) LExcial scope is an scope for that spepofc method or funcitons 
each  methpds has can carry its own lexical scope okay 
3) If the varable of value that fucntion is accessing is not preseent in its current scope then the funtion reaches its outer scope okay 
that is and checks there okay ; 

thsi is the basic concept 







*/

function incrementCounter() {
  let x = 0;
  return function addVar() {
    x += 5;
    console.log(x);
  };
}

const res = incrementCounter();
res();
res();
res();

/*
===============================================================================
JavaScript Interview Notes - Closures
===============================================================================

📌 Definition
- A closure is created when an inner function retains access to variables from
  its outer lexical scope even after the outer function has finished executing.

-------------------------------------------------------------------------------
Core Concepts
-------------------------------------------------------------------------------

1. Lexical Scope
- Variable lookup depends on where the function is defined, NOT where it is called.
- Lexical scope is determined at write time.

Keywords:
- Lexical Scope

-------------------------------------------------------------------------------

2. Scope Chain
- JavaScript resolves variables in the following order:

Current Scope
    ↓
Immediate Outer Scope
    ↓
Next Outer Scope
    ↓
Global Scope

Keywords:
- Scope Chain
- Identifier Resolution
- Variable Lookup

-------------------------------------------------------------------------------

3. Closure
- A Closure = Function + Lexical Environment
- The inner function remembers the variables from its outer scope.

Keywords:
- Closure
- Captured Variables
- Preserved State

-------------------------------------------------------------------------------

4. Lexical Environment
- Stores:
  - Local Variables
  - Function Declarations
  - Reference to Outer Scope

Example:
Lexical Environment
-------------------
x = 0
-------------------

Keywords:
- Lexical Environment
- Environment Record

-------------------------------------------------------------------------------

5. Execution Context
Contains:
- Local Variables
- this
- arguments
- Lexical Environment

After function execution:
✅ Execution Context is removed from the Call Stack.

Keywords:
- Execution Context

-------------------------------------------------------------------------------

6. Call Stack
Function Call  -> Push
Function Ends  -> Pop

IMPORTANT:
❌ Closures DO NOT keep the Execution Context alive.
✅ Closures keep the Lexical Environment alive.

Keywords:
- Call Stack
- Stack Frame

-------------------------------------------------------------------------------

7. Why does 'x' survive?

res
 ↓
addVar()
 ↓
Lexical Environment
 ↓
x

- The returned function still references the lexical environment.
- Therefore, x remains accessible.

-------------------------------------------------------------------------------

8. Garbage Collection
- JavaScript Garbage Collector uses Reachability.
- As long as the closure is reachable, memory cannot be reclaimed.

Global
 ↓
res
 ↓
Closure
 ↓
Lexical Environment
 ↓
x

Keywords:
- Garbage Collector (GC)
- Reachability

-------------------------------------------------------------------------------

9. Eligible for Garbage Collection

Example:

let res = incrementCounter();

res = null;

Now:

Global

res = null

No reference to Closure
        ↓
Lexical Environment becomes unreachable
        ↓
Eligible for Garbage Collection

Keywords:
- Eligible for Garbage Collection
- Unreachable Object

-------------------------------------------------------------------------------

10. State Preservation
Closures allow functions to:
- Preserve State
- Remember Previous Values
- Maintain Private Variables

Example Output:

5
10
15

'x' is NOT recreated.
The same variable is reused.

-------------------------------------------------------------------------------

Flow of Execution

incrementCounter()
        ↓
x = 0
        ↓
return addVar
        ↓
Execution Context Destroyed
        ↓
Lexical Environment Retained
        ↓
res()
        ↓
x = 5
        ↓
res()
        ↓
x = 10
        ↓
res()
        ↓
x = 15

-------------------------------------------------------------------------------
Interview Keywords
-------------------------------------------------------------------------------

- Lexical Scope
- Scope Chain
- Lexical Environment
- Closure
- Execution Context
- Call Stack
- Reference
- Captured Variable
- State Preservation
- Reachability
- Garbage Collector (GC)
- Eligible for Garbage Collection
- Function Object
- Variable Lifetime

-------------------------------------------------------------------------------
Frequently Asked Interview Questions
-------------------------------------------------------------------------------

Q. What is a Closure?

A:
A closure is a function that retains access to its outer lexical environment
even after the outer function has finished executing.

-------------------------------------------------------------------------------

Q. Why are Closures possible?

A:
Because JavaScript uses Lexical Scoping.

-------------------------------------------------------------------------------

Q. Why isn't x destroyed?

A:
The returned function still references the lexical environment containing x.
Since it is still reachable, the Garbage Collector cannot reclaim it.

-------------------------------------------------------------------------------

Q. Does a Closure keep the Execution Context alive?

A:
❌ No.

It keeps the Lexical Environment alive.

-------------------------------------------------------------------------------

Q. When will memory be freed?

A:
When there are no remaining references to the closure, the lexical environment
becomes unreachable and is eligible for Garbage Collection.

-------------------------------------------------------------------------------

Q. How are variables resolved?

Current Scope
    ↓
Immediate Outer Scope
    ↓
Next Outer Scope
    ↓
Global Scope

This process is called the Scope Chain (Identifier Resolution).

-------------------------------------------------------------------------------
30-Second Revision
-------------------------------------------------------------------------------

✅ JavaScript uses Lexical Scope.
✅ Variable lookup follows the Scope Chain.
✅ Closure = Function + Lexical Environment.
✅ Execution Context is destroyed after function execution.
✅ Lexical Environment survives if referenced by a closure.
✅ Closures preserve state across multiple function calls.
✅ Garbage Collector uses Reachability.
✅ Reachable objects cannot be garbage collected.
✅ Once no references remain, the Lexical Environment becomes eligible for Garbage Collection.

===============================================================================
*/
