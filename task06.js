const fs = require('node:fs');
const input = fs.readFileSync(0, 'utf8').trim();

// В примере PDF 012 исключено, поэтому числа с ведущими нулями не принимаются.
// Для буквального условия «набор цифр» замените выражение на /^\d+$/.
const numbers = input.split(/\s+/).filter(s => /^(0|[1-9]\d*)$/.test(s));
console.log(numbers.join(' '));
