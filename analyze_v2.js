/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const html = fs.readFileSync('site_source.html', 'utf8');

console.log('--- CSS VARIABLES ---');
const varRegex = /--([^:]+):\s*([^;]+);/g;
const cssVars = {};
let match;
while ((match = varRegex.exec(html)) !== null) {
  cssVars[match[1]] = match[2].trim();
}
console.log(JSON.stringify(cssVars, null, 2));

console.log('\n--- SECTION HIERARCHY ---');
const tagRegex = /<(h[1-2]|button|a[^>]+class="[^"]*button[^"]*")[^>]*>(.*?)<\/\1>|<img[^>]+src="([^">]+)"/g;
while ((match = tagRegex.exec(html)) !== null) {
  if (match[1]) {
    console.log(`${match[1].toUpperCase()}: ${match[2].replace(/<[^>]+>/g, '').trim()}`);
  } else if (match[3]) {
    console.log(`IMG: ${match[3]}`);
  }
}

console.log('\n--- KADENCE BLOCKS (KT- CLASSES) ---');
const ktRegex = /class="([^"]*kt-[^"]*)"/g;
const ktClasses = new Set();
while ((match = ktRegex.exec(html)) !== null) {
  match[1].split(' ').filter(c => c.startsWith('kt-')).forEach(c => ktClasses.add(c));
}
console.log(Array.from(ktClasses).join(', '));
