

/* ============================================================
   EXERCISE 1
   ucFirstLetters - capitalise first letter of each word
   ============================================================ */

console.log("--- Exercise 1 ---");

function ucFirstLetters(str) {
  return str
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

console.log(ucFirstLetters("los angeles")); // Los Angeles
console.log(ucFirstLetters("the quick brown fox")); // The Quick Brown Fox


/* ============================================================
   EXERCISE 2
   truncate(str, max)
   ============================================================ */

console.log("\n--- Exercise 2 ---");

function truncate(str, max) {
  if (str.length > max) {
    return str.slice(0, max) + '...';
  }
  return str;
}

console.log(truncate('This text will be truncated if it is too long', 25));
// This text will be truncat...
console.log(truncate('Short text', 25)); // Short text (unchanged)

// b) variant using a conditional/ternary operator
function truncateTernary(str, max) {
  return str.length > max ? str.slice(0, max) + '...' : str;
}

console.log(truncateTernary('This text will be truncated if it is too long', 25));
console.log(truncateTernary('Short text', 25));


/* ============================================================
   EXERCISE 3
   Array manipulation
   ============================================================ */

console.log("\n--- Exercise 3 ---");

const animals = ['Tiger', 'Giraffe'];
console.log(animals);

// a) add 2 new values to the end
animals.push('Elephant', 'Zebra');
console.log('After push:', animals);

// b) add 2 new values to the beginning
animals.unshift('Lion', 'Panda');
console.log('After unshift:', animals);

// c) sort alphabetically
animals.sort();
console.log('After sort:', animals);

// d) replaceMiddleAnimal(newValue)
function replaceMiddleAnimal(arr, newValue) {
  const middleIndex = Math.floor(arr.length / 2);
  arr[middleIndex] = newValue;
  return arr;
}

console.log('After replacing middle:', replaceMiddleAnimal(animals, 'Koala'));

// e) findMatchingAnimals(beginsWith) - case-insensitive
function findMatchingAnimals(arr, beginsWith) {
  return arr.filter(animal =>
    animal.toLowerCase().startsWith(beginsWith.toLowerCase())
  );
}

console.log('Animals starting with "p":', findMatchingAnimals(animals, 'p'));


/* ============================================================
   EXERCISE 4
   camelCase(cssProp)
   ============================================================ */

console.log("\n--- Exercise 4 ---");

// a) using split/map/join
function camelCase(cssProp) {
  const parts = cssProp.split('-');
  return parts
    .map((part, index) => {
      if (index === 0) return part; // first word stays lowercase
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join('');
}

console.log(camelCase('margin-left'));      // marginLeft
console.log(camelCase('background-image')); // backgroundImage
console.log(camelCase('display'));          // display

// b) variant using a classic for loop
function camelCaseForLoop(cssProp) {
  const parts = cssProp.split('-');
  let result = parts[0];
  for (let i = 1; i < parts.length; i++) {
    result += parts[i].charAt(0).toUpperCase() + parts[i].slice(1);
  }
  return result;
}

console.log(camelCaseForLoop('margin-left'));
console.log(camelCaseForLoop('background-image'));

// c) variant using a for...of loop with the conditional operator
function camelCaseForOf(cssProp) {
  let result = '';
  let isFirst = true;
  for (const part of cssProp.split('-')) {
    result += isFirst ? part : part.charAt(0).toUpperCase() + part.slice(1);
    isFirst = false;
  }
  return result;
}

console.log(camelCaseForOf('margin-left'));
console.log(camelCaseForOf('background-image'));
console.log(camelCaseForOf('display'));


/* ============================================================
   EXERCISE 5
   Decimal number precision issues
   ============================================================ */

console.log("\n--- Exercise 5 ---");

let twentyCents = 0.20;
let tenCents = 0.10;
console.log(`${twentyCents} + ${tenCents} = ${twentyCents + tenCents}`);
// 0.2 + 0.1 = 0.30000000000000004

let fixedTwenty = twentyCents.toFixed(2);
let fixedTen = tenCents.toFixed(2);
console.log(fixedTwenty + fixedTen); // "0.200.10" - NOT what we want!

/*
a) Why does the above code return the wrong answer?

1) twentyCents + tenCents returns 0.30000000000000004 because JavaScript
   (like most languages) stores numbers using IEEE 754 floating point, which
   cannot represent most decimal fractions exactly in binary - similar to how
   1/3 cannot be written exactly in decimal. Tiny rounding errors creep in
   during arithmetic.

2) fixedTwenty + fixedTen prints "0.200.10" because .toFixed() returns a
   STRING, not a number. So "0.20" + "0.10" performs string concatenation
   instead of numeric addition, joining the two strings together.
*/

// b) currencyAddition(float1, float2) - safely adds two decimals
function currencyAddition(float1, float2) {
  // multiply by 100 to work in whole "cents" (integers), add, then divide back
  return (Math.round(float1 * 100) + Math.round(float2 * 100)) / 100;
}

console.log(0.3 === currencyAddition(0.1, 0.2)); // true

// c) currencyOperation(float1, float2, operation)
function currencyOperation(float1, float2, operation) {
  const factor = 100; // 2 decimal places
  const n1 = Math.round(float1 * factor);
  const n2 = Math.round(float2 * factor);

  switch (operation) {
    case '+':
      return (n1 + n2) / factor;
    case '-':
      return (n1 - n2) / factor;
    case '*':
      // multiplying two scaled integers scales the result by factor^2,
      // so divide by factor^2 to get back to the correct decimal place
      return (n1 * n2) / (factor * factor);
    case '/':
      return n1 / n2; // the factor cancels out in division
    default:
      throw new Error(`Unsupported operation: ${operation}`);
  }
}

console.log(0.3 === currencyOperation(0.1, 0.2, '+')); // true
console.log(currencyOperation(0.3, 0.1, '-')); // 0.2
console.log(currencyOperation(0.2, 0.1, '*')); // 0.02
console.log(currencyOperation(0.6, 0.2, '/')); // 3

// d) (Extension) support numDecimals from 1 to 10
function currencyOperationExtended(float1, float2, operation, numDecimals = 2) {
  const factor = Math.pow(10, numDecimals);
  const n1 = Math.round(float1 * factor);
  const n2 = Math.round(float2 * factor);

  switch (operation) {
    case '+':
      return (n1 + n2) / factor;
    case '-':
      return (n1 - n2) / factor;
    case '*':
      return (n1 * n2) / (factor * factor);
    case '/':
      return n1 / n2;
    default:
      throw new Error(`Unsupported operation: ${operation}`);
  }
}

console.log(currencyOperationExtended(0.111, 0.222, '+', 3)); // 0.333
console.log(currencyOperationExtended(1.23456, 2.34567, '+', 5)); // 3.58023


/* ============================================================
   EXERCISE 6
   unique(duplicatesArray)
   ============================================================ */

console.log("\n--- Exercise 6 ---");

function unique(duplicatesArray) {
  // Set automatically discards duplicate values; spread converts back to array
  return [...new Set(duplicatesArray)];
}

const colours = ['red', 'green', 'blue', 'yellow', 'orange', 'red', 'blue', 'yellow'];
const testScores = [55, 84, 97, 63, 55, 32, 84, 91, 55, 43];
const myOwnArray = ['a', 'b', 'a', 'c', 'b', 'd'];

console.log(unique(colours));    // [ 'red', 'green', 'blue', 'yellow', 'orange' ]
console.log(unique(testScores)); // [ 55, 84, 97, 63, 32, 91, 43 ]
console.log(unique(myOwnArray)); // [ 'a', 'b', 'c', 'd' ]


/* ============================================================
   EXERCISE 7
   map, find, filter on books array
   ============================================================ */

console.log("\n--- Exercise 7 ---");

const books = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', year: 1925 },
  { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', year: 1960 },
  { id: 3, title: '1984', author: 'George Orwell', year: 1949 },
  { id: 4, title: 'Brave New World', author: 'Aldous Huxley', year: 1932 },
  { id: 5, title: 'The Catcher in the Rye', author: 'J.D. Salinger', year: 1951 },
];

// a) getBookTitle(bookId) using find
function getBookTitle(bookId) {
  const book = books.find(b => b.id === bookId);
  return book ? book.title : undefined;
}

console.log(getBookTitle(3)); // 1984

// b) getOldBooks() using filter - books before 1950
function getOldBooks() {
  return books.filter(b => b.year < 1950);
}

console.log(getOldBooks());

// c) addGenre() using map - adds genre: 'classic' to all books
function addGenre() {
  return books.map(b => ({ ...b, genre: 'classic' }));
}

console.log(addGenre());

// d) (Extension) getTitles(authorInitial) using map + filter
function getTitles(authorInitial) {
  return books
    .filter(b => b.author.startsWith(authorInitial))
    .map(b => b.title);
}

console.log(getTitles('F.')); // [ 'The Great Gatsby' ]
console.log(getTitles('H'));  // [ 'To Kill a Mockingbird' ] (Harper Lee)

// e) (Extension) latestBook() using find + forEach
function latestBook() {
  let latest = null;
  books.forEach(book => {
    if (!latest || book.year > latest.year) {
      latest = book;
    }
  });
  // demonstrate find as well: confirm it's the same book found by its id
  return books.find(b => b.id === latest.id);
}

console.log(latestBook()); // To Kill a Mockingbird (1960)


/* ============================================================
   EXERCISE 8
   Map object - phone book
   ============================================================ */

console.log("\n--- Exercise 8 ---");

const phoneBookABC = new Map();
phoneBookABC.set('Annabelle', '0412312343');
phoneBookABC.set('Barry', '0433221117');
phoneBookABC.set('Caroline', '0455221182');

// a) + b) create phoneBookDEF, initialised from an array of key/value pairs
const phoneBookDEF = new Map([
  ['David', '0466112233'],
  ['Erin', '0477223344'],
  ['Frank', '0488334455'],
]);

// c) update Caroline's phone number
phoneBookABC.set('Caroline', '0455999999');

// d) printPhoneBook(contacts)
function printPhoneBook(contacts) {
  for (const [name, number] of contacts) {
    console.log(`${name}: ${number}`);
  }
}

console.log('ABC phone book:');
printPhoneBook(phoneBookABC);
console.log('DEF phone book:');
printPhoneBook(phoneBookDEF);

// e) combine both maps into a single phoneBook Map
const phoneBook = new Map([...phoneBookABC, ...phoneBookDEF]);

// f) print full combined list
console.log('Combined phone book:');
printPhoneBook(phoneBook);
console.log('All names:', [...phoneBook.keys()]);


/* ============================================================
   EXERCISE 9
   salaries object
   ============================================================ */

console.log("\n--- Exercise 9 ---");

let salaries = {
  "Timothy": 35000,
  "David": 25000,
  "Mary": 55000,
  "Christina": 75000,
  "James": 43000
};

// a) sumSalaries(salaries)
function sumSalaries(salaries) {
  return Object.values(salaries).reduce((total, salary) => total + salary, 0);
}

console.log('Total salaries:', sumSalaries(salaries)); // 233000

// b) topEarner(salaries)
function topEarner(salaries) {
  let topName = null;
  let topSalary = -Infinity;
  for (const [name, salary] of Object.entries(salaries)) {
    if (salary > topSalary) {
      topSalary = salary;
      topName = name;
    }
  }
  return topName;
}

console.log('Top earner:', topEarner(salaries)); // Christina


/* ============================================================
   EXERCISE 10
   Date object
   ============================================================ */

console.log("\n--- Exercise 10 ---");

const today = new Date();
console.log('Current time is ' + today.toLocaleTimeString());
console.log(today.getHours() + ' hours have passed so far today');

// a) total minutes passed today
const minutesPassed = today.getHours() * 60 + today.getMinutes();
console.log(minutesPassed + ' minutes have passed so far today');

// b) total seconds passed today
const secondsPassed = minutesPassed * 60 + today.getSeconds();
console.log(secondsPassed + ' seconds have passed so far today');

// c) age calculation: 'I am x years, y months and z days old'
function calculateAge(birthDate) {
  const now = new Date();
  let years = now.getFullYear() - birthDate.getFullYear();
  let months = now.getMonth() - birthDate.getMonth();
  let days = now.getDate() - birthDate.getDate();

  if (days < 0) {
    months--;
    // get number of days in the previous month
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  return `I am ${years} years, ${months} months and ${days} days old`;
}

// example birth date - replace with your own to test
const myBirthDate = new Date(2000, 5, 15); // 15 June 2000 (month is 0-indexed)
console.log(calculateAge(myBirthDate));

// d) daysInBetween(date1, date2)
function daysInBetween(date1, date2) {
  const msPerDay = 1000 * 60 * 60 * 24;
  // normalize to midnight to avoid partial-day/timezone rounding issues
  const d1 = new Date(date1.getFullYear(), date1.getMonth(), date1.getDate());
  const d2 = new Date(date2.getFullYear(), date2.getMonth(), date2.getDate());
  const diffMs = Math.abs(d2 - d1);
  return Math.round(diffMs / msPerDay);
}

console.log(daysInBetween(new Date(2026, 0, 1), new Date(2026, 11, 25))); // 358
console.log(daysInBetween(new Date(2026, 5, 1), new Date(2026, 5, 20)));  // 19

// Extension: try the JS Challenge Rush at https://www.jschallenger.com/games/rush
