import{test,expect}from '@playwright/test';
test('Delete Example', async function ({request})
{
    const authdata=
        {
        "username":"admin",
        "password":"password123"
        }    

    const response = await request.post('https://restful-booker.herokuapp.com/auth',
        {headers:{"Content-Type": "application/json"},
        data:authdata})
        const jsonresponse = await response.json();
        const token = jsonresponse.token;
        console.log("Token is: " + token);

        const newBookingData = 
        {
            "firstname": "Rajesh",
            "lastname": "Vaithialingam",
            "totalprice": 3000,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2026-01-01",
                "checkout": "2026-01-02"
            },
            "additionalneeds": "Dinner"
        };

        const newBookingResponse = await request.post('https://restful-booker.herokuapp.com/booking',
            {headers:{"Content-Type": "application/json","Cookie": "token=" + token},
            data:newBookingData})
            
            const newbookrespjson = await newBookingResponse.json()
            const bookingID = newbookrespjson.bookingid
            console.log(newbookrespjson)
            console.log("new booking id:" + bookingID)
            console.log("**********************");
            
        const deleteresponse = await request.delete("https://restful-booker.herokuapp.com/booking/"+bookingID,
        {headers:{"Content-Type": "application/json","Cookie": "token=" + token}})
        console.log(deleteresponse.status()) 
        expect(deleteresponse.status()).toBe(201);
        console.log(deleteresponse.statusText())
        expect(deleteresponse.statusText()).toBe("Created")
        console.log("**********************");

        const getresponse = await request.get("https://restful-booker.herokuapp.com/booking/"+bookingID)
        console.log(getresponse.status())
        expect(getresponse.status()).toBe(404)
        console.log(getresponse.statusText())
        expect(getresponse.statusText()).toBe("Not Found")
})
