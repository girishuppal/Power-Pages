
// // JSON Placeholder API
// async function get() {
//     try {
//         let url = "https://jsonplaceholder.typicode.com/users"
//         let response = await Server.Connector.HttpClient.GetAsync(url);
//         let output = JSON.parse(response);

//         return JSON.stringify({ status: "success", out: output });
//     }
//     catch (err) {
//         Server.Logger.Error("GET failed: " + err.message);
//     }
// }

// // Req Res API
// async function get() {
//     try {
//         let url = "https://reqres.in/api/collections/products/records?project_id=57512"
//         let header = { "x-api-key": "free_user_3LexklbzuHyqYE7tdTASzqSvecm" };
//         let response = await Server.Connector.HttpClient.GetAsync(url, header);
//         let output = JSON.parse(response);
//         console.table(output);
//         return JSON.stringify({ status: "success", method: "GET", goal: "1", response: output });
//     }
//     catch (err) {
//         Server.Logger.Error("GET failed: " + err.message);
//     }
// }

// Fake API
async function get(){
    try {
        let url = "https://fakerapi.it/api/v2/books?_quantity=1"
        let response = await Server.Connector.HttpClient.GetAsync(url);
        let output = JSON.parse(response);
        let output2 = JSON.parse(JSON.parse(response).Body).data;

        Server.Logger.Log(output2[0].publisher);

        console.table(output);
        return JSON.stringify({ status: "success", method: "GET", goal: "1", response: output });
    }
    catch (err) {
        Server.Logger.Error("GET failed: " + err.message);
    }
}



// HEADER { "Authorization": "Bearer "}
async function post() {
    let url = "";
    let body = "";
    let headers ="";
    const response = await Server.Connector.HttpClient.PostAsync(
        url, body, headers, "application/json"
    );
    return JSON.stringify({ status: "error", method: "POST" });
}

async function patch(){
    const response = await Server.Connector.HttpClient.PatchAsync(
        url, body, headers, "application/json");
}

async function del(){
    const response = await Server.Connector.HttpClient.DeleteAsync(
        url, body, headers, "application/json");
}