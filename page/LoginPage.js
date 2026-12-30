import { fillInput, clickOnEle } from '../utils/uiHelper'

export class LoginPage{
    //
    constructor(page){
        this.page=page;
        this.loginLink=page.getByRole('link', { name: 'Log in' });
        this.userInput=page.getByRole('textbox', { name: 'Email:' });
        this.userPassword=page.getByLabel('Password:');
        this.loginButton= page.locator('input.button-1.login-button');

      }

    /*
      async  loginAPP(username,password) {
        await this.loginLink.click();
        await this.userInput.fill(username);
        await this.userPassword.fill(password);
        await this.loginButton.click();
      }
      */

     
      async  loginAPP(username,password) {
        // await this.loginLink.click();
        // await this.userInput.fill(username);
        // await this.userPassword.fill(password);
        // await this.loginButton.click();

        await  clickOnEle(this.loginLink);
        await  fillInput(this.userInput,username);
        await  fillInput(this.userPassword,password);
        await  clickOnEle(this.loginButton);

      }
     
}

//Until - you are already working -your taks is add new test in week in day -50 test 
//Selenium Rest Assured AI - alot experment Infra level -I will review - Agentic AI Agent 
//Jan & Feb Playwright after Start work on Agentic QA