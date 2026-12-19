const fs = require('node:fs');
const input = fs.readFileSync(0, 'utf8').trim();

// Задание 12, вариант 13: процедура выводит массив строкой.
function printArray(a) {
  console.log(a.join(' '));
}
const a = input ? input.split(/\s+/).map(Number) : [];
printArray(a);
