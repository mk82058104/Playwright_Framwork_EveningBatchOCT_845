import {test} from '@playwright/test'
import { LoginPage } from '../../page/LoginPage'
import { HomePage } from '../../page/HomePage'
import { getTestData } from '../../utils/dataReader'
import { fillInput,checkEle,hoverOnEle } from '../../utils/uiHelper'
import {assertVisible} from '../../utils/assertHelper'
import{getEnv} from '../../utils/envReader'

test('login app' , async ({page})=>{
    //get Env 

    const baseUrl=getEnv('BASE_URL');
   //get data From json file
    const loginData= getTestData('login');
    
    //Page object
    const loginpage=new LoginPage(page);
    const homepage=new HomePage(page);
   
    await page.goto(baseUrl);
    await loginpage.loginAPP(loginData.username,loginData.password);
    await assertVisible(homepage.homeScreen);

    //Send Sing off 
    
})