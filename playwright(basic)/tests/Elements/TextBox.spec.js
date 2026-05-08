import { test,expect } from "@playwright/test";
import { TextBoxPage } from "../../page-objects/TextBoxPage.js";
let textBoxPage;
let data = JSON.parse(JSON.stringify(require('../../testData/textBoxTestData.json'))) // Convert to JSON --> String --> Object


test.describe('Smoke Tests @smoke',()=>{

    test.beforeAll(()=>{
     console.log('-- Before All Hooks --');
     // We can write code to connect AWS or DB
     
    });
    test.beforeEach(async({page})=>{
        console.log('-- Before Each Hooks --');
        // We can write code to launch browser and navigate to URL
        await page.goto(process.env.BASE_URL); 
        textBoxPage = new TextBoxPage(page);
    })

    test(`Validate clickOnElementSideBar`,async({page})=>{
        //await  page.locator('//div[@class="card-body"]//h5[text()="Elements"]').click();
        await textBoxPage.clickOnElementSideBar();
        await  page.waitForTimeout(2000);
        console.log(`Test Passed... `);
    });

    for(const dataSet of data.formSubmissionData){
    test(`Validate Text Submition : ${dataSet.name}`,async({page})=>{
        await textBoxPage.submitTextForm(dataSet.name);
        let actualText = await textBoxPage.getSubmittedText();
        expect(actualText).toContain(dataSet.name);  // toEqual() for exact match
    })
}



});