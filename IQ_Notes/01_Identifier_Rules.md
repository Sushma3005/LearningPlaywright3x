# JavaScript Identifier Rules

## What is an Identifier?

An **identifier** is the name you give to variables, functions, classes, object properties, or labels. It's how you refer to things in your code.

```js
let myVariable = 10;       // myVariable is an identifier
function sayHello() {}     // sayHello is an identifier
class UserAccount {}       // UserAccount is an identifier
```

---

## The Rules

| # | Rule | Valid ✅ | Invalid ❌ |
|---|---|---|---|
| 1 | **Must start with a letter, `_`, or `$`** | `name`, `_count`, `$price` | `1name` (starts with digit) |
| 2 | **Can contain letters, digits, `_`, or `$`** | `user2`, `my_var`, `data$` | `my-var` (hyphen not allowed) |
| 3 | **Cannot be a reserved keyword** | `firstName` | `let` (keyword), `class` (keyword) |
| 4 | **Case-sensitive** | `age` and `Age` are **different** | — |
| 5 | **Unicode letters are allowed** | `nombre`, `π`, `你好` | — |

---

## Valid Characters in Detail

| Category | Characters |
|---|---|
| Starting characters | `A–Z`, `a–z`, `_` (underscore), `$` (dollar), Unicode letters (`π`, `é`, `ñ`, etc.) |
| Subsequent characters | Everything above **plus** digits `0–9` |

---

## Keywords You Cannot Use

Identifiers cannot be any of these **reserved keywords**:

```
await     break     case       catch      class      const
continue  debugger  default    delete     do         else
enum      export    extends    finally    for        function
if        import    in         instanceof let        new
of        return    super      switch     this       throw
try       typeof    var        void       while      with
yield
```

> Also forbidden in **strict mode**: `implements`, `interface`, `package`, `private`, `protected`, `public`

---

## Special Identifiers (Not Reserved — But Avoid)

These are built-in globals, not keywords. You *can* use them as identifiers, but **don't** — it overrides the built-in value:

```js
let undefined = 5;   // legal but terrible — shadows the real undefined
let NaN = 'abc';     // also legal, also terrible
```

Full list: `Infinity` · `NaN` · `undefined` · `null` · `true` · `false`

> `null`, `true`, and `false` are **literals**, not identifiers — you literally cannot use them as variable names.

---

## Quick Reference Table

| Criteria | Rule |
|---|---|
| First character | Letter, `_`, or `$` |
| Rest of characters | Letter, digit, `_`, or `$` |
| Case sensitive? | Yes — `Name` ≠ `name` |
| Unicode allowed? | Yes |
| Can I use keywords? | No |
| Maximum length? | No limit |
| Example 1 | `_myVar` ✅ |
| Example 2 | `$data2` ✅ |
| Example 3 | `1stPlace` ❌ |
| Example 4 | `my-var` ❌ |
| Example 5 | `function` ❌ (keyword) |

---

## Naming Conventions (Best Practices)

| Convention | When To Use | Examples |
|---|---|---|
| **camelCase** | Variables, functions | `userName`, `getData()` |
| **PascalCase** | Classes, constructors | `UserProfile`, `HttpClient` |
| **UPPER_SNAKE_CASE** | Constants (true constants) | `MAX_SIZE`, `API_KEY` |
| **\_underscore prefix** | Private / internal (convention only) | `_privateVar`, `_helper()` |
| **$ prefix** | DOM / jQuery references | `$element`, `$root` |
