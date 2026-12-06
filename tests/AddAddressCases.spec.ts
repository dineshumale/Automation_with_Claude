import {test,expect} from '@playwright/test'
import { MyAddress } from '../pages/AddAddress'
import { LoginPage } from '../pages/LoginPage'

const email = process.env.USER_EMAIL;
const password = process.env.USER_PASSWORD;

if (!email || !password) {
  throw new Error('USER_EMAIL and USER_PASSWORD must be set in .env');
}

test.describe('Add Address',()=>{

    test('Add new Address',async({page})=>{

        let log=new LoginPage(page)
        await log.open()
        await log.login(email,password)

    })
})