import { expect, test, type Page } from '@playwright/test';

function expectNoBrowserErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));
  return () => expect(errors).toEqual([]);
}

test('quiz validates, resumes, captures consent, and reaches checkout', async ({ page }) => {
  const verifyNoErrors = expectNoBrowserErrors(page);
  await page.goto('/?l=hu&campaign=test');
  await expect(
    page.getByRole('heading', { name: 'Miben támogasson leginkább a programod?' }),
  ).toBeVisible();

  await page.getByRole('button', { name: 'Kiegyensúlyozottabb energia a hétköznapokban' }).click();
  await page.getByRole('button', { name: 'Általában nagyon sűrűek' }).click();
  await page.getByRole('button', { name: 'Tovább' }).click();
  await expect(page.locator('.error')).toContainText('Kérjük');
  await page.getByRole('button', { name: 'Gyors elkészítés' }).click();
  await page.getByRole('button', { name: 'Tovább' }).click();
  await page.getByRole('button', { name: 'Rendszeresen mozgok' }).click();
  await page.getByRole('button', { name: 'Igen, ez hasznos lenne' }).click();

  await page.locator('#number').fill('15');
  await page.getByRole('button', { name: 'Tovább' }).click();
  await expect(page.locator('.error')).toContainText('18');
  await page.locator('#number').fill('34');
  await page.getByRole('button', { name: 'Tovább' }).click();

  await page.reload();
  await expect(page.getByRole('heading', { name: 'Még egy kis háttér a tervedhez' })).toBeVisible();
  await page.locator('#height').fill('170');
  await page.locator('#weight').fill('70');
  await page.getByRole('button', { name: 'Tovább' }).click();
  await page.getByRole('button', { name: 'Tovább' }).click();
  await expect(
    page.getByRole('heading', { name: 'Elkészült a személyre szabott vázlatod' }),
  ).toBeVisible({ timeout: 7000 });

  await page.getByLabel('Keresztnév').fill('Ada');
  await page.getByLabel('E-mail-cím').fill('ada@example.com');
  await page.getByRole('button', { name: 'Programlehetőségek megtekintése' }).click();
  await expect(page.locator('.error')).toContainText('hozzájárulási');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Programlehetőségek megtekintése' }).click();

  await expect(page).toHaveURL(/\/checkout\?offer=steady/);
  await expect(page).toHaveURL(/campaign=test/);
  await expect(page.getByRole('heading', { name: 'Személyre szabott programod' })).toBeVisible();
  await expect(page.getByText('ada@example.com')).toBeVisible();
  verifyNoErrors();
});

test('checkout has a safe fallback and legal links', async ({ page }) => {
  const verifyNoErrors = expectNoBrowserErrors(page);
  await page.goto('/checkout?offer=unknown&l=hu');
  await expect(page.getByRole('button', { name: /Biztos ritmus/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(page.getByText('Biztonságos fizetési terület — demó mód')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Feltételek' })).toHaveAttribute(
    'href',
    '/terms?l=hu',
  );
  verifyNoErrors();
});

test('language switch preserves parameters and changes the experience', async ({ page }) => {
  const verifyNoErrors = expectNoBrowserErrors(page);
  await page.goto('/?l=hu&utm_campaign=demo');
  await page.getByRole('link', { name: 'EN' }).click();
  await expect(page).toHaveURL(/l=en/);
  await expect(page).toHaveURL(/utm_campaign=demo/);
  await expect(
    page.getByRole('heading', { name: 'What would you like your routine to support?' }),
  ).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  verifyNoErrors();
});
