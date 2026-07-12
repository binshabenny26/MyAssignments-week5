import test from "@playwright/test";
import login from '../../util/leaftap.json'

for(let value of login){
    test(`Learn to read json file ${value.TestCaseId}`,async({page})=>{
    await page.goto('https://leaftaps.com/opentaps/control/main')
    await page.locator('#username').fill("DemoCSR")
    await page.locator('#password').fill("crmsfa")
    await page.locator('.decorativeSubmit').click()
    await page.locator('#label > a').click()
    await page.locator('//a[text()="Leads"]').click()
    await page.locator('//a[text()="Create Lead"]').click()
    await page.locator('#createLeadForm_companyName').fill("Testleaf")
    await page.locator('#createLeadForm_firstName').fill("Binsha")
    await page.locator('#createLeadForm_lastName').fill("Ashish")
    await page.locator('#createLeadForm_dataSourceId').selectOption({label:"Conference"})
    await page.locator('#createLeadForm_marketingCampaignId').selectOption({label:value.marketingCampaignId})

      let MarketCampaign=page.locator(`(//select[@id="createLeadForm_marketingCampaignId"])/option`)
    let CountMC=await MarketCampaign.count()
    console.log(`The toatal values in Market Campaign is ${CountMC}`)

    await page.locator('#createLeadForm_industryEnumId').selectOption({label:"General Services"})
    await page.locator('#createLeadForm_currencyUomId').selectOption({label:"INR - Indian Rupee"})
   // await page.locator('#createLeadForm_generalStateProvinceGeoId').selectOption({label:"KERALA"})
    
    let State=page.locator(`(//select[@id="createLeadForm_generalStateProvinceGeoId"])/option`)
    let CountState=await State.count()
    console.log(`The No. of States present are ${CountState}`)

    await page.locator('#createLeadForm_generalCountryGeoId').selectOption({label:"India"})
    await page.locator('.smallSubmit').click()
    

    })

}