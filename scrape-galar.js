const puppeteer = require('puppeteer');

async function getGalarLocationLinks(page) {
  return page.evaluate(() => {
    return [...document.querySelectorAll('#loc-galar a[href]')].map((anchor) => ({
      name: anchor.textContent.trim(),
      url: anchor.href,
    }));
  });
}

async function scrapeLocation(page, location) {
  await page.goto(location.url, { waitUntil: 'domcontentloaded' });

  const pokemon = await page.evaluate(() => {
    const entries = {};

    [...document.querySelectorAll('tr')].forEach((row) => {
      const nameEl = row.querySelector('.ent-name');
      if (!nameEl) return;

      const games = [];
      if (row.querySelector('.cell-loc-game-Sw8')) games.push('sw');
      if (row.querySelector('.cell-loc-game-Sh8')) games.push('sh');
      if (games.length === 0) return;

      const name = nameEl.textContent.trim();
      const weatherTypeEl = nameEl.closest('tbody')?.querySelector('.cell-loc-status');
      const weatherType = weatherTypeEl ? weatherTypeEl.textContent.trim() : null;

      const encounterMethodEl = nameEl.closest('.resp-scroll')?.previousElementSibling?.previousElementSibling;
      const encounterMethod = encounterMethodEl ? encounterMethodEl.textContent.trim() : null;

      if (!entries[name]) {
        entries[name] = {
          name,
          games,
          weatherTypes: weatherType ? [weatherType] : [],
          encounterMethods: encounterMethod ? [encounterMethod] : [],
        };
      } else {
        entries[name].games = Array.from(new Set([...entries[name].games, ...games]));
        if (weatherType && !entries[name].weatherTypes.includes(weatherType)) {
          entries[name].weatherTypes.push(weatherType);
        }
        if (encounterMethod && !entries[name].encounterMethods.includes(encounterMethod)) {
          entries[name].encounterMethods.push(encounterMethod);
        }
      }
    });

    return Object.values(entries);
  });

  return pokemon;
}

async function main() {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  await page.goto('https://pokemondb.net/location#tab=loc-galar', { waitUntil: 'domcontentloaded' });
  const locations = await getGalarLocationLinks(page);

  const pokemonByLocation = {};

  const pagePromises = locations.map(async (location) => {
    const locPage = await browser.newPage();
    try {
      const pokemon = await scrapeLocation(locPage, location);
      pokemonByLocation[location.name] = pokemon;
    } catch (error) {
      console.error(`Failed to scrape ${location.name}:`, error);
      pokemonByLocation[location.name] = [];
    } finally {
      await locPage.close();
    }
  });

  await Promise.all(pagePromises);

  await browser.close();

  console.log('const pokemonByLocation = ' + JSON.stringify(pokemonByLocation, null, 2) + ';');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
