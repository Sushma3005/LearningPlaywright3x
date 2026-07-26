# JavaScript Keywords — Complete Reference

## What is a Keyword?

A **keyword** is a reserved word in JavaScript that has a predefined meaning to the language. Keywords **cannot** be used as variable names, function names, or identifiers — they're part of the language's syntax itself.

---

## 1. Control Flow Keywords

| Keyword | Purpose | Example |
|---|---|---|
| `if` | Execute block if condition is true | `if (x > 5) { ... }` |
| `else` | Fallback when `if` condition fails | `if (x) { ... } else { ... }` |
| `switch` | Multi-branch conditional | `switch (val) { case 1: ... }` |
| `case` | A branch inside `switch` | `case 'red':` |
| `break` | Exit a loop or switch | `break;` |
| `default` | Fallback case in `switch` | `default: ...` |
| `continue` | Skip to next loop iteration | `continue;` |

---

## 2. Variable Declaration

| Keyword | Scope | Hoisted? | Reassignable? | Redeclarable? |
|---|---|---|---|---|
| `var` | Function-scoped | Yes (`undefined`) | Yes | Yes |
| `let` | Block-scoped | Yes (TDZ*) | Yes | No |
| `const` | Block-scoped | Yes (TDZ*) | No | No |

> \* **TDZ** = Temporal Dead Zone — variable exists but cannot be accessed before declaration.

```js
var a = 1;      // function scope
let b = 2;      // block scope, can reassign
const c = 3;    // block scope, cannot reassign
```

---

## 3. Looping & Iteration

| Keyword | Category | Used With | What It Does |
|---|---|---|---|
| `for` | Loop | counters, arrays | Runs block a set number of times |
| `while` | Loop | conditions | Runs while condition is true |
| `do` | Loop | conditions with `while` | Runs at least once, then checks condition |
| `in` | Iteration | `for...in` | Iterates over **enumerable property keys** (strings) |
| `of` | Iteration | `for...of` | Iterates over **iterable values** (arrays, strings, Map, Set) |

```js
for (let i = 0; i < 3; i++) {}       // classic for
for (let key in obj) {}               // for...in (keys)
for (let val of arr) {}               // for...of (values)
while (x < 10) {}                     // while
do { ... } while (x < 10)            // do-while (runs at least once)
```

---

## 4. Functions & Classes

| Keyword | Category | Purpose |
|---|---|---|
| `function` | Declaration | Define a function |
| `return` | Function | Exit function and optionally send a value back |
| `class` | OOP | Define a class |
| `extends` | OOP | Inherit from another class |
| `super` | OOP | Access parent class constructor or methods |
| `new` | OOP | Create an instance of a class / constructor |
| `this` | Context | Refer to the current execution context (object) |
| `static` | OOP | Define a static method/property (on class itself) |
| `get` | OOP | Define a getter |
| `set` | OOP | Define a setter |
| `yield` | Generator | Pause/resume a generator function |
| `async` | Async | Mark a function as asynchronous |
| `await` | Async | Wait for a Promise to resolve (inside `async`) |

```js
class Animal {
  constructor(name) { this.name = name; }
  speak() { return this.name; }
  static info() { return 'I am an animal'; }
}

class Dog extends Animal {
  get sound() { return 'woof'; }
  set sound(s) { /* custom setter logic */ }
}

async function fetchData() {
  let res = await fetch(url);
  return res.json();
}
```

---

## 5. Error Handling

| Keyword | Purpose | Example |
|---|---|---|
| `try` | Wrap code that may throw | `try { riskyOp() }` |
| `catch` | Handle the error | `catch (err) { console.log(err) }` |
| `finally` | Always runs (success or error) | `finally { cleanup() }` |
| `throw` | Manually throw an error | `throw new Error('fail')` |

**Execution flow:** try → (if error) catch → finally (always)

---

## 6. Module System (ES Modules)

| Keyword | Purpose | Example |
|---|---|---|
| `import` | Bring in exports from another module | `import { foo } from './mod.js'` |
| `export` | Expose values from a module | `export const x = 1` |
| `from` | Specify module path in `import` | `import x from './mod.js'` |
| `as` | Rename during import/export | `import { x as y }` |
| `default` | Mark a single default export | `export default class { ... }` |

---

## 7. Operators (Keyword-style)

| Keyword | Type | What It Does |
|---|---|---|
| `typeof` | Unary | Returns type as a string (`"number"`, `"string"`, etc.) |
| `instanceof` | Binary | Checks if object is instance of a constructor |
| `void` | Unary | Evaluates expression and returns `undefined` |
| `delete` | Unary | Removes a property from an object |

```js
typeof 42              // "number"
[] instanceof Array    // true
void (0)               // undefined
delete obj.prop        // true (removes the property)
```

---

## 8. Special Values (Reserved Words)

These look like keywords but are actually **predefined global values**:

| Word | Type | Meaning |
|---|---|---|
| `null` | object | Intentional absence of value |
| `undefined` | undefined | Variable declared but not assigned |
| `true` / `false` | boolean | Boolean literals |
| `NaN` | number | "Not a Number" (invalid number result) |
| `Infinity` | number | Mathematical infinity |

---

## 9. Misc / Rarely Used

| Keyword | Purpose | Notes |
|---|---|---|
| `debugger` | Invokes debugger breakpoint | `debugger;` — pauses if DevTools is open |
| `with` | Extend scope chain | **Deprecated / forbidden in strict mode** |
| `enum` | Reserved for future use | Not yet used in the language |

---

## 10. Reserved for Future (Strict Mode)

These cannot be used as identifiers in strict mode:

`implements` · `interface` · `package` · `private` · `protected` · `public`

---

## Summary: Complete Keyword List

### Cannot be used as identifiers (fully reserved)

```
await     break     case       catch      class      const
continue  debugger  default    delete     do         else
enum      export    extends    finally    for        function
if        import    in         instanceof let        new
of        return    super      switch     this       throw
try       typeof    var        void       while      with
yield
```

### Cannot be used in strict mode as identifiers

```
implements  interface  let*      package
private     protected  public    static*
```
> \* `let` and `static` are fully reserved in modern JS, listed twice for clarity — they originally belonged to the future-reserved set.

### Special identifiers (not reserved — but avoid using as variable names)

```
Infinity   NaN   undefined   null   true   false
```
> These can technically be shadowed (except `null`/`true`/`false` which are literals), but doing so is terrible practice.
