const fs = require('node:fs');
const input = fs.readFileSync(0, 'utf8').trim();

function isMountain(a) {
  if (a.length < 3) return false;
  let i = 0;
  while (i + 1 < a.length && a[i] < a[i + 1]) i++;
  if (i === 0 || i === a.length - 1) return false;
  while (i + 1 < a.length && a[i] > a[i + 1]) i++;
  return i === a.length - 1;
}
function findPeak(a) {
  let left = 0, right = a.length - 1;
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (a[mid] < a[mid + 1]) left = mid + 1;
    else right = mid;
  }
  return left;
}
const a = input ? input.split(/\s+/).map(Number) : [];
console.log(isMountain(a) ? `yes ${findPeak(a)}` : 'no');
