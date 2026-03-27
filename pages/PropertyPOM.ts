import { Page } from "@playwright/test";

class PropertyPOM{
    page : Page;
    constructor(page : Page){
        this.page = page;
    }
    async selectBHK(bhk : string){
        await this.page.locator("//[@class='accordion_content__accord_inner  input_placeholder_completed']");
    }
}