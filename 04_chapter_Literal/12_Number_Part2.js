// ----------------------------------------------------
// 3. NUMERIC SEPARATORS (ES2021+)
// -----------------------------------------------------

let million = 1_000_000;
let binarySep = 0b10101_0001;
let hexSep = 0xFF_FF;

console.log("separator 1_000_000:", million); // 1000000
console.log("Separator 0b1010_0001:", binarySep); // 161
console.log("Separator 0xFF_FF:", hexSep);    // 65535

// -----------------------------------------------------
// 4. BIGINT - For arbitrarily large integers
// -----------------------------------------------------

let big = 12345645678905678912345678902345n;
let big2 = BigInt("123456789045678967895678");
let bigFromNum = BigInt(42);

console.log("BigInt literal:" , big);
console.log("BigInt from string:" , big2);
console.log("BigInt from number:" , bigFromNum);
console.log("typeof BigInt:" , typeof big); // "bigint"

// ------------------------------------------------
// 5. SPECIAL NUMERIC VALUES
// ------------------------------------------------

// Infinity
console.log("Infinity:" , infinity);
console.log("1 / 0:" , 1 / 0);     // infinity
console.log("-1 / 0:" , -1 / 0);   // -infinity
console.log("typwof Infinity:" , typeof Infinity); // "number"

// -Infinity
console.log("-Infinity:", -Infinity);

//NaN (Not a Number) - result of invalid math
console.log("NaN:" , NaN);          // NaN
console.log("0 / 0:" , 0 / 0);      // NaN 
console.log("'hello' * 2:" , "hello" * 2); //NaN
console.log("typeof NaN:" , typeof NaN);    //"number" (quirky)




