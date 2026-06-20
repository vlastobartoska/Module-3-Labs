

/* ============================================================
   EXERCISE 1
   makeCounter closures
   ============================================================ */

console.log("--- Exercise 1 ---");

// c) final version: takes startFrom and incrementBy
function makeCounter(startFrom = 0, incrementBy = 1) {
  let currentCount = startFrom;
  return function () {
    currentCount += incrementBy;
    console.log(currentCount);
    return currentCount;
  };
}

let counter1 = makeCounter();
counter1(); // 1
counter1(); // 2

// a) create a second, independent counter
let counter2 = makeCounter();
counter2(); // 1 - independent from counter1, NOT 3
counter1(); // 3 - counter1 keeps its own separate `currentCount` via closure

/*
counter1 and counter2 stay independent because each call to makeCounter()
creates a brand NEW `currentCount` variable in its own execution context.
The returned inner function forms a closure over that specific variable -
so each counter has its own private, persistent piece of memory.
*/

// b) + c) startFrom and incrementBy in action
let counter3 = makeCounter(100, 5);
counter3(); // 105
counter3(); // 110


/* ============================================================
   EXERCISE 2
   delayMsg / setTimeout ordering
   ============================================================ */

console.log("\n--- Exercise 2 ---");

// b) rewritten as an arrow function
const delayMsg = (msg) => {
  console.log(`This message will be printed after a delay: ${msg}`);
};

const t1 = setTimeout(delayMsg, 100, '#1: Delayed by 100ms');
const t2 = setTimeout(delayMsg, 20, '#2: Delayed by 20ms');
const t3 = setTimeout(delayMsg, 0, '#3: Delayed by 0ms');
delayMsg('#4: Not delayed at all');

// c) a fifth test with a delay > 10 seconds
const t5 = setTimeout(delayMsg, 15000, '#5: Delayed by 15 seconds');

// d) cancel test 5 so it never prints
clearTimeout(t5);

/*
a) Print order: #4, #3, #2, #1

Why:
- #4 runs immediately/synchronously (no setTimeout involved) - it always
  runs first, before any timers fire, because JS is single-threaded and
  finishes running the current synchronous code block before checking the
  timer/callback queue.
- The three setTimeout calls are queued with delays of 100ms, 20ms, and
  0ms. Even setTimeout(fn, 0) doesn't run instantly - it still goes through
  the event loop's macrotask queue, after the current synchronous code
  finishes. The callbacks then fire in order of their delay: 0ms (#3) first,
  then 20ms (#2), then 100ms (#1).
- Test #5 never prints because clearTimeout(t5) cancels it before its
  15-second delay elapses.
*/


/* ============================================================
   EXERCISE 3
   debounce decorator
   ============================================================ */

console.log("\n--- Exercise 3 ---");

// c) final version: supports custom delay (ms) and passes args through to func
function debounce(func, ms = 1000) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId); // cancel any pending call
    timeoutId = setTimeout(() => func.apply(this, args), ms);
  };
}

// c) printMe now accepts a msg argument
function printMe(msg) {
  console.log('printing debounced message:', msg);
}

const debouncedPrintMe = debounce(printMe, 1000);

// fire off 3 calls within 300ms - only the LAST one should print, after
// 1000ms of inactivity following that last call
setTimeout(() => debouncedPrintMe('call 1'), 100);
setTimeout(() => debouncedPrintMe('call 2'), 200);
setTimeout(() => debouncedPrintMe('call 3'), 300);
// expected: only "printing debounced message: call 3" prints, ~1300ms after start


/* ============================================================
   EXERCISE 4
   Fibonacci with setInterval / setTimeout
   ============================================================ */

console.log("\n--- Exercise 4 ---");

// c) both versions accept a `limit` argument

// a) using setInterval
function printFibonacci(limit = 10) {
  let [a, b] = [0, 1];
  let count = 0;

  const intervalId = setInterval(() => {
    if (count >= limit) {
      clearInterval(intervalId);
      return;
    }
    console.log('Fibonacci (interval):', a);
    [a, b] = [b, a + b];
    count++;
  }, 1000);
}

// b) using nested setTimeout calls
function printFibonacciTimeouts(limit = 10) {
  let a = 0;
  let b = 1;
  let count = 0;

  function step() {
    if (count >= limit) return;
    console.log('Fibonacci (timeout):', a);
    [a, b] = [b, a + b];
    count++;
    setTimeout(step, 1000); // schedule the NEXT call only after this one runs
  }

  step();
}

// Uncomment to run (each takes `limit` seconds to finish):
// printFibonacci(5);
// printFibonacciTimeouts(5);
console.log('(printFibonacci / printFibonacciTimeouts defined - uncomment calls to run them, they take several seconds)');


/* ============================================================
   EXERCISE 5
   `this` and setTimeout
   ============================================================ */

