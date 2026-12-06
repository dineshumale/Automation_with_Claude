import {test,expect} from '@playwright/test'
import { NewUser } from '../pages/NewRegister'

test.describe('New Registration',()=>{
    test('new User',async({page})=>{

        let myuser=new NewUser(page);
        await page.goto('/')
        await myuser.open_RegistrationLink()
        await expect(page).toHaveURL('/register')
        await myuser.VerifyGender('female')
        await expect(myuser.genderRadio('female')).toBeChecked()
        await myuser.UserName_first('DDDD')
        await myuser.UserName_last('UUU')
        const email=`user_${Date.now()}@test.com`
        await myuser.UserEmail(email)
        await myuser.user_pass('test@123')
        await myuser.user_confirmPass('test@123')
        await myuser.Click_Register()


    })
})