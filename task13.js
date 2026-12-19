const fs = require('node:fs');
const input = fs.readFileSync(0, 'utf8').trim();

// Задание 13, вариант 13. Ввод: размер, затем элементы.
const values = input.split(/\s+/).map(Number);
const n = values[0];
const a = values.slice(1);
if (!Number.isInteger(n) || n < 0 || a.length !== n || a.some(x => !Number.isFinite(x))) {
  throw new Error('Введите размер массива и ровно столько чисел');
}
const negative = [], other = [];
for (const x of a) {
  if (x < 0) negative.push(x);
  else other.push(x);
}
console.log(negative.concat(other).join(' '));
