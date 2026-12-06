import {Page,Locator} from '@playwright/test'

export class UserRegistration
{
    private readonly page:Page;
    private readonly registerLink:Locator;
    private readonly registerBtn:Locator
    private readonly gender:Locator;
    private readonly userFirstName:Locator
    private readonly userLastName:Locator
    private readonly userEmail:Locator

    constructor(page:Page)
    {
        this.page=page;
        this.registerLink=page.locator('.header-links').getByRole('link',{name:'Register'})
        this.registerBtn=page.locator('#register-button')
        this.gender=page.locator('#gender-male')
        this.userFirstName=page.locator("#FirstName")
        this.userLastName=page.locator("#LastName")
        this.userEmail=page.locator("#Email")

    }

    async open_RegistrationLink()
    {
        await this.registerLink.click()
    }

    async click_RegisterBtn()
    {
        await this.registerBtn.click()
    }

    // not async: returns a Locator so expect() can wait and retry on it
    getValidation(fieldName:string)
    {

        return  this.page.locator(`span[data-valmsg-for="${fieldName}"]`)

    }

    async VerifyGender()
    {
        await this.gender.check()
    }

    async Verify_FirstName(fName:string)
    {
        await this.userFirstName.fill(fName)
    }
     async Verify_LastName(lName:string)
    {
        await this.userLastName.fill(lName)
    }

    async enterEmail(email:string)
    {
        await this.userEmail.fill(email)

    }
}