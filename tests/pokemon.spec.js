const { test } = require('@playwright/test');

async function scrollToBottom(page, step = 350, delay = 300) {
  await page.evaluate(async ({ step, delay }) => {
    await new Promise((resolve) => {
      let pos = 0;
      const timer = setInterval(() => {
        window.scrollTo(0, pos);
        pos += step;
        if (pos >= document.body.scrollHeight) {
          window.scrollTo(0, document.body.scrollHeight);
          clearInterval(timer);
          resolve();
        }
      }, delay);
    });
  }, { step, delay });
  await page.waitForTimeout(500);
}

test('Pokemon.com Automation - Pikachu Search', async ({ page, context }) => {

  await context.addInitScript(() => {
    delete Object.getPrototypeOf(navigator).webdriver;
    Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
    Object.defineProperty(navigator, 'languages', { get: () => ['en-US', 'en'] });
    window.chrome = { runtime: {} };
  });

  await page.setExtraHTTPHeaders({ 'Accept-Language': 'en-US,en;q=0.9' });

  // ── Step 1: Buka pokemon.com ─────────────────────────────────────────────
  console.log('\nStep 1: Navigating to pokemon.com...');
  await page.goto('https://www.pokemon.com/us/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForSelector('nav, header', { timeout: 20000 });
  await page.waitForTimeout(2000);

  for (const sel of ['#onetrust-accept-btn-handler', 'button:has-text("Accept")']) {
    try {
      if (await page.locator(sel).isVisible({ timeout: 2000 })) {
        await page.locator(sel).click();
        await page.waitForTimeout(800);
      }
    } catch {}
  }
  console.log('  Title:', await page.title());

  // ── Step 2: Click Pokédex ────────────────────────────────────────────────
  console.log('\nStep 2: Clicking Pokédex nav link...');
  await page.locator('a[href*="/pokedex"]').first().click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(3000);
  console.log('  URL:', page.url());

  // ── Step 3: Search Pikachu ───────────────────────────────────────────────
  console.log('\nStep 3: Searching for Pikachu...');

  // Debug: print ALL inputs on the pokedex page
  const inputs = await page.evaluate(() =>
    Array.from(document.querySelectorAll('input')).map(i => ({
      id: i.id,
      name: i.name,
      type: i.type,
      placeholder: i.placeholder,
      visible: i.offsetParent !== null,
      rect: i.getBoundingClientRect(),
    }))
  );
  console.log('  All inputs:', JSON.stringify(inputs, null, 2));

  // Dari screenshot: search box ada di section "Name or Number"
  // Cari input yang visible dan bukan di nav mobile (y > 100px dari atas)
  const desktopSearch = page.locator('input[name="q"]').filter({
    // Ambil yang bukan mobile (tidak hidden)
  });

  // Gunakan nth — index 1 adalah yang kedua (bukan mobile)
  // Tapi kita perlu tahu berapa banyak, jadi gunakan evaluate
  const searchCount = await page.locator('input[name="q"]').count();
  console.log(`  Found ${searchCount} inputs with name="q"`);

  // Ambil yang paling bawah (di main content, bukan mobile nav)
  // Berdasarkan screenshot: search box ada di tengah halaman
  let searchInput;
  if (searchCount >= 2) {
    // Index 1 = desktop search (index 0 = mobile)
    searchInput = page.locator('input[name="q"]').nth(1);
  } else {
    searchInput = page.locator('input[name="q"]').first();
  }

  // Scroll ke search input supaya visible
  await searchInput.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await searchInput.click();
  await searchInput.fill('pikachu');
  console.log('  Typed: pikachu');
  await page.waitForTimeout(500);

  // Tekan Enter atau klik tombol submit (icon kaca pembesar oranye)
  await page.keyboard.press('Enter');
  await page.waitForTimeout(3000);
  console.log('  Search submitted');

  // ── Step 4: Klik Pikachu dari hasil search ───────────────────────────────
  console.log('\nStep 4: Clicking on Pikachu result...');
  const pikachuCard = page.locator('a[href*="pikachu"]').first();
  await pikachuCard.waitFor({ state: 'visible', timeout: 20000 });
  await pikachuCard.scrollIntoViewIfNeeded();
  await pikachuCard.click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(2000);
  console.log('  URL:', page.url());

  // ── Step 5: Scroll semua detail Pikachu ─────────────────────────────────
  console.log('\nStep 5: Scrolling through Pikachu detail page...');
  await scrollToBottom(page, 300, 350);
  await page.waitForTimeout(1000);

  // ── Step 6: Click "Explore More Pokémon" ────────────────────────────────
  console.log('\nStep 6: Looking for Explore More Pokemon button...');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1000);

  const allLinks = await page.evaluate(() =>
    Array.from(document.querySelectorAll('a'))
      .map(a => ({ text: a.innerText.trim(), href: a.href }))
      .filter(l => l.text)
  );
  console.log('  All links:', JSON.stringify(allLinks, null, 2));

  const exploreBtn = page.locator([
    'a:has-text("Explore More Pokémon")',
    'a:has-text("Explore More Pokemon")',
    'a:has-text("Explore More")',
    'a:has-text("More Pokémon")',
    'a.button-pokeball',
    '.back-to-pokedex a',
    'a[href*="pokedex"]:not([href*="pikachu"]):not([href*="us/"])',
  ].join(', ')).first();

  await exploreBtn.waitFor({ state: 'visible', timeout: 20000 });
  await exploreBtn.scrollIntoViewIfNeeded();
  await exploreBtn.click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(2000);
  console.log('  URL:', page.url());

  // ── Step 7: Scroll semua list Pokémon ───────────────────────────────────
  console.log('\nStep 7: Scrolling through all Pokemon...');
  await scrollToBottom(page, 500, 250);
  await page.waitForTimeout(1500);

  console.log('\n✅ Automation selesai!');
});
