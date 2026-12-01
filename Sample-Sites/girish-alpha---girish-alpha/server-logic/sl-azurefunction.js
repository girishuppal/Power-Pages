async function get(){

    let url = "https://alpha-bmecdac4cshadva7.australiaeast-01.azurewebsites.net/api/gbu-alpha";
    let key = "1jjO5tVjMqvT_V2ExfojuU4f6Q1lfYr4lNjXK2mc_TsAAzFu0GzmQA==";
    

    Server.Logger.Log("One");

    let payload = JSON.stringify({ name: "Girish"});

    let endPoint = `${url}?code=${key}`;

    let response = await Server.Connector.HttpClient.PostAsync(endPoint, payload, {} , "application/json");

    Server.Logger.Log("RES: " + response)

    Server.Logger.Log("Two");
    let parsed = JSON.parse(response);

    Server.Logger.Log("Three");
    return parsed.Body;

}