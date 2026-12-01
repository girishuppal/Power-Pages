function get() {

    try {
        Server.Logger.Log("This is a log message");
        Server.Logger.Warn("This is warning message");
        Server.Logger.Error("This is error message");

        return JSON.stringify({ execution: "good execution"});


    }
    catch (err) {

        Server.Logger.Error("Error occured" + err.message);
        return JSON.stringify({ error: "Some error"})

    }


}