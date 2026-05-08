export class WebTablesPage{


    constructor(page){
     
        this.page = page;
        this.elementSidebar = page.locator('//div[@class="card-body"]//h5[text()="Elements"]');
        this.webTableSideBar = page.locator('//span[text()="Web Tables"]');
        this.rows = page.locator('//div[@class="rt-table"]//div[@class="rt-tbody"]//div[@role="row"]');
        
    }

    async getTableContent(){
 
        await this.elementSidebar.click();
        await this.page.waitForTimeout(2000);
        await this.webTableSideBar.click();
        const rowLength = await this.rows.count();
        let tableContent = [];
        for(let row=0; row<rowLength;row++){
          
             let rowValues = await this.rows.nth(row).locator('//div[@class="rt-td"]').allInnerTexts();
              tableContent.push(rowValues);
        }
        return tableContent;

    }

}