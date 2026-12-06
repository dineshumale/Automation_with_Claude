import {test as setup,expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'

const authFile='playwright/.auth/user.json'

setup('log in and save session',async({page})=>{

    const email=process.env.USER_EMAIL!;
    const password=process.env.USER_PASSWORD!;

    const loginpage=new LoginPage(page);
    await loginpage.open();
    await loginpage.login(email,password)

    await expect(loginpage.logoutLink).toBeVisible()

    //save cookies + local storage to a file

    await page.context().storageState({path:authFile})
})