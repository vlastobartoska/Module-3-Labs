

/* ============================================================
   EXERCISE 1
   What are the results of these expressions?
   ============================================================ */

console.log("--- Exercise 1 ---");

// "" + 1 + 0
// "" + 1 -> "1" (string concatenation), then "1" + 0 -> "10"
console.log("" + 1 + 0); // "10"

// "" - 1 + 0
// "-" forces numeric conversion: "" - 1 -> -1, then -1 + 0 -> -1
console.log("" - 1 + 0); // -1

// true + false
// booleans convert to numbers: true -> 1, false -> 0, so 1 + 0
console.log(true + false); // 1

// !true
console.log(!true); // false

// 6 / "3"
// "3" is converted to number 3, so 6 / 3
console.log(6 / "3"); // 2

// "2" * "3"
// both strings converted to numbers: 2 * 3
console.log("2" * "3"); // 6

// 4 + 5 + "px"
// 4 + 5 evaluated first (left to right, both numbers) = 9, then 9 + "px" -> "9px"
console.log(4 + 5 + "px"); // "9px"

// "$" + 4 + 5
// "$" + 4 -> "$4" (string concat), then "$4" + 5 -> "$45"
console.log("$" + 4 + 5); // "$45"

// "4" - 2
// "-" forces numeric: 4 - 2
console.log("4" - 2); // 2

// "4px" - 2
// "4px" cannot be fully converted to a number -> NaN, NaN - 2 = NaN
console.log("4px" - 2); // NaN

// " -9 " + 5
// "+" with a string forces string concatenation: " -9 " + "5" -> " -9 5"
console.log(" -9 " + 5); // " -9 5"

// " -9 " - 5
// "-" forces numeric conversion; whitespace is trimmed automatically -> -9 - 5
console.log(" -9 " - 5); // -14

// null + 1
// null converts to 0 in numeric context
console.log(null + 1); // 1

// undefined + 1
// undefined converts to NaN
console.log(undefined + 1); // NaN

// undefined == null
// loose equality: undefined and null are equal to each other (but nothing else)
console.log(undefined == null); // true

// undefined === null
// strict equality also checks type, and they are different types
console.log(undefined === null); // false

// " \t \n" - 2
// whitespace-only string converts to 0 in numeric context, so 0 - 2
console.log(" \t \n" - 2); // -2


/* ============================================================
   EXERCISE 2
   Which expressions give the wrong answer? Why? How to fix?
   ============================================================ */

console.log("\n--- Exercise 2 ---");

let three = "3";
let four = "4";
let thirty = "30";

let addition = three + four;       // "34"  -> WRONG if you wanted 7. "+" concatenates strings.
let multiplication = three * four; // 12    -> correct, "*" forces numeric conversion
let division = three / four;       // 0.75  -> correct, "/" forces numeric conversion
let subtraction = three - four;    // -1    -> correct, "-" forces numeric conversion
let lessThan1 = three < four;      // true -> "3" < "4" - looks right either way (numeric or lexicographic)
let lessThan2 = thirty < four;     // true -> WRONG if intent was numeric (30 is not less than 4)!

console.log({ addition, multiplication, division, subtraction, lessThan1, lessThan2 });

/*
Explanation:
- addition (three + four) is wrong if the intent was numeric addition.
  "+" is overloaded: if either operand is a string, it does string concatenation
  instead of numeric addition. So "3" + "4" becomes "34", not 7.
  Fix: convert to numbers first, e.g. Number(three) + Number(four), or use
  the unary plus operator: +three + +four, or parseInt/parseFloat.

- lessThan2 (thirty < four) is also wrong if comparing magnitudes numerically!
  Unlike *, /, and -, the "<" operator does NOT force numeric conversion when
  BOTH operands are strings - instead it does a lexicographic (character by
  character, like a dictionary) comparison. "30" < "4" compares the first
  character '3' vs '4', and since '3' comes before '4' in character code
  order, the result is true - even though 30 is numerically greater than 4.
  Fix: convert to numbers first, e.g. Number(thirty) < Number(four).

- The other operators (*, /, -) ARE overloaded only for numeric coercion with
  strings (there's no string "multiplication" etc.), so JS automatically
  converts those operands to numbers, giving the expected numeric results.
*/

let fixedAddition = Number(three) + Number(four); // 7
let fixedLessThan2 = Number(thirty) < Number(four); // false
console.log("Fixed addition:", fixedAddition);
console.log("Fixed lessThan2:", fixedLessThan2);


