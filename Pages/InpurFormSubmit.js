const { expect } = require('@playwright/test');
class Inputformsubmit {

constructor(page){

    this.page = page;
    
}
async InputForm(formsubmit){
   
    await this.page.getByRole("link",{name:'Input Form Submit'}).click();
    await this.page.getByRole('textbox', { name: 'Name' }).fill(formsubmit.name);
    await this.page.getByRole('textbox', { name: 'Email' }).fill(formsubmit.email);
    await this.page.getByRole('textbox', { name: 'Password' }).fill( formsubmit.password);
    await this.page.getByRole('textbox', { name: 'Company' }).fill(formsubmit.company);    
    await this.page.getByRole('textbox', { name: 'Website' }).fill(formsubmit.website);
    await this.page.getByRole('textbox', { name: 'City', exact: true  }).fill(formsubmit.city);
    await this.page.getByRole('textbox', { name: 'Address 1' }).fill(formsubmit.address1);
    await this.page.getByRole('textbox', { name: 'Address 2' }).fill(formsubmit.address2);
    await this.page.getByRole('textbox', { name: 'State' }).fill(formsubmit.state );
    await this.page.getByRole('textbox', { name: 'Zip Code' }).fill(formsubmit.zip);
    await this.page.getByRole('button',{name:'Submit'}).click()
     const successmessage = await this.page.locator(".success-msg").textContent();
     return successmessage;

}
}
module.exports = {Inputformsubmit};