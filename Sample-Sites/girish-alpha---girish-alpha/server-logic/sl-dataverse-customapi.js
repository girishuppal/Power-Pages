// function get() {
//     var response = Server.Connector.Dataverse.InvokeCustomApi("post", "cr870_func1", "{ \"parameter1\": \"value1\" }");

//     return JSON.stringify({ status: "OK", response: response });
// }


// function get() {

//     const recordId = "bee53201-82de-f111-84e7-00224898f0b4";
//     const payload = JSON.stringify({
//         id: recordId
//     });
//     const response = Server.Connector.Dataverse.InvokeCustomApi("post", "cr870_func2", payload);
//     return JSON.stringify({ exec: response });
// }


function get() {

    const recordId = "bee53201-82de-f111-84e7-00224898f0b4";
    const payload = JSON.stringify({
        id: recordId
    });

    const response = Server.Connector.Dataverse.InvokeCustomApi("post",`contacts(${recordId})/Microsoft.Dynamics.CRM.cr870_func3`,payload);

    Server.Logger.Log("In 2")
    return JSON.stringify({ exec: response });
}


