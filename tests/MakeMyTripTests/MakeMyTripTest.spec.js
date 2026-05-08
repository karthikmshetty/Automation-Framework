import { test, expect } from '@playwright/test';

test.only('Fetch lowest flight from MakeMyTrip', async ({ page }) => {
  await page.goto('https://www.makemytrip.com/');
  await page.waitForTimeout(3000);

  // Close the login popup if visible
  const popup =  page.locator('//span[@data-cy="closeModal"]');
  if (await popup.isVisible()) {
    await popup.click();
  }

     // Select "From" city
  await page.locator('label[for="fromCity"]').click();
  await page.fill('input[placeholder="From"]', 'Delhi');
  await page.locator('//span[text()="DEL"]').click();   // click suggestion

  // Select "To" city
  await page.locator('label[for="toCity"]').click();
  await page.fill('input[placeholder="To"]', 'Bengaluru');
  await page.locator('//p[contains(text(),"Bengaluru, India")]').click();  // click suggestion

  // Select date
  await page.locator('//div[@aria-label="Sat Aug 30 2025"]').click();

  // Click Search
  await page.locator('//a[text()="Search"]').click();

  // Wait for flights to load
  await page.waitForSelector('.listingCard');

  // Extract flights & prices
  const flights = await page.locator('//p[@class="fliCode"]').allInnerTexts();
  const prices = await page.locator('//p[@data-test="listing-price-dollars"]').allInnerTexts();
   let intPrices = prices.map(p => parseInt(p.replace(/[₹,]/g, ""), 10));
   // find lowest price
  const minPrice = Math.min(...intPrices); // ... used to convert array to list of arguments
  const index = intPrices.indexOf(minPrice);

  console.log("Flights:", flights);
  console.log("Prices:", intPrices[index]);

  
});
