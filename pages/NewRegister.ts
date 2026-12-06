import {Page,Locator} from '@playwright/test'

export class NewUser
{
    private readonly page:Page;
    private readonly regiLink:Locator;
    private readonly fName:Locator;
    private readonly lName:Locator
    private readonly email:Locator
    private readonly pass:Locator
    private readonly confirm_Pass:Locator;
    private readonly regBtn:Locator
   

    constructor(page:Page)
    {
        this.page=page;
        this.regiLink=page.locator('.header-links').getByRole('link',{name:'Register'})
        this.fName=page.locator("#FirstName")
        this.lName=page.locator("#LastName")
        this.email=page.locator("#Email")
        this.pass=page.locator('#Password')
        this.confirm_Pass=page.locator("#ConfirmPassword")
        this.regBtn=page.locator("#register-button")
       
        
    }

    async open_RegistrationLink()
    {
        await this.regiLink.click()
    }

   
    genderRadio(gender:'male'|'female')
    {
        return this.page.locator(`#gender-${gender}`)
    }

     async VerifyGender(gender:'male' |'female')
    {
        await this.genderRadio(gender).check()

    }

    async UserName_first(fname:string)
    {
        await this.fName.fill(fname)
    }

    async UserName_last(lname:string)
    {
        await this.lName.fill(lname)
    }

      async UserEmail(email1:string)
    {
        await this.email.fill(email1)
    }

    async user_pass(mypass:string)
    {
        await this.pass.fill(mypass)
    }

    async user_confirmPass(myconfirmpass:string)
    {
        await this.confirm_Pass.fill(myconfirmpass)
    }

    async Click_Register()
    {
        await this.regBtn.click()
    }
}