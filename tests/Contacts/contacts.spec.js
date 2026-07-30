import{test} from '@playwright/test'

test('contact',async({page})=>{
    test.slow()
    // login
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()   

    //creating Contact
    await page.getByRole('link',{name:'Contacts'}).click()
    await page.getByRole('link',{name:'Create Contact...'}).click()
    await page.locator('//select[@name="salutationtype"]').selectOption({value:'Mr.'})
    await page.locator('//input[@name="firstname"]').fill('Naveen')
    await page.locator('//input[@name="lastname"]').fill('Arjunan')
    let lastname = await page.locator('//input[@name="lastname"]').inputValue()
    //await page.locator('//input[@name="account_name"]').fill('Atlaa')
    await page.locator('//input[@name="assistantphone"]').fill('701088')
    await page.locator('#jscal_trigger_birthday').click()
    let today = new Date();
    let date1 = today.getDate()
    let month1 = today.toLocaleString('en-US',{month:'long'});
    let year = today.getFullYear();
    await page.locator(`//td[text()="${month1}, ${year}"]/ancestor::table//td[text()=${date1}]`).click()
    await page.waitForTimeout(3000)
    await page.locator('//input[@type="submit"][2]').click()



    //validation
    let valid = await page.locator('//span[@id="dtlview_Last Name"]').textContent()
    if(lastname===valid){
        console.log('Contacts is created');
    }else{
        console.log('Contacts is not created');
    }
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()

    await page.locator('//a[text()="Sign Out"]').click()
})