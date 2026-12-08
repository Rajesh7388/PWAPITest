import{test,expect}from '@playwright/test';
test('Put API with BookingId', async function ({request})
{
    const authdata={
        "username":"admin",
        "password":"password123"
    }    

    const response = await request.post('https://restful-booker.herokuapp.com/auth',
        {headers:{"Content-Type": "application/json"},
        data:authdata})
        const jsonresponse = await response.json();
        const token = jsonresponse.token;
        console.log("Token is: " + token);

        const newBookingData = {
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

            const updatedbookingdata={
    firstname: 'Rajesh',
    lastname: 'Vaithialingam',
    totalprice: 4000,
    depositpaid: false,
    bookingdates: { checkin: '2026-05-05', checkout: '2026-05-06' },
    additionalneeds: 'Lunch'
  
}
            const updatedresponse = await request.put("https://restful-booker.herokuapp.com/booking/"+bookingID,
            {headers:{"Content-Type": "application/json","Accept":"application/json","Cookie": "token=" + token},
            data:updatedbookingdata})

            const updatedresponsejson = await updatedresponse.json()
            console.log (updatedresponsejson);

         
})
