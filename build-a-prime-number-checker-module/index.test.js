// index.test.js

const assert = require('node:assert/strict');
const { isPrime } = require('./index.js');

assert.equal(isPrime(2), true, "2 is prime");

assert.equal(isPrime(3), true, "3 is prime");
assert.equal(isPrime(5), true, "5 is prime");
assert.equal(isPrime(7), true, "7 is prime");
assert.equal(isPrime(13), true, "13 is prime");
assert.equal(isPrime(17), true, "17 is prime");

assert.equal(isPrime(4), false, "4 is divisible by 2");
assert.equal(isPrime(6), false, "6 is divisible by 2 and 3");
assert.equal(isPrime(8), false, "8 is divisible by 2");
assert.equal(isPrime(9), false, "9 is divisible by 3");
assert.equal(isPrime(12), false, "12 is divisible by 2, 3, and 4");
assert.equal(isPrime(21), false, "21 is divisible by 3 and 7");

assert.equal(isPrime(97), true, "97 is prime");
assert.equal(isPrime(100), false, "100 is divisible by 2, 4, 5, etc.");