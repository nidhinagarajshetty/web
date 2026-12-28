const {test,expect} = require('@playwright/test');
test('Form Submission Automation',async ({page})=>{

    await page.goto('https://demoqa.com/automation-practice-form');
    console.log("Step 1: Practice form opened");

    await page.locator('input[placeholder="First Name"]').fill('Steve');
    console.log('First Name entered');

    // await page.waitForTimeout(3000);

    await page.locator('input[placeholder="Last Name"]').fill('smith');
    console.log("Last name entered");

    await page.locator('#userEmail').fill("Steve@example.com")
    console.log("Email entered!");

    await page.locator('label[for="gender-radio-1"]').click();
    console.log("Gender selected");

    await page.locator('input[placeholder="Mobile Number"]').fill('9876543210');
    console.log("Mobile number entered");

    await page.locator('#dateOfBirthInput').fill("12 Dec 2026");
    console.log("Date entered");

    await page.locator('#subjectsInput').fill('Maths')
    await page.locator('#subjectsInput').press('Enter');
    console.log("Subjects selected");

    await page.locator('label[for="hobbies-checkbox-2"]').click();
    console.log("Hobby selected")
     
    await page.locator('#uploadPicture').setInputFiles('tests/parrot.jpg');
    console.log("Picture uploaded");

    await page.locator('#currentAddress').fill("NIPE, Padil");
    console.log("Address entered");

    await page.locator('#state').click();
    await page.getByText('NCR',{exact :true }).click();
    console.log("state selected");

     
    await page.locator("#submit").click();
    console.log("Submitted")

    await expect(page.locator('#example-modal-sizes-title-lg'))
    .toHaveText('Thanks for submitting the form');
    console.log("Submission successful");

    console.log("------------------------------");
    console.log('Test passed');
    console.log("Form automation completed");

    await page.waitForTimeout(10000);

});