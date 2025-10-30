const { expect } = require('@playwright/test');
class SimpleFormpage {

constructor(page){

    this.page = page;
}
async simpleformdemo(text){
await this.page.getByRole("link",{name:'Simple Form Demo'}).click();
await this.page.getByRole("textbox",{name:'Please enter your Message'}).fill(text);
await this.page.getByRole("button",{name:'Get Checked Value'}).click();
await this.page.waitForSelector('#message');
const Result = await this.page.locator("#message").textContent();
return Result;
}
}
module.exports = {SimpleFormpage};