/* ============================================================
   EXERCISE 3
   Which console.log messages will print? Why?
   ============================================================ */

console.log("\n--- Exercise 3 ---");

if (0) console.log('#1 zero is true');          // does NOT print - 0 is falsy
if ("0") console.log('#2 zero is true');        // DOES print - non-empty strings are truthy (even "0")
if (null) console.log('null is true');          // does NOT print - null is falsy
if (-1) console.log('negative is true');        // DOES print - any non-zero number is truthy
if (1) console.log('positive is true');         // DOES print - any non-zero number is truthy

/*
Falsy values in JS: false, 0, -0, 0n, "", null, undefined, NaN
Everything else is truthy - including "0" (a non-empty string) and -1 (a non-zero number).
*/


/* ============================================================
   EXERCISE 4
   Rewrite using the ternary operator. What does += do?
   ============================================================ */

console.log("\n--- Exercise 4 ---");

let a = 2, b = 3;
let result = `${a} + ${b} is `;
result += (a + b < 10) ? 'less than 10' : 'greater than 10';
console.log(result);

/*
"+=" is the addition assignment operator. "x += y" is shorthand for "x = x + y".
When x is a string, this appends/concatenates y onto the end of x.
Here it appends either 'less than 10' or 'greater than 10' onto the existing
template string stored in `result`.
*/

// test with different values
function describeSum(a, b) {
  let result = `${a} + ${b} is `;
  result += (a + b < 10) ? 'less than 10' : 'greater than 10';
  return result;
}
console.log(describeSum(5, 1));  // 5 + 1 is less than 10
console.log(describeSum(8, 8));  // 8 + 8 is greater than 10


/* ============================================================
   EXERCISE 5
   Rewrite getGreeting as a) function expression, b) arrow function
   ============================================================ */

console.log("\n--- Exercise 5 ---");

// original
function getGreeting(name) {
  return 'Hello ' + name + '!';
}

// a) function expression
const getGreetingExpr = function (name) {
  return 'Hello ' + name + '!';
};

// b) arrow function
const getGreetingArrow = (name) => `Hello ${name}!`;

console.log(getGreeting('Vlasto'));
console.log(getGreetingExpr('Vlasto'));
console.log(getGreetingArrow('Vlasto'));


/* ============================================================
   EXERCISE 6
   a) Add lastName to inigo and use it in the greeting
   b) getCatchPhrase prints catch phrase if person has 6 fingers
   c) Rewrite getCatchPhrase using arrow function + ternary
   ============================================================ */

console.log("\n--- Exercise 6 ---");

const westley = {
  name: 'Westley',
  numFingers: 5
};

const rugen = {
  name: 'Count Rugen',
  numFingers: 6
};

const inigo = {
  firstName: 'Inigo',
  lastName: 'Montoya', // a) added lastName property
  greeting(person) {
    // a) included lastName in the greeting
    let greeting = `Hello ${person.name}, my name is ${this.firstName} ${this.lastName}. `;
    console.log(greeting + this.getCatchPhrase(person));
  },
  // c) rewritten as arrow function with a conditional/ternary operator
  // NOTE: arrow functions don't bind their own `this`, so inside an object
  // literal like this, `this` would NOT refer to `inigo`. That's fine here
  // because we don't use `this` inside getCatchPhrase - we only use the
  // `person` argument that's passed in.
  getCatchPhrase: (person) =>
    person.numFingers === 6
      ? "Hello. My name is Inigo Montoya. You killed my father. Prepare to die."
      : 'Nice to meet you.'
};

inigo.greeting(westley);
inigo.greeting(rugen);


/* ============================================================
   EXERCISE 7
   Make basketballGame methods chainable
   ============================================================ */

console.log("\n--- Exercise 7 ---");

const basketballGame = {
  score: 0,
  fouls: 0, // c) track fouls
  freeThrow() {
    this.score++;
    return this; // a) return `this` to allow chaining
  },
  basket() {
    this.score += 2;
    return this;
  },
  threePointer() {
    this.score += 3;
    return this;
  },
  foul() {
    // c) increment foul count, chainable
    this.fouls++;
    return this;
  },
  halfTime() {
    console.log(`Halftime score is ${this.score} (fouls: ${this.fouls})`);
    return this;
  },
  // b) full time final score method
  fullTime() {
    console.log(`Full time final score is ${this.score} (fouls: ${this.fouls})`);
    return this;
  }
};

