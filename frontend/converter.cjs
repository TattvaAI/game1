const fs = require('fs');
const path = require('path');

function htmlToJsx(html) {
  let jsx = html;
  
  // Basic JSX attribute replacements
  jsx = jsx.replace(/ class="/g, ' className="');
  jsx = jsx.replace(/ for="/g, ' htmlFor="');
  jsx = jsx.replace(/ tabindex="/g, ' tabIndex="');
  jsx = jsx.replace(/ readonly/g, ' readOnly');
  jsx = jsx.replace(/ maxlength/g, ' maxLength');
  jsx = jsx.replace(/ onclick/g, ' onClick');
  jsx = jsx.replace(/ onchange/g, ' onChange');
  
  // Close unclosed standalone tags common in scraped HTML
  jsx = jsx.replace(/<img([^>]*[^/])>/g, '<img$1 />');
  jsx = jsx.replace(/<input([^>]*[^/])>/g, '<input$1 />');
  jsx = jsx.replace(/<br[^>]*>/g, '<br />');
  jsx = jsx.replace(/<hr[^>]*>/g, '<hr />');

  // SVG specific fixes
  jsx = jsx.replace(/ viewBox="/gi, ' viewBox="');
  jsx = jsx.replace(/ clip-path/gi, ' clipPath');
  jsx = jsx.replace(/ fill-rule/gi, ' fillRule');
  jsx = jsx.replace(/ fill-opacity/gi, ' fillOpacity');
  jsx = jsx.replace(/ stroke-width/gi, ' strokeWidth');
  jsx = jsx.replace(/ stroke-linecap/gi, ' strokeLinecap');
  jsx = jsx.replace(/ stroke-linejoin/gi, ' strokeLinejoin');
  jsx = jsx.replace(/ xmlns:xlink/gi, ' xmlnsXlink');
  jsx = jsx.replace(/ xlink:href/gi, ' xlinkHref');
  jsx = jsx.replace(/ stroke-dasharray/gi, ' strokeDasharray');
  jsx = jsx.replace(/ stroke-dashoffset/gi, ' strokeDashoffset');
  jsx = jsx.replace(/ stop-color/gi, ' stopColor');
  jsx = jsx.replace(/ clip-rule/gi, ' clipRule');
  jsx = jsx.replace(/ flood-opacity/gi, ' floodOpacity');
  jsx = jsx.replace(/ color-interpolation-filters/gi, ' colorInterpolationFilters');

  // Strip HTML comments
  jsx = jsx.replace(/<!--[\s\S]*?-->/g, '');

  // DO NOT STRIP data-v attributes because Vue scoped CSS relies on them!
  
  // Convert inline styles to React style objects
  jsx = jsx.replace(/ style="([^"]*)"/g, (match, styleString) => {
    const styleObj = {};
    styleString.split(';').forEach(rule => {
      const colonIdx = rule.indexOf(':');
      if (colonIdx === -1) return;
      const key = rule.slice(0, colonIdx).trim();
      const value = rule.slice(colonIdx + 1).trim();
      if (key && value) {
        let camelKey;
        if (key.startsWith('--')) {
            camelKey = key; // Keep CSS variables exactly as they are
        } else {
            camelKey = key.replace(/-([a-z])/g, g => g[1].toUpperCase());
        }
        
        let safeValue = value;
        // unescape html entities if any
        safeValue = safeValue.replace(/&quot;/g, "'");
        styleObj[camelKey] = safeValue;
      }
    });
    return ` style={${JSON.stringify(styleObj)}}`;
  });

  return jsx;
}

const components = [
  { file: 'home_scraped.html', dest: 'src/pages/Home.tsx', name: 'Home' },
  { file: 'wallet_scraped.html', dest: 'src/pages/Wallet.tsx', name: 'Wallet' },
  { file: 'activity_scraped.html', dest: 'src/pages/Activity.tsx', name: 'Activity' },
  { file: 'promotion_scraped.html', dest: 'src/pages/Promotion.tsx', name: 'Promotion' },
  { file: 'wingo_scraped.html', dest: 'src/pages/WinGo.tsx', name: 'WinGo' }
];

components.forEach(c => {
  const htmlPath = path.join(__dirname, c.file);
  const destPath = path.join(__dirname, c.dest);
  
  if (fs.existsSync(htmlPath)) {
    const html = fs.readFileSync(htmlPath, 'utf8');
    const jsxContent = htmlToJsx(html);
    
    // We'll inject this inside the standard layout
    const template = `// @ts-nocheck
import React from 'react';
import AppLayout from '../components/layout/AppLayout';

const ${c.name} = () => {
  return (
    <AppLayout>
      <div className="scraped-content-wrapper pb-24">
        {/* EXACT 66 HTML EXTRACTED VIA PUPPETEER */}
        ${jsxContent}
      </div>
    </AppLayout>
  );
};

export default ${c.name};
`;
    fs.writeFileSync(destPath, template, 'utf8');
    console.log(`Converted ${c.name}`);
  }
});
