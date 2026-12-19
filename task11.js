const fs = require('node:fs');
const input = fs.readFileSync(0, 'utf8').trim();

// Задание 11, вариант 13: переворот целого числа циклом.
let n = BigInt(input);
const sign = n < 0n ? -1n : 1n;
if (n < 0n) n = -n;
let reversed = 0n;
do {
  reversed = reversed * 10n + n % 10n;
  n /= 10n;
} while (n > 0n);
console.log((sign * reversed).toString());
