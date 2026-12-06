import {test,expect} from '@playwright/test'
import { MySearch } from '../pages/SearchPage'
import { SortPage } from '../pages/SortByPricePage'

test.describe('Search Cases',()=>{

    test('S11 - search with less than 3 characters shows minimum length warning',async({page})=>{

        const sort=new SortPage(page)
        await sort.open()

        const search=new MySearch(page)
        await search.searchInput('co')
        await search.search_click()

        await expect(page).toHaveURL(/search\?q=co/)
        await expect(search.warningMessage).toHaveText('Search term minimum length is 3 characters')
    });

    test('S11 - search with more than 3 characters',async({page})=>{

        const sort=new SortPage(page)
        await sort.open()

        const search=new MySearch(page)
        await search.searchInput('com')
        await search.search_click()
        await expect(page.locator(".page-title")).toContainText('Search')  
    });

    test('S11 - search with sequentially',async({page})=>{

        const sort=new SortPage(page)
        await sort.open()

        const search=new MySearch(page)
       
        await search.getSuggestion('com')
       // await expect(page.locator(".page-title")).toContainText('Search')  
    });




})
