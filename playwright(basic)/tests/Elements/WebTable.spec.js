import {test,expect} from '@playwright/test'
import {WebTablesPage} from '../../page-objects/WebTablesPage'
let webTablesPage;

test.describe(`Smoke Tests Suite : @smoke`,async()=>{


    test.beforeEach(`Before Each`,async({page})=>{
        await page.goto(process.env.BASE_URL);
        webTablesPage = new WebTablesPage(page);

    });

    test('Validate Table content',async({page})=>{

        let tableData = await webTablesPage.getTableContent();
        for (const row of tableData) {
          console.log(row);           // whole row as array
          for (const value of row) {  // each cell in that row
          console.log(value);
    }
  }
    
})


})