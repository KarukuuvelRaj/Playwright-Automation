import {test as base} from "@playwright/test"
const loginPayload = {email: "john@gmail.com",password: "Raj@1993"}
const createEventPayload = {title:"Raj New Event",description:"",category:"Conference",venue:"Chennai",city:"Chennai",eventDate:"2026-12-18T12:30:00.000Z",price:500,totalSeats:500}
let eventTitle
let token
export const customtest=base.extend({
    authenticatedPage : async({page},use)=>{
        await page.goto("https://eventhub.rahulshettyacademy.com/login")
        await page.locator("#email").fill(loginPayload.email)
        await page.locator("#password").fill(loginPayload.password)
        await page.locator("#login-btn").click()
        await page.locator("#event-card").last().waitFor()
        await page.goto("https://eventhub.rahulshettyacademy.com/events")
        await use(page)
        await page.close()
    },
    createEvent : async({request},use)=>{
        const loginResponse=await request.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login",
            {
                data: loginPayload
            }
        )
        const loginJson=await loginResponse.json()
        token = loginJson.token
        const eventResponse=await request.post("https://api.eventhub.rahulshettyacademy.com/api/events",
            {
                data : createEventPayload,
                headers : {
                    'Authorization': `Bearer ${token}`
                }
            }
        )
        const eventJson = await eventResponse.json()
        eventTitle = await eventJson.data.title
        await use(eventTitle)
    }
})