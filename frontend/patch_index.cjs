const fs = require('fs');

const originalHtml = fs.readFileSync('/Users/creator/notsafe/66/index.html', 'utf8');

// Extract SVG definitions
const svgMatch = originalHtml.match(/<svg xmlns="http:\/\/www.w3.org\/2000\/svg" xmlns:xlink="http:\/\/www.w3.org\/1999\/xlink" style="position: absolute; width: 0; height: 0">([\s\S]*?)<\/svg>/);
const svgDefs = svgMatch ? svgMatch[0] : '';

// Extract CSS links
const cssMatches = [...originalHtml.matchAll(/<link rel="stylesheet" href="\/assets\/css\/[^"]+">/g)];
const cssLinks = cssMatches.map(m => m[0].replace(/\/assets\/css\//g, '/css/')).join('\n    ');

const indexHtmlPath = '/Users/creator/goa-v3/frontend/index.html';
let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');

// Inject CSS links
indexHtml = indexHtml.replace(/<\/head>/, `    ${cssLinks}\n  </head>`);

// Inject SVG defs
indexHtml = indexHtml.replace(/<body>/, `<body>\n    ${svgDefs}`);

fs.writeFileSync(indexHtmlPath, indexHtml, 'utf8');
console.log('Patched index.html');
