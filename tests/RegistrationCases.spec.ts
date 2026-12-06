import {test,expect} from '@playwright/test'
import { UserRegistration } from '../pages/RegisterValidation'

import { SortPage } from '../pages/SortByPricePage';



const emptyErrors=[
        {field:'FirstName',message:'First name is required.'},
        {field:'LastName',message:'Last name is required.'},
        {field:'Email',message:'Email is required.'},
        {field:'Password',message:'Password is required.'},
        {field:'ConfirmPassword',message:'Password is required.'}

    ]

test("Empty form case",async({page})=>{

    let sort =new SortPage(page)
    await sort.open();
    let register=new UserRegistration(page);
    await register.open_RegistrationLink();
    await register.click_RegisterBtn()

    for(const {field,message} of emptyErrors)
    {
        await expect(register.getValidation(field)).toHaveText(message)

    }

})


const EmailChecks=[

    { email: '',     message: 'Email is required.' },
    { email: 'abc',  message: 'Wrong email' },
    { email: 'abc@', message: 'Wrong email' },
]
test("Wrong email",async({page})=>{

    let sort =new SortPage(page)
    await sort.open();
    let register=new UserRegistration(page);
    await register.open_RegistrationLink();
    await register.VerifyGender()
    await register.Verify_FirstName('Dinesh1')
    await register.Verify_LastName('Umale1')

    for(const {email,message} of EmailChecks)
    {
        await register.enterEmail(email)                                     // 1. type the email
        await register.click_RegisterBtn()                                   // 2. submit so the page validates it
        await expect(register.getValidation('Email')).toHaveText(message)    // 3. check the message under Email
    }

    // a valid email should show no message
    await register.enterEmail('test@mail.com')
    await register.click_RegisterBtn()                                       // re-validate, fill() alone doesn't trigger it
    await expect(register.getValidation('Email')).toBeEmpty()

})