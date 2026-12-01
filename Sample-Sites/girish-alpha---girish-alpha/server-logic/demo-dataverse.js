function get(){
    const entity = Server.Context.QueryParameters["entity"];
    const param = Server.Context.QueryParameters["param"];

    const response = Server.Connector.Dataverse.RetrieveMultipleRecords(entity,param);

    return JSON.stringify({ outcome: response });

}




// function put(){

//     const id = Server.Context.QueryParameters["id"];
//     const entity = Server.Context.QueryParameters["entity"];
//     const data = Server.Context.Body;

//     return Server.Connector.Dataverse.UpdateRecord(entity, id, data);
// }

// function get() {
//     try {
//         const entity = Server.Context.QueryParameters["entity"];
//         const id = Server.Context.QueryParameters["id"];
//         const response = Server.Connector.Dataverse.RetrieveRecord(entity, id);

//         Server.Logger.Log(entity);
//         Server.Logger.Log(id);
//         Server.Logger.Log(response);

//         return JSON.stringify({ outcome: response });

//     }
//     catch (err) {
//         return JSON.stringify({ status: "Err", errmsg: err.message })
//     }
// }

// function del() {

//     try {

//         const id = Server.Context.QueryParameters["id"];
//         const entity = Server.Context.QueryParameters["entity"];

//         let response = Server.Connector.Dataverse.DeleteRecord(entity, id);

//         return JSON.stringify({ status: "DeletedGood", response: response })

//     }

//     catch (err) {

//         Server.Logger.Log("DeleteError");
//         return JSON.stringify({ status: "Err001" });
//     }
// }
