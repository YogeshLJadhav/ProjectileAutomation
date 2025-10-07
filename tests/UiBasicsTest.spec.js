const {test} =require("@playwright/test");


test('browser Script',async ({browser})=>
{
    //chrome plugins cookies.
const context= await browser.newContext();
const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log(await page.title());
});

test('page Script',async ({page})=>
{
    
await page.goto("https://google.com");
//get Title-assertion
console.log(await page.title());
});