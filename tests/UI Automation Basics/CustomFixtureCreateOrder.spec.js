import {customtest} from "../Utils/CustomFixtures.js";
import {expect} from "@playwright/test"
customtest("Fixture", async({authenticatedPage,createOrder})=>{
    await authenticatedPage.goto("https://rahulshettyacademy.com/client/#/dashboard/myorders")
    await expect(authenticatedPage.getByText(createOrder.orderID)).toBeVisible()
})