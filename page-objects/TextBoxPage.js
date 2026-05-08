export class TextBoxPage {
    constructor(page){
        this.page = page;
        this.elementSidebar = page.locator('//div[@class="card-body"]//h5[text()="Elements"]');
        this.textBoxButton = page.locator('//*[name()="svg"]/following-sibling::span[text()="Text Box"]');
        this.fullNameInputField = page.locator('//input[@id="userName"]');
        this.submitButton = page.locator('//button[@id="submit"]');
        this.submittedText = page.locator('//p[@id="name"]');
    }

    async clickOnElementSideBar(){
       await this.elementSidebar.click();
    }

    async submitTextForm(fullName){
        await this.elementSidebar.click();
        await this.textBoxButton.click();
        await this.fullNameInputField.fill(fullName);
        await this.submitButton.click();
    }

    async getSubmittedText()
    {
        let text = await this.submittedText.innerText();
        return text
    }
}