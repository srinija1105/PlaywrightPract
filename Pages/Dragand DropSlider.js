const { expect } = require('@playwright/test');
class DagandDropSlider {

constructor(page){

    this.page = page;
    
}
async DragandDrop(sliderValue){
    
    await this.page.getByRole("link",{name:'Drag & Drop Sliders'}).click();
    await this.page.waitForSelector('#slider3');
    await this.page.locator('#slider3').getByRole('slider').fill(sliderValue);
    const CapturedValue = await this.page.locator('#rangeSuccess').textContent();
    await this.page.locator('#rangeSuccess').screenshot({path:`./Screenshots/DragandDropSlider_${sliderValue}.png`});
    return CapturedValue;
}
}
module.exports = {DagandDropSlider};