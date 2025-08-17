// === FALSY VALUES ===
console.log(Boolean(false)); // false
console.log(Boolean(0)); // false
console.log(Boolean(-0)); // false
console.log(Boolean(0n)); // false
console.log(Boolean("")); // false
console.log(Boolean(null)); // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN)); // false

// === TRUTHY VALUES ===
console.log(Boolean(1)); // true
console.log(Boolean(-1)); // true
console.log(Boolean(3.14)); // true
console.log(Boolean(Infinity)); // true
console.log(Boolean(-Infinity)); // true
console.log(Boolean("0")); // true
console.log(Boolean("false")); // true
console.log(Boolean(" ")); // true
console.log(Boolean("Hello")); // true
console.log(Boolean([])); // true
console.log(Boolean([0])); // true
console.log(Boolean({})); // true
console.log(Boolean({ a: 1 })); // true
console.log(Boolean(function () { })); // true
console.log(Boolean(new Date())); // true
console.log(Boolean(Symbol())); // true
console.log(Boolean(123n)); // true

// When using ==, JavaScript converts both sides to a Number before comparison.
console.log(false == '0');   // true   -> Number(false) = 0, Number('0') = 0
console.log(false === '0');  // false  -> Different types, no conversion

console.log(false == 0);     // true   -> Number(false) = 0
console.log(false === 0);    // false  -> Different types

// Empty array converts to Number: Number([].valueOf().toString()) = 0
console.log(false == []);    // true
console.log(false === []);   // false  -> Different object reference

// Empty object converts to NaN: Number({}.valueOf().toString()) = NaN
console.log(false == {});    // false
console.log(false === {});   // false

console.log(false == '');    // true   -> Number('') = 0
console.log(false === '');   // false
console.log(false == '1');   // false  -> Number('1') = 1
console.log(false === '1');  // false
console.log(false == 'p');   // false  -> Number('p') = NaN
console.log(false === 'p');  // false

console.log(false == undefined); // false
console.log(false === undefined); // false
console.log(false == null);       // false
console.log(false === null);      // false

// null and undefined comparison rules
console.log(undefined === undefined); // true
console.log(null === null);           // true
console.log(null == undefined);       // true   -> Special case in JS
console.log(null === undefined);      // false

console.log(0 == undefined); // false
console.log(0 == null);      // false

console.log(true == 1);      // true   -> Number(true) = 1
console.log(true === 1);     // false

// Addition converts booleans to numbers before comparison
console.log(true + true + true === 3);     // true   -> 1 + 1 + 1 = 3
console.log(false + false + false === 3);  // false  -> 0 + 0 + 0 = 0
console.log(false + false + false === 0);  // true
