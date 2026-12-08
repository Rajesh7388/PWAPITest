import{test,expect} from '@playwright/test';

test.skip('Post API with token', async function ({request})
{
    const authdata={
        "username":"admin",
        "password":"password123"
    }    
    const response=await request.post('https://restful-booker.herokuapp.com/auth',{headers:{"Content-Type": "application/json"},data:authdata})
    console.log(response.status());
    console.log(await response.json());
    const responseData=await response.json();
    expect(responseData.token).not.toBeNull();
})
test('Post API with BookingId', async function ({request})
{
    const bookingData={
        "firstname":"Rajesh",
        "lastname":"Vaithialingam",
        "totalprice":1000,
        "depositpaid":true,
        "bookingdates":{
            "checkin":"2026-01-01",
            "checkout":"2026-01-02"
        },
        "additionalneeds":"Lunch"
    }    
    const response=await request.post('https://restful-booker.herokuapp.com/booking',{headers:{"Content-Type": "application/json"},data:bookingData})
    console.log(response.status());
    const responseData=await response.json();
    console.log(responseData);
    expect(responseData.bookingid).not.toBeNull();
    expect(responseData.booking.firstname).toBe(bookingData.firstname);
})