import {test,expect} from '@playwright/test';

const URL = "https://www.99acres.com/search/property/buy/hyderabad?city=269&keyword=hyderabad&preference=S&area_unit=1&res_com=R";
/*
goto url
select filter BHK
retrive bhk from locaters
assert
*/
test("To validate the sorting functionality by sorting properties by BHK", async({page}) =>{
    await page.goto(URL);
    const locators = await page.locator("//div[@datalabel='BEDROOM_CLUSTER']");
    console.log(await locators.textContent());
    const loc = await page.locator("//span[@class='tupleNew__area1Type'][contains(text(), 'BHK')]").allTextContents();
    console.log(loc);
});