import test from "@playwright/test";
import dotenv from 'dotenv'
import login from '../../util/leaftap.json'

let filename = process.env.envFile || 'QA' || 'Prod'

dotenv.config({path:`Util/${filename}.env`})

for(let value of login){

test(`Read json and env files ${value.TestCaseId}`,async({page})=>{


    await page.goto(process.env.L_URL as string)
    await page.locator('#username').fill(process.env.L_UserName as string)
    await page.locator('#password').fill(process.env.L_Password as string)
    await page.locator('.decorativeSubmit').click()
    await page.locator('#label > a').click()
    await page.locator('//a[text()="Leads"]').click()
    await page.locator('//a[text()="Create Lead"]').click()
    await page.locator('#createLeadForm_companyName').fill("Testleaf")
    await page.locator('#createLeadForm_firstName').fill("Binsha")
    await page.locator('#createLeadForm_lastName').fill("Ashish")
    await page.locator('#createLeadForm_dataSourceId').selectOption({label:"Conference"})
    await page.locator('#createLeadForm_marketingCampaignId').selectOption({label:value.marketingCampaignId})

    let MarketCampaign=page.locator('#createLeadForm_marketingCampaignId option')
    let CountMC=await MarketCampaign.count()
    console.log(`The total values in Market Campaign is ${CountMC}`)

    await page.locator('#createLeadForm_industryEnumId').selectOption({label:"General Services"})
    await page.locator('#createLeadForm_currencyUomId').selectOption({label:"INR - Indian Rupee"})
   // await page.locator('#createLeadForm_generalStateProvinceGeoId').selectOption({label:"KERALA"})
    
    let State=page.locator('#createLeadForm_generalStateProvinceGeoId option')
    let CountState=await State.count()
    console.log(`The No. of States present are ${CountState}`)

    await page.locator('#createLeadForm_generalCountryGeoId').selectOption({label:"India"})
    await page.locator('.smallSubmit').click()
    

    })
}
