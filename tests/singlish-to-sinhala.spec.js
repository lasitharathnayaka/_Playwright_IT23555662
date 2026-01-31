import { test, expect } from '@playwright/test';

/*
  Helper function:
  - Opens SwiftTranslator
  - Enters Singlish input
  - Returns Sinhala output
*/
async function translate(page, singlishText) {
  await page.goto('https://www.swifttranslator.com/');

  const textareas = page.locator('textarea');
  const singlishBox = textareas.first();
  const sinhalaBox = textareas.nth(1);

  await singlishBox.fill('');
  await singlishBox.fill(singlishText);

  await expect(sinhalaBox).not.toBeEmpty();
  return await sinhalaBox.inputValue();
}

/* =========================================================
   POSITIVE FUNCTIONAL TEST CASES (PASS)
   ========================================================= */

const positiveCases = [
  { id: 'Pos_Fun_0001', desc: 'Simple sentence – daily usage', input: 'mama gedhara yanavaa.' },
  { id: 'Pos_Fun_0002', desc: 'Simple sentence – daily usage', input: 'mata bath oonee.' },
  { id: 'Pos_Fun_0003', desc: 'Simple sentence – daily usage', input: 'api paasal yanavaa.' },

  { id: 'Pos_Fun_0004', desc: 'Compound sentence', input: 'api kaeema kanna yanavaa saha passe chithrapatayakuth balanavaa.' },
  { id: 'Pos_Fun_0005', desc: 'Complex sentence', input: 'oya enavaanam mama balan innavaa.' },

  { id: 'Pos_Fun_0006', desc: 'Interrogative greeting', input: 'oyaata kohomadha?' },
  { id: 'Pos_Fun_0007', desc: 'Imperative command', input: 'vahaama enna.' },

  { id: 'Pos_Fun_0008', desc: 'Positive future tense', input: 'api heta enavaa.' },
  { id: 'Pos_Fun_0009', desc: 'Negative sentence', input: 'mama ehema karannee naehae.' },

  { id: 'Pos_Fun_0010', desc: 'Greeting phrase', input: 'aayuboovan!' },
  { id: 'Pos_Fun_0011', desc: 'Polite request', input: 'karuNaakaralaa mata podi udhavvak karanna puLuvandha?' },

  { id: 'Pos_Fun_0012', desc: 'Day-to-day expression', input: 'mata baya hithenavaa.' },
  { id: 'Pos_Fun_0013', desc: 'Repeated word expression', input: 'hari hari' },

  { id: 'Pos_Fun_0014', desc: 'Past tense usage', input: 'mama iiyee gedhara giyaa.' },
  { id: 'Pos_Fun_0015', desc: 'Plural form', input: 'api yamu.' },

  { id: 'Pos_Fun_0016', desc: 'Slang and colloquial phrasing', input: 'ela machan! supiri!!' },
];

for (const tc of positiveCases) {
  test(`${tc.id} – ${tc.desc}`, async ({ page }) => {
    const output = await translate(page, tc.input);

    // PASS validation: output exists & converted
    expect(output.length).toBeGreaterThan(0);

    console.log(`${tc.id} OUTPUT:`, output);
  });
}

/* =========================================================
   NEGATIVE FUNCTIONAL TEST CASES (FAIL)
   ========================================================= */

const negativeCases = [
  { id: 'Neg_Fun_0001', desc: 'English brand term', input: 'Zoom' },
  { id: 'Neg_Fun_0002', desc: 'English abbreviation', input: 'ID' },
  { id: 'Neg_Fun_0003', desc: 'Joined words without spacing', input: 'hetaapiyanavaa' },
  { id: 'Neg_Fun_0004', desc: 'Currency format', input: 'Rs. 5343' },
  { id: 'Neg_Fun_0005', desc: 'Time format', input: '7.30 AM' },
  { id: 'Neg_Fun_0006', desc: 'Measurement unit', input: 'kg' },
  { id: 'Neg_Fun_0007', desc: 'Mixed English sentence', input: 'Zoom meeting ekak thiyennee.' },
  { id: 'Neg_Fun_0008', desc: 'Place name with English', input: 'siiyaa Colombo yanna hadhannee.' },
  { id: 'Neg_Fun_0009', desc: 'English abbreviations list', input: 'ATM POS CVV' },
  { id: 'Neg_Fun_0010', desc: 'URL handling', input: 'URL' },
];

for (const tc of negativeCases) {
  test(`${tc.id} – ${tc.desc}`, async ({ page }) => {
    const output = await translate(page, tc.input);

    // FAIL validation: output should remain unchanged or incorrect
    expect(output).toContain(tc.input);

    console.log(`${tc.id} OUTPUT:`, output);
  });
}

/* =========================================================
   UI FUNCTIONAL TEST CASE
   ========================================================= */

test('Pos_UI_0001 – Real-time output update', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const textareas = page.locator('textarea');
  const singlishBox = textareas.first();
  const sinhalaBox = textareas.nth(1);

  await singlishBox.type('mama');
  await expect(sinhalaBox).not.toBeEmpty();

  await singlishBox.type(' gedhara yanavaa');
  const output = await sinhalaBox.inputValue();

  expect(output.length).toBeGreaterThan(0);
  console.log('UI OUTPUT:', output);
});
