const fs = require('node:fs');
const input = fs.readFileSync(0, 'utf8').trim();

function divisors(n) {
  const result = [];
  for (let d = 2; d <= n / d; d++) {
    if (n % d === 0) {
      result.push(d);
      if (d !== n / d) result.push(n / d);
    }
  }
  result.sort((a, b) => a - b);
  return result.length ? result : `${n} является простым`;
}
const result = divisors(Number(input));
console.log(Array.isArray(result) ? '[' + result.join(', ') + ']' : result);
