import{test,expect} from '@playwright/test'
let token;
let userId;
let uniqueUser = "testUser" + Date.now();

test('POST : create user and get  Token',async({request})=>{
   // Step 1: Create User
  const createUser = await request.post("https://demoqa.com/Account/v1/User", {
    data: {
      userName: uniqueUser,  // username must be unique
      password: "Test@1234"
    }
  });
  expect(createUser.status()).toBe(201);    // check status
  const userBody = await createUser.json(); // convert to JSON
  console.log("User created:", userBody);   // print response
  userId = userBody.userID;   // save userId for next test(request chaining)


   // Step 2: Generate Token
   const response= await request.post("https://demoqa.com/Account/v1/GenerateToken",{
        data:{
         userName: uniqueUser,
         password: "Test@1234"
        }
    });

  expect(response.status()).toBe(200);   // check status
  const body = await response.json();    // convert to JSON
  console.log(body);                     // print response
  expect(body.token).toBeTruthy();       // validate token exists
  token = body.token; // request chaining
});



// This covered path param and qyery param also
test("GET : get request validation",async({request})=>{
    const response = await request.get( `https://demoqa.com/Account/v1/User/${userId}`,{
            headers: {
      Authorization: `Bearer ${token}`         /*  We can add query param like this
                                                    params: {
                                                         page: 1,
                                                         limit: 10,
                                                         search: "demo"
                                                          }*/
    }
});

  expect(response.status()).toBe(200);
  const jsonBody = await response.json();
  console.log(jsonBody);
})