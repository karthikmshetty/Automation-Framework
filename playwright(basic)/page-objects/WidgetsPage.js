export class WidgetsPage{

    constructor(page){
        this.page = page;
        this.widgetsMain = page.locator('//h5[text()="Widgets"]');
        this.widgetSideButton = page.locator('//*[name()="svg"]//*[name()="path" and @fill="none"]/ancestor::div[@class="element-group"]//div[text()="Widgets"]');
    }


    async doubtClickWidgets(){
        await this.widgetsMain.click();
        await this.widgetSideButton.dblclick(); /* here we are clicking twice. if you want to
                                                   right click,  click({ button: 'right' })  */ 


    }

}