console.log("\n--- Exercise 5 ---");

let car = {
  make: "Porsche",
  model: '911',
  year: 1964,
  description() {
    console.log(`This car is a ${this.make} ${this.model} from ${this.year}`);
  }
};

car.description(); // works - `this` is `car` because it's called as car.description()

// setTimeout(car.description, 200); // fails - explained below

/*
Why setTimeout(car.description, 200) fails:
When you pass car.description as a value (without calling it), you are only
passing a reference to the FUNCTION itself - it gets detached from the `car`
object. setTimeout then calls that function on its own, with `this` set to
the global object (or undefined in strict mode) rather than `car`. So
this.make, this.model, this.year are all undefined.
*/

// a) fix using a wrapper function
setTimeout(() => car.description(), 200);
// the arrow function "remembers" `car` via closure and calls description()
// as a method on it, so `this` is correctly bound to `car`

// b) clone car and override the year
let updatedCar = { ...car, year: 2024 };

// c) does the delayed description() call use original or new values?
setTimeout(() => car.description(), 300);
/*
It uses the ORIGINAL values (year: 1964), because `car` is unchanged - we
created a brand NEW object `updatedCar` with the spread operator, we did not
mutate `car` itself. The wrapper still closes over and calls the original
`car` object.
*/

// d) use bind to fix description so it can be passed directly to setTimeout
const boundDescription = car.description.bind(car);
setTimeout(boundDescription, 400);
// bind() permanently locks `this` to `car` inside the returned function,
// so it works correctly even when called standalone by setTimeout

// e) clone car again, change a different property, test bound value is unaffected
let anotherCar = { ...car, make: "Porsche (Limited Edition)" };
setTimeout(boundDescription, 500);
// still prints the ORIGINAL car's make ("Porsche"), because boundDescription
// was bound to the original `car` object at the time bind() was called -
// it has no connection to `anotherCar`


/* ============================================================
   EXERCISE 6
   Function.prototype.delay
   ============================================================ */

console.log("\n--- Exercise 6 ---");

// b) final version: uses apply so it works with any number of parameters
Function.prototype.delay = function (ms) {
  const originalFunc = this; // the function delay() was called on
  return function (...args) {
    setTimeout(() => originalFunc.apply(this, args), ms);
  };
};

function multiply(a, b) {
  console.log(a * b);
}

multiply.delay(500)(5, 5); // prints 25 after 500 milliseconds

// c) multiply now takes 4 parameters
function multiplyFour(a, b, c, d) {
  console.log(a * b * c * d);
}

multiplyFour.delay(700)(2, 3, 4, 5); // prints 120 after 700ms - still works
// because apply(this, args) forwards ALL arguments regardless of count


/* ============================================================
   EXERCISE 7
   DigitalClock, PrecisionClock, AlarmClock
   ============================================================ */

console.log("\n--- Exercise 7 ---");

class DigitalClock {
  constructor(prefix) {
    this.prefix = prefix;
  }

  display() {
    let date = new Date();
    let [hours, mins, secs] = [date.getHours(), date.getMinutes(), date.getSeconds()];

    if (hours < 10) hours = '0' + hours;
    if (mins < 10) mins = '0' + mins;
    if (secs < 10) secs = '0' + secs;

    console.log(`${this.prefix} ${hours}:${mins}:${secs}`);
  }

  stop() {
    clearInterval(this.timer);
  }

  start() {
    this.display();
    this.timer = setInterval(() => this.display(), 1000);
  }
}

// a) PrecisionClock - adds a `precision` parameter (ms between ticks, default 1000)
class PrecisionClock extends DigitalClock {
  constructor(prefix, precision = 1000) {
    super(prefix);
    this.precision = precision;
  }

  // override start() to use `precision` instead of the hardcoded 1000
  start() {
    this.display();
    this.timer = setInterval(() => this.display(), this.precision);
  }
}

// b) AlarmClock - adds a `wakeupTime` parameter (format hh:mm, default '07:00')
class AlarmClock extends DigitalClock {
  constructor(prefix, wakeupTime = '07:00') {
    super(prefix);
    this.wakeupTime = wakeupTime;
  }

  display() {
    super.display(); // reuse the parent's display logic for printing time

    const now = new Date();
    let hours = now.getHours();
    let mins = now.getMinutes();
    if (hours < 10) hours = '0' + hours;
    if (mins < 10) mins = '0' + mins;
    const currentTime = `${hours}:${mins}`;

    if (currentTime === this.wakeupTime) {
      console.log('Wake Up!');
      this.stop();
    }
  }
}

// example usage (uncomment to run continuously):
// const myClock = new DigitalClock('my clock:');
// myClock.start();
// const preciseClock = new PrecisionClock('precise clock:', 200);
// preciseClock.start();
// const alarm = new AlarmClock('alarm:', '07:00');
// alarm.start();
console.log('(DigitalClock / PrecisionClock / AlarmClock defined - uncomment to run them)');


