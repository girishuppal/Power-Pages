function get() {
 try {
     Server.Logger.Log("GET called"); // Logger reference
     const entitySetName = Server.Context.QueryParameters["entitySetName"];
     const additionParameters = Server.Context.QueryParameters['additionalParameters'];
     if (!Server.Context.QueryParameters["id"]) {
         const response = Server.Connector.Dataverse.RetrieveMultipleRecords(entitySetName,additionParameters);
         return response;
     }
     else{            
         const id = Server.Context.QueryParameters["id"]; // Context reference
         const response = Server.Connector.Dataverse.RetrieveRecord(entitySetName, id,additionParameters);
         return response;
     }        
 } catch (err) {
     Server.Logger.Error("GET failed: " + err.message);
     return JSON.stringify({ status: "error", method: "GET", message: err.message });
 }
 }
 function post() {
 try {
     Server.Logger.Log("POST called");
     const data = Server.Context.Body;
     const entitySetName = Server.Context.QueryParameters["entitySetName"];
      return Server.Connector.Dataverse.CreateRecord(entitySetName, data);
  } catch (err) {
     Server.Logger.Error("POST failed: " + err.message);
     return JSON.stringify({ status: "error", method: "POST", message: err.message });
 }
 } 
 function put() {
 try {
     Server.Logger.Log("PUT called");
     const id = Server.Context.QueryParameters["id"];
     const data = Server.Context.Body;
     const entitySetName = Server.Context.QueryParameters["entitySetName"];
     return Server.Connector.Dataverse.UpdateRecord(entitySetName, id, data);
  } catch (err) {
     Server.Logger.Error("PUT failed: " + err.message);
     return JSON.stringify({ status: "error", method: "PUT", message: err.message });
 }
 }   
 function del() {
 try {
     // "delete" keyword should not be used in script file.
     Server.Logger.Log("DEL called");
     const id = Server.Context.QueryParameters["id"];
       const entitySetName = Server.Context.QueryParameters["entitySetName"];
     return Server.Connector.Dataverse.DeleteRecord(entitySetName, id);
  } catch (err) {
     Server.Logger.Error("Deletion failed: " + err.message);
     return JSON.stringify({ status: "error", method: "DEL", message: err.message });
 }
 }



// async function getAPIExample() {

//     // let url = "https://contoso.com/objects";
//     // let header = { client_id: "00001111-aaaa-2222-bbbb-3333cccc4444" };
//     // let response = await Server.Connector.HttpClient.GetAsync(url, header);

//     let url = "https://dummy.restapiexample.com/api/v1/employees";
//     let header = "";
//     let response = await Server.Connector.HttpClient.GetAsync(url, header);

// }

// function f1(){
//     try{
//         var response = Server.Connector.Dataverse.InvokeCustomApi("post", xx_yy,JSON.stringify(Server.Context.Body));
//         return JSON.stringify({ status: "success", method: "POST", data: JSON.parse(response).Body });
//     }
//     catch(err){

//         Server.Logger.Error("Error:" + err.message);
//         return JSON.stringify({ status: "success", method: "POST", message: err.message});

//     }

// }


// function f2(){


// }



// async function get() {
//     try {


//         let url = "https://jsonplaceholder.typicode.com/users"
//         let response = await Server.Connector.HttpClient.GetAsync(url);

//         //let output = JSON.parse(JSON.parse(response).Body).Text;
//         Server.Logger.Log("Hey Hey !");
//         Server.Logger.Log("Response: " + response);
//         //Server.Logger.Log("OOO: " + output);


//         return JSON.stringify({ status: "success", method: "GET", goal: "1", response: response });
//     }
//     catch (err) {
//         Server.Logger.Error("GET failed: " + err.message);
//     }
// }





