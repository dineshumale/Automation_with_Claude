import { test, expect } from '@playwright/test'
import { AdvanceSearch } from '../pages/AdvancedSearch'

test.describe('Advanced Search', () => {

    test('Advanced Search Cases', async ({ page }) => {
        let advance = new AdvanceSearch(page);
        await advance.verifySearch()

        let advance_search = new AdvanceSearch(page)
        await advance_search.AdvancedSearch()
        await advance_search.CategoryDropdown('Computers >> Desktops')
        expect(await advance_search.getSelectedCategory()).toBe('Computers >> Desktops')
        await advance_search.verifyPriceRange("10", "1000")

        let all = await page.locator('.prices .price.actual-price').allInnerTexts()
        for (let price of all) {
            let value = Number(price.replace(/[^0-9.]/g, ''))   // "$1,200.00" -> 1200
            expect(value).toBeLessThanOrEqual(1000)
        }

    })
})