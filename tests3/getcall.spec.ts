import {test,expect} from '@playwright/test';

test('Test Get API', async function ({request}){

    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    const responseBody = await response.body();
    expect(responseBody).not.toBeNull();
    console.log(responseBody);
    const responseJson = await response.json();
    expect(responseJson).toHaveProperty('userId', 1);
    expect(responseJson).toHaveProperty('id', 1);
    expect(responseJson).toHaveProperty('title', 'sunt aut facere repellat provident occaecati excepturi optio reprehenderit');
    console.log(responseJson);
    const responseheaders = await response.headers();
    //console.log(responseheaders);
    const respheadarray = response.headersArray();
    //console.log(respheadarray);
    const responsestatus = await response.status();
    expect(responsestatus).toBe(200);
    console.log(responsestatus);
    const reststatustext = await response.statusText();
    expect(reststatustext).toBe('OK');
    console.log(reststatustext);
});
