const{test,expect} = require("@playwright/test")
const {SimpleFormpage} = require("../Pages/SimpleFormpage");
const {DagandDropSlider} = require("../Pages/Dragand DropSlider");
const {Inputformsubmit} = require("../Pages/InpurFormSubmit");
const dataset = JSON.parse(JSON.stringify(require("../Placeholdertestdata.json")));
test.describe.configure({ mode: 'parallel' });
/*test.beforeEach('website login',async({browser,page}) =>
{
await page.goto("https://www.lambdatest.com/selenium-playground");
})
*/
test('Simple form Dmeo',async({page}) =>
{
const simpleformpage = new SimpleFormpage(page);
const Result = await simpleformpage.simpleformdemo(dataset.string1);
console.log("Entered String:  " + dataset.string1);
console.log("Displayed String: " + Result);
const match = dataset.string1===Result;
if (match == true  )
{console.log("Both entered and displayed are same" )}
else
{console.log("not matcheddd");
}
})
test('DagandDropSlider',async({page}) =>
    {
    const DragandDropSlider = new DagandDropSlider(page);
    const Capturedvalue = await DragandDropSlider.DragandDrop(dataset.sliderValue);
    console.log("Slider Value to be selected iss: " + dataset.sliderValue)
    console.log("Captured Value is: " + Capturedvalue)
    expect (await page.locator("#rangeSuccess").textContent()).toBe(dataset.sliderValue);
    
    })
test('Inputformsubmit',async({page}) =>
    {
    const inputformsubmit = new Inputformsubmit(page);
    const successmessage = await inputformsubmit.InputForm(dataset.formsubmit);
    console.log("Success Message after form submission is : " + "'" + successmessage + "'");
    expect (successmessage).toContain("Thanks for contacting us, we will get back to you shortly.");    
    })  

test('Alertpopup',async({page}) => 
      {
        await page.getByRole("link",{name:'Javascript Alerts'}).click();
        await page.pause();
       
         page.on('dialog', async dialog => {
          //await page.waitForTimeout(200);
          //const ss = page.screenshot({path:'./Screenshots/Alertpopup.png',fullPage:true});
          
          await console.log("Alert message is: " + dialog.message());
          await dialog.accept("Playwright Automation testing" );
          
        });
         await page.getByRole('button',{name:'Click Me'}).nth(2).click();
         
        
        })
test('frames',async({page,context}) =>
          {
            await page.goto("https://www.lambdatest.com/selenium-playground/iframe-demo");
            await page.pause();
            const framepage = page.frameLocator("#iFrame1")
            await framepage.getByRole('button', { name: '𝐁' }).click();
            await framepage.getByRole('button', { name: '𝐔' }).click();
            await framepage.getByText('Your content.').fill("This is iframe testing using Playwright");
            const TextEneterd = await framepage.locator(".rsw-ce").textContent();
            console.log("Text entered in iframe is: " + TextEneterdin);
          })
        

test.only("excel validation",async({page}) =>
          {
            const Exceljs = require("exceljs");
            const workbook = new Exceljs.Workbook();
            await workbook.xlsx.readFile("./SampleData.xlsx");
            const worksheet = workbook.getWorksheet("Sheet3");
            const rowcount = worksheet.rowCount;
            const columncount = worksheet.columnCount;
            console.log("Number of rows in excel sheet: " + rowcount);
            console.log("Number of columns in excel sheet: " + columncount);
            worksheet.eachRow((row,rownumber) => {
            console.log("Row Number: " + rownumber);
              row.eachCell((cell,cellnumber) =>
              {
                console.log( "Cellvalue" + cell.value);
              })
            }); 

        })