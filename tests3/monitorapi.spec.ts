import {test,expect} from "@playwright/test"

test.skip("Check api",async function ({request})
{   
    test.setTimeout(0)
    while(true)
    {
    const start = Date.now()    
    const response = await request.get("https://restful-booker.herokuapp.com/ping")
    const end = Date.now()
    const duration = end-start
    if (duration>2000)
    {
        throw new Error(`API resp slow${duration}`)
    }
    else
    {
        console.log(`Total duration resp is ${duration}`)
    }
    const status = response.status()
    console.log(`Response code is ${status}`);
    expect(status).toBe(201)
    }
})
