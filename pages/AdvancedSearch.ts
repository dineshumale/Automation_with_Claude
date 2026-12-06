import { Page, Locator } from '@playwright/test'
import { MySearch } from './SearchPage';
import { SortPage } from './SortByPricePage';


export class AdvanceSearch {
    private readonly page: Page;
    private readonly AdvancedInput: Locator
    private readonly category: Locator
    private readonly priceRange_from: Locator
    private readonly priceRangeTo: Locator

    constructor(page: Page) {
        this.page = page
        this.AdvancedInput = page.locator('#As')
        this.category = page.locator("#Cid")
        this.priceRange_from = page.locator(".price-from")
        this.priceRangeTo = page.locator(".price-to")


    }

    async verifySearch() {
        let sort = new SortPage(this.page)
        await sort.open()

        let search = new MySearch(this.page)
        await search.searchInput('com')
        await search.search_click()

    }

    async AdvancedSearch() {
        await this.AdvancedInput.check();
        let ischecked = this.AdvancedInput.check()
    }

    async CategoryDropdown(categoryOption: string) {
        await this.category.selectOption({ label: categoryOption })


    }

    async getSelectedCategory() {
        return await this.category.locator('option:checked').textContent()
    }

    async verifyPriceRange(rangeinputfrom: string, rangeinputto: string) {
        await this.priceRange_from.fill(rangeinputfrom)
        await this.priceRangeTo.fill(rangeinputto)
        // the Search button is <input type="submit" class="button-1 search-button">, not a <button>
        await this.page.locator('input.search-button').click()
    }


}