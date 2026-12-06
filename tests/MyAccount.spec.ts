import {test,expect } from '@playwright/test'
test.use({storageState:'playwright/.auth/user.json'})
test('opens with cookies',async({page})=>{
await page.goto('/customer/info');
await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
await expect(page.locator('#Email')).toHaveValue(process.env.USER_EMAIL!);
})