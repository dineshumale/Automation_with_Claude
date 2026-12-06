import {Page,Locator} from '@playwright/test'

export class MyAddress
{
    private readonly page:Page;

    constructor(page:Page)
    {
        this.page=page;
        
    }
}