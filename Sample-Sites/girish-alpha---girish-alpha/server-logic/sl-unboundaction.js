function get(){

    let payload  = JSON.stringify({ Text: "The level of service delivered by team is awesome"});
    const response = Server.Connector.Dataverse.InvokeCustomApi("post","AISentiment", payload);

    let sentiment = JSON.parse(JSON.parse(response).Body);

    let output = JSON.stringify({ response: response, sentiment: sentiment.AnalyzedSentiment });
    return output;
}

