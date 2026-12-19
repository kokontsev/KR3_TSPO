const fs = require('node:fs');
const input = fs.readFileSync(0, 'utf8').trim();

const parity = n => n % 2 === 0 ? 'Even' : 'Odd';
console.log(parity(Number(input)));
