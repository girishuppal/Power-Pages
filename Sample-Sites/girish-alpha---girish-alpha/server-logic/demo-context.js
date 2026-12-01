function get() {

    let activityID = Server.Context.ActivityId;
    let functionName = Server.Context.FunctionName;
    let httpMethod = Server.Context.HttpMethod;
    let queryParameters = Server.Context.QueryParameters;
    let serverLogicName = Server.Context.ServerLogicName;
    let body = Server.Context.Body;
    let headers = Server.Context.Headers;
    let url = Server.Context.Url;

    return JSON.stringify({ 
        activityid: activityID, 
        functionname: functionName, 
        httpmethod: httpMethod, 
        queryparameters: queryParameters, 
        serverlogicname: serverLogicName,
        body: body,
        headers: headers,
        url: url
    })


}