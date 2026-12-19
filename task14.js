const fs = require('node:fs');
const input = fs.readFileSync(0, 'utf8').trim();

// Задание 14, вариант 13. Возвращаем минимум, только если он положительный.
function positiveMinimum(a) {
  if (a.length !== 5 || a.some(x => !Number.isFinite(x))) {
    throw new Error('Нужно ровно пять чисел');
  }
  let min = a[0];
  for (let i = 1; i < a.length; i++) if (a[i] < min) min = a[i];
  return min > 0 ? min : null;
}
const result = positiveMinimum(input.split(/\s+/).map(Number));
console.log(result === null ? 'Минимальный элемент не положительный' : result);
