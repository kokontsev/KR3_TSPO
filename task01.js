const fs = require('node:fs');
const input = fs.readFileSync(0, 'utf8').trim();

const letters = new Set(input.toLowerCase().replace(/[^a-z]/g, ''));
console.log(letters.size === 26 ? 'yes' : 'no');


// The quick brown fox jumps over the lazy dog - YES
// aaa - NO