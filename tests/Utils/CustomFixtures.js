import {test as base} from "@playwright/test"
const creds = {userEmail:"k.velu93@gmail.com",userPassword:"Raj@1993"}
const orderPayload = {orders:[{country:"Cuba",productOrderedId:"6960eae1c941646b7a8b3ed3"}]}
let token
let orderID
export const customtest = base.extend({
    authenticatedPage : async({page},use)=>{
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
        await page.locator('#userEmail').fill("k.velu93@gmail.com")
        await page.locator('[id="userPassword"]').fill("Raj@1993")
        await page.locator('[name="login"]').click()
        await page.locator(".card-body").last().waitFor()
        await use(page)
    },
    createOrder : async({request},use)=>{
        //const apiContext=await request.newContext()
            const apiLoginResponse = await request.post("https://rahulshettyacademy.com/api/ecom/auth/login",
                {
                    data:creds
                })
                 const apiLoginResJson=await apiLoginResponse.json()
                 token=apiLoginResJson.token
            const apiPlaceOrderResponse=await request.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
                {
                    data : orderPayload,
                    headers: {
                        'Authorization' : token,
                        'content-type' : 'application/json'
                    }
                })
            const apiOrderPlacedResJson=await apiPlaceOrderResponse.json()
            //console.log(apiOrderPlacedResJson)
            orderID=apiOrderPlacedResJson.orders[0]
            await use({orderID,token})
    }
})