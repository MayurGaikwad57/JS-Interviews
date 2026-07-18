// Implement memoization for same input we will have same output

const cache = {};
n = 5;

function memoization(n) {
  if (cache[n] !== undefined) {
    console.log("FORM CSCHR");
    console.log(cache[n]);
  } else {
    console.log("Inital rhepsone witout cache");
    cache[n] = n * n;
    console.log(cache[n]);
  }
}

memoization(n);
memoization(n);

/*
===============================================================================
TOPIC: MEMOIZATION
===============================================================================

Definition:
- Memoization is an optimization technique.
- It caches the result of a function call.
- If the function is called again with the same input, the cached result is
  returned instead of recomputing.

Flow:
Input
   ↓
Check Cache
   ↓
Cache Hit ? -------- Yes ------> Return Cached Value
   │
   No
   │
Compute Result
   │
Store in Cache
   │
Return Result

Example:
cache = {}

square(5)
↓

cache = {
   "5": 25
}

Next Call:
square(5)
↓

cache["5"] -> 25
(No computation)

Important:
- Objects store key-value pairs.
- Key = Function Input
- Value = Computed Result
- Object internally stores:
  {
     "5": 25
  }

Interview Terms:
- Memoization
- Cache
- Cache Hit
- Cache Miss
- Lookup
- Compute
- Cached Result
- Key
- Value
- Cache Invalidation

Memoization Requirement:
- Only safe for PURE (deterministic) functions.
- Same Input -> Same Output.

===============================================================================
TOPIC: PURE FUNCTION
===============================================================================

Definition:
A Pure Function satisfies TWO RULES.

Rule 1:
- Same Input -> Same Output
- Deterministic
- Predictable

Rule 2:
- No Observable Side Effects
- Doesn't modify external state.
- Doesn't depend on external state.

Allowed:
- Can modify LOCAL variables.
- Local mutation is perfectly fine.

Example:

function sum(arr){
   let total = 0;

   for(const num of arr){
      total += num;   // Local mutation ✅
   }

   return total;
}

Not Allowed:
- Global variable modification
- DOM Manipulation
- API Calls
- Database Writes
- File Writes
- localStorage/sessionStorage
- Network Requests
- Mutating external objects
- console.log() (Technically a side effect)

Benefits:
- Easy Testing
- Easy Debugging
- Predictable
- Safe Memoization
- Easy Reuse

===============================================================================
TOPIC: IMPURE FUNCTION
===============================================================================

Definition:
An Impure Function breaks ONE or BOTH rules of a Pure Function.

Reasons:
- Has Side Effects
OR
- Doesn't always return same output for same input

Examples:
- Math.random()
- Date.now()
- fetch()
- console.log()
- Modifying Global Variables
- DOM Manipulation
- Database Writes
- Mutating External Objects

Important Nuance:
- A function can return the SAME output every time
  and STILL be IMPURE.

Example:

function greet(name){
   console.log(name);
}

Returns:
undefined

But...
console.log() is an observable side effect.

Therefore:
❌ Impure Function

===============================================================================
INTERVIEW KEYWORDS
===============================================================================

Pure Function
Impure Function
Deterministic
Predictable
Side Effect
Observable Side Effect
External State
Local State
Local Mutation
Global State
Mutation
Immutability
Memoization
Cache
Cache Hit
Cache Miss
Lookup
Deterministic Output
Referential Transparency

===============================================================================
30 SECOND INTERVIEW ANSWER
===============================================================================

Pure Function:
- Same input always produces same output.
- Has no observable side effects.
- Doesn't modify or depend on external state.
- Local variable mutation is allowed.

Impure Function:
- Breaks one or both purity rules.
- May have side effects.
- May depend on external state.
- May return different outputs for same input.

Memoization:
- Optimization technique.
- Caches function results.
- Returns cached value for repeated inputs.
- Works correctly only with pure/deterministic functions.
===============================================================================
*/
