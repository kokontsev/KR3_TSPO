const fs = require('node:fs');
const input = fs.readFileSync(0, 'utf8').trim();

console.log(input.replace(/([A-Z])/g, ' $1').trim());

// "camelCasing" -  "camel Casing"
// SWAT - S W A T