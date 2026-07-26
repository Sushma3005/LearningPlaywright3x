// Rule of thumb
// == -> loose equality (does type coercion, surprising)
// === -> strict equality (no coercion, what you usually want)

console.log(" - Confusing Comparisions in JS");

// ------------- 2. null and undefined --------------------

console.log(null == undefined); // true
console.log(null === undefined); // false

console.log(null == 0); // false -> null only == undefined /null
console.log(null >= 0); // true ->= coerces null to 0 
console.log(null > 0); // false
console.log(null == 0); // false - but null >= 0 is true