const fs = require('node:fs');
const input = fs.readFileSync(0, 'utf8').trim();

const countDivisors = n => {
  let count = 0;
  for (let d = 1; d <= n / d; d++) {
    if (n % d === 0) count += d === n / d ? 1 : 2;
  }
  return count;
};
console.log(countDivisors(Number(input)));