/* ============================================================
   EXERCISE 8
   validateStringArg decorator
   ============================================================ */

console.log("\n--- Exercise 8 ---");

// b) orderItems uses the rest operator for multiple item names
function orderItems(...itemNames) {
  return `Order placed for: ${itemNames.join(', ')}`;
}

// c) decorator validates ALL arguments passed to fn as strings
function validateStringArg(fn) {
  return function (...args) {
    args.forEach(arg => {
      if (typeof arg !== 'string') {
        throw new Error(`Invalid argument: ${arg} is not a string`);
      }
    });
    return fn(...args);
  };
}

const validatedOrderItem = validateStringArg(orderItems);

// d) use try-catch to handle errors thrown for non-string arguments
try {
  console.log(validatedOrderItem("Apple Watch", "iPhone")); // should run fine
} catch (err) {
  console.error('Error:', err.message);
}

try {
  console.log(validatedOrderItem(123)); // should throw
} catch (err) {
  console.error('Error:', err.message);
}


/* ============================================================
   EXERCISE 9
   Promise-based randomDelay
   ============================================================ */

console.log("\n--- Exercise 9 ---");

// b) resolve on even delay, reject on odd delay
// d) include the random delay value in the messages
function randomDelay() {
  return new Promise((resolve, reject) => {
    const delaySeconds = Math.floor(Math.random() * 20) + 1; // 1 to 20 seconds
    setTimeout(() => {
      if (delaySeconds % 2 === 0) {
        resolve(delaySeconds);
      } else {
        reject(delaySeconds);
      }
    }, delaySeconds * 1000);
  });
}

// c) catch rejected promises and print a different message
randomDelay()
  .then(delay => console.log(`There appears to have been a delay of ${delay} seconds.`))
  .catch(delay => console.log(`The delay of ${delay} seconds failed (odd number).`));

console.log('(randomDelay() running in the background - will resolve/reject between 1-20 seconds)');


/* ============================================================
   EXERCISE 10
   fetch with promises vs async/await
   ============================================================ */

console.log("\n--- Exercise 10 ---");

/*
To run this exercise in Node.js:
  1. npm init -y
  2. npm install node-fetch
  3. npm pkg set type=module
  4. At the top of your file:
       import fetch from 'node-fetch'
       globalThis.fetch = fetch
  (Recent versions of Node.js, 18+, have `fetch` built in already and these
  steps aren't required.)
*/

// original promise-based version (from the PDF)
function fetchURLData(url) {
  let fetchPromise = fetch(url).then(response => {
    if (response.status === 200) {
      return response.json();
    } else {
      throw new Error(`Request failed with status ${response.status}`);
    }
  });
  return fetchPromise;
}

// a) async/await version - functionally identical, different syntax
async function fetchURLDataAsync(url) {
  const response = await fetch(url);
  if (response.status === 200) {
    return await response.json();
  } else {
    throw new Error(`Request failed with status ${response.status}`);
  }
}

// b) test both functions with valid and invalid URLs
async function testFetchFunctions() {
  const validUrl = 'https://jsonplaceholder.typicode.com/todos/1';
  const invalidUrl = 'https://jsonplaceholder.typicode.com/this-does-not-exist';

  // promise-based version
  fetchURLData(validUrl)
    .then(data => console.log('Promise version (valid):', data))
    .catch(error => console.error('Promise version error:', error.message));

  fetchURLData(invalidUrl)
    .then(data => console.log('Promise version (invalid):', data))
    .catch(error => console.error('Promise version error:', error.message));

  // async/await version
  try {
    const data = await fetchURLDataAsync(validUrl);
    console.log('Async version (valid):', data);
  } catch (error) {
    console.error('Async version error:', error.message);
  }

  try {
    const data = await fetchURLDataAsync(invalidUrl);
    console.log('Async version (invalid):', data);
  } catch (error) {
    console.error('Async version error:', error.message);
  }
}

// c) (Extension) fetch multiple URLs using Promise.all
async function fetchMultipleURLs(urls) {
  const promises = urls.map(url => fetchURLDataAsync(url));
  return Promise.all(promises);
}

async function testFetchMultiple() {
  const urls = [
    'https://jsonplaceholder.typicode.com/todos/1',
    'https://jsonplaceholder.typicode.com/todos/2',
    'https://jsonplaceholder.typicode.com/todos/3',
  ];
  try {
    const results = await fetchMultipleURLs(urls);
    console.log('All fetched results:', results);
  } catch (error) {
    console.error('One of the fetches failed:', error.message);
  }
}

// Uncomment to run (requires network access and fetch available in Node):
// testFetchFunctions();
// testFetchMultiple();
console.log('(fetch functions defined - uncomment calls to run them, requires network access)');
