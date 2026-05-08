import {test,expect} from '@playwright/test'
import {WidgetsPage} from '../../page-objects/WidgetsPage';
let widgets;

test.describe("Smoke Tests : @smoke",()=>{

    test.beforeAll(()=>{
     console.log('-- Before All Hooks --');
     // We can write code to connect AWS or DB
     
    });
    test.beforeEach(async({page})=>{
        console.log('-- Before Each Hooks --');
        // We can write code to launch browser and navigate to URL
        await page.goto(process.env.BASE_URL);
        widgets = new WidgetsPage(page);
    })

    test(`Validate DoubleClick `,async({page})=>{
    await widgets.doubtClickWidgets();
    await page.waitForTimeout(2000);


    })

})