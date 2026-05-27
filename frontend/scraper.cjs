const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

async function scrapePage(url, outputFilename) {
  const browser = await puppeteer.launch({ 
    headless: 'new',
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  });
  const page = await browser.newPage();
  
  // Set viewport to mobile to get the correct layout
  await page.setViewport({ width: 414, height: 896 });
  
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  
  // Give it a moment to run animations/mounting
  await new Promise(r => setTimeout(r, 2000));
  
  // Extract the inner HTML of the app root
  const content = await page.evaluate(() => {
    // Usually Vue/React mounts to #app or #root
    const appElement = document.querySelector('#app') || document.body;
    return appElement.innerHTML;
  });
  
  fs.writeFileSync(path.join(__dirname, outputFilename), content, 'utf8');
  console.log(`Saved ${outputFilename}`);
  
  await browser.close();
}

async function run() {
  const baseUrl = 'http://localhost:8000';
  await scrapePage(baseUrl + '/#/', 'home_scraped.html');
  await scrapePage(baseUrl + '/#/wallet', 'wallet_scraped.html');
  await scrapePage(baseUrl + '/#/activity', 'activity_scraped.html');
  await scrapePage(baseUrl + '/#/promotion', 'promotion_scraped.html');
  await scrapePage(baseUrl + '/#/wingo', 'wingo_scraped.html'); // Guessing the route
}

run().catch(console.error);
