const fs = require('node:fs');
const input = fs.readFileSync(0, 'utf8').trim();

const reverseDigits = n => [...n.toString()].reverse().map(Number);
console.log('[' + reverseDigits(BigInt(input)).join(', ') + ']');
