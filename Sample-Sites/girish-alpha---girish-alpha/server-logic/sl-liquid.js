function liquidDemo() {
    var input = JSON.parse(Server.Context.Input || "{}");

    return JSON.stringify({
        tournament: input.tournament,
        century: input.century,
        myVariable: 100,
        activityId: Server.Context.ActivityId,
        functionName: Server.Context.FunctionName,
        serverLogicName: Server.Context.ServerLogicName
    });
}