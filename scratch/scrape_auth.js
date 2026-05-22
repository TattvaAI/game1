const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();
  
  // Set viewport to mobile
  await page.setViewport({ width: 375, height: 812, isMobile: true });

  console.log("Navigating to login...");
  await page.goto('https://damansuperstar1.com/#/login', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 2000));
  const loginHtml = await page.evaluate(() => document.documentElement.outerHTML);
  fs.writeFileSync('login_live.html', loginHtml);
  console.log("Saved login_live.html");

  console.log("Navigating to register...");
  await page.goto('https://damansuperstar1.com/#/register', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 2000));
  const registerHtml = await page.evaluate(() => document.documentElement.outerHTML);
  fs.writeFileSync('register_live.html', registerHtml);
  console.log("Saved register_live.html");

  await browser.close();
})();
