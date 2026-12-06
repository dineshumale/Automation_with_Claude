import {Page,Locator} from '@playwright/test'

export class HigherPrices
{
    private readonly page:Page;
    private readonly ElectronicsLink:Locator
    private readonly sublist1:Locator
    private readonly price_filter:Locator

    constructor(page:Page)
    {
        this.page=page;
        this.ElectronicsLink=page.locator(".list").getByRole("link",{name:"Electronics"})
        this.sublist1=page.locator(".listbox .sublist")
        this.price_filter=page.locator(".price-range-selector")

    }

    async open_ElectronicsLink()
    {
        await this.ElectronicsLink.click()
    }

    async open_Sublist(list22:string)
    {
        await this.sublist1.getByRole("link",{name:list22}).click()
    }

    async openPrices(higherPrices:string)
    {
        await this.price_filter.getByRole('link',{name:higherPrices}).click()
    }

    async verifyPrices()
    {
        let all_prices=this.page.locator(".prices .price.actual-price")
        await all_prices.first().waitFor()
       const texts= await all_prices.allInnerTexts()
       return texts.map(t => parseFloat(t.replace(/[^\d.]/g, '')))
    }



}