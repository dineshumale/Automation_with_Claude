import {test,expect} from '@playwright/test'

import { SortPage } from '../pages/SortByPricePage'

import { HigherPrices } from '../pages/PricesPage'

test.describe("Higher Prices",()=>{

    test("Higher prices test",async({page})=>{

        let sort=new SortPage(page)
        await sort.open()

        let higher=new HigherPrices(page);
        await higher.open_ElectronicsLink()
        await higher.open_Sublist('Camera, photo')
        await expect(page).toHaveURL('/camera-photo')
        await higher.openPrices("Over 500.00")
        await expect(page).toHaveURL('/camera-photo?price=500-')

        const price33=await higher.verifyPrices()
        expect(price33.length).toBeGreaterThan(0)
        for(const p of price33)
        {
             expect(p).toBeGreaterThanOrEqual(500)

        }

    })
})