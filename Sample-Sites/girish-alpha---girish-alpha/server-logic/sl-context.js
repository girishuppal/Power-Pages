function getLiquidStuffs() {
    return JSON.stringify({
        message: "This is liquid in action",
        year: 2026,
        ai: false
    });
}


function get() {
    try {

        let varUser = Server.User.contactid;
        let varFullName = Server.User.fullname;
        let varPrimaryDomain = Server.Website.adx_primarydomain;

        let varActivityId = Server.Context.ActivityId;
        let varBody = Server.Context.Body;
        let varFunctionName = Server.Context.FunctionName;
        let varAuthorization = Server.Context.Headers;
        let varHttpMethod = Server.Context.HttpMethod;
        //let varInput = Server.Context.Input;
        let varQueryParameter = Server.Context.QueryParameters["id"];
        let varHeaders = Server.Context.Headers;
        let varServerLogicName = Server.Context.ServerLogicName;
        let varUrl = Server.Context.Url;
        let header1 = Server.Context.Headers["X-SITE-DEPLOYMENT-ID"];
        let header2 = Server.Context.Headers["X-Forwarded-TlsVersion"];

        return JSON.stringify({
            activityId: varActivityId,
            body: varBody,
            functionName: varFunctionName,
            httpMethod: varHttpMethod,
            //input: varInput,
            queryParameter: varQueryParameter,
            serverLogicName: varServerLogicName,
            url: varUrl,
            header1: header1,
            header2: header2,
            authorization: varAuthorization,
            header: varHeaders           
        })

        return JSON.stringify({ auth0: auth });

    }
    catch (err) {
        Server.Logger.Error("GET failed: " + err.message);
    }
}