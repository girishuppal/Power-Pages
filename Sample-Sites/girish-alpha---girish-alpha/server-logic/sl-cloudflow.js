async function post(){

    let flowId= "/_api/cloudflow/v1.0/trigger/672c900e-5799-f111-b8db-7ced8da2b80b";
    let payLoad = JSON.stringify({ Location: "Paris" });
    let response = await Server.Connector.CloudFlow.TriggerAsync(flowId,payLoad);
    let result = JSON.parse(response);

    return JSON.stringify({ flowresponse: result.Body  })

}