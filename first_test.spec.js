const{test,expect}=require('@playwright/test');

test('my test', async ({page}) => {
  await page.goto('https://www.google.com/');

  await expect(page).toHaveTitle('Google');

  console.log('Test completed successfully');
  
  await page.pause();
});

