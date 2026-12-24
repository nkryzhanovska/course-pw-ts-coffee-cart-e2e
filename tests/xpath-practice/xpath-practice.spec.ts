import {test, expect} from '@playwright/test'

test.describe('Sorting', ()=> {
    test.beforeEach(async ({ page, baseURL }) => {
    await page.goto(`${baseURL}/`);
    });

    test('is default sorting is name and ascending', async({page}) =>{
      await expect(page.locator('//table[@data-testid="interactions-table"]//th[2]')).
      toHaveAttribute('aria-sort', 'ascending');
    });

    test('table sorting by columns', async({page}) =>{
        await page.locator('//table[@data-testid="interactions-table"]//button[@data-testid="interactions-sort-status"]').click();
        await expect(page.locator('//table[@data-testid="interactions-table"]//th[3]')).
        toHaveAttribute('aria-sort', 'ascending');

        await page.locator('//table[@data-testid="interactions-table"]//button[@data-testid="interactions-sort-duration"]').click();
        await expect(page.locator('//table[@data-testid="interactions-table"]//th[4]')).
        toHaveAttribute('aria-sort', 'ascending');
    });

    test('table ascending and descending sorting way by duration', async({page}) =>{
        await page.locator('//table[@data-testid="interactions-table"]//button[@data-testid="interactions-sort-duration"]').click();
        await expect(page.locator('//table[@data-testid="interactions-table"]//th[4]')).
        toHaveAttribute('aria-sort', 'ascending');

        await expect(page.locator('//table[@data-testid="interactions-table"]//tbody//tr[1]')).
        toHaveAttribute('data-testid', 'interactions-table-row-4');
        await expect(page.locator('//table[@data-testid="interactions-table"]//tbody//tr[2]')).
        toHaveAttribute('data-testid', 'interactions-table-row-3');
        await expect(page.locator('//table[@data-testid="interactions-table"]//tbody//tr[3]')).
        toHaveAttribute('data-testid', 'interactions-table-row-1');
        await expect(page.locator('//table[@data-testid="interactions-table"]//tbody//tr[4]')).
        toHaveAttribute('data-testid', 'interactions-table-row-2');

        await page.locator('//table[@data-testid="interactions-table"]//button[@data-testid="interactions-sort-duration"]').click();
        await expect(page.locator('//table[@data-testid="interactions-table"]//th[4]')).
        toHaveAttribute('aria-sort', 'descending');

        await expect(page.locator('//table[@data-testid="interactions-table"]//tbody//tr[1]')).
        toHaveAttribute('data-testid', 'interactions-table-row-2');
        await expect(page.locator('//table[@data-testid="interactions-table"]//tbody//tr[2]')).
        toHaveAttribute('data-testid', 'interactions-table-row-1');
        await expect(page.locator('//table[@data-testid="interactions-table"]//tbody//tr[3]')).
        toHaveAttribute('data-testid', 'interactions-table-row-3');
        await expect(page.locator('//table[@data-testid="interactions-table"]//tbody//tr[4]')).
        toHaveAttribute('data-testid', 'interactions-table-row-4');
    });
});

test.describe('Checking', () => {
  test.beforeEach(async ({page, baseURL}) => {
    await page.goto(`${baseURL}`);
  });

  test('verify the checking functionality', async ({page}) => {
    await page.locator('//table[@data-testid="interactions-table"]//tbody//input[@data-testid="interactions-row-select-1"]').check();
    await expect(page.locator('//span[@data-testid="interactions-selected-count"]')).toContainText('1');
    await page.locator('//table[@data-testid="interactions-table"]//tbody//input[@data-testid="interactions-row-select-3"]').check();
    await expect(page.locator('//span[@data-testid="interactions-selected-count"]')).toContainText('2');
    await page.locator('//table[@data-testid="interactions-table"]//tbody//input[@data-testid="interactions-row-select-1"]').uncheck();
    await expect(page.locator('//span[@data-testid="interactions-selected-count"]')).toContainText('1');
  });


})