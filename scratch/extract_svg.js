const fs = require('fs');
const html = fs.readFileSync('login_live.html', 'utf-8');
const match = html.match(/<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" xmlns:xlink="http:\/\/www\.w3\.org\/1999\/xlink" style="position: absolute; width: 0; height: 0">([\s\S]*?)<\/svg>/);
if (match) {
  fs.writeFileSync('/Users/creator/goa-v3/frontend/public/sprite.svg', match[0]);
  console.log("Wrote sprite.svg");
} else {
  console.log("Not found");
}