// d) chaining all the method calls together
basketballGame
  .basket()
  .freeThrow()
  .freeThrow()
  .basket()
  .threePointer()
  .foul()
  .halfTime()
  .basket()
  .foul()
  .freeThrow()
  .fullTime();


/* ============================================================
   EXERCISE 8
   for...in loop to print object properties
   ============================================================ */

console.log("\n--- Exercise 8 ---");

function printProperties(obj) {
  for (let key in obj) {
    console.log(`${key}: ${obj[key]}`);
  }
}

const sydney = {
  name: 'Sydney',
  population: 5_121_000,
  state: 'NSW',
  founded: '26 January 1788',
  timezone: 'Australia/Sydney'
};

printProperties(sydney);

// b) a different city
const melbourne = {
  name: 'Melbourne',
  population: 5_078_000,
  state: 'VIC',
  founded: '30 August 1835',
  timezone: 'Australia/Melbourne'
};

printProperties(melbourne);


/* ============================================================
   EXERCISE 9
   Objects/arrays are stored by reference
   ============================================================ */

console.log("\n--- Exercise 9 ---");

let teamSports = ['Hockey', 'Cricket', 'Volleyball'];
let dog1 = 'Bingo';
let cat1 = { name: 'Fluffy', breed: 'Siberian' };

// a) moreSports = teamSports (same reference) and add values
let moreSports = teamSports;
moreSports.push('Rugby');
moreSports.unshift('Soccer');

// b) dog2 = dog1, give it a new value
// strings are primitives (immutable, copied by value), so this is safe
let dog2 = dog1;
dog2 = 'Rex';

// c) cat2 = cat1 (same reference), change its name property
let cat2 = cat1;
cat2.name = 'Whiskers';

// d) print the originals - have they changed?
console.log('teamSports:', teamSports); // CHANGED - includes Rugby & Soccer
console.log('dog1:', dog1);             // UNCHANGED - still 'Bingo'
console.log('cat1:', cat1);             // CHANGED - name is now 'Whiskers'

/*
Why:
- Arrays and objects are reference types. When you do `moreSports = teamSports`,
  both variables point to the SAME object in memory. Mutating it through one
  name (push/unshift) is visible through the other name too.
- Strings are primitive types, copied by value. `dog2 = dog1` copies the value
  'Bingo' into dog2. Reassigning dog2 to 'Rex' does not affect dog1 at all.
- Same reference issue with cat1/cat2 as with the arrays - objects are
  reference types, so cat2.name = ... mutates the shared object.
*/

// e) fix it by creating independent copies instead of references
let moreSportsFixed = [...teamSports]; // spread operator creates a shallow copy
moreSportsFixed.push('Tennis');

let cat2Fixed = { ...cat1 }; // spread operator creates a shallow copy
cat2Fixed.name = 'Mittens';

console.log('teamSports after fix (unchanged):', teamSports);
console.log('moreSportsFixed (independent):', moreSportsFixed);
console.log('cat1 after fix (unchanged):', cat1);
console.log('cat2Fixed (independent):', cat2Fixed);


/* ============================================================
   EXERCISE 10
   Person constructor function & equivalent class
   ============================================================ */

console.log("\n--- Exercise 10 ---");

function Person(name, age) {
  this.name = name;
  this.age = age;
  this.human = true;
}

// e) canDrive method added to the constructor function (via prototype)
Person.prototype.canDrive = function () {
  return this.age >= 17; // driving age in NSW, Australia
};

// a) create a person
const person1 = new Person('Alice', 25);
// b) create a second person
const person2 = new Person('Bob', 15);

// c) print out properties
console.log(person1);
console.log(person2);

// d) rewrite as a class
class PersonClass {
  constructor(name, age) {
    this.name = name;
    this.age = age;
    this.human = true;
  }

  // e) canDrive method on the class
  canDrive() {
    return this.age >= 17;
  }
}

// d) create a third person using the class
const person3 = new PersonClass('Charlie', 30);
console.log(person3);

// e) test canDrive
console.log(`${person1.name} can drive: ${person1.canDrive()}`); // true
console.log(`${person2.name} can drive: ${person2.canDrive()}`); // false
console.log(`${person3.name} can drive: ${person3.canDrive()}`); // true

// Extension: https://www.jschallenger.com/games/rush (try in browser, not included here)
