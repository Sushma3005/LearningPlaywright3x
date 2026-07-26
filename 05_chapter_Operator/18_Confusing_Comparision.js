// Rule of thumb
// == -> loose equality (does type coercion, surprising)
// === -> strict equality (no coercion, what you usually want)

console.log("" == 0); //true
console.log(" " === 0); //false

console.log("0" == 0); //true
console.log("0" === 0); //false 

console.log(" " == "0"); // false -> we have one char here 

// "0" - 1 char in " " 
console.log("" === "0");

