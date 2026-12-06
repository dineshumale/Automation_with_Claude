import {Page,Locator} from '@playwright/test'

export class MySearch
{
    private readonly page:Page;
    private readonly search_input:Locator
    readonly warningMessage:Locator
    //private readonly sugggestions:Locator

    constructor(page:Page)
    {
        this.page=page;
        this.search_input=page.locator('#small-searchterms')
        this.warningMessage=page.locator('.search-results .warning')
    }

    async searchInput(input:string) : Promise<void>
    {
        await this.search_input.fill(input)
    }

    async search_click(): Promise<void>
    {
        await this.page.locator('.button-1.search-box-button').click()
    }

    

    async getSuggestion(input:string)
    {
        await this.search_input.pressSequentially(input,{delay:100})

    }
}
