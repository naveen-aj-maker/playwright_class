import {test} from "@playwright/test"

test('organizations',async({page})=>{
    // login
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()   

    //creating organizations
    await page.getByRole('link',{name:'Organization'}).click()
    await page.getByRole('link',{name:'Create Organization...'}).click()
    await page.locator("//input[@name='accountname']").fill('Atlaa')
    let organizationname = await page.locator("//input[@name='accountname']").inputValue()
    await page.locator('//input[@name="website"]').fill('atlaa@atlaa.com')
    //await page.locator('//input[@name="tickersymbol"]').fill('red')
    await page.locator('//input[@name="employees"]').fill('16')
    await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()

    //validation
    let valid = await page.locator('//span[@id="dtlview_Organization Name"]') .textContent()
    if(organizationname===valid){
        console.log('organization is created');
    }else{
        console.log('organization is not created');
    }
})