
async function get(){

    let url = "https://fakerapi.it/api/v2/books?_quantity=3";
    let response = await Server.Connector.HttpClient.GetAsync(url);
    
    let output = JSON.parse(response);
    let output2 = JSON.parse(JSON.parse(response).Body).data
    
    return JSON.stringify({ status: "Goody", out: output });

}




// async function get(){

//     let url = "https://jsonplaceholder.typicode.com/users";
//     let response = await Server.Connector.HttpClient.GetAsync(url);
//     let output = JSON.parse(response);

//     return JSON.stringify({ status: "All Good", out:output });
// }


// async function get(){

//     let url = "https://reqres.in/api/users?page=2"
//     let header = {"x-api-key": "free_user_3Lyc5A3Vbn81Beb17vFjnT4Km3W" };
//     let response = await Server.Connector.HttpClient.GetAsync(url, header);

//     let output = JSON.parse(response);
//     return JSON.stringify({ status: "Awesome" , out: output });

// }