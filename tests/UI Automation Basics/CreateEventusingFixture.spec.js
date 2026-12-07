import { customtest } from "../Utils/EventCreationFixture.js"
import { expect } from "@playwright/test";
 
customtest("Event created?",async({authenticatedPage, createEvent})=>{
    await authenticatedPage.goto("https://eventhub.rahulshettyacademy.com/")
    await expect(authenticatedPage.getByText(createEvent)).toBeVisible()
})