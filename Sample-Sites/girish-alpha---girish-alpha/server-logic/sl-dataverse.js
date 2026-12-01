function get() {
    try {
        const entity = Server.Context.QueryParameters["entity"];
        const id = Server.Context.QueryParameters["id"];
        const response = Server.Connector.Dataverse.RetrieveRecord(entity, id);
        Server.Logger.Log("Output:" + JSON.stringify({ outcome: response }));
        return JSON.stringify({ outcome: response });
    }
    catch (err) {
        Server.Logger.Error("GET Error: " + err.message);
        return JSON.stringify({ status: "Get Error", message: err.message });
    }
}

// // Retrieving multiple records
// function get() {
//     const entity = Server.Context.QueryParameters["entity"];
//     const param = Server.Context.QueryParameters["param"];

//     Server.Logger.Log(entity + "-" + param);
//     const response = Server.Connector.Dataverse.RetrieveMultipleRecords(entity,param);
//     Server.Logger.Log("Output:" + JSON.stringify({ outcome: response }));
//     return JSON.stringify({ outcome: response });
// }

function post() {
    try {
        const data = Server.Context.Body;
        const entity = Server.Context.QueryParameters["entity"];

        return Server.Connector.Dataverse.CreateRecord(entity, data);
    }
    catch (err) {
        Server.Logger.Error("POST Error: " + err.message);
        return JSON.stringify({ status: "POST Error", message: err.message });
    }
}

function put() {
    try {
        const id = Server.Context.QueryParameters["id"];
        const entity = Server.Context.QueryParameters["entity"];
        const data = Server.Context.Body;

        return Server.Connector.Dataverse.UpdateRecord(entity, id, data);
    }
    catch (err) {
        Server.Logger.Error("PUT Error: " + err.message);
        return JSON.stringify({ status: "PUT Error", message: err.message });
    }
}

function del() {
    try {
        const id = Server.Context.QueryParameters["id"];
        const entity = Server.Context.QueryParameters["entity"];

        response = Server.Connector.Dataverse.DeleteRecord(entity, id);

        return JSON.stringify({ status: "Good", response: response });
    }
    catch (err) {
        Server.Logger.Error("DEL Error: " + err.message);
        return JSON.stringify({ status: "DEL Error", message: err.message });
    }
}