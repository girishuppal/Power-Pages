function liquidDemo(){

    var input = JSON.parse(Server.Context.Input || "{}");

    return JSON.stringify({
        sport: input.sport,
        open: input.open,
        venue: input.venue,
        method: "get",
        functionName: Server.Context.FunctionName
    })

}