import { Page } from "@playwright/test";

export class loginclass {
    constructor(page){
        this.page = page
        this.username = page.locator('//input[@name="user_name"]')
        this.password = page.locator('//input[@name="user_password"]')
        this.button = page.getByRole('button',{name:'Login'})
    }
    async launchurl(url){
        await this.page.goto(url)
    }
    async detail (user_name,user_password){
        await this.username.fill(user_name)
        await this.password.fill(user_password)
        await this.button.click()
    }
}
