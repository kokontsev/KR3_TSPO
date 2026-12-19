const fs = require('node:fs');
const input = fs.readFileSync(0, 'utf8').trim();

const middle = Math.floor(input.length / 2);
console.log(input.length % 2 ? input[middle] : input.slice(middle - 1, middle + 1));

// bebra - b
// bebraa - br