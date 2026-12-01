async function get(){

    let url = "https://alpha-bmecdac4cshadva7.australiaeast-01.azurewebsites.net/api/beta";
    let key = "1jjO5tVjMqvT_V2ExfojuU4f6Q1lfYr4lNjXK2mc_TsAAzFu0GzmQA==";
    let payload = JSON.stringify({ name: "John" });
    let endpoint = `${url}?code=${key}`;

    let response = await Server.Connector.HttpClient.PostAsync(endpoint,payload,{},"application/json");
    let parsed = JSON.parse(response);

    Server.Logger.Log(response);

    return parsed.Body;


}