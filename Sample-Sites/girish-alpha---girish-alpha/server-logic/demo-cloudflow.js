async function post(){

    let flowId = "/_api/cloudflow/v1.0/trigger/a8687a40-fddf-f111-84e8-7c1e522b2811";
    let payLoad = JSON.stringify({Location: "Mumbai"});

    Server.Logger.Log(flowId);
    Server.Logger.Log(payLoad);

    let response = await Server.Connector.CloudFlow.TriggerAsync(flowId,payLoad);

    let result = JSON.parse(response);

    return JSON.stringify({flowresponse: result.Body })


}