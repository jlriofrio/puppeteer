const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: false }); // headless: false para ver el navegador
  const page = await browser.newPage();
  await page.goto('https://www.platzi.com/');
  await page.screenshot({ path: 'platzi.png' });
  console.log('¡Captura guardada como platzi.png!');
  await browser.close();
})();
