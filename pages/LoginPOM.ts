import { expect, Page} from '@playwright/test';

export class LoginPOM{
    readonly page : Page;
    readonly usernameinput;
    readonly passwordinput;
    readonly loginButton;

    constructor(page : Page){
        this.page = page;
        this.usernameinput = page.getByPlaceholder("Username");
        this.passwordinput = page.getByPlaceholder("Password")
        this.loginButton = page.getByText("Login");
    }
    async performLoginAction(username : string , password : string ){
        await this.usernameinput.fill(username);
        await this.passwordinput.fill(password);
        await this.loginButton.click();
    }
}