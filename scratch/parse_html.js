const fs = require('fs');
function extractApp(filename) {
  const html = fs.readFileSync(filename, 'utf-8');
  const match = html.match(/<div id="app" data-v-app="">([\s\S]*?)<\/div><\/body>/);
  if (match) {
    fs.writeFileSync(filename.replace('.html', '_app.html'), match[0]);
    console.log("Extracted app from " + filename);
  } else {
    console.log("No match found in " + filename);
  }
}
extractApp('login_live.html');
extractApp('register_live.html');
