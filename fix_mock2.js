const fs = require('fs');

const files = [
  './index.html',
  './login.html',
  './dashboard.html',
  './listings.html',
  './offer.html'
];

for (const f of files) {
  let c = fs.readFileSync(f, 'utf8');
  c = c.replace("url.match(//api/listings/(\\d+)/);", "url.match(/\\/api\\/listings\\/(\\d+)/);");
  fs.writeFileSync(f, c);
}
console.log('Mock fixed regex');
