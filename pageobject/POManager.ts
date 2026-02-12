import {Page} from '@playwright/test';
import { LoginPage} from './auth/LoginPage';
import { RegistrationPage } from './auth/RegistrationPage';

export class POManager
{
    loginPage: LoginPage;
    registrationPage: RegistrationPage;
    
    page: Page;
    constructor(page:Page) {
        
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.registrationPage = new RegistrationPage(this.page);

    }

    getLoginPage()
{
    return this.loginPage;
}

    getRegistrationPage()
{
    return this.registrationPage;
}



}
module.exports = {POManager};