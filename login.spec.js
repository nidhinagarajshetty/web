const {test,expect} = require('@playwright/test');
test('Login Automation',async ({page})=>{
 await page.goto('https://the-internet.herokuapp.com/login');
 console.log("login page opened");

 await page.locator('#username').fill('tomsmith');
 console.log('username entered');

 await page.locator('#password').fill('SuperSecretPassword!');
 console.log('password entered');

 await page.locator('button[type="submit"]').click();
 console.log("login button clicked");

 await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
 console.log("success message verified!");

 await page.waitForTimeout(10000);

 await expect(page.locator('a[href="/logout"]')).toBeVisible();
 console.log("logout button verified");
 console.log('login automation verified successfully');


});