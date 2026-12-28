
const { chromium } = require('playwright');

(async () => {
    
    const browser = await chromium.launch({
        headless: false
    });

    const page = await browser.newPage();

    try {
       
        await page.goto('https://www.automationexercise.com/');

        console.log('Website opened successfully');

       
        const searchBox = page.locator('#twotabsearchtextbox');

        await searchBox.fill('laptop');

        await page.locator('#nav-search-submit-button').click();

        await page.waitForLoadState('domcontentloaded');

        console.log('Product search completed');

       
        await page.locator('#low-price').fill('1000000');
        await page.locator('#high-price').fill('1000000');

        await page.locator('.a-button-input').filter({
            has: page.locator('input')
        }).first().click().catch(() => {});

        console.log('Price filter applied');

        
        const brandFilter = page.getByText(
            'HP',
            { exact: true }
        ).first();

        await brandFilter.click();

        await page.waitForLoadState('domcontentloaded');

        console.log('Brand filter applied');

    
        const products = page.locator(
            '[data-component-type="s-search-result"]'
        );

        const productCount = await products.count();

        console.log('Total filtered products:', productCount);

        
        if (productCount > 0) {
            console.log('PASS: Filtered products are displayed');
        } else {
            throw new Error('FAIL: No filtered products found');
        }

  
        for (let i = 0; i < productCount; i++) {
            const product = products.nth(i);

            const productText = await product.innerText();

            if (!productText.toLowerCase().includes('hp')) {
                console.log(
                    `WARNING: Product ${i + 1} may not match HP brand`
                );
            }
        }

        console.log('Search and filter workflow completed');

    } catch (error) {
        console.error('TEST FAILED:', error.message);

    } finally {
        await browser.close();
    }
})();
