const fs = require('node:fs');
const input = fs.readFileSync(0, 'utf8').trim();

const century = year => (year + 99n) / 100n;
console.log(century(BigInt(input)).toString());
